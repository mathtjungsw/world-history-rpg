import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { crouch, fallen, gown, horseBody, horseHead, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, flame, glitter, hut, ridge, sky, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, paving, sun, wall, woods } from './scenes-hellas.js';
import { willow } from './scenes-tang.js';
import { dust } from './scenes-timur.js';
import { flat } from './terrain.js';

// 관중 편의 배경. 사람처럼 선 멧돼지와 휘장 친 수레, 단 위의 비수, 늙은 말, 학을 태운 수레, 흔들리는 배는 『좌전』·『사기』·『한비자』에 나온 장면이고,
// 한 자 키의 신은 『관자』의 이야기다. 모습은 모두 게임용 각색이다.

export const at = (x, y, s) => (dx, dy) => [x + dx * s, y + dy * s];
export const earth = (p, top, ink = INK.sand, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 11, 3) - 0.5) * 1.8 });
export const rushes = (p, x, y, count, ink = INK.bamboo, size = 1) => { for (let i = 0; i < count; i += 1) { const tip = [x + i * 2.6 * size + (noise(i, 2, 4) - 0.5) * 7 * size, y - (9 + noise(i, 3, 4) * 9) * size]; p.paint(limb(x + i * 2.6 * size, y, 0.7 * size, ...tip, 0.45 * size), ink, { tone: 0.4 + (i % 3) * 0.3 }); if (i % 3 === 0) p.paint(ellipse(...tip, 0.8 * size, 2 * size), INK.leather, { tone: 0.5 }); } };

// ---- 사람

// 비녀를 꽂은 높은 관
export function crown(p, x, y, s, ink = INK.black, trim = INK.qiguo) {
  const a = at(x, y, s);
  p.paint(curve([a(-3.6, -24), a(-3.2, -29.4), a(0, -31), a(3.2, -29.8), a(3.6, -24), a(0, -24.8)]), ink, { tone: 0.8, detail: (px) => (Math.abs(((px - x) / s + 40) % 1.8) < 0.4 ? -0.9 : 0.1) });
  p.paint(limb(...a(-3.8, -24.2), 0.65 * s, ...a(3.8, -24.2), 0.65 * s), trim, { tone: 0.8 }).paint(limb(...a(-5.6, -26.4), 0.35 * s, ...a(5.6, -27), 0.35 * s), INK.bronze, { tone: 1.2 });
}
// 구슬 줄을 앞뒤로 늘인 임금의 관
export function beads(p, x, y, s, ink = INK.black, bead = INK.snow) {
  const a = at(x, y, s);
  p.paint(flat(x - 3.4 * s, y - 28 * s, 6.8 * s, 4 * s), ink, { tone: 0.6 }).paint(shape([a(-6, -30), a(6, -30), a(5.4, -28), a(-5.4, -28)], { round: 0.2 }), ink, { tone: 1 });
  p.paint(limb(...a(-3.6, -24.4), 0.6 * s, ...a(3.6, -24.4), 0.6 * s), INK.bronze, { tone: 1.1 });
  for (const dx of [-5, -3, 3, 5]) for (const dy of [-26.8, -25.4]) p.paint(ellipse(...a(dx, dy), 0.42 * s, 0.5 * s), bead, { tone: 1.3 });
}
export const chinBeard = (p, x, y, s, ink = INK.hair, long = 3) => { const a = at(x, y, s); p.paint(curve([a(-2.4, -18.4), a(0, -17.6), a(2.4, -18.4), a(1.6, -15.6), a(0, -15.8 + long), a(-1.6, -15.6)]), ink, { tone: 0.5 }); };
export const trimmed = (p, x, y, s, trim) => () => { const a = at(x, y, s); p.paint(limb(...a(2.2, -16.8), 0.6 * s, ...a(-1.8, -11.6), 0.6 * s), trim, { tone: 0.8 }).paint(limb(...a(-2.2, -16.8), 0.6 * s, ...a(1.4, -12), 0.6 * s), trim, { tone: 0.5 }); };

// 관중. 젊을 때는 삼베옷, 재상이 된 뒤에는 푸른 옷
function zhong(p, x, y, s, { poor = false, bound = false, old = false, ...more } = {}) {
  const yy = y + (more.sit ? 6.4 * s : 0);
  const trim = poor ? INK.leather : INK.qiguo;
  person(p, x, y, s, poor ? INK.sand : INK.water, { hat: old ? INK.silver : INK.hair, robe: true, tone: 0.4, ...(bound ? { left: [-1.6, -9.4], right: [1.6, -9.4] } : {}), ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, trim)(); } });
  if (!more.back) chinBeard(p, x, yy, s, old ? INK.silver : INK.hair, old ? 5 : 2.6);
  if (poor) p.paint(ellipse(x, yy - 27 * s, 2.2 * s, 2 * s), INK.hair, { tone: 0.6 }); else crown(p, x, yy, s);
  if (bound) for (const dy of [-9.4, -12.6]) p.paint(limb(x - 4 * s, yy + dy * s, 0.6 * s, x + 4 * s, yy + dy * s, 0.6 * s), INK.bamboo, { tone: 1, detail: (px) => (Math.floor(px * 2) % 3 === 0 ? -1 : 0.2) });
}
// 포숙아. 갈색 옷에 가득한 수염
function bao(p, x, y, s, { rich = true, old = false, ...more } = {}) {
  const yy = y + (more.sit ? 6.4 * s : 0);
  const a = at(x, yy, s);
  person(p, x, y, s, INK.leather, { skin: INK.tan, hat: old ? INK.silver : INK.hair, robe: true, tone: 0.5, ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, INK.cream)(); } });
  if (!more.back) p.paint(curve([a(-3.3, -20), a(-2, -18.6), a(0, -18.4), a(2, -18.6), a(3.3, -20), a(2.8, -16.4), a(0, -14), a(-2.8, -16.4)]), old ? INK.silver : INK.hair, { tone: 0.5 });
  if (rich) p.paint(curve([a(-3.8, -23.6), a(-3, -27.4), a(0, -29.4), a(3, -27.4), a(3.8, -23.6), a(0, -24.6)]), INK.leather, { tone: 1 }).paint(limb(...a(-4.8, -24.6), 0.35 * s, ...a(4.8, -24.9), 0.35 * s), INK.cream, { tone: 1 });
  else p.paint(ellipse(...a(0, -27), 2.2 * s, 2 * s), INK.hair, { tone: 0.6 });
}
// 제 환공
function huan(p, x, y, s, { old = false, ...more } = {}) {
  const yy = y + (more.sit ? 6.4 * s : 0);
  person(p, x, y, s, INK.qiguo, { hat: old ? INK.silver : INK.hair, robe: true, tone: 0.5, ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, INK.bronze)(); } });
  if (!more.back) chinBeard(p, x, yy, s, old ? INK.silver : INK.hair, 1.6);
  beads(p, x, yy, s, INK.black);
}
const lord = (p, x, y, s, ink, bead, more = {}) => { person(p, x, y, s, ink, { hat: INK.hair, robe: true, tone: 0.4, ...more, wear: () => trimmed(p, x, y, s, bead)() }); chinBeard(p, x, y, s); beads(p, x, y, s, INK.black, bead); };
// 과를 든 병사
export function guard(p, x, y, s, ink, { arms = true, metal = INK.bronze, ...more } = {}) {
  const a = at(x, y, s);
  if (arms) p.paint(limb(...a(5.2, -36), 0.5 * s, ...a(5.2, 0), 0.5 * s), INK.leather, { tone: 0.6 }).paint(curve([a(6.4, -34), a(1.4, -33.6), a(-1, -31.4), a(4.4, -31.8), a(4.6, -28.6), a(6, -28.6)]), INK.bronze, { tone: 1.1 }).paint(shape([a(5.2, -39.6), a(6.2, -37), a(5.2, -35), a(4.2, -37)], { round: 0.6 }), INK.bronze, { tone: 1.2 });
  person(p, x, y, s, INK.leather, { hat: metal, robe: false, legs: ink, ...(arms ? { right: [5, -11.4] } : {}), ...more, wear: () => p.paint(limb(...a(-3.4, -16), 0.7 * s, ...a(3.4, -16), 0.7 * s), ink, { tone: 0.8 }) });
  p.paint(ellipse(...a(0, -27.4), 1.2 * s, 1.6 * s), ink, { tone: 0.8 });
}
export const commoner = (p, x, y, s, ink, more = {}) => { person(p, x, y, s, ink, { skin: INK.tan, hat: INK.hair, robe: false, legs: INK.sand, ...more }); p.paint(ellipse(x, y + ((more.sit ? 6.4 : 0) - 26.6) * s, 1.7 * s, 1.6 * s), INK.hair, { tone: 0.6 }); };

// ---- 물건

const wheel = (p, x, y, r, tone = 0.4) => {
  const ring = { box: [x - r - 1, y - r - 1, x + r + 1, y + r + 1], at: (px, py) => { const d = Math.hypot(px - x, py - y); return d <= r && d >= r * 0.8 ? [(px - x) / r * 0.6, (py - y) / r * 0.6, 0.7] : null; } };
  for (let i = 0; i < 9; i += 1) { const t = (i * Math.PI) / 9; p.paint(limb(x - Math.cos(t) * r * 0.86, y - Math.sin(t) * r * 0.86, r * 0.045, x + Math.cos(t) * r * 0.86, y + Math.sin(t) * r * 0.86, r * 0.045), INK.leather, { tone: tone + 0.4, edge: false }); }
  p.paint(ring, INK.leather, { tone }).paint(ellipse(x, y, r * 0.2, r * 0.2), INK.bronze, { tone: 1 });
};
// 수레. canopy면 둥근 덮개를, drape면 사방에 휘장을 친다. 끌채는 side 쪽으로 뻗는다
export function cart(p, x, y, s, { side = 1, canopy = null, drape = null, open = null, bars = false, paint = INK.black, trim = INK.bronze } = {}, inside = null) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  p.paint(limb(...a(8, -9), 0.9 * s, ...a(27, -12.4), 0.8 * s), INK.leather, { tone: 0.6 });
  if (canopy) p.paint(limb(...a(-3, -12), 0.7 * s, ...a(-3, -39), 0.7 * s), INK.leather, { tone: 0.6 });
  const hang = () => {
    p.paint(curve([a(-12, -38), a(0, -40), a(12, -38), a(13, -18), a(12, -10), a(0, -9), a(-12, -10), a(-13, -18)]), drape, { tone: 0.3, detail: (px, py) => (Math.abs(((px - x) / s + 60 + Math.sin(py * 0.2)) % 3.4) < 0.7 ? -1 : 0.2) });
    p.paint(curve([a(-14, -37), a(-9, -43), a(0, -45), a(9, -43), a(14, -37), a(0, -39)]), paint, { tone: 0.8 });
    open?.();
  };
  if (drape) hang();
  inside?.();
  p.paint(shape([a(-12, -18), a(11, -18), a(12, -8), a(-12, -8)], { round: 0.2 }), paint, { tone: 0.5, detail: (px, py) => (Math.abs(((px - x) / s + 60) % 3.8) < 0.5 || Math.abs((py - y) / s + 13) < 0.4 ? -1 : 0.2) });
  p.paint(limb(...a(-12.4, -18), 0.9 * s, ...a(11.6, -18), 0.9 * s), trim, { tone: 1 }).paint(limb(...a(-12.4, -8), 0.9 * s, ...a(12.4, -8), 0.9 * s), trim, { tone: 0.6 });
  if (bars) { for (let i = 0; i < 7; i += 1) p.paint(limb(...a(-11 + i * 3.6, -18), 0.6 * s, ...a(-11 + i * 3.6, -37), 0.6 * s), INK.leather, { tone: 0.7 }); p.paint(limb(...a(-12, -37), 0.9 * s, ...a(12, -37), 0.9 * s), INK.leather, { tone: 0.9 }); }
  wheel(p, ...a(-1, -8), 8 * s);
  if (canopy) p.paint(curve([a(-19, -37), a(-13, -43), a(-3, -46), a(7, -43), a(13, -37), a(-3, -39.4)]), canopy, { tone: 0.6, detail: (px) => (Math.abs(((px - x) / s + 60) % 4) < 0.5 ? -0.8 : 0.1) }).paint(ellipse(...a(-3, -46.4), 1.2 * s, 1.2 * s), INK.bronze, { tone: 1.1 });
}
export const horses = (p, x, y, s, coats = [INK.horse, INK.ginger], run = false) => coats.forEach((coat, i) => { const dx = x + i * 3 * s; const dy = y + i * 2.4 * s; horseBody(p, dx, dy, s, coat, { run, tone: i * 0.2 }); horseHead(p, dx, dy, s, coat, { tone: i * 0.2 }); });
function crane(p, x, y, s, { side = 1, up = true } = {}) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  for (const dx of [-0.6, 1]) p.paint(limb(...a(dx, -7), 0.35 * s, ...a(dx + 0.4, 0), 0.35 * s), INK.black, { tone: 0.8 });
  p.paint(curve([a(-7, -7), a(-4, -11.4), a(1.6, -12), a(4, -9.6), a(1, -6.6), a(-3, -6)]), INK.snow, { tone: 0.6 }).paint(curve([a(-8.4, -5), a(-7, -9), a(-3.4, -8.4), a(-4.6, -5.6)]), INK.black, { tone: 0.6 });
  const head = up ? a(5.4, -21) : a(8, -15);
  p.paint(limb(...a(2.6, -10), 1.1 * s, ...a(5, -14.6), 0.8 * s), INK.snow, { tone: 0.8 }).paint(limb(...a(5, -14.6), 0.8 * s, ...head, 0.75 * s), INK.black, { tone: 0.6 }).paint(ellipse(...head, 1.3 * s, 1.15 * s), INK.snow, { tone: 0.9 });
  p.paint(ellipse(head[0], head[1] - 0.8 * s, 0.8 * s, 0.5 * s), INK.rome, { tone: 1.2 }).paint(limb(head[0] + side * s, head[1], 0.4 * s, head[0] + side * 4.2 * s, head[1] + 0.8 * s, 0.2 * s), INK.leather, { tone: 0.8 });
}
// 흙을 다져 층층이 쌓은 단
export function altar(p, x, y, w, steps = 3, h = 5) {
  for (let i = 0; i < steps; i += 1) { const half = w - i * 6; p.paint(flat(x - half, y - (i + 1) * h, half * 2, h), INK.sand, { tone: 0.2 + i * 0.25, detail: (px, py) => (Math.floor(py * 1.4) % 3 === 0 ? -0.5 : (cloud(px, py, 5, 3) - 0.5)) }).paint(flat(x - half, y - (i + 1) * h, half * 2, 1.2), INK.sand, { tone: 1.2 }); }
}
// 발 셋 달린 솥
export const ding = (p, x, y, s, ink = INK.bronze) => { const a = at(x, y, s); for (const dx of [-4, 0, 4]) p.paint(limb(...a(dx, -4), 0.9 * s, ...a(dx * 1.1, 0), 0.7 * s), ink, { tone: dx ? -0.1 : 0.2 }); p.paint(curve([a(-6.4, -10.4), a(6.4, -10.4), a(5.4, -5), a(0, -3), a(-5.4, -5)]), ink, { tone: 0.5, detail: (px, py) => (Math.abs((py - y) / s + 8) < 0.9 && Math.floor((px - x) / s * 1.4) % 2 === 0 ? -1.2 : 0.1) }); p.paint(ellipse(...a(0, -10.4), 6.6 * s, 1.5 * s), ink, { tone: 1 }); for (const dx of [-5, 5]) p.paint(limb(...a(dx - 1, -10.6), 0.5 * s, ...a(dx - 1, -13.6), 0.5 * s), ink, { tone: 0.7 }).paint(limb(...a(dx + 1, -10.6), 0.5 * s, ...a(dx + 1, -13.6), 0.5 * s), ink, { tone: 0.7 }).paint(limb(...a(dx - 1, -13.6), 0.5 * s, ...a(dx + 1, -13.6), 0.5 * s), ink, { tone: 1 }); };
// 등불이 비추는 방
export function room(gx, gy, back = INK.leather, floor = 64) {
  const p = sky(INK.night, () => 0);
  p.paint(flat(0, 0, SIZE, floor), back, { tone: -0.7, detail: (x, y) => 1.7 - Math.hypot(x - gx, y - gy) / 26 + (Math.floor(x) % 19 < 1.4 ? -0.8 : 0) });
  p.paint(flat(0, floor, SIZE, SIZE - floor), INK.bamboo, { tone: -0.6, detail: (x, y) => 1.3 - Math.hypot(x - gx, (y - gy) * 0.7) / 30 + ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.35 : 0.1) });
  return p;
}
export const lampTree = (p, x, y, h) => { p.paint(limb(x, y - h, 0.9, x, y, 1.1), INK.bronze, { tone: 0.7 }).paint(ellipse(x, y, 4, 1.4), INK.bronze, { tone: 0.5 }); for (const [dx, dy] of [[-6, h * 0.62], [6, h * 0.62], [0, h]]) { p.paint(limb(x, y - dy + 3, 0.6, x + dx, y - dy, 0.6), INK.bronze, { tone: 0.8 }).paint(ellipse(x + dx, y - dy, 2.6, 1), INK.bronze, { tone: 1 }); flame(p, x + dx, y - dy - 0.4, 0.26); } };
const lotus = (p, x, y, s) => { p.paint(ellipse(x, y, 5.4 * s, 1.9 * s), INK.leaf, { tone: 0.6, detail: (px) => (Math.abs(((px - x) / s + 40) % 2.4) < 0.4 ? -0.7 : 0.1) }); };
const bloom = (p, x, y, s) => { p.paint(limb(x, y, 0.4 * s, x, y - 7 * s, 0.4 * s), INK.leaf, { tone: 0.4 }); for (const t of [-40, 40, -16, 16]) p.paint(ellipse(x + t * 0.05 * s, y - 9 * s + Math.abs(t) * 0.02 * s, 1.1 * s, 2.7 * s, t), INK.persia, { tone: 1.2 }); };

export const GUANYIWU = {
  // 이문을 나누는 두 친구. 저울과 조개돈
  guMarket() {
    const p = sky(INK.water, (y) => 1.9 + y / 30);
    ridge(p, INK.far, 32, 9, 4, 0.5); wall(p, 28, 12, INK.sand, { towers: [22, 74], tone: 0.1 }); hut(p, 9, 48, 0.72); hut(p, 88, 48, 0.72); earth(p, 44, INK.sand, 0.2);
    for (const [x, ink] of [[14, INK.leaf], [24, INK.stone], [70, INK.water], [80, INK.dawn], [90, INK.leaf]]) commoner(p, x, 57, 0.72, ink);
    // 좌판과 차양
    for (const x of [20, 76]) p.paint(limb(x, 24, 1.1, x, 74, 1.1), INK.leather, { tone: 0.5 });
    p.paint(curve([[14, 28], [18, 20], [48, 16], [78, 20], [82, 28], [66, 31], [48, 27], [30, 31]]), INK.qiguo, { tone: 0.4, detail: (x) => (Math.floor(x / 5) % 2 ? 1 : -0.3) });
    zhong(p, 35, 74, 1.55, { poor: true, right: [5.6, -8], look: 0.8 }); bao(p, 62, 74, 1.55, { rich: false, left: [-6.4, -9.4], look: -0.8 });
    p.paint(flat(18, 69, 60, 5, -0.4), INK.leather, { tone: 0.9 }).paint(flat(20, 74, 56, 13), INK.leather, { tone: -0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
    p.paint(limb(48, 45, 0.7, 48, 53, 0.7), INK.bronze, { tone: 1 }).paint(limb(38.6, 52, 0.8, 57.4, 54, 0.8), INK.bronze, { tone: 1.2 });
    for (const [x, y] of [[39, 52], [57, 54]]) { p.line(INK.leather, 3, x, y, x - 3, y + 8, 1).line(INK.leather, 3, x, y, x + 3, y + 8, 1).paint(curve([[x - 4.4, y + 8], [x + 4.4, y + 8], [x + 2, y + 11], [x - 2, y + 11]]), INK.bronze, { tone: 1 }); }
    // 줄에 꿴 조개돈. 한쪽이 더 많다
    for (const [x, n] of [[24, 7], [64, 3]]) for (let i = 0; i < n; i += 1) p.paint(ellipse(x + (i % 4) * 3.2, 68 - Math.floor(i / 4) * 2.6, 1.7, 1.3), INK.cream, { tone: 1.2 }).paint(ellipse(x + (i % 4) * 3.2, 68 - Math.floor(i / 4) * 2.6, 0.9, 0.3), INK.leather, { tone: -0.4, edge: false });
    for (const [x, ink] of [[27, INK.jujube], [48, INK.leaf], [69, INK.jujube]]) p.paint(curve([[x - 6, 87], [x - 5.4, 80], [x + 5.4, 80], [x + 6, 87]]), INK.bamboo, { tone: 0.5, detail: (a, b) => (Math.floor(a + b) % 3 === 0 ? -0.9 : 0.1) }).paint(ellipse(x, 80, 5.6, 2.4), ink, { tone: 0.8 });
    return p;
  },
  // 이불을 덮고 누운 포숙아를 찾아온 두 벗. 앞에 발 셋 달린 솥이 있다
  threeLegs() {
    const p = room(50, 34);
    p.paint(flat(30, 9, 34, 26), INK.leather, { tone: 0.9 }).paint(flat(32, 11, 30, 22), INK.far, { tone: 1.6 }); for (let x = 35; x < 62; x += 4.4) p.paint(limb(x, 11, 0.5, x, 33, 0.5), INK.leather, { tone: 0.2 }); p.paint(limb(33, 18, 0.9, 50, 24, 0.6), INK.leather, { tone: -0.4 }); for (const [x, y] of [[44, 21], [49, 25], [39, 19]]) p.paint(ellipse(x, y, 1.6, 1.3), INK.persia, { tone: 1 });
    // 침상과 누운 사람
    bao(p, 19, 59, 1.45, { rich: false, look: 0.8, left: [-2, -11], right: [2.4, -11] });
    p.paint(flat(8, 57, 52, 6), INK.leather, { tone: 0.7 }).paint(flat(11, 63, 3, 9), INK.leather, { tone: 0.2 }).paint(flat(54, 63, 3, 9), INK.leather, { tone: 0 });
    p.paint(curve([[9, 58], [10, 47], [22, 43], [40, 46], [58, 50], [61, 58]]), INK.dawn, { tone: 0.2, detail: (x, y) => ((Math.floor((x + y) / 4) + Math.floor((x - y + 100) / 4)) % 2 ? 0.8 : -0.4) }).paint(curve([[9, 48], [22, 43.6], [31, 45], [30, 48], [20, 47], [10, 51]]), INK.cream, { tone: 0.8 });
    zhong(p, 62, 74, 1.5, { poor: true, look: -0.8, left: [-7, -13] });
    person(p, 83, 75, 1.5, INK.luguo, { skin: INK.tan, look: -0.8, robe: true, pose: 'fold' }); chinBeard(p, 83, 75, 1.5, INK.hair, 1); crown(p, 83, 75, 1.5, INK.black, INK.luguo);
    ding(p, 35, 87, 1.25); for (const [x, y, s] of [[33, 69, 2], [37, 64, 2.6]]) p.paint(ellipse(x, y, s * 1.2, s), INK.snow, { tone: 0.4, edge: false, contrast: 0.5, clip: (a, b) => (Math.floor(a * 2) + Math.floor(b * 2)) % 2 === 0 });
    return p;
  },
  // 사람처럼 일어선 멧돼지와 수레에서 떨어지는 임금
  boarHunt() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 26);
    ridge(p, INK.far, 40, 14, 6, 0.1); woods(p, [[8, 48, 0.95], [24, 45, 0.8], [40, 46, 0.7], [90, 48, 0.9]], 0.25); field(p, 46, INK.bamboo, -0.3); rushes(p, 0, 62, 12, INK.bamboo, 1); rushes(p, 78, 58, 8, INK.bamboo, 0.9);
    // 멧돼지
    const a = at(27, 78, 1.5); const bristle = (x, y) => (Math.abs((x * 0.9 + y * 0.5 + Math.sin(y * 0.8) + 60) % 3) < 0.7 ? -0.9 : 0.25);
    for (const [x0, x1, tone] of [[-3.4, -5, 0.2], [3, 4, 0.6]]) p.paint(limb(...a(x0, -8), 5.6, ...a(x1, -3.4), 2.7), INK.black, { tone, detail: bristle }).paint(limb(...a(x1, -3.4), 2.4, ...a(x1 + 0.4, -1), 1.8), INK.black, { tone }).paint(ellipse(...a(x1 + 1, -0.4), 3, 1.5), INK.hair, { tone: 0.1 });
    p.paint(limb(...a(2, -20), 3, ...a(9, -24), 2.2), INK.black, { tone: 0, detail: bristle }).paint(ellipse(...a(9.8, -24.6), 2, 1.7), INK.hair, { tone: 0.2 });
    p.paint(curve([a(-7, -6), a(-10, -14), a(-9.4, -24), a(-5, -31), a(1, -31), a(5, -24), a(7.4, -15), a(6, -7), a(0, -4)]), INK.black, { tone: 0.8, detail: bristle }).paint(curve([a(1.4, -24), a(5, -20), a(7, -13), a(5, -7), a(1, -8), a(0, -16)]), INK.leather, { tone: 0.3, detail: bristle });
    // 등의 갈기
    for (let i = 0; i < 11; i += 1) { const [bx, by] = a(-9.6 + i * 0.75, -13 - i * 2.05); p.paint(limb(bx, by, 1, bx - 4.4 + i * 0.2, by - 2.6, 0.4), INK.hair, { tone: 0.5 }); }
    // 하늘로 치켜든 머리와 긴 주둥이
    p.paint(curve([a(-6, -29), a(-4.6, -36), a(1, -38.6), a(6, -37), a(12.6, -37.6), a(14, -35), a(13, -32.6), a(7, -30.6), a(3, -26), a(-3, -25.6)]), INK.black, { tone: 1, detail: bristle });
    p.paint(ellipse(...a(13.4, -35.2), 2.1, 3.4, 10), INK.leather, { tone: 0.8 }); for (const dy of [-36, -34.4]) p.paint(ellipse(...a(13.9, dy), 0.5, 0.6), INK.black, { tone: -1.4, edge: false });
    p.paint(curve([a(12, -32.8), a(7, -31), a(5, -28.6), a(9.6, -30)]), INK.rome, { tone: -0.6 });
    for (const [x, h] of [[8, 5.4], [10.6, 4.4]]) p.paint(curve([a(x - 0.9, -31.4), a(x + 0.2, -33), a(x + 1.6, -32 - h), a(x + 1.1, -31.4)]), INK.cream, { tone: 1.3 });
    p.paint(shape([a(-3.4, -36), a(-6.6, -42), a(0, -38.4)], { round: 0.5 }), INK.black, { tone: 0.6 }).paint(ellipse(...a(4, -35.4), 1.7, 1.3), INK.cream, { tone: 0.8 }).paint(ellipse(...a(4.3, -35.4), 0.9, 0.9), INK.rome, { tone: 1 });
    p.paint(limb(...a(-3, -22), 3.8, ...a(4, -16.4), 2.6), INK.black, { tone: 1.1, detail: bristle }).paint(limb(...a(4, -16.4), 2.5, ...a(9.4, -18.6), 1.8), INK.black, { tone: 1.1, detail: bristle }).paint(ellipse(...a(10.2, -19), 2.1, 1.8), INK.hair, { tone: 0.4 });
    // 박힌 화살
    p.paint(limb(...a(-1, -17), 0.6, ...a(9, -11), 0.5), INK.leather, { tone: 1 }).paint(ellipse(...a(9.4, -10.8), 1.8, 0.9, 30), INK.snow, { tone: 1 });
    // 수레와 떨어지는 양공, 벗겨진 신
    cart(p, 74, 65, 0.95, { side: 1 }, () => { person(p, 78, 52, 0.95, INK.leather, { hat: INK.hair, left: [-4, -20], look: -0.8, robe: true }); });
    fallen(p, 59, 76, 1.35, INK.qiguo, { side: 1 }); p.paint(ellipse(44, 86, 3.4, 1.5, -14), INK.rome, { tone: 0.8 }).paint(ellipse(44.6, 85.4, 2, 0.8, -14), INK.black, { tone: 0, edge: false });
    dust(p, [[84, 70, 6]]);
    return p;
  },
  // 휘장 친 수레가 밤낮으로 달린다. 안에서는 죽은 척한 소백이 눈을 뜨고 있다
  coveredCart() {
    const p = sky(INK.night, (y) => 0.4 + y / 24);
    for (let i = 0; i < 34; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 19) * SIZE), Math.floor(noise(i, 2, 19) * 30)); p.paint(ellipse(18, 15, 6.4, 6.4), INK.cream, { tone: 1.7 }).paint(ellipse(21, 13.4, 5.4, 5.6), INK.night, { tone: 0.2, edge: false });
    ridge(p, INK.night, 48, 16, 5, 1); p.paint(flat(0, 48, SIZE, 48), INK.grass, { tone: -1.7, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 1.8 }); p.paint(curve([[0, 66], [48, 62], [96, 66], [96, 86], [0, 88]]), INK.sand, { tone: -1.2, detail: (x, y) => (Math.floor(y + Math.sin(x / 9)) % 5 === 0 ? -0.8 : 0.1) });
    dust(p, [[8, 80, 8], [18, 82, 6]], -0.8);
    horses(p, 73, 76, 1.05, [INK.horse, INK.black], true);
    // 벌어진 휘장 사이
    cart(p, 35, 80, 1.35, { drape: INK.stone, open() {
      p.paint(curve([[26, 34], [36, 31], [46, 34], [47, 58], [25, 58]]), INK.black, { tone: -0.6, edge: false });
      person(p, 36, 74, 1.3, INK.cream, { hat: INK.hair, look: 0.8, left: [-0.6, -14.6], right: [0.6, -15.6] }); p.paint(ellipse(36, 39.6, 2.6, 2.2), INK.hair, { tone: 0.7 });
      for (const [x0, x1] of [[23, 28.6], [49, 43.6]]) p.paint(curve([[x0, 32], [x1, 33], [(x0 + x1) / 2, 46], [x1, 59], [x0, 60]]), INK.stone, { tone: 0.9, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) });
    } });
    bao(p, 58, 73, 0.95, { look: -0.8, left: [-7, -14] }); p.paint(limb(63, 47, 0.5, 63, 73, 0.5), INK.leather).paint(ellipse(63, 45, 2.2, 2.8), INK.dawn, { tone: 2.6 });
    return p;
  },
  // 죄수의 수레. 묶인 관중이 부르고 일꾼들이 받는다
  songCart() {
    const p = sky(INK.water, (y) => 1.8 + y / 32);
    ridge(p, INK.far, 40, 14, 7, 0.4); ridge(p, INK.leaf, 47, 8, 3, 0); field(p, 46, INK.grass, 0.1); willow(p, 88, 52, 0.9); p.paint(curve([[0, 68], [50, 62], [96, 66], [96, 88], [0, 92]]), INK.sand, { tone: 0.3, detail: (x, y) => (Math.floor(y + Math.sin(x / 9)) % 5 === 0 ? -0.7 : 0.1) });
    for (const x of [6, 18]) guard(p, x, 63, 0.75, INK.qiguo);
    cart(p, 32, 80, 1.42, { bars: true, paint: INK.leather, trim: INK.leather }, () => zhong(p, 32, 77, 1.5, { poor: true, bound: true, look: 0.8 }));
    p.paint(ellipse(33, 50.4, 0.9, 0.7), INK.rome, { tone: -1.4, edge: false });
    p.paint(limb(68, 63, 0.6, 92, 60, 0.6), INK.bamboo, { tone: 0.9 });
    for (const [x, y, ink, side] of [[63, 80, INK.stone, 1], [76, 83, INK.leaf, -1], [88, 80, INK.water, 1]]) { person(p, x, y, 1.12, ink, { skin: INK.tan, hat: INK.cream, robe: false, legs: INK.sand, stride: 2, look: 0.8, right: side > 0 ? [5.4, -15] : [6.4, -21], left: [-5.6, -12] }); p.paint(ellipse(x + 0.4, y - 19.9, 0.7, 0.6), INK.rome, { tone: -1.4, edge: false }); }
    // 노래
    for (const [x, y, s] of [[44, 26, 1.1], [58, 19, 1.3], [73, 25, 1], [86, 16, 0.9]]) p.paint(ellipse(x, y, 2 * s, 1.5 * s, -20), INK.jujube, { tone: 0.6 }).paint(limb(x + 1.7 * s, y - 0.6 * s, 0.45 * s, x + 1.7 * s, y - 8 * s, 0.45 * s), INK.jujube, { tone: 0.6 }).paint(limb(x + 1.7 * s, y - 8 * s, 0.6 * s, x + 4.8 * s, y - 5.4 * s, 0.4 * s), INK.jujube, { tone: 0.8 });
    return p;
  },
  // 제나라의 궁
  qiHall() {
    const p = court(INK.qiguo, { pillar: INK.jujube, floor: INK.stone, throne: false });
    p.paint(flat(26, 10, 44, 42), INK.black, { tone: 0.4 }).paint(flat(28, 12, 40, 38), INK.qiguo, { tone: 0.1, detail: (x, y) => { const k = Math.abs((x + y + 200) % 10 - 5) + 0; const m = Math.abs((x - y + 200) % 10 - 5); return k < 0.6 || m < 0.6 ? 1.5 : k > 4 && m > 4 ? 1.2 : 0; } });
    for (let i = 0; i < 2; i += 1) p.paint(flat(26 - i * 7, 57 + i * 5, 44 + i * 14, 5, -0.2), INK.jujube, { tone: 0.8 - i * 0.4 }).paint(flat(26 - i * 7, 57 + i * 5, 44 + i * 14, 1.2), INK.bronze, { tone: 0.8 });
    huan(p, 48, 52, 1.4, { sit: true, left: [-6.4, -12], right: [3, -9.6], look: -0.6 }); p.paint(flat(37, 54, 22, 2.6, -0.4), INK.black, { tone: 1 }).paint(flat(38.6, 56.6, 2, 4), INK.black, { tone: 0.6 }).paint(flat(55.4, 56.6, 2, 4), INK.black, { tone: 0.6 }); p.paint(ellipse(53, 52.6, 1.9, 2.2), INK.bronze, { tone: 1 });
    zhong(p, 24, 88, 1.5, { look: 0.8, right: [6.6, -13.4] }); bao(p, 74, 88, 1.5, { look: -0.8, pose: 'fold' });
    for (const [x, ink, s] of [[8, INK.leaf, 1.05], [88, INK.black, 1.05]]) { person(p, x, 76, s, ink, { robe: true, pose: 'fold', look: x < 48 ? 0.8 : -0.8 }); crown(p, x, 76, s, INK.black, INK.bronze); }
    ding(p, 48, 87, 0.95);
    return p;
  },
  // 성문 밖에서 소뿔을 두드리는 영척
  oxHorn() {
    const p = sky(INK.dawn, (y) => 0.9 + y / 26);
    sun(p, 80, 20, 6); ridge(p, INK.far, 40, 10, 5, 0.3); wall(p, 27, 19, INK.sand, { towers: [3, 25], tone: -0.1, to: 44 }); p.paint(curve([[9, 46], [9, 35], [14, 32], [19, 35], [19, 46]]), INK.black, { tone: -0.2 }); hall(p, 14, 26, 0.34, 0); field(p, 45, INK.grass, -0.1);
    p.paint(curve([[9, 46], [19, 46], [60, 58], [96, 60], [96, 70], [50, 68]]), INK.sand, { tone: 0.2 });
    // 지나가던 환공의 수레
    horses(p, 57, 60, 0.62, [INK.horse, INK.ginger]); cart(p, 36, 61, 0.76, { canopy: INK.qiguo }, () => { huan(p, 36, 53, 0.78, { look: 0.8, right: [7, -13] }); }); guard(p, 13, 60, 0.7, INK.qiguo, { look: 0.8 });
    ox(p, 32, 86, 1.75, INK.ginger, { tone: 0.2 });
    for (const [x, tone] of [[51, 0.4], [55, 0.9]]) p.paint(curve([[x - 2, 64], [x - 1.4, 58], [x + 3, 52], [x + 7, 51], [x + 4, 55], [x + 2, 60], [x + 1.6, 64]]), INK.cream, { tone });
    const n = [80, 86, 1.6];
    person(p, ...n, INK.sand, { skin: INK.tan, hat: INK.hair, robe: false, legs: INK.leather, stride: 1.4, look: -0.8, left: [-8.4, -15.4], right: [3.4, -10], wear: () => { for (const [dx, dy] of [[-3.4, -8], [0.8, -13.4]]) p.paint(flat(80 + dx * 1.6, 86 + dy * 1.6, 3.6, 3.4), INK.stone, { tone: 0.6 }); } }); p.paint(ellipse(80, 43, 3.2, 2.8), INK.hair, { tone: 0.6 }).paint(ellipse(79.6, 57.6, 0.9, 0.8), INK.rome, { tone: -1.4, edge: false }); chinBeard(p, ...n, INK.hair, 1);
    p.paint(limb(68, 62, 0.8, 59, 53, 0.7), INK.leather, { tone: 0.9 }); for (const [x, y, x2, y2] of [[60, 48, 61, 44], [56, 48, 54, 44], [64, 50, 68, 47]]) p.paint(limb(x, y, 0.45, x2, y2, 0.45), INK.dawn, { tone: 2 });
    rushes(p, 0, 91, 5, INK.leaf, 0.8);
    return p;
  },
  // 맹세의 단 위에서 뽑힌 비수
  daggerAltar() {
    const p = sky(INK.silver, (y) => 0.5 + y / 26);
    ridge(p, INK.far, 44, 14, 8, 0.2); field(p, 46, INK.bamboo, -0.3);
    for (const [x, ink] of [[8, INK.luguo], [80, INK.qiguo]]) banner(p, ink, x, 12, 40);
    for (const [x, ink] of [[5, INK.luguo], [15, INK.luguo], [24, INK.luguo], [73, INK.qiguo], [83, INK.qiguo], [92, INK.qiguo]]) guard(p, x, 58, 0.74, ink, { look: x < 48 ? 0.8 : -0.8 });
    altar(p, 48, 90, 44, 4, 6.4); p.paint(flat(41, 71, 14, 19), INK.sand, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0.3) });
    ding(p, 48, 67, 0.7);
    // 환공의 소매를 잡은 조말
    huan(p, 62, 66, 1.45, { look: -0.8, right: [6, -19], left: [-4.6, -13] });
    p.paint(limb(37, 38, 2, 30, 50, 1.6), INK.iron, { tone: 0.2 });
    person(p, 44, 66, 1.45, INK.iron, { skin: INK.jujube, hat: INK.hair, look: 0.8, robe: true, right: [7.4, -13.4], left: [4, -10.4] }); p.paint(ellipse(44, 27, 3, 2.6), INK.hair, { tone: 0.6 }); chinBeard(p, 44, 66, 1.45, INK.hair, 1.4);
    p.paint(shape([[53.6, 45], [57, 40.6], [59.4, 38.6], [58.4, 42.4], [55.2, 47]], { round: 0.5 }), INK.steel, { tone: 1.6 }).paint(limb(52, 43.6, 0.7, 56, 47.2, 0.7), INK.bronze, { tone: 1.2 });
    lord(p, 24, 66, 1.3, INK.luguo, INK.yellow, { look: 0.8, pose: 'open' }); zhong(p, 80, 68, 1.35, { look: -0.8, left: [-7, -14] });
    return p;
  },
  // 연나라의 벌판. 구원을 청하고, 또 배웅하던 길
  yanField() {
    const p = sky(INK.far, (y) => 1.7 + y / 34);
    ridge(p, INK.far, 40, 22, 9, 0.5); ridge(p, INK.rock, 45, 12, 4, 0.2); for (let x = 2; x < 96; x += 2) if (cloud(x, 3, 12, 6) > 0.52) p.paint(ellipse(x, 47, 2, 1.2), INK.snow, { tone: 0.6 });
    field(p, 46, INK.bamboo, 0.1); p.paint(curve([[0, 72], [40, 62], [96, 60], [96, 70], [50, 76], [0, 90]]), INK.sand, { tone: 0.4 });
    // 경계의 돌과 도랑
    p.paint(curve([[49, 59], [57, 59], [63, 72], [70, 97], [32, 97], [40, 74]]), INK.sand, { tone: 0.9, detail: (x, y) => (cloud(x, y, 4, 6) - 0.5) * 2 }).paint(curve([[51, 61], [55, 61], [59, 74], [63, 97], [40, 97], [46, 74]]), INK.leather, { tone: -0.9, detail: (x, y) => ((x - 51) * 0.12) + (Math.floor(y + x * 0.2) % 6 === 0 ? -0.7 : 0.1) }).paint(shape([[52, 64], [54, 64], [56, 76], [58, 97], [46, 97], [50, 76]], { round: 0.2 }), INK.black, { tone: -0.2, edge: false });
    p.paint(limb(64, 90, 0.9, 68, 70, 0.9), INK.leather, { tone: 0.9 }).paint(curve([[61, 88], [67, 89], [66, 95], [63, 97], [60.6, 94]]), INK.iron, { tone: 0.8 });
    p.paint(shape([[40, 48], [44, 45.6], [47, 48], [47, 62], [40, 62]], { round: 0.4 }), INK.stone, { tone: 0.6 }); for (const y of [51, 55]) p.paint(limb(42, y, 0.5, 45, y, 0.5), INK.rome, { tone: 0.4 });
    for (const [x, ink] of [[5, INK.yanguo], [13, INK.yanguo], [84, INK.qiguo], [92, INK.qiguo]]) { guard(p, x, 61, 0.76, ink, { look: x < 48 ? 0.8 : -0.8 }); }
    banner(p, INK.yanguo, 17, 22, 38); banner(p, INK.qiguo, 74, 20, 38);
    horses(p, 77, 63, 0.6); cart(p, 62, 64, 0.62, { canopy: INK.qiguo });
    lord(p, 24, 86, 1.5, INK.yanguo, INK.snow, { look: 0.8, right: [6.6, -13] }); huan(p, 74, 86, 1.45, { look: -0.8, left: [-6.6, -13] }); zhong(p, 90, 84, 1.3, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 물가에서 말 앞을 달려가는 한 자 키의 신
  beierPass() {
    const p = sky(INK.silver, (y) => 1 + y / 30);
    p.paint(curve([[-4, 60], [2, 22], [12, 6], [24, 14], [32, 34], [40, 60]]), INK.rock, { tone: 0.1, detail: (x, y) => (cloud(x * 1.4, y * 0.6, 10, 8) - 0.5) * 2.4 }).paint(curve([[60, 60], [66, 30], [76, 10], [88, 2], [100, 20], [100, 60]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x * 1.4, y * 0.6, 10, 5) - 0.5) * 2.4 }); pine(p, 10, 26, 0.5); pine(p, 84, 24, 0.5);
    ridge(p, INK.far, 52, 12, 3, 0.8); field(p, 54, INK.grass, -0.3);
    p.paint(curve([[42, 54], [56, 54], [72, 68], [96, 74], [96, 90], [60, 82], [40, 66]]), INK.water, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.sin(x / 5) * 2) % 5 === 0 ? 1 : 0) });
    // 옷자락을 걷어쥔 작은 신
    p.paint(ellipse(54, 71, 10, 3), INK.cream, { tone: 1, edge: false, contrast: 0.3, clip: (x, y) => noise(Math.floor(x * 2), Math.floor(y * 2), 5) < 0.5 });
    person(p, 55, 71, 0.68, INK.rome, { hat: INK.black, skin: INK.pale, robe: false, legs: INK.pale, stride: 2.2, look: 0.8, right: [4.6, -7.4], left: [-5, -12] }); crown(p, 55, 71, 0.68, INK.black, INK.yellow); chinBeard(p, 55, 71, 0.68, INK.snow, 4);
    p.paint(curve([[56.4, 64], [60, 66], [59, 69], [56, 67.6]]), INK.rome, { tone: 0.8 });
    rider(p, 24, 82, 1.35, INK.qiguo, INK.snow, { hat: INK.hair, run: false, hand: [7, -16] }); beads(p, 25.6, 79.4, 1.25, INK.black);
    // 당겼다가 놓지 못한 활
    p.paint(limb(37, 50, 0.9, 41, 60, 0.9), INK.leather, { tone: 0.9 }).paint(limb(41, 60, 0.9, 37, 70, 0.9), INK.leather, { tone: 0.9 }).line(INK.cream, 4, 37, 50, 35, 60, 0.5).line(INK.cream, 4, 35, 60, 37, 70, 0.5).line(INK.cream, 3, 34, 60, 45, 60, 0.7);
    zhong(p, 79, 66, 1, { look: -0.8, left: [-7, -14] }); person(p, 91, 66, 1, INK.leaf, { look: -0.8, robe: true }); crown(p, 91, 66, 1, INK.leaf, INK.bronze);
    return p;
  },
  // 길을 잃은 겨울. 풀어 놓은 늙은 말
  oldHorse() {
    const p = sky(INK.silver, (y) => 0.2 + y / 26);
    ridge(p, INK.far, 42, 12, 5, 0.3); ridge(p, INK.sand, 50, 10, 8, -0.3);
    p.paint(flat(0, 48, SIZE, 48), INK.sand, { tone: 0, detail: (x, y) => { const k = Math.sin((y + Math.sin(x / 13) * 4) * 0.7); return k > 0.6 ? 0.9 : k < -0.7 ? -0.6 : 0; } });
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(noise(i, 1, 6) * 96, 54 + noise(i, 2, 6) * 40, 4 + noise(i, 3, 6) * 5, 1), INK.snow, { tone: 0.7 });
    // 지친 행렬
    for (const [x, y, s] of [[5, 62, 0.62], [13, 61, 0.62], [21, 62, 0.62], [29, 61, 0.62]]) guard(p, x, y, s, INK.qiguo, { arms: x % 2 === 1 && x !== 21 }); banner(p, INK.qiguo, 9, 22, 34);
    zhong(p, 17, 87, 1.4, { look: 0.8, right: [7.6, -14] }); huan(p, 37, 85, 1.35, { look: 0.8, pose: 'fold' });
    // 고삐 없이 앞서가는 늙은 말
    standing(p, 67, 82, 1.45, INK.silver, { mane: INK.snow, tone: 0.2 }); for (const [x, y] of [[52, 86], [57, 84.6], [62, 86.6]]) p.paint(ellipse(x, y, 1.4, 0.8), INK.leather, { tone: -0.2 });
    flakes(p, 70, 23);
    return p;
  },
  // 벼슬아치의 수레를 탄 학과 갑옷을 받아 든 사람들
  craneCarts() {
    const p = sky(INK.far, (y) => 1.8 + y / 32);
    ridge(p, INK.far, 36, 8, 4, 0.5); wall(p, 30, 16, INK.sand, { towers: [8, 88], tone: 0 }); hall(p, 48, 32, 0.6, 0.1); paving(p, 46, INK.stone, 0);
    for (const [x, coats] of [[30, [INK.horse]], [78, [INK.ginger]]]) { horses(p, x + 15, 65, 0.66, coats); cart(p, x - 6, 66, 0.82, { canopy: x < 48 ? INK.zhuxia : INK.rome }, () => { crane(p, x - 9, 57, 0.92); crane(p, x - 2, 57, 0.8, { side: 1, up: false }); }); }
    crane(p, 52, 76, 1.2, { side: -1 });
    // 갑옷을 도로 내미는 병사
    for (const [x, look] of [[14, 0.8], [32, 0.8], [72, -0.8], [88, -0.8]]) guard(p, x, 89, 1.25, INK.zhuxia, { arms: x === 14 || x === 88, metal: x === 32 ? INK.hair : INK.iron, look, ...(x === 32 ? { left: [4, -9], right: [7, -10] } : x === 72 ? { left: [-8, -15], right: [3.4, -9.6] } : {}) });
    p.paint(curve([[36, 72], [40, 70], [43, 73], [46, 70], [50, 72], [51, 77], [47.6, 77], [48.6, 87], [37.4, 87], [38.4, 77], [35, 77]]), INK.leather, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 3 === 0 || Math.floor(x + (Math.floor(y / 3) % 2) * 1.5) % 3 === 0 ? -1.1 : 0.4) }).paint(limb(37.6, 82, 0.8, 48.4, 82, 0.8), INK.zhuxia, { tone: 0.9 });
    return p;
  },
  // 채희가 흔드는 배
  lotusBoat() {
    const p = sky(INK.water, (y) => 1.9 + y / 34);
    ridge(p, INK.leaf, 36, 10, 6, 0.2); hall(p, 24, 38, 0.56, 0); willow(p, 84, 44, 1.1); willow(p, 66, 40, 0.7); waves(p, INK.water, 40, 0.4); glitter(p, 48, 44);
    for (const [x, y, s] of [[8, 52, 1], [22, 48, 0.8], [88, 56, 1], [74, 50, 0.8], [6, 84, 1.3], [90, 84, 1.4], [24, 90, 1.2], [70, 91, 1.2]]) lotus(p, x, y, s); for (const [x, y, s] of [[14, 52, 0.9], [84, 60, 1], [12, 86, 1.2], [80, 90, 1.2]]) bloom(p, x, y, s);
    // 기운 배
    huan(p, 32, 70, 1.4, { look: 0.8, left: [-7.6, -9], right: [6, -21] }); p.paint(ellipse(32.6, 45, 0.8, 0.8), INK.rome, { tone: -1.4, edge: false });
    gown(p, 63, 67, 1.45, INK.persia, INK.hair, { look: -0.8, reach: [9, -9] }); p.paint(ellipse(63, 31, 5, 3.6), INK.hair, { tone: 0.8 }).paint(limb(55, 31, 0.6, 72, 28, 0.6), INK.bronze, { tone: 1.2 }).paint(ellipse(72.6, 29.4, 1, 1.6), INK.leaf, { tone: 1 });
    p.paint(curve([[10, 58], [16, 68], [34, 72], [62, 69], [80, 62], [86, 52], [82, 74], [66, 82], [32, 85], [16, 78]]), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.1) % 5 === 0 ? -0.9 : 0.1) }).paint(limb(12, 60, 1.1, 34, 72, 1.1), INK.rome, { tone: 0.8 }).paint(limb(34, 72, 1.1, 62, 69, 1.1), INK.rome, { tone: 0.8 }).paint(limb(62, 69, 1.1, 85, 54, 1.1), INK.rome, { tone: 0.8 });
    for (const [x, y, r] of [[14, 84, 11], [44, 89, 15], [80, 79, 11]]) p.paint(limb(x - r, y, 0.6, x + r, y - 1, 0.6), INK.snow, { tone: 0.8 }); for (const [x, y] of [[8, 66], [5, 72], [88, 66], [91, 60], [84, 72]]) p.paint(ellipse(x, y, 1.1, 1.7), INK.snow, { tone: 1 });
    return p;
  },
  // 소릉의 들. 환공과 굴완이 한 수레를 타고 늘어선 군사를 둘러본다
  shaolingMeet() {
    const p = sky(INK.water, (y) => 1.8 + y / 34);
    ridge(p, INK.far, 38, 18, 11, 0.5); ridge(p, INK.leaf, 44, 9, 4, 0.1); field(p, 44, INK.grass, 0.1);
    const flags = [INK.qiguo, INK.luguo, INK.zhuxia, INK.zhouwang, INK.yanguo, INK.qiguo, INK.zhuxia]; flags.forEach((ink, i) => { if (i !== 3) banner(p, ink, 3 + i * 13, 17 + (i % 2) * 3, 30); });
    for (let row = 0; row < 2; row += 1) for (let i = 0; i < 12; i += 1) { const x = 4 + i * 8 + row * 3; if (row && x > 88) continue; guard(p, x, 52 + row * 6, 0.56, flags[(i + row) % 7]); }
    p.paint(curve([[0, 74], [96, 70], [96, 94], [0, 96]]), INK.sand, { tone: 0.3, detail: (x, y) => (Math.floor(y + Math.sin(x / 9)) % 5 === 0 ? -0.7 : 0.1) });
    horses(p, 72, 86, 1.12, [INK.horse, INK.ginger]);
    cart(p, 36, 89, 1.5, { canopy: INK.qiguo }, () => {
      person(p, 48, 76, 1.3, INK.black, { look: -0.8, robe: true, right: [5, -10], left: [-5, -13] }); trimmed(p, 48, 76, 1.3, INK.chuguo)(); chinBeard(p, 48, 76, 1.3, INK.hair, 2); crown(p, 48, 76, 1.3, INK.chuguo, INK.bronze);
      huan(p, 25.4, 76, 1.3, { look: 0.8, right: [6, -15] });
    });
    zhong(p, 90, 91, 1.15, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 규구. 섬돌을 내려와 절하고 제사 고기를 받는다
  kuiqiu() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 28);
    ridge(p, INK.far, 40, 8, 9, 0.4); field(p, 42, INK.grass, 0); for (const [i, ink] of [INK.zhuxia, INK.luguo, INK.caiguo, INK.yanguo].entries()) banner(p, ink, [4, 18, 66, 80][i], 14, 34);
    for (const [x, ink, bead] of [[8, INK.zhuxia, INK.yellow], [20, INK.luguo, INK.yellow], [78, INK.snow, INK.cream], [90, INK.yanguo, INK.snow]]) lord(p, x, 60, 0.86, ink, bead, { look: x < 48 ? 0.8 : -0.8, pose: 'fold' });
    altar(p, 48, 72, 30, 3, 6.4); p.paint(flat(41, 55, 14, 17), INK.sand, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0.3) });
    // 재공과 굽 높은 그릇
    person(p, 48, 54, 1.42, INK.black, { hat: INK.snow, robe: true, left: [-3, -12], right: [3, -12], look: 0 }); trimmed(p, 48, 54, 1.42, INK.zhouwang)(); chinBeard(p, 48, 54, 1.42, INK.snow, 4); beads(p, 48, 54, 1.42, INK.black, INK.rome);
    p.paint(limb(48, 38, 1, 48, 42, 1), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 37.4, 6, 2.2), INK.bronze, { tone: 1 }).paint(curve([[43.6, 36.4], [46, 32.6], [50, 32.6], [52.4, 36.4]]), INK.jujube, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? 1.2 : -0.2) });
    crouch(p, 50, 87, 1.55, INK.qiguo, { side: -1 }); p.paint(flat(22, 84.4, 8, 2.2), INK.black, { tone: 1 }).paint(ellipse(26, 83, 3, 2), INK.black, { tone: 0.8 });
    zhong(p, 80, 88, 1.35, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 병상의 관중과 찾아온 환공
  lastQuestion() {
    const p = room(40, 36);
    p.paint(flat(10, 6, 50, 4), INK.leather, { tone: 0.8 }); for (const x of [11, 58]) p.paint(curve([[x - 4, 9], [x + 5, 9], [x + 2, 30], [x + 4, 56], [x - 5, 56], [x - 2, 30]]), INK.water, { tone: 0.2, detail: (a) => (Math.floor(a) % 3 === 0 ? -0.9 : 0.2) });
    // 베개에 기댄 관중
    p.paint(curve([[13, 46], [18, 30], [32, 28], [36, 44], [32, 58], [14, 58]]), INK.cream, { tone: 0.5 });
    person(p, 25, 66, 1.45, INK.cream, { hat: INK.silver, robe: true, look: 0.8, right: [7, -13.6], left: [-3, -10], skin: INK.pale }); chinBeard(p, 25, 66, 1.45, INK.silver, 6); p.paint(ellipse(25, 27.4, 3, 2.4), INK.silver, { tone: 0.8 });
    p.paint(flat(8, 60, 56, 8), INK.leather, { tone: 0.8 }).paint(flat(11, 68, 3, 9), INK.leather, { tone: 0.2 }).paint(flat(58, 68, 3, 9), INK.leather, { tone: 0 });
    p.paint(curve([[9, 61], [12, 51], [26, 49], [46, 51], [62, 55], [63, 61]]), INK.water, { tone: 0.2, detail: (x, y) => ((Math.floor((x + y) / 4) + Math.floor((x - y + 100) / 4)) % 2 ? 0.7 : -0.4) });
    huan(p, 54, 85, 1.5, { old: true, look: -0.8, left: [-6.4, -14] });
    // 문밖에 서 있는 두 사람
    p.paint(flat(74, 20, 20, 50), INK.black, { tone: -0.4 }).paint(flat(72.4, 18, 23, 2.6), INK.leather, { tone: 0.8 }); person(p, 80, 70, 1, INK.iron, { hat: INK.black, skin: INK.pale, robe: true, look: -0.8, tone: -0.2 }); person(p, 89, 71, 1, INK.cream, { hat: INK.jujube, skin: INK.pale, robe: true, look: -0.8, tone: -0.2, left: [-2, -11], right: [2, -11] }); p.paint(ellipse(89, 59.4, 3, 1.8), INK.bronze, { tone: 0.8 }).paint(ellipse(89, 58.6, 2.4, 0.9), INK.cream, { tone: 1 });
    lampTree(p, 83, 90, 22);
    return p;
  },
  // 봄 강가. 저울을 사이에 둔 두 친구
  springRiver() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    sun(p, 22, 16, 6); ridge(p, INK.far, 42, 14, 3, 0.7); ridge(p, INK.leaf, 46, 7, 8, 0.4); p.paint(flat(0, 44, SIZE, 18), INK.water, { tone: 0.8, detail: (x, y) => (Math.floor(y + Math.sin(x / 6) * 1.6) % 5 === 0 ? 1 : 0) });
    p.paint(curve([[62, 53], [66, 56], [80, 56], [86, 52], [78, 54], [70, 54]]), INK.leather, { tone: 0.6 }).paint(limb(73, 54, 0.5, 73, 38, 0.5), INK.leather, { tone: 0.6 }).paint(shape([[74, 39], [82, 48], [74, 51]], { round: 0.4 }), INK.cream, { tone: 1 });
    p.paint(curve([[0, 62], [30, 58], [62, 60], [96, 57], [96, 98], [0, 98]]), INK.grass, { tone: 0.4, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 }); willow(p, 88, 62, 1.35); willow(p, 7, 60, 1);
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(noise(i, 1, 9) * 96, 64 + noise(i, 2, 9) * 30, 0.9, 0.8), i % 3 ? INK.persia : INK.yellow, { tone: 1.4 });
    p.paint(curve([[12, 80], [20, 71], [76, 71], [85, 80], [72, 91], [24, 91]]), INK.bamboo, { tone: 0.7, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.4 : 0.3) });
    zhong(p, 33, 76, 1.55, { sit: true, old: true, look: 0.8, right: [5.6, -11] }); bao(p, 64, 76, 1.55, { sit: true, old: true, look: -0.8, left: [-5.6, -11] });
    // 술잔 둘과 오래된 저울
    p.paint(flat(41, 79, 15, 2.4, -0.4), INK.leather, { tone: 1 }).paint(flat(42, 81.4, 1.6, 4), INK.leather, { tone: 0.4 }).paint(flat(53.4, 81.4, 1.6, 4), INK.leather, { tone: 0.4 }); for (const x of [43.6, 53.4]) p.paint(ellipse(x, 78, 1.7, 1.3), INK.bronze, { tone: 1.2 });
    p.paint(limb(48.5, 67, 0.5, 48.5, 79, 0.6), INK.bronze, { tone: 1 }).paint(limb(43.6, 69, 0.5, 53.4, 69, 0.5), INK.bronze, { tone: 1.3 }); for (const x of [43.8, 53.2]) p.line(INK.leather, 3, x, 69, x - 1.6, 73.4, 0.4).line(INK.leather, 3, x, 69, x + 1.6, 73.4, 0.4).paint(ellipse(x, 73.8, 2.2, 0.9), INK.bronze, { tone: 1.2 });
    for (let i = 0; i < 16; i += 1) p.paint(ellipse(noise(i, 4, 9) * 96, noise(i, 5, 9) * 56, 0.8, 0.6), INK.persia, { tone: 1.8 });
    return p;
  },
};
