import { INK } from './palette.js';
import { crouch, fallen, horseBody, horseHead, kneeler, person, recliner } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { palm, sun, wall } from './scenes-hellas.js';
import { dunes } from './scenes-saladin.js';
import { bristle, dusk } from './scenes-suleiman.js';

// 투트모세 3세 편의 배경. 카르나크의 탑문과 기둥, 돌바늘, 식물원의 벽, 레크미레와 센무트 무덤의 벽화를 참고했고 나머지는 게임용 각색이다.

const TAU = Math.PI * 2;
// 구름이 거의 없는 푸른 하늘
const clear = () => { const p = new Pixels(); return p.paint(FULL, INK.water, { tone: 0.5, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 0.9 }); };
const smoke = (p, x, y, size, tone = 0) => { for (let i = 0; i < 7; i += 1) p.paint(ellipse(x + (i * 1.5 + Math.sin(i * 1.9) * 2) * size, y - i * 4 * size, (2.4 + i * 0.8) * size, (1.9 + i * 0.6) * size), INK.iron, { tone: tone - i * 0.06, edge: false, detail: (a, b) => (cloud(a, b, 4, 2) - 0.5) * 2 }); };
const earth = (p, top, ink = INK.sand, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 11, 3) - 0.5) * 1.8 });
const slabs = (p, top, ink = INK.sand, tone = 0.1) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => ((x + Math.floor((y - top) / 6) * 7) % 17 < 0.7 || (y - top) % 6 < 0.7 ? -0.9 : 0.1) });
const blocks = (x, y) => (y % 6 < 0.6 || (x + (Math.floor(y / 6) % 2) * 5) % 11 < 0.6 ? -0.8 : 0.1);

// ---- 돌에 새긴 것

// 작은 그림 글자를 줄 맞춰 새긴다. 새, 갈대, 물결, 해, 빵, 눈, 팔
function glyphs(p, x, y, cols, rows, cell = 4, ink = INK.leather, seed = 1, tone = 0.2) {
  const u = cell / 4;
  for (let c = 0; c < cols; c += 1) for (let r = 0; r < rows; r += 1) {
    const [gx, gy] = [x + c * cell, y + r * cell];
    const at = (dx, dy) => [gx + dx * u, gy + dy * u];
    const put = (one) => p.paint(one, ink, { tone, edge: false });
    const kind = Math.floor(noise(c, r, seed) * 7);
    if (kind === 0) { put(ellipse(...at(0, 0), 1.2 * u, 0.7 * u, 24)); put(ellipse(...at(0.9, -1), 0.55 * u, 0.55 * u)); put(limb(...at(0, 0.6), 0.2 * u, ...at(0, 1.5), 0.2 * u)); }
    else if (kind === 1) { put(limb(...at(-0.6, -1.3), 0.35 * u, ...at(-0.6, 1.3), 0.25 * u)); put(limb(...at(0.7, -1.3), 0.35 * u, ...at(0.7, 1.3), 0.25 * u)); }
    else if (kind === 2) for (let k = -1; k < 2; k += 1) { put(limb(...at(k - 0.5, 0.35), 0.24 * u, ...at(k, -0.35), 0.24 * u)); put(limb(...at(k, -0.35), 0.24 * u, ...at(k + 0.5, 0.35), 0.24 * u)); }
    else if (kind === 3) put(ellipse(...at(0, 0), 1 * u, 1 * u));
    else if (kind === 4) put(curve([at(-1.3, 0.7), at(-0.8, -0.6), at(0.8, -0.6), at(1.3, 0.7)]));
    else if (kind === 5) { put(ellipse(...at(0, 0), 1.4 * u, 0.6 * u)); p.paint(ellipse(...at(0, 0), 0.4 * u, 0.5 * u), INK.cream, { tone: 0.6, edge: false }); }
    else { put(limb(...at(-1.3, 0.3), 0.32 * u, ...at(1.2, 0.3), 0.32 * u)); put(limb(...at(1.2, 0.3), 0.3 * u, ...at(1.2, -0.8), 0.3 * u)); }
  }
}
// 왕의 이름을 두른 둥근 테
const cartouche = (p, x, y, size, ink = INK.kemet, rim = INK.bronze) => { p.paint(limb(x, y - 5 * size, 3 * size, x, y + 5 * size, 3 * size), rim, { tone: 0.8 }).paint(limb(x, y - 5 * size, 2.2 * size, x, y + 5 * size, 2.2 * size), INK.cream, { tone: 0.4, edge: false }).paint(limb(x - 3 * size, y + 8.6 * size, 0.5 * size, x + 3 * size, y + 8.6 * size, 0.5 * size), rim, { tone: 0.8 }); p.paint(ellipse(x, y - 4.6 * size, 1.3 * size, 1.3 * size), INK.rome, { tone: 0.8 }); glyphs(p, x, y - 1 * size, 1, 3, 3.2 * size, ink, 4, 0.4); };
// 위로 좁아지는 탑문 한 짝
const pylonHalf = (p, x, y, w, h, ink, tone, seed) => {
  p.paint(shape([[x, y], [x + w * 0.09, y - h], [x + w * 0.91, y - h], [x + w, y]], { round: 0.05 }), ink, { tone, detail: blocks });
  p.paint(shape([[x + w * 0.04, y - h - 3], [x + w * 0.96, y - h - 3], [x + w * 0.9, y - h + 1], [x + w * 0.1, y - h + 1]], { round: 0.2 }), ink, { tone: tone + 0.5, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.9 : 0.2) });
  glyphs(p, x + w * 0.2, y - h * 0.86, Math.floor((w * 0.66) / 4), Math.max(1, Math.floor((h * 0.24) / 4)), 4, INK.leather, seed, 0.6);
};
function pylon(p, x, y, size, { ink = INK.sand, tone = 0, flags = INK.rome } = {}) {
  const [w, h] = [28 * size, 34 * size];
  for (const [dx, seed] of [[-w - 5 * size, 3], [5 * size, 8]]) pylonHalf(p, x + dx, y, w, h, ink, dx < 0 ? tone + 0.2 : tone - 0.1, seed);
  p.paint(flat(x - 6.5 * size, y - 24 * size, 13 * size, 24 * size), ink, { tone: tone + 0.1, detail: blocks }).paint(flat(x - 3.6 * size, y - 19 * size, 7.2 * size, 19 * size), INK.black, { tone: 0.6 });
  p.paint(ellipse(x, y - 21.6 * size, 1.5 * size, 1.5 * size), INK.rome, { tone: 0.9 }).paint(limb(x - 5 * size, y - 21.6 * size, 0.7 * size, x + 5 * size, y - 21.6 * size, 0.7 * size), INK.bronze, { tone: 0.8 });
  for (const dx of [-27, -14, 14, 27]) { p.paint(limb(x + dx * size, y, 0.8 * size, x + dx * size, y - 48 * size, 0.6 * size), INK.leather, { tone: 0.6 }); p.paint(curve([[x + dx * size, y - 48 * size], [x + (dx + 5) * size, y - 47 * size], [x + (dx + 9) * size, y - 45 * size], [x + (dx + 5) * size, y - 43.6 * size], [x + dx * size, y - 44 * size]]), flags, { tone: 0.7 }); }
}
// 꼭대기에 호박금을 입힌 돌바늘
function obelisk(p, x, y, height, w, { ink = INK.adobe, gold = true, tone = 0, marks = true } = {}) {
  p.paint(shape([[x - w, y], [x - w * 0.72, y - height], [x + w * 0.72, y - height], [x + w, y]], { round: 0.03 }), ink, { tone, detail: (px) => (px > x + w * 0.3 ? -0.7 : 0.2) });
  p.paint(shape([[x - w * 0.74, y - height], [x, y - height - w * 2], [x + w * 0.74, y - height]], { round: 0.05 }), gold ? INK.bronze : ink, { tone: gold ? 1.2 : tone + 0.3 });
  p.paint(flat(x - w * 1.6, y - w * 0.8, w * 3.2, w * 1.4), ink, { tone: tone + 0.3 });
  if (marks) glyphs(p, x - w * 0.05, y - height + w, 1, Math.floor((height - w * 3) / (w * 1.35)), w * 1.35, INK.leather, Math.round(x), 0.3);
}
// 파피루스 꽃 모양의 굵은 기둥
function papyrus(p, x, top, bottom, w, { tone = 0, ink = INK.sand, paint = true } = {}) {
  p.paint(limb(x, top + w * 2, w, x, bottom, w * 1.08), ink, { tone, detail: (px) => (px > x + w * 0.35 ? -0.7 : 0.15) });
  p.paint(curve([[x - w * 1.9, top], [x + w * 1.9, top], [x + w * 1.1, top + w * 1.6], [x + w * 0.9, top + w * 3], [x - w * 0.9, top + w * 3], [x - w * 1.1, top + w * 1.6]]), paint ? INK.leaf : ink, { tone: tone + 0.5, detail: (px, py) => (Math.abs(px - x) % 3 < 0.7 ? -1 : 0.2) });
  if (paint) for (const [k, one] of [[3.3, INK.rome], [3.9, INK.kemet], [4.5, INK.yellow]]) p.paint(limb(x - w * 0.9, top + w * k, w * 0.26, x + w * 0.9, top + w * k, w * 0.26), one, { tone: tone + 0.6 });
  p.paint(flat(x - w * 1.5, bottom - w * 0.4, w * 3, w * 0.9), ink, { tone: tone + 0.3 });
  glyphs(p, x - w * 0.55, top + w * 6, 2, Math.max(1, Math.floor((bottom - top - w * 8) / (w * 1.1))), w * 1.1, INK.leather, Math.round(x * 3), tone + 0.3);
}
// 신전 안. 기둥이 늘어선 어둑한 방
function hall({ night = false, pillars = [8, 28, 68, 88], back = true } = {}) {
  const p = new Pixels();
  p.paint(FULL, night ? INK.leather : INK.adobe, { tone: night ? -1.4 : -0.6, detail: (x, y) => 1.5 - Math.hypot(x - 48, y - 40) / 26 + blocks(x, y) * 0.4 });
  if (back) glyphs(p, 38, 10, 6, 7, 4.4, INK.leather, 12, night ? 0 : 0.5);
  slabs(p, 66, INK.sand, night ? -0.9 : -0.2);
  p.paint(flat(0, 0, SIZE, 6), INK.sand, { tone: 0.1 }); for (let x = 2; x < 96; x += 6) p.paint(limb(x, 3, 1.4, x + 3, 3, 1.4), [INK.kemet, INK.rome, INK.leaf][(x / 6 | 0) % 3], { tone: 0.8 });
  for (const x of pillars) papyrus(p, x, 6, 70, 5.2, { tone: night ? -0.8 : x > 48 ? -0.2 : 0.2 });
  return p;
}
// 궁전의 방. 색칠한 벽과 가는 나무 기둥, 창밖의 정원
function palace({ window: open = true, night = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.cream, { tone: night ? -1.6 : -0.2, detail: (x, y) => 1.1 - Math.hypot(x - 48, y - 42) / 34 });
  for (let x = 0; x < 96; x += 8) { p.paint(flat(x, 2, 7, 5), [INK.kemet, INK.rome, INK.leaf, INK.yellow][(x / 8) % 4], { tone: 0.4 }); p.paint(curve([[x + 1, 14], [x + 4, 9], [x + 7, 14], [x + 4, 16]]), INK.pompey, { tone: 1 }).paint(limb(x + 4, 16, 0.5, x + 4, 20, 0.5), INK.leaf, { tone: 0.6 }); }
  if (open) { p.paint(flat(34, 20, 28, 32), night ? INK.night : INK.far, { tone: night ? 0.6 : 1.4 }); if (night) for (let i = 0; i < 9; i += 1) p.dot(INK.cream, 3, 36 + noise(i, 1, 3) * 24, 22 + noise(i, 2, 3) * 16, 0.8, 0.8); p.paint(flat(34, 44, 28, 8), INK.leaf, { tone: night ? -0.8 : 0.3, detail: (x, y) => (cloud(x, y, 4, 2) - 0.5) * 2 }); palm(p, 42, 50, 0.7, night ? -0.8 : 0); palm(p, 55, 51, 0.55, night ? -0.8 : 0.2); }
  p.paint(flat(0, 62, SIZE, 34), INK.adobe, { tone: night ? -0.6 : 0.2, detail: (x, y) => ((x + y * 0.4) % 12 < 0.8 || y % 8 < 0.8 ? -0.9 : 0.1) });
  p.paint(flat(0, 58, SIZE, 5), INK.kemet, { tone: 0.1, detail: (x) => (Math.floor(x) % 6 < 2 ? 1 : 0) });
  for (const x of [28, 68]) { p.paint(limb(x, 8, 1.6, x, 68, 1.8), INK.rome, { tone: 0.3 }).paint(curve([[x - 4, 7], [x + 4, 7], [x + 2, 14], [x - 2, 14]]), INK.leaf, { tone: 0.7 }).paint(flat(x - 4, 67, 8, 3), INK.sand, { tone: 0.4 }); }
  return p;
}

// ---- 사람

const lift = (x, y, size) => (dx, dy) => [x + dx * size, y + dy * size];
const kiltWear = (p, x, y, size, { cloth = INK.snow, neck = true, sash = null, cross = null } = {}) => () => {
  const at = lift(x, y, size);
  p.paint(curve([at(-3.4, -11), at(3.4, -11), at(4.6, -4.8), at(0, -4.2), at(-4.6, -4.8)]), cloth, { tone: 0.6, detail: (px) => (Math.abs(((px - x) / size + 40) % 1.4) < 0.35 ? -1 : 0.1) });
  p.paint(limb(...at(-3.3, -10.8), 0.6 * size, ...at(3.3, -10.8), 0.6 * size), sash ?? INK.bronze, { tone: 0.8 });
  if (sash) p.paint(shape([at(-0.8, -10.6), at(0.8, -10.6), at(1.4, -4.6), at(-1.4, -4.6)], { round: 0.2 }), sash, { tone: 0.6 });
  if (cross) p.paint(limb(...at(-3, -16), 0.7 * size, ...at(2.8, -11.4), 0.7 * size), cross, { tone: 0.6 });
  if (neck) p.paint(curve([at(-3.4, -16.4), at(0, -15.4), at(3.4, -16.4), at(2.6, -14), at(0, -12.9), at(-2.6, -14)]), INK.bronze, { tone: 0.8 }).paint(curve([at(-2.6, -15.6), at(0, -14.7), at(2.6, -15.6), at(2, -14.4), at(0, -13.7), at(-2, -14.4)]), INK.kemet, { tone: 0.8, edge: false });
};
// 이집트 사람. kilt면 웃통을 벗고 짧은 치마를, 아니면 발목까지 오는 흰 옷을 입는다. wig는 가발의 길이
function kemet(p, x, y, size, { kilt = true, cloth = INK.snow, skin = INK.tan, wig = 1, hair = INK.black, band = null, neck = true, sash = null, cross = null, beard = null, sit = false, ...more } = {}) {
  const low = sit ? 6.4 : 0;
  const at = (dx, dy) => [x + dx * size, y + (dy + low) * size];
  const collar = () => { if (neck) p.paint(curve([at(-3.4, -16.4), at(0, -15.4), at(3.4, -16.4), at(2.6, -14), at(0, -12.9), at(-2.6, -14)]), INK.bronze, { tone: 0.8 }).paint(curve([at(-2.6, -15.6), at(0, -14.7), at(2.6, -15.6), at(2, -14.4), at(0, -13.7), at(-2, -14.4)]), INK.kemet, { tone: 0.8, edge: false }); };
  person(p, x, y, size, kilt ? skin : cloth, { skin, hat: wig || more.back ? hair : skin, robe: !kilt, legs: skin, boots: skin, sit, wear: more.back ? (kilt ? kiltWear(p, x, y, size, { cloth, neck: false, sash }) : undefined) : kilt && !sit ? kiltWear(p, x, y, size, { cloth, neck, sash, cross }) : collar, ...more });
  // 민머리
  if (!wig && !more.back) p.paint(curve([at(-3.6, -20.8), at(-3.9, -22.8), at(-2.6, -25.2), at(0, -26), at(2.6, -25.2), at(3.9, -22.8), at(3.6, -20.8), at(2.8, -22), at(0, -22.6), at(-2.8, -22)]), skin, { tone: 0.6 });
  if (wig) {
    const rows = (px, py) => (Math.abs(((py - y) / size + 60) % 1.5) < 0.35 ? -0.9 : 0.2);
    if (more.back) p.paint(curve([at(-4, -22), at(4, -22), at(4.6, -17 + wig), at(0, -16 + wig), at(-4.6, -17 + wig)]), hair, { tone: 0.5, detail: rows });
    else {
      for (const side of [-1, 1]) p.paint(curve([at(side * 2.6, -23), at(side * 4.5, -22), at(side * 5, -19), at(side * 4.8, -17.4 + wig), at(side * 3, -17.2 + wig), at(side * 3.2, -20)]), hair, { tone: 0.4, detail: rows });
      p.paint(curve([at(-4.2, -20.8), at(-4.4, -23.4), at(-2.6, -25.8), at(0, -26.4), at(2.6, -25.8), at(4.4, -23.4), at(4.2, -20.8), at(2.6, -22.4), at(-2.6, -22.4)]), hair, { tone: 0.7, detail: rows });
    }
    if (band) p.paint(limb(...at(-4, -23), 0.6 * size, ...at(4, -23), 0.6 * size), band, { tone: 0.9 });
  }
  if (beard && !more.back) p.paint(curve([at(-0.9, -17), at(0.9, -17), at(0.6, -14.6), at(-0.6, -14.6)]), beard, { tone: 0.5 });
}
// 왕. crown은 blue 푸른 관, nemes 줄무늬 두건, side 아이의 땋은 머리, white 상이집트의 흰 관
function king(p, x, y, size, { crown = 'blue', long = false, skin = INK.tan, beard = false, gold = false, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + (dy + (more.sit ? 6.4 : 0)) * size];
  kemet(p, x, y, size, { kilt: !long, skin, wig: 0, sash: INK.kemet, cross: gold ? INK.bronze : null, ...more });
  if (more.back) { p.paint(ellipse(...at(0, -21.4), 4 * size, 4.6 * size), crown === 'blue' ? INK.kemet : INK.bronze, { tone: 0.6 }); return; }
  if (crown === 'nemes') {
    const lines = (px, py) => (Math.abs(((py - y) / size + Math.abs(px - x) / size * 0.4 + 60) % 1.6) < 0.7 ? -2 : 0.5);
    for (const side of [-1, 1]) p.paint(shape([at(side * 2.8, -23), at(side * 6.2, -18.4), at(side * 4.2, -17.2), at(side * 3.6, -13.4), at(side * 1.8, -13.4), at(side * 3.1, -19)], { round: 0.3 }), INK.bronze, { tone: 0.7, detail: lines });
    p.paint(curve([at(-4, -21), at(-4.2, -23.6), at(-2.4, -26), at(0, -26.6), at(2.4, -26), at(4.2, -23.6), at(4, -21), at(0, -22.8)]), INK.bronze, { tone: 0.9, detail: lines });
  } else if (crown === 'side') p.paint(curve([at(2.4, -24), at(4.6, -23), at(5, -19), at(5.6, -15.4), at(4, -15.6), at(3.6, -20)]), INK.black, { tone: 0.6 });
  else if (crown === 'white') p.paint(curve([at(-4, -21), at(-3.8, -25), at(-2, -30), at(-1.6, -34), at(1.6, -34), at(2, -30), at(3.8, -25), at(4, -21), at(0, -22.8)]), INK.snow, { tone: 0.9 });
  else p.paint(curve([at(-4, -20.6), at(-5, -24.6), at(-3.6, -28.4), at(0, -29.8), at(3.6, -28.4), at(5, -24.6), at(4, -20.6), at(0, -22.8)]), INK.kemet, { tone: 0.6, detail: (px, py) => (Math.hypot((((px - x) / size + 60) % 1.8) - 0.9, (((py - y) / size + 60) % 1.8) - 0.9) < 0.45 ? 1.6 : 0) });
  if (crown !== 'side') p.paint(limb(...at(-4, -22), 0.5 * size, ...at(4, -22), 0.5 * size), INK.bronze, { tone: 1.1 }).paint(ellipse(...at(0.2, -23.6), 0.8 * size, 1.3 * size), INK.bronze, { tone: 1.4 });
  if (beard) p.paint(shape([at(-0.8, -17), at(0.8, -17), at(0.6, -13.4), at(-0.6, -13.4)], { round: 0.4 }), INK.kemet, { tone: 0.2 });
}
// 흰 옷에 긴 머리를 늘인 부인
const lady = (p, x, y, size, more = {}) => kemet(p, x, y, size, { kilt: false, skin: INK.skin, wig: 4.4, band: INK.bronze, ...more });
// 가발 대신 머리를 민 사제. 표범 가죽을 두르기도 한다
const priest = (p, x, y, size, { fur = false, ...more } = {}) => {
  kemet(p, x, y, size, { kilt: false, wig: 0, neck: !fur, ...more });
  if (fur) { const at = lift(x, y, size); p.paint(curve([at(-3.6, -16), at(-1, -16.6), at(3.6, -9), at(3, -5), at(0, -7), at(-3, -11)]), INK.yellow, { tone: 0.5, detail: (px, py) => (Math.hypot((((px - x) / size + 40) % 1.7) - 0.85, (((py - y) / size + 60) % 1.7) - 0.85) < 0.45 ? -2.4 : 0.3) }); }
};
// 띠를 두른 긴 머리와 수염, 술 달린 옷의 시리아 사람
function syrian(p, x, y, size, ink = INK.canaan, { hair = INK.black, band = INK.snow, long = 0.7, trim = INK.rome, back = false, ...more } = {}) {
  const at = lift(x, y + (more.sit ? 6.4 * size : 0), size);
  person(p, x, y, size, ink, { skin: INK.tan, hat: hair, robe: true, back, wear: back || more.sit ? undefined : () => { for (const [a, b] of [[-15, -10.6], [-9, -5], [-5, -1.4]]) p.paint(limb(...at(-3.2, a), 0.5 * size, ...at(3.4, b), 0.5 * size), trim, { tone: 0.8, edge: false }); }, ...more });
  if (!back) { for (const side of [-1, 1]) p.paint(curve([at(side * 2.8, -22.6), at(side * 4.4, -21), at(side * 4.6, -17), at(side * 3.4, -15.6), at(side * 3.2, -19)]), hair, { tone: 0.3 }); if (long) bristle(p, x, y, size, hair, long); }
  p.paint(limb(...at(-3.9, -23), 0.55 * size, ...at(3.9, -23), 0.55 * size), band, { tone: 0.9 });
}
// 창과 위가 둥근 가죽 방패를 든 이집트 군사
function soldier(p, x, y, size, { back = false, shield = true, ...more } = {}) {
  const at = lift(x, y, size);
  kemet(p, x, y, size, { neck: false, sash: INK.kemet, spear: true, wig: 0.6, back, ...more });
  if (shield) p.paint(curve([at(-8.4, -2.6), at(-8.4, -9), at(-6.4, -12), at(-4, -12), at(-2.2, -9), at(-2.2, -2.6)]), INK.snow, { tone: 0.3, detail: (px, py) => (Math.sin((px - x) / size * 1.5) * Math.cos((py - y) / size * 1.1) > 0.3 ? -2.8 : 0.2) }).paint(ellipse(...at(-5.3, -7.4), 0.9 * size, 0.9 * size), INK.bronze, { tone: 0.9 });
}
const squad = (p, xs, y, size, more) => xs.forEach((x, i) => soldier(p, x, y + (i % 2) * size * 1.6, size, more));
// 두 마리 말이 끄는 전차. 오른쪽으로 간다. riders(at)는 탄 사람을 그린다
export function chariot(p, x, y, size, { coat = INK.horse, body = INK.bronze, trim = INK.kemet, run = true, plume = INK.kemet, riders = null } = {}) {
  const at = lift(x, y, size);
  for (const [dx, dy, tone] of [[13, -1.6, -0.6], [11, 0, 0.2]]) {
    horseBody(p, ...at(dx, dy), size, coat, { run, tone, saddle: tone > 0 ? trim : null }); horseHead(p, ...at(dx, dy), size, coat, { tone });
    p.paint(curve([at(dx + 11, dy - 20.6), at(dx + 9.6, dy - 25), at(dx + 11.4, dy - 28), at(dx + 13.4, dy - 25), at(dx + 12.8, dy - 20.8)]), plume, { tone: 0.8 });
  }
  p.paint(limb(...at(-9, -6), 0.6 * size, ...at(10, -10), 0.5 * size), INK.leather, { tone: 0.4 });
  riders?.(at);
  p.paint(curve([at(-17, -5.4), at(-16.4, -11), at(-8, -14.6), at(-4.4, -13), at(-4.6, -5.4)]), body, { tone: 0.5 }).paint(limb(...at(-16, -9.4), 0.5 * size, ...at(-4.6, -11), 0.5 * size), trim, { tone: 0.8 });
  const [wx, wy] = at(-11, -4.4);
  p.paint(ellipse(wx, wy, 5 * size, 5 * size), INK.leather, { tone: 0.6, clip: (px, py) => Math.hypot(px - wx, py - wy) > 3.9 * size });
  for (let i = 0; i < 6; i += 1) p.paint(limb(wx, wy, 0.4 * size, wx + Math.cos((i / 6) * TAU) * 4.4 * size, wy + Math.sin((i / 6) * TAU) * 4.4 * size, 0.4 * size), INK.leather, { tone: 0.7 });
  p.paint(ellipse(wx, wy, 1 * size, 1 * size), INK.bronze, { tone: 0.9 });
}

// ---- 물건

const jarT = (p, x, y, size, ink = INK.adobe) => p.paint(curve([[x - 1.6 * size, y - 9 * size], [x + 1.6 * size, y - 9 * size], [x + 1.4 * size, y - 7.4 * size], [x + 3.2 * size, y - 5 * size], [x + 1.4 * size, y], [x - 1.4 * size, y], [x - 3.2 * size, y - 5 * size], [x - 1.4 * size, y - 7.4 * size]]), ink, { tone: 0.5, detail: (px, py) => (Math.abs((py - y) / size + 5.4) < 0.5 ? -1.4 : 0.1) });
const chest = (p, x, y, w, h, ink = INK.leather) => p.paint(flat(x - w / 2, y - h, w, h), ink, { tone: 0.5 }).paint(flat(x - w / 2 - 0.6, y - h - 1.6, w + 1.2, 2), INK.bronze, { tone: 0.8 }).paint(flat(x - w / 2 + 1, y - h * 0.6, w - 2, h * 0.3), INK.kemet, { tone: 0.7, detail: (px) => (Math.floor(px) % 3 === 0 ? 1.4 : 0) });
const stool = (p, x, y, size) => { p.paint(flat(x - 5 * size, y - 7 * size, 10 * size, 2 * size), INK.bronze, { tone: 0.8 }); for (const s of [-1, 1]) p.paint(limb(x - s * 4 * size, y - 5.4 * size, 0.7 * size, x + s * 4 * size, y, 0.7 * size), INK.leather, { tone: 0.5 }); };
// 사자 발이 달린 금빛 의자
const throne = (p, x, y, size, seat = INK.kemet) => { p.paint(flat(x - 6 * size, y - 22 * size, 12 * size, 16 * size), INK.bronze, { tone: 0.7, detail: (px, py) => (Math.floor((py - y) / size + 60) % 3 === 0 ? -0.8 : 0.1) }).paint(flat(x - 4.6 * size, y - 20 * size, 9.2 * size, 12 * size), seat, { tone: 0.4 }).paint(flat(x - 7 * size, y - 9 * size, 14 * size, 3 * size), INK.bronze, { tone: 1 }); for (const s of [-1, 1]) p.paint(limb(x + s * 6 * size, y - 6 * size, 1 * size, x + s * 6 * size, y, 1.2 * size), INK.bronze, { tone: 0.6 }).paint(ellipse(x + s * 6.2 * size, y - 10.6 * size, 1.6 * size, 1.8 * size), INK.bronze, { tone: 1.1 }); };
// 양 끝이 파피루스처럼 들린 나일강의 배. over(at)는 배 위의 것, front가 오른쪽이다
function barque(p, x, y, size, { hull = INK.leather, trim = INK.kemet, sail = null, oars = true, eye = true, over = null } = {}) {
  const at = lift(x, y, size);
  if (sail) { p.paint(limb(...at(0, -2), 0.9 * size, ...at(0, -38), 0.7 * size), INK.leather, { tone: 0.5 }); p.paint(curve([at(-17, -34), at(17, -34), at(19, -22), at(17, -12), at(-17, -12), at(-15, -22)]), sail, { tone: 0.5, detail: (px, py) => (Math.abs(((px - x) / size + 60) % 6) < 0.5 || Math.abs(((py - y) / size + 60) % 5) < 0.4 ? -0.7 : 0.2) }); for (const dy of [-34, -12]) p.paint(limb(...at(-18, dy), 0.6 * size, ...at(18, dy), 0.6 * size), INK.leather, { tone: 0.6 }); }
  over?.(at);
  p.paint(curve([at(-28, -13), at(-24, -7), at(-16, -3.6), at(0, -2.6), at(16, -3.6), at(24, -7), at(28, -14), at(26.4, -5), at(20, 1.6), at(8, 4), at(-8, 4), at(-20, 1.6), at(-26.4, -5)]), hull, { tone: 0.4, detail: (px, py) => (Math.abs(((py - y) / size + 60) % 2.2) < 0.35 ? -0.8 : 0.1) });
  p.paint(limb(...at(-17, -2.6), 0.6 * size, ...at(17, -2.6), 0.6 * size), trim, { tone: 0.8 });
  for (const s of [-1, 1]) p.paint(ellipse(...at(s * 28, -14.6), 1.8 * size, 2.4 * size), trim, { tone: 0.8 });
  if (eye) p.paint(ellipse(...at(19, -1.6), 2 * size, 1.1 * size), INK.cream, { tone: 0.9 }).paint(ellipse(...at(19.2, -1.6), 0.8 * size, 0.9 * size), INK.black, { tone: 0 });
  if (oars) for (let i = -3; i <= 3; i += 1) p.paint(limb(...at(i * 4.6, -1), 0.4 * size, ...at(i * 4.6 - 4, 8), 0.5 * size), INK.leather, { tone: 0.8 }).paint(ellipse(...at(i * 4.6 - 4.4, 8.6), 0.9 * size, 1.8 * size, 24), INK.sand, { tone: 0.6 });
}
const cedar = (p, x, y, size, tone = 0) => { p.paint(limb(x, y, 1.6 * size, x, y - 22 * size, 0.9 * size), INK.leather, { tone }); for (const [dy, w] of [[-6, 11], [-12, 9.4], [-17, 7], [-22, 4]]) p.paint(ellipse(x, y + dy * size, w * size, 2.6 * size), INK.leaf, { tone: tone + 0.2 - dy * 0.01, detail: (px, py) => (cloud(px, py, 3, 5) - 0.5) * 2 }); };
const awning = (p, x, y, w, h, cloth = INK.snow, stripe = INK.kemet) => { for (const s of [-1, 1]) p.paint(limb(x + s * w, y, 0.9, x + s * w, y - h, 0.8), INK.bronze, { tone: 0.7 }); p.paint(shape([[x - w - 3, y - h + 2], [x - w, y - h - 7], [x + w, y - h - 7], [x + w + 3, y - h + 2]], { round: 0.2 }), cloth, { tone: 0.4, detail: (px) => (Math.floor((px - x + 120) / 4) % 2 ? 0 : -1.2) }); for (let k = -w - 2; k < w + 2; k += 4) p.paint(ellipse(x + k + 2, y - h + 2.6, 2, 2), stripe, { tone: 0.7 }); };
const river = (p, top, tone = 0.2) => waves(p, INK.kemet, top, tone);
const reeds = (p, xs, y, size) => { for (const x of xs) { for (const k of [-1.6, 0, 1.8]) p.paint(limb(x + k * size, y, 0.4 * size, x + k * 1.8 * size, y - (12 + k) * size, 0.35 * size), INK.leaf, { tone: 0.4 }).paint(curve([[x + (k * 1.8 - 2) * size, y - (14.4 + k) * size], [x + k * 1.8 * size, y - (11.4 + k) * size], [x + (k * 1.8 + 2) * size, y - (14.4 + k) * size], [x + k * 1.8 * size, y - (15.4 + k) * size]]), INK.leaf, { tone: 0.9 }); } };
const fly = (p, x, y, s) => { for (const k of [-1, 1]) p.paint(ellipse(x + k * 1.6 * s, y + 1.4 * s, 1.1 * s, 2.6 * s, k * -24), INK.bronze, { tone: 1.2 }); p.paint(ellipse(x, y - 1 * s, 1.1 * s, 1.4 * s), INK.bronze, { tone: 1.6 }); };

export const THUTMOSE = {
  // 신상을 멘 행렬이 소년 앞에서 멈춘다
  karnakProcession() {
    const p = hall({ pillars: [6, 90] });
    papyrus(p, 24, 6, 66, 4.4, { tone: -0.3 }); papyrus(p, 72, 6, 66, 4.4, { tone: -0.5 });
    // 신상을 모신 배 모양 가마
    for (const x of [28, 40, 52]) priest(p, x, 78, 1, { pose: 'down', left: [-3, -16], right: [3, -16], look: 0.8 });
    p.paint(limb(18, 60, 1, 66, 60, 1), INK.leather, { tone: 0.6 });
    barque(p, 41, 56, 0.66, { hull: INK.bronze, trim: INK.kemet, oars: false, eye: false, over: (at) => { p.paint(shape([at(-9, -4), at(-9, -22), at(9, -22), at(9, -4)], { round: 0.1 }), INK.bronze, { tone: 0.9 }).paint(shape([at(-6, -4), at(-6, -19), at(6, -19), at(6, -4)], { round: 0.1 }), INK.black, { tone: 1 }); p.paint(limb(...at(0, -14), 1.5, ...at(0, -5), 1.8), INK.bronze, { tone: 1.3 }).paint(ellipse(...at(0, -15), 1.5, 1.7), INK.bronze, { tone: 1.6 }); for (const s of [-1.6, 1.6]) p.paint(ellipse(...at(s, -21), 0.9, 3), INK.bronze, { tone: 1.4 }); p.paint(limb(...at(-10, -23), 0.9, ...at(10, -23), 0.9), INK.rome, { tone: 0.8 }); } });
    for (const x of [22, 58]) priest(p, x, 90, 1.12, { fur: x < 40, left: [-3, -17], right: [3, -17], look: 0.8 });
    king(p, 78, 90, 0.96, { crown: 'side', look: -0.8, left: [-3, -12], right: [1, -12] });
    lady(p, 90, 93, 1.12, { look: -0.8 });
    p.paint(limb(68, 94, 0.8, 70, 82, 0.8), INK.bronze, { tone: 0.8 }).paint(ellipse(70, 81, 2.4, 1.4), INK.bronze, { tone: 1 }); for (let i = 0; i < 9; i += 1) p.paint(ellipse(70 + Math.sin(i * 1.1) * 1.6, 78 - i * 2.6, 0.7 + i * 0.12, 1.3), INK.cream, { tone: 0.5, edge: false });
    return p;
  },
  // 큰 왕좌의 여왕과 작은 왕좌의 소년 왕
  twoThrones() {
    const p = palace();
    p.paint(flat(14, 74, 68, 6), INK.sand, { tone: 0.6 }).paint(flat(8, 80, 80, 5), INK.sand, { tone: 0.3 });
    throne(p, 34, 75, 1.5); lady(p, 34, 75, 1.26, { sit: true, wig: 0, right: [4, -12], left: [-4, -12] });
    king(p, 34, 75, 1.26, { crown: 'nemes', long: true, skin: INK.skin, beard: true, sit: true });
    throne(p, 66, 75, 1, INK.rome); king(p, 66, 75, 0.86, { crown: 'side', long: true, sit: true, look: -0.8 });
    for (const x of [10, 88]) { kemet(p, x, 91, 1.1, { sash: INK.rome, look: x < 48 ? 0.8 : -0.8 }); const s = x < 48 ? 5 : -5; p.paint(limb(x + s, 78, 0.8, x + s * 1.6, 46, 0.8), INK.leather, { tone: 0.6 }).paint(curve([[x + s * 1.6 - 6, 46], [x + s * 1.6 - 7, 36], [x + s * 1.6, 31], [x + s * 1.6 + 7, 36], [x + s * 1.6 + 6, 46]]), INK.snow, { tone: 0.7, detail: (px) => (Math.floor(px) % 3 === 0 ? -1 : 0.1) }); }
    kemet(p, 50, 94, 1.08, { kilt: false, hair: INK.silver, look: -0.8, left: [-2, -11], right: [2, -11] }); p.paint(flat(46, 80, 9, 4), INK.sand, { tone: 1 });
    return p;
  },
  // 뜰에서 글과 활을 배우는 소년 왕
  palaceSchool() {
    const p = clear(); ridge(p, INK.adobe, 40, 14, 4, 0.6);
    p.paint(flat(0, 38, SIZE, 26), INK.cream, { tone: 0.1, detail: blocks }); for (let x = 0; x < 96; x += 8) p.paint(flat(x, 38, 7, 3), [INK.kemet, INK.rome, INK.leaf][(x / 8) % 3], { tone: 0.6 });
    slabs(p, 62); palm(p, 84, 64, 1.1); palm(p, 12, 62, 0.9);
    // 과녁
    p.paint(limb(66, 70, 1, 66, 48, 1), INK.leather, { tone: 0.4 }).paint(ellipse(66, 48, 7, 8), INK.sand, { tone: 0.6 }).paint(ellipse(66, 48, 4.4, 5), INK.rome, { tone: 0.6 }).paint(ellipse(66, 48, 1.8, 2), INK.bronze, { tone: 1 }); p.paint(limb(57, 46, 0.5, 65, 48, 0.5), INK.leather, { tone: 0.9 });
    // 걸상에 앉아 두루마리를 펴고 쓰는 왕과 스승
    kemet(p, 62, 90, 1.34, { kilt: false, sash: null, wig: 1.6, look: -0.8, left: [-8, -12], right: [3, -10] });
    king(p, 34, 89, 1.24, { crown: 'side', sit: true, look: 0.6, right: [3.4, -9], left: [-3.4, -9.4] });
    p.paint(curve([[24, 84], [44, 83], [46, 88], [24, 89]]), INK.sand, { tone: 1.1 }); glyphs(p, 28, 85.8, 5, 1, 3.2, INK.black, 7, 0.5); p.paint(limb(38, 85, 0.5, 42, 78, 0.5), INK.leather, { tone: 0.9 });
    p.paint(flat(10, 86, 9, 4), INK.leather, { tone: 0.6 }).paint(ellipse(13, 87, 1.4, 1), INK.black, { tone: 0 }).paint(ellipse(16.4, 87, 1.4, 1), INK.rome, { tone: 0.6 });
    p.paint(curve([[12, 78], [9, 68], [12, 58], [14, 58], [12, 68], [15, 78]]), INK.leather, { tone: 0.6 }); p.line(INK.cream, 2, 13, 58, 14, 78, 0.4);
    return p;
  },
  // 푼트에서 돌아온 배와 산 채로 옮긴 몰약나무
  puntShips() {
    const p = clear(); ridge(p, INK.adobe, 40, 16, 9, 0.4); river(p, 40, 0.3);
    barque(p, 74, 50, 0.62, { sail: INK.snow }); barque(p, 34, 60, 0.98, { sail: INK.snow, trim: INK.bronze, over: (at) => { for (const dx of [-14, 14]) { p.paint(limb(...at(dx, -3), 0.8, ...at(dx, -12), 0.7), INK.leather, { tone: 0.5 }).paint(ellipse(...at(dx, -14), 4.4, 4), INK.leaf, { tone: 0.5, detail: (x, y) => (cloud(x, y, 3, 4) - 0.5) * 2 }); } } });
    p.paint(curve([[0, 74], [30, 70], [96, 76], [96, 98], [0, 98]]), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y * 2, 8, 6) - 0.5) * 1.6 });
    // 장대에 꿰어 나무를 멘 두 사람
    for (const x of [22, 46]) kemet(p, x, 90, 1.12, { neck: false, sash: INK.rome, left: [-2, -17], right: [2, -17], look: 0.8 });
    p.paint(limb(14, 71, 1, 56, 71, 1), INK.leather, { tone: 0.6 }).paint(curve([[28, 78], [40, 78], [38, 86], [30, 86]]), INK.adobe, { tone: 0.6 }).paint(limb(34, 78, 1.2, 34, 68, 1), INK.leather, { tone: 0.4 }); for (const [x, y, r] of [[30, 66, 5], [38, 66, 5], [34, 60, 5.6]]) p.paint(ellipse(x, y, r, r * 0.8), INK.leaf, { tone: 0.4, detail: (a, b) => (cloud(a, b, 2.6, 4) - 0.5) * 2.4 });
    king(p, 82, 91, 1.2, { crown: 'nemes', long: true, skin: INK.skin, beard: true, look: -0.8 }); king(p, 66, 93, 1.1, { look: -0.8, left: [-6, -14] });
    // 원숭이와 상아
    p.paint(ellipse(8, 91, 2.8, 3.4), INK.leather, { tone: 0.4 }).paint(ellipse(8, 86, 2.2, 2), INK.leather, { tone: 0.6 }).paint(ellipse(8.6, 86.4, 1.2, 1.2), INK.sand, { tone: 0.6 }).paint(limb(5, 92, 0.6, 2, 84, 0.5), INK.leather, { tone: 0.5 });
    return p;
  },
  // 연못가의 늙은 군인
  oldSoldier() {
    const p = clear(); p.paint(flat(0, 30, SIZE, 20), INK.cream, { tone: 0, detail: blocks });
    for (const [x, s] of [[10, 1.2], [30, 1], [70, 1], [90, 1.2]]) palm(p, x, 54, s);
    p.paint(flat(0, 50, SIZE, 46), INK.grass, { tone: 0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 });
    p.paint(flat(6, 54, 84, 17), INK.sand, { tone: 0.6 }).paint(flat(9, 56, 78, 13), INK.kemet, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3)) % 4 === 0 ? 0.9 : 0) });
    for (const [x, y] of [[18, 60], [30, 65], [50, 59], [64, 65], [80, 61]]) p.paint(ellipse(x, y, 4, 1.4), INK.leaf, { tone: 0.8 }).paint(curve([[x - 2, y - 3.4], [x, y - 0.6], [x + 2, y - 3.4], [x, y - 2.4]]), INK.pompey, { tone: 1.5 });
    reeds(p, [6, 91], 72, 1);
    stool(p, 34, 90, 1.5); kemet(p, 34, 84, 1.34, { sit: true, kilt: true, cloth: INK.cream, wig: 0, hair: INK.silver, beard: INK.silver, look: 0.8, right: [9, -16], left: [-4, -9] });
    for (const s of [-1, 1]) p.paint(limb(34 + s * 4, 83, 1.9, 34 + s * 5, 91, 1.5), INK.tan, { tone: 0.2 });
    p.paint(limb(22, 92, 0.8, 25, 56, 0.8), INK.leather, { tone: 0.6 }); fly(p, 34, 73.6, 0.8);
    king(p, 64, 91, 1.3, { look: -0.8, crown: 'nemes', left: [-3, -10], right: [3, -10] });
    return p;
  },
  // 지붕을 걷어 낸 기둥 방에 돌바늘을 세운다
  obeliskHall() {
    const p = sky(INK.far, (y) => 1.8 + y / 40); for (const x of [6, 22, 74, 90]) papyrus(p, x, 22, 72, 4.6, { tone: x > 48 ? -0.2 : 0.2 });
    p.paint(flat(0, 16, 30, 6), INK.sand, { tone: 0.4 }).paint(flat(66, 16, 30, 6), INK.sand, { tone: 0.1 });
    slabs(p, 70); obelisk(p, 40, 74, 62, 4.6); obelisk(p, 60, 72, 56, 4.2, { tone: -0.1 });
    for (let i = 0; i < 10; i += 1) p.paint(limb(40 + Math.cos(i / 10 * TAU) * 6, 5 + Math.sin(i / 10 * TAU) * 6, 0.4, 40 + Math.cos(i / 10 * TAU) * 9.4, 5 + Math.sin(i / 10 * TAU) * 9.4, 0.3), INK.yellow, { tone: 1.6, edge: false });
    p.paint(shape([[52, 80], [68, 80], [96, 96], [62, 98]], { round: 0 }), INK.sand, { tone: -1.4, edge: false });
    kemet(p, 28, 90, 1.26, { kilt: false, wig: 1.4, look: 0.8, right: [7, -21] }); king(p, 72, 91, 1.28, { look: -0.8, crown: 'nemes' });
    for (const [x, y] of [[8, 88], [88, 86]]) kemet(p, x, y, 1, { neck: false, sash: INK.leather, look: x < 48 ? 0.8 : -0.8, right: [4, -18] });
    p.paint(limb(12, 72, 0.6, 38, 40, 0.5), INK.sand, { tone: 0.8 });
    return p;
  },
  // 비어 버린 큰 왕좌 앞에 선 왕
  emptyThrone() {
    const p = palace({ night: true }); p.paint(flat(18, 74, 60, 6), INK.sand, { tone: 0 }).paint(flat(12, 80, 72, 5), INK.sand, { tone: -0.3 });
    throne(p, 48, 75, 1.9); p.paint(limb(42, 62, 0.8, 55, 60, 0.8), INK.bronze, { tone: 1.2 }); p.paint(curve([[54, 61], [53, 57], [57, 55], [59, 58], [57, 59], [56, 57.6]]), INK.bronze, { tone: 1.2 });
    king(p, 48, 95, 1.36, { back: true }); kemet(p, 18, 93, 1.22, { kilt: false, band: INK.bronze, look: 0.8, right: [6, -13] }); kemet(p, 80, 93, 1.18, { look: -0.8, sash: INK.kemet });
    for (const x of [33, 65]) { p.paint(limb(x, 66, 0.8, x, 82, 0.9), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 65, 3, 1.4), INK.bronze, { tone: 0.9 }); flame(p, x, 64, 0.34); }
    return p;
  },
  // 새벽에 국경의 요새를 나서는 군대
  tjaruFort() {
    const p = dusk(); sun(p, 74, 30, 6); dunes(p, 46, 0.2);
    wall(p, 40, 20, INK.adobe, { towers: [8, 26, 44], from: 0, to: 52, tone: 0.1 }); p.paint(flat(31, 46, 8, 15), INK.black, { tone: 0.6 });
    for (const x of [12, 22]) { p.paint(limb(x, 28, 0.6, x, 14, 0.5), INK.leather, { tone: 0.6 }).paint(shape([[x, 14], [x + 9, 16], [x, 20]], { round: 0.2 }), INK.kemet, { tone: 0.8 }); }
    for (let i = 0; i < 11; i += 1) soldier(p, 38 + i * 5.4, 62 + i * 0.7, 0.44 + i * 0.012, { shield: true });
    chariot(p, 42, 92, 1.16, { coat: INK.snow, riders: (at) => { king(p, ...at(-9.4, -6), 1.08, { gold: true, right: [5, -13], left: [-4, -12] }); } });
    kemet(p, 84, 93, 1.18, { kilt: false, wig: 0.8, look: -0.8, left: [-2, -11], right: [2, -10] }); p.paint(flat(80, 79, 9, 5), INK.sand, { tone: 1.1 }); glyphs(p, 81.6, 81, 3, 1, 2.8, INK.black, 5, 0.4);
    return p;
  },
  // 세 갈래 길을 그려 놓고 다투는 예헴의 장막
  councilTent() {
    const p = new Pixels(); p.paint(FULL, INK.kemet, { tone: -1, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 34) / 30 + (Math.floor(Math.abs(x - 48) + y * 0.2) % 12 < 5 ? 0.6 : 0) });
    p.paint(shape([[30, 0], [66, 0], [58, 40], [38, 40]], { round: 0 }), INK.far, { tone: 1.4 }); ridge(p, INK.leaf, 40, 12, 5, 0); p.paint(flat(0, 40, SIZE, 56), INK.sand, { tone: 0, detail: (x, y) => ((x + y) % 14 < 6 ? -0.5 : 0.1) }); p.paint(flat(0, 40, 30, 8), INK.kemet, { tone: -0.6 }).paint(flat(66, 40, 30, 8), INK.kemet, { tone: -0.6 });
    for (const x of [28, 68]) p.paint(limb(x, 0, 1.3, x, 62, 1.3), INK.bronze, { tone: 0.7 });
    // 모래 위에 놓은 지형
    p.paint(shape([[26, 72], [70, 72], [80, 88], [16, 88]], { round: 0.05 }), INK.leather, { tone: 0.6 }).paint(shape([[28, 73.6], [68, 73.6], [76, 86], [20, 86]], { round: 0.05 }), INK.sand, { tone: 1 });
    p.paint(curve([[36, 78], [48, 74], [60, 78], [56, 82], [40, 82]]), INK.grass, { tone: 0.6, detail: (x, y) => (cloud(x, y, 3, 2) - 0.5) * 2 }); p.line(INK.rome, 2, 48, 86, 48, 74.6, 0.8); p.line(INK.kemet, 2, 46, 86, 30, 76, 0.8); p.line(INK.kemet, 2, 50, 86, 67, 76, 0.8); p.paint(flat(45.6, 72.6, 5, 3), INK.stone, { tone: 0.8 });
    king(p, 48, 71, 1.3, { gold: true, right: [1.6, -6], left: [-4, -8] });
    kemet(p, 22, 74, 1.24, { kilt: false, band: INK.bronze, look: 0.8, right: [8, -12] }); kemet(p, 74, 74, 1.2, { cross: INK.bronze, band: INK.rome, look: -0.8, left: [-6, -13] });
    kemet(p, 10, 94, 1.3, { look: 0.8, sash: INK.kemet, cross: INK.leather }); kemet(p, 87, 94, 1.26, { kilt: false, wig: 0.6, look: -0.8, left: [-3, -11], right: [2, -11] }); p.paint(flat(82, 78, 9, 5), INK.sand, { tone: 1.2 });
    return p;
  },
  // 키나 시내의 밤. 성벽 위의 불과 파수꾼
  // 골짜기를 다 나오지 못한 후위와 앞에서 멈춰 선 전차. 연대기의 행군을 재구성했다.
  arunaPass() {
    const p = clear();
    p.paint(ellipse(57, 15, 7, 7), INK.cream, { tone: 1.5, edge: false });
    ridge(p, INK.far, 35, 11, 8, 0.8);
    ridge(p, INK.leaf, 43, 11, 2, 0.4);
    earth(p, 43, INK.sand, 0.6);
    const rock = (points, shade, seed) => p.paint(shape(points, { round: 0.35 }), INK.adobe, {
      tone: shade, edge: false, detail: (x,y) => (cloud(x + y * 0.34, y * 0.65, 3, seed) - 0.5) * 1.5
    });
    const brush = (x, y, n) => {
      for (let i=0; i<7; i++) {
        p.paint(ellipse(x+n*(i-3)*0.52, y-n*(i%3), n, n*0.86), INK.leaf,
          {tone: i%3-1.3, edge: false, detail: (a,b) => (noise(a,b,17)-0.5)*1.4});
      }
    };
    rock([[0,1],[18,7],[22,18],[30,17],[37,29],[49,36],[50,44],[28,49],[13,61],[0,62]], -0.9, 1);
    rock([[0,3],[15,8],[19,24],[27,18],[32,31],[39,34],[25,39],[13,54],[0,50]], 0.7, 2);
    rock([[7,7],[18,16],[15,34],[9,38],[7,53],[0,54],[0,9]], -0.5, 7);
    rock([[96,4],[80,12],[76,21],[66,24],[61,36],[54,39],[54,46],[72,55],[86,65],[96,65]], -1, 3);
    rock([[96,4],[80,12],[82,28],[70,36],[76,42],[83,39],[91,57],[96,57]], 0.6, 4);
    rock([[77,21],[66,25],[63,34],[69,32]], 1.2, 9);
    for(const pos of [[7,6,3],[23,19,2],[35,32,1.6],[8,54,3],[24,49,1.7],[39,46,1],[67,25,1.4],[83,14,2.5],[75,47,2],[88,59,4]]) brush(...pos);
    p.paint(shape([[51,43],[54,43],[39,55],[49,65],[96,78],[96,96],[50,96],[19,71],[26,53]]),INK.cream,
      {tone:0.15,edge:false,detail:(x,y)=>(cloud(x,y*1.8,5,3)-0.5)*1.4});
    for(const [x,y,k] of [[52,45,.19],[49,46,.22],[46,48,.25],[42,50,.29],[37,53,.33],[32,56,.38],[29,60,.46],[33,65,.54],[40,69,.63]]) {
      p.paint(ellipse(x-2*k,y,7*k,k),INK.leather,{edge:false,tone:0.4});
      soldier(p,x,y,k);
    }
    p.paint(ellipse(52,91,34,2.6),INK.leather,{edge:false,tone:-0.3});
    chariot(p,49,91,1.24,{run:false,coat:INK.snow,riders:at=>{
      king(p,...at(-9.4,-6),1.1,{look:-0.8,gold:true,left:[-8,-12],right:[6,-14]});
    }});
    soldier(p,16,90,1.15,{look:0.8});
    brush(0,94,6); brush(12,97,3); brush(95,95,5);
    return p;
  },
  qinaCamp() {
    const p = starry(); ridge(p, INK.night, 40, 8, 3, 0.8); wall(p, 34, 12, INK.leather, { towers: [40, 56, 72], from: 32, to: 82, tone: -0.6 }); for (const x of [36, 44, 52, 60, 68, 78]) p.paint(ellipse(x, 30, 0.9, 1.5), INK.dawn, { tone: 2.6, edge: false });
    earth(p, 46, INK.grass, -1.4); p.paint(curve([[0, 62], [34, 58], [60, 64], [96, 58], [96, 64], [60, 70], [30, 64], [0, 68]]), INK.kemet, { tone: 0, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.4)) % 3 === 0 ? 1 : 0) });
    for (const [x, y, s] of [[14, 60, 0.6], [84, 58, 0.55]]) p.paint(shape([[x - 14 * s, y], [x - 9 * s, y - 14 * s], [x + 9 * s, y - 14 * s], [x + 14 * s, y]], { round: 0.1 }), INK.cream, { tone: -0.6 });
    awning(p, 26, 88, 15, 24, INK.snow, INK.rome); king(p, 26, 88, 1.14, { crown: 'nemes', look: 0.8, right: [6, -14] });
    horseBody(p, 66, 76, 0.62, INK.leather); horseHead(p, 66, 76, 0.62, INK.leather, { neck: [7, -9], head: [11, -6] });
    flame(p, 54, 86, 0.6); p.paint(limb(48, 87, 1.2, 60, 88, 1.2), INK.leather, { tone: 0.2 });
    kneeler(p, 44, 92, 1.04, INK.cream, { hat: INK.black, skin: INK.tan }); kneeler(p, 66, 92, 1.04, INK.snow, { side: -1, hat: INK.black, skin: INK.tan });
    soldier(p, 86, 93, 1.24, { look: -0.8 }); 
    return p;
  },
  // 전리품을 줍는 군사들. 성벽에서는 옷자락을 내려 왕을 끌어 올린다
  lootedField() {
    const p = clear(); ridge(p, INK.leaf, 34, 8, 6, 0.4); wall(p, 26, 34, INK.sand, { towers: [40, 64, 88], from: 32, to: 96, tone: 0.1 });
    p.paint(flat(48, 42, 9, 18), INK.leather, { tone: 0.3, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) });
    // 옷으로 엮은 줄에 매달린 두 왕
    for (const [x, y, ink] of [[72, 48, INK.kadesh], [80, 42, INK.canaan]]) { p.paint(limb(x, 22, 0.9, x, y - 9, 0.9), INK.cream, { tone: 0.6 }); syrian(p, x, y, 0.52, ink, { back: true, left: [-1.4, -26], right: [1.4, -26] }); syrian(p, x + 1, 25, 0.44, INK.canaan, { left: [-1, -10], right: [1, -10] }); }
    earth(p, 58, INK.grass, 0.1);
    // 버려진 전차와 금은
    p.paint(limb(22, 78, 1, 46, 84, 0.9), INK.leather, { tone: 0.5 }).paint(shape([[6, 78], [7, 67], [12, 62], [22, 66], [25, 79]], { round: 0.25 }), INK.bronze, { tone: 0.8 }).paint(shape([[9, 75], [10, 68], [13, 65], [20, 68.4], [21.6, 76]], { round: 0.25 }), INK.kadesh, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? 1.4 : 0) }).paint(limb(7, 67, 0.8, 12, 62, 0.8), INK.bronze, { tone: 1.3 }); for (const [wx, wy, r] of [[14, 80, 6], [34, 82, 5]]) { p.paint(ellipse(wx, wy, r, r), INK.leather, { tone: 0.6, clip: (px, py) => Math.hypot(px - wx, py - wy) > r - 1.6 }); for (let i = 0; i < 6; i += 1) p.paint(limb(wx, wy, 0.4, wx + Math.cos(i / 6 * TAU) * (r - 1), wy + Math.sin(i / 6 * TAU) * (r - 1), 0.4), INK.leather, { tone: 0.8 }); }
    for (const [x, y] of [[44, 88], [48, 91], [52, 87], [40, 93], [56, 92]]) p.paint(ellipse(x, y, 2.2, 1.6), INK.bronze, { tone: 1.2 }); jarT(p, 60, 90, 0.8, INK.bronze);
    crouch(p, 26, 92, 1.1, INK.cream, { low: false, hat: INK.black, skin: INK.tan }); kneeler(p, 66, 93, 1.14, INK.snow, { side: -1, hat: INK.black, skin: INK.tan });
    soldier(p, 40, 78, 0.9, { shield: false }); kemet(p, 54, 77, 0.9, { neck: false, right: [2, -13], left: [-2, -13] }); p.paint(curve([[49, 66], [59, 66], [58, 72], [50, 72]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -1 : 0.2) });
    king(p, 84, 92, 1.32, { gold: true, look: -0.8, left: [-8, -19] });
    return p;
  },
  // 당나귀를 타고 고향으로 돌아가는 왕들
  donkeyKings() {
    const p = clear(); ridge(p, INK.leaf, 40, 12, 8, 0.5); wall(p, 34, 16, INK.sand, { towers: [70, 88], from: 62, to: 96 }); earth(p, 48, INK.grass, 0.3);
    p.paint(curve([[62, 50], [76, 50], [60, 70], [40, 98], [0, 98], [20, 74]]), INK.sand, { tone: 0.4 });
    const donkey = (x, y, s, ink, band) => { horseBody(p, x, y, s, INK.stone); horseHead(p, x, y, s, INK.stone, { neck: [7, -10], head: [11.4, -14] }); for (const dx of [9.6, 11.4]) p.paint(limb(x + dx * s, y - 16.4 * s, 0.9 * s, x + (dx - 0.8) * s, y - 21.6 * s, 0.7 * s), INK.stone, { tone: 0.4 }); syrian(p, x - 1 * s, y - 4 * s, s * 0.86, ink, { band, right: [4, -9], left: [-3, -9], look: 0.4 }); };
    donkey(36, 62, 0.5, INK.water, INK.snow); donkey(20, 72, 0.7, INK.canaan, INK.bronze); donkey(40, 91, 1.04, INK.leaf, INK.bronze);
    horseBody(p, 60, 64, 0.5, INK.snow); horseHead(p, 60, 64, 0.5, INK.snow); horseBody(p, 62, 76, 0.6, INK.horse); horseHead(p, 62, 76, 0.6, INK.horse);
    king(p, 80, 92, 1.32, { look: -0.8, crown: 'blue' }); soldier(p, 93, 86, 0.94, { look: -0.8 });
    return p;
  },
  // 밀밭의 서기와 가죽 두루마리
  leatherRoll() {
    const p = clear(); ridge(p, INK.leaf, 38, 10, 12, 0.6); wall(p, 34, 12, INK.sand, { towers: [22], from: 10, to: 40, tone: 0.2 });
    p.paint(flat(0, 46, SIZE, 50), INK.yellow, { tone: 0.2, detail: (x, y) => (Math.floor(x + Math.sin(y) * 1.4) % 3 === 0 ? -1 : (cloud(x, y, 6, 3) - 0.5) * 1.6) });
    for (const [x, y, s] of [[12, 58, 0.6], [28, 60, 0.6], [46, 57, 0.56]]) { kemet(p, x, y, s, { neck: false, right: [6, -8] }); p.paint(curve([[x + 6 * s, y - 8 * s], [x + 11 * s, y - 11 * s], [x + 12 * s, y - 6 * s], [x + 10.6 * s, y - 9 * s]]), INK.bronze, { tone: 1 }); }
    for (const [x, y] of [[74, 72], [84, 74], [79, 64], [90, 65]]) p.paint(curve([[x - 6, y], [x - 5, y - 9], [x - 1.4, y - 11], [x + 1.4, y - 11], [x + 5, y - 9], [x + 6, y]]), INK.sand, { tone: 0.5, detail: (px, py) => ((Math.floor(px) + Math.floor(py)) % 4 === 0 ? -0.6 : 0.1) });
    earth(p, 80, INK.sand, 0.3);
    kemet(p, 38, 86, 1.44, { sit: true, kilt: false, wig: 0.8, right: [3.4, -9.4], left: [-6, -9] }); p.paint(curve([[20, 84], [56, 82], [60, 90], [18, 92]]), INK.leather, { tone: 1.5 }).paint(ellipse(19, 88, 2, 4), INK.leather, { tone: 0.8 }).paint(ellipse(59, 86, 2, 4), INK.leather, { tone: 0.8 }); glyphs(p, 24, 86, 9, 1, 3.6, INK.black, 9, 0.4); glyphs(p, 25, 89.4, 9, 1, 3.4, INK.rome, 10, 0.6); p.paint(limb(43, 84, 0.5, 48, 75, 0.5), INK.sand, { tone: 0.9 });
    king(p, 76, 93, 1.3, { look: -0.8, left: [-5, -11] });
    return p;
  },
  // 테베로 돌아온 배와 탑문 앞의 잔치
  thebesFeast() {
    const p = clear(); pylon(p, 50, 50, 1.06); river(p, 48, 0.3); slabs(p, 74);
    barque(p, 32, 62, 0.92, { hull: INK.bronze, sail: null, over: (at) => { p.paint(shape([at(-8, -3), at(-8, -17), at(8, -17), at(8, -3)], { round: 0.1 }), INK.kemet, { tone: 0.5 }).paint(shape([at(-9.6, -17), at(-7, -20), at(7, -20), at(9.6, -17)], { round: 0.2 }), INK.bronze, { tone: 1 }); soldier(p, ...at(14, -3), 0.66, { shield: false }); } });
    lady(p, 64, 90, 1.22, { look: -0.8, left: [-7, -14] }); king(p, 46, 91, 1.28, { look: 0.8, right: [6, -14] });
    // 하프와 춤추는 이들
    kemet(p, 84, 92, 1.1, { kilt: false, wig: 0, look: -0.8, left: [-5, -12], right: [-3, -10] }); p.paint(curve([[74, 92], [70, 80], [72, 66], [76, 60], [77, 62], [74, 70], [74, 82], [80, 90], [80, 93]]), INK.leather, { tone: 0.6 }); for (let k = 0; k < 6; k += 1) p.line(INK.cream, 2, 74.6 + k * 0.5, 66 + k * 3.4, 80, 90 - k * 0.4, 0.3);
    lady(p, 12, 92, 1.08, { cloth: INK.yellow, left: [-6, -22], right: [5, -21] }); lady(p, 26, 90, 1.02, { cloth: INK.pompey, left: [-5, -21], right: [6, -22] });
    return p;
  },
  // 아시리아 사신이 바친 청금석
  lapisGift() {
    const p = clear(); ridge(p, INK.adobe, 44, 18, 14, 0.3); earth(p, 52, INK.sand, 0.4); cedar(p, 8, 58, 0.9); cedar(p, 90, 57, 0.8); awning(p, 28, 86, 19, 44, INK.snow, INK.kemet);
    p.paint(flat(12, 82, 32, 5), INK.adobe, { tone: 0.5 }); throne(p, 28, 83, 1.3); king(p, 28, 82, 1.14, { long: true, sit: true, look: 0.8, right: [8, -11], left: [-3, -9] });
    syrian(p, 62, 90, 1.32, INK.water, { trim: INK.rome, band: INK.rome, long: 1.8, look: -0.8, left: [-8, -12], right: [-2, -12] });
    p.paint(shape([[46, 78], [48, 70], [54, 68], [58, 72], [57, 79], [50, 80]], { round: 0.2 }), INK.kemet, { tone: 0.5, detail: (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 3) > 0.92 ? 3 : 0) });
    syrian(p, 80, 92, 1.16, INK.rome, { look: -0.8, right: [2, -11], left: [-3, -11] }); jarT(p, 80, 82, 0.9, INK.bronze); syrian(p, 92, 86, 1, INK.sand, { look: -0.8 });
    chest(p, 60, 96, 12, 6); for (const [x, y] of [[57, 88], [61, 87], [64, 88.4]]) p.paint(ellipse(x, y, 1.6, 1.3), INK.kemet, { tone: 0.8 });
    return p;
  },
  // 벽에 새긴 식물과 새
  stoneGarden() {
    const p = new Pixels(); p.paint(FULL, INK.sand, { tone: 0.5, detail: blocks });
    const cut = (one, tone = -0.5) => p.paint(one, INK.sand, { tone, contrast: 1.6 });
    for (let x = 6; x < 94; x += 11) {
      const k = Math.floor(x / 11) % 4; cut(limb(x, 40, 0.8, x + (k - 1.5), 14, 0.7));
      if (k === 0) for (const [dx, dy] of [[-3, 32], [3, 28], [-3, 24], [3, 20], [0, 13]]) cut(ellipse(x + dx, dy, 2.6, 1.2, dx * 10));
      else if (k === 1) { cut(curve([[x - 5, 8], [x, 18], [x + 5, 8], [x + 2, 12], [x, 6], [x - 2, 12]])); for (const s of [-1, 1]) cut(curve([[x, 38], [x + s * 5, 28], [x + s * 5.6, 21], [x + s * 3, 28]])); }
      else if (k === 2) for (let i = 0; i < 7; i += 1) cut(ellipse(x + 0.5 + Math.cos(i / 7 * TAU) * 3.4, 13 + Math.sin(i / 7 * TAU) * 3.4, 1.4, 1.4));
      else for (const [dx, dy] of [[-4, 28], [4, 25], [-3, 18], [3, 15]]) { cut(limb(x, dy + 3, 0.5, x + dx, dy, 0.5)); cut(ellipse(x + dx, dy, 1.8, 2)); }
    }
    p.paint(flat(0, 43, SIZE, 1.4), INK.sand, { tone: -0.8 });
    for (const [x, s] of [[12, 1], [34, 1.2], [58, 1], [80, 1.2]]) { cut(ellipse(x, 53, 5 * s, 3 * s, 14)); cut(ellipse(x + 5 * s, 48.6, 2 * s, 1.8 * s)); cut(shape([[x + 6.6 * s, 48], [x + 10 * s, 49.4], [x + 6.6 * s, 50]], { round: 0.3 })); for (const d of [-1, 1.4]) cut(limb(x + d, 55, 0.5, x + d, 60, 0.5)); cut(curve([[x - 4 * s, 53], [x - 9 * s, 52], [x - 9 * s, 56], [x - 4 * s, 55.4]])); }
    slabs(p, 64, INK.sand, -0.2);
    // 줄에 매달려 새기는 석공과 살피는 왕
    kemet(p, 22, 91, 1.24, { neck: false, sash: INK.leather, look: -0.6, left: [-4, -25], right: [2, -23] }); p.paint(limb(17, 60, 0.6, 14, 54, 0.6), INK.bronze, { tone: 0.8 }).paint(limb(24, 62, 0.8, 28, 57, 0.8), INK.leather, { tone: 0.4 }).paint(ellipse(28.6, 56.4, 2.4, 1.6), INK.leather, { tone: 0.6 });
    priest(p, 50, 92, 1.26, { fur: true, look: 0.8, right: [5, -12] }); king(p, 74, 92, 1.3, { crown: 'nemes', look: -0.6, left: [-6, -15], right: [3, -10] });
    p.paint(limb(66, 73, 0.6, 65, 61, 0.5), INK.leaf, { tone: 0.6 }); for (let i = 0; i < 7; i += 1) p.paint(ellipse(65 + Math.cos(i / 7 * TAU) * 2.4, 60 + Math.sin(i / 7 * TAU) * 2.4, 1.2, 1.2), INK.pompey, { tone: 1.4 }); p.paint(ellipse(65, 60, 1.2, 1.2), INK.yellow, { tone: 1 });
    return p;
  },
  // 나일강 가의 조선소
  shipyard() {
    const p = clear(); ridge(p, INK.adobe, 40, 8, 7, 0.6); river(p, 38, 0.4); barque(p, 78, 48, 0.44, { sail: INK.snow }); barque(p, 20, 47, 0.4, { sail: INK.rome }); earth(p, 58, INK.sand, 0.3);
    barque(p, 46, 74, 1.3, { hull: INK.sand, oars: false, eye: false, trim: INK.leather });
    for (const x of [20, 34, 58, 72]) p.paint(limb(x, 76, 1.1, x + 1, 84, 1.3), INK.leather, { tone: 0.3 });
    for (let k = 0; k < 9; k += 1) p.paint(curve([[24 + k * 5.6, 70], [24.8 + k * 5.6, 62], [26.6 + k * 5.6, 62], [26.2 + k * 5.6, 70]]), INK.leather, { tone: 0.7 });
    kemet(p, 12, 90, 1.12, { neck: false, sash: INK.leather, look: 0.8, right: [6, -20], left: [2, -17] }); p.paint(limb(16, 71, 0.7, 22, 66, 0.7), INK.leather, { tone: 0.6 }).paint(shape([[21, 63], [25, 66], [23, 69]], { round: 0.2 }), INK.bronze, { tone: 1 });
    crouch(p, 46, 94, 1.06, INK.cream, { low: false, hat: INK.black, skin: INK.tan }); for (const y of [92, 95]) p.paint(limb(56, y, 1.2, 74, y - 0.6, 1.2), INK.sand, { tone: 0.6 });
    king(p, 74, 90, 1.26, { look: 0.8, crown: 'nemes', left: [-6, -14] }); kemet(p, 90, 91, 1.22, { hair: INK.iron, wig: 0.8, look: -0.8, sash: INK.kemet, left: [-4, -13] });
    return p;
  },
  // 날마다 잔칫날인 군대
  drunkCamp() {
    const p = dusk(); river(p, 40, 0); p.paint(ellipse(74, 40, 14, 5), INK.rock, { tone: 0.3 }); wall(p, 32, 6, INK.stone, { towers: [68, 80], from: 62, to: 86, tone: -0.2 }); earth(p, 48, INK.sand, 0.1);
    for (const [x, y] of [[8, 56], [18, 54], [30, 57], [44, 54], [90, 56]]) p.paint(ellipse(x, y, 2.4, 1), INK.leather, { tone: 0.2 }).paint(flat(x - 1.6, y - 3.4, 3.2, 3.4), INK.leather, { tone: 0.6 }).paint(ellipse(x, y - 3.4, 1.7, 0.8), INK.sand, { tone: 0.8 });
    for (const [x, s] of [[64, 1.1], [73, 1.2], [82, 1.1]]) jarT(p, x, 70, s); jarT(p, 90, 72, 1.2); flame(p, 40, 74, 0.7);
    kemet(p, 22, 74, 1.02, { neck: false, right: [5, -24], left: [-6, -13], wig: 0.6 }); p.paint(shape([[25, 47], [30, 47], [29, 51], [26, 51]], { round: 0.4 }), INK.bronze, { tone: 1 });
    kemet(p, 56, 75, 1, { neck: false, left: [-6, -20], right: [6, -18], wig: 0.6 });
    recliner(p, 20, 92, 1.1, INK.snow, { hat: INK.black, skin: INK.tan }); fallen(p, 48, 93, 1.06, INK.cream, { side: -1, hat: INK.black, skin: INK.tan });
    kemet(p, 72, 93, 1.26, { look: 0.8, hair: INK.iron, wig: 0.8, sash: INK.kemet, right: [4, -12] }); king(p, 88, 94, 1.28, { look: -0.8, left: [-3, -10], right: [3.4, -10] });
    return p;
  },
  // 금 사자와 금 파리를 받는 아메넴하브
  goldFlies() {
    const p = clear(); ridge(p, INK.leaf, 42, 10, 15, 0.4); wall(p, 34, 14, INK.sand, { towers: [62, 78, 92], from: 54, to: 96, tone: -0.1 }); smoke(p, 68, 30, 1.1); smoke(p, 85, 30, 0.7); earth(p, 48, INK.grass, 0.2);
    squad(p, [6, 16, 80, 91], 70, 0.86); squad(p, [26, 70], 66, 0.76);
    p.paint(flat(26, 84, 22, 5), INK.adobe, { tone: 0.6 }); king(p, 36, 85, 1.36, { gold: true, look: 0.8, right: [9, -15], left: [-4, -8] });
    kneeler(p, 64, 92, 1.46, INK.cream, { side: -1, hat: INK.black, skin: INK.tan });
    p.paint(curve([[46, 66], [50, 76], [56, 66], [55, 76], [51, 82], [47, 76]]), INK.bronze, { tone: 0.9 }); fly(p, 48, 79, 0.9); fly(p, 54, 79, 0.9); p.paint(ellipse(51, 83, 3.4, 2), INK.bronze, { tone: 1.4 }).paint(ellipse(48, 81.6, 1.8, 1.8), INK.bronze, { tone: 1.6 });
    kemet(p, 90, 94, 1.22, { cross: INK.bronze, look: -0.8, band: INK.rome });
    return p;
  },
  // 볼모로 온 아이들의 교실
  hostageSchool() {
    const p = palace(); glyphs(p, 6, 26, 5, 6, 4, INK.leather, 6, 0.5); glyphs(p, 76, 26, 5, 6, 4, INK.leather, 16, 0.5);
    const child = (x, y, ink, s = 1, look = 0.4) => { syrian(p, x, y, s, ink, { long: 0, band: INK.rome, sit: true, right: [3, -9.4], left: [-3, -9.4], look }); };
    kemet(p, 48, 74, 1.24, { kilt: false, wig: 0.8, right: [7, -19], left: [-4, -10] }); p.paint(limb(56, 50, 0.6, 62, 36, 0.5), INK.leather, { tone: 0.8 });
    for (const [x, y, ink, s] of [[18, 77, INK.canaan, 1], [78, 77, INK.water, 1], [34, 90, INK.leaf, 1.1]]) child(x, y, ink, s);
    for (const [x, y] of [[18, 79], [78, 79], [34, 92.4]]) { p.paint(flat(x - 5, y - 3, 10, 4), INK.cream, { tone: 1 }); glyphs(p, x - 3, y - 1.4, 3, 1, 3, INK.black, Math.round(x), 0.4); }
    // 팔짱을 끼고 돌아앉은 왕자와 왕
    syrian(p, 58, 94, 1.16, INK.pompey, { band: INK.bronze, long: 0, look: 0.8, left: [2, -12], right: [-2, -11] }); king(p, 82, 95, 1.2, { crown: 'nemes', look: -0.8, left: [-6, -14] });
    return p;
  },
  // 바구니를 지고 요파의 문으로 들어가는 군사들
  joppaBaskets() {
    const p = clear(); river(p, 38, 0.3); wall(p, 22, 44, INK.sand, { towers: [58, 88], from: 48, to: 96, tone: 0.1 }); p.paint(flat(66, 34, 15, 33), INK.black, { tone: 0.8 }); for (const [x, s] of [[64, 1], [81, -1]]) p.paint(shape([[x, 34], [x + s * 5, 37], [x + s * 5, 66], [x, 67]], { round: 0 }), INK.leather, { tone: 0.6 }); syrian(p, 70, 22, 0.56, INK.canaan, { look: -0.8, left: [-6, -14] }); earth(p, 62, INK.sand, 0.3);
    const basket = (x, y, s, peek) => { for (const dx of [-9, 9]) kemet(p, x + dx * s, y, s, { neck: false, sash: INK.leather, left: [-2, -17], right: [2, -17], look: 0.8, wig: 0.5 }); p.paint(limb(x - 14 * s, y - 17 * s, 0.7 * s, x + 14 * s, y - 17 * s, 0.7 * s), INK.leather, { tone: 0.6 }); if (peek) { p.paint(ellipse(x, y - 13 * s, 3 * s, 2.6 * s), INK.tan, { tone: 0.4 }); for (const e of [-1, 1.4]) p.dot(INK.black, 0, x + e * s, y - 13.4 * s, 1.2 * s, 1.2 * s); }
      p.paint(curve([[x - 5 * s, y - 13 * s], [x + 5 * s, y - 13 * s], [x + 5.6 * s, y - 6 * s], [x + 3.6 * s, y - 2 * s], [x - 3.6 * s, y - 2 * s], [x - 5.6 * s, y - 6 * s]]), INK.yellow, { tone: 0.3, detail: (px, py) => ((Math.floor(px / 1.5) + Math.floor(py / 1.5)) % 2 ? -1 : 0.3) }); if (peek) p.paint(ellipse(x, y - 15.6 * s, 5 * s, 1.6 * s), INK.yellow, { tone: 0.8 }); };
    basket(54, 70, 0.66, false); basket(28, 90, 1.14, true);
    kemet(p, 70, 91, 1.32, { kilt: false, band: INK.bronze, look: -0.6, right: [5, -13], left: [-1, -19] }); syrian(p, 88, 92, 1.24, INK.rome, { look: -0.8, band: INK.bronze });
    return p;
  },
  // 수레에 실어 산을 넘는 배
  boatsOnCarts() {
    const p = clear(); ridge(p, INK.rock, 40, 20, 5, 0.8); ridge(p, INK.leaf, 48, 10, 11, 0.2); for (const [x, y, s] of [[8, 52, 0.9], [22, 50, 0.7], [76, 50, 0.8], [90, 53, 1]]) cedar(p, x, y, s); earth(p, 54, INK.sand, 0.2);
    const ox = (x, y, s, coat) => { horseBody(p, x, y, s, coat); p.paint(ellipse(x + 12 * s, y - 10.6 * s, 3.4 * s, 2.8 * s), coat, { tone: 0.5 }).paint(ellipse(x + 15 * s, y - 9.4 * s, 1.8 * s, 1.7 * s), INK.cream, { tone: 0.2 }).paint(ellipse(x + 12.4 * s, y - 11 * s, 0.6 * s, 0.7 * s), INK.black, { tone: -1 }).paint(curve([[x + 10 * s, y - 13 * s], [x + 9.4 * s, y - 18 * s], [x + 13 * s, y - 20 * s], [x + 11 * s, y - 17 * s], [x + 12 * s, y - 13 * s]]), INK.cream, { tone: 0.8 }); };
    barque(p, 70, 58, 0.5, { oars: false, hull: INK.sand }); for (const x of [58, 70, 82]) p.paint(ellipse(x, 62, 2.8, 2.8), INK.leather, { tone: 0.5 }); ox(47, 63, 0.4, INK.leather);
    barque(p, 32, 74, 1.02, { oars: false, hull: INK.sand }); for (const wx of [14, 30, 46]) { const wy = 83; p.paint(ellipse(wx, wy, 6, 6), INK.leather, { tone: 0.5 }).paint(ellipse(wx, wy, 4.2, 4.2), INK.leather, { tone: 0.9 }).paint(ellipse(wx, wy, 1.4, 1.4), INK.bronze, { tone: 0.9 }); p.line(INK.leather, 0, wx - 4, wy, wx + 4, wy, 0.8); } p.paint(limb(8, 78, 1.6, 54, 78, 1.6), INK.leather, { tone: 0.3 }).paint(limb(52, 80, 0.8, 66, 80, 0.8), INK.leather, { tone: 0.7 });
    ox(66, 88, 0.92, INK.hide); ox(74, 91, 0.98, INK.leather);
    kemet(p, 20, 94, 1.06, { neck: false, sash: INK.leather, left: [2, -16], right: [6, -15], look: 0.8 }); king(p, 50, 95, 1.12, { look: 0.8, right: [7, -17] });
    return p;
  },
  // 유프라테스강 가에 나란히 선 두 비석
  twoStelae() {
    const p = dusk(); sun(p, 18, 26, 5); ridge(p, INK.leather, 40, 8, 6, 0.6); river(p, 40, -0.2); glitter(p, 18, 42); barque(p, 74, 54, 0.6, { hull: INK.leather, sail: INK.snow }); barque(p, 46, 48, 0.36); earth(p, 60, INK.sand, 0);
    const stela = (x, y, s, ink, tone, old) => { p.paint(curve([[x - 8 * s, y], [x - 8 * s, y - 26 * s], [x - 6 * s, y - 32 * s], [x, y - 35 * s], [x + 6 * s, y - 32 * s], [x + 8 * s, y - 26 * s], [x + 8 * s, y]]), ink, { tone, detail: (a, b) => (old ? (cloud(a, b, 5, 3) - 0.5) * 2 : 0.1) }); p.paint(ellipse(x, y - 30 * s, 2 * s, 2 * s), INK.rome, { tone: 0.6 }).paint(limb(x - 5.6 * s, y - 30 * s, 0.8 * s, x + 5.6 * s, y - 30 * s, 0.8 * s), INK.bronze, { tone: 0.7 }); glyphs(p, x - 5.4 * s, y - 24 * s, 4, 6, 3.7 * s, INK.black, Math.round(x), 0.6); if (old) for (const [dx, dy, r] of [[-6, -4, 3], [5, -8, 2.4], [-4, -26, 2]]) p.paint(ellipse(x + dx * s, y + dy * s, r * s, r * 0.7 * s), INK.leaf, { tone: 0.2, edge: false }); };
    stela(30, 84, 1.06, INK.stone, -0.2, true); stela(54, 85, 1.12, INK.adobe, 0.5, false);
    kemet(p, 66, 90, 1, { neck: false, sash: INK.leather, left: [-6, -19], right: [-3, -14], look: -0.8 }); king(p, 82, 94, 1.34, { gold: true, look: -0.8, left: [-4, -11] }); kemet(p, 12, 94, 1.22, { band: INK.leaf, cross: INK.bronze, look: 0.8, right: [5, -13] });
    return p;
  },
  // 작업장에서 그릇의 모양을 그려 주는 왕
  vaseDesign() {
    const p = palace({ window: false }); p.paint(flat(4, 26, 34, 3), INK.leather, { tone: 0.6 }).paint(flat(58, 26, 34, 3), INK.leather, { tone: 0.6 });
    for (const [x, ink] of [[10, INK.bronze], [20, INK.kemet], [30, INK.silver], [64, INK.adobe], [75, INK.bronze], [86, INK.kemet]]) jarT(p, x, 26, 1.1, ink);
    p.paint(curve([[82, 70], [82, 54], [89, 48], [96, 52], [96, 72]]), INK.adobe, { tone: 0.2 }); flame(p, 89, 66, 0.6); kneeler(p, 74, 74, 0.92, INK.cream, { hat: INK.black, skin: INK.tan }); p.paint(limb(80, 66, 0.5, 87, 63, 0.5), INK.bronze, { tone: 0.8 });
    p.paint(flat(24, 76, 48, 4), INK.leather, { tone: 0.8 }); for (const x of [28, 66]) p.paint(limb(x, 80, 1.3, x, 92, 1.3), INK.leather, { tone: 0.3 });
    king(p, 34, 77, 1.3, { crown: 'nemes', look: 0.8, right: [6, -5], left: [-3, -6] }); priest(p, 60, 77, 1.22, { fur: true, look: -0.8, left: [-3, -8], right: [4, -11] });
    p.paint(flat(24, 74, 48, 4), INK.leather, { tone: 0.9 }).paint(flat(36, 72.6, 14, 4), INK.sand, { tone: 1.3 }); p.line(INK.black, 1, 40, 75, 46, 75, 0.5); p.line(INK.black, 1, 41, 73.6, 45, 73.6, 0.5);
    jarT(p, 56, 76, 1.2, INK.bronze); p.paint(curve([[53, 66], [48, 62], [49, 57], [52, 57], [51, 61], [54, 64]]), INK.bronze, { tone: 1.2 }).paint(curve([[50, 57], [52, 52], [56, 53], [53, 54.6], [52, 58]]), INK.bronze, { tone: 0.8 }).dot(INK.black, 0, 50, 59, 0.8, 0.8);
    crouch(p, 46, 95, 1.02, INK.cream, { low: false, hat: INK.black, skin: INK.tan }); chest(p, 82, 94, 14, 9);
    return p;
  },
  // 재상의 방에 하소연하러 온 농부
  vizierHall() {
    const p = hall({ pillars: [8, 88] }); for (const x of [26, 70]) papyrus(p, x, 6, 66, 4.2, { tone: -0.3 });
    p.paint(flat(26, 74, 30, 5), INK.sand, { tone: 0.7 }).paint(flat(20, 79, 42, 5), INK.sand, { tone: 0.4 }); throne(p, 40, 75, 1.4, INK.rome); kemet(p, 40, 75, 1.24, { kilt: false, sit: true, wig: 1.6, look: 0.8, right: [6, -13], left: [-3, -9] });
    // 법을 적은 두루마리 마흔 개
    for (let k = 0; k < 8; k += 1) p.paint(limb(24 + k * 4.6, 81, 1, 25 + k * 4.6, 86, 1), INK.leather, { tone: 1 });
    kemet(p, 12, 93, 1.14, { kilt: false, wig: 0.8, look: 0.8, right: [2, -11], left: [-2, -11] }); p.paint(flat(8, 78, 9, 5), INK.sand, { tone: 1.2 });
    crouch(p, 66, 94, 1.18, INK.sand, { side: -1, low: false, hat: INK.black, skin: INK.tan });
    horseBody(p, 82, 74, 0.62, INK.hide); p.paint(ellipse(75, 66, 2.6, 2.2), INK.hide, { tone: 0.6 }).paint(ellipse(73, 67, 1.4, 1.3), INK.cream, { tone: 0.2 }).paint(curve([[75, 64], [74, 60], [77, 58], [76, 61], [77, 64]]), INK.cream, { tone: 0.8 }).dot(INK.black, 0, 74.6, 65.4, 0.8, 0.8);
    return p;
  },
  // 두 늙은 왕의 마지막 천막
  lastTent() {
    const p = starry(); ridge(p, INK.night, 40, 8, 3, 0.8); wall(p, 34, 12, INK.leather, { towers: [70, 86], from: 62, to: 96, tone: -0.7 }); smoke(p, 77, 29, 0.9, -0.8); earth(p, 46, INK.sand, -1);
    awning(p, 46, 88, 40, 52, INK.snow, INK.kemet); p.paint(shape([[14, 74], [78, 74], [90, 94], [4, 94]], { round: 0 }), INK.rome, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x) % 11 === 0 ? 0.9 : 0) });
    stool(p, 28, 90, 1.4); king(p, 28, 84, 1.36, { sit: true, long: true, crown: 'nemes', look: 0.8, right: [6, -12], left: [-3, -9] }); stool(p, 68, 90, 1.4);
    person(p, 68, 84, 1.34, INK.kadesh, { sit: true, skin: INK.tan, hat: INK.silver, look: -0.8, left: [-6, -12], right: [3, -9] }); bristle(p, 68, 84 + 6.4 * 1.34, 1.34, INK.silver, 1.6); p.paint(limb(62.8, 61.6, 0.8, 73.2, 61.6, 0.8), INK.bronze, { tone: 0.9 });
    p.paint(flat(41, 80, 14, 2.6), INK.leather, { tone: 0.8 }).paint(limb(48, 82, 1, 48, 91, 1.4), INK.leather, { tone: 0.5 }); jarT(p, 45, 80, 0.7, INK.kemet); p.paint(ellipse(51.4, 78.6, 2, 1.5), INK.bronze, { tone: 1 }); flame(p, 48, 70, 0.3); p.paint(limb(48, 80, 0.5, 48, 71, 0.5), INK.bronze, { tone: 0.8 });
    kemet(p, 90, 94, 1, { kilt: false, wig: 0.6, look: -0.8, left: [-2, -11], right: [2, -10] }); p.paint(flat(86, 82, 7, 4), INK.sand, { tone: 1 });
    return p;
  },
  // 이름을 깎아 내는 석공들
  chiseledWall() {
    const p = new Pixels(); p.paint(FULL, INK.sand, { tone: 0.2, detail: (x, y) => blocks(x, y) - (x > 62 ? 0.5 : 0) });
    glyphs(p, 6, 6, 3, 13, 4.2, INK.leather, 21, 0.5); glyphs(p, 84, 6, 3, 13, 4.2, INK.leather, 24, 0.2);
    cartouche(p, 26, 26, 1.7); // 남은 이름
    // 깎여 나간 이름과 모습의 자국
    p.paint(limb(46, 14, 5.4, 46, 40, 5.4), INK.sand, { tone: -0.9, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 5) - 0.5) * 3 });
    p.paint(curve([[62, 12], [68, 6], [74, 12], [73, 20], [78, 26], [76, 42], [74, 60], [62, 60], [62, 42], [58, 26], [64, 20]]), INK.sand, { tone: -0.9, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 8) - 0.5) * 3 });
    slabs(p, 66, INK.sand, -0.3);
    for (const [x, y] of [[44, 72], [50, 75], [64, 73], [70, 78], [58, 80], [38, 78], [54, 71], [74, 73]]) p.paint(shape([[x - 2, y], [x - 1, y - 2.4], [x + 1.6, y - 2], [x + 2.4, y]], { round: 0.2 }), INK.sand, { tone: 0.6 });
    for (const [x, s] of [[43, 1], [57, 1]]) p.paint(limb(x, 84, 0.9, x, 40, 0.9), INK.leather, { tone: 0.5 }); for (let y = 44; y < 84; y += 6) p.paint(limb(43, y, 0.7, 57, y, 0.7), INK.leather, { tone: 0.6 });
    kemet(p, 50, 64, 1.12, { neck: false, sash: INK.leather, back: true, left: [-4, -26], right: [4, -24] }); p.paint(limb(46, 34, 0.6, 45, 28, 0.6), INK.bronze, { tone: 0.9 }).paint(ellipse(56, 36, 2, 2.6), INK.leather, { tone: 0.6 });
    kemet(p, 72, 89, 1.2, { neck: false, sash: INK.leather, back: true, left: [-3, -24], right: [5, -22] }); p.paint(limb(68, 60, 0.6, 67, 54, 0.6), INK.bronze, { tone: 0.9 });
    king(p, 22, 93, 1.36, { crown: 'nemes', look: 0.8, left: [-1, -11], right: [1.4, -10.6] }); priest(p, 90, 94, 1.18, { fur: true, look: -0.8 });
    return p;
  },
  // 첫 번째 여울의 물길을 치우는 어부들
  nubiaCanal() {
    const p = clear(); ridge(p, INK.adobe, 36, 12, 13, 0.4); river(p, 36, 0.4);
    for (const [x, y, w, h] of [[8, 44, 10, 6], [26, 42, 6, 4], [88, 46, 12, 8], [70, 43, 7, 5]]) p.paint(curve([[x - w, y], [x - w * 0.6, y - h], [x + w * 0.3, y - h * 1.2], [x + w, y]]), INK.leather, { tone: 0.5, detail: (a, b) => (cloud(a, b, 4, 8) - 0.5) * 2 }); palm(p, 14, 42, 0.6); palm(p, 82, 41, 0.6);
    barque(p, 48, 58, 0.94, { sail: INK.rome, over: (at) => { king(p, ...at(12, -3), 0.8, { crown: 'nemes', look: 0.4, right: [6, -14] }); kemet(p, ...at(-13, -3), 0.76, { skin: INK.umber, kilt: false, band: INK.bronze, look: 0.8 }); for (const dx of [-4, 1, 5]) p.paint(ellipse(...at(dx, -5), 2.4, 1.8), INK.bronze, { tone: 1.1 }); } });
    p.paint(curve([[0, 74], [22, 72], [30, 98], [0, 98]]), INK.leather, { tone: 0.3, detail: (a, b) => (cloud(a, b, 5, 8) - 0.5) * 2 }).paint(curve([[96, 72], [74, 74], [66, 98], [96, 98]]), INK.leather, { tone: 0.4, detail: (a, b) => (cloud(a, b, 5, 9) - 0.5) * 2 });
    cartouche(p, 9, 82, 0.9);
    for (const [x, y, side] of [[24, 92, 1], [74, 92, -1]]) { kemet(p, x, y, 1.14, { skin: INK.umber, neck: false, sash: INK.leather, wig: 0.4, look: side * 0.8, left: side > 0 ? [2, -13] : [-7, -12], right: side > 0 ? [7, -12] : [-2, -13] }); }
    p.paint(curve([[33, 82], [36, 75], [43, 74], [46, 82], [40, 85]]), INK.stone, { tone: 0.4 }).paint(curve([[56, 84], [57, 77], [63, 76], [66, 83], [60, 86]]), INK.stone, { tone: 0.5 }); person(p, 48, 100, 1.1, INK.umber, { skin: INK.umber, hat: INK.black, robe: false, left: [-6, -18], right: [6, -18], back: true });
    return p;
  },
  // 구리 과녁을 꿰뚫은 왕자
  princeBow() {
    const p = clear(); pylon(p, 74, 44, 0.5); ridge(p, INK.adobe, 44, 6, 9, 0.5); palm(p, 40, 50, 0.8); palm(p, 30, 49, 0.6); earth(p, 48, INK.sand, 0.4);
    for (const [x, y, s] of [[62, 60, 0.7], [74, 63, 0.8], [87, 67, 0.95]]) { p.paint(limb(x, y, 1.1 * s, x, y - 20 * s, 1.1 * s), INK.leather, { tone: 0.4 }).paint(flat(x - 6 * s, y - 26 * s, 12 * s, 16 * s), INK.bronze, { tone: 0.4, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.6 : 0.2) }); p.paint(limb(x - 9 * s, y - 16 * s, 0.6 * s, x + 7 * s, y - 20 * s, 0.6 * s), INK.sand, { tone: 1 }).paint(ellipse(x, y - 18 * s, 1.4 * s, 1.4 * s), INK.black, { tone: 0.4 }); }
    kemet(p, 38, 90, 1.24, { band: INK.bronze, wig: 0.6, look: 0.8, right: [9, -15.4], left: [3, -15], cross: INK.bronze }); p.paint(curve([[46, 86], [52, 78], [53, 71], [52, 64], [46, 56], [48.6, 56], [55, 64], [56, 71], [55, 78], [48.6, 86]]), INK.leather, { tone: 0.7 }); p.line(INK.cream, 2, 47, 57, 42, 71, 0.4); p.line(INK.cream, 2, 42, 71, 47, 85, 0.4); p.paint(limb(42, 71, 0.5, 60, 70.4, 0.5), INK.sand, { tone: 1 });
    throne(p, 14, 90, 1.2); king(p, 14, 88, 1.18, { long: true, sit: true, crown: 'nemes', look: 0.8 }); lady(p, 70, 93, 1.18, { look: -0.8 });
    kemet(p, 86, 94, 1.04, { kilt: false, wig: 0.6, look: -0.8, left: [-2, -11], right: [2, -10] }); p.paint(flat(82, 81, 8, 4), INK.cream, { tone: 1 });
    return p;
  },
  // 해의 배를 타고 서쪽으로
  sunBarge() {
    const p = dusk(); ridge(p, INK.adobe, 44, 22, 5, -0.2); sun(p, 60, 24, 10); for (let i = 0; i < 14; i += 1) p.paint(limb(60 + Math.cos(i / 14 * TAU) * 13, 24 + Math.sin(i / 14 * TAU) * 13, 0.5, 60 + Math.cos(i / 14 * TAU) * 17, 24 + Math.sin(i / 14 * TAU) * 17, 0.3), INK.yellow, { tone: 1.6, edge: false });
    for (const s of [-1, 1]) p.paint(curve([[60, 21], [60 + s * 9, 16], [60 + s * 20, 17], [60 + s * 17, 21], [60 + s * 12, 25], [60 + s * 5, 27], [60, 28]]), INK.leather, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 60) + y * 0.4) % 3 === 0 ? -1.2 : 0.3) }); p.paint(curve([[57.6, 20], [62.4, 20], [62.6, 27], [64, 34], [60, 33], [56, 34], [57.4, 27]]), INK.leather, { tone: 0.8 }).paint(ellipse(60, 18, 2.4, 2.6), INK.leather, { tone: 1.1 }).paint(shape([[62, 17.4], [64.6, 19], [62, 19.6]], { round: 0.2 }), INK.bronze, { tone: 1 }).dot(INK.black, 0, 60.6, 17, 0.9, 0.9);
    river(p, 48, -0.2); glitter(p, 60, 50);
    barque(p, 46, 68, 1.24, { hull: INK.bronze, trim: INK.kemet, oars: false, over: (at) => { for (const dx of [-11, 11]) p.paint(limb(...at(dx, -3), 0.9, ...at(dx, -21), 0.8), INK.bronze, { tone: 0.8 }); p.paint(shape([at(-14, -20), at(-11, -24), at(11, -24), at(14, -20)], { round: 0.2 }), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 < 2 ? -1.2 : 0.1) }); p.paint(curve([at(-10, -4), at(-9.4, -8.6), at(-5, -9.4), at(6, -8), at(10, -8), at(10, -4)]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.4 : 0.2) }).paint(ellipse(...at(-7.4, -8), 2.9, 3), INK.kemet, { tone: 0.6 }).paint(ellipse(...at(-6.6, -7.6), 1.7, 1.9), INK.bronze, { tone: 1.4 }); lady(p, ...at(-17, -4), 0.78, { left: [-3, -20], right: [3, -20], look: 0.8 }); lady(p, ...at(17, -4), 0.78, { left: [-3, -20], right: [3, -20], look: -0.8 }); } });
    earth(p, 82, INK.sand, -0.4); reeds(p, [6, 92], 88, 1.1); kemet(p, 24, 96, 1.24, { back: true, neck: false, sash: INK.kemet }); kemet(p, 44, 97, 1.2, { back: true, kilt: false, neck: false }); king(p, 70, 97, 1.26, { back: true });
    return p;
  },
  // 먼 도시의 강가에 선 돌바늘
  obeliskAbroad() {
    const p = sky(INK.pompey, (y) => 1 + y / 40); p.paint(ellipse(76, 16, 6, 6), INK.cream, { tone: 1.4, edge: false });
    for (let i = 0; i < 13; i += 1) { const h = 10 + noise(i, 2, 7) * 18; p.paint(flat(i * 8 - 2, 56 - h, 7.4, h + 2), INK.roof, { tone: -0.4 + noise(i, 3, 7) * 0.5 }); for (let y = 58 - h; y < 54; y += 3.4) for (const dx of [0.6, 3.4]) if (noise(i * 5 + dx, y, 9) > 0.45) p.dot(INK.dawn, 3, i * 8 + dx, y, 1.2, 1.4); }
    waves(p, INK.pompey, 56, 0.2); glitter(p, 76, 58); p.paint(flat(0, 74, SIZE, 24), INK.stone, { tone: 0, detail: blocks }).paint(flat(0, 71, SIZE, 4), INK.stone, { tone: 0.6 });
    for (let k = 0; k < 2; k += 1) p.paint(flat(32 - k * 4, 78 + k * 4, 28 + k * 8, 4.4), INK.stone, { tone: 0.7 - k * 0.2 }); obelisk(p, 46, 80, 66, 5, { gold: false, tone: 0.2 });
    for (const [x, y] of [[46, 2.6], [40, 24]]) p.paint(ellipse(x, y, 2, 1.2), INK.stone, { tone: 0.6 }).paint(ellipse(x + 1.7, y - 1, 0.9, 0.9), INK.stone, { tone: 0.4 });
    // 옛 아이와 늙은 스승의 그림자
    king(p, 72, 92, 1.06, { crown: 'side', look: -0.8, left: [-5, -20] }); kemet(p, 86, 93, 1.24, { kilt: false, wig: 1.4, look: -0.8 });
    for (const x of [8, 22]) { p.paint(limb(x, 92, 0.9, x, 66, 0.8), INK.black, { tone: 0.8 }).paint(ellipse(x, 63, 2.6, 3), INK.dawn, { tone: 2.6 }); }
    return p;
  },
};
