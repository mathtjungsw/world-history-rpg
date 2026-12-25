import { INK } from './palette.js';
import { crouch, fallen, gown, horseHead, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { column, field, house, paving, sun, wall, woods } from './scenes-hellas.js';
import { chapel, crowd } from './scenes-jeanne.js';
import { seaView, snowField } from './scenes-napoleon.js';
import { pavilion, tents } from './scenes-saladin.js';
import { lamp, rain } from './scenes-tang.js';

// 술레이만 대제 편의 배경. 쉴레이마니예의 네 첨탑과 큰 돔, 예니체리의 모자, 재상의 터번은 남아 있는 건물과 그림을 따랐고 나머지는 게임용 각색이다.

// ---- 사람

const caftan = (x, y, size, trim, sit = false) => (p) => {
  for (const dy of sit ? [-14.4, -12.6] : [-14.4, -12.6, -8.6, -6.6]) p.paint(limb(x - 1.1 * size, y + dy * size, 0.3 * size, x + 1.1 * size, y + dy * size, 0.3 * size), trim, { tone: 1.2, edge: false });
  for (const [dx, dy] of sit ? [] : [[-3, -7.6], [3, -7], [-3.4, -4], [3.4, -3.6]]) for (const [a, b] of [[0, -0.6], [-0.6, 0.4], [0.6, 0.4]]) p.paint(ellipse(x + (dx + a) * size, y + (dy + b) * size, 0.36 * size, 0.36 * size), trim, { tone: 1.2, edge: false });
};
export const bristle = (p, x, y, size, ink, long = 1) => {
  p.paint(curve([[x - 3 * size, y - 19.4 * size], [x - 1.4 * size, y - 18.6 * size], [x + 1.4 * size, y - 18.6 * size], [x + 3 * size, y - 19.4 * size], [x + 2.4 * size, y - 16.4 * size], [x, y - (15.6 - long * 1.6) * size], [x - 2.4 * size, y - 16.4 * size]]), ink, { tone: 0.6, detail: (px) => (Math.floor((px - x) / size * 2.4 + 40) % 2 === 0 ? -0.6 : 0.2) });
  p.paint(limb(x - 0.8 * size, y - 17.7 * size, 0.18 * size, x + 0.8 * size, y - 17.7 * size, 0.18 * size), INK.black, { tone: -1, edge: false });
};
// 둥글고 큰 터번을 쓴 사람
export function turban(p, x, y, size, ink, { trim = INK.bronze, cloth = INK.snow, cap = INK.rome, plume = null, beard = null, long = 1, tall = false, lift = 0, ...more } = {}) {
  person(p, x, y, size, ink, { skin: INK.tan, robe: true, hat: cloth, wear: more.back ? undefined : caftan(x, y + lift * size, size, trim, more.sit), ...more });
  const at = (dx, dy) => [x + dx * size, y + (dy + lift) * size];
  if (beard && !more.back) bristle(p, x, y + lift * size, size, beard, long);
  if (tall) {
    p.paint(shape([at(-3.4, -23), at(-3.8, -30.4), at(3.8, -30.4), at(3.4, -23)], { round: 0.3 }), cloth, { tone: 0.6, detail: (px, py) => (Math.floor((px + py) / size * 0.9 + 60) % 3 === 0 ? -0.8 : 0.2) }).paint(ellipse(...at(0, -30.6), 3.4 * size, 0.9 * size), cap, { tone: 0.7 });
    p.paint(ellipse(...at(0, -23.6), 5 * size, 1.9 * size), cloth, { tone: 0.8 });
    return;
  }
  p.paint(ellipse(...at(0, -28.4), 2.6 * size, 1.6 * size), cap, { tone: 0.6 });
  if (plume) p.paint(curve([at(-0.6, -26), at(-1.4, -30), at(-0.4, -33), at(1.6, -34), at(1, -30), at(0.8, -26)]), plume, { tone: 0.9 });
  p.paint(curve([at(-4.2, -21.8), at(-6, -24), at(-5, -27), at(0, -28.6), at(5, -27), at(6, -24), at(4.2, -21.8), at(0, -23)]), cloth, { tone: 0.7, detail: (px, py) => (Math.floor((Math.abs(px - x) + (py - y) * 0.4) / size * 0.9 + 60) % 2 === 0 ? -0.5 : 0.3) });
  if (plume) p.paint(ellipse(...at(0, -25), 0.9 * size, 1 * size), INK.leaf, { tone: 1.2 });
}
// 술레이만. 늙을수록 수염이 희어진다.
const sultan = (p, x, y, size, { age = 0, ...more } = {}) => turban(p, x, y, size, more.ink ?? INK.osman, { plume: INK.snow, beard: [INK.hair, INK.iron, INK.snow][age], long: 1 + age, ...more });
const vizier = (p, x, y, size, ink, more = {}) => turban(p, x, y, size, ink, { tall: true, beard: INK.hair, cap: ink, ...more });
// 뒤로 늘어진 흰 모자의 예니체리
export function janissary(p, x, y, size, ink = INK.osman, { gun = false, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (gun) p.paint(limb(...at(5.4, -28), 0.5 * size, ...at(5, -6), 0.6 * size), INK.iron, { tone: 0.8 }).paint(limb(...at(5.1, -12), 0.8 * size, ...at(5, -2), 1.2 * size), INK.leather, { tone: 0.6 });
  p.paint(curve([at(1, -29), at(4.6, -28), at(6.4, -23), at(6, -15), at(4, -15), at(3.6, -22)]), INK.snow, { tone: 0 });
  person(p, x, y, size, ink, { skin: INK.tan, robe: false, legs: INK.water, boots: INK.yellow, hat: INK.snow, ...more });
  p.paint(curve([at(-4, -22), at(-3.8, -28), at(-1.4, -31), at(2.6, -30.6), at(4.2, -27), at(4, -22), at(0, -23)]), INK.snow, { tone: 0.8 });
  p.paint(limb(...at(-4, -22.6), 0.8 * size, ...at(4, -22.6), 0.8 * size), INK.bronze, { tone: 0.8 }).paint(limb(...at(0, -28), 0.7 * size, ...at(0, -23), 0.7 * size), INK.bronze, { tone: 1.1 });
  if (!more.back) p.paint(limb(...at(-1.8, -18.1), 0.4 * size, ...at(1.8, -18.1), 0.4 * size), INK.hair, { tone: 0.6, edge: false });
}
const corps = (p, xs, y, size, ink, more) => xs.forEach((x, i) => janissary(p, x, y + (i % 2) * size * 1.4, size, ink, more));
// 털모자를 쓴 헝가리 사람
function magyar(p, x, y, size, ink = INK.hungary, { felt = INK.rome, feather = true, beard = INK.leather, ...more } = {}) {
  person(p, x, y, size, ink, { robe: false, legs: INK.rome, boots: INK.yellow, hat: INK.leather, wear: () => { for (const dy of [-15, -13.4, -9.2, -7.4]) p.paint(limb(x - 2 * size, y + dy * size, 0.3 * size, x + 2 * size, y + dy * size, 0.3 * size), INK.bronze, { tone: 1.2, edge: false }); }, ...more });
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (beard) bristle(p, x, y, size, beard, 0.6);
  if (feather) p.paint(curve([at(2.4, -25), at(3.4, -30), at(5.4, -33), at(5.4, -28.6), at(3.8, -24.6)]), INK.snow, { tone: 0.8 });
  p.paint(curve([at(-3, -24), at(-2.4, -28.6), at(1, -30), at(3, -28), at(3.2, -24)]), felt, { tone: 0.6 }).paint(limb(...at(-3.6, -23.4), 1.3 * size, ...at(3.6, -23.4), 1.3 * size), INK.leather, { tone: 0.5 });
}
// 검은 옷에 흰 십자를 단 기사
function knight(p, x, y, size, { beard = INK.snow, hat = INK.snow, ...more } = {}) {
  person(p, x, y, size, INK.black, { robe: true, hat, skin: INK.pale, wear: () => p.paint(limb(x - 2 * size, y - 14.4 * size, 0.45 * size, x - 2 * size, y - 11.4 * size, 0.45 * size), INK.snow, { tone: 1.2 }).paint(limb(x - 3.4 * size, y - 13 * size, 0.45 * size, x - 0.6 * size, y - 13 * size, 0.45 * size), INK.snow, { tone: 1.2 }), ...more });
  if (beard) bristle(p, x, y, size, beard, 2);
}

// ---- 장소와 물건

// 무늬 타일을 두른 궁의 방. 아치 창과 낮은 자리가 있다.
export function divan({ night = false, back = INK.water, seat = INK.rome, tile = INK.water } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.cream, { tone: night ? -1.5 : -0.5, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 34) / 40 });
  for (const x of [26, 48, 70]) {
    p.paint(curve([[x - 8, 34], [x - 8, 17], [x - 6, 9], [x, 3], [x + 6, 9], [x + 8, 17], [x + 8, 34]]), night ? INK.night : INK.far, { tone: night ? 0.6 : 2 });
    for (const dx of [-4, 0, 4]) p.paint(limb(x + dx, 6, 0.35, x + dx, 34, 0.35), INK.bronze, { tone: 0.4, edge: false });
    for (const dy of [14, 21, 28]) p.paint(limb(x - 7.6, dy, 0.35, x + 7.6, dy, 0.35), INK.bronze, { tone: 0.4, edge: false });
  }
  // 푸른 무늬 타일
  p.paint(flat(0, 35, SIZE, 17), INK.snow, { tone: night ? -0.8 : 0.4, detail: (x, y) => { const [u, v] = [((x % 6) + 6) % 6 - 3, (y - 35) % 6 - 3]; const r = Math.abs(u) + Math.abs(v); return r < 1 ? -2 : r > 2.4 && r < 3.1 ? -1.2 : 0.2; } });
  for (let x = 2; x < SIZE; x += 6) for (let y = 38; y < 52; y += 6) p.paint(ellipse(x + 1, y, 1.5, 1.5), (x + y) % 4 ? tile : INK.rome, { tone: night ? 0 : 0.8, edge: false });
  p.paint(flat(0, 33.6, SIZE, 1.8), INK.bronze, { tone: 0.4 }).paint(flat(0, 51, SIZE, 1.8), back, { tone: 0.2 });
  p.paint(flat(0, 52.6, SIZE, 44), seat, { tone: night ? -0.9 : -0.3, detail: (x, y) => (Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5) < 2 ? 1.6 : Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5) < 3 ? -1 : 0) });
  return p;
}
export const cushion = (p, x, y, w, ink) => p.paint(curve([[x - w, y], [x - w * 1.04, y - 4], [x - w * 0.8, y - 7], [x + w * 0.8, y - 7], [x + w * 1.04, y - 4], [x + w, y]]), ink, { tone: 0.6, detail: (px) => (Math.floor(px) % 6 === 0 ? -0.8 : 0.2) }).paint(ellipse(x - w, y - 5, 1, 1), INK.bronze, { tone: 1 }).paint(ellipse(x + w, y - 5, 1, 1), INK.bronze, { tone: 1 });
// 금실로 꾸민 술탄의 큰 천막. 앞자락이 걷혀 있다.
function royalTent(p, x, y, size, { ink = INK.osman, open = true, tone = 0.3 } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const [dx, dy] of [[-24, 0], [24, 0]]) p.paint(limb(...at(dx, dy), 0.3 * size, ...at(dx * 0.5, -16), 0.3 * size), INK.sand, { tone: 0.4, edge: false });
  p.paint(shape([at(-18, 0), at(-16, -14), at(16, -14), at(18, 0)], { round: 0.2 }), ink, { tone: tone - 0.3, detail: (px) => (Math.floor((px - x) / size + 60) % 6 < 1 ? -0.9 : 0.1) });
  p.paint(curve([at(-19, -12.6), at(-9, -21), at(-3, -27), at(0, -31), at(3, -27), at(9, -21), at(19, -12.6), at(0, -11.4)]), ink, { tone: tone + 0.2, detail: (px, py) => (Math.floor((px - x) / Math.max(4, py - y + 33 * size) * 9 + 60) % 2 ? -0.5 : 0.3) });
  for (let i = -6; i <= 6; i += 1) p.paint(ellipse(...at(i * 2.9, -11.6), 1.5 * size, 1.9 * size), INK.bronze, { tone: tone + 0.6 });
  for (const dx of [-12, 12]) p.paint(curve([at(dx - 3, -2), at(dx - 3, -7), at(dx, -10), at(dx + 3, -7), at(dx + 3, -2)]), INK.bronze, { tone: tone + 0.3 }).paint(ellipse(...at(dx, -5.4), 1.6 * size, 2.2 * size), INK.leaf, { tone: tone + 0.4 });
  if (open) p.paint(curve([at(-6.4, 0), at(-5.6, -9), at(0, -12), at(5.6, -9), at(6.4, 0)]), INK.leather, { tone: -1.3 }).paint(curve([at(-7, 0), at(-6.4, -10), at(-3, -11.4), at(-4.6, -5), at(-5, 0)]), INK.bronze, { tone: tone + 0.3 }).paint(curve([at(7, 0), at(6.4, -10), at(3, -11.4), at(4.6, -5), at(5, 0)]), INK.bronze, { tone });
  p.paint(limb(...at(0, -31), 0.5 * size, ...at(0, -35), 0.4 * size), INK.bronze, { tone: 1 }).paint(ellipse(...at(0, -34), 1.2 * size, 1.2 * size), INK.bronze, { tone: 1.2 });
}
// 말총을 단 깃대
export const tug = (p, x, y, h, tone = 0.6) => {
  p.paint(limb(x, y, 0.6, x, y - h, 0.6), INK.rome, { tone });
  for (const [dx, long] of [[-2.6, 11], [2.6, 12], [0, 14]]) p.paint(curve([[x + dx * 0.4 - 0.8, y - h + 2], [x + dx - 1.4, y - h + 6], [x + dx * 1.2 - 1, y - h + long], [x + dx * 1.2 + 0.8, y - h + long - 1.6], [x + dx + 1.4, y - h + 6], [x + dx * 0.4 + 0.8, y - h + 2]]), INK.horse, { tone: 0.3 - Math.abs(dx) * 0.1, detail: (px) => (Math.floor(px * 2) % 3 === 0 ? -0.9 : 0.3) });
  p.paint(limb(x - 2, y - h + 1.6, 0.8, x + 2, y - h + 1.6, 0.8), INK.bronze, { tone: 0.8 }).paint(ellipse(x, y - h - 1, 1.8, 2), INK.bronze, { tone: 1.2 });
};
// 연필처럼 뾰족한 첨탑. 발코니 수를 rings로 정한다.
const minaret = (p, x, y, h, w = 1.8, { rings = 2, tone = 0.2, ink = INK.stone } = {}) => {
  p.paint(shape([[x - w, y], [x - w * 0.8, y - h], [x + w * 0.8, y - h], [x + w, y]], { round: 0.1 }), ink, { tone, detail: (px) => (px > x + w * 0.2 ? -0.5 : 0.2) }).paint(shape([[x - w, y - h + 0.6], [x, y - h - 10], [x + w, y - h + 0.6]], { round: 0.1 }), INK.roof, { tone: tone + 0.3 });
  for (let i = 0; i < rings; i += 1) p.paint(flat(x - w * 1.5, y - h + 5 + i * 9, w * 3, 1.6, -0.2), ink, { tone: tone + 0.7 });
  p.paint(limb(x, y - h - 10, 0.3, x, y - h - 13, 0.3), INK.bronze, { tone: 1.2 });
};
// 큰 돔을 반쪽 돔이 떠받치는 모스크
function mosque(p, x, y, size, { tone = 0.2, towers = 4, ink = INK.stone, lead = INK.roof } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const cap = (dx, dy, w, h, light = 0) => { p.paint(curve([at(dx - w, dy), at(dx - w * 0.9, dy - h * 0.55), at(dx - w * 0.5, dy - h * 0.92), at(dx, dy - h), at(dx + w * 0.5, dy - h * 0.92), at(dx + w * 0.9, dy - h * 0.55), at(dx + w, dy)]), lead, { tone: tone + 0.5 + light, detail: (px) => (Math.floor((px - x) / size * 0.8 + 60) % 3 === 0 ? -0.5 : 0.1) }).paint(limb(...at(dx, dy - h), 0.35 * size, ...at(dx, dy - h - 3), 0.25 * size), INK.bronze, { tone: 1.2 }); };
  const arch = (dx, dy, w, h) => p.paint(curve([at(dx - w, dy), at(dx - w, dy - h * 0.6), at(dx, dy - h), at(dx + w, dy - h * 0.6), at(dx + w, dy)]), INK.leather, { tone: -0.9 });
  if (towers > 2) for (const dx of [-24, 24]) minaret(p, x + dx * size, y - 4 * size, 38 * size, 1.4 * size, { rings: 3, tone: tone - 0.1, ink });
  p.paint(flat(...at(-20, -17), 40 * size, 17 * size), ink, { tone, detail: (px, py) => (Math.floor(py / size) % 4 === 0 ? -0.5 : 0.1) });
  p.paint(flat(...at(-13, -27), 26 * size, 11 * size), ink, { tone: tone + 0.2 });
  cap(-14, -17, 6, 7); cap(14, -17, 6, 7);
  cap(0, -27, 12.6, 13, 0.2);
  p.paint(curve([at(-11, -17), at(-10, -24), at(0, -28.6), at(10, -24), at(11, -17)]), ink, { tone: tone + 0.4 });
  for (let i = -3; i <= 3; i += 1) arch(i * 2.7, -18, 0.9, 5 - Math.abs(i) * 0.6);
  for (let i = -4; i <= 4; i += 1) arch(i * 4.2, -8, 1.1, 5);
  for (let i = -3; i <= 3; i += 1) { arch(i * 6, 0, 2.1, 6.4); cap(i * 6, -6.6, 2.8, 3); }
  for (const dx of [-31, 31]) minaret(p, x + dx * size, y, 48 * size, 1.7 * size, { rings: 2, tone: tone + 0.1, ink });
}
// 멀리 보이는 이스탄불. 언덕에 돔과 첨탑이 늘어선다.
function skyline(p, y, tone = -0.2) {
  p.paint(curve([[-6, y + 8], [-6, y - 4], [14, y - 11], [36, y - 14], [60, y - 12], [82, y - 8], [102, y - 2], [102, y + 8]]), INK.leaf, { tone: tone - 0.6 });
  for (const [x, dy, s] of [[24, -9, 0.32], [46, -11, 0.42], [70, -8, 0.3]]) mosque(p, x, y + dy + 4, s, { tone, towers: 2 });
  for (let i = 0; i < 20; i += 1) { const x = 2 + i * 4.9; const top = y - 3 - Math.sin((x / 96) * 3.1) * 5 + noise(i, 1, 3) * 4; p.paint(flat(x, top, 4.4, 5), INK.cream, { tone: tone - 0.2 }).paint(shape([[x - 0.6, top + 0.4], [x + 2.2, top - 2], [x + 5, top + 0.4]], { round: 0.1 }), INK.tribe, { tone: tone - 0.2 }); }
}
// 노를 젓는 갤리선
export function galley(p, x, y, size, { ink = INK.osman, tone = 0.2, sail = true } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(limb(...at(0, -3), 0.7 * size, ...at(0, -26), 0.6 * size), INK.leather, { tone: tone + 0.3 });
  if (sail) p.paint(curve([at(-13, -8), at(-2, -20), at(12, -32), at(13, -20), at(9, -9), at(-2, -7)]), INK.cream, { tone: tone + 0.6, detail: (px, py) => (Math.floor((px + py) / size * 0.5 + 60) % 4 === 0 ? -0.6 : 0.2) }).paint(limb(...at(-14, -7), 0.5 * size, ...at(13, -34), 0.4 * size), INK.leather, { tone: tone + 0.6 });
  p.paint(curve([at(-24, -9), at(-22, 0), at(-14, 3), at(16, 3), at(26, -2), at(33, -4), at(20, -5), at(-16, -5)]), INK.leather, { tone: tone + 0.4, detail: (px, py) => (Math.floor(py / size) % 2 === 0 ? -0.5 : 0.1) });
  p.paint(limb(...at(-20, -4), 0.8 * size, ...at(20, -4), 0.8 * size), ink, { tone: tone + 0.5 }).paint(curve([at(-25, -9), at(-24, -14), at(-16, -14), at(-15, -6)]), ink, { tone: tone + 0.3 });
  for (let i = 0; i < 11; i += 1) p.paint(limb(...at(-14 + i * 2.9, -2), 0.3 * size, ...at(-18 + i * 2.9, 6), 0.45 * size), INK.leather, { tone: tone + 0.8 });
  p.paint(limb(...at(-24, -9), 0.4 * size, ...at(-26, -21), 0.4 * size), INK.leather, { tone }).paint(curve([at(-26, -21), at(-33, -20), at(-40, -22), at(-36, -18), at(-40, -14), at(-32, -15), at(-25.4, -15)]), INK.rome, { tone: tone + 0.6 });
}
// 두 바퀴 위에 얹은 대포
export const cannon = (p, x, y, size, side = 1, tone = 0.3) => {
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  p.paint(limb(...at(-9, -1), 1 * size, ...at(2, -6), 1.4 * size), INK.leather, { tone }).paint(limb(...at(-4, -6.6), 2.4 * size, ...at(12, -9.4), 1.7 * size), INK.bronze, { tone: tone + 0.4 }).paint(ellipse(...at(12.4, -9.5), 0.8 * size, 1.4 * size), INK.black, { tone: 0 });
  p.paint(ellipse(...at(0, -4), 4 * size, 4 * size), INK.leather, { tone: tone + 0.2 }).paint(ellipse(...at(0, -4), 2.8 * size, 2.8 * size), INK.leather, { tone: tone - 1.2, edge: false });
  for (const turn of [0, 60, 120]) p.paint(ellipse(...at(0, -4), 0.45 * size, 3.2 * size, turn), INK.leather, { tone: tone + 0.8, edge: false });
  p.paint(ellipse(...at(0, -4), 0.9 * size, 0.9 * size), INK.iron, { tone: 1 });
};
// 술탄이 탄 마차. 붉은 비단 지붕에 금 구슬
function coach(p, x, y, size, { shut = true } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-13, -5), at(-12, -17), at(12, -17), at(13, -5)], { round: 0.2 }), INK.osman, { tone: 0.3, detail: (px) => (Math.floor((px - x) / size + 60) % 5 === 0 ? -0.8 : 0.1) });
  p.paint(curve([at(-14.6, -16), at(-11, -22), at(0, -25), at(11, -22), at(14.6, -16)]), INK.osman, { tone: 0.7 }).paint(limb(...at(-14, -16.4), 0.8 * size, ...at(14, -16.4), 0.8 * size), INK.bronze, { tone: 1 }).paint(ellipse(...at(0, -26), 1.4 * size, 1.6 * size), INK.bronze, { tone: 1.2 });
  p.paint(flat(...at(-6, -14.6), 12 * size, 8 * size), shut ? INK.bronze : INK.leather, { tone: shut ? 0.5 : -1, detail: (px) => (Math.floor((px - x) / size * 1.2 + 60) % 3 === 0 ? -0.9 : 0.2) });
  for (const dx of [-8, 8]) { p.paint(ellipse(...at(dx, -4), 5 * size, 5 * size), INK.leather, { tone: 0.4 }).paint(ellipse(...at(dx, -4), 3.7 * size, 3.7 * size), INK.grass, { tone: -1.4, edge: false }); for (const turn of [0, 45, 90, 135]) p.paint(ellipse(...at(dx, -4), 0.45 * size, 4 * size, turn), INK.leather, { tone: 0.9, edge: false }); p.paint(ellipse(...at(dx, -4), 1 * size, 1 * size), INK.bronze, { tone: 1 }); }
}
// 늪 위에 떠 있는 듯한 시게트바르. burning이면 불탄다.
function fortress(p, x, y, size, { burning = false, tone = 0 } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (burning) for (const [dx, s] of [[-14, 0.7], [2, 1], [16, 0.6]]) fire(p, x + dx * size, y - 14 * size, s * size);
  p.paint(flat(...at(-24, -13), 48 * size, 13 * size), INK.tribe, { tone: tone - 0.2, detail: (px, py) => (Math.floor(py / size) % 3 === 0 || Math.floor((px + Math.floor(py / size / 3) * 3) / size) % 6 === 0 ? -0.7 : 0.1) });
  for (const [dx, w, h] of [[-24, 6, 20], [0, 7, 28], [24, 6, 19]]) p.paint(flat(...at(dx - w, -h), w * 2 * size, h * size), INK.tribe, { tone: tone + 0.1, detail: (px, py) => (Math.floor(py / size) % 3 === 0 ? -0.6 : 0.1) }).paint(shape([at(dx - w - 1, -h + 0.6), at(dx, -h - 9), at(dx + w + 1, -h + 0.6)], { round: 0.1 }), burning ? INK.black : INK.roof, { tone: tone + 0.2 }).paint(flat(...at(dx - 1.2, -h + 5), 2.4 * size, 4 * size), burning ? INK.jin : INK.black, { tone: burning ? 1.6 : 0 });
  p.paint(curve([at(-4, 0), at(-4, -7), at(0, -10), at(4, -7), at(4, 0)]), INK.black, { tone: 0.4 });
}
export const mud = (p, top, tone = -0.4) => p.paint(flat(0, top, SIZE, SIZE - top), INK.leather, { tone, detail: (x, y) => (cloud(x * 0.6, y * 2, 10, 5) - 0.5) * 2.4 });
export const daylight = () => sky(INK.far, (y) => 1.6 + y / 34);
export const dusk = () => sky(INK.dawn, (y) => y / 24);
export const gloom = () => sky(INK.roof, (y) => 0.8 + y / 44);
// 돌무덤과 터번을 얹은 관
const coffin = (p, x, y, w, ink = INK.leaf) => p.paint(shape([[x - w, y], [x - w * 0.86, y - 8], [x, y - 11], [x + w * 0.86, y - 8], [x + w, y]], { round: 0.1 }), ink, { tone: 0.4, detail: (px, py) => (Math.floor(py - y + 40) % 5 === 0 ? 0.9 : -0.1) }).paint(limb(x - w, y - 0.4, 0.8, x + w, y - 0.4, 0.8), INK.bronze, { tone: 0.8 });
// 석류처럼 배가 부른 악기
const oud = (p, x, y, size, turn = 0) => p.paint(limb(x + 3 * size, y - 3 * size, 0.7 * size, x + 11 * size, y - 11 * size, 0.6 * size), INK.leather, { tone: 0.4 }).paint(ellipse(x, y, 5.4 * size, 4.2 * size, -45 + turn), INK.bronze, { tone: 0.5, detail: (px, py) => (Math.floor((px + py) / size) % 2 === 0 ? -0.4 : 0.2) }).paint(ellipse(x + 0.6 * size, y - 0.6 * size, 1.4 * size, 1.4 * size), INK.black, { tone: 0.2 });

export const SULEIMAN = {
  // 배를 타고 들어온 젊은 술탄과 금각만
  tenthSultan() {
    const p = daylight();
    sun(p, 72, 10, 5);
    skyline(p, 34, 0.1);
    waves(p, INK.sea, 36, 0.2);
    galley(p, 60, 45, 0.5);
    p.paint(flat(0, 56, SIZE, 40), INK.stone, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 7) % 14 === 0 ? -0.7 : 0.1) });
    corps(p, [22, 74], 58, 0.95, INK.water);
    vizier(p, 60, 60, 1.1, INK.leaf, { beard: INK.snow, long: 2, look: -0.8, right: [1.6, -11], left: [-1.4, -11] });
    sultan(p, 42, 61, 1.3, { pose: 'open', look: 0.6 });
    return p;
  },
  // 거리에 울리는 환호와 창가에 홀로 앉은 술탄
  threeCoffins() {
    const p = divan({ night: true });
    for (const x of [26, 48, 70]) for (let i = 0; i < 5; i += 1) p.dot(INK.dawn, 3, x - 6 + i * 3, 27 + (i * 7) % 5, 1, 2);
    for (const [x, w] of [[43, 4.6], [53, 5], [62.4, 4.2]]) coffin(p, x, 51, w, INK.leaf);
    for (const x of [47.8, 57.8]) p.paint(limb(x, 51, 0.8, x, 44, 0.7), INK.cream, { tone: 1 }).paint(ellipse(x, 41, 1.4, 2.6), INK.dawn, { tone: 3 });
    sultan(p, 30, 62, 1.25, { back: true, robe: true, ink: INK.black });
    vizier(p, 72, 62, 1.05, INK.leaf, { beard: INK.snow, long: 2, look: -0.8, pose: 'fold' });
    return p;
  },
  // 금실 천막 안에서 만난 늙은 기사단장
  oldKnight() {
    const p = tent(INK.osman);
    p.paint(flat(0, 56, SIZE, 40), INK.rome, { tone: -0.5, detail: (x, y) => (Math.floor(x / 4) + Math.floor(y / 4)) % 3 === 0 ? 0.8 : -0.1 });
    vizier(p, 24, 58, 0.95, INK.jin, { look: 0.8, pose: 'fold' });
    cushion(p, 40, 61, 11, INK.leaf);
    sultan(p, 40, 55, 1.2, { sit: true, lift: 6.4, look: 0.8, right: [6.4, -12] });
    knight(p, 65, 62, 1.25, { look: -0.8, left: [-3, -10.4], right: [-1, -10] });
    for (const x of [54, 58]) p.paint(shape([[x - 2, 57], [x + 2, 57], [x + 1.2, 61], [x - 1.2, 61]], { round: 0.4 }), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 정원에서 매를 앉힌 이브라힘과 술탄
  falconKeeper() {
    const p = daylight();
    skyline(p, 28, 0.2);
    waves(p, INK.sea, 30, 0.3);
    field(p, 40, INK.grass, 0.1);
    woods(p, [[14, 48, 0.9], [84, 50, 1]]);
    for (const [x, y] of [[26, 46], [31, 49], [70, 46], [75, 50], [50, 45]]) { p.paint(limb(x, y, 0.4, x, y + 5, 0.4), INK.leaf, { tone: 0.6 }); for (const dx of [-0.8, 0.8, 0]) p.paint(ellipse(x + dx, y - 1.4, 0.9, 2), INK.rome, { tone: 0.6 - dx * 0.4 }); }
    sultan(p, 34, 61, 1.25, { look: 0.8, ink: INK.sand, pose: 'hip' });
    turban(p, 58, 61, 1.2, INK.leaf, { plume: INK.black, beard: INK.hair, long: 0.5, skin: INK.pale, look: -0.6, left: [-7.4, -17], right: [3.4, -9.6] });
    // 팔 위의 매
    p.paint(curve([[47, 40], [44, 33], [47, 28], [51, 30], [52, 36], [50, 41], [48, 46]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.8 : 0.3) }).paint(ellipse(46.6, 28.6, 2.2, 2.2), INK.cream, { tone: 0.6 }).paint(shape([[44.8, 28.4], [43, 30], [45.4, 30]], { round: 0.2 }), INK.bronze, { tone: 0.8 }).dot(INK.black, 0, 46, 28, 1, 1);
    return p;
  },
  // 뒤엎은 큰 솥과 예니체리들
  kettles() {
    const p = dusk();
    wall(p, 26, 20, INK.stone, { towers: [20, 76], tone: -0.3 });
    p.paint(curve([[41, 46], [41, 32], [48, 26], [55, 32], [55, 46]]), INK.leather, { tone: -0.8 });
    paving(p, 46, INK.sand, -0.3);
    sultan(p, 48, 48, 0.95, { right: [6.6, -20], look: 0 });
    p.paint(curve([[54, 30], [58, 24], [59, 17], [61, 24], [58, 31]]), INK.steel, { tone: 1.2 });
    corps(p, [14, 25, 72, 83], 54, 0.95, INK.water, { look: 0 });
    // 엎어진 구리 솥과 쏟아진 밥
    for (const [x, y, s] of [[34, 58, 1], [62, 60, 1.15]]) {
      p.paint(ellipse(x + 7 * s, y + 0.6, 11 * s, 2.2 * s), INK.cream, { tone: 0.7, detail: (px, py) => (noise(Math.floor(px * 1.6), Math.floor(py * 1.6), 3) < 0.25 ? -0.8 : 0.2) });
      p.paint(curve([[x - 9 * s, y], [x - 9 * s, y - 7 * s], [x - 3 * s, y - 11 * s], [x + 4 * s, y - 9 * s], [x + 6 * s, y - 4 * s], [x + 4 * s, y + 1]]), INK.terracotta, { tone: 0.5, detail: (px) => (Math.floor(px) % 7 === 0 ? 0.7 : 0) }).paint(ellipse(x + 4.6 * s, y - 4 * s, 2.4 * s, 5.4 * s, -8), INK.black, { tone: 0.5 });
    }
    return p;
  },
  // 빗속의 드라바강, 배를 이은 다리
  dravaBridge() {
    const p = gloom();
    ridge(p, INK.leaf, 26, 10, 5, -0.8);
    waves(p, INK.water, 26, -0.6);
    // 강을 비스듬히 건너는 배다리
    for (let i = 0; i < 6; i += 1) { const t = i / 5; const [x, y, s] = [66 - t * 34, 29 + t * 23, 0.45 + t * 0.65]; p.paint(curve([[x - 11 * s, y], [x - 9 * s, y + 6 * s], [x + 9 * s, y + 6 * s], [x + 12 * s, y - 1]]), INK.leather, { tone: -0.2 }); }
    p.paint(shape([[63, 27], [69, 27], [46, 58], [16, 58]], { round: 0 }), INK.sand, { tone: -0.2, detail: (x, y) => (Math.floor(y * 0.9) % 3 === 0 ? -0.9 : 0.2) });
    for (const [x, y, s] of [[65, 30, 0.34], [61, 34, 0.42], [56, 39, 0.52], [49, 45, 0.64]]) janissary(p, x, y, s, INK.osman, { gun: true });
    janissary(p, 36, 57, 0.95, INK.osman, { gun: true, look: 0.8 });
    mud(p, 58, -0.6);
    turban(p, 64, 61, 1.25, INK.adobe, { beard: INK.leather, look: -0.8, left: [-5.6, -13], cap: INK.adobe });
    p.paint(shape([[52, 44], [60, 41], [61, 48], [53, 50]], { round: 0.1 }), INK.cream, { tone: 0.8 }).line(INK.water, 1, 54, 47, 60, 44, 0.5);
    rain(p, 21);
    return p;
  },
  // 개울가에 쓰러진 말과 멈춰 선 술탄
  youngKing() {
    const p = gloom();
    ridge(p, INK.leaf, 32, 12, 8, -0.7);
    mud(p, 32, -0.5);
    p.paint(curve([[-4, 50], [20, 45], [44, 51], [70, 46], [100, 51], [100, 64], [70, 59], [44, 64], [20, 58], [-4, 63]]), INK.water, { tone: -0.5, detail: (x, y) => (Math.floor(y + Math.sin(x / 5)) % 4 === 0 ? 0.9 : -0.1) });
    // 물에 반쯤 잠긴 흰 말
    p.paint(curve([[44, 58], [46, 50], [56, 46], [68, 48], [73, 55], [70, 60], [56, 62]]), INK.snow, { tone: 0.2 }).paint(limb(66, 51, 2.6, 58, 57, 2), INK.rome, { tone: 0.3 });
    p.paint(limb(47, 53, 3.2, 38, 55, 2.4), INK.snow, { tone: 0.3 }).paint(curve([[40, 52], [35, 53], [31, 57], [33, 59], [39, 58]]), INK.snow, { tone: 0.6 }).paint(limb(35, 55, 0.3, 37, 55.4, 0.3), INK.black, { tone: -1 });
    p.paint(ellipse(26, 60, 4, 1.4), INK.bronze, { tone: 1 }).paint(shape([[22, 60], [22, 55], [24, 58], [26, 54], [28, 58], [30, 55], [30, 60]], { round: 0.2 }), INK.bronze, { tone: 1.2 });
    sultan(p, 34, 45, 1.05, { look: 0.6, pose: 'fold' });
    vizier(p, 58, 43, 0.9, INK.leaf, { look: -0.8 });
    tug(p, 70, 42, 32); tug(p, 75, 43, 28);
    rain(p, 9);
    return p;
  },
  // 광장에 선 세 청동상과 웅성거리는 사람들
  threeStatues() {
    const p = daylight();
    skyline(p, 30, 0.1);
    paving(p, 32, INK.sand, 0);
    for (const [x, y, s, pose] of [[28, 44, 0.95, 'raise'], [48, 42, 1.05, 'hip'], [68, 44, 0.95, 'point']]) {
      p.paint(flat(x - 6 * s, y, 12 * s, 9 * s), INK.stone, { tone: 0.4 }).paint(flat(x - 7.4 * s, y - 1, 14.8 * s, 2.4 * s), INK.cream, { tone: 0.6 });
      person(p, x, y, s, INK.xiongnu, { hat: INK.xiongnu, skin: INK.xiongnu, boots: INK.xiongnu, legs: INK.xiongnu, robe: x === 68, pose, tone: 0 });
    }
    // 헤라클레스의 방망이, 아폴론의 리라, 디아나의 활
    p.paint(limb(34, 24, 1, 38, 13, 2), INK.xiongnu, { tone: 0.6 }).paint(curve([[53, 26], [51, 19], [54, 17], [55, 23], [57, 17], [60, 19], [57, 26]]), INK.xiongnu, { tone: 0.8 }).paint(limb(77, 24, 0.7, 77, 38, 0.7), INK.xiongnu, { tone: 0.8 });
    turban(p, 24, 62, 1.05, INK.leather, { back: true, robe: true });
    turban(p, 39, 63, 1.05, INK.leaf, { look: 0.8, right: [6, -15], beard: INK.iron, cap: INK.leaf });
    turban(p, 57, 63, 1.05, INK.water, { look: -0.8, beard: INK.hair, cloth: INK.cream });
    turban(p, 72, 62, 1.05, INK.sui, { back: true, robe: true });
    return p;
  },
  // 웃으며 시를 듣는 휘렘
  laughingOne() {
    const p = divan({ night: true, seat: INK.sui });
    p.paint(ellipse(48, 13, 4, 4), INK.dawn, { tone: 2.6 });
    lamp(p, 23, 49); lamp(p, 74, 49);
    cushion(p, 36, 61, 11, INK.leaf); cushion(p, 60, 61, 11, INK.rome);
    sultan(p, 36, 56, 1.2, { sit: true, lift: 6.4, look: 0.8, ink: INK.water, left: [-1, -10], right: [3.6, -10.6] });
    p.paint(shape([[35, 47], [45, 46], [45, 54], [36, 55]], { round: 0.1 }), INK.cream, { tone: 0.9 }).line(INK.black, 0, 37, 49, 43, 48.4, 0.4).line(INK.black, 0, 37, 51.4, 42, 51, 0.4);
    person(p, 60, 56, 1.15, INK.rome, { sit: true, skin: INK.pale, hat: INK.ginger, look: -0.7, tone: 0.5, wear: caftan(60, 63.4, 1.15, INK.bronze, true) });
    p.paint(limb(56, 44, 1.8, 55, 55, 1.4), INK.ginger, { tone: 0.6 }).paint(limb(64, 44, 1.8, 65, 55, 1.4), INK.ginger, { tone: 0.4 });
    p.paint(shape([[56.6, 38], [57.4, 31.6], [62.6, 31.6], [63.4, 38]], { round: 0.3 }), INK.water, { tone: 0.8 }).paint(limb(56, 38, 0.9, 64, 38, 0.9), INK.bronze, { tone: 1.2 });
    p.paint(limb(58.9, 42.4, 0.3, 61.1, 42.4, 0.3), INK.rome, { tone: 1 });
    return p;
  },
  // 빈의 뾰족한 탑과 언덕을 덮은 천막
  coldBreakfast() {
    const p = gloom();
    ridge(p, INK.far, 26, 8, 3, 0.2);
    chapel(p, 50, 30, 0.6, -0.1);
    p.paint(shape([[59, 30], [59, 14], [61.4, 0], [63.8, 14], [63.8, 30]], { round: 0.1 }), INK.stone, { tone: -0.1, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.6 : 0.2) });
    for (const x of [22, 30, 38, 70, 78]) house(p, x, 31, 0.5, -0.3);
    wall(p, 28, 9, INK.stone, { towers: [18, 44, 76], tone: -0.2 });
    field(p, 37, INK.grass, -0.6);
    for (let i = 0; i < 16; i += 1) pavilion(p, 4 + (i * 13) % 92, 42 + Math.floor(i / 7) * 4, 0.3, INK.snow, 0.3);
    royalTent(p, 30, 60, 0.85);
    // 갑옷째 잡혀 온 기수
    person(p, 62, 61, 1.25, INK.steel, { hat: INK.yellow, skin: INK.pale, robe: false, legs: INK.steel, boots: INK.iron, look: -0.8, pose: 'open', wear: (q) => { q.paint(ellipse(62, 44, 5, 5.4), INK.steel, { tone: 1 }).line(INK.bronze, 3, 57, 48, 67, 48, 0.7); for (const x of [56.6, 67.4]) q.paint(ellipse(x, 41, 2.4, 2), INK.steel, { tone: 1.2 }); } });
    janissary(p, 77, 60, 1, INK.osman, { gun: true, look: -0.8 });
    sultan(p, 40, 62, 1.1, { look: 0.8, pose: 'rest' });
    return p;
  },
  // 불타는 천막과 때 이른 눈
  burningTents() {
    const p = starry();
    wall(p, 26, 10, INK.stone, { towers: [14, 48, 82], tone: -1 });
    chapel(p, 52, 26, 0.5, -1);
    p.paint(flat(0, 36, SIZE, 60), INK.snow, { tone: -1.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 });
    for (const [x, y, s] of [[24, 45, 0.7], [70, 44, 0.65], [47, 42, 0.5]]) { pavilion(p, x, y, s, INK.snow, -0.8); fire(p, x, y - 1, s * 0.85); }
    cannon(p, 72, 60, 0.9, -1, -0.2);
    for (const [x, y, s] of [[24, 60, 1.05], [35, 61, 1.05]]) janissary(p, x, y, s, INK.water, { gun: true, back: true });
    sultan(p, 54, 62, 1.25, { ink: INK.black, look: -0.8, pose: 'fold' });
    flakes(p, 110, 5);
    return p;
  },
  // 서로 다른 언덕에 선 두 군대
  emperorsShadow() {
    const p = dusk();
    sun(p, 48, 26, 7);
    ridge(p, INK.far, 34, 10, 4, 0.2);
    p.paint(curve([[-6, 70], [-6, 34], [14, 32], [34, 44], [48, 60], [48, 104], [-6, 104]]), INK.leaf, { tone: -0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 }).paint(curve([[102, 70], [102, 36], [84, 33], [64, 44], [48, 60], [48, 104], [102, 104]]), INK.grass, { tone: -0.9, detail: (x, y) => (cloud(x, y, 9, 6) - 0.5) * 1.8 });
    tents(p, [[10, 40, 0.34], [18, 44, 0.36]], INK.osman); tents(p, [[86, 42, 0.34], [78, 46, 0.34]], INK.yellow);
    tug(p, 25, 52, 24);
    rider(p, 34, 56, 0.95, INK.osman, INK.horse, { run: false, saddle: INK.bronze, skin: INK.tan, hat: INK.snow });
    p.paint(ellipse(34.2, 31.8, 5, 3.2), INK.snow, { tone: 0.8 }).paint(limb(35, 29, 0.5, 34, 24.6, 0.7), INK.snow, { tone: 1 }).paint(ellipse(35.6, 36.2, 2, 1.8), INK.hair, { tone: 0.4 });
    // 건너편의 황제. 왼쪽을 본다
    const q = new Pixels({ mirror: true });
    rider(q, 30, 57, 0.85, INK.black, INK.leather, { run: false, saddle: INK.rome, hat: INK.steel });
    q.paint(limb(30, 34, 0.4, 28, 30, 0.6), INK.rome, { tone: 0.9 }).paint(limb(20, 58, 0.4, 20, 26, 0.4), INK.leather, { tone: 0.6 }).paint(curve([[20, 26], [12, 25], [6, 28], [6, 36], [13, 34], [20, 36]]), INK.yellow, { tone: 0.6 }).paint(curve([[13, 27.6], [10, 31], [13, 34], [16, 31]]), INK.black, { tone: 0.4 });
    p.over(q.finish(1));
    return p;
  },
  // 티그리스 강가의 바그다드
  roundCity() {
    const p = dusk();
    for (const [x, s] of [[26, 0.5], [52, 0.62], [74, 0.44]]) mosque(p, x, 33, s, { towers: 2, ink: INK.adobe, lead: INK.egypt, tone: 0 });
    wall(p, 28, 10, INK.adobe, { towers: [12, 40, 64, 86], tone: 0 });
    waves(p, INK.water, 38, 0);
    p.paint(curve([[30, 41], [28, 45], [38, 46], [48, 45], [46, 41]]), INK.leather, { tone: 0.2 });
    p.paint(flat(0, 50, SIZE, 46), INK.sand, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 10, 3) - 0.5) * 1.6 });
    for (const [x, y, s] of [[17, 56, 0.9], [80, 57, 0.95]]) { p.paint(limb(x, y, 1.6 * s, x + 2 * s, y - 26 * s, 1.2 * s), INK.leather, { tone: 0.2, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.9 : 0) }); for (const [dx, dy, t] of [[-8, -26, -20], [-5, -31, 30], [3, -33, 88], [10, -30, -30], [12, -25, 22]]) p.paint(ellipse(x + dx * s, y + dy * s, 8 * s, 2 * s, t), INK.leaf, { tone: 0.4, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0) }); }
    sultan(p, 34, 61, 1.2, { look: 0.8, pose: 'rest' });
    // 도시를 그리는 나수흐
    turban(p, 60, 57, 1.1, INK.xia, { sit: true, lift: 6.4, beard: INK.leather, long: 0.4, skin: INK.pale, look: -0.6, left: [-6, -13], right: [2, -10] });
    p.paint(shape([[46, 45], [56, 43], [57, 53], [47, 55]], { round: 0.1 }), INK.cream, { tone: 0.9 }); for (const [x, y] of [[49, 49], [53, 48]]) p.paint(ellipse(x, y, 1.5, 1.5), INK.water, { tone: 0.6 }).dot(INK.rome, 2, x - 1, y + 2, 3, 2);
    return p;
  },
  // 저녁 상 앞에 마주 앉은 두 벗
  lastSupper() {
    const p = divan({ night: true, seat: INK.rome });
    lamp(p, 24, 46);
    p.paint(curve([[64, 52], [64, 20], [70, 12], [76, 20], [76, 52]]), INK.black, { tone: 0 }).paint(curve([[63, 54], [62, 18], [68, 12], [67, 30], [69, 54]]), INK.sui, { tone: -0.4, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) });
    // 휘장 뒤의 그림자
    p.paint(ellipse(72.6, 33, 2.2, 2.8), INK.iron, { tone: -1.2 }).paint(limb(72.6, 38, 2.6, 72.8, 52, 3), INK.iron, { tone: -1.4 });
    sultan(p, 34, 55, 1.2, { sit: true, lift: 6.4, look: 0.8, right: [5.4, -12.6] });
    turban(p, 59, 55, 1.2, INK.leaf, { sit: true, lift: 6.4, plume: INK.black, beard: INK.hair, long: 0.5, skin: INK.pale, look: -0.8, left: [-5.4, -12.6] });
    p.paint(ellipse(46.5, 59, 10, 3), INK.bronze, { tone: 0.8 }).paint(flat(44, 60, 5, 5), INK.leather, { tone: 0.2 });
    for (const [x, ink] of [[41, INK.rome], [46.5, INK.cream], [52, INK.leaf]]) p.paint(ellipse(x, 57.4, 2.4, 1.1), INK.water, { tone: 0.8 }).paint(ellipse(x, 56.6, 1.7, 0.9), ink, { tone: 0.8 });
    return p;
  },
  // 뱃머리에 선 붉은 수염과 함대
  redBeard() {
    const p = seaView(false, 26);
    for (const [x, y, s] of [[26, 30, 0.34], [70, 30, 0.36], [48, 35, 0.5]]) galley(p, x, y, s, { tone: 0.1 });
    // 뱃머리의 갑판
    p.paint(curve([[-6, 104], [-6, 52], [20, 53], [48, 54], [76, 51], [102, 44], [102, 104]]), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y + x * 0.06) % 6 === 0 ? -0.9 : 0.1) }).paint(limb(-4, 51, 1.4, 102, 45, 1.4), INK.bronze, { tone: 0.6 });
    cannon(p, 72, 59, 0.85, 1, 0.3);
    turban(p, 26, 60, 1, INK.leaf, { look: 0.8, beard: INK.hair, cloth: INK.cream, robe: false, legs: INK.cream });
    turban(p, 49, 62, 1.45, INK.sea, { beard: INK.ginger, long: 2.4, look: 0.4, pose: 'hip', right: [8, -15], plume: INK.rome, skin: INK.umber });
    return p;
  },
  // 프루트강 진흙 위에 놓인 다리
  thirteenDays() {
    const p = daylight();
    ridge(p, INK.leaf, 28, 10, 12, -0.4);
    waves(p, INK.water, 28, -0.1);
    // 말뚝과 엮은 들보
    for (const x of [14, 28, 42, 56, 70, 84]) { p.paint(limb(x - 2, 38, 1.2, x - 3.4, 52, 1.3), INK.leather, { tone: 0.1 }).paint(limb(x + 2, 38, 1.2, x + 3.4, 52, 1.3), INK.leather, { tone: -0.1 }).paint(limb(x - 3, 46, 0.6, x + 3, 42, 0.6), INK.leather, { tone: 0.5 }); }
    p.paint(flat(0, 34, SIZE, 4.4, -0.2), INK.sand, { tone: 0.1, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) });
    for (const x of [18, 30, 42]) janissary(p, x, 35, 0.58, INK.osman, { gun: true, look: 0.8 });
    rider(p, 66, 35, 0.6, INK.osman, INK.horse, { run: false, hat: INK.snow, skin: INK.tan });
    mud(p, 51, -0.3);
    p.paint(limb(18, 60, 1.6, 40, 55, 1.6), INK.leather, { tone: 0.6 }).paint(limb(20, 63, 1.6, 42, 59, 1.6), INK.leather, { tone: 0.4 });
    turban(p, 40, 62, 1.25, INK.adobe, { beard: INK.leather, look: 0.8, right: [6.6, -13], cap: INK.adobe });
    p.paint(limb(48, 46, 0.5, 45, 55, 0.4), INK.bronze, { tone: 1.2 }).paint(limb(48, 46, 0.5, 52, 55, 0.4), INK.bronze, { tone: 1 });
    sultan(p, 64, 62, 1.2, { look: -0.8, age: 1, pose: 'rest' });
    return p;
  },
  // 천막에서 왕비의 아기를 안은 왕자
  babyKing() {
    const p = tent(INK.osman);
    p.paint(flat(0, 56, SIZE, 40), INK.leaf, { tone: -0.4, detail: (x, y) => (Math.floor(x / 4) + Math.floor(y / 4)) % 3 === 0 ? 0.8 : -0.1 });
    sultan(p, 27, 60, 1.15, { age: 1, look: 0.8, pose: 'point' });
    turban(p, 46, 61, 1.1, INK.water, { look: 0.6, plume: INK.snow, left: [-1.6, -10], right: [2.4, -10] });
    // 포대기에 싸인 아기 왕
    p.paint(ellipse(47, 50.4, 5, 3, -12), INK.cream, { tone: 0.8 }).paint(limb(43, 51.6, 0.5, 49, 53, 0.5), INK.bronze, { tone: 1 }).paint(ellipse(50.6, 47.6, 2.3, 2.2), INK.pale, { tone: 0.8 }).dot(INK.black, 0, 50, 47, 1, 1).dot(INK.black, 0, 52, 47, 1, 1).paint(ellipse(50.8, 45.4, 2, 0.9), INK.bronze, { tone: 1.2 });
    gown(p, 64, 62, 1.2, INK.jin, INK.leather, { look: -0.8, reach: [-6.6, -11.4] });
    p.paint(shape([[61, 32], [61, 28.6], [62.8, 30.6], [64.4, 27.4], [66, 30.6], [67.8, 28.6], [67.8, 32]], { round: 0.2 }), INK.bronze, { tone: 1.2 });
    person(p, 78, 60, 1.1, INK.snow, { hat: INK.iron, robe: true, look: -0.8, pose: 'fold' });
    return p;
  },
  // 열두 사람이 메고 온 별시계
  starClock() {
    const p = divan({ seat: INK.leaf });
    p.paint(flat(36, 25, 24, 30), INK.bronze, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.7 : 0.2) }).paint(curve([[34, 26], [36, 18], [44, 13], [48, 8], [52, 13], [60, 18], [62, 26]]), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 7, 1.6, 2), INK.bronze, { tone: 1.4 });
    p.paint(ellipse(48, 35, 9.4, 9.4), INK.snow, { tone: 0.9 }).paint(ellipse(48, 35, 7, 7), INK.france, { tone: 0.2 });
    for (let i = 0; i < 12; i += 1) p.paint(ellipse(48 + Math.cos(i * Math.PI / 6) * 8.2, 35 + Math.sin(i * Math.PI / 6) * 8.2, 0.55, 0.55), INK.black, { tone: 0 });
    for (const [x, y] of [[44, 32], [51, 31], [45, 39], [52, 38], [48, 29.6]]) p.paint(ellipse(x, y, 0.6, 0.6), INK.snow, { tone: 1.6, edge: false });
    p.paint(ellipse(52.4, 35, 1.9, 1.9), INK.yellow, { tone: 1.4 }).paint(limb(48, 35, 0.6, 43, 31, 0.4), INK.bronze, { tone: 1.4 }).paint(limb(48, 35, 0.6, 48, 28.4, 0.4), INK.bronze, { tone: 1.4 });
    for (const x of [40, 48, 56]) p.paint(ellipse(x, 50, 2.4, 2.4), INK.cream, { tone: 0.8 }).paint(limb(x, 50, 0.3, x + 1.2, 48.8, 0.3), INK.black);
    sultan(p, 28, 61, 1.2, { age: 1, look: 0.8, right: [6.4, -14] });
    person(p, 68, 61, 1.15, INK.black, { hat: INK.black, skin: INK.pale, robe: false, legs: INK.black, look: -0.8, pose: 'open', wear: (q) => q.paint(ellipse(68, 41.6, 4.6, 1.3), INK.snow, { tone: 1 }) });
    vizier(p, 80, 59, 1, INK.dong, { look: -0.8 });
    return p;
  },
  // 비단 위에서 무릎을 꿇은 페르시아 왕자
  runawayPrince() {
    const p = divan({ seat: INK.rome });
    cushion(p, 34, 58, 13, INK.leaf);
    sultan(p, 34, 52, 1.2, { sit: true, lift: 6.4, age: 1, look: 0.8, right: [6.6, -12] });
    vizier(p, 78, 57, 1, INK.dong, { look: -0.8, pose: 'fold' });
    kneeler(p, 60, 62, 1.35, INK.safavid, { side: -1, hat: INK.cream, skin: INK.pale });
    p.paint(ellipse(57.6, 34.4, 5.4, 3.2), INK.cream, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.6 : 0.2) }).paint(shape([[56.4, 33], [56.8, 25], [59, 25], [59.4, 33]], { round: 0.3 }), INK.rome, { tone: 0.9 });
    return p;
  },
  // 텅 빈 천막 앞에 선 왕자
  silentTent() {
    const p = gloom();
    ridge(p, INK.rock, 32, 12, 6, -0.6);
    p.paint(flat(0, 32, SIZE, 64), INK.sand, { tone: -0.8, detail: (x, y) => (cloud(x, y * 1.6, 10, 4) - 0.5) * 1.6 });
    tents(p, [[12, 38, 0.4], [84, 38, 0.4]], INK.cream);
    royalTent(p, 48, 54, 1.45, { tone: -0.2 });
    // 휘장 틈의 그림자들
    for (const x of [44.6, 51.6]) p.paint(ellipse(x, 44, 1.4, 1.8), INK.iron, { tone: -1.4 }).paint(limb(x, 47, 1.8, x, 53, 2), INK.iron, { tone: -1.5 });
    turban(p, 48, 63, 1.1, INK.snow, { back: true, robe: true, trim: INK.rome });
    corps(p, [23, 75], 60, 1, INK.water, { look: 0, pose: 'down' });
    // 문 앞에 풀어 놓은 칼
    p.paint(curve([[59, 61], [65, 62.4], [71, 60], [66, 63.8], [59, 63]]), INK.steel, { tone: 1 }).paint(limb(57.6, 61, 0.7, 58.4, 64, 0.7), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 조각상처럼 늘어선 예니체리와 사신
  statuesOfMen() {
    const p = daylight();
    ridge(p, INK.rock, 34, 22, 9, -0.1);
    for (let i = 0; i < 8; i += 1) house(p, 6 + i * 12, 34 - (i % 3) * 3, 0.42, -0.2);
    field(p, 34, INK.grass, -0.1);
    for (const [y, s] of [[39, 0.46], [44, 0.56]]) for (let x = 3; x < 96; x += 9 * s + 1.4) janissary(p, x, y, s, y === 39 ? INK.water : INK.osman, { look: 0, pose: 'fold' });
    woods(p, [[22, 54, 1.1]]);
    p.paint(flat(16, 57, 34, 5, -0.3), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? 0.8 : 0) });
    cushion(p, 33, 60, 11, INK.leaf);
    sultan(p, 33, 54, 1.2, { sit: true, lift: 6.4, age: 1, look: 0.8 });
    p.paint(curve([[47, 44], [51, 50], [51, 56], [47, 62], [49, 56], [49, 50]]), INK.leather, { tone: 0.8 });
    person(p, 66, 62, 1.25, INK.black, { hat: INK.black, skin: INK.pale, robe: true, look: -0.8, left: [-4, -11], right: [3.4, -9.6], wear: (q) => q.paint(ellipse(66, 41, 5, 1.4), INK.snow, { tone: 1 }) });
    bristle(p, 66, 62, 1.25, INK.leather, 0.8);
    p.paint(ellipse(66, 31.6, 6.6, 2), INK.black, { tone: 0.8 });
    return p;
  },
  // 금각만 위의 쉴레이마니예
  fourMinarets() {
    const p = daylight();
    sun(p, 24, 9, 4);
    p.paint(curve([[-6, 60], [-6, 47], [18, 42], [48, 40], [78, 42], [102, 47], [102, 60]]), INK.leaf, { tone: -0.3 });
    mosque(p, 48, 45, 0.92, { tone: 0.3 });
    woods(p, [[16, 50, 0.7], [80, 50, 0.7]]);
    paving(p, 47, INK.cream, -0.1);
    sultan(p, 36, 61, 0.92, { age: 1, look: 0.8, right: [6.4, -12] });
    turban(p, 58, 61, 0.92, INK.adobe, { beard: INK.silver, long: 2, look: -0.8, left: [-6, -12], cap: INK.adobe });
    // 건네는 열쇠
    p.paint(ellipse(45.4, 49.4, 1.7, 1.7), INK.bronze, { tone: 1.3 }).paint(ellipse(45.4, 49.4, 0.7, 0.7), INK.cream, { tone: -0.6 }).paint(limb(47, 49.6, 0.5, 51.4, 50, 0.5), INK.bronze, { tone: 1.3 }).paint(limb(50.6, 50, 0.4, 50.6, 51.8, 0.4), INK.bronze, { tone: 1.1 });
    return p;
  },
  // 휘렘의 빈방에 앉은 술탄
  emptyRoom() {
    const p = divan({ seat: INK.sui });
    cushion(p, 62, 60, 12, INK.rome);
    // 주인 없는 거울과 높은 관, 접힌 편지
    p.paint(shape([[58, 52], [59, 45], [65, 45], [66, 52]], { round: 0.3 }), INK.water, { tone: 0.7 }).paint(limb(57.4, 52, 1, 66.6, 52, 1), INK.bronze, { tone: 1.2 }).paint(curve([[65, 47], [72, 50], [74, 58], [70, 61], [69, 54]]), INK.cream, { tone: 0.6 });
    p.paint(limb(76, 60, 0.7, 76, 50, 0.7), INK.bronze, { tone: 0.8 }).paint(ellipse(76, 44, 4.4, 6), INK.bronze, { tone: 1 }).paint(ellipse(76, 44, 3.2, 4.8), INK.far, { tone: 1.8 });
    cushion(p, 34, 60, 12, INK.leaf);
    sultan(p, 34, 54, 1.3, { sit: true, lift: 6.4, age: 2, ink: INK.black, look: 0.6, left: [-0.6, -10.4], right: [3, -10.4] });
    p.paint(shape([[34, 48], [41, 47], [41.6, 52], [35, 53]], { round: 0.1 }), INK.cream, { tone: 1 }).line(INK.black, 0, 36, 49.6, 40, 49, 0.35);
    return p;
  },
  // 악기를 태우는 화로와 질그릇
  clayBowl() {
    const p = divan({ night: true, seat: INK.leather });
    p.paint(ellipse(54, 61, 13, 3.4), INK.bronze, { tone: 0.2 }).paint(ellipse(54, 59.4, 11, 2.4), INK.black, { tone: 0.6 });
    oud(p, 50, 54, 0.9, 10); oud(p, 58, 55, 0.8, -30);
    flame(p, 54, 59, 1.15);
    for (const [x, y] of [[66, 61], [70, 63]]) p.paint(limb(x - 4, y, 0.6, x + 4, y - 1.4, 0.6), INK.leather, { tone: 0.6 });
    sultan(p, 32, 61, 1.3, { age: 2, look: 0.8, left: [-1.6, -11], right: [2.4, -11] });
    p.paint(curve([[28, 45.4], [29, 49], [32.6, 50.4], [36, 49], [37, 45.4]]), INK.terracotta, { tone: 0.5 }).paint(ellipse(32.5, 45.4, 4.5, 1), INK.terracotta, { tone: -0.8 });
    person(p, 76, 60, 1.05, INK.black, { robe: true, hat: INK.black, skin: INK.tan, look: -0.8, left: [-6.6, -14] });
    return p;
  },
  // 가마를 타고 도시를 나서는 늙은 술탄
  lastMarch() {
    const p = daylight();
    skyline(p, 28, 0.2);
    field(p, 29, INK.grass, 0.1);
    p.paint(shape([[44, 29], [52, 29], [150, 106], [-54, 106]], { round: 0 }), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 8, 2) - 0.5) * 1.2 });
    for (const [x, y, s] of [[40, 33, 0.3], [55, 34, 0.32], [35, 37, 0.4], [61, 38, 0.42], [28, 42, 0.52], [69, 43, 0.54]]) janissary(p, x, y, s, INK.osman, { gun: true, back: true });
    for (const x of [48, 78]) tug(p, x, 44, 24);
    coach(p, 54, 58, 0.95, { shut: false });
    p.paint(ellipse(54, 46.4, 2.2, 2.4), INK.tan, { tone: 0.6 }).paint(curve([[51.8, 47], [54, 52], [56.2, 47], [54, 48]]), INK.snow, { tone: 0.8 }).paint(ellipse(54, 43.6, 4, 2.2), INK.snow, { tone: 0.8 }).dot(INK.black, 0, 53, 46, 1, 1).dot(INK.black, 0, 55, 46, 1, 1);
    janissary(p, 28, 62, 1.2, INK.osman, { look: 0.8, left: [-5, -7.4], right: [5.6, -12] });
    p.paint(limb(34, 47.6, 0.9, 42, 50, 0.9), INK.leather, { tone: 0.7 });
    return p;
  },
  // 침상 옆의 소콜루와 울리지 않는 북
  silentDrum() {
    const p = tent(INK.osman);
    // 천막 밖 멀리 타오르는 성
    p.paint(curve([[36, 42], [36, 20], [48, 9], [60, 20], [60, 42]]), INK.night, { tone: 0.2 });
    fortress(p, 48, 41, 0.42, { burning: true, tone: -0.6 });
    p.paint(flat(0, 56, SIZE, 40), INK.rome, { tone: -0.8, detail: (x, y) => (Math.floor(x / 4) + Math.floor(y / 4)) % 3 === 0 ? 0.8 : -0.1 });
    p.paint(flat(21, 53, 42, 7, -0.2), INK.leather, { tone: 0.3 }).paint(curve([[22, 53], [23, 47], [30, 46], [33, 52]]), INK.snow, { tone: 0.5 });
    p.paint(curve([[31, 54], [36, 47], [48, 46], [62, 50], [64, 57], [32, 57]]), INK.osman, { tone: 0.4, detail: (x, y) => (Math.abs((x % 9) - 4.5) + Math.abs((y % 7) - 3.5) < 1.6 ? 1.6 : -0.1) });
    sleeper(p, 31, 47, 4.8, { skin: INK.tan, hat: INK.snow, beard: INK.snow });
    vizier(p, 69, 61, 1.25, INK.leaf, { look: -0.8, left: [-1.4, -11], right: [1.2, -10.6], long: 2 });
    // 가죽이 팽팽한 큰북
    p.paint(curve([[16, 58], [17, 64], [21, 68], [29, 68], [33, 64], [34, 58]]), INK.terracotta, { tone: 0.4 }).paint(ellipse(25, 58, 9.4, 2.8), INK.cream, { tone: 0.9 });
    for (let i = 0; i < 5; i += 1) p.paint(limb(17.4 + i * 3.8, 60.6, 0.3, 19.4 + i * 3, 66, 0.3), INK.cream, { tone: 0.4, edge: false });
    for (const [x1, y1, x2, y2] of [[19, 57, 31, 59], [20, 59, 30, 56.6]]) p.paint(limb(x1, y1, 0.6, x2, y2, 0.5), INK.leather, { tone: 0.9 }).paint(ellipse(x2, y2, 1.2, 1), INK.leather, { tone: 1.1 });
    return p;
  },
  // 연기 속으로 문을 나서는 즈리니
  zrinyiSortie() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 26);
    fortress(p, 48, 40, 1.05, { burning: true, tone: -0.2 });
    // 늪을 건너는 둑길
    p.paint(flat(0, 40, SIZE, 56), INK.water, { tone: -0.8, detail: (x, y) => (Math.floor(y + Math.sin(x / 4)) % 5 === 0 ? 0.7 : -0.1) });
    p.paint(shape([[44, 39], [52, 39], [78, 70], [18, 70]], { round: 0 }), INK.leather, { tone: 0, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0.1) });
    for (const [x, y, s] of [[44, 46, 0.5], [53, 47, 0.52], [39, 52, 0.72], [59, 53, 0.74]]) magyar(p, x, y, s, INK.hungary, { spear: true });
    // 젊은 기수와 깃발
    p.paint(limb(69, 60, 0.6, 69, 18, 0.6), INK.leather, { tone: 0.8 }).paint(curve([[69, 18], [76, 16], [86, 19], [82, 24], [86, 30], [76, 29], [69, 31]]), INK.rome, { tone: 0.6 }).paint(limb(70, 24, 1, 83, 24, 1), INK.snow, { tone: 0.8 });
    magyar(p, 64, 60, 1, INK.leaf, { beard: null, right: [5, -12], felt: INK.leaf });
    magyar(p, 42, 62, 1.35, INK.france, { felt: INK.black, beard: INK.hair, look: 0, right: [8.4, -16], left: [-3.4, -9.6] });
    p.paint(curve([[53, 41], [55, 31], [58, 20], [57.4, 32], [55, 42]]), INK.steel, { tone: 1.4 }).paint(limb(51.4, 40, 0.7, 56, 42, 0.7), INK.bronze, { tone: 1.2 });
    p.paint(ellipse(37.4, 51, 1.3, 1.3), INK.bronze, { tone: 1.3 }).paint(limb(37.4, 52, 0.5, 37.4, 56, 0.5), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 새벽 숲 가에 멈춘 닫힌 마차
  forestQuran() {
    const p = sky(INK.night, (y) => 0.6 + y / 24);
    for (let i = 0; i < 14; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 6) * SIZE), Math.floor(noise(i, 2, 6) * 18));
    ridge(p, INK.night, 34, 14, 4, 0.9);
    woods(p, [[10, 42, 1.3], [24, 38, 1], [40, 36, 0.8], [62, 36, 0.9], [76, 39, 1.1], [90, 43, 1.3]], 1);
    field(p, 40, INK.grass, -1.4);
    coach(p, 48, 51, 0.95);
    for (const x of [30, 66]) p.paint(limb(x, 52, 0.6, x, 40, 0.6), INK.leather).paint(ellipse(x, 38, 2, 3), INK.dawn, { tone: 2.6 });
    // 쿠란을 읽는 이와 땅에 엎드린 병사들
    turban(p, 24, 60, 1, INK.leaf, { beard: INK.snow, long: 2, look: 0.8, left: [-1.6, -11.4], right: [2, -11.4] });
    p.paint(shape([[20.6, 47], [24.2, 48], [27.8, 47], [27.8, 50.6], [24.2, 51.6], [20.6, 50.6]], { round: 0.1 }), INK.cream, { tone: 0.9 });
    crouch(p, 43, 61, 0.95, INK.osman, { side: 1, hat: INK.hair, skin: INK.tan });
    kneeler(p, 66, 61, 1.05, INK.osman, { side: -1, hat: INK.hair, skin: INK.tan });
    for (const [x, y] of [[59, 62], [36, 63]]) p.paint(ellipse(x, y, 3.2, 1.8), INK.snow, { tone: 0.5 });
    vizier(p, 78, 60, 1.05, INK.leaf, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 뜰에 나란한 두 무덤
  lawgiver() {
    const p = dusk();
    mosque(p, 48, 38, 0.72, { tone: 0 });
    field(p, 38, INK.grass, -0.3);
    // 여덟 모가 난 무덤집 둘
    for (const [x, s] of [[30, 1.1], [68, 0.9]]) {
      p.paint(flat(x - 11 * s, 55 - 15 * s, 22 * s, 15 * s), INK.cream, { tone: 0.2, detail: (px) => (Math.floor((px - x) / s + 60) % 7 === 0 ? -0.7 : 0.1) }).paint(curve([[x - 11 * s, 55 - 15 * s], [x - 9 * s, 55 - 22 * s], [x, 55 - 26 * s], [x + 9 * s, 55 - 22 * s], [x + 11 * s, 55 - 15 * s]]), INK.roof, { tone: 0.4 }).paint(limb(x, 55 - 26 * s, 0.4, x, 55 - 30 * s, 0.4), INK.bronze, { tone: 1.2 });
      for (const dx of [-7, 0, 7]) p.paint(curve([[x + (dx - 2) * s, 55 - (dx ? 3 : 0) * s], [x + (dx - 2) * s, 55 - 8 * s], [x + dx * s, 55 - 11 * s], [x + (dx + 2) * s, 55 - 8 * s], [x + (dx + 2) * s, 55 - (dx ? 3 : 0) * s]]), dx ? INK.water : INK.leather, { tone: dx ? 0.6 : -0.8 });
    }
    for (const x of [14, 49, 84]) p.paint(ellipse(x, 40, 2.6, 13), INK.leaf, { tone: -0.4, detail: (px, py) => (cloud(px * 2, py, 5, 3) - 0.5) * 2 });
    paving(p, 57, INK.stone, 0);
    // 꽃을 바치는 백성
    for (const [x, y] of [[42, 57], [46, 59], [52, 58]]) for (const dx of [-0.7, 0.7]) p.paint(limb(x, y + 1, 0.3, x, y + 4, 0.3), INK.leaf, { tone: 0.6 }).paint(ellipse(x + dx, y, 0.9, 1.6), INK.rome, { tone: 0.8 });
    turban(p, 60, 63, 0.95, INK.water, { beard: INK.silver, long: 1.6, back: false, look: -0.8, pose: 'fold', cloth: INK.cream });
    person(p, 71, 63, 0.7, INK.sand, { hat: INK.rome, skin: INK.tan, look: -0.8, robe: false, legs: INK.cream });
    return p;
  },
};
