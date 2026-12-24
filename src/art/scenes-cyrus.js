import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { crouch, gown, horseBody, horseHead, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, sky, starry } from './scene-parts.js';
import { column, field, house, sun, temple, wall } from './scenes-hellas.js';
import { dunes, pavilion } from './scenes-saladin.js';
import { bristle, dusk } from './scenes-suleiman.js';
import { goblet, poplar, stones, tears, tray } from './scenes-timur.js';

// 키루스 편의 배경. 일곱 빛깔 성벽의 엑바타나는 헤로도토스를, 푸른 벽돌의 바빌론과 파사르가다이의 물길 정원은 남아 있는 터와 벽돌을 참고했고 나머지는 게임용 각색이다.

const TAU = Math.PI * 2;
const day = () => new Pixels().paint(FULL, INK.water, { tone: 0.5, detail: (x, y) => y / 32 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.1 });
const earth = (p, top, ink = INK.sand, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 11, 3) - 0.5) * 1.8 });
const slabs = (p, top, ink = INK.stone, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => ((x + Math.floor((y - top) / 6) * 7) % 17 < 0.7 || (y - top) % 6 < 0.7 ? -0.9 : 0.1) });
const bricks = (x, y) => (y % 5 < 0.6 || (x + (Math.floor(y / 5) % 2) * 4.5) % 9 < 0.6 ? -0.8 : 0.1);
const crag = (x, y) => (cloud(x * 1.2, y * 0.6, 9, 7) - 0.5) * 2.6 + (Math.floor(x + Math.sin(y * 0.3) * 2) % 9 === 0 ? -0.8 : 0);
const steps = (p, x, y, w, h, n, ink = INK.stone, tone = 0.2) => { for (let i = 0; i < n; i += 1) p.paint(flat(x - w / 2 + i * (w / n / 2.6), y - (i + 1) * (h / n), w - i * (w / n / 1.3), h / n + 0.4), ink, { tone: tone + i * 0.12, detail: bricks }); };
const tuftG = (p, list, ink = INK.leaf) => { for (const [x, y, s = 1] of list) for (const t of [-30, -8, 14, 34]) p.paint(ellipse(x + t * 0.05 * s, y - 2.4 * s, 0.6 * s, 3 * s, t), ink, { tone: 0.3, edge: false }); };

// ---- 사람

// 머리에 쓴 것. (x, y)는 두 발 사이의 바닥이다.
const HATS = {
  // 골진 페르시아의 관
  flute(at, p, size, ink, x) { p.paint(shape([at(-3.7, -22.4), at(-4.1, -29.6), at(4.1, -29.6), at(3.7, -22.4), at(0, -23.2)], { round: 0.1 }), ink, { tone: 0.6, detail: (px) => (Math.abs(((px - x) / size + 40) % 1.4) < 0.35 ? -1.2 : 0.3) }); },
  // 메디아의 둥근 모자
  dome(at, p, size, ink) { p.paint(curve([at(-4.1, -21.8), at(-4, -25.8), at(-2.2, -28), at(0.6, -28.6), at(3.4, -27), at(4.2, -24), at(4.1, -21.8), at(0, -22.9)]), ink, { tone: 0.6 }).paint(limb(...at(-4, -22.2), 0.5 * size, ...at(4, -22.2), 0.5 * size), INK.bronze, { tone: 0.8 }); },
  // 사카의 뾰족한 모자
  point(at, p, size, ink) { for (const s of [-1, 1]) p.paint(limb(...at(s * 3.7, -22), 0.9 * size, ...at(s * 3.8, -17.6), 0.7 * size), ink, { tone: s < 0 ? 0.4 : 0 }); p.paint(curve([at(-4.2, -21.8), at(-3.8, -25.4), at(-1.4, -28.6), at(0.2, -34), at(1.6, -28.6), at(3.9, -25.4), at(4.2, -21.8), at(0, -22.9)]), ink, { tone: 0.6 }).paint(limb(...at(-4, -22.3), 0.45 * size, ...at(4, -22.3), 0.45 * size), INK.bronze, { tone: 0.8 }); },
  // 바빌로니아의 원뿔 관
  cone(at, p, size, ink) { p.paint(curve([at(-4, -21.8), at(-3.2, -26.4), at(-0.6, -32), at(0.6, -32), at(3.2, -26.4), at(4, -21.8), at(0, -22.9)]), ink, { tone: 0.6 }).paint(limb(...at(-3.9, -22.3), 0.55 * size, ...at(3.9, -22.3), 0.55 * size), INK.bronze, { tone: 0.9 }); },
  // 볏을 세운 투구
  crest(at, p, size, ink) { p.paint(curve([at(-1, -26), at(-3.6, -31), at(0, -33), at(4.6, -31), at(6.8, -25), at(6, -19), at(4.4, -24), at(2, -27)]), ink, { tone: 0.6 }).paint(curve([at(-4.2, -20.6), at(-4, -25), at(-2, -27.4), at(1, -27.8), at(3.8, -25.4), at(4.4, -20.6), at(3.2, -22), at(0, -22.6), at(-3, -22)]), INK.bronze, { tone: 0.8 }); },
  // 성가퀴 모양 금관
  crown(at, p, size) { p.paint(shape([at(-3.9, -22), at(-4.2, -27), at(-3, -27), at(-2.8, -28.4), at(-1.6, -28.4), at(-1.4, -27), at(-0.8, -27), at(-0.7, -29.4), at(0.7, -29.4), at(0.8, -27), at(1.4, -27), at(1.6, -28.4), at(2.8, -28.4), at(3, -27), at(4.2, -27), at(3.9, -22), at(0, -22.9)], { round: 0.05 }), INK.bronze, { tone: 1.1 }); for (const dx of [-2.4, 0, 2.4]) p.paint(ellipse(...at(dx, -24.7), 0.6 * size, 0.6 * size), dx ? INK.water : INK.rome, { tone: 1.2, edge: false }); },
  // 금띠 두른 마사게타이의 모자
  gold(at, p, size, ink) { p.paint(curve([at(-4.2, -21.6), at(-4, -25.8), at(-2, -28), at(2, -28), at(4, -25.8), at(4.2, -21.6), at(0, -22.8)]), ink, { tone: 0.5 }).paint(limb(...at(-4, -22.6), 0.8 * size, ...at(4, -22.6), 0.8 * size), INK.bronze, { tone: 1.1 }).paint(ellipse(...at(0, -26), 1.4 * size, 1.4 * size), INK.bronze, { tone: 1.5 }); },
  // 두건
  hood(at, p, size, ink) { for (const s of [-1, 1]) p.paint(limb(...at(s * 3.6, -23), 1 * size, ...at(s * 3.8, -17), 0.9 * size), ink, { tone: s < 0 ? 0.3 : -0.1 }); p.paint(curve([at(-4.2, -21), at(-4.2, -25), at(-2, -27.6), at(1.4, -28.4), at(3, -26.8), at(4.4, -24), at(4.2, -21), at(0, -22.8)]), ink, { tone: 0.5 }); },
  // 머리띠
  band(at, p, size, ink) { p.paint(limb(...at(-3.7, -23), 0.6 * size, ...at(3.7, -23), 0.6 * size), ink, { tone: 0.9 }); },
};
const wearing = (p, x, y, size, hat, ink) => HATS[hat]((dx, dy) => [x + dx * size, y + dy * size], p, size, ink, x);
// 모자와 수염까지 갖춘 사람
function folk(p, x, y, size, ink, { cap = 'dome', capInk = ink, beard = INK.hair, long = 0.4, hair = INK.hair, trim = INK.bronze, ...more } = {}) {
  const lift = more.sit ? 6.4 * size : 0;
  const at = (dx, dy) => [x + dx * size, y + lift + dy * size];
  person(p, x, y, size, ink, { hat: hair, skin: INK.tan, robe: true, ...more, wear: more.back ? undefined : () => { more.wear?.(); p.paint(curve([at(-3.2, -16.6), at(0, -13.6), at(3.2, -16.6), at(3.8, -15.4), at(0, -12), at(-3.8, -15.4)]), trim, { tone: 0.8 }); } });
  if (beard && !more.back) bristle(p, x, y + lift, size, beard, long);
  if (cap) wearing(p, x, y + lift, size, cap, capInk);
}
const PURPLE = INK.persia;
// 키루스. 금관에 자홍색 옷, 어깨에 흰 천
const king = (p, x, y, size, more = {}) => {
  const lift = more.sit ? 6.4 * size : 0;
  const at = (dx, dy) => [x + dx * size, y + lift + dy * size];
  if (more.crown !== false) for (const s of [-1, 1]) p.paint(curve([at(s * 2.6, -25), at(s * 4.6, -23), at(s * 5, -15.4), at(s * 3, -14.6)]), INK.snow, { tone: s < 0 ? 0.4 : 0 });
  folk(p, x, y, size, PURPLE, { skin: INK.skin, cap: more.crown === false ? 'flute' : 'crown', capInk: INK.cream, beard: more.beard ?? INK.hair, long: 0.6, ...more, wear: () => p.paint(limb(...at(-3, -16), 0.9 * size, ...at(3.2, -9.6), 0.9 * size), INK.snow, { tone: 0.8 }).paint(limb(...at(-4.2, -2.4), 0.5 * size, ...at(4.2, -2.4), 0.5 * size), INK.bronze, { tone: 1 }) });
};
const kingRiding = (p, x, y, size, more = {}) => { rider(p, x, y, size, PURPLE, INK.snow, { skin: INK.skin, hat: INK.hair, saddle: INK.yellow, run: false, ...more }); wearing(p, x + 0.6 * size, y - 1.6 * size, size, 'crown', INK.bronze); };
const rides = (p, x, y, size, ink, cap, coat = INK.horse, more = {}) => { rider(p, x, y, size, ink, coat, { skin: INK.tan, hat: INK.hair, saddle: ink, run: false, ...more }); wearing(p, x + 0.6 * size, y - 1.6 * size, size, cap, more.capInk ?? ink); };
const croesus = (p, x, y, size, more = {}) => { const lift = more.sit ? 6.4 * size : 0; folk(p, x, y, size, INK.snow, { cap: 'band', capInk: INK.bronze, hair: INK.silver, beard: INK.silver, long: 0.8, skin: INK.pale, trim: INK.lydia, ...more, wear: () => p.paint(curve([[x - 3.6 * size, y + lift - 16.4 * size], [x - 0.6 * size, y + lift - 16.8 * size], [x + 4 * size, y + lift - 8 * size], [x + 4.4 * size, y + lift - (more.sit ? 7.6 : 2) * size], [x + 1.6 * size, y + lift - (more.sit ? 7.6 : 2) * size], [x - 2.4 * size, y + lift - 10 * size]]), INK.byzantium, { tone: 0.5 }) }); };
const harpagos = (p, x, y, size, more = {}) => folk(p, x, y, size, INK.leather, { capInk: INK.media, trim: INK.media, beard: INK.silver, hair: INK.silver, long: 1, ...more });
const spaco = (p, x, y, size, { old = false, ...more } = {}) => { gown(p, x, y, size, INK.leaf, old ? INK.silver : INK.hair, { skin: INK.tan, ...more }); p.paint(curve([[x - 4.2 * size, y - 20.6 * size], [x - 4 * size, y - 25 * size], [x, y - 27 * size], [x + 4 * size, y - 25 * size], [x + 4.2 * size, y - 20.6 * size], [x, y - 23.4 * size]]), INK.rome, { tone: 0.6 }); };
const lady = (p, x, y, size, ink, veil = INK.pompey, more = {}) => { p.paint(curve([[x - 3 * size, y - 25 * size], [x - 5 * size, y - 20 * size], [x - 5.6 * size, y - 9 * size], [x + 5.6 * size, y - 9 * size], [x + 5 * size, y - 20 * size], [x + 3 * size, y - 25 * size]]), veil, { tone: 0 }); gown(p, x, y, size, ink, INK.hair, { skin: INK.skin, ...more }); wearing(p, x, y + 0.6 * size, size, 'band', INK.bronze); };
const boy = (p, x, y, size, ink = INK.sand, more = {}) => person(p, x, y, size, ink, { skin: INK.skin, robe: false, legs: ink, ...more });
const guard = (p, x, y, size, ink, cap, more = {}) => folk(p, x, y, size, ink, { cap, spear: true, robe: false, legs: INK.cream, ...more });

// ---- 물건

const eagle = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.6 * s, x, y - h, 0.6 * s), INK.leather, { tone: 0.7 }); for (const side of [-1, 1]) p.paint(curve([[x + side * s, y - h - 1 * s], [x + side * 4 * s, y - h - 4.6 * s], [x + side * 8 * s, y - h - 5 * s], [x + side * 7 * s, y - h - 0.6 * s], [x + side * 3 * s, y - h + 1.6 * s]]), INK.bronze, { tone: side < 0 ? 0.6 : 1.1 }); p.paint(ellipse(x, y - h - 0.6 * s, 1.5 * s, 3 * s), INK.bronze, { tone: 1.3 }).paint(ellipse(x + 0.4 * s, y - h - 4.4 * s, 1.1 * s, 1.1 * s), INK.bronze, { tone: 1.5 }); };
const vine = (p, points, width = 1) => { for (let i = 0; i < points.length - 1; i += 1) p.paint(limb(...points[i], width * (1 - i / points.length * 0.5), ...points[i + 1], width * (1 - (i + 1) / points.length * 0.5)), INK.leather, { tone: 0.6 }); points.forEach(([x, y], i) => { if (!i) return; const s = i % 2 ? 1 : -1; p.paint(shape([[x, y + s * 1], [x + 3.4, y + s * 2], [x + 4.6, y + s * 5], [x + 2.4, y + s * 5.4], [x, y + s * 8], [x - 2.4, y + s * 5.4], [x - 4.6, y + s * 5], [x - 3.4, y + s * 2]], { round: 0.4 }), INK.leaf, { tone: 0.7 }); if (i % 2 === 0) for (const [dx, dy] of [[-1.6, 2], [1.6, 2], [0, 3], [-1, 5], [1, 5], [0, 7]]) p.paint(ellipse(x + dx, y + dy, 1.4, 1.4), INK.byzantium, { tone: 0.9 }); }); };
const jug = (p, x, y, s = 1, ink = INK.adobe) => p.paint(curve([[x - 1.6 * s, y - 9 * s], [x + 1.6 * s, y - 9 * s], [x + 3.6 * s, y - 5 * s], [x + 2 * s, y], [x - 2 * s, y], [x - 3.6 * s, y - 5 * s]]), ink, { tone: 0.6 }).paint(limb(x - 1.8 * s, y - 9 * s, 0.6 * s, x + 1.8 * s, y - 9 * s, 0.6 * s), ink, { tone: 1 });
const bars = (p, x, y, s, rows = 3) => { for (let r = 0; r < rows; r += 1) for (let i = 0; i < rows - r; i += 1) p.paint(shape([[x + (i * 6 + r * 3) * s, y - r * 3 * s], [x + (i * 6 + r * 3 + 5.6) * s, y - r * 3 * s], [x + (i * 6 + r * 3 + 5) * s, y - (r + 1) * 3 * s], [x + (i * 6 + r * 3 + 0.6) * s, y - (r + 1) * 3 * s]], { round: 0.1 }), INK.bronze, { tone: 1.1 }); };
const wedges = (p, x, y, w, h, ink = INK.leather, tone = 0, gap = 2.4) => { for (let r = 0; r * gap * 1.3 < h; r += 1) for (let c = 0; c * gap < w; c += 1) { const [a, b] = [x + c * gap, y + r * gap * 1.3]; const k = noise(c, r, 5); if (k < 0.12) continue; p.paint(shape([[a - 0.7, b - 0.8], [a + 0.7, b - 0.8], [a, b + 0.2]], { round: 0 }), ink, { tone, edge: false }).paint(k < 0.6 ? limb(a, b, 0.22, a, b + 1.1, 0.18) : limb(a, b - 0.3, 0.22, a + 1.3, b - 0.3, 0.18), ink, { tone, edge: false }); } };
const swordAt = (p, x, y, turn, s = 1) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.8 * s, x + c * 12 * s, y + d * 12 * s, 0.5 * s), INK.steel, { tone: 0.8 }).paint(limb(x - c * 0.4 * s + d * 2 * s, y - d * 0.4 * s - c * 2 * s, 0.6 * s, x - d * 2 * s, y + c * 2 * s, 0.6 * s), INK.bronze, { tone: 0.8 }).paint(limb(x, y, 0.7 * s, x - c * 3.4 * s, y - d * 3.4 * s, 0.7 * s), INK.leather, { tone: 0.5 }); };
const kithara = (p, x, y, s) => { for (const side of [-1, 1]) p.paint(curve([[x + side * 2.2 * s, y], [x + side * 4 * s, y - 4 * s], [x + side * 3.4 * s, y - 10 * s], [x + side * 2.2 * s, y - 10 * s], [x + side * 2.8 * s, y - 4 * s], [x + side * 1 * s, y - 1 * s]]), INK.leather, { tone: 0.9 }); p.paint(limb(x - 3.6 * s, y - 9.6 * s, 0.6 * s, x + 3.6 * s, y - 9.6 * s, 0.6 * s), INK.bronze, { tone: 1 }).paint(ellipse(x, y - 0.6 * s, 3.6 * s, 2.4 * s), INK.leather, { tone: 0.6 }); for (const dx of [-1.2, 0, 1.2]) p.line(INK.cream, 4, x + dx * s, y - 9 * s, x + dx * s, y - 1 * s, 0.4); };
const bush = (p, x, y, s, tone = 0) => { for (let i = 0; i < 11; i += 1) { const a = -0.15 - (i / 10) * (Math.PI - 0.3); const r = (6 + noise(i, x, 3) * 5) * s; const [ex, ey] = [x + Math.cos(a) * r, y + Math.sin(a) * r]; p.paint(limb(x, y, 0.5 * s, ex, ey, 0.3 * s), INK.leather, { tone: tone - 0.2 }); for (const k of [0.5, 0.75, 0.95]) p.paint(limb(x + (ex - x) * k, y + (ey - y) * k, 0.3 * s, x + (ex - x) * k + 1.2 * s, y + (ey - y) * k - 1 * s, 0.15 * s), INK.bamboo, { tone: tone + 0.6, edge: false }); } };
const sickle = (p, x, y, s) => p.paint(limb(x, y, 0.6 * s, x, y - 5 * s, 0.6 * s), INK.leather, { tone: 0.6 }).paint(curve([[x - 0.4 * s, y - 5 * s], [x + 2 * s, y - 10 * s], [x + 6 * s, y - 10.6 * s], [x + 8.4 * s, y - 7 * s], [x + 5.6 * s, y - 9 * s], [x + 2.8 * s, y - 8.4 * s], [x + 1 * s, y - 5 * s]]), INK.steel, { tone: 0.8 });
const snake = (p, x, y, s, side = 1) => { let [a, b] = [x, y]; for (let i = 1; i <= 7; i += 1) { const [c, d] = [x + side * i * 1.7 * s, y + Math.sin(i * 1.5) * 1.4 * s]; p.paint(limb(a, b, 0.75 * s, c, d, 0.75 * s), INK.saka, { tone: 0.2 }); [a, b] = [c, d]; } p.paint(ellipse(a, b - 0.3 * s, 1.3 * s, 0.9 * s), INK.saka, { tone: 0.6 }).dot(INK.black, 0, a, b - 0.6 * s, 0.6, 0.6); };
const cypress = (p, x, y, h, tone = 0) => p.paint(limb(x, y, 0.8, x, y - 4, 0.8), INK.leather, { tone }).paint(curve([[x, y - h], [x + h * 0.13, y - h * 0.5], [x + h * 0.11, y - 3], [x, y - 1.6], [x - h * 0.11, y - 3], [x - h * 0.13, y - h * 0.5]]), INK.leaf, { tone: tone - 0.4, detail: (px, py) => (Math.floor(py + Math.abs(px - x)) % 4 === 0 ? -0.8 : 0.2) });

// ---- 장소

// 일곱 겹 성벽이 저마다 다른 빛깔인 엑바타나
function ecbatana(p, y, size = 1) {
  const at = (dx, dy) => [48 + dx * size, y + dy * size];
  [[46, 0, INK.snow], [40, -6, INK.black], [34, -12, INK.byzantium], [28, -18, INK.kemet], [22, -24, INK.rome], [16, -30, INK.silver], [10, -36, INK.bronze]].forEach(([w, dy, ink], i) => {
    p.paint(shape([at(-w, dy), at(-w + 1, dy - 9), at(w - 1, dy - 9), at(w, dy)], { round: 0 }), ink, { tone: 0.2 + i * 0.05, detail: bricks });
    for (let x = -w + 1; x < w - 1; x += 4) p.paint(flat(...at(x, dy - 11), 2.2 * size, 2.4 * size), ink, { tone: 0.6 });
  });
  p.paint(shape([at(-6, -44), at(6, -44), at(6, -52), at(-6, -52)], { round: 0 }), INK.cream, { tone: 0.4 }).paint(flat(...at(-8, -54), 16 * size, 2.4 * size), INK.leather, { tone: 0.6 });
}
// 나무 기둥과 붉은 벽, 줄지은 무늬의 큰 방
function hall({ ink = INK.leather, floor = INK.stone, night = false, frieze = INK.media, pillar = INK.leather } = {}) {
  const p = new Pixels();
  p.paint(FULL, ink, { tone: night ? -1.1 : -0.3, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 40) / 28 + bricks(x, y) * 0.35 });
  p.paint(flat(0, 8, SIZE, 7), frieze, { tone: night ? -0.2 : 0.4 });
  for (let x = 4; x < 96; x += 8) { for (let k = 0; k < 8; k += 1) p.paint(ellipse(x + Math.cos((k * TAU) / 8) * 1.8, 11.5 + Math.sin((k * TAU) / 8) * 1.8, 0.7, 0.7), INK.snow, { tone: 0.6, edge: false }); p.paint(ellipse(x, 11.5, 0.9, 0.9), INK.bronze, { tone: 1.2, edge: false }); }
  slabs(p, 66, floor, night ? -0.8 : -0.1);
  for (const x of [10, 86]) { p.paint(limb(x, 14, 3, x, 72, 3.2), pillar, { tone: night ? -0.3 : 0.3, detail: (px) => (Math.floor(px) % 2 ? -0.5 : 0.2) }).paint(flat(x - 5.4, 70, 10.8, 4), INK.stone, { tone: 0.4 }); for (const s of [-1, 1]) p.paint(curve([[x, 16], [x + s * 3, 16], [x + s * 8, 13], [x + s * 9, 8], [x + s * 6, 6], [x + s * 4, 9], [x, 9]]), INK.stone, { tone: 0.6 }); }
  return p;
}
// 푸른 벽돌에 황소와 용을 놓은 바빌론의 문
function ishtar(p, y, { open = true, tone = 0.1 } = {}) {
  for (const x of [4, 68]) { p.paint(flat(x, y - 62, 24, 62), INK.kemet, { tone: x < 48 ? tone + 0.2 : tone - 0.1, detail: bricks }); for (let k = 0; k < 24; k += 6) p.paint(flat(x + k, y - 66, 3.6, 5), INK.kemet, { tone: tone + 0.5 }); for (const dy of [58, 5]) p.paint(flat(x, y - dy, 24, 2.4), INK.bronze, { tone: 0.8, detail: (px) => (Math.floor(px) % 4 < 2 ? 0.7 : -0.7) }); for (const [r, ink] of [[48, INK.bronze], [34, INK.snow], [20, INK.bronze]]) for (const c of [6, 18]) beastTile(p, x + c, y - r, 0.62, ink, c < 12 ? 1 : -1); }
  p.paint(flat(28, y - 52, 40, 52), INK.kemet, { tone: tone - 0.3, detail: bricks });
  p.paint(curve([[34, y], [34, y - 34], [38, y - 43], [48, y - 47], [58, y - 43], [62, y - 34], [62, y]]), INK.bronze, { tone: 0.6 }).paint(curve([[36, y], [36, y - 33], [40, y - 41], [48, y - 45], [56, y - 41], [60, y - 33], [60, y]]), open ? INK.dawn : INK.leather, { tone: open ? 1.6 : 0 });
}
function beastTile(p, x, y, s, ink, side) {
  const at = (dx, dy) => [x + side * dx * s, y + dy * s];
  const put = (one) => p.paint(one, ink, { tone: 0.8, edge: false });
  put(curve([at(-6, -4), at(4, -5), at(6, -2), at(4, 1), at(-5, 1), at(-7, -1)]));
  for (const dx of [-5, -3, 2.6, 4.6]) put(limb(...at(dx, 0), 0.9 * s, ...at(dx + 0.6, 5), 0.7 * s));
  put(curve([at(4, -5), at(6, -8), at(9, -7), at(9, -4), at(6, -2)])); put(limb(...at(7, -8), 0.6 * s, ...at(9, -11), 0.4 * s)); put(limb(...at(-7, -2), 0.6 * s, ...at(-9, 3), 0.5 * s));
}
// 층층이 쌓은 바빌론의 탑
const ziggurat = (p, x, y, s, tone = 0) => { [[24, 12, INK.adobe], [19, 9, INK.sand], [14.6, 8, INK.adobe], [10.6, 7, INK.sand], [7, 6, INK.adobe], [4, 6, INK.kemet]].reduce((base, [w, h, ink]) => { p.paint(shape([[x - w * s, base], [x - (w - 1.6) * s, base - h * s], [x + (w - 1.6) * s, base - h * s], [x + w * s, base]], { round: 0 }), ink, { tone, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.8 : 0.1) }); return base - h * s; }, y); p.paint(shape([[x - 3.4 * s, y], [x + 3.4 * s, y], [x + 1.6 * s, y - 29 * s], [x - 1.6 * s, y - 29 * s]], { round: 0 }), INK.sand, { tone: tone + 0.5, detail: (px, py) => (Math.floor(py) % 2 ? -0.6 : 0.2) }); };
// 가운데 솟은 바위산 위의 사르디스
const acropolis = (p, y, tone = 0) => { p.paint(curve([[14, y], [22, y - 22], [34, y - 34], [48, y - 38], [64, y - 35], [74, y - 20], [84, y]]), INK.rock, { tone, detail: crag }); wall(p, y - 32, 9, INK.sand, { tone: tone + 0.4, towers: [34, 48, 63], from: 30, to: 68 }); };

export const CYRUS = {
  // 잠든 임금의 꿈속에서 포도나무가 온 산과 들을 덮는다
  vineDream() {
    const p = starry();
    p.paint(ellipse(48, 32, 46, 32), INK.far, { tone: 0.6, edge: false, detail: (x, y) => 1 - Math.hypot((x - 48) / 1.4, y - 32) / 17 });
    p.paint(curve([[8, 50], [18, 40], [28, 46], [38, 38], [52, 44], [66, 37], [78, 46], [90, 50], [70, 58], [26, 58]]), INK.grass, { tone: 0.5, detail: crag });
    for (const s of [-1, 1]) { vine(p, [[48 + s * 2, 40], [48 + s * 9, 34], [48 + s * 16, 28], [48 + s * 24, 24], [48 + s * 33, 25], [48 + s * 40, 32]], 1.6); vine(p, [[48, 34], [48 + s * 5, 22], [48 + s * 12, 13], [48 + s * 22, 9], [48 + s * 32, 10]], 1.4); }
    lady(p, 48, 54, 1.05, INK.media, INK.pompey);
    p.paint(flat(6, 78, 84, 9), INK.leather, { tone: 0.4 }).paint(curve([[8, 80], [16, 70], [40, 67], [70, 70], [88, 74], [90, 82], [8, 82]]), INK.media, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.6 + y) % 8 === 0 ? -0.9 : 0.1) }).paint(ellipse(18, 72, 12, 6), INK.cream, { tone: 0.8 });
    sleeper(p, 21, 67, 6.4, { hat: INK.silver, beard: INK.silver });
    for (const x of [8, 88]) p.paint(limb(x, 72, 1.8, x, 94, 1.8), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 70, 2.6, 2.6), INK.bronze, { tone: 1 });
    p.paint(ellipse(60, 73, 1.8, 1.8), INK.skin, { tone: 0.4 }).paint(limb(46, 71, 2.2, 58, 73, 1.6), INK.media, { tone: 0.8 });
    return p;
  },
  // 산골 오두막에서 비단에 싸인 아기를 안은 부부
  herderHut() {
    const p = new Pixels();
    p.paint(FULL, INK.stone, { tone: -0.9, detail: (x, y) => 1.6 - Math.hypot(x - 40, y - 52) / 24 + bricks(x, y) * 0.6 });
    for (let x = -4; x < 100; x += 12) p.paint(limb(x, 4, 2, x + 6, 12, 2), INK.leather, { tone: 0.2 }); p.paint(flat(0, 10, SIZE, 4), INK.leather, { tone: 0.4 });
    p.paint(flat(68, 22, 24, 44), INK.leather, { tone: 0.5 }).paint(flat(71, 25, 18, 41), INK.night, { tone: 0.8 }); p.paint(shape([[71, 52], [78, 40], [83, 47], [89, 38], [89, 66], [71, 66]], { round: 0.1 }), INK.far, { tone: -0.5 }); p.dot(INK.cream, 3, 75, 30, 1, 1).dot(INK.cream, 3, 83, 33, 1, 1);
    earth(p, 66, INK.leather, -0.2); ox(p, 80, 70, 0.8, INK.ginger);
    p.paint(curve([[2, 68], [4, 50], [14, 44], [24, 50], [26, 68]]), INK.stone, { tone: 0.3, detail: bricks }).paint(curve([[7, 68], [8, 56], [14, 52], [20, 56], [21, 68]]), INK.black, { tone: 0 }); flame(p, 14, 68, 0.62);
    p.paint(curve([[62, 84], [64, 78], [82, 78], [84, 84], [80, 89], [66, 89]]), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) }).paint(ellipse(73, 78, 8, 2), INK.cream, { tone: 0.6 });
    spaco(p, 36, 90, 1.7); tears(p, 36, 90, 1.7);
    p.paint(curve([[27, 74], [30, 68], [42, 68], [47, 73], [43, 78], [31, 78]]), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? 1.4 : 0) }).paint(ellipse(33, 71, 3.4, 3.2), INK.skin, { tone: 0.8 }).dot(INK.black, 0, 32, 71, 1, 0.8).dot(INK.black, 0, 34.4, 71, 1, 0.8);
    for (const [x, y] of [[41, 76], [30, 77]]) p.paint(ellipse(x, y, 1.8, 1.7), INK.tan, { tone: 0.8 });
    folk(p, 58, 86, 1.45, INK.leather, { cap: 'hood', capInk: INK.hide, robe: false, legs: INK.sand, trim: INK.hide, look: -0.8, left: [-7, -11], right: [5, -9] });
    return p;
  },
  // 바위 위에 올라선 소몰이의 아들
  villageKing() {
    const p = day(); ridge(p, INK.far, 40, 18, 4, 0.6); ridge(p, INK.rock, 52, 16, 9, 0.2);
    field(p, 52, INK.grass, 0.2);
    for (const [x, y, s] of [[14, 60, 0.8], [82, 58, 0.75], [30, 55, 0.55]]) house(p, x, y, s);
    p.paint(curve([[30, 74], [33, 62], [42, 57], [55, 57], [63, 63], [66, 74]]), INK.rock, { tone: 0.4, detail: crag });
    boy(p, 48, 60, 1.15, INK.sand, { pose: 'raise', look: 0.4, hat: INK.hair }); for (const dx of [-3.6, -1.8, 0, 1.8, 3.6]) p.paint(shape([[48 + dx * 1.1 - 0.9, 33.4], [48 + dx * 1.1, 29.6], [48 + dx * 1.1 + 0.9, 33.4]], { round: 0.2 }), INK.yellow, { tone: 0.8 }); p.paint(limb(43.6, 33.6, 0.9, 52.6, 33.6, 0.9), INK.yellow, { tone: 1 });
    p.paint(limb(55.4, 42, 0.9, 58, 22, 0.8), INK.leather, { tone: 0.7 });
    for (const [x, y, ink, hat, pose] of [[17, 84, INK.water, INK.leather, 'point'], [31, 89, INK.leaf, INK.hair, 'hip']]) boy(p, x, y, 1.05, ink, { hat, pose, look: 0.8, legs: INK.sand });
    p.paint(limb(24, 90, 0.7, 22, 58, 0.7), INK.leather, { tone: 0.6 });
    boy(p, 82, 86, 1.05, INK.rome, { hat: INK.hair, look: -0.8, legs: INK.sand, left: [-6, -12] });
    folk(p, 64, 92, 1.1, INK.pompey, { cap: 'dome', beard: null, skin: INK.pale, robe: false, legs: INK.snow, left: [-2.4, -19], right: [2.6, -18.8] }); tears(p, 64, 93, 1.1);
    tuftG(p, [[8, 88], [44, 92], [90, 92]]);
    return p;
  },
  // 등불만 밝은 저녁상. 음식은 뚜껑으로 덮여 있다
  harpagosTable() {
    const p = hall({ night: true, frieze: INK.media, ink: INK.jujube });
    for (const x of [30, 66]) p.paint(limb(x, 15, 0.5, x, 26, 0.5), INK.bronze).paint(ellipse(x, 29, 3, 3.6), INK.dawn, { tone: 2.6 }).paint(flat(x - 3, 25, 6, 1.8), INK.bronze, { tone: 0.8 });
    p.paint(flat(62, 32, 24, 38), INK.bronze, { tone: 0.3, detail: bricks }).paint(flat(65, 35, 18, 32), INK.rome, { tone: 0.1 });
    folk(p, 74, 70, 1.35, INK.media, { sit: false, cap: 'dome', beard: INK.snow, hair: INK.snow, long: 1.4, skin: INK.pale, look: -0.8, left: [-6.4, -13] }); wearing(p, 74, 70, 1.35, 'band', INK.bronze); goblet(p, 65.4, 53, 1.1);
    harpagos(p, 23, 72, 1.35, { look: 0.6, left: [-1.4, -10], right: [1.6, -10] }); tears(p, 23, 72, 1.35);
    p.paint(shape([[10, 70], [86, 70], [94, 80], [2, 80]], { round: 0 }), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.6 : 0.1) }).paint(flat(2, 80, 92, 5), INK.leather, { tone: -0.3 }); for (const x of [8, 86]) p.paint(flat(x, 85, 4, 11), INK.leather, { tone: -0.2 });
    tray(p, 48, 75, 10); p.paint(curve([[39, 74], [41, 66], [48, 63], [55, 66], [57, 74]]), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 62.4, 1.8, 1.6), INK.bronze, { tone: 1.2 });
    goblet(p, 26, 77, 1); jug(p, 70, 78, 0.8); for (const x of [32, 63]) p.paint(ellipse(x, 76, 4, 1.5), INK.cream, { tone: 0.6 });
    return p;
  },
  // 죽은 줄 알았던 아들을 끌어안는 집
  mandaneHall() {
    const p = hall({ ink: INK.adobe, floor: INK.sand, frieze: INK.persia });
    p.paint(flat(34, 20, 28, 48), INK.leather, { tone: 0.5 }).paint(flat(37, 23, 22, 45), INK.dawn, { tone: 1.8 }); p.paint(shape([[37, 48], [44, 38], [50, 45], [56, 36], [59, 42], [59, 58], [37, 58]], { round: 0.1 }), INK.far, { tone: 0.6 }).paint(flat(37, 56, 22, 12), INK.grass, { tone: 0.6 });
    p.paint(shape([[14, 74], [82, 74], [92, 92], [4, 92]], { round: 0 }), INK.rome, { tone: 0.1, detail: (x, y) => ((Math.floor(x / 5) + Math.floor(y / 4)) % 3 === 0 ? 0.9 : -0.1) });
    folk(p, 72, 84, 1.6, INK.cream, { cap: 'flute', capInk: INK.bronze, trim: INK.persia, beard: INK.hair, skin: INK.skin, look: -0.9, left: [-8, -13], right: [6.6, -11] });
    lady(p, 38, 86, 1.6, INK.media, INK.pompey, { look: 0.9, reach: [8, -10] }); tears(p, 38, 86, 1.6);
    boy(p, 52, 90, 1.15, INK.sand, { look: -0.8, left: [-7.6, -14], hat: INK.hair }); p.paint(limb(44, 71, 2, 56, 74, 1.6), INK.media, { tone: 0.8 }).paint(ellipse(57, 74, 1.7, 1.6), INK.skin, { tone: 0.7 });
    jug(p, 16, 78, 1.2, INK.water);
    return p;
  },
  // 토끼 배 속에서 꺼낸 편지를 읽는 젊은 키루스
  hareLetter() {
    const p = day(); ridge(p, INK.far, 44, 24, 6, 0.5); ridge(p, INK.rock, 58, 18, 3, 0.1); field(p, 56, INK.grass, 0);
    for (const [x, y, h] of [[8, 66, 30], [18, 62, 24], [88, 64, 28]]) poplar(p, x, y, h);
    p.paint(curve([[34, 82], [37, 74], [60, 73], [66, 81], [62, 87], [37, 87]]), INK.stone, { tone: 0.4, detail: crag });
    p.paint(curve([[42, 74], [46, 70], [56, 70], [62, 73], [58, 76], [44, 76]]), INK.hide, { tone: 0.5 }).paint(ellipse(41, 72, 3, 2.6), INK.hide, { tone: 0.7 }).paint(ellipse(36.6, 69.6, 0.9, 3.6, -60), INK.hide, { tone: 0.6 }).paint(ellipse(37.4, 71.6, 0.9, 3.6, -80), INK.hide, { tone: 0.3 }).paint(limb(49, 73, 0.4, 56, 73, 0.4), INK.rome, { tone: 0.5 }).dot(INK.black, 0, 40, 71.4, 0.9, 0.9);
    king(p, 27, 88, 1.7, { crown: false, beard: null, look: 0.7, left: [-1.6, -11.6], right: [3.4, -11.6] }); p.paint(shape([[24, 62], [33, 61], [34, 72], [25, 73]], { round: 0.05 }), INK.cream, { tone: 1.1 }); for (let i = 0; i < 4; i += 1) p.line(INK.leather, 1, 26, 64.6 + i * 2, 32, 64 + i * 2, 0.5); for (const [x, y] of [[24.6, 68], [33.4, 67]]) p.paint(ellipse(x, y, 1.6, 1.6), INK.skin, { tone: 0.6 });
    folk(p, 74, 90, 1.55, INK.leaf, { cap: 'hood', capInk: INK.leather, robe: false, legs: INK.sand, look: -0.8, left: [-6, -14], trim: INK.leather }); p.paint(limb(82, 92, 0.9, 88, 52, 0.9), INK.leather, { tone: 0.6 }).paint(curve([[84, 52], [94, 50], [96, 62], [90, 70], [85, 64]]), INK.sand, { tone: 0, detail: (x, y) => (Math.floor(x + y) % 3 === 0 || Math.floor(x - y + 90) % 3 === 0 ? 1 : -1.6) });
    folk(p, 54, 68, 1, INK.sand, { cap: 'hood', capInk: INK.sand, look: -0.6, pose: 'hip' });
    return p;
  },
  // 가시를 벤 풀밭에서 벌이는 잔치
  thornField() {
    const p = day(); ridge(p, INK.far, 36, 18, 8, 0.7); field(p, 40, INK.grass, 0.3);
    for (const [x, y, s] of [[6, 52, 0.9], [18, 50, 0.8], [30, 49, 0.7], [66, 49, 0.7], [79, 50, 0.8], [91, 52, 0.9]]) bush(p, x, y, s);
    for (const x of [40, 56]) sickle(p, x, 56, 0.9);
    king(p, 48, 66, 1.25, { crown: false, beard: null, pose: 'raise', look: 0.4 }); goblet(p, 56.2, 38, 1.1);
    for (const [x, y, s, ink, cap] of [[16, 72, 1.1, INK.water, 'hood'], [80, 72, 1.1, INK.rome, 'flute'], [30, 68, 0.95, INK.leaf, 'hood'], [67, 68, 0.95, INK.sand, 'hood']]) folk(p, x, y, s, ink, { cap, capInk: cap === 'flute' ? INK.cream : ink, sit: true, look: x < 48 ? 0.8 : -0.8, right: x < 48 ? [6, -13] : undefined, left: x > 48 ? [-6, -13] : undefined });
    p.paint(ellipse(48, 84, 30, 8), INK.rome, { tone: 0.2, detail: (x, y) => (Math.floor(Math.hypot((x - 48) / 3.4, y - 84)) % 3 === 0 ? 0.9 : -0.1) });
    tray(p, 48, 82, 12); p.paint(curve([[38, 81], [41, 75], [52, 74], [58, 79], [56, 82], [42, 83]]), INK.leather, { tone: 0.7 }).paint(limb(56, 79, 1, 61, 76, 0.8), INK.cream, { tone: 0.8 });
    for (const [x, y] of [[28, 85], [68, 85]]) { p.paint(ellipse(x, y, 5, 1.8), INK.bronze, { tone: 0.8 }); for (const dx of [-2, 0, 2]) p.paint(ellipse(x + dx, y - 1.6, 1.5, 1.5), INK.rome, { tone: 0.8 }); } jug(p, 40, 92, 0.8); goblet(p, 58, 91, 1);
    return p;
  },
  // 일곱 빛깔 성벽 앞에 묶인 할아버지와 손자
  grandfatherCaught() {
    const p = dusk(); ridge(p, INK.far, 40, 16, 4, 0.4); ecbatana(p, 60, 0.94); earth(p, 60, INK.sand, -0.1);
    p.paint(flat(38, 80, 22, 5), INK.leather, { tone: 0.5 }).paint(flat(40, 85, 3, 6), INK.leather).paint(flat(55, 85, 3, 6), INK.leather);
    folk(p, 49, 88, 1.5, INK.media, { cap: 'dome', beard: INK.snow, hair: INK.snow, long: 1.6, skin: INK.pale, left: [-1, -9.4], right: [1.2, -9.2], look: 0.2 }); p.paint(limb(45.6, 73.6, 0.8, 52.6, 73.8, 0.8), INK.bamboo, { tone: 0.8 }).paint(limb(46, 75.4, 0.8, 52.4, 75.4, 0.8), INK.bamboo, { tone: 0.6 }).paint(limb(52, 76, 0.6, 58, 90, 0.6), INK.bamboo, { tone: 0.5 });
    p.paint(limb(40, 91.4, 1, 46, 93, 1), INK.bronze, { tone: 0.9 });
    harpagos(p, 20, 86, 1.45, { look: 0.9, right: [9, -14] });
    king(p, 77, 88, 1.55, { look: -0.8, left: [-8, -9.6], beard: INK.hair });
    guard(p, 6, 78, 1.05, INK.persia, 'flute', { capInk: INK.cream }); guard(p, 92, 76, 1.05, INK.persia, 'flute', { capInk: INK.cream });
    return p;
  },
  // 델포이의 삼발이와 금 벽돌, 금사자
  oracleGold() {
    const p = day(); p.paint(curve([[0, 60], [4, 24], [18, 8], [34, 20], [46, 12], [62, 6], [78, 18], [92, 12], [99, 60]]), INK.rock, { tone: 0.3, detail: crag });
    temple(p, 60, 50, 0.95, INK.lydia, 0.3); slabs(p, 62, INK.stone, 0.2);
    for (const dx of [-7, 0, 7]) p.paint(limb(26 + dx * 0.4, 66, 0.9, 26 + dx, 86, 0.9), INK.bronze, { tone: 0.8 });
    for (const [x, y, r] of [[18, 82, 5], [34, 80, 5], [14, 70, 4], [38, 66, 4.4], [12, 58, 5], [40, 54, 5], [20, 48, 4]]) p.paint(ellipse(x, y, r * 1.3, r * 0.8), INK.silver, { tone: 0.8, edge: false, contrast: 0.6 });
    lady(p, 26, 74, 1.25, INK.snow, INK.snow, { look: 0.7, reach: [7.6, -15] }); p.paint(ellipse(26, 72, 8, 2.4), INK.bronze, { tone: 1 });
    p.paint(limb(35.6, 56, 0.4, 38, 50, 0.3), INK.leaf, { tone: 0.8 }); for (const [x, y] of [[36, 54], [38, 52], [37, 49]]) p.paint(ellipse(x, y, 1.6, 0.8, 40), INK.leaf, { tone: 0.8 });
    folk(p, 58, 82, 1.35, INK.lydia, { cap: 'band', capInk: INK.rome, trim: INK.byzantium, look: -0.8, left: [-7, -12] }); folk(p, 86, 80, 1.2, INK.byzantium, { cap: 'crest', capInk: INK.rome, look: -0.8 });
    bars(p, 44, 94, 1.05, 3);
    // 금사자
    p.paint(flat(66, 88, 26, 5), INK.stone, { tone: 0.6 }); p.paint(curve([[70, 88], [69, 79], [76, 74], [84, 76], [88, 82], [88, 88]]), INK.bronze, { tone: 0.9 }).paint(limb(73, 82, 1.6, 71, 88, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(72, 74, 5.4, 5.4), INK.bronze, { tone: 0.5, detail: (x, y) => (Math.floor(Math.atan2(y - 74, x - 72) * 5 + 20) % 2 ? -0.9 : 0.5) }).paint(ellipse(71, 74.6, 3.2, 3.2), INK.bronze, { tone: 1.3 }).dot(INK.black, 0, 69.4, 73.6, 1, 1).dot(INK.black, 0, 72, 73.6, 1, 1).paint(limb(88, 86, 0.9, 93, 80, 0.8), INK.bronze, { tone: 0.8 });
    return p;
  },
  // 사르디스의 풀밭에서 뱀을 먹는 말
  snakesAndHorses() {
    const p = day(); ridge(p, INK.far, 44, 16, 5, 0.6); acropolis(p, 54, 0.1); field(p, 52, INK.grass, 0.1);
    standing(p, 74, 66, 0.85, INK.leather); standing(p, 28, 68, 0.95, INK.snow);
    snake(p, 40, 70, 0.8); snake(p, 60, 68, 0.7, -1);
    horseBody(p, 58, 90, 1.5, INK.ginger); horseHead(p, 58, 90, 1.5, INK.ginger, { neck: [7, -8.6], head: [13.4, -3.6] }); snake(p, 77, 90, 1, 1); p.paint(limb(78, 87, 0.9, 81, 94, 0.8), INK.saka, { tone: 0.6 });
    snake(p, 6, 92, 1.1); snake(p, 20, 84, 0.9); snake(p, 88, 80, 0.8, -1); tuftG(p, [[14, 80], [34, 92], [90, 94], [50, 76]]);
    croesus(p, 14, 78, 1.25, { look: 0.9, right: [7.6, -15] });
    return p;
  },
  // 보석을 녹여 지은 금빛 갑옷
  pantheiaArmor() {
    const p = dusk(); sun(p, 50, 30, 8); ridge(p, INK.far, 50, 14, 7, 0.3); for (const [x, y, s] of [[10, 58, 0.8], [88, 58, 0.8], [30, 55, 0.5]]) pavilion(p, x, y, s, INK.persia); earth(p, 56, INK.sand, 0);
    for (const [dx, c] of [[0, INK.cream], [5, INK.ginger]]) { horseBody(p, 74 + dx, 78 + dx, 1.05, c); horseHead(p, 74 + dx, 78 + dx, 1.05, c); }
    folk(p, 62, 90, 1.6, INK.bronze, { cap: null, beard: INK.hair, long: 0, skin: INK.skin, robe: false, legs: INK.cream, trim: INK.byzantium, look: -0.8, left: [-7.6, -12] });
    lady(p, 28, 90, 1.6, INK.water, INK.byzantium, { look: 0.9, reach: [8, -12.4] });
    // 두 사람 사이의 금빛 갑옷과 투구
    p.paint(shape([[39, 72], [42, 68], [45, 70.4], [49, 70.4], [52, 68], [55, 72], [53, 76], [53.4, 85], [40.6, 85], [41, 76]], { round: 0.25 }), INK.bronze, { tone: 1.1, detail: (x, y) => (Math.abs(y - 78) < 0.6 || Math.abs(x - 47) < 0.4 ? -1 : 0.2) }).paint(ellipse(47, 74, 1.6, 1.6), INK.rome, { tone: 1.1 }).paint(limb(41, 84.4, 0.8, 53, 84.4, 0.8), INK.byzantium, { tone: 0.8 });
    p.paint(curve([[43, 66], [42.6, 60], [47, 56.4], [51.4, 60], [51, 66], [48.6, 63], [45.4, 63]]), INK.bronze, { tone: 1.3 }).paint(curve([[46, 57], [43, 53], [47, 49.6], [54, 51], [57, 57], [53, 55.6], [49, 56.4]]), INK.pompey, { tone: 0.9 });
    return p;
  },
  // 절벽을 구르는 투구와 그것을 눈여겨보는 병사
  fallenHelmet() {
    const p = day(); ridge(p, INK.far, 60, 14, 6, 0.6); earth(p, 78, INK.grass, -0.2);
    p.paint(shape([[30, 92], [36, 62], [40, 40], [44, 24], [99, 22], [99, 96], [34, 96]], { round: 0.1 }), INK.rock, { tone: 0.2, detail: crag }); for (const [x, y, w] of [[42, 44, 12], [52, 56, 16], [40, 66, 12], [62, 72, 18], [70, 44, 14]]) p.paint(flat(x, y, w, 2.4, -0.2), INK.rock, { tone: 0.6 }).paint(flat(x, y + 2.4, w, 1.6), INK.rock, { tone: -0.9, edge: false });
    wall(p, 10, 15, INK.sand, { tone: 0.4, towers: [52, 74, 94], from: 44 }); guard(p, 66, 12, 0.62, INK.lydia, 'crest', { capInk: INK.cream });
    for (const [x, y, r] of [[48, 30, 0.6], [44, 38, 0.8]]) p.paint(ellipse(x, y, 3 * r, 1 * r), INK.sand, { tone: 0.8, edge: false }); const [hx, hy] = [35, 53]; p.paint(curve([[hx - 6, hy + 4], [hx - 7, hy - 3], [hx - 2, hy - 8], [hx + 5, hy - 6], [hx + 7, hy + 1], [hx + 5, hy + 7], [hx + 1.6, hy + 4], [hx - 2.6, hy + 5]]), INK.bronze, { tone: 1 }).paint(ellipse(hx - 1.4, hy + 3.4, 3.4, 1.8, 12), INK.black, { tone: 0.2 }).paint(curve([[hx - 5, hy - 6], [hx - 6, hy - 12], [hx + 2, hy - 14], [hx + 10, hy - 9], [hx + 11, hy + 1], [hx + 8, hy - 4], [hx + 2, hy - 8]]), INK.rome, { tone: 0.8 });
    for (const [a, b, c, d] of [[43, 38, 46, 31], [38, 38, 41, 31], [47, 42, 49, 36]]) p.line(INK.cream, 4, a, b, c, d, 0.7);
    folk(p, 58, 54, 1.05, INK.lydia, { cap: null, back: true, robe: false, legs: INK.cream, left: [-5, -20], right: [6, -18], stride: 1.8 });
    p.paint(curve([[0, 96], [0, 74], [8, 66], [20, 70], [28, 82], [30, 96]]), INK.leaf, { tone: -0.1, detail: (x, y) => (cloud(x * 2, y * 2, 5, 4) - 0.5) * 2.6 });
    folk(p, 17, 92, 1.45, INK.hide, { cap: 'band', capInk: INK.leather, skin: INK.jujube, robe: false, legs: INK.leather, look: 0.9, right: [4, -20.4], left: [-5, -8], trim: INK.persia });
    p.paint(curve([[2, 96], [4, 84], [12, 80], [22, 84], [32, 88], [34, 96]]), INK.leaf, { tone: 0.3, detail: (x, y) => (cloud(x * 2, y * 2, 5, 8) - 0.5) * 2.6 });
    return p;
  },
  // 장작더미 위의 크로이소스와 쏟아지는 비
  croesusPyre() {
    const p = sky(INK.iron, (y) => 0.6 + y / 40); for (const [x, y, r] of [[14, 12, 16], [40, 6, 18], [66, 10, 17], [90, 8, 14]]) p.paint(ellipse(x, y, r, r * 0.5), INK.iron, { tone: -0.2, edge: false, detail: (a, b) => (cloud(a, b, 7, 3) - 0.5) * 2 });
    acropolis(p, 62, -0.5); earth(p, 60, INK.leather, 0);
    for (let r = 0; r < 4; r += 1) for (let i = 0; i < 6 - (r > 1 ? 1 : 0); i += 1) p.paint(limb(30 + i * 7 + r * 1.4, 84 - r * 5, 2.2, 38 + i * 6 + r, 82 - r * 5, 2.2), INK.leather, { tone: noise(i, r, 4) - 0.2 });
    p.paint(limb(50, 66, 1.4, 50, 26, 1.4), INK.leather, { tone: 0.5 });
    croesus(p, 50, 66, 1.35, { left: [-1.6, -10], right: [1.6, -10], look: 0 }); p.paint(limb(46, 50, 0.9, 54, 50, 0.9), INK.bamboo, { tone: 0.8 }).paint(limb(46, 54, 0.9, 54, 54, 0.9), INK.bamboo, { tone: 0.6 });
    for (const [x, y, s] of [[31, 80, 0.7], [70, 80, 0.7], [40, 88, 0.6], [60, 88, 0.6]]) flame(p, x, y, s);
    king(p, 16, 90, 1.45, { look: 0.9, right: [8.6, -16], left: [-6, -9] });
    folk(p, 85, 90, 1.35, INK.persia, { cap: 'flute', capInk: INK.cream, robe: false, legs: INK.cream, left: [-6.6, -13], right: [1, -13], look: -0.8 }); p.paint(shape([[70, 70], [80, 70], [78, 78], [72, 78]], { round: 0.1 }), INK.leather, { tone: 0.6 }).paint(curve([[70, 70], [64, 66], [60, 69], [63, 73], [70, 74]]), INK.water, { tone: 1.4 });
    for (let i = 0; i < 90; i += 1) { const [x, y] = [noise(i, 1, 4) * SIZE, noise(i, 2, 4) * SIZE]; p.line(INK.water, 4, x, y, x - 1.4, y + 5, 0.5); }
    return p;
  },
  // 불탄 거리를 내려다보며 나란히 앉은 두 임금
  whoseTreasure() {
    const p = dusk(); acropolis(p, 46, 0); earth(p, 46, INK.sand, -0.3);
    for (const [x, y, s] of [[12, 56, 0.7], [30, 53, 0.55], [66, 53, 0.55], [84, 56, 0.7]]) house(p, x, y, s, -0.3); fire(p, 74, 51, 0.5); fire(p, 22, 52, 0.4);
    for (const [x, y] of [[26, 66], [46, 63], [68, 65]]) { folk(p, x, y, 0.72, INK.persia, { cap: 'hood', capInk: INK.sand, robe: false, legs: INK.cream, left: [-2, -14], right: [6, -14], look: 0.8 }); p.paint(shape([[x, y - 13.4], [x + 7, y - 13.4], [x + 7, y - 8], [x, y - 8]], { round: 0.1 }), INK.leather, { tone: 0.8 }).paint(ellipse(x + 3.4, y - 13.8, 3.2, 1.6), INK.bronze, { tone: 1.3 }); }
    p.paint(flat(0, 74, SIZE, 22), INK.stone, { tone: 0.2, detail: (x, y) => (x % 16 < 0.7 || y % 7 < 0.7 ? -0.9 : 0.1) }); for (const x of [4, 88]) p.paint(flat(x, 62, 5, 16), INK.stone, { tone: 0.5 });
    p.paint(flat(22, 84, 52, 6), INK.leather, { tone: 0.5 }).paint(flat(24, 90, 4, 6), INK.leather).paint(flat(68, 90, 4, 6), INK.leather);
    king(p, 35, 84, 1.45, { sit: true, look: 0.8, right: [5.6, -11] }); croesus(p, 62, 84, 1.45, { sit: true, look: -0.7, left: [-8, -14], right: [3, -9] });
    for (const [x, y] of [[48, 90], [50.6, 91], [47.4, 92.4]]) p.paint(ellipse(x, y, 1.6, 1.2), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 바닷가에서 물고기 이야기를 들려준다
  dancingFish() {
    const p = day(); p.paint(flat(0, 38, SIZE, 26), INK.water, { tone: -0.2, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.4 });
    p.paint(curve([[56, 40], [70, 30], [86, 33], [100, 28], [100, 40]]), INK.rock, { tone: 0.6, detail: crag }); temple(p, 82, 32, 0.42, INK.greek, 0.4);
    p.paint(curve([[-4, 100], [-4, 64], [20, 60], [50, 66], [78, 61], [100, 65], [100, 100]]), INK.sand, { tone: 0.5, detail: (x, y) => (cloud(x, y * 2, 9, 3) - 0.5) * 1.6 }); p.paint(limb(0, 64, 0.8, 50, 66.4, 0.8), INK.snow, { tone: 0.8, edge: false }).paint(limb(50, 66.4, 0.8, 99, 64, 0.8), INK.snow, { tone: 0.8, edge: false });
    p.paint(curve([[30, 92], [34, 76], [48, 71], [62, 77], [66, 92], [48, 95]]), INK.sand, { tone: -0.4, detail: (x, y) => (Math.floor(x + y) % 4 === 0 || Math.floor(x - y + 90) % 4 === 0 ? 1.6 : -0.8) });
    const fish = (x, y, s, t) => { const [c, d] = [Math.cos(t), Math.sin(t)]; const at = (a, b) => [x + (a * c - b * d) * s, y + (a * d + b * c) * s]; p.paint(curve([at(-3, 0), at(-0.6, -1.7), at(3, -0.6), at(4, 0.3), at(2.6, 1.3), at(-0.6, 1.7)]), INK.silver, { tone: 1 }).paint(shape([at(-2.6, 0), at(-5.6, -2), at(-5, 0), at(-5.6, 2)], { round: 0.1 }), INK.water, { tone: 0.8 }).dot(INK.black, 0, ...at(2.4, -0.2), 0.8, 0.8); };
    for (const [x, y, s, t] of [[38, 84, 1.3, -0.7], [50, 78, 1.5, -1.9], [58, 87, 1.3, 0.4], [45, 90, 1.2, 0.2], [54, 66, 1.4, -1.2], [40, 70, 1.2, -2.3]]) fish(x, y, s, t);
    king(p, 18, 88, 1.6, { look: 0.9, right: [2.4, -17.8], left: [-1.4, -16.8] }); p.paint(limb(18.6, 60.6, 0.8, 33, 64, 0.8), INK.cream, { tone: 0.6 });
    folk(p, 77, 86, 1.4, INK.snow, { cap: 'band', capInk: INK.leaf, trim: INK.greek, look: -0.8, pose: 'fold', skin: INK.skin }); folk(p, 90, 90, 1.35, INK.rome, { cap: null, trim: INK.rome, look: -0.8, long: 1, right: [4.6, -13] });
    return p;
  },
  // 칼을 내려놓고 악기를 배우는 거리
  lyreInsteadOfSword() {
    const p = day(); acropolis(p, 52, 0.2); slabs(p, 60, INK.sand, 0.2); for (const [x, y, s] of [[10, 64, 1.1], [86, 64, 1.1]]) house(p, x, y, s);
    column(p, 30, 28, 36, 0.8); column(p, 66, 28, 36, 0.8); p.paint(flat(24, 24, 48, 5), INK.cream, { tone: 0.4 });
    croesus(p, 48, 72, 1.3, { look: -0.4, pose: 'fold' });
    p.paint(flat(14, 82, 14, 4), INK.stone, { tone: 0.5 }); boy(p, 20, 86, 1.05, INK.lydia, { sit: true, look: 0.7, left: [0, -12], right: [5, -11], robe: true }); kithara(p, 25, 83, 0.95);
    person(p, 36, 92, 1.1, INK.water, { robe: true, look: -0.6, left: [-2, -11], right: [5, -13], hat: INK.ginger }); kithara(p, 41, 83, 1);
    gown(p, 82, 86, 1.25, INK.byzantium, INK.leather, { look: -0.7, reach: [-6, -13] }); p.paint(limb(70, 68, 0.7, 78, 66, 0.7), INK.bamboo, { tone: 1 });
    for (const [x, y, t] of [[54, 90, 0.1], [58, 94, -0.3], [62, 88, 0.4], [56, 85, -0.1]]) swordAt(p, x, y, t, 1.05); p.paint(ellipse(74, 91, 7, 3.4), INK.bronze, { tone: 0.6 }).paint(ellipse(74, 91, 2, 1.1), INK.rome, { tone: 0.9 });
    for (const [x, y] of [[31, 66], [60, 44], [38, 48]]) p.paint(ellipse(x, y, 1.3, 1), INK.leather, { tone: 0.8 }).paint(limb(x + 1, y, 0.35, x + 1, y - 5, 0.35), INK.leather, { tone: 0.8 });
    return p;
  },
  // 다시 만난 사카의 임금 부부
  swapPrisoners() {
    const p = sky(INK.water, (y) => 1.4 + y / 30); ridge(p, INK.far, 44, 10, 4, 0.8); field(p, 44, INK.bamboo, 0.2);
    for (const [x, y] of [[8, 52], [20, 50], [74, 50], [86, 52]]) rides(p, x, y + 4, 0.55, INK.saka, 'point', x % 3 ? INK.horse : INK.ginger, { capInk: INK.bamboo });
    standing(p, 14, 74, 0.95, INK.snow, { saddle: INK.saka });
    folk(p, 36, 86, 1.55, INK.saka, { cap: 'point', capInk: INK.bamboo, beard: INK.ginger, hair: INK.ginger, long: 1, robe: false, legs: INK.leather, look: 0.8, right: [6, -14], left: [-4, -9] });
    gown(p, 52, 87, 1.5, INK.rome, INK.ginger, { skin: INK.tan, look: -0.9, reach: [-6, -13] }); wearing(p, 52, 87, 1.5, 'point', INK.leaf); p.paint(limb(40, 66, 1.8, 54, 68, 1.6), INK.saka, { tone: 0.6 }).paint(ellipse(56, 68, 1.6, 1.6), INK.tan, { tone: 0.8 });
    for (const [x, y, ink] of [[68, 84, INK.water], [74, 90, INK.leaf]]) boy(p, x, y, 0.95, ink, { look: 0.8, pose: 'raise', skin: INK.skin });
    king(p, 86, 90, 1.5, { look: -0.8, left: [-6.4, -12], right: [4, -12] });
    tuftG(p, [[24, 92], [46, 94], [6, 90]], INK.bamboo);
    return p;
  },
  // 임금의 눈을 살피는 이집트의 의사
  eyeOfEgypt() {
    const p = hall({ ink: INK.adobe, floor: INK.sand, frieze: INK.persia });
    p.paint(flat(38, 22, 22, 28), INK.leather, { tone: 0.4 }).paint(flat(40, 24, 18, 24), INK.far, { tone: 1.6 }); cypress(p, 45, 48, 20); cypress(p, 53, 48, 16);
    p.paint(flat(18, 70, 24, 5), INK.leather, { tone: 0.6 }).paint(flat(20, 74, 3, 14), INK.leather).paint(flat(37, 74, 3, 14), INK.leather);
    king(p, 30, 82, 1.65, { look: 0.9, left: [-3, -9], right: [4, -9] });
    folk(p, 58, 84, 1.65, INK.snow, { cap: null, hair: INK.black, beard: null, skin: INK.jujube, trim: INK.kemet, look: -0.9, left: [-10.4, -20], right: [-5.4, -13] }); p.paint(limb(40.4, 51.6, 0.5, 36, 49.6, 0.3), INK.bronze, { tone: 1.2 });
    p.paint(flat(70, 68, 24, 4), INK.leather, { tone: 0.6 }).paint(flat(72, 72, 3, 18), INK.leather).paint(flat(89, 72, 3, 18), INK.leather); jug(p, 74, 68, 0.8, INK.water); jug(p, 82, 68, 1, INK.snow); jug(p, 90, 68, 0.75, INK.kemet);
    p.paint(ellipse(84, 40, 7, 3.4), INK.cream, { tone: 1 }).paint(ellipse(84, 40, 2.8, 2.9), INK.kemet, { tone: 0.6 }).paint(ellipse(84, 40, 1.2, 1.3), INK.black, { tone: 0 }).paint(limb(76, 35, 0.8, 92, 34.6, 0.8), INK.kemet, { tone: 0.3 }).paint(limb(82, 43.4, 0.7, 80, 50, 0.6), INK.kemet, { tone: 0.3 }).paint(limb(86, 43, 0.7, 92, 48, 0.6), INK.kemet, { tone: 0.3 });
    return p;
  },
  // 삼백예순 갈래로 나눈 강
  gyndesRiver() {
    const p = sky(INK.water, (y) => 1.6 + y / 34); ridge(p, INK.rock, 34, 14, 6, 0.6); earth(p, 34, INK.sand, 0.3);
    p.paint(curve([[47.4, 33], [48.6, 33], [53, 46], [54, 62], [64, 100], [30, 100], [42, 62], [43, 46]]), INK.water, { tone: 0.2, detail: (x, y) => (cloud(x * 2, y * 0.5, 7, 3) - 0.5) * 2.4 });
    for (const s of [-1, 1]) for (let i = 0; i < 7; i += 1) { const y = 40 + i * 8.4; const w = 0.7 + i * 0.32; p.paint(curve([[48 + s * (6 + i * 1.2), y - w], [48 + s * 24, y - 1 - w + i * 0.3], [48 + s * 52, y + 3 - w], [48 + s * 52, y + 3 + w], [48 + s * 24, y - 1 + w], [48 + s * (6 + i * 1.2), y + w * 1.4]]), INK.water, { tone: 0.5 }); }
    for (const [x, y, s, ink] of [[8, 50, 0.6, INK.persia], [84, 52, 0.6, INK.media], [31, 56, 0.66, INK.leaf], [66, 60, 0.7, INK.persia]]) { folk(p, x, y, s, ink, { cap: 'hood', capInk: INK.sand, robe: false, legs: INK.cream, left: [-2, -8], right: [4.6, -11], look: 0.6 }); p.paint(limb(x + 5 * s, y - 13 * s, 0.5 * s, x - 5 * s, y - 2 * s, 0.5 * s), INK.leather, { tone: 0.7 }).paint(ellipse(x - 6 * s, y - 1 * s, 2.2 * s, 1.8 * s), INK.iron, { tone: 0.8 }); stones(p, x - 9 * s, y + 1, 5 * s, 3, 4, INK.adobe); }
    // 물살에 떠내려가는 흰 말의 머리
    p.paint(limb(49, 68, 3.4, 46, 58, 2.4), INK.snow, { tone: 0.4 }).paint(curve([[43, 60], [44, 55], [49, 54], [50, 58], [41, 65], [39, 63]]), INK.snow, { tone: 0.9 }).paint(ellipse(48, 53, 0.9, 1.8), INK.snow, { tone: 0.8 }).dot(INK.black, 0, 45, 57.4, 1, 1); p.paint(ellipse(49, 69, 8, 2), INK.snow, { tone: 1, edge: false });
    king(p, 18, 92, 1.5, { look: 0.9, right: [8.6, -14.6] }); croesus(p, 82, 94, 1.45, { look: -0.8, right: [2, -17.4] });
    return p;
  },
  // 잔칫날 밤, 벽에 글을 쓰는 손
  writingOnWall() {
    const p = hall({ ink: INK.kemet, floor: INK.sand, frieze: INK.bronze, night: true, pillar: INK.leather });
    p.paint(ellipse(48, 32, 34, 18), INK.dawn, { tone: 0.4, edge: false, contrast: 0.6, detail: (x, y) => 1.4 - Math.hypot((x - 48) / 1.9, y - 32) / 9 });
    for (let i = 0; i < 9; i += 1) { const x = 74 - i * 4.8; for (const [a, b, c, d] of [[0, -4, 0, 3], [0, -4, -2.8, -3], [-2.6, -3, -2.8, 2]]) if ((i + a + c + 9) % 4 > 0.6) p.paint(limb(x + a, 30 + b, 0.7, x + c, 30 + d, 0.6), INK.yellow, { tone: 2, edge: false }); }
    p.paint(limb(22, 40, 3, 27, 34, 2.4), INK.snow, { tone: 0.9 }).paint(ellipse(28, 33, 2.8, 2.4), INK.skin, { tone: 1 }); for (const [dx, dy] of [[3.6, -2.6], [4.2, -0.6], [3.6, 1.4]]) p.paint(limb(28.6, 33, 0.9, 28.6 + dx, 33 + dy, 0.7), INK.skin, { tone: 1 }); p.paint(curve([[8, 46], [14, 42], [22, 37], [25, 41], [18, 48]]), INK.silver, { tone: 0.6, edge: false });
    for (const x of [16, 82]) { p.paint(limb(x, 80, 0.9, x, 50, 0.9), INK.bronze, { tone: 0.8 }); for (const dx of [-6, -3, 0, 3, 6]) p.paint(limb(x, 56, 0.6, x + dx, 51, 0.6), INK.bronze, { tone: 0.8 }).paint(ellipse(x + dx, 48.6, 0.9, 1.9), INK.dawn, { tone: 2.6, edge: false }); }
    folk(p, 34, 78, 1.35, INK.babylon, { cap: 'cone', capInk: INK.rome, skin: INK.pale, look: -0.7, left: [-7, -17], right: [6, -17], long: 1 });
    folk(p, 66, 78, 1.35, INK.water, { cap: 'hood', capInk: INK.cream, beard: INK.snow, hair: INK.snow, long: 1.6, look: -0.6, left: [-7, -20], trim: INK.snow });
    p.paint(shape([[6, 80], [90, 80], [97, 90], [0, 90]], { round: 0 }), INK.rome, { tone: 0.2 }).paint(flat(0, 90, SIZE, 6), INK.rome, { tone: -0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.2) }); for (const x of [14, 30, 56, 80]) goblet(p, x, 87, 1.1); tray(p, 44, 85, 7); for (const dx of [-3, 0, 3]) p.paint(ellipse(44 + dx, 83, 2, 2), INK.byzantium, { tone: 0.9 }); p.paint(ellipse(68, 87, 3, 1.4, 10), INK.bronze, { tone: 1 }).paint(curve([[70, 87], [76, 86], [78, 89], [71, 89]]), INK.jujube, { tone: 0.6 });
    return p;
  },
  // 활짝 열린 푸른 문과 바닥에 깐 가지
  openGate() {
    const p = day(); ziggurat(p, 82, 34, 0.55, 0.3); ishtar(p, 72); slabs(p, 72, INK.sand, 0.4);
    for (let i = 0; i < 26; i += 1) { const [x, y] = [28 + noise(i, 1, 6) * 42, 74 + noise(i, 2, 6) * 20]; p.paint(ellipse(x, y, 3.4, 1.1, noise(i, 3, 6) * 60 - 30), INK.leaf, { tone: 0.3 + noise(i, 4, 6) * 0.6 }); }
    kingRiding(p, 47, 86, 1.45); 
    for (const [x, y, s, ink, cap, more] of [[10, 82, 1.2, INK.cream, 'cone', { capInk: INK.snow, trim: INK.rome, right: [6, -20] }], [22, 92, 1.2, INK.leaf, 'band', { capInk: INK.rome, right: [6.4, -19] }], [88, 82, 1.2, INK.rome, 'band', { capInk: INK.bronze, left: [-6, -20] }], [77, 93, 1.2, INK.water, 'hood', { left: [-6.4, -19] }]]) { folk(p, x, y, s, ink, { cap, look: x < 48 ? 0.8 : -0.8, ...more }); const [hx, hy] = x < 48 ? more.right : more.left; const [a, b] = [x + hx * s, y + hy * s]; p.paint(limb(a, b, 0.5, a, b - 10, 0.4), INK.leaf, { tone: 0.2 }); for (const k of [3, 6, 9]) for (const t of [-1, 1]) p.paint(ellipse(a + t * 2, b - k, 2.4, 0.9, t * -35), INK.leaf, { tone: 0.9 }); }
    return p;
  },
  // 쐐기 글자를 새긴 진흙 원통
  clayCylinder() {
    const p = hall({ ink: INK.adobe, floor: INK.sand, frieze: INK.kemet });
    for (const [x, y] of [[26, 24], [26, 36], [70, 24], [70, 36]]) { p.paint(flat(x - 8, y + 6, 16, 1.6), INK.leather, { tone: 0.6 }); for (const dx of [-6, -1, 4]) p.paint(shape([[x + dx - 2, y - 1], [x + dx + 2, y - 1], [x + dx + 2, y + 6], [x + dx - 2, y + 6]], { round: 0.3 }), INK.sand, { tone: 0.5 }); }
    folk(p, 18, 84, 1.55, INK.snow, { cap: 'cone', capInk: INK.snow, beard: null, trim: INK.rome, look: 0.8, right: [6, -12] });
    king(p, 78, 84, 1.6, { look: -0.8, left: [-7, -13] });
    p.paint(flat(26, 80, 44, 5), INK.leather, { tone: 0.6 }).paint(flat(29, 85, 4, 11), INK.leather).paint(flat(63, 85, 4, 11), INK.leather);
    p.paint(curve([[28, 70], [31, 60], [38, 57], [58, 57], [65, 60], [68, 70], [65, 79], [58, 81], [38, 81], [31, 79]]), INK.adobe, { tone: 0.8, detail: (x, y) => (y > 76 ? -0.8 : 0) }); wedges(p, 34, 60, 29, 19, INK.leather, -0.2, 2.5);
    p.paint(ellipse(28.8, 70, 2, 6), INK.adobe, { tone: 0.1 });
    folk(p, 47, 58, 1.05, INK.cream, { cap: 'band', capInk: INK.babylon, beard: null, trim: INK.babylon, look: 0.1, right: [2, -8.6], left: [-5, -8] }); p.paint(limb(49, 49, 0.4, 53, 60, 0.3), INK.bamboo, { tone: 1 });
    return p;
  },
  // 바빌론을 떠나 고향으로 가는 길
  peopleGoHome() {
    const p = dusk(); sun(p, 24, 34, 8); ziggurat(p, 78, 48, 0.8, -0.3); wall(p, 42, 10, INK.adobe, { tone: -0.2, towers: [62, 78, 94], from: 54 }); dunes(p, 48, 0.2);
    p.paint(curve([[90, 52], [70, 56], [50, 64], [20, 74], [-4, 80], [-4, 100], [60, 100], [66, 76], [80, 62], [96, 54]]), INK.sand, { tone: 0.9 });
    for (const [x, y, s] of [[84, 58, 0.42], [77, 60, 0.45], [69, 62, 0.5]]) folk(p, x, y, s, [INK.water, INK.leaf, INK.rome][Math.floor(x) % 3], { cap: 'hood', capInk: INK.cream });
    p.paint(limb(6, 72, 1.8, 10, 34, 1.4), INK.leather, { tone: 0.4 }); for (let i = 0; i < 9; i += 1) p.paint(curve([[10, 35], [3 + i * 2.6 - 2, 40], [0 + i * 3, 58 + (i % 3) * 3], [1.4 + i * 3, 58 + (i % 3) * 3], [6 + i * 2.6 - 2, 40]]), INK.leaf, { tone: 0.2 + (i % 2) * 0.5 });
    camel(p, 68, 82, 0.95, { load: INK.water }); 
    folk(p, 24, 92, 1.45, INK.water, { cap: 'hood', capInk: INK.snow, beard: INK.snow, long: 1.4, look: -0.4, right: [6, -12] }); p.paint(limb(33, 94, 0.9, 33, 66, 0.9), INK.leather, { tone: 0.7 });
    boy(p, 46, 93, 1.1, INK.adobe, { robe: true, look: -0.7, hat: INK.hair, skin: INK.tan, pose: 'fold' }); wearing(p, 46, 93, 1.1, 'hood', INK.sand); kithara(p, 54, 80, 1.05); p.paint(limb(43, 77, 0.6, 54, 80, 0.6), INK.leather, { tone: 0.8 });
    gown(p, 85, 94, 1.3, INK.rome, INK.hair, { skin: INK.tan, look: -0.8 }); p.paint(curve([[79, 72], [80, 62], [85, 58.6], [90, 62], [91, 72], [89, 64], [85, 62], [81, 64]]), INK.cream, { tone: 0.6 }); p.paint(ellipse(84, 81, 4, 2.6), INK.cream, { tone: 0.8 }).paint(ellipse(81.4, 80, 1.8, 1.7), INK.tan, { tone: 0.9 });
    return p;
  },
  // 물길이 반듯하게 가르는 정원
  fourGardens() {
    const p = day(); ridge(p, INK.far, 38, 16, 7, 0.6); field(p, 40, INK.grass, 0.5);
    for (const [x, y, h] of [[6, 52, 28], [16, 50, 24], [80, 50, 24], [90, 52, 28]]) cypress(p, x, y, h);
    p.paint(flat(26, 28, 44, 4), INK.leather, { tone: 0.6 }).paint(flat(24, 24, 48, 4.6), INK.stone, { tone: 0.6 }); for (const x of [29, 38, 47, 56, 65]) p.paint(limb(x + 0.8, 32, 1.4, x + 0.8, 51, 1.5), INK.snow, { tone: 0.4 }).paint(flat(x - 1.6, 50, 5, 2.4), INK.stone, { tone: 0.2 }); p.paint(flat(24, 52, 48, 3), INK.stone, { tone: 0.5 });
    p.paint(shape([[45, 55], [51, 55], [57, 96], [39, 96]], { round: 0 }), INK.stone, { tone: 0.7 }).paint(shape([[46.4, 55], [49.6, 55], [54, 96], [42, 96]], { round: 0 }), INK.water, { tone: 0.7, detail: (x, y) => (Math.floor(y * 0.8 + Math.sin(x)) % 4 === 0 ? 1 : 0) }); p.paint(flat(0, 64, SIZE, 5), INK.stone, { tone: 0.7 }).paint(flat(0, 65.4, SIZE, 2.4), INK.water, { tone: 0.7 }); p.paint(flat(41, 62, 14, 9), INK.stone, { tone: 0.9 }).paint(flat(43, 63.6, 10, 5.8), INK.water, { tone: 1 });
    for (const [x, y] of [[12, 60], [28, 60], [68, 60], [84, 60]]) { p.paint(limb(x, y + 2, 0.9, x, y - 4, 0.8), INK.leather, { tone: 0.4 }).paint(ellipse(x, y - 8, 6, 5), INK.leaf, { tone: 0.3, detail: (a, b) => (cloud(a * 2, b * 2, 4, 5) - 0.5) * 2 }); for (const [dx, dy] of [[-3, -8], [2, -10], [3, -6], [-1, -5]]) p.paint(ellipse(x + dx, y + dy, 1.3, 1.3), INK.rome, { tone: 1 }); }
    for (let i = 0; i < 24; i += 1) { const [x, y] = [noise(i, 1, 8) * 96, 74 + noise(i, 2, 8) * 20]; if (Math.abs(x - 48) > 11) p.paint(ellipse(x, y, 1.1, 0.9), [INK.pompey, INK.yellow, INK.rome][i % 3], { tone: 1.2 }); }
    king(p, 24, 90, 1.55, { look: 0.8, right: [6, -13], beard: INK.iron }); p.paint(limb(33.6, 92, 0.9, 33.2, 52, 0.9), INK.leather, { tone: 0.7 }).paint(curve([[30.6, 86], [36.6, 86], [36, 93], [33.6, 95], [31.2, 93]]), INK.iron, { tone: 0.8 });
    spaco(p, 72, 90, 1.5, { old: true, look: -0.8, reach: [-7, -14] }); p.paint(ellipse(60.6, 68, 2.2, 2.2), INK.rome, { tone: 1.1 }).paint(shape([[59.8, 66], [60.6, 64], [61.6, 66]], { round: 0 }), INK.rome, { tone: 0.6 });
    return p;
  },
  // 강가의 막사에서 들려주는 바퀴 이야기
  turningWheel() {
    const p = dusk(); const [cx, cy] = [48, 41]; p.paint(ellipse(cx, cy, 21, 21), INK.bronze, { tone: 1.4, edge: false }).paint(ellipse(cx, cy, 17.6, 17.6), INK.dawn, { tone: 1.2, edge: false }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(cx, cy, 1, 18.6, i * 45), INK.bronze, { tone: 1.3, edge: false }); p.paint(ellipse(cx, cy, 4, 4), INK.bronze, { tone: 1.6, edge: false });
    // 바퀴 위에 선 사람, 옆에서 굴러 떨어지는 사람
    king(p, cx, cy - 19.6, 0.6, { pose: 'raise' }); crouch(p, cx + 18, cy - 7, 0.6, INK.lydia, { side: 1, low: true }); crouch(p, cx - 19, cy - 1, 0.6, INK.media, { side: 1, low: false });
    p.paint(flat(0, 58, SIZE, 10), INK.water, { tone: 0, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.6 }); earth(p, 67, INK.sand, 0.1); 
    pavilion(p, 90, 72, 0.9, INK.persia); eagle(p, 6, 88, 30, 0.8);
    croesus(p, 32, 91, 1.55, { look: 0.8, right: [7.6, -17], left: [-5, -10] }); king(p, 62, 91, 1.55, { look: -0.8, right: [1.6, -17], left: [-3, -10], beard: INK.iron }); folk(p, 82, 92, 1.3, INK.rome, { cap: 'flute', capInk: INK.bronze, skin: INK.pale, look: -0.8, long: 0 });
    return p;
  },
  // 두 날개로 세상에 그늘을 드리운 젊은이
  wingedSon() {
    const p = starry(); p.paint(ellipse(48, 34, 46, 30), INK.far, { tone: 0.4, edge: false, detail: (x, y) => 1.1 - Math.hypot((x - 48) / 1.5, y - 34) / 15 });
    p.paint(curve([[4, 58], [12, 50], [24, 54], [36, 50], [40, 60], [26, 64], [10, 64]]), INK.grass, { tone: -0.3, detail: crag }).paint(curve([[56, 60], [60, 50], [74, 53], [88, 49], [94, 58], [84, 64], [64, 65]]), INK.sand, { tone: -0.4, detail: crag }); p.paint(curve([[40, 60], [46, 54], [54, 54], [56, 60], [52, 66], [44, 66]]), INK.water, { tone: 0.2 });
    for (const s of [-1, 1]) for (const [row, ink] of [[2, INK.kemet], [1, INK.rome], [0, INK.bronze]]) for (let i = 8; i >= 0; i -= 1) { const t = i / 8; const [x, y] = [48 + s * (6 + t * (24 + row * 5)), 26 - t * 8 + row * 5]; p.paint(ellipse(x, y + 4, 2.4, 6 + row * 1.5 - t, s * (-14 - t * 34)), ink, { tone: 0.6 - (s > 0 ? 0.3 : 0) }); }
    folk(p, 48, 54, 1.25, INK.persia, { cap: 'flute', capInk: INK.bronze, beard: INK.hair, long: -0.2, skin: INK.skin, look: 0, pose: 'open' });
    p.paint(curve([[0, 100], [0, 74], [48, 70], [96, 74], [96, 100]]), INK.leather, { tone: -0.5 }); p.paint(flat(8, 84, 80, 8), INK.leather, { tone: 0.4 }).paint(curve([[10, 86], [18, 76], [42, 74], [72, 77], [86, 81], [88, 88], [10, 88]]), INK.persia, { tone: 0.2, detail: (x, y) => (Math.floor(x * 0.6 + y) % 8 === 0 ? -0.9 : 0.1) }).paint(ellipse(19, 79, 11, 5), INK.cream, { tone: 0.8 }); sleeper(p, 22, 74, 6, { hat: INK.iron, beard: INK.iron }); p.paint(limb(46, 78, 2, 56, 80, 1.6), INK.persia, { tone: 0.8 }).paint(ellipse(58, 80, 1.7, 1.6), INK.skin, { tone: 0.6 });
    p.paint(flat(76, 74, 15, 3), INK.leather, { tone: 0.7 }).paint(shape([[78, 74], [77, 67], [80, 70], [83.4, 65], [87, 70], [90, 67], [89, 74]], { round: 0.05 }), INK.bronze, { tone: 1.2 }); for (const x of [80.4, 83.5, 86.6]) p.paint(ellipse(x, 72, 0.9, 0.9), INK.water, { tone: 1.2 });
    return p;
  },
  // 떠오르는 해 앞에서 맹세하는 여왕
  sunOath() {
    const p = sky(INK.massagetae, (y) => 1.4 + y / 36); for (let i = 0; i < 24; i += 1) { const t = (i * TAU) / 24; p.paint(limb(48 + Math.cos(t) * 27, 40 + Math.sin(t) * 27, 1.4, 48 + Math.cos(t) * (36 + (i % 2) * 8), 40 + Math.sin(t) * (36 + (i % 2) * 8), 0.5), INK.yellow, { tone: 1.2, edge: false }); }
    p.paint(ellipse(48, 40, 24, 24), INK.yellow, { tone: 2, edge: false, detail: (x, y) => 1 - Math.hypot(x - 48, y - 40) / 18 }); field(p, 60, INK.bamboo, -0.3);
    for (const [x, y, s] of [[8, 66, 0.7], [22, 64, 0.62], [76, 64, 0.62], [90, 66, 0.7]]) rides(p, x, y + 4, s, INK.massagetae, 'gold', INK.horse, { capInk: INK.leather });
    rides(p, 46, 90, 1.7, INK.massagetae, 'gold', INK.snow, { capInk: INK.rome, hand: [8, -25], skin: INK.tan }); p.paint(limb(59.6, 64, 0.9, 59.6, 22, 0.9), INK.leather, { tone: 0.7 }).paint(shape([[59.6, 14], [62, 21], [59.6, 25], [57.2, 21]], { round: 0.4 }), INK.bronze, { tone: 1.2 }); for (const [x, y] of [[62, 78], [58, 82], [66, 74]]) p.paint(ellipse(x, y, 1.6, 1.6), INK.bronze, { tone: 1.4 });
    folk(p, 14, 92, 1.4, INK.cream, { cap: 'gold', capInk: INK.snow, beard: INK.snow, hair: INK.snow, long: 1.6, look: 0.8, right: [6, -21], left: [-6, -20], trim: INK.massagetae }); kneeler(p, 84, 92, 1.3, INK.massagetae, { side: -1, hat: INK.leather, skin: INK.tan });
    return p;
  },
  // 해 진 벌판에 홀로 선 여왕과 꺾인 독수리 깃발
  manyEndings() {
    const p = sky(INK.jujube, (y) => 0.4 + y / 30); p.paint(ellipse(72, 48, 10, 10), INK.dawn, { tone: 2.4 }); ridge(p, INK.night, 54, 10, 6, 0.8); earth(p, 54, INK.leather, 0);
    for (const [x, y, t] of [[8, 74, -1.4], [16, 68, -1.8], [84, 70, -1.3], [92, 80, -1.7], [30, 64, -1.2], [66, 63, -1.75]]) { const [c, d] = [Math.cos(t), Math.sin(t)]; p.paint(limb(x, y, 0.6, x + c * 24, y + d * 24, 0.6), INK.leather, { tone: 0.2 }); if (x % 4) p.paint(shape([[x + c * 29, y + d * 29], [x + c * 24 + 1.6, y + d * 24], [x + c * 24 - 1.6, y + d * 24]], { round: 0.3 }), INK.steel, { tone: 0.6 }); }
    standing(p, 76, 76, 0.95, INK.snow, { saddle: INK.yellow });
    p.paint(ellipse(26, 82, 7, 4, 10), INK.sand, { tone: 0.1 }).paint(ellipse(26, 82, 2, 1.4), INK.persia, { tone: 0.6 }); 
    // 꺾인 독수리 깃대와 땅에 떨어진 금관
    eagle(p, 85, 94, 15, 1.1); p.paint(limb(58, 93, 1, 76, 90, 1), INK.leather, { tone: 0.6 });
    p.paint(shape([[14, 93], [13, 87], [16, 89], [18, 86], [20, 89], [23, 87], [22, 93]], { round: 0.05 }), INK.bronze, { tone: 1.2 });
    gown(p, 47, 86, 1.75, INK.massagetae, INK.hair, { skin: INK.tan, look: 0.6 }); wearing(p, 47, 86, 1.75, 'gold', INK.rome); tears(p, 47, 86, 1.75);
    tuftG(p, [[34, 90], [60, 80], [6, 90]], INK.bamboo);
    return p;
  },
  // 정원 가운데의 여섯 단 돌무덤
  tombOfCyrus() {
    const p = dusk(); sun(p, 18, 30, 7); ridge(p, INK.far, 48, 16, 5, 0.4); field(p, 50, INK.grass, 0.2);
    for (const [x, y, h] of [[6, 62, 32], [16, 58, 26], [82, 58, 26], [92, 62, 32]]) cypress(p, x, y, h);
    steps(p, 49, 66, 56, 22, 6, INK.sand, 0.3); p.paint(flat(36, 24, 26, 20), INK.sand, { tone: 0.6, detail: bricks }).paint(shape([[33, 25], [49, 12], [65, 25]], { round: 0.05 }), INK.sand, { tone: 0.9, detail: (x, y) => (y % 5 < 0.6 ? -0.8 : 0.1) }).paint(flat(45, 31, 8, 13), INK.black, { tone: 0.3 }); p.paint(ellipse(49, 21, 2.2, 2.2), INK.bronze, { tone: 0.9 });
    p.paint(shape([[0, 72], [96, 66], [96, 70], [0, 77]], { round: 0 }), INK.stone, { tone: 0.6 }).paint(shape([[0, 73.4], [96, 67.2], [96, 69], [0, 75.6]], { round: 0 }), INK.water, { tone: 0.8 });
    croesus(p, 28, 90, 1.5, { sit: true, look: 0.8 }); p.paint(flat(18, 91, 20, 4), INK.stone, { tone: 0.4 });
    spaco(p, 60, 90, 1.5, { old: true, look: -0.3, reach: [6, -12] }); tears(p, 60, 90, 1.5); for (const [x, y, ink] of [[69, 71, INK.pompey], [72, 72, INK.rome], [70, 68, INK.yellow]]) p.paint(limb(x, y, 0.4, 69.4, 78, 0.4), INK.leaf, { tone: 0.6 }).paint(ellipse(x, y, 1.6, 1.5), ink, { tone: 1.2 });
    folk(p, 84, 92, 1.35, INK.rome, { cap: 'flute', capInk: INK.bronze, skin: INK.pale, look: -0.8, long: 0, pose: 'fold' });
    return p;
  },
};
