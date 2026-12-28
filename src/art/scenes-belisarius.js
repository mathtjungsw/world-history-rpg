import { INK } from './palette.js';
import { crouch, fallen, gown, horseBody, horseHead, kneeler, person, recliner, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { column, field, house, palm, paving, sun, temple, wall, woods } from './scenes-hellas.js';
import { sheep } from './scenes-jeanne.js';
import { dunes, pavilion } from './scenes-saladin.js';
import { rain } from './scenes-tang.js';

// 벨리사리우스 편의 배경. 산비탈레 성당의 모자이크에 보이는 네모 천을 댄 망토와 진주 드리운 관, 네 조각을 이은 투구,
// 두 겹으로 선 콘스탄티노폴리스의 성벽과 로마의 수도교를 따랐고 나머지는 게임용 각색이다.

// ---- 사람

const bristle = (p, x, y, size, ink, long = 0) => {
  p.paint(curve([[x - 3.1 * size, y - 20 * size], [x - 1.5 * size, y - 18.5 * size], [x + 1.5 * size, y - 18.5 * size], [x + 3.1 * size, y - 20 * size], [x + 2.4 * size, y - 16.8 * size], [x, y - (15.7 - long * 1.5) * size], [x - 2.4 * size, y - 16.8 * size]]), ink, { tone: 0.6, detail: (px) => (Math.floor((px - x) / size * 2.4 + 60) % 3 === 0 ? -0.8 : 0.2) });
  p.paint(limb(x - 0.8 * size, y - 17.7 * size, 0.18 * size, x + 0.8 * size, y - 17.7 * size, 0.18 * size), INK.black, { tone: -1, edge: false });
};
const whiskers = (p, x, y, size, ink) => { for (const side of [-1, 1]) p.paint(curve([[x, y - 18.7 * size], [x + side * 1.8 * size, y - 18.6 * size], [x + side * 2.7 * size, y - 16.8 * size], [x + side * 1.5 * size, y - 17.7 * size]]), ink, { tone: 0.5 }); };
// 작은 쇳조각을 이은 갑옷
const plates = (x, y, size, metal) => (p) => p.paint(curve([[x - 3.6 * size, y - 16 * size], [x, y - 15 * size], [x + 3.6 * size, y - 16 * size], [x + 3.4 * size, y - 11 * size], [x + 4 * size, y - 6.6 * size], [x - 4 * size, y - 6.6 * size], [x - 3.4 * size, y - 11 * size]]), metal, { tone: 0.5, detail: (px, py) => { const row = Math.floor((py - y) / size / 1.3 + 60); return ((py - y) / size / 1.3 + 60) % 1 < 0.22 ? -1.3 : ((px - x) / size + 60 + (row % 2) * 0.55) % 1.1 < 0.2 ? -0.9 : 0.2; } }).paint(limb(x - 3.5 * size, y - 10.8 * size, 0.55 * size, x + 3.5 * size, y - 10.8 * size, 0.55 * size), INK.rome, { tone: 0.5 });
// 네 조각을 띠로 이은 투구
function helm(p, x, y, size, { metal = INK.steel, band = INK.bronze, plume = null, mail = true } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (mail) for (const side of [-1, 1]) p.paint(curve([at(side * 2.8, -23), at(side * 4.4, -22), at(side * 4.6, -16.8), at(side * 2.8, -16), at(side * 3.2, -20)]), INK.iron, { tone: side < 0 ? 0.4 : 0, detail: (px, py) => ((Math.floor(px / size * 2.4) + Math.floor(py / size * 2.4)) % 2 ? -0.6 : 0.3) });
  if (plume) p.paint(curve([at(0, -29), at(-2, -32.6), at(-5.4, -33), at(-7.6, -29.6), at(-7, -26), at(-5, -29), at(-2, -29.6), at(-0.6, -28)]), plume, { tone: 0.7, detail: (px, py) => (Math.floor((px + py) / size * 1.6 + 90) % 3 === 0 ? -0.8 : 0.2) });
  p.paint(curve([at(-4, -22.4), at(-3.6, -25.6), at(-1.8, -28.4), at(0, -29.6), at(1.8, -28.4), at(3.6, -25.6), at(4, -22.4), at(0, -23)]), metal, { tone: 0.6 });
  p.paint(limb(...at(0, -29), 0.55 * size, ...at(0, -23), 0.6 * size), band, { tone: 1 }).paint(limb(...at(-4, -22.6), 0.6 * size, ...at(4, -22.6), 0.6 * size), band, { tone: 0.8 });
}
const cape = (p, x, y, size, ink, blow = 0) => p.paint(curve([[x - 3.4 * size, y - 16.6 * size], [x + 3.4 * size, y - 16.6 * size], [x + 5.6 * size, y - 9 * size], [x + 6 * size, y - 1.4 * size], [x - (6 + blow) * size, y - 1.6 * size], [x - (5.6 + blow * 0.6) * size, y - 9 * size]]), ink, { tone: -0.2, detail: (px) => (Math.abs(((px - x) / size + 40) % 2) < 0.4 ? -0.7 : 0.1) });
// 한쪽 어깨에서 고리로 여민 망토. mark는 앞에 덧댄 네모 천
const chlamys = (x, y, size, cloth, mark = null, lift = 0) => (p) => {
  const at = (dx, dy) => [x + dx * size, y + (dy + lift) * size];
  p.paint(curve([at(-4, -16.2), at(-1.6, -17.2), at(1.8, -17.2), at(3.8, -16), at(3, -14.4), at(4, -9), at(4.6, lift ? -8 : -2.4), at(-5, lift ? -7.6 : -1.8), at(-4.4, -9)]), cloth, { tone: 0.4, detail: (px, py) => (Math.abs(((px - x + (py - y) * 0.2) / size + 40) % 2) < 0.4 ? -0.8 : 0.1) });
  if (mark) p.paint(shape([at(-2.6, -10), at(1.6, -9.6), at(1.6, -5.4), at(-2.8, -5.8)], { round: 0.1 }), mark, { tone: 0.7, detail: (px, py) => ((Math.floor((px - x) / size * 1.4) + Math.floor((py - y) / size * 1.4)) % 2 ? -0.6 : 0.4) });
  p.paint(ellipse(...at(3, -15.6), 0.95 * size, 0.95 * size), INK.bronze, { tone: 1.2 }).paint(ellipse(...at(3, -15.6), 0.45 * size, 0.45 * size), INK.rome, { tone: 1, edge: false });
};
const old = (age, young = INK.leather) => (age === 0 ? young : age === 1 ? INK.iron : INK.snow);
// 벨리사리우스. 자주색 망토를 두르고, 늙을수록 머리가 희어진다.
function hero(p, x, y, size, { age = 0, armed = true, crested = false, cloak = INK.byzantium, ...more } = {}) {
  const hair = old(age);
  if (armed && !more.sit) cape(p, x, y, size, cloak);
  person(p, x, y, size, armed ? INK.cream : cloak, { hat: hair, robe: !armed, legs: INK.leather, boots: INK.leather, wear: more.back ? undefined : armed ? plates(x, y, size, INK.steel) : chlamys(x, y, size, INK.cream, cloak, more.sit ? 6.4 : 0), ...more });
  const lift = more.sit ? 6.4 * size : 0;
  if (!more.back) bristle(p, x, y + lift, size, hair, age * 0.4);
  if (crested) helm(p, x, y + lift, size, { plume: INK.snow });
}
// 방패와 창을 든 동로마 병사
function soldier(p, x, y, size, ink = INK.byzantium, { metal = INK.steel, shield = null, plume = null, beard = null, ...more } = {}) {
  person(p, x, y, size, ink, { robe: false, legs: INK.leather, hat: metal, wear: more.back ? undefined : plates(x, y, size, more.plain ?? INK.iron), ...more });
  if (beard && !more.back) bristle(p, x, y, size, beard, 0.4);
  helm(p, x, y, size, { metal, plume, mail: !more.back });
  if (shield) p.paint(ellipse(x - 5.4 * size, y - 9 * size, 3.6 * size, 5 * size), shield, { tone: 0.5 }).paint(ellipse(x - 5.4 * size, y - 9 * size, 2.6 * size, 3.8 * size), INK.bronze, { tone: 0.6 }).paint(ellipse(x - 5.4 * size, y - 9 * size, 2.1 * size, 3.2 * size), shield, { tone: 0.8 }).paint(ellipse(x - 5.4 * size, y - 9 * size, 0.9 * size, 1.2 * size), INK.steel, { tone: 1 });
}
const troop = (p, xs, y, size, ink, more) => xs.forEach((x, i) => soldier(p, x, y + (i % 2) * size * 1.4, size, ink, more));
// 레온: 붉은 수염의 방패병
const leon = (p, x, y, size, { age = 0, bare = false, ...more } = {}) => {
  person(p, x, y, size, INK.byzantium, { skin: INK.tan, robe: false, legs: INK.leather, hat: old(age, INK.ginger), wear: more.back ? undefined : plates(x, y, size, INK.leather), ...more });
  if (!more.back) bristle(p, x, y, size, old(age, INK.ginger), 0.3);
  if (!bare) helm(p, x, y, size, { metal: INK.iron, band: INK.leather, mail: false });
};
// 프로코피우스: 검은 곱슬머리에 긴 수염, 푸른 겉옷
const writer = (p, x, y, size, more = {}) => {
  person(p, x, y, size, INK.pompey, { skin: INK.tan, robe: true, hat: INK.hair, wear: more.back ? undefined : chlamys(x, y, size, INK.cream, null, more.sit ? 6.4 : 0), ...more });
  if (!more.back) bristle(p, x, y + (more.sit ? 6.4 * size : 0), size, INK.hair, 1.2);
};
// 안토니나: 금빛 머리싸개에 푸른 옷
const wife = (p, x, y, size, { ink = INK.sea, ...more } = {}) => {
  gown(p, x, y, size, ink, INK.ginger, more);
  p.paint(curve([[x - 4.2 * size, y - 22.6 * size], [x - 5 * size, y - 25.4 * size], [x - 2.4 * size, y - 28 * size], [x + 2.4 * size, y - 28 * size], [x + 5 * size, y - 25.4 * size], [x + 4.2 * size, y - 22.6 * size], [x, y - 24.2 * size]]), INK.bronze, { tone: 0.6, detail: (px, py) => (Math.floor((px - py) / size + 200) % 3 === 0 ? -0.9 : 0.2) });
  for (const dx of [-3, -1, 1, 3]) p.paint(ellipse(x + dx * size, y - (24.2 - Math.abs(dx) * 0.4) * size, 0.4 * size, 0.4 * size), INK.snow, { tone: 1.4, edge: false });
};
// 진주를 드리운 관
const diadem = (p, x, y, size, tall = false) => {
  p.paint(shape([[x - 3.9 * size, y - 22.4 * size], [x - 4.2 * size, y - (tall ? 27.6 : 25.6) * size], [x, y - (tall ? 28.6 : 26.4) * size], [x + 4.2 * size, y - (tall ? 27.6 : 25.6) * size], [x + 3.9 * size, y - 22.4 * size], [x, y - 23 * size]], { round: 0.2 }), INK.bronze, { tone: 1 });
  for (const dx of [-2.6, 0, 2.6]) p.paint(ellipse(x + dx * size, y - 24.4 * size, 0.65 * size, 0.75 * size), dx ? INK.leaf : INK.rome, { tone: 1.2 });
  for (const side of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + side * 4.3 * size, y - (21.6 - k * 1.1) * size, 0.42 * size, 0.45 * size), INK.snow, { tone: 1.4, edge: false });
};
const emperor = (p, x, y, size, { age = 0, ...more } = {}) => { person(p, x, y, size, INK.byzantium, { robe: true, hat: old(age), boots: INK.rome, wear: chlamys(x, y, size, INK.byzantium, INK.bronze, more.sit ? 6.4 : 0), ...more }); diadem(p, x, y + (more.sit ? 6.4 * size : 0), size); };
const empress = (p, x, y, size, more = {}) => {
  gown(p, x, y, size, INK.byzantium, INK.black, more);
  for (let k = -4; k <= 4; k += 1) p.paint(ellipse(x + k * 0.8 * size, y - (13.6 + Math.abs(k) * 0.45) * size, 0.5 * size, 0.55 * size), k % 2 ? INK.leaf : INK.snow, { tone: 1.2 });
  p.paint(limb(x - 7.4 * size, y - 1.8 * size, 0.7 * size, x + 7.4 * size, y - 1.8 * size, 0.7 * size), INK.bronze, { tone: 0.9 });
  diadem(p, x, y, size, true);
};
// 긴 머리와 콧수염, 바지를 입은 고트와 반달 사람
function gothic(p, x, y, size, ink = INK.goth, { hair = INK.sand, beard = true, crown = false, armed = false, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + (dy + (more.sit ? 6.4 : 0)) * size];
  p.paint(curve([at(-3.6, -24), at(-5, -20), at(-4.8, -15), at(-2.4, -14.6), at(2.4, -14.6), at(4.8, -15), at(5, -20), at(3.6, -24)]), hair, { tone: 0 });
  person(p, x, y, size, ink, { skin: INK.pale, robe: false, legs: INK.leather, hat: hair, ...more });
  if (!more.back) { if (beard) bristle(p, x, y + (more.sit ? 6.4 * size : 0), size, hair, 0.8); whiskers(p, x, y + (more.sit ? 6.4 * size : 0), size, hair); }
  if (!more.back) for (const side of [-1, 1]) p.paint(curve([at(side * 3, -23), at(side * 4.6, -21), at(side * 4.4, -15.4), at(side * 3, -15), at(side * 3.4, -20)]), hair, { tone: side < 0 ? 0.5 : 0.1 });
  if (armed) helm(p, x, y, size, { mail: false, band: ink });
  if (crown) { p.paint(shape([at(-3.8, -23), at(-3.9, -25.6), at(3.9, -25.6), at(3.8, -23), at(0, -23.6)], { round: 0.1 }), INK.bronze, { tone: 1.1 }); for (const dx of [-2.4, 0, 2.4]) p.paint(ellipse(...at(dx, -24.5), 0.55 * size, 0.6 * size), dx ? INK.water : INK.rome, { tone: 1 }).paint(ellipse(...at(dx, -26.2), 0.5 * size, 0.5 * size), INK.snow, { tone: 1, edge: false }); }
}
// 둥근 모자와 리본의 페르시아 사람
function persian(p, x, y, size, ink = INK.sasan, { cap = ink, ball = false, side = -1, beard = INK.hair, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(side * 3.4, -23.4), at(side * 6.4, -24.6), at(side * 8.4, -21), at(side * 7.6, -16.6), at(side * 5.6, -19), at(side * 3.6, -21.6)]), INK.bronze, { tone: 0.4, detail: (px, py) => (Math.floor((py + px * 0.4) / size * 1.2 + 90) % 2 ? -0.6 : 0.2) });
  for (const dx of [-4, 4]) p.paint(ellipse(...at(dx, -19.6), 1.7 * size, 2.6 * size), INK.hair, { tone: 0.2 });
  person(p, x, y, size, ink, { skin: INK.tan, robe: true, hat: INK.hair, wear: () => { for (let k = -3; k <= 3; k += 1) p.paint(ellipse(...at(k * 0.9, -14.4 - Math.abs(k) * 0.5), 0.42 * size, 0.42 * size), INK.snow, { tone: 1.3, edge: false }); for (const [dx, dy] of [[-2.4, -8], [2.4, -7.4], [-2.8, -4], [2.8, -3.6]]) p.paint(ellipse(...at(dx, dy), 0.6 * size, 0.6 * size), INK.bronze, { tone: 1.1, edge: false }); }, ...more });
  if (beard) bristle(p, x, y, size, beard, 1.3);
  if (ball) p.paint(ellipse(...at(0, -30.4), 2 * size, 2 * size), INK.snow, { tone: 0.7 });
  p.paint(curve([at(-4, -22.6), at(-3.8, -26.4), at(-1.8, -29), at(1.8, -29), at(3.8, -26.4), at(4, -22.6), at(0, -23.2)]), cap, { tone: 0.7 }).paint(limb(...at(-4, -22.8), 0.65 * size, ...at(4, -22.8), 0.65 * size), INK.bronze, { tone: 1 });
}
const farmer = (p, x, y, size, ink = INK.sand, more = {}) => person(p, x, y, size, ink, { robe: false, legs: INK.leather, hat: INK.leather, ...more });
const lady = (p, x, y, size, ink, hair = INK.ginger, more = {}) => gown(p, x, y, size, ink, hair, more);

// ---- 장소와 물건

const daylight = () => sky(INK.far, (y) => 1.6 + y / 34);
const dusk = () => sky(INK.dawn, (y) => y / 24);
const gloom = () => sky(INK.roof, (y) => 0.8 + y / 44);
const soil = (p, top, ink = INK.sand, tone = -0.4) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.8, y * 1.8, 10, 6) - 0.5) * 1.8 });
const slab = (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 7) % 14 === 0 ? -0.7 : 0.1);
// 돌띠 사이에 붉은 벽돌을 끼운 성벽
const banded = (p, x, y, w, h, tone = 0) => p.paint(flat(x, y, w, h), INK.stone, { tone, detail: (px, py) => slab(px, py) }).paint(flat(x, y + h * 0.3, w, 1.6), INK.tribe, { tone: tone - 0.1 }).paint(flat(x, y + h * 0.66, w, 1.6), INK.tribe, { tone: tone - 0.1 });
const merlons = (p, from, to, y, tone = 0.2) => { for (let x = from; x < to - 1; x += 5) p.paint(flat(x, y - 3, 3, 3.6), INK.stone, { tone }); };
// 두 겹으로 선 수도의 성벽
function landWalls(p, y, tone = 0) {
  banded(p, 0, y - 20, SIZE, 20, tone - 0.4); merlons(p, 0, SIZE, y - 20, tone - 0.2);
  for (const x of [8, 32, 64, 88]) { banded(p, x - 6, y - 30, 12, 30, tone); merlons(p, x - 6, x + 7, y - 30, tone + 0.3); p.dot(INK.black, 0, x - 1, y - 24, 2, 4); }
  banded(p, 0, y - 7, SIZE, 8, tone + 0.2); merlons(p, 0, SIZE, y - 7, tone + 0.4);
}
// 둥근 지붕 교회
function church(p, x, y, size, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-14, -13), 28 * size, 13 * size), INK.terracotta, { tone: tone + 0.2, detail: (px, py) => (Math.floor(py / size) % 3 === 0 ? -0.5 : 0.1) }).paint(flat(...at(-9, -18), 18 * size, 5.4 * size), INK.terracotta, { tone: tone + 0.4 });
  p.paint(curve([at(-9, -18), at(-8, -23), at(-4, -26.4), at(0, -27.4), at(4, -26.4), at(8, -23), at(9, -18)]), INK.roof, { tone: tone + 0.6, detail: (px) => (Math.floor((px - x) / size + 60) % 4 === 0 ? -0.5 : 0.1) });
  for (const dx of [-12, 12]) p.paint(curve([at(dx - 4, -13), at(dx - 3, -16.4), at(dx, -17.6), at(dx + 3, -16.4), at(dx + 4, -13)]), INK.roof, { tone: tone + 0.4 });
  for (let i = -3; i <= 3; i += 1) p.paint(curve([at(i * 3.6 - 1, -3), at(i * 3.6 - 1, -7), at(i * 3.6, -8.6), at(i * 3.6 + 1, -7), at(i * 3.6 + 1, -3)]), INK.leather, { tone: -0.9 });
  p.paint(limb(...at(0, -27), 0.4 * size, ...at(0, -32), 0.4 * size), INK.bronze, { tone: 1.2 }).paint(limb(...at(-1.6, -30.4), 0.35 * size, ...at(1.6, -30.4), 0.35 * size), INK.bronze, { tone: 1.2 });
}
// 바다 쪽에서 본 수도
function capital(p, y, tone = 0) {
  p.paint(curve([[-6, y + 4], [-6, y - 5], [16, y - 10], [44, y - 13], [72, y - 9], [102, y - 4], [102, y + 4]]), INK.leaf, { tone: tone - 0.5 });
  for (let i = 0; i < 22; i += 1) { const x = i * 4.5 - 1; const top = y - 5 - Math.sin((x / 96) * 3.1) * 5 + noise(i, 2, 5) * 4; p.paint(flat(x, top, 4, 6), INK.cream, { tone: tone - 0.2 }).paint(shape([[x - 0.6, top + 0.4], [x + 2, top - 1.8], [x + 4.6, top + 0.4]], { round: 0.1 }), INK.tribe, { tone }); }
  church(p, 48, y - 5, 0.6, tone);
  p.paint(limb(27, y - 8, 0.9, 27, y - 22, 0.8), INK.stone, { tone: tone + 0.3 }).paint(ellipse(27, y - 23.6, 1.2, 1.8), INK.bronze, { tone: 1 });
  banded(p, 0, y - 4, SIZE, 6, tone + 0.1); merlons(p, 0, SIZE, y - 4, tone + 0.3);
}
// 금빛 모자이크와 아치 기둥이 있는 궁의 방
function palace({ night = false, drape = INK.byzantium, floor = INK.stone, throne = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.bronze, { tone: night ? -1.5 : -0.4, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? 0.5 : 0) + 0.8 - Math.hypot(x - 48, y - 30) / 40 });
  for (const x of [24, 48, 72]) {
    p.paint(curve([[x - 9, 52], [x - 9, 20], [x - 6.6, 11], [x, 6], [x + 6.6, 11], [x + 9, 20], [x + 9, 52]]), night ? INK.night : INK.leather, { tone: night ? 0.4 : -0.7 });
    p.paint(curve([[x - 9, 12], [x + 9, 12], [x + 9, 40], [x + 6, 50], [x + 5, 36], [x, 20], [x - 5, 36], [x - 6, 50], [x - 9, 40]]), drape, { tone: night ? -0.6 : 0.2, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.8 : 0.1) });
  }
  for (const x of [12, 36, 60, 84]) { column(p, x, 18, 34, 0.75, INK.snow, night ? -0.8 : 0.1); p.paint(shape([[x - 4, 18], [x - 3, 12], [x + 3, 12], [x + 4, 18]], { round: 0.2 }), INK.snow, { tone: night ? -0.6 : 0.5, detail: (px, py) => (Math.floor(px + py) % 3 === 0 ? -0.9 : 0.2) }); }
  for (let x = 3; x < SIZE; x += 6) p.paint(ellipse(x, 4, 1.6, 1.6), x % 4 ? INK.leaf : INK.rome, { tone: night ? -0.4 : 0.8 });
  p.paint(flat(0, 54, SIZE, 42), floor, { tone: night ? -1 : -0.2, detail: (x, y) => ((Math.floor(x / 6) + Math.floor((y - 54) / 4)) % 2 ? 0.5 : -0.3) });
  if (throne) p.paint(flat(37, 56, 22, 4, -0.3), INK.byzantium, { tone: 0.4 }).paint(flat(40, 24, 16, 33), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) }).paint(curve([[40, 26], [42, 18], [48, 14], [54, 18], [56, 26]]), INK.bronze, { tone: 0.9 }).paint(flat(42, 28, 12, 20), INK.byzantium, { tone: 0.2 });
  return p;
}
const board = (p, x, y, half, ink = INK.leather) => p.paint(flat(x - half, y, half * 2, 3, -0.3), ink, { tone: 0.7 }).paint(flat(x - half + 2, y + 3, 2.4, 12), ink, { tone: -0.3 }).paint(flat(x + half - 4.4, y + 3, 2.4, 12), ink, { tone: -0.5 });
const light = (p, x, y) => p.paint(ellipse(x, y, 2.6, 1.1), INK.bronze, { tone: 0.7 }).paint(ellipse(x, y - 2.6, 1, 2.2), INK.dawn, { tone: 3 });
// 노와 돛을 함께 쓰는 배
function dromon(p, x, y, size, { sail = INK.cream, top = null, tone = 0.2, side = 1, furled = false } = {}) {
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  if (!furled) {
    p.paint(limb(...at(0, -4), 0.7 * size, ...at(0, -26), 0.6 * size), INK.leather, { tone });
    p.paint(curve([at(-9, -24), at(9, -24), at(11, -16), at(9.6, -8), at(-8, -8), at(-6.6, -16)]), sail, { tone: tone + 0.2, detail: (px) => (Math.floor((px - x) / size + 60) % 5 === 0 ? -0.6 : 0.1) });
    if (top) p.paint(curve([at(-9, -24.2), at(9, -24.2), at(10.6, -19), at(-7.4, -19)]), top, { tone: tone + 0.4 });
    p.paint(limb(...at(-10, -24.4), 0.5 * size, ...at(10, -24.4), 0.5 * size), INK.leather, { tone: tone + 0.3 });
  }
  for (let i = -4; i <= 4; i += 1) p.paint(limb(...at(i * 2.9, -2.4), 0.3 * size, ...at(i * 2.9 - 2.2, 2.4), 0.4 * size), INK.sand, { tone: tone + 0.2 });
  p.paint(curve([at(-17, -7), at(-13, -4.4), at(13, -4.4), at(20, -6.6), at(15, 0.6), at(-12, 0.8)]), INK.leather, { tone: tone + 0.2, detail: (px, py) => (Math.floor(py / size * 1.4 + 60) % 2 ? -0.5 : 0.2) });
  p.paint(limb(...at(-14, -4.8), 0.5 * size, ...at(16, -4.8), 0.5 * size), INK.bronze, { tone: tone + 0.6 });
}
// 두 층으로 물길을 받친 로마의 수도교
function aqueductArches(p, y, tone = 0, { from = -6, step = 17, cut = null } = {}) {
  for (let x = from; x < 100; x += step) {
    if (cut && x > cut[0] - step && x < cut[1]) continue;
    p.paint(curve([[x, y], [x, y - 28], [x + step, y - 28], [x + step, y], [x + step - 3, y], [x + step - 3, y - 14], [x + step * 0.72, y - 22], [x + step * 0.5, y - 24], [x + step * 0.28, y - 22], [x + 3, y - 14], [x + 3, y]], { round: 0 }), INK.terracotta, { tone: tone + 0.1, detail: slab });
    p.paint(flat(x, y - 33, step, 6), INK.terracotta, { tone: tone + 0.4, detail: slab }).paint(flat(x, y - 34.6, step, 1.8), INK.stone, { tone: tone + 0.6 });
  }
}
// 언덕의 도시. 기와지붕 사이로 신전과 콜로세움이 보인다.
function eternal(p, y, tone = 0) {
  p.paint(curve([[-6, y + 8], [-6, y - 5], [14, y - 12], [30, y - 8], [48, y - 13], [70, y - 9], [86, y - 13], [102, y - 5], [102, y + 8]]), INK.leaf, { tone: tone - 0.7 });
  p.paint(flat(38, y - 14, 20, 11), INK.sand, { tone: tone + 0.2 }).paint(ellipse(48, y - 14, 10, 1.8), INK.sand, { tone: tone + 0.6 });
  for (const dy of [-12, -7.6]) for (let i = -4; i <= 4; i += 1) p.paint(curve([[48 + i * 2.1 - 0.6, y + dy + 3], [48 + i * 2.1 - 0.6, y + dy + 1], [48 + i * 2.1, y + dy], [48 + i * 2.1 + 0.6, y + dy + 1], [48 + i * 2.1 + 0.6, y + dy + 3]]), INK.leather, { tone: tone - 1, edge: false });
  temple(p, 74, y - 7, 0.24, INK.rome, tone);
  for (let i = 0; i < 18; i += 1) { const x = i * 5.6 - 2; if (x > 34 && x < 58) continue; const top = y - 6 + noise(i, 4, 7) * 5; p.paint(flat(x, top, 5, 6), INK.cream, { tone: tone - 0.2 }).paint(shape([[x - 0.8, top + 0.4], [x + 2.5, top - 2], [x + 5.8, top + 0.4]], { round: 0.1 }), INK.tribe, { tone }); }
}
// 붉은 벽돌의 로마 성벽과 문
function aurelian(p, y, h, tone = 0, { gate = null, open = false } = {}) {
  p.paint(flat(0, y - h, SIZE, h), INK.terracotta, { tone: tone - 0.1, detail: (x, py) => (Math.floor(py) % 3 === 0 || Math.floor(x + (Math.floor(py / 3) % 2) * 3) % 7 === 0 ? -0.5 : 0.1) });
  for (let x = 0; x < SIZE; x += 5) p.paint(flat(x, y - h - 3, 3, 3.6), INK.terracotta, { tone: tone + 0.2 });
  if (gate === null) return;
  for (const dx of [-13, 13]) { p.paint(flat(gate + dx - 5.4, y - h - 9, 10.8, h + 9), INK.terracotta, { tone: tone + 0.3, detail: slab }); for (const k of [-5.4, -1.2, 3]) p.paint(flat(gate + dx + k, y - h - 12, 2.6, 3.4), INK.terracotta, { tone: tone + 0.5 }); for (const k of [-2.4, 2.4]) p.paint(ellipse(gate + dx + k, y - h - 3, 1, 1.8), INK.black, { tone: -0.4 }); }
  p.paint(curve([[gate - 7, y], [gate - 7, y - h * 0.5], [gate, y - h * 0.86], [gate + 7, y - h * 0.5], [gate + 7, y]]), open ? INK.dawn : INK.leather, { tone: open ? 2 : -0.4, detail: open ? undefined : (x, py) => (Math.floor(x) % 3 === 0 || Math.floor(py) % 6 === 0 ? -0.8 : 0.2) });
}
const reeds = (p, y, seed) => { for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, seed) * 96; p.paint(limb(x, y, 0.4, x + (noise(i, 2, seed) - 0.5) * 4, y - 4 - noise(i, 3, seed) * 6, 0.25), INK.leaf, { tone: noise(i, 5, seed) - 0.3 }); } };
const loaf = (p, x, y, r) => p.paint(ellipse(x, y, r, r * 0.55), INK.sand, { tone: 0.4 }).line(INK.leather, 3, x - r * 0.4, y - r * 0.2, x + r * 0.3, y + r * 0.1, 0.5);
const lyre = (p, x, y, s) => { for (const side of [-1, 1]) p.paint(curve([[x + side * 2 * s, y], [x + side * 4.6 * s, y - 5 * s], [x + side * 3 * s, y - 11 * s], [x + side * 4 * s, y - 11.6 * s], [x + side * 6 * s, y - 5 * s], [x + side * 3 * s, y + 1 * s]]), INK.leather, { tone: 0.8 }); p.paint(limb(x - 4.6 * s, y - 10.6 * s, 0.6 * s, x + 4.6 * s, y - 10.6 * s, 0.6 * s), INK.bronze, { tone: 1 }).paint(ellipse(x, y - 0.4 * s, 3.4 * s, 2.4 * s), INK.leather, { tone: 0.9 }); for (const dx of [-1.6, -0.5, 0.5, 1.6]) p.paint(limb(x + dx * s, y - 10.4 * s, 0.16 * s, x + dx * s, y - 0.6 * s, 0.16 * s), INK.cream, { tone: 1, edge: false }); };
const fires = (p, list) => { for (const [x, y, s] of list) flame(p, x, y, s); };
const scroll = (p, x, y, w = 7) => p.paint(shape([[x - w / 2, y - 3.4], [x + w / 2, y - 4], [x + w / 2, y + 3], [x - w / 2, y + 3.6]], { round: 0.1 }), INK.cream, { tone: 1, detail: (px, py) => (Math.floor(py * 1.4) % 2 === 0 && Math.abs(px - x) < w * 0.36 ? -1.6 : 0.2) });
const standard = (p, x, y, h, cloth = INK.byzantium) => { p.paint(limb(x, y, 0.6, x, y - h, 0.6), INK.leather, { tone: 0.5 }).paint(shape([[x - 4, y - h + 1], [x + 4, y - h + 1], [x + 4, y - h + 9], [x - 4, y - h + 9]], { round: 0.1 }), cloth, { tone: 0.5 }).paint(ellipse(x, y - h - 1, 1.2, 1.4), INK.bronze, { tone: 1.2 }); p.paint(limb(x, y - h + 2.4, 0.4, x, y - h + 7.6, 0.4), INK.bronze, { tone: 1.2, edge: false }).paint(limb(x - 2, y - h + 3.2, 0.35, x + 2, y - h + 7, 0.35), INK.bronze, { tone: 1.2, edge: false }).paint(limb(x + 2, y - h + 3.2, 0.35, x - 2, y - h + 7, 0.35), INK.bronze, { tone: 1.2, edge: false }); };
// 이마에서 코까지 흰 말
const balan = (p, x, y, size, more = {}) => { horseBody(p, x, y, size, INK.horse, { saddle: INK.byzantium, ...more }); horseHead(p, x, y, size, INK.horse); p.paint(limb(x + 11.6 * size, y - 18.4 * size, 0.8 * size, x + 15 * size, y - 14.6 * size, 0.7 * size), INK.snow, { tone: 1 }); };

// 말을 탄 장군
function mounted(p, x, y, size, { cloak = INK.byzantium, crested = true, age = 0, hand = [6.4, -14.6] } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  rider(p, x, y, size, INK.cream, INK.horse, { hat: old(age), hand, run: false, saddle: cloak, tone: 0.4 });
  p.paint(curve([at(0.4, -19.6), at(-2.6, -19.2), at(-6.4, -13), at(-9.4, -6.6), at(-4, -6), at(-1.4, -9.6), at(-0.6, -14.6)]), cloak, { tone: 0.3, detail: (px, py) => (Math.abs(((px - x + (py - y) * 0.5) / size + 60) % 2) < 0.4 ? -0.8 : 0.1) });
  p.paint(ellipse(...at(0.4, -18.8), 0.9 * size, 0.9 * size), INK.bronze, { tone: 1.2 });
  p.paint(curve([at(-0.8, -22.4), at(1, -21.4), at(3.4, -21.8), at(3.4, -20.2), at(1.6, -19), at(-0.2, -20)]), old(age), { tone: 0.5 });
  p.paint(limb(...at(11.4, -18.6), 0.8 * size, ...at(15, -14.8), 0.7 * size), INK.snow, { tone: 1 });
  if (crested) helm(p, x + 0.6 * size, y - 1.6 * size, size, { plume: INK.snow, mail: false });
}

export const BELISARIUS = {
  // ---- 새벽
  // 궁의 뜰에 선 앳된 호위병과 방패를 든 벗
  firstBeard() {
    const p = daylight();
    church(p, 60, 34, 0.9, 0.2);
    banded(p, 0, 30, SIZE, 12, 0); merlons(p, 0, SIZE, 30);
    paving(p, 42, INK.stone, 0.1);
    for (const x of [13, 84]) column(p, x, 14, 40, 0.9, INK.snow, 0.2);
    woods(p, [[24, 44, 0.5], [72, 44, 0.5]]);
    emperor(p, 70, 56, 1.05, { look: -0.8, left: [-6.4, -13] });
    // 이제 막 수염이 나기 시작한 얼굴
    const [x, y, s] = [48, 61, 1.35];
    cape(p, x, y, s, INK.snow);
    person(p, x, y, s, INK.snow, { hat: INK.leather, robe: false, legs: INK.leather, spear: true, look: 0.8, wear: plates(x, y, s, INK.steel) });
    for (const dx of [-1.6, -0.6, 0.6, 1.6]) p.paint(ellipse(x + dx * s, y - 17.1 * s, 0.22 * s, 0.3 * s), INK.leather, { tone: 0, edge: false });
    leon(p, 28, 61, 1.3, { look: 0.8, pose: 'fold' });
    p.paint(ellipse(21, 48, 6, 8), INK.leaf, { tone: 0.5 }).paint(ellipse(21, 48, 4.2, 6), INK.bronze, { tone: 0.6 }).paint(ellipse(21, 48, 3.4, 5), INK.leaf, { tone: 0.8 }).paint(ellipse(21, 48, 1.5, 2), INK.steel, { tone: 1 });
    return p;
  },
  // 국경 막사의 등불 아래, 두루마리를 편 새 비서
  secretary() {
    const p = new Pixels();
    p.paint(FULL, INK.adobe, { tone: -1.2, detail: (x, y) => 1.6 - Math.hypot(x - 46, y - 36) / 24 + slab(x, y) * 0.4 });
    p.paint(curve([[62, 34], [62, 16], [69, 9], [76, 16], [76, 34]]), INK.night, { tone: 0.6 });
    for (const [x, y] of [[66, 16], [72, 21], [68, 26]]) p.dot(INK.cream, 4, x, y);
    p.paint(flat(0, 54, SIZE, 42), INK.leather, { tone: -0.9, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.7 : 0.1) });
    p.paint(flat(20, 12, 34, 2), INK.leather, { tone: 0.6 });
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(23 + i * 3.6, 10 - (i % 2) * 1.6, 1.8, 1.8), INK.cream, { tone: 0.5 - (i % 3) * 0.3 }).paint(ellipse(23 + i * 3.6, 10 - (i % 2) * 1.6, 0.7, 0.7), INK.leather, { tone: -0.5, edge: false });
    hero(p, 66, 60, 1.3, { look: -0.8, pose: 'hip' });
    writer(p, 36, 56, 1.3, { look: 0.8, right: [4.8, -9.4], left: [-3.4, -8.6] });
    board(p, 40, 46, 20);
    scroll(p, 38, 44.6, 13);
    p.paint(curve([[42.6, 44], [43, 38], [46.6, 33], [46, 39], [43.6, 44]]), INK.snow, { tone: 0.8 });
    p.paint(ellipse(50, 45, 2, 1.4), INK.black, { tone: 0.4 });
    light(p, 26, 45);
    return p;
  },
  // 김이 오르는 목욕탕의 물과 큰 수건을 든 안드레아스
  bathReady() {
    const p = new Pixels();
    p.paint(FULL, INK.cream, { tone: -0.7, detail: (x, y) => 0.7 - Math.hypot(x - 48, y - 30) / 46 });
    for (const x of [26, 48, 70]) p.paint(curve([[x - 8, 40], [x - 8, 18], [x, 8], [x + 8, 18], [x + 8, 40]]), INK.water, { tone: -0.3, detail: (px, py) => ((Math.floor(px / 2) + Math.floor(py / 2)) % 3 === 0 ? 0.7 : 0) }).paint(ellipse(x, 21, 3.4, 4), INK.far, { tone: 2 });
    for (const x of [15, 37, 59, 81]) column(p, x, 14, 27, 0.8, INK.snow, 0.3);
    p.paint(flat(0, 42, SIZE, 54), INK.stone, { tone: 0.2, detail: slab });
    p.paint(ellipse(46, 54, 27, 9), INK.stone, { tone: 0.6 }).paint(ellipse(46, 54.4, 24, 7), INK.water, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.sin(x / 4)) % 3 === 0 ? 1 : 0) });
    for (const [x, y, h] of [[36, 50, 15], [43, 48, 22], [50, 49, 18], [57, 51, 13]]) p.paint(curve([[x, y], [x - 2.4, y - h * 0.3], [x + 1.4, y - h * 0.62], [x - 0.8, y - h], [x + 1.4, y - h * 0.98], [x + 3.4, y - h * 0.6], [x - 0.2, y - h * 0.3], [x + 1.6, y]]), INK.snow, { tone: 0.8, edge: false });
    farmer(p, 27, 59, 1.35, INK.sand, { skin: INK.tan, hat: INK.black, look: 0.8, pose: 'fold' });
    bristle(p, 27, 59, 1.35, INK.black, 0);
    p.paint(curve([[20, 41], [34, 41], [35, 50], [33, 54], [21, 54], [19, 50]]), INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.6 : 0.2) });
    person(p, 69, 60, 1.25, INK.snow, { hat: INK.iron, robe: true, look: -0.8, left: [-5.4, -12], right: [-1, -11.4], wear: chlamys(69, 60, 1.25, INK.snow, INK.byzantium) });
    scroll(p, 61, 45, 7);
    return p;
  },
  // 해 지는 다라의 들, 손을 들어 추격을 멈추는 장군
  stopHere() {
    const p = dusk();
    sun(p, 60, 26, 7);
    ridge(p, INK.adobe, 38, 8, 5, -0.3);
    wall(p, 26, 14, INK.adobe, { towers: [6, 22], from: 0, to: 30, tone: -0.2 });
    soil(p, 38, INK.sand, -0.3);
    for (const [x, y, s] of [[66, 39, 0.3], [71, 40, 0.34], [77, 39, 0.3], [62, 41, 0.34]]) person(p, x, y, s, INK.sasan, { back: true, robe: false, hat: INK.iron, stride: 1.8 });
    // 버리고 간 방패
    for (const [x, y, r] of [[54, 46, 3], [66, 50, 3.8], [73, 46, 3], [58, 55, 4.2]]) p.paint(ellipse(x, y, r, r * 0.5), INK.sasan, { tone: 0.4 }).paint(ellipse(x, y - 0.3, r * 0.4, r * 0.2), INK.bronze, { tone: 1 });
    balan(p, 32, 60, 1);
    hero(p, 57, 62, 1.3, { crested: true, back: false, look: 0.8, left: [-6, -9], right: [8.6, -17] });
    soldier(p, 77, 63, 1.05, INK.byzantium, { look: -0.8, spear: true });
    return p;
  },
  // 사막 끝의 강가. 수군거리는 병사들 앞에 선 젊은 사령관
  easterFast() {
    const p = daylight();
    ridge(p, INK.sand, 30, 7, 4, 0.2);
    p.paint(flat(0, 28, SIZE, 8), INK.water, { tone: 0.3, detail: (x, y) => (Math.floor(y + Math.sin(x / 5)) % 3 === 0 ? 0.9 : 0) });
    dunes(p, 36, 0.1);
    for (const [x, y, s] of [[60, 33, 0.24], [64, 33, 0.24], [68, 33.4, 0.24], [72, 33, 0.24], [76, 33.4, 0.24]]) rider(p, x, y, s, INK.sasan, INK.horse, { hat: INK.iron, run: false });
    palm(p, 14, 42, 0.7);
    troop(p, [16, 27, 72, 83], 50, 0.85, INK.byzantium, { left: [-5, -20], look: 0 });
    for (const [x, look] of [[24, 0.8], [73, -0.8]]) soldier(p, x, 62, 1.2, INK.rome, { beard: INK.leather, look, right: x < 48 ? [7.4, -17] : [5, -8], left: x < 48 ? [-5, -8] : [-7.4, -17] });
    hero(p, 48, 61, 1.35, { look: 0, pose: 'open' });
    return p;
  },
  // 불타는 도시를 등지고 일어선 황후
  purpleShroud() {
    const p = palace({ night: true });
    p.paint(curve([[39, 52], [39, 20], [41.6, 11], [48, 6], [54.4, 11], [57, 20], [57, 52]]), INK.dawn, { tone: 0.2 });
    church(p, 48, 46, 0.44, -1);
    fires(p, [[43, 45, 0.7], [49, 38, 0.6], [54, 46, 0.8]]);
    empress(p, 48, 62, 1.45, { look: 0.4, reach: [7.6, -16] });
    emperor(p, 28, 60, 1.15, { look: 0.8, pose: 'fold' });
    hero(p, 70, 61, 1.2, { look: -0.8, left: [-2, -10] });
    p.paint(limb(63, 52, 0.7, 60, 62, 0.5), INK.steel, { tone: 1 }).paint(limb(61.8, 50.8, 0.6, 65.4, 51.8, 0.6), INK.bronze, { tone: 1 });
    return p;
  },
  // 텅 빈 경기장. 모래 위에 남은 신발들
  silentCircus() {
    const p = gloom();
    for (let i = 0; i < 6; i += 1) p.paint(flat(0, 14 + i * 4, SIZE, 4.2), INK.stone, { tone: -0.7 + i * 0.12, detail: (x) => (Math.floor(x + i * 3) % 9 === 0 ? -0.6 : 0.1) }).paint(flat(0, 14 + i * 4, SIZE, 0.8), INK.stone, { tone: 0.2 });
    for (let x = 4; x < SIZE; x += 11) column(p, x, 5, 9, 0.4, INK.cream, -0.5);
    soil(p, 38, INK.sand, -0.6);
    // 가운데에 선 오벨리스크와 뱀 기둥
    p.paint(flat(26, 42, 44, 4), INK.stone, { tone: -0.1 }).paint(shape([[45, 42], [46.4, 13], [48, 10], [49.6, 13], [51, 42]], { round: 0.1 }), INK.terracotta, { tone: 0, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.7 : 0.1) });
    p.paint(limb(62, 42, 1.3, 62, 24, 0.9), INK.bronze, { tone: 0, detail: (x, y) => (Math.floor(y + x) % 3 === 0 ? -1 : 0.4) });
    for (let i = 0; i < 24; i += 1) { const [x, y] = [18 + noise(i, 1, 4) * 62, 48 + noise(i, 2, 4) * 13]; p.paint(ellipse(x, y, 1.8, 0.8, noise(i, 3, 4) * 90 - 45), [INK.leather, INK.rome, INK.leaf, INK.water][i % 4], { tone: 0.1 }); }
    for (const [x, y, r] of [[24, 54, 4], [58, 52, 3.4]]) p.paint(curve([[x - r, y], [x, y - r * 0.4], [x + r, y - 0.6], [x + r * 0.4, y + r * 0.4]]), x < 40 ? INK.water : INK.leaf, { tone: 0.1 });
    hero(p, 38, 62, 1.25, { back: true, armed: true });
    leon(p, 63, 62, 1.2, { bare: true, look: -0.6, pose: 'fold' });
    p.paint(ellipse(62.4, 48.6, 3.6, 3), INK.iron, { tone: 0.6 });
    return p;
  },
  // 위쪽을 붉게 칠한 돛과 뱃고물의 등불, 모래에 묻은 유리 항아리
  redSails() {
    const p = sky(INK.dawn, (y) => 1 + y / 26);
    waves(p, INK.sea, 30, 0.1);
    for (const [x, y, s] of [[16, 32, 0.22], [30, 33, 0.24], [80, 32, 0.22], [88, 35, 0.3], [8, 37, 0.32]]) dromon(p, x, y, s);
    for (const [x, y, s] of [[26, 43, 0.62], [66, 41, 0.56], [47, 36, 0.4]]) { dromon(p, x, y, s, { top: INK.rome }); p.paint(limb(x - 16 * s, y - 6 * s, 0.3, x - 16 * s, y - 13 * s, 0.3), INK.leather).paint(ellipse(x - 16 * s, y - 14 * s, 2 * s, 2.4 * s), INK.dawn, { tone: 3 }); }
    // 배 밑창
    p.paint(flat(0, 50, SIZE, 46), INK.leather, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) }).paint(flat(0, 48, SIZE, 3), INK.leather, { tone: 0.6 });
    writer(p, 28, 64, 1.15, { skin: INK.pale, look: 0.6, left: [-1.4, -16.4], right: [1.6, -9.6] });
    wife(p, 60, 62, 1.25, { look: -0.8, reach: [-6.4, -12] });
    p.paint(shape([[38, 59], [42, 55], [50, 55], [54, 59], [54, 66], [38, 66]], { round: 0.2 }), INK.sand, { tone: 0.4 });
    for (const [x, y, s] of [[43, 57, 1], [50, 58, 0.9]]) p.paint(curve([[x - 3 * s, y], [x - 3 * s, y - 5 * s], [x - 1.2 * s, y - 8 * s], [x - 1.4 * s, y - 10 * s], [x + 1.4 * s, y - 10 * s], [x + 1.2 * s, y - 8 * s], [x + 3 * s, y - 5 * s], [x + 3 * s, y]]), INK.water, { tone: 1, detail: (px) => (px < x ? 0.8 : -0.2) });
    return p;
  },
  // 꿈속의 회랑. 꽃이 핀 흙 위에 누운 사람들
  dreamFlowers() {
    const p = sky(INK.night, (y) => 1 + y / 24);
    for (let i = 0; i < 26; i += 1) p.dot(INK.cream, 4, Math.floor(noise(i, 1, 8) * SIZE), Math.floor(noise(i, 2, 8) * 26));
    p.paint(ellipse(66, 14, 6, 6), INK.cream, { tone: 2.4 });
    p.paint(flat(0, 28, SIZE, 24), INK.byzantium, { tone: -0.6 });
    for (const x of [10, 29, 48, 67, 86]) column(p, x, 16, 32, 0.8, INK.snow, 0);
    for (const x of [19.5, 38.5, 57.5, 76.5]) p.paint(curve([[x - 9.6, 17], [x - 6, 10], [x, 7.4], [x + 6, 10], [x + 9.6, 17], [x + 7, 17], [x, 11], [x - 7, 17]]), INK.snow, { tone: 0 });
    p.paint(curve([[-4, 60], [6, 50], [24, 46], [48, 44], [72, 46], [92, 51], [102, 60], [102, 100], [-4, 100]]), INK.leaf, { tone: 0.1, detail: (x, y) => (cloud(x * 2, y * 2, 5, 3) - 0.5) * 2 });
    const bloom = (x, y, r, ink) => { for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + Math.cos(k * 1.257) * r, y + Math.sin(k * 1.257) * r * 0.7, r * 0.7, r * 0.55), ink, { tone: 0.8 }); p.paint(ellipse(x, y, r * 0.5, r * 0.4), INK.yellow, { tone: 1.4 }); };
    for (let i = 0; i < 34; i += 1) { const x = 6 + noise(i, 1, 2) * 84; const y = 48 + noise(i, 2, 2) * 18; bloom(x, y, 0.8 + noise(i, 3, 2) * 1.1, [INK.rome, INK.snow, INK.water, INK.byzantium, INK.yellow][i % 5]); }
    recliner(p, 31, 57, 1.05, INK.byzantium, { hat: INK.leather, tone: 0.4 });
    bristle(p, 27.8, 62.2, 1.05, INK.leather);
    recliner(p, 60, 61, 1.05, INK.pompey, { hat: INK.hair, skin: INK.tan, tone: 0.4 });
    bristle(p, 56.8, 66.2, 1.05, INK.hair, 1);
    for (const [x, y, ink] of [[38.8, 44.6, INK.rome], [67.8, 48.6, INK.yellow], [24, 60, INK.snow], [52, 63, INK.water], [74, 63, INK.rome]]) bloom(x, y, 1.9, ink);
    person(p, 48, 47, 0.75, INK.cream, { robe: true, hat: INK.cream, pose: 'open', tone: 0.6 });
    p.paint(ellipse(48, 38.6, 5.4, 1.9), INK.leaf, { tone: 0.4 }); bloom(45.4, 37.6, 1.1, INK.rome); bloom(50, 37.4, 1.2, INK.snow);
    return p;
  },
  // 겔리메르의 왕좌와, 그를 위해 차렸던 점심
  gelimerLunch() {
    const p = palace({ drape: INK.vandal, throne: true });
    hero(p, 48, 52, 1.2, { sit: true, look: 0.4, right: [5.4, -12.6], left: [-4.4, -8] });
    person(p, 26, 58, 1.1, INK.vandal, { robe: false, hat: INK.sand, skin: INK.pale, look: 0.8, right: [5.6, -12], left: [-1, -10] });
    p.paint(ellipse(33, 44, 4.4, 1.4), INK.silver, { tone: 1 }).paint(ellipse(33, 42.4, 3, 1.8), INK.terracotta, { tone: 0.6 });
    leon(p, 73, 60, 1.2, { bare: true, look: -0.8, left: [-3.6, -14.6] });
    p.paint(shape([[66, 41], [71, 41], [69.6, 45], [67.4, 45]], { round: 0.3 }), INK.bronze, { tone: 1.1 });
    p.paint(flat(26, 52, 44, 3, -0.3), INK.cream, { tone: 0.8 }).paint(flat(26, 55, 44, 14), INK.byzantium, { tone: -0.1, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    // 상 위의 음식
    p.paint(ellipse(48, 51.6, 6.4, 2), INK.silver, { tone: 1 }).paint(ellipse(48, 49.4, 5, 2.6), INK.leather, { tone: 0.7 }).paint(limb(52, 49.6, 0.9, 55.6, 48, 0.7), INK.cream, { tone: 0.8 });
    loaf(p, 36, 51, 3.4); loaf(p, 61, 51.4, 3);
    for (const [x, y] of [[29, 51], [30.6, 50.2], [31.4, 51.4], [66, 51.2], [67.4, 50.4]]) p.paint(ellipse(x, y, 1, 1), x < 48 ? INK.byzantium : INK.leaf, { tone: 0.8 });
    return p;
  },
  // 새벽 나무 아래 쓰러진 벗과 활을 떨어뜨린 울리아리스
  wineArrow() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 26);
    ridge(p, INK.far, 40, 10, 6, -0.2);
    field(p, 40, INK.grass, -0.6);
    p.paint(limb(24, 58, 3.6, 28, 26, 2.4), INK.leather, { tone: -0.1, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) }).paint(limb(27, 30, 1.8, 50, 18, 1), INK.leather, { tone: 0.1 });
    for (const [x, y, rx] of [[18, 16, 13], [32, 10, 12], [46, 14, 8]]) p.paint(ellipse(x, y, rx, 7), INK.leaf, { tone: -0.2, detail: (px, py) => (cloud(px * 2, py * 2, 5, 4) - 0.5) * 3 });
    // 달아나는 새
    p.paint(curve([[60, 16], [64, 12], [66, 16], [71, 12], [68, 18], [63, 19]]), INK.water, { tone: 0.4 });
    fallen(p, 44, 58, 1.35, INK.byzantium, { side: -1, hat: INK.black, skin: INK.tan, tone: 0.3 });
    kneeler(p, 25, 62, 1.2, INK.rome, { side: 1, hat: INK.leather });
    person(p, 68, 60, 1.3, INK.rome, { skin: INK.pale, hat: INK.ginger, robe: false, legs: INK.leather, look: -0.8, left: [-2.4, -20], right: [2.4, -20], wear: plates(68, 60, 1.3, INK.leather) });
    bristle(p, 68, 60, 1.3, INK.ginger, 0.3);
    p.paint(curve([[52, 64], [58, 61], [66, 62.4], [74, 61], [80, 64], [74, 62.6], [66, 64], [58, 62.8]]), INK.leather, { tone: 0.8 });
    p.paint(curve([[78, 60], [77, 56], [79, 53], [82, 53], [83, 57], [82, 60]]), INK.terracotta, { tone: 0.3 });
    return p;
  },
  // 눈 덮인 산의 동굴 어귀. 거문고와 빵과 해면을 받은 왕
  lyreAndSponge() {
    const p = gloom();
    ridge(p, INK.rock, 40, 30, 5, 0.1);
    p.paint(FULL, INK.rock, { tone: -0.5, clip: (x, y) => Math.hypot((x - 47) / 1.35, y - 44) > 27 + (cloud(x, y, 7, 6) - 0.5) * 7, detail: (x, y) => (cloud(x, y, 10, 4) - 0.5) * 2.4 });
    p.paint(curve([[-4, 60], [20, 55], [50, 57], [80, 54], [100, 58], [100, 100], [-4, 100]]), INK.snow, { tone: 0, detail: (x, y) => (cloud(x, y * 2, 9, 4) - 0.5) * 1.4 });
    gothic(p, 41, 54, 1.3, INK.byzantium, { sit: true, look: 0.6, right: [4.4, -11], left: [-2, -10] });
    lyre(p, 45.6, 48, 1);
    // 천 위에 놓은 빵과 해면
    p.paint(ellipse(28, 60, 7.4, 2.2), INK.cream, { tone: 0.6 });
    loaf(p, 25.6, 58.4, 4);
    p.paint(ellipse(32.4, 58.6, 2.7, 2), INK.yellow, { tone: 0.5, detail: (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 3) < 0.3 ? -1.2 : 0.3) });
    person(p, 67, 61, 1.3, INK.leaf, { skin: INK.pale, hat: INK.sand, robe: false, legs: INK.leather, look: -0.8, left: [-5.6, -12] });
    bristle(p, 67, 61, 1.3, INK.sand, 0.8);
    p.paint(ellipse(74, 50, 4.6, 6.4), INK.sand, { tone: 0.4 }).paint(ellipse(74, 50, 1.8, 2.2), INK.iron, { tone: 0.8 });
    for (const [x, s] of [[56, 0.62], [61.4, 0.56]]) person(p, x - 1, 56, s, INK.vandal, { hat: INK.sand, skin: INK.pale, look: -0.6 });
    flakes(p, 40, 12);
    return p;
  },
  // 경기장에서 나란히 엎드린 왕과 장군
  vanity() {
    const p = daylight();
    for (let i = 0; i < 5; i += 1) { p.paint(flat(0, 8 + i * 5, SIZE, 5.2), INK.stone, { tone: -0.2 + i * 0.1 }); for (let x = 2 + (i % 2) * 2; x < SIZE; x += 4.2) p.paint(ellipse(x, 9.4 + i * 5, 1.1, 1.3), INK.skin, { tone: 0.4, edge: false }).paint(flat(x - 1.4, 10.6 + i * 5, 2.8, 2.4), [INK.water, INK.leaf, INK.rome, INK.sand, INK.byzantium][(x * 3 + i) % 5 | 0], { tone: 0.2, edge: false }); }
    // 황제의 자리
    p.paint(flat(34, 6, 28, 28), INK.snow, { tone: 0.2, detail: slab }).paint(flat(37, 9, 22, 18), INK.byzantium, { tone: -0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) }).paint(shape([[32, 7], [48, -2], [64, 7]], { round: 0.1 }), INK.bronze, { tone: 0.6 });
    emperor(p, 43, 29, 0.72, { look: 0 }); empress(p, 54, 29, 0.72, { look: -0.4 });
    p.paint(flat(33, 26, 30, 3), INK.bronze, { tone: 0.6 });
    soil(p, 34, INK.sand, 0.1);
    p.paint(shape([[42, 34], [54, 34], [72, 70], [24, 70]], { round: 0 }), INK.rome, { tone: 0.1 });
    for (const [x, look] of [[24, 0.8], [73, -0.8]]) soldier(p, x, 50, 0.85, INK.byzantium, { spear: true, look });
    // 보물을 실은 상
    p.paint(flat(66, 54, 12, 3), INK.leather, { tone: 0.4 }).paint(curve([[68, 54], [68, 49], [72, 47], [76, 49], [76, 54]]), INK.bronze, { tone: 1 }).paint(limb(70, 48, 0.6, 70, 43, 0.6), INK.bronze, { tone: 1 }).paint(limb(74, 48, 0.6, 74, 43, 0.6), INK.bronze, { tone: 1 }).paint(limb(67.6, 43, 0.6, 76.4, 43, 0.6), INK.bronze, { tone: 1.2 });
    crouch(p, 33, 60, 1.15, INK.vandal, { side: 1, hat: INK.sand, skin: INK.pale, tone: 0.4 });
    crouch(p, 63, 62, 1.15, INK.snow, { side: -1, hat: INK.leather, tone: 0.4 });
    return p;
  },
  // 시라쿠사의 거리에 뿌리는 금화
  goldCoins() {
    const p = daylight();
    waves(p, INK.sea, 24, 0.3);
    dromon(p, 70, 26, 0.3); dromon(p, 28, 26, 0.26);
    for (const [x, y, s] of [[10, 44, 1.2], [27, 41, 0.9], [74, 42, 1], [90, 45, 1.2]]) house(p, x, y, s, 0.4);
    temple(p, 50, 40, 0.4, INK.byzantium, 0.4);
    paving(p, 42, INK.sand, 0.2);
    for (const [x, y, ink, h] of [[20, 52, INK.leaf, INK.hair], [31, 50, INK.sand, INK.leather], [66, 50, INK.rome, INK.hair], [77, 53, INK.water, INK.leather]]) farmer(p, x, y, 0.85, ink, { hat: h, pose: 'raise', left: [-6, -20] });
    mounted(p, 44, 62, 1.25, { cloak: INK.bronze, crested: false, hand: [8, -23] });
    for (let i = 0; i < 26; i += 1) { const t = noise(i, 1, 5); const [x, y] = [54 + t * 24 + noise(i, 4, 5) * 3, 27 + t * t * 26 + noise(i, 2, 5) * 8]; p.paint(ellipse(x, y, 1.1, 0.9), INK.yellow, { tone: 1.6 }); }
    person(p, 72, 64, 0.8, INK.cream, { hat: INK.hair, pose: 'raise', robe: false, legs: INK.skin });
    lady(p, 24, 63, 1, INK.terracotta, INK.hair, { look: 0.8, reach: [6.4, -17] });
    return p;
  },
  // 밤의 카르타고 항구로 들어온 배 한 척
  oneShip() {
    const p = starry();
    p.paint(ellipse(62, 13, 5, 5), INK.cream, { tone: 2.6 });
    waves(p, INK.sea, 34, -1);
    // 등불이 켜진 도시와 둥근 항구
    for (let i = 0; i < 15; i += 1) { const x = i * 6.6 - 2; const h = 6 + noise(i, 1, 9) * 8; p.paint(flat(x, 35 - h, 6.4, h), INK.cream, { tone: -1.4 }); if (i % 2) p.dot(INK.dawn, 3, x + 2, 36 - h * 0.6, 1, 2); }
    p.paint(flat(0, 32, SIZE, 4), INK.stone, { tone: -1 });
    for (const x of [22, 75]) { p.paint(flat(x - 4, 20, 8, 16), INK.stone, { tone: -0.8, detail: slab }); flame(p, x, 20, 0.42); }
    // 멀리 언덕을 에워싼 반란군의 불
    dromon(p, 45, 50, 1.05, { tone: -0.3 });
    for (const [x, s] of [[34, 0.6], [39, 0.6], [51, 0.6], [56, 0.6]]) soldier(p, x, 47, s, INK.byzantium, { tone: -0.2 });
    hero(p, 63, 48, 0.85, { look: 0.8, crested: true, tone: 0 });
    p.paint(limb(68, 46, 0.5, 68, 36, 0.5), INK.leather).paint(ellipse(68, 34, 1.8, 2.4), INK.dawn, { tone: 3 });
    p.paint(flat(0, 57, SIZE, 40), INK.leather, { tone: -0.9, detail: (x, y) => (Math.floor(x) % 7 === 0 ? -0.8 : 0) });
    soldier(p, 24, 64, 1.15, INK.byzantium, { look: 0.8, back: true });
    person(p, 71, 66, 1.15, INK.rome, { back: true, hat: INK.iron, pose: 'raise' });
    return p;
  },
  // 끊긴 수도관 안을 기어 들어가는 병사들
  aqueduct() {
    const p = new Pixels();
    p.paint(FULL, INK.terracotta, { tone: -1.3, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 5) % 11 === 0 ? -0.6 : 0.1) });
    // 둥근 물길의 단면
    p.paint(curve([[8, 62], [8, 26], [22, 9], [46, 3], [70, 9], [84, 26], [84, 62]]), INK.stone, { tone: -0.3, detail: (x, y) => 1 - Math.hypot(x - 34, y - 44) / 30 + slab(x, y) * 0.6 });
    p.paint(curve([[16, 62], [16, 30], [28, 16], [46, 11], [64, 16], [76, 30], [76, 62]]), INK.leather, { tone: -1.5, detail: (x, y) => 2.4 - Math.hypot(x - 34, y - 42) / 13 });
    // 막아선 바위와 좁은 틈
    p.paint(curve([[62, 62], [58, 48], [60, 34], [57, 24], [66, 17], [77, 30], [77, 62]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 2.6 });
    p.paint(curve([[66, 60], [64.6, 48], [66.6, 36], [68, 28], [69.6, 37], [68.8, 48], [70, 60]]), INK.far, { tone: 0.6 });
    p.paint(shape([[16.6, 55.6], [75.4, 55.6], [73, 60], [66, 62.6], [28, 62.6], [19, 60]], { round: 0.1 }), INK.water, { tone: -0.9, detail: (x, y) => (Math.floor(y * 1.4) % 3 === 0 ? 0.8 : 0) });
    crouch(p, 47, 58, 1.35, INK.adobe, { side: 1, low: false, hat: INK.hair, skin: INK.tan });
    // 끝이 뾰족한 쇠로 바위를 긁는다
    p.paint(limb(54, 44, 0.7, 61.4, 41, 0.5), INK.iron, { tone: 1.2 });
    for (const [x, y] of [[59, 45], [61, 48], [58, 50]]) p.dot(INK.stone, 3, x, y);
    kneeler(p, 26, 59, 1.15, INK.byzantium, { side: 1, hat: INK.steel });
    p.paint(limb(32.6, 49.6, 0.4, 33.6, 45, 0.4), INK.bronze, { tone: 0.8 }).paint(curve([[31.2, 45], [31.4, 39.6], [33.6, 37.6], [35.8, 39.6], [36, 45]]), INK.bronze, { tone: 0.8 }).paint(ellipse(33.6, 41.8, 1.5, 2.3), INK.dawn, { tone: 3 });
    return p;
  },
  // 연기 오르는 나폴리의 거리, 칼을 내리라고 외치는 장군
  enoughNaples() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 30);
    ridge(p, INK.far, 30, 14, 3, -0.3);
    for (const [x, y, s] of [[14, 46, 1.4], [32, 40, 1], [66, 40, 1], [84, 46, 1.4]]) house(p, x, y, s, -0.1);
    fire(p, 32, 26, 0.5); fire(p, 74, 27, 0.4);
    paving(p, 42, INK.stone, -0.3);
    for (const [x, look] of [[24, 0.8], [74, -0.8]]) soldier(p, x, 53, 0.95, INK.byzantium, { look, pose: 'down' });
    // 남편에게 돌아가는 아내와 아이
    farmer(p, 30, 63, 1.1, INK.sand, { look: 0.8, right: [5, -12] });
    lady(p, 41, 63, 1.05, INK.terracotta, INK.hair, { look: -0.8, reach: [-5, -12] });
    person(p, 49, 63, 0.62, INK.leaf, { hat: INK.hair, look: -0.8, robe: true });
    hero(p, 63, 60, 1.4, { look: -0.6, left: [-7.6, -19], right: [7, -10] });
    p.paint(limb(72, 47, 0.7, 77, 58, 0.5), INK.steel, { tone: 1 });
    for (const [x, y] of [[54, 60], [58, 62.4], [78, 61]]) p.paint(ellipse(x, y, 2.4, 1), INK.bronze, { tone: 0.6 });
    return p;
  },
  // ---- 저녁
  // 남쪽 문으로 들어오는 로마군과 언덕 너머로 떠나는 고트군
  twoGates() {
    const p = daylight();
    eternal(p, 30, 0.3);
    // 북쪽으로 떠나는 고트 사람들
    for (let i = 0; i < 7; i += 1) gothic(p, 23 + i * 3.4, 31 - i * 0.7, 0.2, INK.goth, { back: true, beard: false });
    field(p, 32, INK.grass, 0);
    aurelian(p, 52, 16, 0.1, { gate: 48 });
    p.paint(curve([[41, 52], [41, 44], [48, 38], [55, 44], [55, 52]]), INK.leaf, { tone: 0.4 }).paint(shape([[45, 52], [47, 42], [49, 42], [51, 52]], { round: 0.1 }), INK.sand, { tone: 0.6 });
    soil(p, 52, INK.sand, 0.1);
    troop(p, [16, 83], 58, 0.9, INK.byzantium, { spear: true, look: 0 });
    standard(p, 28, 62, 34);
    mounted(p, 43, 62, 1.15);
    // 열쇠를 건네는 레우데리스
    gothic(p, 71, 63, 1.15, INK.goth, { look: -0.8, left: [-6.6, -11], right: [-3.4, -10] });
    p.paint(ellipse(63, 49.6, 1.8, 1.8), INK.bronze, { tone: 1.2 }).paint(ellipse(63, 49.6, 0.8, 0.8), INK.goth, { tone: 0.2 }).paint(limb(63, 51.4, 0.6, 63, 57, 0.6), INK.bronze, { tone: 1.2 }).paint(limb(63, 56.6, 0.6, 65, 56.6, 0.6), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 성벽 위의 밤, 빵 한 조각과 얼굴이 흰 말
  crustOfBread() {
    const p = starry();
    ridge(p, INK.night, 34, 8, 6, 0.6);
    for (let i = 0; i < 16; i += 1) p.paint(ellipse(4 + i * 6, 33 + Math.sin(i * 2.1) * 2, 0.9, 1.3), INK.dawn, { tone: 2.4 });
    p.paint(flat(0, 38, SIZE, 58), INK.terracotta, { tone: -0.9, detail: slab });
    for (let x = 1; x < SIZE; x += 13) p.paint(flat(x, 32, 8, 8), INK.terracotta, { tone: -0.6, detail: slab });
    flame(p, 22, 60, 0.85);
    balan(p, 66, 53, 0.95);
    hero(p, 40, 55, 1.3, { sit: true, look: 0.6, right: [3.2, -13.4] });
    loaf(p, 44.6, 46, 2.4);
    wife(p, 58, 62, 1.25, { look: -0.8, reach: [-6, -12] });
    p.paint(shape([[47.6, 45.6], [52.6, 45.6], [51.4, 49.8], [48.8, 49.8]], { round: 0.3 }), INK.bronze, { tone: 1.1 });
    return p;
  },
  // 다리 밑에 묶인 배들과 그 사이에서 도는 물레바퀴
  floatingMills() {
    const p = daylight();
    eternal(p, 22, 0.2);
    // 돌다리
    p.paint(flat(0, 22, SIZE, 7), INK.stone, { tone: 0.3, detail: slab });
    for (const x of [-4, 28, 60, 92]) p.paint(flat(x, 28, 9, 20), INK.stone, { tone: 0, detail: slab });
    for (const x of [16.5, 48.5, 80.5]) p.paint(curve([[x - 12, 29], [x + 12, 29], [x + 12, 38], [x + 8, 32], [x, 29.6], [x - 8, 32], [x - 12, 38]]), INK.stone, { tone: 0.2 });
    waves(p, INK.water, 42, 0.1);
    // 다리에 건 쇠사슬과 걸린 통나무
    for (let i = 0; i < 24; i += 1) p.paint(ellipse(1 + i * 4.1, 41 + Math.sin(i / 24 * 9.4) * 0.8, 1.6, 0.8), INK.iron, { tone: i % 2 ? 0.8 : 0.2 });
    p.paint(limb(66, 40, 1.6, 78, 38.6, 1.6), INK.leather, { tone: 0.2 });
    // 두 배 사이의 바퀴
    const hull = (x, y, s) => p.paint(curve([[x - 9 * s, y - 5 * s], [x + 9 * s, y - 5 * s], [x + 7 * s, y + 2 * s], [x - 7 * s, y + 2 * s]]), INK.leather, { tone: 0.3, detail: (px, py) => (Math.floor(py * 1.2) % 3 === 0 ? -0.8 : 0.1) });
    hull(29, 56, 1.1); hull(62, 56, 1.1);
    for (let k = 0; k < 8; k += 1) { const a = k * 0.785 + 0.3; p.paint(limb(45.6, 49, 0.9, 45.6 + Math.cos(a) * 9.6, 49 + Math.sin(a) * 9.6, 0.8), INK.leather, { tone: 0.6 }).paint(limb(45.6 + Math.cos(a - 0.2) * 9.6, 49 + Math.sin(a - 0.2) * 9.6, 1.1, 45.6 + Math.cos(a + 0.2) * 9.6, 49 + Math.sin(a + 0.2) * 9.6, 1.1), INK.sand, { tone: 0.3 }); }
    p.paint(ellipse(45.6, 49, 2, 2), INK.bronze, { tone: 0.8 }).paint(limb(36, 49, 0.9, 55, 49, 0.9), INK.iron, { tone: 0.6 });
    p.paint(flat(0, 58, SIZE, 38), INK.water, { tone: 0, detail: (x, y) => (Math.floor(y + Math.sin(x / 4)) % 4 === 0 ? 0.9 : 0) });
    leon(p, 63, 52, 1, { bare: true, look: -0.6, right: [3.4, -12], left: [-3, -12] });
    loaf(p, 63.4, 40.6, 3.4);
    farmer(p, 27, 52, 0.95, INK.sand, { look: 0.8, pose: 'fold' });
    p.paint(curve([[31, 51], [30.6, 45], [33, 42.6], [36, 43], [37, 47], [36.6, 51]]), INK.cream, { tone: 0.5 });
    return p;
  },
  // 두 자루의 금장식 단검과 붙들린 콘스탄티누스
  twoDaggers() {
    const p = palace({ drape: INK.rome });
    hero(p, 28, 60, 1.3, { look: 0.8, pose: 'open' });
    soldier(p, 57, 59, 1.15, INK.leaf, { look: 0.6, right: [6, -12] });
    soldier(p, 79, 60, 1.15, INK.water, { look: -0.8, left: [-6, -12] });
    person(p, 68, 60, 1.3, INK.black, { skin: INK.tan, hat: INK.black, robe: false, legs: INK.leather, look: -0.8, left: [-7, -11.4], right: [6, -14], wear: plates(68, 60, 1.3, INK.bronze) });
    bristle(p, 68, 60, 1.3, INK.black, 0);
    // 떨어진 칼과 빈 칼집
    for (const [x, y, turn] of [[44, 58, 1], [51, 62, -1]]) p.paint(limb(x - 5 * turn, y - 1, 0.7, x + 1 * turn, y, 1), INK.steel, { tone: 1.2 }).paint(limb(x + 1.4 * turn, y - 1.6, 0.7, x + 1.2 * turn, y + 1.6, 0.7), INK.yellow, { tone: 1.2 }).paint(limb(x + 2 * turn, y, 0.9, x + 5 * turn, y + 0.4, 0.9), INK.yellow, { tone: 1.2 }).paint(ellipse(x + 5.8 * turn, y + 0.4, 1.2, 1.2), INK.rome, { tone: 1 });
    return p;
  },
  // 산마루마다 피운 불과 바다의 배들
  hillFires() {
    const p = starry();
    waves(p, INK.sea, 30, -0.9);
    for (const [x, y, s] of [[62, 33, 0.26], [70, 35, 0.3], [56, 32, 0.22]]) { dromon(p, x, y, s, { tone: -0.5 }); p.dot(INK.dawn, 3, x, y - 3, 1, 1); }
    // 작은 바닷가 도시
    p.paint(flat(40, 27, 14, 6), INK.stone, { tone: -0.7 }); merlons(p, 40, 54, 27, -0.5); p.dot(INK.dawn, 3, 46, 29, 1, 2);
    p.paint(curve([[-40, 110], [-40, 8], [-4, 12], [10, 17], [26, 22], [40, 32], [62, 38], [100, 45], [150, 54], [150, 110]]), INK.leaf, { tone: -1.4, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 1.8 });
    for (let i = 0; i < 30; i += 1) { const x = 2 + noise(i, 1, 6) * 80; const top = 18 + x * 0.36; const y = top + 3 + noise(i, 2, 6) * 22; const s = 0.09 + (y - 16) * 0.004; flame(p, x, y, s); }
    p.paint(flat(0, 58, SIZE, 40), INK.grass, { tone: -1.2, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.6 });
    flame(p, 48, 61, 0.7);
    hero(p, 32, 62, 1.25, { look: 0.8 });
    // 작고 마른 나르세스
    person(p, 64, 61, 1.05, INK.snow, { skin: INK.pale, hat: INK.silver, robe: true, look: -0.8, pose: 'fold', wear: chlamys(64, 61, 1.05, INK.snow, INK.byzantium) });
    return p;
  },
  // 산꼭대기 성의 하나뿐인 샘. 두레박에 진흙이 올라온다
  drySpring() {
    const p = daylight();
    ridge(p, INK.far, 34, 14, 7, 0.2);
    wall(p, 24, 22, INK.stone, { towers: [12, 82], tone: -0.1 });
    paving(p, 44, INK.sand, -0.1);
    // 돌로 두른 샘
    p.paint(curve([[33, 52], [34, 60], [48, 63], [62, 60], [63, 52]]), INK.stone, { tone: 0.2, detail: slab }).paint(ellipse(48, 52, 15, 4.4), INK.stone, { tone: 0.6 }).paint(ellipse(48, 52.4, 12, 3), INK.leather, { tone: -1 }).paint(ellipse(47, 53.4, 8, 1.4), INK.leather, { tone: 0.2 });
    for (const x of [35, 61]) p.paint(limb(x, 52, 1, x, 30, 0.9), INK.leather, { tone: 0.2 });
    p.paint(limb(33, 30, 1, 63, 30, 1), INK.leather, { tone: 0.5 }).paint(limb(48, 30, 0.4, 48, 41, 0.4), INK.sand, { tone: 0.6 });
    p.paint(shape([[43.6, 41], [52.4, 41], [51, 48], [45, 48]], { round: 0.2 }), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) }).paint(ellipse(48, 41, 4.2, 1.1), INK.leather, { tone: -0.7 });
    for (const [x, y] of [[46, 50], [49.4, 51]]) p.paint(ellipse(x, y, 0.8, 1.2), INK.leather, { tone: -0.3 });
    gothic(p, 26, 61, 1.3, INK.goth, { hair: INK.ginger, look: 0.8, right: [6.6, -15], left: [-3.4, -10] });
    gothic(p, 71, 61, 1.25, INK.leather, { hair: INK.iron, look: -0.8, left: [-2, -20], right: [2, -20] });
    return p;
  },
  // 굶주린 귀족들이 내민 왕관과 앉지 않은 의자
  westernCrown() {
    const p = palace({ night: true, drape: INK.goth, throne: true });
    light(p, 30, 32); light(p, 66, 32);
    gothic(p, 25, 60, 1.15, INK.goth, { hair: INK.iron, look: 0.8, pose: 'fold' });
    gothic(p, 74, 60, 1.15, INK.leather, { hair: INK.leather, look: -0.8, pose: 'fold' });
    hero(p, 37, 61, 1.3, { look: 0.8, right: [6, -13], left: [-3.4, -9.6] });
    kneeler(p, 62, 61, 1.2, INK.goth, { side: -1, hat: INK.sand, skin: INK.pale });
    // 방석에 올린 관
    p.paint(ellipse(52, 53, 5, 1.8), INK.byzantium, { tone: 0.6 });
    p.paint(shape([[48.4, 51.6], [48, 47], [50, 49], [52, 46], [54, 49], [56, 47], [55.6, 51.6]], { round: 0.1 }), INK.yellow, { tone: 1.3 }).paint(ellipse(52, 50.2, 0.9, 1), INK.rome, { tone: 1 });
    return p;
  },
  // 곡식 배와 행렬, 성문에 앉은 고트 여자들
  womenAtGate() {
    const p = daylight();
    waves(p, INK.water, 26, 0.2);
    dromon(p, 24, 32, 0.5); dromon(p, 70, 30, 0.4);
    p.paint(flat(0, 34, SIZE, 4), INK.stone, { tone: 0.2 });
    aurelian(p, 46, 18, 0.2, { gate: 50, open: true });
    soil(p, 46, INK.sand, 0);
    for (const [x, y, s] of [[44, 49, 0.55], [50, 50, 0.6], [56, 49, 0.55], [47, 53, 0.72], [55, 54, 0.75]]) soldier(p, x, y, s, INK.byzantium, { look: 0, spear: x === 47 || x === 56 });
    lady(p, 24, 62, 1.2, INK.goth, INK.ginger, { look: 0.8, reach: [7.4, -14] });
    lady(p, 36, 63, 1.1, INK.terracotta, INK.sand, { look: 0.4 });
    gothic(p, 72, 62, 1.3, INK.goth, { look: -0.8, pose: 'fold', hair: INK.leather });
    // 머리를 숙인 남편
    gothic(p, 61, 63, 1.1, INK.leather, { look: -0.4, hair: INK.sand, pose: 'fold' });
    return p;
  },
  // 광장을 걷는 장군과 뒤를 따르는 여러 나라 사람들
  noTriumph() {
    const p = daylight();
    church(p, 30, 32, 0.8, 0.3);
    for (const x of [52, 62, 72, 82, 92]) column(p, x, 14, 22, 0.7, INK.snow, 0.3);
    p.paint(flat(48, 10, 50, 4), INK.snow, { tone: 0.5 });
    // 창밖을 내다보는 황제
    p.paint(flat(8, 34, 80, 4), INK.stone, { tone: 0.1 });
    paving(p, 38, INK.stone, 0.2);
    for (const [x, y, ink, hair] of [[17, 50, INK.vandal, INK.sand], [26, 48, INK.goth, INK.ginger], [36, 47, INK.vandal, INK.leather]]) gothic(p, x, y, 0.85, ink, { hair, look: 0.6 });
    person(p, 44, 48, 0.85, INK.sand, { skin: INK.umber, hat: INK.black, robe: true, look: 0.6 });
    hero(p, 48, 61, 1.45, { look: 0.6, right: [6, -11.4], left: [-5, -8] });
    // 손을 내민 가난한 사람과 다친 군사
    kneeler(p, 69, 61, 1.15, INK.adobe, { side: -1, hat: INK.iron });
    soldier(p, 27, 62, 1.15, INK.byzantium, { look: 0.8, shield: INK.byzantium });
    p.paint(ellipse(59.6, 47, 1.4, 1.2), INK.yellow, { tone: 1.4 });
    person(p, 79, 62, 0.75, INK.leaf, { hat: INK.hair, look: -0.8, pose: 'raise' });
    return p;
  },
  // 성벽에 걸린 깃발과 줄줄이 매단 소시지
  sausageFlag() {
    const p = daylight();
    ridge(p, INK.adobe, 40, 8, 4, 0.2);
    p.paint(flat(0, 32, SIZE, 24), INK.adobe, { tone: 0.2, detail: slab });
    for (let x = 0; x < SIZE; x += 9) p.paint(shape([[x, 33], [x, 28], [x + 2, 28], [x + 2, 26], [x + 4, 26], [x + 4, 28], [x + 6, 28], [x + 6, 33]], { round: 0 }), INK.adobe, { tone: 0.5 });
    persian(p, 33, 37, 0.9, INK.sasan, { look: 0.8, pose: 'raise' });
    persian(p, 66, 37, 0.9, INK.rome, { look: -0.8, side: 1, left: [-7, -18], cap: INK.iron });
    // 다시 벽을 덧그려 몸 아래를 가린다
    p.paint(flat(20, 32.4, 60, 21), INK.adobe, { tone: 0.2, detail: slab, edge: false });
    for (let x = 27; x < 73; x += 9) p.paint(shape([[x, 33], [x, 28], [x + 2, 28], [x + 2, 26], [x + 4, 26], [x + 4, 28], [x + 6, 28], [x + 6, 33]], { round: 0 }), INK.adobe, { tone: 0.5 });
    p.paint(limb(49, 36, 0.9, 49, 6, 0.8), INK.leather, { tone: 0.6 }).paint(curve([[50, 8], [58, 7], [66, 10], [64, 15], [66, 20], [58, 18], [50, 20]]), INK.byzantium, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.6 : 0.1) }).paint(ellipse(57, 13.6, 3, 3), INK.bronze, { tone: 1 });
    for (let i = 0; i < 9; i += 1) { const t = i / 8; const [x, y] = [34 + t * 30, 23 + Math.sin(t * Math.PI) * 8 + (i % 2) * 0.4]; p.paint(ellipse(x, y, 2.1, 1.2, Math.cos(t * Math.PI) * 26), INK.terracotta, { tone: 0.4 }).paint(ellipse(x + 2, y + 0.2, 0.35, 0.35), INK.cream, { tone: 0.6, edge: false }); }
    soil(p, 54, INK.sand, -0.1);
    soldier(p, 32, 64, 1.2, INK.rome, { look: 0.6, left: [-2, -21], right: [2, -21] });
    person(p, 64, 65, 1.3, INK.leather, { hat: INK.leather, robe: false, look: -0.4, pose: 'hip', skin: INK.pale, wear: (q) => q.paint(ellipse(64, 53, 6.8, 6.6), INK.leather, { tone: 0.5 }).paint(limb(57.6, 55.6, 0.8, 70.4, 55.6, 0.8), INK.bronze, { tone: 0.8 }) });
    bristle(p, 64, 65, 1.3, INK.leather, 0.2);
    return p;
  },
  // 강가의 사냥 천막. 사신을 본 체도 않고 웃는 사람들
  huntersTent() {
    const p = daylight();
    ridge(p, INK.adobe, 30, 8, 5, 0.3);
    p.paint(flat(0, 28, SIZE, 8), INK.water, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.sin(x / 5)) % 3 === 0 ? 0.9 : 0) });
    field(p, 36, INK.grass, 0.1);
    reeds(p, 38, 4);
    pavilion(p, 26, 48, 1.05, INK.snow, 0.5);
    for (const [x, ink, hair, side] of [[47, INK.cream, INK.sand, 1], [57, INK.snow, INK.ginger, -1]]) { gothic(p, x, 46, 0.72, ink, { hair, pose: 'raise', stride: 1.7, look: side * 0.8 }); }
    person(p, 78, 47, 0.72, INK.cream, { skin: INK.umber, hat: INK.black, robe: false, legs: INK.cream, stride: 1.8, pose: 'open' });
    hero(p, 35, 57, 1.25, { sit: true, armed: false, cloak: INK.cream, look: 0.8, right: [6.4, -11] });
    persian(p, 67, 62, 1.3, INK.sand, { cap: INK.cream, look: -0.8, side: 1, left: [-1.4, -14.6], right: [2, -10] });
    // 풀밭에 놓은 도끼
    p.paint(limb(47, 61, 0.8, 54, 52, 0.7), INK.leather, { tone: 0.5 }).paint(curve([[52, 53], [54, 49], [58, 50], [56, 55]]), INK.steel, { tone: 1 });
    return p;
  },
  // 돌림병이 도는 거리를 홀로 걷는 장군
  emptyHouse() {
    const p = gloom();
    church(p, 60, 30, 0.7, -0.5);
    for (const [x, y, s] of [[10, 46, 1.7], [84, 46, 1.7], [30, 38, 1], [68, 38, 1]]) house(p, x, y, s, -0.6);
    paving(p, 40, INK.stone, -0.7);
    // 문마다 닫힌 집과 흰 천을 덮은 수레
    p.paint(flat(60, 45, 20, 3), INK.leather, { tone: 0 }).paint(curve([[61, 45], [63, 41], [70, 39.6], [77, 41], [79, 45]]), INK.cream, { tone: -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.7 : 0.1) });
    for (const x of [64, 76]) p.paint(ellipse(x, 50, 3.6, 3.6), INK.leather, { tone: 0.2 }).paint(ellipse(x, 50, 2.4, 2.4), INK.stone, { tone: -0.7 }).paint(ellipse(x, 50, 0.8, 0.8), INK.bronze, { tone: 0.4 });
    p.paint(flat(22, 54, 4, 2), INK.stone, { tone: 0 });
    hero(p, 45, 62, 1.4, { armed: false, cloak: INK.leather, look: -0.2, pose: 'down' });
    person(p, 32, 62, 0.85, INK.sand, { hat: INK.leather, look: 0.8, robe: true });
    person(p, 73, 63, 0.95, INK.water, { hat: INK.hair, look: -0.8, left: [-2, -17], robe: true });
    rain(p, 9);
    return p;
  },
  // 낡은 막사에서 황제에게 편지를 쓰는 장군
  letterFromItaly() {
    const p = new Pixels();
    p.paint(FULL, INK.leather, { tone: -1.1, detail: (x, y) => 1.6 - Math.hypot(x - 42, y - 36) / 24 + (Math.floor(x + Math.abs(x - 48) * 0.1) % 10 < 1 ? -0.8 : 0) });
    // 걷힌 천막 자락 너머 빗속의 바다와 몇 척 안 되는 배
    p.paint(curve([[54, 50], [56, 22], [66, 10], [77, 22], [79, 50]]), INK.roof, { tone: 0.9 }).paint(flat(56, 34, 22, 16), INK.sea, { tone: -0.3, detail: (x, y) => (Math.floor(y) % 3 === 0 ? 0.7 : 0) });
    dromon(p, 66, 38, 0.32);
    for (const x of [53, 80]) p.paint(curve([[66, 8], [x, 24], [x + (x < 60 ? -2 : 2), 52], [x + (x < 60 ? 4 : -4), 52], [x + (x < 60 ? 5 : -5), 26]]), INK.cream, { tone: -0.3 });
    p.paint(flat(0, 52, SIZE, 44), INK.sand, { tone: -0.9 });
    hero(p, 38, 58, 1.4, { age: 1, look: 0.4, right: [4.6, -9.6], left: [-3.6, -8.6] });
    board(p, 40, 48, 18);
    scroll(p, 41, 46.4, 15);
    p.paint(curve([[45, 45.4], [46, 39], [50, 34], [49, 40], [46.6, 45.4]]), INK.snow, { tone: 0.8 });
    light(p, 27, 47);
    soldier(p, 70, 63, 1.15, INK.byzantium, { look: -0.8, plume: INK.black });
    // 비어 있는 돈궤
    p.paint(flat(22, 60, 13, 6), INK.leather, { tone: 0.5 }).paint(shape([[22, 60], [35, 60], [34, 54], [23, 54]], { round: 0.1 }), INK.leather, { tone: 0.1 }).paint(flat(23.4, 58.6, 10, 2), INK.black, { tone: -0.4 });
    return p;
  },
  // 불타는 탑의 강 위에서 말을 잃은 장군
  speechless() {
    const p = dusk();
    ridge(p, INK.far, 32, 8, 8, -0.4);
    waves(p, INK.water, 32, -0.4);
    // 불탄 탑과 다리, 끊긴 쇠사슬
    p.paint(flat(0, 26, 30, 5), INK.leather, { tone: 0, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) });
    p.paint(shape([[20, 36], [21, 14], [33, 14], [34, 36]], { round: 0 }), INK.leather, { tone: -0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0) });
    fire(p, 27, 18, 0.7);
    for (let i = 0; i < 5; i += 1) p.paint(ellipse(36 + i * 3.6, 34 + i * 0.9, 1.6, 0.9), INK.iron, { tone: i % 2 ? 0.8 : 0.2 });
    dromon(p, 74, 42, 0.5, { side: -1 });
    p.paint(curve([[8, 54], [14, 50], [84, 50], [92, 46], [88, 66], [12, 66]]), INK.leather, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) });
    hero(p, 44, 60, 1.45, { age: 1, look: -0.2, left: [-2, -17], right: [5, -7.4] });
    // 숨차게 알리는 전령
    person(p, 68, 61, 1.15, INK.sand, { hat: INK.hair, skin: INK.tan, robe: false, legs: INK.leather, look: -0.8, left: [-8, -14], right: [6, -10], stride: 1.6 });
    leon(p, 25, 61, 1.15, { age: 1, look: 0.8, pose: 'fold' });
    return p;
  },
  // 아무도 없는 로마의 광장에서 풀을 뜯는 양 떼
  sheepPasture() {
    const p = gloom();
    eternal(p, 26, -0.2);
    field(p, 28, INK.grass, -0.2);
    // 무너진 성벽
    p.paint(shape([[0, 44], [0, 24], [8, 24], [12, 30], [17, 31], [20, 38], [25, 44]], { round: 0 }), INK.terracotta, { tone: -0.1, detail: slab }).paint(shape([[74, 44], [78, 36], [84, 33], [88, 26], [96, 26], [96, 44]], { round: 0 }), INK.terracotta, { tone: -0.1, detail: slab });
    for (const [x, h] of [[33, 24], [42, 17], [62, 26], [71, 12]]) { column(p, x, 46 - h, h, 0.8, INK.cream, 0); if (h < 20) p.paint(ellipse(x + 5, 46.6, 3.6, 1.6), INK.cream, { tone: 0.2 }); }
    p.paint(flat(58, 18, 18, 3), INK.cream, { tone: 0.2, clip: (x) => x < 68 });
    for (const [x, y, s] of [[26, 50, 0.5], [38, 53, 0.6], [54, 49, 0.5], [68, 53, 0.62], [77, 50, 0.5]]) sheep(p, x, y, s);
    // 편지를 여러 번 읽는 토틸라
    gothic(p, 48, 62, 1.35, INK.goth, { crown: true, look: 0.2, left: [-3.4, -12.6], right: [3.4, -12.6] });
    scroll(p, 48, 46, 9);
    gothic(p, 28, 63, 1.1, INK.leather, { armed: true, look: 0.8, hair: INK.ginger, right: [5.6, -13] });
    p.paint(limb(34, 50, 0.8, 35, 40, 0.8), INK.leather, { tone: 0.4 }); flame(p, 35, 41, 0.4);
    return p;
  },
  // 새로 단 성문과 빈 바다. 열쇠를 쥔 장군
  keysAgain() {
    const p = gloom();
    waves(p, INK.sea, 30, -0.3);
    for (const [x, y, s, t] of [[62, 36, 0.36, -0.3], [72, 33, 0.28, -0.5]]) dromon(p, x, y, s, { tone: t });
    // 쇠테를 두른 새 문
    p.paint(flat(0, 8, 40, 48), INK.terracotta, { tone: -0.3, detail: slab });
    p.paint(curve([[8, 56], [8, 28], [20, 16], [34, 28], [34, 56]]), INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.1) });
    for (const y of [30, 40, 50]) { p.paint(flat(8, y, 26, 2), INK.iron, { tone: 0.8 }); for (let x = 11; x < 33; x += 5) p.paint(ellipse(x, y + 1, 0.8, 0.8), INK.iron, { tone: 1.6 }); }
    soil(p, 54, INK.sand, -0.4);
    hero(p, 46, 62, 1.4, { age: 1, look: 0.8, right: [5.4, -12], left: [-5, -7.4] });
    p.paint(ellipse(54, 45, 3, 3), INK.iron, { tone: 1 }).paint(ellipse(54, 45, 1.9, 1.9), INK.sea, { tone: -0.3 });
    for (const dx of [-1.6, 1.6]) p.paint(limb(54 + dx * 0.6, 47.6, 0.6, 54 + dx, 54, 0.6), INK.bronze, { tone: 1.1 }).paint(limb(54 + dx, 53.6, 0.6, 55.8 + dx, 53.6, 0.5), INK.bronze, { tone: 1.1 });
    wife(p, 70, 63, 1.2, { look: -0.8, ink: INK.black });
    rain(p, 17);
    return p;
  },
  // 다시 꺼낸 투구. 흰머리의 장군과 모여든 옛 병사들
  oldHelmet() {
    const p = dusk();
    landWalls(p, 40, -0.1);
    soil(p, 40, INK.grass, -0.4);
    for (const [x, ink, hat] of [[17, INK.sand, INK.leather], [26, INK.leaf, INK.hair], [74, INK.adobe, INK.leather], [84, INK.sand, INK.iron]]) { farmer(p, x, 51, 0.85, ink, { hat, right: [5, -11.4] }); p.paint(limb(x + 4.2, 52, 0.5, x + 4.2, 26, 0.5), INK.leather, { tone: 0.5 }).paint(shape([[x + 2, 26], [x + 6.4, 26], [x + 5.4, 21], [x + 3, 21]], { round: 0.2 }), INK.iron, { tone: 0.6 }); }
    hero(p, 48, 61, 1.45, { age: 2, look: 0, left: [-3, -12], right: [3, -12] });
    // 두 손에 든 투구
    p.paint(curve([[42, 47], [43, 41], [48, 36.6], [53, 41], [54, 47], [48, 46]]), INK.steel, { tone: 0.8 }).paint(limb(48, 37, 0.8, 48, 46, 0.8), INK.bronze, { tone: 1 }).paint(limb(42, 46.6, 0.9, 54, 46.6, 0.9), INK.bronze, { tone: 0.9 });
    leon(p, 28, 62, 1.25, { age: 2, look: 0.8, bare: false, left: [-2.6, -23], right: [3.4, -9.6] });
    soldier(p, 69, 62, 1.2, INK.byzantium, { look: -0.8, beard: INK.silver, spear: true });
    return p;
  },
  // 환호하는 거리와 닫힌 궁문
  calledBack() {
    const p = dusk();
    landWalls(p, 36, 0);
    paving(p, 36, INK.stone, -0.2);
    p.paint(curve([[40, 36], [40, 22], [48, 15], [56, 22], [56, 36]]), INK.bronze, { tone: 0.4, detail: (x, y) => (Math.floor(x) % 5 === 0 || Math.floor(y) % 7 === 0 ? -0.8 : 0.2) });
    [[16, INK.leaf], [25, INK.sand], [34, INK.water], [63, INK.rome], [72, INK.sand], [81, INK.leaf]].forEach(([x, ink], i) => farmer(p, x, 47 + (i % 2) * 2, 0.75, ink, { pose: 'raise', left: [-6, -20], hat: i % 2 ? INK.hair : INK.leather }));
    balan(p, 31, 61, 1);
    hero(p, 55, 62, 1.35, { age: 2, look: 0.8, right: [5, -12] });
    // 명을 전하는 관리
    person(p, 74, 62, 1.2, INK.snow, { hat: INK.black, robe: true, look: -0.8, left: [-6, -13], right: [-2.4, -11.6], wear: chlamys(74, 62, 1.2, INK.snow, INK.byzantium) });
    scroll(p, 65.6, 47, 7);
    return p;
  },
  // 호위병이 떠난 빈 마당에서 하늘을 보는 늙은 장군
  plotAndPardon() {
    const p = gloom();
    p.paint(flat(0, 22, SIZE, 28), INK.cream, { tone: -0.5, detail: slab });
    p.paint(flat(0, 18, SIZE, 5), INK.tribe, { tone: -0.3, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) });
    for (const x of [14, 32, 64, 82]) column(p, x, 24, 27, 0.8, INK.snow, -0.1);
    for (const x of [23, 48, 73]) p.paint(curve([[x - 6, 50], [x - 6, 32], [x, 26], [x + 6, 32], [x + 6, 50]]), INK.leather, { tone: -1.1 });
    paving(p, 50, INK.stone, -0.4);
    soldier(p, 72, 52, 0.7, INK.byzantium, { back: true }); soldier(p, 77, 53, 0.7, INK.byzantium, { back: true });
    woods(p, [[23, 52, 0.7]]);
    p.paint(flat(37, 55, 22, 3, -0.3), INK.stone, { tone: 0.4 }).paint(flat(39, 58, 3, 6), INK.stone, { tone: 0 }).paint(flat(54, 58, 3, 6), INK.stone, { tone: -0.1 });
    hero(p, 48, 55, 1.35, { age: 2, sit: true, armed: false, cloak: INK.byzantium, look: 0.2, pose: 'fold' });
    for (const [x, y] of [[57, 9], [61, 7], [65, 10]]) p.paint(curve([[x - 2.4, y - 1], [x, y], [x + 2.4, y - 1], [x, y + 0.8]]), INK.black, { tone: 0.4 });
    return p;
  },
  // 봄볕 드는 창가의 마지막 자리와 방패를 든 벗
  lastSpring() {
    const p = new Pixels();
    p.paint(FULL, INK.cream, { tone: -0.6, detail: (x, y) => 1 - Math.hypot(x - 62, y - 24) / 40 });
    p.paint(curve([[51, 36], [51, 16], [62, 6], [73, 16], [73, 36]]), INK.far, { tone: 2 }).paint(flat(51.4, 28, 21.4, 9.4), INK.sea, { tone: 0.4 }).paint(limb(62, 7, 0.6, 62, 36, 0.6), INK.leather, { tone: 0.2 });
    for (const [x, y] of [[52, 18], [54, 14], [57, 12], [53, 22], [56, 17], [60, 10]]) { for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + Math.cos(k * 1.257) * 1.1, y + Math.sin(k * 1.257) * 1.1, 0.8, 0.8), INK.snow, { tone: 1 }); p.paint(ellipse(x, y, 0.6, 0.6), INK.rome, { tone: 1, edge: false }); }
    p.paint(flat(0, 50, SIZE, 46), INK.leather, { tone: -0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.8 : 0.1) });
    // 침상
    p.paint(flat(28, 48, 46, 12), INK.leather, { tone: 0.3 }).paint(shape([[25, 36], [30, 36], [30, 62], [25, 62]], { round: 0.2 }), INK.leather, { tone: 0.6 });
    p.paint(ellipse(36, 44, 8, 4.4), INK.snow, { tone: 0.6 });
    p.paint(curve([[40, 50], [42, 43], [52, 40], [66, 41], [74, 45], [75, 58], [40, 58]]), INK.byzantium, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.6 + y * 0.4) % 6 === 0 ? -0.8 : 0.1) }).paint(limb(41, 49, 1, 75, 52, 1), INK.bronze, { tone: 0.8 });
    sleeper(p, 37, 40.6, 5.6, { hat: INK.snow, beard: INK.snow });
    leon(p, 67, 63, 1.35, { age: 2, bare: true, look: -0.8, left: [-3, -11], right: [3, -11] });
    p.paint(ellipse(67, 52, 7, 8.6), INK.leaf, { tone: 0.3 }).paint(ellipse(67, 52, 5, 6.4), INK.bronze, { tone: 0.4 }).paint(ellipse(67, 52, 4.2, 5.4), INK.leaf, { tone: 0.5 }).paint(ellipse(67, 52, 1.8, 2.2), INK.steel, { tone: 0.9 }).line(INK.leaf, 0, 62, 47, 65, 50, 0.5);
    return p;
  },
  // 전설 속의 눈먼 거지. 성문 앞에서 나무 그릇을 내민다
  blindBeggar() {
    const p = dusk();
    sun(p, 24, 22, 6);
    ridge(p, INK.far, 36, 10, 6, -0.1);
    p.paint(flat(40, 6, 56, 48), INK.stone, { tone: -0.2, detail: slab });
    p.paint(curve([[56, 54], [56, 24], [70, 12], [84, 24], [84, 54]]), INK.leather, { tone: -1 }).paint(curve([[53, 54], [53, 22], [70, 8], [87, 22], [87, 54], [84, 54], [84, 24], [70, 12], [56, 24], [56, 54]], { round: 0 }), INK.stone, { tone: 0.4 });
    soil(p, 52, INK.sand, -0.2);
    // 해진 옷과 감은 눈
    hero(p, 43, 56, 1.45, { age: 2, sit: true, armed: false, cloak: INK.adobe, look: 0, right: [6.6, -11], left: [-3, -8.6] });
    for (const side of [-1, 1]) p.paint(ellipse(43 + side * 1.35 * 1.45, 56 + (6.4 - 20.3) * 1.45, 1.3, 0.95), INK.skin, { tone: 0.6, edge: false }).paint(limb(43 + side * 1.35 * 1.45 - 1, 56 - 13.9 * 1.45, 0.24, 43 + side * 1.35 * 1.45 + 1, 56 - 13.9 * 1.45, 0.24), INK.hair, { tone: -1, edge: false });
    p.paint(curve([[48.6, 47], [57, 47], [55.4, 51.4], [50.2, 51.4]]), INK.leather, { tone: 0.8 }).paint(ellipse(52.8, 47, 4.2, 1.2), INK.leather, { tone: -0.6 });
    p.paint(limb(32, 62, 0.8, 29, 34, 0.8), INK.leather, { tone: 0.5 });
    // 알아보고 놀란 병사와 동전을 넣는 여인
    lady(p, 65, 62, 1.2, INK.sea, INK.leather, { look: -0.8, reach: [-7, -13] });
    p.paint(ellipse(55.6, 45.6, 1, 1), INK.yellow, { tone: 1.4 });
    soldier(p, 77, 60, 1.1, INK.byzantium, { look: -0.8, left: [-3, -20], right: [5, -8] });
    person(p, 24, 62, 0.8, INK.sand, { hat: INK.leather, look: 0.8, pose: 'fold' });
    return p;
  },
};

// 같은 시대를 그리는 테오도리크 편(scenes-theodoric.js)에서도 쓰는 사람과 건물
export { board, capital, church, dromon, emperor, eternal, farmer, gothic, helm, landWalls, light, loaf, palace, reeds, scroll, soil, soldier };
