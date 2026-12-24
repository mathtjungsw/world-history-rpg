import { INK } from './palette.js';
import { crouch, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { palm, sun } from './scenes-hellas.js';
import { dusk } from './scenes-suleiman.js';

// 락슈미바이 편의 배경. 바라나시의 강가 계단, 바위 언덕의 잔시 요새, 풀바그의 정원은 남아 있는 모습을 참고했고 나머지는 게임용 각색이다.
// 학살과 약탈은 사람이 사라진 자리만 그린다.

const at = (x, y, s) => (dx, dy) => [x + dx * s, y + dy * s];
const bricks = (x, y) => (y % 5 < 0.6 || (x + (Math.floor(y / 5) % 2) * 4) % 9 < 0.6 ? -0.8 : 0.1);
const wound = (x, y, s) => (px, py) => (Math.abs(((py - y + (px - x) * 0.45) / s + 80) % 1.5) < 0.35 ? -1.1 : 0.2);
const earth = (p, top, ink = INK.sand, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 11, 3) - 0.5) * 1.8 });
const tiles = (p, top, ink = INK.adobe, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => { const k = 1 + (y - top) / 26; return Math.abs(((x - 48) / k + 400) % 11) < 0.7 || (y - top) % 7 < 0.7 ? -0.9 : 0.1; } });
const smoke = (p, x, y, s, tone = -0.6) => { for (let i = 0; i < 9; i += 1) p.paint(ellipse(x + (i * 1.6 + Math.sin(i * 1.7) * 2.4) * s, y - i * 4 * s, (2.6 + i) * s, (2 + i * 0.7) * s), INK.iron, { tone: tone - i * 0.05, edge: false, contrast: 0.8, detail: (a, b) => (cloud(a, b, 4, 2) - 0.5) * 2 }); };
const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), INK.cream, { tone: 1.6, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 1.6 });
// 불빛이 번진 자리. 가운데일수록 촘촘하다
const glow = (p, x, y, r, ink = INK.dawn) => p.paint(ellipse(x, y, r, r), ink, { tone: 0.6, edge: false, contrast: 0.3, clip: (a, b) => noise(Math.floor(a * 2), Math.floor(b * 2), 5) < (1 - Math.hypot(a - x, b - y) / r) * 1.1 });

// ---- 사람

// 인도의 터번. kind가 pagdi면 앞이 솟은 납작한 모자다
function wrap(p, x, y, s, ink, kind = 'safa') {
  const a = at(x, y, s);
  if (kind === 'pagdi') p.paint(curve([a(-4.9, -21.6), a(-4.6, -24.2), a(0, -25.2), a(4.6, -24.2), a(4.9, -21.6), a(0, -22.8)]), ink, { tone: 0.6, detail: wound(x, y, s) }).paint(curve([a(-2.6, -24.6), a(0.4, -27.4), a(3, -26.4), a(3.2, -24.4)]), ink, { tone: 0.9 });
  else p.paint(curve([a(3.4, -23.4), a(5.6, -21.4), a(6, -17.4), a(4.6, -15.4), a(4, -19)]), ink, { tone: 0.1 }).paint(curve([a(-4.6, -21.6), a(-5.2, -24.2), a(-2.8, -27), a(1.6, -28), a(5, -26.2), a(5.2, -22.8), a(2, -23.6), a(-1.4, -22.4)]), ink, { tone: 0.7, detail: wound(x, y, s) });
}
const beard = (p, x, y, s, ink, long = 0) => {
  const a = at(x, y, s);
  if (long) p.paint(curve([a(-3, -19.4), a(-1.4, -18.2), a(1.4, -18.2), a(3, -19.4), a(2.2, -16.4), a(0, -15.4 + long), a(-2.2, -16.4)]), ink, { tone: 0.5 });
  p.paint(curve([a(-2.2, -17.9), a(0, -18.6), a(2.2, -17.9), a(0, -18)]), ink, { tone: 0.4 });
};
function man(p, x, y, s, ink, { cap = INK.snow, kind = 'safa', sash = INK.rome, hair = INK.hair, long = 0, skin = INK.tan, tache = true, sword = false, ...more } = {}) {
  const a = at(x, y + (more.sit ? 6.4 * s : 0), s);
  if (sword) p.paint(curve([a(4.6, -9.6), a(8.6, -6), a(10.6, -1.6), a(6.4, -4.4), a(3.6, -8)]), INK.leather, { tone: 0.5 });
  person(p, x, y, s, ink, { skin, hat: hair, robe: true, legs: INK.cream, ...more, wear: () => { p.paint(limb(...a(-3.4, -10.9), 1 * s, ...a(3.4, -10.9), 1 * s), sash, { tone: 0.7 }); if (!more.back) p.paint(limb(...a(-2.6, -16.4), 0.5 * s, ...a(2.8, -11.4), 0.5 * s), sash, { tone: 0.5 }); more.wear?.(p); } });
  const yy = y + (more.sit ? 6.4 * s : 0);
  if (tache && !more.back) beard(p, x, yy, s, hair, long);
  if (cap) wrap(p, x, yy, s, cap, kind);
}
// 사리를 입은 여인. veil이면 자락을 머리에 덮는다
function woman(p, x, y, s, ink, { under = INK.yellow, veil = true, skin = INK.tan, hair = INK.hair, ...more } = {}) {
  const yy = y + (more.sit ? 6.4 * s : 0);
  const a = at(x, yy, s);
  const folds = (px, py) => (Math.abs(((px - x) / s + (py - y) / s * 0.3 + 60) % 1.7) < 0.36 ? -0.9 : 0.15);
  if (more.back) { person(p, x, y, s, ink, { skin, hat: veil ? ink : hair, robe: true, ...more }); if (!veil) p.paint(limb(...a(0, -19), 1 * s, ...a(0.6, -9), 0.7 * s), hair, { tone: 0.6 }); return; }
  if (veil) p.paint(curve([a(-5, -20), a(-4.2, -25), a(0, -27), a(4.2, -25), a(5, -20), a(5.6, -11), a(-5.6, -11)]), ink, { tone: 0.1, detail: folds });
  person(p, x, y, s, under, { skin, hat: hair, robe: true, ...more, wear: () => {
    p.paint(curve([a(2.6, -17), a(4, -15), a(3.6, -10.6), a(more.sit ? 4 : 5.3, more.sit ? -8 : -1), a(0, more.sit ? -7.4 : -0.3), a(more.sit ? -4 : -5.3, more.sit ? -8 : -1), a(-3.6, -10.4), a(-1, -11.6)]), ink, { tone: 0.5, detail: folds });
    p.paint(limb(...a(2.4, -16.6), 0.45 * s, ...a(-3.4, -10.6), 0.45 * s), INK.bronze, { tone: 1 });
    if (!more.sit) p.paint(limb(...a(-5, -1.2), 0.45 * s, ...a(5, -1.2), 0.45 * s), INK.bronze, { tone: 0.9 });
  } });
  if (veil) {
    for (const side of [-1, 1]) p.paint(curve([a(side * 2.2, -24.4), a(side * 4.6, -23.6), a(side * 5.2, -19), a(side * 4.8, -14.6), a(side * 3.3, -15.4), a(side * 3.7, -19.4), a(side * 3.2, -22.4)]), ink, { tone: 0.5, detail: folds });
    p.paint(curve([a(-4.4, -22.4), a(-3.4, -25.8), a(0, -27), a(3.4, -25.8), a(4.4, -22.4), a(2.4, -24.4), a(0, -25), a(-2.4, -24.4)]), ink, { tone: 0.8 });
  } else p.paint(ellipse(...a(2.8, -25.6), 2 * s, 1.8 * s), hair, { tone: 0.6 });
}
// 락슈미바이. dress는 girl 소녀, white 홀로 된 뒤의 흰 옷, red 싸움터의 붉은 옷
function rani(p, x, y, s, { dress = 'red', sword = false, ...more } = {}) {
  const a = at(x, y + (more.sit ? 6.4 * s : 0), s);
  if (dress === 'girl') woman(p, x, y, s, INK.rome, { under: INK.leaf, veil: false, ...more });
  else if (dress === 'bride') woman(p, x, y, s, INK.rome, { under: INK.yellow, ...more });
  else if (dress === 'white') woman(p, x, y, s, INK.snow, { under: INK.cream, ...more });
  else {
    if (sword) p.paint(curve([a(5, -10), a(9, -6.4), a(11, -1.4), a(6.8, -4.6), a(4, -8.4)]), INK.leather, { tone: 0.7 });
    person(p, x, y, s, INK.rome, { skin: INK.tan, robe: false, legs: INK.rome, boots: INK.leather, ...more, wear: () => {
      p.paint(curve([a(-3.6, -11), a(3.6, -11), a(4.8, -5), a(0, -4.2), a(-4.8, -5)]), INK.rome, { tone: 0.7, detail: (px) => (Math.abs(((px - x) / s + 40) % 1.7) < 0.35 ? -1 : 0.1) });
      p.paint(limb(...a(-3.4, -10.8), 0.9 * s, ...a(3.4, -10.8), 0.9 * s), INK.jhansi, { tone: 1 });
      if (!more.back) for (const dx of [-2, -1, 0, 1, 2]) p.paint(ellipse(...a(dx, -14.6 + Math.cos(dx * 0.7) * 1.2), 0.5 * s, 0.5 * s), INK.snow, { tone: 1.2 });
    } });
    wrap(p, x, y + (more.sit ? 6.4 * s : 0), s, INK.snow);
    if (!more.back) p.paint(ellipse(...a(0.6, -24.6), 0.9 * s, 1.1 * s), INK.bronze, { tone: 1.2 }).paint(limb(...a(0.8, -25.4), 0.5 * s, ...a(1.2, -29.4), 0.8 * s), INK.snow, { tone: 1 });
  }
  if (!more.back) for (const side of [-1, 1]) p.paint(ellipse(...a(side * 3.5, -18.3), 0.5 * s, 0.75 * s), INK.bronze, { tone: 1.4 });
}
// 다모다르
const boy = (p, x, y, s, more = {}) => { man(p, x, y, s, INK.leaf, { cap: null, tache: false, sash: INK.yellow, ...more }); const a = at(x, y + (more.sit ? 6.4 * s : 0), s); p.paint(curve([a(-3.8, -22.4), a(-3.2, -25.4), a(0, -26.6), a(3.2, -25.4), a(3.8, -22.4), a(0, -23.6)]), INK.yellow, { tone: 0.8 }); };
// 돌빛 옷의 영국군
function raj(p, x, y, s, { officer = false, coat = INK.raj, gun = !officer, ...more } = {}) {
  const a = at(x, y, s);
  if (gun) p.paint(limb(...a(5.4, -30), 0.5 * s, ...a(5.4, -4), 0.9 * s), INK.leather, { tone: 0.5 }).paint(limb(...a(5.4, -36), 0.35 * s, ...a(5.4, -30), 0.4 * s), INK.steel, { tone: 1 });
  if (!more.back) for (const side of [-1, 1]) p.paint(curve([a(side * 2.6, -23), a(side * 4.6, -21), a(side * 4.8, -16), a(side * 3, -16)]), INK.cream, { tone: -0.2 });
  person(p, x, y, s, coat, { robe: false, legs: INK.raj, boots: INK.black, hat: INK.leather, ...(gun ? { right: [5.2, -11.4] } : {}), ...more, wear: () => p.paint(limb(...a(-3, -16), 0.6 * s, ...a(3.4, -9.4), 0.6 * s), INK.leather, { tone: 0.6 }) });
  if (officer) p.paint(curve([a(-4, -23), a(-3.4, -26.6), a(0, -28.4), a(3.4, -26.6), a(4, -23)]), INK.cream, { tone: 0.8 }).paint(ellipse(...a(0, -22.9), 6.2 * s, 1.2 * s), INK.cream, { tone: 1.2 });
  else p.paint(curve([a(-4.1, -22), a(-4, -26), a(0, -27), a(4, -26), a(4.1, -22), a(0, -23)]), INK.cream, { tone: 0.7 }).paint(limb(...a(-3.4, -22.4), 0.5 * s, ...a(3.4, -22.4), 0.5 * s), INK.black, { tone: 1 });
}
// 말 탄 라니. child면 등에 아이를 업었다
function mounted(p, x, y, s, { child = false, ...more } = {}) {
  const a = at(x, y, s);
  rider(p, x, y, s, INK.rome, INK.silver, { skin: INK.tan, hat: INK.snow, saddle: INK.jhansi, ...more });
  p.paint(curve([a(-2.8, -22.4), a(-3.4, -25.4), a(-1, -28), a(2.6, -28), a(4.6, -25.8), a(4, -23.6), a(0.6, -24.8)]), INK.snow, { tone: 0.8, detail: wound(x, y, s) });
  p.paint(curve([a(-2.4, -25), a(-6.4, -25.8), a(-10.4, -23.4), a(-6.6, -22.4), a(-2.6, -22.6)]), INK.snow, { tone: 0.4 }).paint(ellipse(...a(2.6, -25.6), 0.8 * s, 1 * s), INK.bronze, { tone: 1.3 });
  if (child) {
    p.paint(curve([a(-7, -18), a(-3, -18.4), a(-2.6, -11.4), a(-6.8, -11)]), INK.leaf, { tone: 0.5 }).paint(ellipse(...a(-5.4, -19.4), 2.5 * s, 2.6 * s), INK.tan, { tone: 0.8 }).paint(ellipse(...a(-4.2, -19.2), 0.4 * s, 0.6 * s), INK.black, { tone: -2, edge: false });
    p.paint(curve([a(-8, -19.8), a(-7, -22.4), a(-4.6, -22.8), a(-2.8, -20.6), a(-5, -21)]), INK.yellow, { tone: 0.7 }).paint(limb(...a(-7, -14), 0.7 * s, ...a(1.6, -16), 0.6 * s), INK.yellow, { tone: 0.4 });
  }
}

// ---- 집과 물건

// 꽃잎처럼 굽이진 인도의 아치
const cusp = (x, y, w, h) => {
  const side = Array.from({ length: 25 }, (_, i) => { const k = i / 24; const r = 0.86 + 0.14 * Math.abs(Math.sin(k * Math.PI * 4)); return [w * Math.cos(k * Math.PI / 2) * r, h * (0.52 + 0.48 * (Math.sin(k * Math.PI / 2) * r + (k > 0.9 ? (k - 0.9) * 1.2 : 0)))]; });
  return shape([[x - w * 0.92, y], ...side.map(([a, b]) => [x - a, y - b]), ...side.reverse().slice(1).map(([a, b]) => [x + a, y - b]), [x + w * 0.92, y]], { round: 0 });
};
// 난간에 달린 작은 정자
function chhatri(p, x, y, s, ink = INK.adobe, tone = 0) {
  const a = at(x, y, s);
  for (const dx of [-5, 0, 5]) p.paint(limb(...a(dx, 0), 0.8 * s, ...a(dx, -9), 0.8 * s), ink, { tone: tone + (dx > 0 ? -0.3 : 0.3) });
  p.paint(shape([a(-7.6, -8.6), a(7.6, -8.6), a(6.4, -10.8), a(-6.4, -10.8)], { round: 0.1 }), ink, { tone: tone + 0.5 }).paint(curve([a(-5.6, -10.6), a(-5.4, -14), a(0, -18), a(5.4, -14), a(5.6, -10.6)]), ink, { tone: tone + 0.4 }).paint(limb(...a(0, -17.6), 0.6 * s, ...a(0, -20.6), 0.4 * s), INK.bronze, { tone: tone + 1 });
}
// 잔시 요새. 바위 언덕 위의 굵은 성벽과 둥근 보루
function fort(p, y, { tone = 0, ink = INK.adobe, broken = false, flag = INK.rome, s = 1 } = {}) {
  p.paint(curve([[-4, y + 34], [4, y + 10], [20, y - 1], [44, y - 5], [74, y - 2], [92, y + 9], [100, y + 34]]), INK.rock, { tone: tone - 0.7, detail: (a, b) => (cloud(a, b * 1.6, 7, 4) - 0.5) * 2.6 });
  p.paint(shape([[12, y], [14, y - 16 * s], [84, y - 16 * s], [86, y]], { round: 0 }), ink, { tone, detail: bricks });
  for (let x = 14; x < 84; x += 5) p.paint(curve([[x, y - 15 * s], [x, y - 18.4 * s], [x + 1.8, y - 20 * s], [x + 3.6, y - 18.4 * s], [x + 3.6, y - 15 * s]]), ink, { tone: tone + 0.4 });
  for (const [x, w] of [[16, 8], [48, 9], [80, 8]]) { p.paint(shape([[x - w, y + 3], [x - w * 0.86, y - 22 * s], [x + w * 0.86, y - 22 * s], [x + w, y + 3]], { round: 0.05 }), ink, { tone: tone + 0.2, detail: (a, b) => bricks(a, b) - Math.max(0, (a - x) / w) * 0.9 }); for (let i = -2; i <= 2; i += 1) p.paint(ellipse(x + i * w * 0.38, y - 23 * s, w * 0.17, 1.9 * s), ink, { tone: tone + 0.5 }); }
  p.paint(cusp(48, y + 3, 4.4, 14 * s), INK.black, { tone: 0.4 });
  chhatri(p, 30, y - 16 * s, 0.8 * s, ink, tone + 0.3); chhatri(p, 65, y - 16 * s, 0.8 * s, ink, tone + 0.1);
  if (flag) p.paint(limb(48, y - 22 * s, 0.7, 48, y - 40 * s, 0.6), INK.leather, { tone: 0.6 }).paint(curve([[48.6, y - 40 * s], [55, y - 41 * s], [62, y - 38 * s], [55, y - 35 * s], [48.6, y - 34 * s]]), flag, { tone: 0.6 });
  if (broken) { p.paint(shape([[56, y - 24 * s], [72, y - 24 * s], [70, y - 9 * s], [66, y - 6 * s], [62, y - 10 * s], [59, y - 7 * s]], { round: 0.1 }), INK.night, { tone: 1, edge: false }); for (const [x, dy, r] of [[58, 4, 2.6], [63, 6, 3.4], [69, 5, 2.8], [73, 8, 2.2]]) p.paint(ellipse(x, y + dy, r, r * 0.7), ink, { tone: tone + 0.3 }); }
}
// 궁전의 방. 색칠한 벽과 굽이진 아치
function chamber({ night = false, ink = INK.cream, outside = null, arches = [20, 48, 76], floor = INK.adobe, paint = INK.rome } = {}) {
  const p = new Pixels();
  p.paint(FULL, ink, { tone: night ? -1.7 : -0.3, detail: (x, y) => 1.2 - Math.hypot(x - 48, y - 40) / 30 });
  p.paint(flat(0, 0, SIZE, 8), paint, { tone: night ? -0.6 : 0.1, detail: (x, y) => (Math.hypot(((x + 60) % 8) - 4, y - 4) < 2 ? 2.4 : 0) }).paint(flat(0, 8, SIZE, 1.4), INK.bronze, { tone: night ? 0.2 : 0.8 });
  for (const x of arches) {
    p.paint(cusp(x, 62, 12.4, 49), paint, { tone: night ? -0.4 : 0.3 });
    p.paint(cusp(x, 62, 10.6, 45), outside ?? ink, { tone: outside ? (night ? 0.4 : 1.4) : night ? -2 : -0.9, detail: outside ? (a, b) => (b - 40) / 26 : undefined });
  }
  for (let i = 0; i + 1 < arches.length; i += 1) { const x = (arches[i] + arches[i + 1]) / 2; p.paint(limb(x, 24, 1.9, x, 62, 2.1), INK.cream, { tone: night ? -0.7 : 0.5 }).paint(flat(x - 3.4, 20, 6.8, 4), INK.bronze, { tone: night ? 0 : 0.6 }).paint(flat(x - 3.4, 61, 6.8, 4), INK.stone, { tone: night ? -0.6 : 0.3 }); }
  tiles(p, 64, floor, night ? -0.9 : 0.1);
  return p;
}
const rug = (p, y, half, ink = INK.rome, mid = 48) => p.paint(shape([[mid - half + 6, y], [mid + half - 6, y], [mid + half, y + 17], [mid - half, y + 17]], { round: 0 }), INK.bronze, { tone: 0.3 }).paint(shape([[mid - half + 8, y + 1.6], [mid + half - 8, y + 1.6], [mid + half - 3, y + 15.4], [mid - half + 3, y + 15.4]], { round: 0 }), ink, { tone: 0.2, detail: (x, b) => (Math.abs(((x - mid) / 6 + 40) % 1 - 0.5) + Math.abs((((b - y) / 6) % 1) - 0.5) < 0.24 ? 2 : 0) });
const bolster = (p, x, y, w, ink) => p.paint(limb(x - w, y - 4, 4, x + w, y - 4, 4), ink, { tone: 0.6 }).paint(ellipse(x - w, y - 4, 2.6, 3.8), INK.bronze, { tone: 0.6 }).paint(ellipse(x + w, y - 4, 2.6, 3.8), INK.bronze, { tone: 0.4 });
const diya = (p, x, y, s = 1) => { p.paint(curve([[x - 2.6 * s, y - 1.2 * s], [x + 2.6 * s, y - 1.2 * s], [x + 1.4 * s, y + 0.6 * s], [x - 1.4 * s, y + 0.6 * s]]), INK.terracotta, { tone: 0.6 }).paint(ellipse(x, y - 3 * s, 0.9 * s, 2 * s), INK.dawn, { tone: 2.6 }); };
const brass = (p, x, y, s) => { const a = at(x, y, s); p.paint(limb(...a(0, 0), 0.6 * s, ...a(0, -17), 0.6 * s), INK.bronze, { tone: 0.6 }).paint(ellipse(...a(0, 0), 4 * s, 1.4 * s), INK.bronze, { tone: 0.7 }).paint(ellipse(...a(0, -17), 3.4 * s, 1.2 * s), INK.bronze, { tone: 1 }); for (const dx of [-2.4, 0, 2.4]) p.paint(ellipse(...a(dx, -19.6), 0.8 * s, 1.9 * s), INK.dawn, { tone: 2.6 }); };
// 끈으로 묶은 필사본 더미
const books = (p, x, y, w, n, seed = 1) => { for (let i = 0; i < n; i += 1) { const one = [INK.rome, INK.yellow, INK.leaf, INK.pompey, INK.jhansi][Math.floor(noise(i, x, seed) * 5)]; const dx = (noise(i, 2, seed) - 0.5) * 1.6; p.paint(flat(x - w / 2 + dx, y - i * 2.6 - 2.6, w, 2.6), one, { tone: 0.3 }).paint(limb(x + dx, y - i * 2.6 - 2.6, 0.5, x + dx, y - i * 2.6, 0.5), INK.cream, { tone: 0.8 }); } };
const cannon = (p, x, y, s, side = 1) => {
  const a = (dx, dy) => [x + dx * s * side, y + dy * s];
  p.paint(limb(...a(-13, -1), 1.6 * s, ...a(1, -6), 2 * s), INK.leather, { tone: 0.3 }).paint(limb(...a(-7, -8), 3 * s, ...a(15, -12), 2.1 * s), INK.bronze, { tone: 0.6 }).paint(limb(...a(14.4, -14), 1.1 * s, ...a(15, -10), 1.1 * s), INK.bronze, { tone: 1 });
  p.paint(ellipse(...a(0, -5), 5.6 * s, 5.6 * s), INK.leather, { tone: 0.6 }).paint(ellipse(...a(0, -5), 4.2 * s, 4.2 * s), INK.black, { tone: 0.2 }); for (let i = 0; i < 4; i += 1) { const [c, d] = [Math.cos(i * 0.785) * 4.6, Math.sin(i * 0.785) * 4.6]; p.paint(limb(...a(-c, -5 - d), 0.5 * s, ...a(c, -5 + d), 0.5 * s), INK.leather, { tone: 0.9, edge: false }); } p.paint(ellipse(...a(0, -5), 1.4 * s, 1.4 * s), INK.iron, { tone: 0.9 });
};
const canopy = (p, x, y, s, ink, tone = 0.2) => { const a = at(x, y, s); p.paint(shape([a(-15, 0), a(-12, -12), a(0, -20), a(12, -12), a(15, 0)], { round: 0.15 }), ink, { tone, detail: (px) => (Math.floor((px - x) / s / 3 + 40) % 2 ? 0.6 : -0.5) }).paint(shape([a(-3.4, 0), a(0, -12), a(3.4, 0)], { round: 0.1 }), INK.black, { tone: 0.4 }).paint(shape([a(0, -20), a(0, -26), a(6, -24)], { round: 0.1 }), INK.rome, { tone: 0.6 }).paint(limb(...a(0, -19), 0.4 * s, ...a(0, -26), 0.4 * s), INK.leather, { tone: 0.6 }); };
// 가지에서 뿌리를 늘어뜨린 큰 반얀나무
function banyan(p, x, y, s, tone = 0) {
  const a = at(x, y, s);
  for (const [dx, w] of [[-13, 0.9], [-8, 1.2], [8, 1.2], [14, 0.9], [19, 0.7], [-18, 0.7]]) p.paint(limb(...a(dx, -30), w * s, ...a(dx + 0.8, 0), w * 0.8 * s), INK.leather, { tone: tone - 0.3 });
  p.paint(curve([a(-7, 1), a(-4, -8), a(-5, -20), a(-14, -34), a(-2, -30), a(0, -38), a(3, -30), a(15, -35), a(5, -19), a(4, -8), a(8, 1), a(2, -1), a(-2, -1)]), INK.leather, { tone: tone + 0.2, detail: (px, py) => (Math.abs(((px - x) / s + Math.sin(py * 0.4) + 40) % 2.2) < 0.4 ? -1 : 0.1) });
  for (const [dx, dy, r] of [[-22, -34, 9], [22, -35, 9], [-12, -42, 11], [12, -43, 11], [0, -48, 12], [-28, -40, 6], [28, -41, 6]]) p.paint(ellipse(...a(dx, dy), r * 1.15 * s, r * 0.72 * s), INK.leaf, { tone: tone + (dy < -41 ? 0.4 : 0), detail: (px, py) => (cloud(px * 3, py * 3, 4, 3) - 0.5) * 3 });
}
const marigolds = (p, x1, y1, x2, y2, sag, n = 14) => { for (let i = 0; i <= n; i += 1) { const t = i / n; p.paint(ellipse(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag, 1.3, 1.3), i % 3 ? INK.jhansi : INK.yellow, { tone: 1 }); } };
const embers = (p, n, seed, top = 10, bottom = 70) => { for (let i = 0; i < n; i += 1) p.paint(ellipse(noise(i, 1, seed) * SIZE, top + noise(i, 2, seed) * (bottom - top), 0.5, 0.5), INK.jin, { tone: 2, edge: false }); };
const burned = (p) => { for (const [x, y, r] of [[14, 92, 5], [82, 90, 6], [40, 94, 4]]) p.paint(ellipse(x, y, r, r * 0.4), INK.black, { tone: 0.6, edge: false, contrast: 0.6 }); };

export const LAKSHMIBAI = {
  // 바라나시의 강가 계단과 등불을 띄운 배
  manikarnikaGhat() {
    const p = dusk();
    sun(p, 74, 30, 7);
    for (const [x, w, h, k] of [[4, 20, 30, 0], [24, 16, 24, 1], [62, 14, 20, 0], [80, 20, 28, 1]]) { p.paint(flat(x, 54 - h, w, h), k ? INK.adobe : INK.sand, { tone: -0.3, detail: bricks }); for (let i = 3; i < w - 4; i += 6) for (let j = 5; j < h - 4; j += 9) p.paint(cusp(x + i + 1.5, 54 - h + j + 6, 1.6, 6), INK.leather, { tone: -0.9 }); chhatri(p, x + w / 2, 54 - h, 0.62, INK.sand, 0); }
    // 뾰족한 신전 탑
    p.paint(curve([[42, 54], [42.6, 34], [45, 20], [50, 7], [55, 20], [57.4, 34], [58, 54]]), INK.terracotta, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : Math.abs(x - 50) % 4 < 0.6 ? -0.7 : 0.2) }).paint(ellipse(50, 7, 2.6, 1.6), INK.bronze, { tone: 1 }).paint(limb(50, 6, 0.6, 50, 0, 0.5), INK.leather).paint(shape([[50.4, 0], [57, 2], [50.4, 4.4]], { round: 0.1 }), INK.jhansi, { tone: 1 });
    for (let i = 0; i < 6; i += 1) p.paint(flat(0, 54 + i * 3, SIZE, 3.2), INK.stone, { tone: 0.5 - i * 0.12, detail: (x, y) => (y % 3 < 0.7 ? 0.8 : x % 13 < 0.6 ? -0.7 : 0) });
    waves(p, INK.water, 72, -0.2);
    glitter(p, 74, 74);
    p.paint(curve([[4, 80], [10, 85], [30, 85], [38, 78], [32, 90], [10, 90]]), INK.leather, { tone: 0.3 });
    man(p, 20, 86, 0.62, INK.cream, { cap: INK.rome, left: [-6, -12] }); p.paint(limb(13, 58, 0.6, 18, 90, 0.7), INK.leather, { tone: 0.8 });
    for (const [x, y] of [[44, 80], [54, 87], [83, 82], [90, 90]]) { p.paint(ellipse(x, y, 3.4, 1.2), INK.leaf, { tone: 0.4 }); diya(p, x, y - 0.6, 0.8); }
    man(p, 72, 73, 0.86, INK.cream, { cap: INK.snow, kind: 'pagdi' });
    rani(p, 57, 74, 0.72, { dress: 'girl', pose: 'point', look: -0.8 });
    return p;
  },
  // 산스크리트 필사본이 가득한 잔시의 서고
  jhansiLibrary() {
    const p = chamber({ arches: [48], outside: INK.far, paint: INK.pompey });
    p.paint(flat(38, 46, 20, 16), INK.leaf, { tone: 0.1, detail: (x, y) => (cloud(x * 2, y * 2, 4, 3) - 0.5) * 2 }); chhatri(p, 48, 50, 0.7, INK.cream, 0.4);
    for (const x0 of [0, 64]) { p.paint(flat(x0, 14, 32, 50), INK.leather, { tone: -0.5 }); for (let r = 0; r < 4; r += 1) { p.paint(flat(x0, 24.6 + r * 12.4, 32, 1.8), INK.leather, { tone: 0.7 }); for (let c = 0; c < 3; c += 1) books(p, x0 + 5.6 + c * 10.4, 24.6 + r * 12.4, 8.6, 2 + Math.floor(noise(c, r + x0, 5) * 2), r * 3 + c + x0); } }
    rug(p, 74, 40);
    // 책 받침대에 펼친 필사본
    p.paint(limb(40, 90, 0.9, 54, 78, 0.9), INK.leather, { tone: 0.6 }).paint(limb(54, 90, 0.9, 40, 78, 0.9), INK.leather, { tone: 0.8 }).paint(shape([[33, 75], [47, 79], [61, 75], [61, 79], [47, 83], [33, 79]], { round: 0.05 }), INK.cream, { tone: 1, detail: (x, y) => (Math.floor((y + Math.abs(x - 47) * 0.26) * 1.4) % 2 === 0 && Math.abs(x - 47) > 1.6 ? -1.5 : 0.1) });
    man(p, 25, 91, 1.05, INK.pompey, { cap: INK.rome, kind: 'pagdi', hair: INK.silver, sash: INK.bronze, sit: false, right: [6.6, -11] });
    rani(p, 70, 91, 1, { dress: 'bride', left: [-6.6, -11], look: -0.8 });
    man(p, 89, 80, 0.72, INK.cream, { cap: INK.cream, kind: 'pagdi', hair: INK.snow, long: 2.4, right: [3, -10] }); books(p, 87, 75, 8, 3, 4);
    return p;
  },
  // 병상의 왕과 다섯 살 양아들
  adoptionDay() {
    const p = chamber({ night: true, outside: INK.night, paint: INK.rome });
    brass(p, 8, 74, 1); brass(p, 88, 74, 1);
    p.paint(flat(22, 68, 54, 8), INK.leather, { tone: 0.3, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) }); for (const x of [24, 74]) p.paint(limb(x, 76, 1.8, x, 84, 1.4), INK.bronze, { tone: 0.5 }).paint(limb(x, 68, 1.2, x, 40, 1), INK.bronze, { tone: 0.6 });
    p.paint(shape([[20, 40], [26, 33], [72, 33], [78, 40]], { round: 0.1 }), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? 1.6 : 0) }); marigolds(p, 22, 41, 76, 41, 3, 20);
    p.paint(limb(30, 66, 4, 38, 65, 4), INK.snow, { tone: 0.6 }).paint(curve([[36, 64], [46, 59], [66, 61], [74, 66], [74, 70], [36, 70]]), INK.pompey, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.6) % 9 === 0 ? 1.6 : 0) });
    sleeper(p, 34, 60, 5, { skin: INK.tan, hat: INK.silver }); p.paint(limb(44, 62, 1.6, 55, 60, 1.3), INK.snow, { tone: 0.8 }).paint(ellipse(57, 60, 1.6, 1.5), INK.tan, { tone: 0.6 });
    boy(p, 61, 80, 0.62, { left: [-5.4, -21] });
    rani(p, 76, 91, 1, { dress: 'bride', left: [-7.4, -13], look: -0.8 });
    raj(p, 16, 92, 0.98, { coat: INK.britain, officer: true, right: [4, -12], left: [-1, -12] }); p.paint(shape([[14, 78], [22, 77], [22.6, 83], [14.6, 84]], { round: 0.05 }), INK.cream, { tone: 1 });
    man(p, 38, 93, 0.86, INK.cream, { back: true, cap: INK.rome, kind: 'pagdi' }); man(p, 52, 94, 0.86, INK.sand, { back: true, cap: INK.snow, kind: 'pagdi' });
    return p;
  },
  // 발을 사이에 둔 만남
  curtainAudience() {
    const p = chamber({ outside: INK.dawn, paint: INK.leaf, arches: [18, 78] });
    p.paint(cusp(48, 66, 17, 58), INK.leaf, { tone: 0.3 }).paint(cusp(48, 66, 15, 54), INK.leather, { tone: -1.1 });
    rug(p, 72, 42, INK.pompey);
    bolster(p, 49, 71, 10, INK.jhansi); rani(p, 48, 69, 0.96, { dress: 'white', sit: true, look: 0.4 });
    boy(p, 36.6, 73, 0.56);
    // 반쯤 걷힌 발
    p.paint(shape([[32, 14], [64, 14], [64, 40], [59, 34], [48, 31], [37, 34], [32, 40]], { round: 0.1 }), INK.bamboo, { tone: 0.4, detail: (x, y) => (Math.floor(y * 1.2) % 2 === 0 ? -1 : 0.3) }).paint(limb(32, 14, 1.4, 64, 14, 1.4), INK.bronze, { tone: 0.9 });
    for (const [x, d] of [[33, -1], [63, 1]]) p.paint(curve([[x - 2, 14], [x + 2, 14], [x + 3 + d, 40], [x + 1 + d * 2, 66], [x - 3 + d * 2, 66], [x - 3, 40]]), INK.rome, { tone: 0.3, detail: (a) => (Math.floor(a) % 2 === 0 ? -0.8 : 0.3) });
    person(p, 78, 92, 1.1, INK.leather, { hat: INK.leather, robe: false, legs: INK.cream, boots: INK.black, left: [-6, -13], look: -0.8 }); p.paint(shape([[66, 76], [74, 75], [75, 81], [67, 82.4]], { round: 0.05 }), INK.cream, { tone: 1, detail: (x, y) => (Math.floor(y * 1.6) % 2 ? -1.2 : 0) });
    p.paint(ellipse(90, 92, 5, 1.6), INK.black, { tone: 0.8 }).paint(flat(87, 84, 6, 8), INK.black, { tone: 1 });
    man(p, 15, 92, 1.04, INK.cream, { cap: INK.yellow, kind: 'pagdi', look: 0.8 });
    return p;
  },
  // 새벽에 말을 달리는 라니
  morningRide() {
    const p = dusk();
    sun(p, 22, 34, 8);
    ridge(p, INK.far, 50, 12, 4, 0.4);
    p.paint(flat(50, 38, 46, 18), INK.adobe, { tone: -0.5, detail: bricks }); for (const x of [56, 70, 84]) chhatri(p, x, 38, 0.66, INK.adobe, -0.2); for (const x of [56, 66, 76, 86]) p.paint(cusp(x, 52, 2.6, 9), INK.black, { tone: 0.4 });
    earth(p, 54, INK.grass, -0.3); p.paint(curve([[-4, 100], [-4, 84], [30, 72], [100, 66], [100, 82], [60, 100]]), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 8, 3) - 0.5) * 1.6 });
    palm(p, 8, 64, 0.8); palm(p, 91, 62, 0.7);
    rider(p, 72, 74, 0.72, INK.leaf, INK.ginger, { skin: INK.tan, hat: INK.leaf });
    mounted(p, 42, 90, 1.35);
    for (const [x, y, r] of [[14, 90, 4], [8, 86, 3], [20, 93, 3]]) p.paint(ellipse(x, y, r * 1.5, r * 0.8), INK.sand, { tone: 0.8, edge: false, contrast: 0.6 });
    return p;
  },
  // 문이 열린 요새. 사람은 없고 남겨진 물건만 있다
  fortGate() {
    const p = sky(INK.roof, (y) => 0.4 + y / 40);
    p.paint(FULL, INK.adobe, { tone: -0.5, detail: bricks });
    p.paint(flat(0, 0, SIZE, 10), INK.roof, { tone: 0.6 }); for (let x = 0; x < 96; x += 9) p.paint(curve([[x, 14], [x, 6], [x + 3.4, 2], [x + 6.8, 6], [x + 6.8, 14]]), INK.adobe, { tone: 0 });
    for (const x of [10, 86]) p.paint(shape([[x - 13, 80], [x - 11, 12], [x + 11, 12], [x + 13, 80]], { round: 0 }), INK.adobe, { tone: -0.1, detail: (a, b) => bricks(a, b) - Math.max(0, (a - x) / 13) });
    p.paint(cusp(48, 80, 21, 62), INK.sand, { tone: 0 }).paint(cusp(48, 80, 18, 56), INK.dawn, { tone: 0.6, detail: (x, y) => (y - 50) / 24 });
    p.paint(curve([[31, 74], [40, 66], [56, 68], [65, 73], [65, 81], [31, 81]]), INK.leaf, { tone: -0.7 }); for (const x of [38, 57]) p.paint(limb(x, 70, 0.9, x, 58, 0.7), INK.leather, { tone: -0.4 }).paint(ellipse(x, 55, 6, 5), INK.leaf, { tone: -0.5, detail: (a, b) => (cloud(a * 3, b * 3, 4, 3) - 0.5) * 3 });
    earth(p, 78, INK.sand, -0.5); p.paint(shape([[34, 78], [62, 78], [80, 98], [16, 98]], { round: 0 }), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 1.6 });
    // 못을 박은 두 문짝
    for (const side of [-1, 1]) { const f = (d) => 48 + side * d; p.paint(shape([[f(18), 34], [f(30), 28], [f(30), 90], [f(18), 80]], { round: 0 }), INK.leather, { tone: side < 0 ? 0.2 : -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) }); for (let i = 0; i < 6; i += 1) for (const d of [21, 26]) p.paint(ellipse(f(d), 40 + i * 7.6, 0.9, 0.9), INK.iron, { tone: 1 }); }
    // 떨어진 모자와 인형, 흩어진 신
    p.paint(ellipse(38, 88, 6, 1.9), INK.bamboo, { tone: 0.8 }).paint(ellipse(38, 86.4, 3.2, 2), INK.bamboo, { tone: 1 }).paint(limb(35, 87, 0.5, 41, 87, 0.5), INK.kemet, { tone: 0.8 });
    p.paint(limb(56, 91, 1.5, 61, 90, 1.6), INK.cream, { tone: 0.6 }).paint(ellipse(63.4, 89.6, 1.8, 1.7), INK.pale, { tone: 0.8 }).paint(curve([[62.6, 88], [65.6, 88], [65.6, 91]]), INK.leather, { tone: 0.5 }); for (const [x, y] of [[48, 85], [51, 94]]) p.paint(ellipse(x, y, 1.8, 0.9), INK.black, { tone: 1 });
    return p;
  },
  // 대포를 부어 만드는 마당
  cannonFoundry() {
    const p = dusk();
    fort(p, 42, { tone: -0.5, s: 0.8 });
    earth(p, 58, INK.sand, -0.3);
    p.paint(curve([[2, 80], [4, 62], [12, 54], [22, 54], [30, 62], [32, 80]]), INK.terracotta, { tone: 0, detail: bricks }).paint(cusp(17, 80, 7, 15), INK.black, { tone: 0 }); flame(p, 17, 80, 0.62); smoke(p, 17, 54, 0.7);
    p.paint(shape([[30, 74], [66, 84], [65, 88], [29, 78]], { round: 0.1 }), INK.leather, { tone: 0.2 }).paint(limb(32, 75, 1, 64, 85, 1.2), INK.jin, { tone: 2.2 });
    p.paint(shape([[60, 82], [80, 82], [83, 94], [57, 94]], { round: 0.1 }), INK.sand, { tone: -0.6 }).paint(ellipse(70, 83, 8, 2.4), INK.jin, { tone: 1.8 }).paint(ellipse(70, 83, 5.4, 1.4), INK.dawn, { tone: 2.6, edge: false });
    man(p, 42, 74, 0.82, INK.cream, { cap: INK.yellow, right: [6.4, -9] }); p.paint(limb(47, 65, 0.7, 60, 82, 0.7), INK.iron, { tone: 0.8 });
    cannon(p, 82, 78, 0.8, -1);
    rani(p, 50, 93, 1.02, { dress: 'red', pose: 'point', sword: true }); man(p, 32, 94, 0.98, INK.snow, { cap: INK.jhansi, sash: INK.jhansi, look: 0.8, sword: true });
    embers(p, 24, 5, 40, 80);
    return p;
  },
  // 등불 아래 편지를 두고 갈라진 신하들
  marchCouncil() {
    const p = chamber({ night: true, outside: INK.night, paint: INK.jhansi });
    for (const [x, y] of [[14, 44], [23, 47], [72, 45], [81, 47], [44, 50], [52, 49]]) p.paint(ellipse(x, y, 1, 1.5), INK.dawn, { tone: 2 });
    brass(p, 8, 72, 0.9); brass(p, 88, 72, 0.9);
    rug(p, 72, 46);
    bolster(p, 48, 72, 11, INK.pompey); rani(p, 48, 70, 1, { dress: 'white', sit: true, left: [-3, -9], right: [4.6, -8] });
    p.paint(flat(37, 77, 22, 3), INK.leather, { tone: 0.7 }).paint(flat(38, 80, 2, 5), INK.leather, { tone: 0.2 }).paint(flat(56, 80, 2, 5), INK.leather, { tone: 0.2 }); p.paint(shape([[40, 75.4], [51, 74.8], [52, 77.6], [40.6, 78]], { round: 0.05 }), INK.cream, { tone: 1.2, detail: (x, y) => (Math.floor(y * 1.8) % 2 && x < 48 ? -1.6 : 0) }).paint(limb(50, 76, 0.4, 55, 69, 0.3), INK.cream, { tone: 1 }); diya(p, 56, 77, 0.9);
    man(p, 22, 80, 0.96, INK.snow, { cap: INK.yellow, kind: 'pagdi', sit: true, look: 0.8, left: [-6, -10], right: [5, -9] }); man(p, 14, 93, 1, INK.sand, { cap: INK.snow, kind: 'pagdi', hair: INK.silver, sit: true, look: 0.8 });
    man(p, 75, 80, 0.96, INK.cream, { cap: INK.snow, kind: 'pagdi', hair: INK.silver, sit: true, look: -0.8 }); man(p, 83, 93, 1, INK.snow, { cap: INK.rome, kind: 'pagdi', look: -0.8, left: [-6, -19], sash: INK.leaf });
    return p;
  },
  // 베트와강 언덕의 큰 불과 성벽의 사람들
  betwaNight() {
    const p = starry();
    ridge(p, INK.night, 48, 14, 5, 0.9);
    glow(p, 66, 34, 17); flame(p, 66, 40, 0.9);
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(4 + noise(i, 1, 8) * 88, 44 + noise(i, 2, 8) * 9, 0.7, 0.9), INK.dawn, { tone: 2 });
    p.paint(curve([[-4, 60], [30, 53], [60, 57], [100, 52], [100, 58], [58, 63], [28, 59], [-4, 66]]), INK.water, { tone: -0.3 }); for (let i = 0; i < 9; i += 1) p.dot(INK.dawn, 3, 58 + noise(i, 4, 2) * 18, 55 + noise(i, 5, 2) * 5, 2, 0.8);
    p.paint(flat(0, 72, SIZE, 24), INK.adobe, { tone: -1, detail: bricks }); for (let x = 0; x < 96; x += 12) p.paint(curve([[x, 74], [x, 65], [x + 4, 60], [x + 8, 65], [x + 8, 74]]), INK.adobe, { tone: -0.7 });
    tiles(p, 82, INK.adobe, -1);
    cannon(p, 20, 90, 1, 1); p.paint(limb(36, 91, 2.6, 49, 91, 2.4), INK.cream, { tone: 0.1 }).paint(ellipse(35, 89.4, 3, 2.8), INK.mahogany, { tone: 0.5 }).paint(curve([[31, 90], [31.4, 86.4], [35.6, 85.6], [37.6, 87]]), INK.leaf, { tone: 0.6 }).paint(ellipse(42, 88.6, 1.6, 1.4), INK.bronze, { tone: 1.4 });
    kneeler(p, 52, 90, 0.8, INK.yellow, { side: -1, hat: INK.hair, skin: INK.tan });
    rani(p, 67, 92, 1.06, { dress: 'red', back: true }); woman(p, 84, 91, 0.94, INK.rome, { left: [-6.6, -19], look: -0.8 });
    return p;
  },
  // 요새의 탑에서 본 불타는 도시
  towerWindow() {
    const p = new Pixels();
    p.paint(FULL, INK.adobe, { tone: -1.5, detail: (x, y) => bricks(x, y) + 0.9 - Math.hypot(x - 50, y - 40) / 34 });
    p.paint(cusp(52, 66, 27, 60), INK.sand, { tone: -0.7 }); p.paint(cusp(52, 66, 24, 54), INK.night, { tone: 0.6, detail: (x, y) => (y - 34) / 12 });
    for (const [x, y, w, h] of [[34, 62, 8, 10], [43, 64, 9, 15], [53, 63, 8, 9], [62, 64, 9, 13], [71, 63, 5, 8]]) p.paint(flat(x - 3, y - h, w, h + 2), INK.leather, { tone: -1, detail: bricks });
    for (const [x, y, s] of [[37, 54, 0.4], [46, 51, 0.72], [59, 56, 0.4], [67, 53, 0.5]]) flame(p, x, y, s); smoke(p, 47, 36, 0.62, -0.9); embers(p, 30, 4, 18, 60);
    tiles(p, 66, INK.adobe, -1);
    // 화약통
    for (const [x, y, s] of [[12, 82, 1], [24, 86, 1.1], [15, 95, 1.2]]) { p.paint(shape([[x - 5 * s, y - 13 * s], [x + 5 * s, y - 13 * s], [x + 6 * s, y - 6 * s], [x + 5 * s, y], [x - 5 * s, y], [x - 6 * s, y - 6 * s]], { round: 0.3 }), INK.leather, { tone: -0.1, detail: (a) => (Math.floor(a) % 3 === 0 ? -0.8 : 0.1) }); for (const dy of [-10.4, -2.6]) p.paint(limb(x - 5.4 * s, y + dy * s, 0.7 * s, x + 5.4 * s, y + dy * s, 0.7 * s), INK.iron, { tone: 0.6 }); }
    rani(p, 52, 90, 1.12, { dress: 'red', back: true, sword: true }); boy(p, 66, 91, 0.64, { left: [-6, -13], look: -0.8 });
    man(p, 84, 93, 1.06, INK.kemet, { cap: INK.kemet, sash: INK.snow, skin: INK.skin, long: 3, look: -0.8 });
    return p;
  },
  // 지붕이 무너진 서고. 책 세 권을 품은 노인
  burnedLibrary() {
    const p = sky(INK.roof, (y) => 1 + y / 40);
    smoke(p, 66, 40, 1, -0.5);
    for (const x0 of [0, 64]) { p.paint(shape(x0 ? [[64, 22], [74, 12], [84, 18], [96, 8], [96, 68], [64, 68]] : [[0, 12], [12, 8], [20, 20], [32, 28], [32, 68], [0, 68]], { round: 0 }), INK.leather, { tone: -1.1, detail: (x, y) => (cloud(x, y, 7, 2) - 0.5) * 2 }); for (let r = 0; r < 3; r += 1) p.paint(limb(x0 + 1, 36 + r * 12, 1, x0 + 31, 37 + r * 12 + (r === 1 ? 5 : 0), 1), INK.black, { tone: 1 }); }
    p.paint(cusp(48, 68, 15, 54), INK.cream, { tone: -1 }).paint(cusp(48, 68, 12.4, 48), INK.far, { tone: 0.4 });
    earth(p, 66, INK.stone, -0.9); burned(p);
    p.paint(limb(4, 60, 1.8, 44, 82, 1.5), INK.black, { tone: 1 }).paint(limb(92, 54, 1.8, 66, 80, 1.5), INK.black, { tone: 1 });
    for (let i = 0; i < 26; i += 1) { const [x, y, a] = [8 + noise(i, 1, 9) * 80, 72 + noise(i, 2, 9) * 21, noise(i, 3, 9) * 180]; p.paint(ellipse(x, y, 2.6, 1, a), i % 3 ? INK.cream : INK.black, { tone: i % 3 ? 0.4 : 0.8 }); }
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(20 + noise(i, 5, 3) * 60, 20 + noise(i, 6, 3) * 40, 1.4, 0.7, i * 40), i % 2 ? INK.cream : INK.iron, { tone: 0.8 });
    man(p, 48, 92, 1.2, INK.cream, { cap: INK.cream, kind: 'pagdi', hair: INK.snow, skin: INK.mahogany, long: 3, left: [-2.4, -9], right: [2.6, -8.6], look: 0 });
    for (const [dy, one] of [[0, INK.rome], [-3, INK.yellow], [-6, INK.leaf]]) p.paint(flat(41.6, 80.6 + dy, 13, 2.8), one, { tone: 0.6 }); for (const side of [-1, 1]) p.paint(ellipse(48 + side * 6, 82, 1.6, 1.8), INK.mahogany, { tone: 0.8 });
    return p;
  },
  // 칼피로 가는 길의 우물
  kalpiWell() {
    const p = sky(INK.yellow, (y) => 1.4 + y / 34);
    glow(p, 48, 14, 22, INK.cream); p.paint(ellipse(48, 14, 8, 8), INK.cream, { tone: 2.4, edge: false });
    ridge(p, INK.sand, 46, 7, 4, -0.2);
    earth(p, 48, INK.sand, 0.4); for (let i = 0; i < 9; i += 1) { const [x, y] = [noise(i, 1, 4) * 90, 56 + noise(i, 2, 4) * 34]; p.line(INK.leather, 2, x, y, x + 5, y + 2, 1).line(INK.leather, 2, x + 5, y + 2, x + 8, y - 1, 1); }
    for (const x of [14, 24, 76, 86]) man(p, x, 58 + (x % 7), 0.42, INK.cream, { cap: x % 4 ? INK.rome : INK.yellow, spear: true });
    // 두레박을 건 우물
    p.paint(limb(33, 74, 1.4, 33, 42, 1.3), INK.leather, { tone: 0.4 }).paint(limb(63, 74, 1.4, 63, 42, 1.3), INK.leather, { tone: 0.2 }).paint(limb(30, 43, 1.4, 66, 43, 1.4), INK.leather, { tone: 0.7 }).paint(ellipse(48, 44, 3, 3), INK.leather, { tone: 0.8 }).paint(limb(48, 46, 0.4, 48, 66, 0.4), INK.sand, { tone: 0.8 });
    p.paint(ellipse(48, 72, 20, 7), INK.stone, { tone: 0.5, detail: bricks }).paint(ellipse(48, 70.6, 15, 4.6), INK.black, { tone: 0.6 }); p.paint(curve([[44, 62], [52, 62], [51, 69], [45, 69]]), INK.leather, { tone: 0.6 }); p.paint(shape([[28, 72], [68, 72], [66, 84], [30, 84]], { round: 0.2 }), INK.stone, { tone: 0, detail: bricks });
    rani(p, 26, 92, 1.04, { dress: 'red', right: [6.6, -12], look: 0.8 }); p.paint(curve([[31, 77], [38, 77], [36.6, 81.6], [32.4, 81.6]]), INK.bronze, { tone: 0.9 }).paint(ellipse(34.5, 77.4, 2.8, 0.8), INK.water, { tone: 1.6 });
    crouch(p, 44, 92, 0.76, INK.cream, { side: 1, low: false, skin: INK.tan, hat: INK.yellow }); man(p, 73, 91, 1, INK.rome, { cap: INK.rome, kind: 'pagdi', sash: INK.bronze, look: -0.8 }); man(p, 87, 92, 0.98, INK.snow, { cap: INK.snow, kind: 'pagdi', sash: INK.jhansi, look: -0.8, left: [-6, -13] });
    return p;
  },
  // 반얀나무 아래의 회의
  gopalpurTrees() {
    const p = dusk();
    ridge(p, INK.far, 52, 10, 6, 0);
    // 멀리 보이는 괄리오르의 바위 언덕
    p.paint(curve([[54, 64], [60, 48], [66, 40], [92, 38], [104, 42], [104, 64]]), INK.rock, { tone: -0.4, detail: (x, y) => (cloud(x, y * 0.5, 6, 4) - 0.5) * 2.4 }).paint(flat(68, 33, 28, 6), INK.sand, { tone: -0.3, detail: bricks }); for (const x of [72, 82, 92]) chhatri(p, x, 34, 0.42, INK.sand, -0.1);
    earth(p, 54, INK.grass, -0.8);
    banyan(p, 40, 66, 1.12, -0.2);
    p.paint(shape([[22, 78], [74, 75], [82, 92], [16, 94]], { round: 0.1 }), INK.cream, { tone: 0.3 }).paint(curve([[24, 90], [36, 84], [46, 88], [60, 80], [76, 82]]), INK.water, { tone: 0.6, edge: false, clip: (x, y) => Math.abs(y - (90 - (x - 24) * 0.17 + Math.sin(x * 0.3) * 2)) < 0.9 }); for (const [x, y, one] of [[34, 87, INK.rome], [56, 80, INK.leaf], [68, 86, INK.rome], [46, 81, INK.leather]]) p.paint(ellipse(x, y, 1.4, 1), one, { tone: 0.8 });
    rani(p, 29, 80, 0.98, { dress: 'red', sit: true, look: 0.8, right: [7, -7] }); man(p, 49, 76, 0.94, INK.rome, { cap: INK.rome, kind: 'pagdi', sit: true, sash: INK.bronze }); man(p, 69, 80, 0.98, INK.snow, { cap: INK.snow, kind: 'pagdi', sash: INK.jhansi, look: -0.8, left: [-7.4, -14], sit: true });
    man(p, 87, 90, 0.96, INK.pompey, { cap: INK.pompey, sash: INK.snow, look: -0.8, long: 1 }); man(p, 10, 90, 0.96, INK.britain, { cap: null, legs: INK.snow, robe: false, look: 0.8 });
    diya(p, 60, 92, 1.1);
    return p;
  },
  // 괄리오르의 정원에 친 진
  phoolBagh() {
    const p = starry();
    moon(p, 18, 16, 6);
    p.paint(curve([[24, 52], [30, 33], [44, 28], [80, 27], [96, 32], [100, 54]]), INK.rock, { tone: -0.9, detail: (x, y) => (cloud(x, y * 0.5, 6, 4) - 0.5) * 2.4 }).paint(flat(40, 20, 44, 9), INK.sand, { tone: -0.6, detail: bricks }); for (const x of [44, 56, 68, 80]) chhatri(p, x, 21, 0.56, INK.sand, -0.3); for (let x = 43; x < 84; x += 6) p.dot(INK.dawn, 3, x, 23, 1.6, 2.4);
    earth(p, 52, INK.grass, -1.1);
    for (let i = 0; i < 34; i += 1) { const y = 58 + noise(i, 2, 7) * 34; p.paint(ellipse(noise(i, 1, 7) * 96, y, 0.6 + (y - 56) / 34, 0.6 + (y - 56) / 40), [INK.rome, INK.yellow, INK.snow, INK.xia][i % 4], { tone: 0.4 }); }
    canopy(p, 16, 72, 0.9, INK.jhansi); canopy(p, 40, 64, 0.62, INK.cream, -0.3); canopy(p, 84, 70, 0.8, INK.rome, 0);
    p.paint(ellipse(58, 86, 9, 2.6), INK.leather, { tone: -0.6, edge: false }); flame(p, 58, 86, 0.62);
    rani(p, 40, 91, 1.02, { dress: 'red', sit: true, look: 0.8 }); boy(p, 27, 92, 0.72, { sit: true, look: 0.8 }); woman(p, 75, 90, 0.96, INK.kemet, { left: [-6.6, -12], look: -0.8 }); p.paint(ellipse(68, 78, 3.4, 1), INK.bronze, { tone: 0.8 }).paint(ellipse(68, 77, 2.4, 1), INK.sand, { tone: 1 });
    man(p, 90, 92, 0.92, INK.snow, { cap: INK.rome, kind: 'pagdi', spear: true, look: -0.8 });
    return p;
  },
  // 담 너머 큰 나무들 아래의 불
  gardenPyre() {
    const p = dusk();
    p.paint(FULL, INK.night, { tone: 0.4, edge: false, detail: (x, y) => (y > 40 ? 0.8 : 0) + y / 30 });
    ridge(p, INK.leaf, 52, 14, 8, -1.2);
    earth(p, 56, INK.grass, -1); p.paint(flat(0, 50, SIZE, 10), INK.adobe, { tone: -0.9, detail: bricks }); for (let x = 2; x < 96; x += 14) p.paint(cusp(x + 5, 58, 3, 6), INK.black, { tone: 0.4 });
    banyan(p, 12, 68, 0.94, -0.6); banyan(p, 88, 68, 0.94, -0.7);
    glow(p, 48, 62, 26);
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 5 - r; i += 1) p.paint(limb(34 + r * 3 + i * 6, 84 - r * 4, 2.2, 39 + r * 3 + i * 6, 83 - r * 4, 2.2), INK.leather, { tone: -0.1 + r * 0.2 });
    marigolds(p, 32, 86, 64, 86, 2, 16); flame(p, 40, 76, 0.86); flame(p, 57, 76, 0.86); flame(p, 48, 75, 1.35); embers(p, 34, 3, 12, 60);
    boy(p, 26, 92, 0.78, { back: false, look: 0.8, pose: 'fold' }); man(p, 16, 92, 1, INK.snow, { cap: INK.rome, kind: 'pagdi', look: 0.8, right: [6, -13] });
    man(p, 74, 92, 1.02, INK.tribe, { cap: null, hair: INK.snow, long: 5, skin: INK.mahogany, look: -0.8, sash: INK.leather, pose: 'fold' }); kneeler(p, 88, 92, 0.94, INK.kemet, { side: -1, hat: INK.kemet, skin: INK.tan });
    return p;
  },
  // 마을 나무 아래의 노래꾼과 듣는 사람들
  balladNight() {
    const p = starry();
    moon(p, 78, 17, 7);
    ridge(p, INK.night, 50, 10, 5, 0.8); fort(p, 46, { tone: -1.1, s: 0.55, flag: null });
    earth(p, 62, INK.sand, -1); banyan(p, 16, 74, 0.9, -0.7);
    for (const [x, y, s] of [[72, 70, 0.6], [90, 74, 0.8]]) { const a = at(x, y, s); p.paint(shape([a(-10, 0), a(-10, -11), a(10, -11), a(10, 0)], { round: 0 }), INK.adobe, { tone: -0.6 }).paint(cusp(...a(0, 0), 3 * s, 8 * s), INK.dawn, { tone: 1.4 }).paint(curve([a(-14, -9), a(-7, -19), a(0, -22), a(7, -19), a(14, -9), a(0, -7)]), INK.bamboo, { tone: -0.7, detail: (px, py) => (Math.floor(px + py * 0.4) % 3 === 0 ? -0.8 : 0.1) }); }
    p.paint(ellipse(52, 82, 10, 2.6), INK.leather, { tone: -0.6, edge: false }); flame(p, 52, 82, 0.7); embers(p, 14, 6, 40, 70);
    man(p, 30, 84, 1.12, INK.snow, { cap: INK.rome, hair: INK.silver, skin: INK.mahogany, sit: true, look: 0.8, left: [-4, -8], right: [4.6, -11.6] });
    // 두 줄 악기
    p.paint(limb(24, 86, 0.8, 41, 63, 0.7), INK.leather, { tone: 0.8 }).paint(ellipse(25, 85, 4.4, 3.8), INK.bamboo, { tone: 0.7 }).paint(ellipse(24.4, 84.4, 2.4, 2), INK.cream, { tone: 0.8 });
    woman(p, 68, 84, 0.86, INK.rome, { sit: true, look: -0.8 }); boy(p, 78, 88, 0.66, { sit: true, look: -0.8 }); woman(p, 88, 90, 0.9, INK.yellow, { under: INK.leaf, sit: true, look: -0.8 });
    man(p, 46, 97, 0.9, INK.sand, { back: true, cap: INK.yellow, sit: true }); rani(p, 60, 97, 0.7, { dress: 'girl', back: true, sit: true });
    return p;
  },
};
