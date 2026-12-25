import { deer, ox } from './beasts.js';
import { INK } from './palette.js';
import { crouch, elephant, gown, horseBody, horseHead, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, ridge, starry, waves } from './scene-parts.js';
import { field, palm, sun } from './scenes-hellas.js';
import { bristle, dusk } from './scenes-suleiman.js';
import { stones, tears } from './scenes-timur.js';

// 찬드라굽타 편의 배경. 나무 성벽과 해자, 왕을 지키는 여자 무사는 메가스테네스를, 나무집의 둥근 지붕과 난간은 바르후트의 돋을새김을 참고했고 나머지는 게임용 각색이다.

const TAU = Math.PI * 2;
const T = INK.tan;
const U = INK.umber;
const G = INK.mahogany;
export const day = () => new Pixels().paint(FULL, INK.water, { tone: 0.5, detail: (x, y) => y / 32 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.1 });
export const earth = (p, top, ink = INK.sand, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 11, 3) - 0.5) * 1.8 });
const planks = (x, y) => (y % 6 < 0.6 || (x + (Math.floor(y / 6) % 2) * 9) % 19 < 0.6 ? -0.9 : 0.1);
export const crag = (x, y) => (cloud(x * 1.2, y * 0.6, 9, 7) - 0.5) * 2.6 + (Math.floor(x + Math.sin(y * 0.3) * 2) % 9 === 0 ? -0.8 : 0);
const straw = (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.2);
const wound = (x, y, s) => (px, py) => (Math.abs(((py - y + (px - x) * 0.45) / s + 80) % 1.5) < 0.35 ? -1.1 : 0.2);
export const tuft = (p, list, ink = INK.leaf) => { for (const [x, y, s = 1] of list) for (const t of [-30, -8, 14, 34]) p.paint(ellipse(x + t * 0.05 * s, y - 2.4 * s, 0.6 * s, 3 * s, t), ink, { tone: 0.3, edge: false }); };
const moonAt = (p, x, y, r) => p.paint(ellipse(x, y, r * 1.5, r * 1.5), INK.cream, { tone: 0, edge: false, contrast: 0.2, clip: (a, b) => noise(Math.floor(a * 2), Math.floor(b * 2), 5) < 0.4 }).paint(ellipse(x, y, r, r), INK.cream, { tone: 1.8, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 1.4 });
const glow = (p, x, y, r) => p.paint(ellipse(x, y, r, r), INK.dawn, { tone: 0.6, edge: false, contrast: 0.3, clip: (a, b) => noise(Math.floor(a * 2), Math.floor(b * 2), 5) < (1 - Math.hypot(a - x, b - y) / r) * 0.42 });

// ---- 사람

// 머리에 쓴 것과 머리 모양. (x, y)는 두 발 사이의 바닥이다.
const HATS = {
  turban(at, p, s, ink, { x, y, ball = INK.snow, moon = false, plume = false }) {
    if (plume) for (const [dx, t] of [[-2, -22], [0.4, 4]]) p.paint(ellipse(...at(dx, -31), 1.1 * s, 3 * s, t), INK.leaf, { tone: 0.8 }).paint(ellipse(...at(dx + t * 0.02, -32), 0.6 * s, 0.9 * s), INK.pompey, { tone: 0 });
    p.paint(curve([at(-4.2, -21.4), at(-4.5, -24.6), at(-2.6, -27.6), at(0.4, -28.4), at(3.4, -27.2), at(4.6, -24.4), at(4.2, -21.4), at(0, -22.9)]), ink, { tone: 0.5, detail: wound(x, y, s) }).paint(ellipse(...at(2.2, -27), 1.9 * s, 1.7 * s), ball, { tone: 0.7 }).paint(limb(...at(-4, -22.2), 0.42 * s, ...at(4, -22.2), 0.42 * s), INK.bronze, { tone: 1 });
    if (moon) p.paint(curve([at(-2.6, -26), at(-2, -24.2), at(-0.6, -23.6), at(0.6, -24.6), at(0.6, -26), at(-0.4, -24.8), at(-1.6, -24.8)]), INK.bronze, { tone: 1.6, edge: false });
  },
  // 난다의 부채 모양 금관
  fan(at, p, s, ink, { x, y }) { p.paint(curve([at(-3, -25), at(-5.4, -28), at(-3, -31.4), at(0, -32.4), at(3, -31.4), at(5.4, -28), at(3, -25)]), INK.bronze, { tone: 0.8, detail: (a, b) => (Math.floor(Math.atan2(b - y + 24 * s, a - x) * 8) % 2 ? -0.9 : 0.4) }).paint(curve([at(-4.2, -21.4), at(-4.3, -24.4), at(-2, -26.6), at(2, -26.6), at(4.3, -24.4), at(4.2, -21.4), at(0, -22.9)]), ink, { tone: 0.5 }).paint(limb(...at(-4, -22.2), 0.5 * s, ...at(4, -22.2), 0.5 * s), INK.bronze, { tone: 1.1 }); },
  // 정수리에 튼 상투
  knot(at, p, s, ink) { p.paint(ellipse(...at(0.6, -27.4), 2.2 * s, 2 * s), INK.hair, { tone: 0.6 }).paint(limb(...at(-1, -25.8), 0.5 * s, ...at(2.2, -25.8), 0.5 * s), ink, { tone: 0.9 }).paint(limb(...at(-3.8, -22.8), 0.45 * s, ...at(3.8, -22.8), 0.45 * s), ink, { tone: 0.8 }); },
  // 묶지 않고 길게 늘어뜨린 브라만의 머리 다발
  loose(at, p, s) { p.paint(curve([at(-0.6, -26), at(0.4, -28.8), at(3.6, -28), at(5.8, -23.6), at(6, -16.4), at(4.8, -13.6), at(4.6, -19), at(3, -24)]), INK.black, { tone: 0.6 }); },
  tied(at, p, s) { p.paint(ellipse(...at(0.4, -27), 1.9 * s, 1.8 * s), INK.black, { tone: 0.8 }).paint(limb(...at(-0.8, -25.6), 0.4 * s, ...at(1.6, -25.6), 0.4 * s), INK.snow, { tone: 1 }); },
  leaves(at, p, s) { for (const [dx, t] of [[-3, -50], [-1.2, -20], [1.2, 20], [3, 50]]) p.paint(ellipse(...at(dx, -25.4 + Math.abs(dx) * 0.4), 0.7 * s, 1.8 * s, t), INK.leaf, { tone: 0.9 }); },
  fur(at, p, s) { p.paint(curve([at(-4.4, -21), at(-4.5, -25), at(-2, -28), at(2, -28), at(4.5, -25), at(4.4, -21), at(0, -22.8)]), INK.hide, { tone: 0.6 }).paint(shape([at(-3.6, -22.4), at(-3, -26), at(-1.4, -24), at(0, -27.6), at(1.4, -24), at(3, -26), at(3.6, -22.4)], { round: 0.1 }), INK.bronze, { tone: 1.1 }); },
  crest(at, p, s, ink) { p.paint(curve([at(-1, -26), at(-3.6, -31), at(0, -33), at(4.6, -31), at(6.8, -25), at(6, -19), at(4.4, -24), at(2, -27)]), ink, { tone: 0.6 }).paint(curve([at(-4.2, -20.6), at(-4, -25), at(-2, -27.4), at(1, -27.8), at(3.8, -25.4), at(4.4, -20.6), at(3.2, -22), at(0, -22.6), at(-3, -22)]), INK.bronze, { tone: 0.6 }); },
};
// 맨가슴에 띠를 두르고 무릎까지 오는 흰 천을 감은 사람. robed면 어깨까지 덮는 옷이다.
export function folk(p, x, y, s, cloth, { sash = INK.maurya, cap = 'turban', capInk = INK.snow, ball = sash, moon = false, plume = false, skin = T, hair = INK.hair, beard = null, long = 0.3, tache = false, gold = 1, cord = false, robed = false, scale = null, ...more } = {}) {
  const lift = more.sit ? 6.4 * s : 0;
  const at = (dx, dy) => [x + dx * s, y + lift + dy * s];
  const pleat = (px) => (Math.abs(((px - x) / s + 40) % 1.3) < 0.36 ? -0.9 : 0.2);
  person(p, x, y, s, robed ? cloth : scale ?? skin, { hat: hair, skin, robe: false, legs: cloth, boots: skin, ...more, wear: () => {
    if (!robed) p.paint(curve([at(-3.5, -11.6), at(3.5, -11.6), at(4.7, more.sit ? -7.4 : -4.6), at(0, more.sit ? -6.6 : -3.8), at(-4.7, more.sit ? -7.4 : -4.6)]), cloth, { tone: 0.4, detail: pleat });
    p.paint(limb(...at(-3.2, -16.2), 0.95 * s, ...at(3.2, -11.4), 0.95 * s), sash, { tone: 0.6 }).paint(limb(...at(-3.4, -11), 0.55 * s, ...at(3.4, -11), 0.55 * s), sash, { tone: 0.9 });
    if (cord) p.paint(limb(...at(3, -16.4), 0.22 * s, ...at(-3.2, -11), 0.22 * s), INK.snow, { tone: 1.4 });
    for (let g = 0; g < gold; g += 1) p.paint(curve([at(-2.6 - g * 0.5, -16.8), at(0, -14.4 + g * 1.3), at(2.6 + g * 0.5, -16.8), at(2.9 + g * 0.5, -16), at(0, -13.6 + g * 1.3), at(-2.9 - g * 0.5, -16)]), INK.bronze, { tone: 1.1 });
    more.wear?.(p);
  } });
  if (!more.back) {
    if (beard) bristle(p, x, y + lift, s, beard, long);
    if (tache) for (const side of [-1, 1]) p.paint(limb(...at(0.2, -18.5), 0.26 * s, ...at(side * 1.7, -18), 0.18 * s), hair, { tone: 0, edge: false });
    if (gold) for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.4, -18.6), 0.6 * s, 0.8 * s), INK.bronze, { tone: 1.2 });
  }
  if (cap) HATS[cap](at, p, s, capInk, { x, y: y + lift, ball, moon, plume });
}
// 찬드라굽타. 왕이 되기 전에는 상투에 띠만 매고, 왕이 된 뒤에는 초승달을 단 흰 터번을 쓴다.
const king = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.snow, { tache: true, moon: true, plume: true, gold: 2, ...more });
const youth = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.cream, { cap: 'knot', capInk: INK.maurya, gold: 0, ...more });
const child = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.sand, { cap: null, gold: 0, sash: INK.sand, ...more });
const chanakya = (p, x, y, s, { tied = false, ...more } = {}) => folk(p, x, y, s, INK.sand, { cap: tied ? 'tied' : 'loose', skin: U, hair: INK.black, sash: INK.sand, gold: 0, cord: true, ...more });
const monk = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.snow, { cap: null, hair: INK.stone, sash: INK.snow, gold: 0, skin: U, ...more });
const nanda = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.snow, { cap: 'fan', capInk: INK.nanda, sash: INK.nanda, gold: 3, tache: true, ...more });
const rakshasa = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.snow, { cap: 'tied', hair: INK.iron, beard: INK.iron, long: 0.7, sash: INK.nanda, cord: true, ...more });
const parvata = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.india, { cap: 'fur', robed: true, skin: INK.skin, hair: INK.ginger, beard: INK.ginger, long: 0.9, sash: INK.hide, boots: INK.leather, ...more });
const greek = (p, x, y, s, ink = INK.seleucid, more = {}) => { person(p, x, y, s, INK.cream, { hat: INK.leather, robe: false, legs: INK.skin, boots: INK.leather, ...more, wear: () => p.paint(curve([[x - 3.8 * s, y - 16.2 * s], [x - 0.4 * s, y - 16.8 * s], [x + 4 * s, y - 11 * s], [x + 4.6 * s, y - 5 * s], [x + 1.6 * s, y - 8 * s]]), ink, { tone: 0.4 }) }); if (more.crest) HATS.crest((dx, dy) => [x + dx * s, y + dy * s], p, s, ink); };
// 겉천을 머리에 얹은 여자
export const lady = (p, x, y, s, ink, { veil = ink, trim = INK.bronze, skin = T, hair = INK.black, ...more } = {}) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  if (veil) p.paint(curve([at(-3, -25.4), at(-5, -20), at(-5.8, -9), at(5.8, -9), at(5, -20), at(3, -25.4)]), veil, { tone: -0.1 });
  gown(p, x, y, s, ink, hair, { skin, ...more });
  p.paint(limb(...at(-3, -16), 0.9 * s, ...at(2.8, -11), 0.8 * s), veil ?? trim, { tone: 0.5 });
  if (veil) p.paint(curve([at(-4.2, -19), at(-4.6, -23), at(-2.8, -26.6), at(0, -27.6), at(2.8, -26.6), at(4.6, -23), at(4.2, -19), at(3.4, -23), at(0, -25.4), at(-3.4, -23)]), veil, { tone: 0.7 });
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.2, -18.4), 0.55 * s, 0.75 * s), trim, { tone: 1.2 });
  p.paint(ellipse(...at(0.3, -22), 0.32 * s, 0.42 * s), INK.rome, { tone: 0.8, edge: false });
};
const guard = (p, x, y, s, ink = INK.maurya, more = {}) => folk(p, x, y, s, INK.snow, { spear: true, sash: ink, capInk: ink, ball: INK.snow, tache: true, ...more });
const nandaGuard = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.snow, { spear: true, sash: INK.nanda, cap: 'knot', capInk: INK.nanda, gold: 0, ...more });
export const baby = (p, x, y, s, wrap = INK.snow) => p.paint(ellipse(x, y, 4.4 * s, 2.4 * s, -14), wrap, { tone: 0.6 }).paint(ellipse(x - 3.2 * s, y - 0.8 * s, 1.8 * s, 1.7 * s), T, { tone: 0.8 }).dot(INK.black, 0, x - 3.8 * s, y - 1 * s, 0.7, 0.7).dot(INK.black, 0, x - 2.4 * s, y - 1 * s, 0.7, 0.7);

// ---- 물건과 집

// 둥근 초가지붕의 오두막
export function hut(p, x, y, s, tone = 0, door = true) {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(shape([at(-11, 0), at(-11, -11), at(11, -11), at(11, 0)], { round: 0 }), INK.adobe, { tone: tone - 0.1, detail: (a, b) => (cloud(a, b, 4, 3) - 0.5) * 1.2 });
  p.paint(curve([at(-14, -9.6), at(-11.6, -16), at(-5, -21), at(0, -22), at(5, -21), at(11.6, -16), at(14, -9.6), at(0, -11.6)]), INK.sand, { tone: tone + 0.3, detail: straw });
  if (door) p.paint(curve([at(-3.4, 0), at(-3.4, -6), at(0, -9), at(3.4, -6), at(3.4, 0)]), INK.black, { tone: 0.4 });
}
export const banyan = (p, x, y, s, tone = 0) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  for (const [dx, w] of [[-13, 0.8], [-8, 1], [9, 1], [14, 0.8]]) p.paint(limb(...at(dx, -26), w * s, ...at(dx * 1.02, 0), w * 1.2 * s), INK.leather, { tone: tone - 0.2 });
  p.paint(curve([at(-5, 0.6), at(-3, -10), at(-3.4, -26), at(3.6, -26), at(3, -10), at(6, 0.6), at(0, -1)]), INK.leather, { tone: tone + 0.2, detail: (a) => (Math.floor(a) % 3 === 0 ? -0.9 : 0.2) });
  for (const [dx, dy, r, t] of [[-15, -29, 9, -0.2], [15, -29, 9, -0.4], [-8, -35, 10, 0.2], [8, -36, 10, 0], [0, -40, 9, 0.5]]) p.paint(ellipse(...at(dx, dy), r * 1.2 * s, r * 0.72 * s), INK.leaf, { tone: tone + t, detail: (a, b) => (cloud(a * 1.8, b * 1.8, 5, 9) - 0.5) * 2.6 });
};
// 화살 구멍과 망루가 있는 나무 성벽
function timberWall(p, y, h = 22, { tone = 0, gate = 48, open = false, from = 0, to = SIZE } = {}) {
  for (let x = from; x < to; x += 3.2) p.paint(shape([[x, y], [x, y - h], [x + 1.6, y - h - 2.6], [x + 3.2, y - h], [x + 3.2, y]], { round: 0 }), INK.leather, { tone: tone + 0.4 + (noise(x, 1, 3) - 0.5) * 0.7 });
  for (const dy of [h * 0.32, h * 0.8]) p.paint(flat(from, y - dy, to - from, 1.4), INK.leather, { tone: tone + 0.8 });
  for (let x = from + 5; x < to - 4; x += 8) p.paint(flat(x, y - h * 0.62, 1.3, 3), INK.black, { tone: 0 });
  const near = gate === null ? [] : [gate - 17, gate + 9];
  for (const x of [...[from + 8, to - 14].filter((one) => near.every((other) => Math.abs(one - other) > 14)), ...near]) {
    p.paint(flat(x, y - h - 9, 8, h + 9), INK.leather, { tone: tone + 0.6, detail: (a, b) => (Math.floor(b) % 4 === 0 ? -0.9 : 0.1) }).paint(curve([[x - 2.6, y - h - 8], [x, y - h - 13], [x + 4, y - h - 16], [x + 8, y - h - 13], [x + 10.6, y - h - 8]]), INK.rome, { tone: tone + 0.3, detail: straw }).paint(flat(x + 2.6, y - h - 5.4, 2.8, 3), INK.black, { tone: 0.2 });
  }
  if (gate !== null) p.paint(curve([[gate - 9, y], [gate - 9, y - h * 0.7], [gate, y - h * 1.02], [gate + 9, y - h * 0.7], [gate + 9, y]]), INK.bronze, { tone: tone + 0.6 }).paint(curve([[gate - 7, y], [gate - 7, y - h * 0.64], [gate, y - h * 0.9], [gate + 7, y - h * 0.64], [gate + 7, y]]), open ? INK.dawn : INK.leather, { tone: open ? 1.4 : tone - 0.6, detail: open ? undefined : (a) => (Math.floor(a) % 4 === 0 ? -0.9 : 0.1) });
}
// 종 모양 기둥머리를 얹은 나무 기둥의 궁전
export function palace({ night = false, ink = INK.rome, floor = INK.sand, frieze = INK.maurya, open = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, ink, { tone: night ? -1.2 : -0.5, detail: (x, y) => 1.2 - Math.hypot(x - 48, y - 38) / 28 + planks(x, y) * 0.5 });
  if (open) { p.paint(flat(22, 18, 52, 50), night ? INK.night : INK.water, { tone: night ? 0.6 : 1.4 }); if (night) for (let i = 0; i < 16; i += 1) p.dot(INK.cream, 3, 23 + noise(i, 1, 8) * 49, 19 + noise(i, 2, 8) * 22, 1, 1); }
  p.paint(flat(0, 6, SIZE, 9), frieze, { tone: night ? -0.2 : 0.4 });
  for (let x = 6; x < 96; x += 12) { for (let k = 0; k < 8; k += 1) p.paint(ellipse(x + Math.cos((k * TAU) / 8) * 2.2, 10.5 + Math.sin((k * TAU) / 8) * 2.2, 0.9, 0.9), INK.snow, { tone: 0.6, edge: false }); p.paint(ellipse(x, 10.5, 1.2, 1.2), INK.bronze, { tone: 1.2, edge: false }); }
  p.paint(flat(0, 66, SIZE, 30), floor, { tone: night ? -0.8 : 0, detail: (x, y) => { const k = 1 + (y - 66) / 26; return Math.abs(((x - 48) / k + 400) % 11) < 0.6 || (y - 66) % 8 < 0.7 ? -0.9 : 0.1; } });
  for (const x of [10, 86]) {
    p.paint(limb(x, 22, 2.8, x, 70, 3.2), INK.bronze, { tone: night ? -0.5 : 0.3, detail: (a, b) => (Math.floor(b + a * 0.5) % 5 === 0 ? -0.9 : 0.1) });
    p.paint(curve([[x - 3, 24], [x - 5.4, 20], [x - 4, 17], [x + 4, 17], [x + 5.4, 20], [x + 3, 24]]), INK.bronze, { tone: night ? 0 : 0.8, detail: (a) => (Math.floor(a) % 2 ? -0.7 : 0.2) }).paint(flat(x - 6, 14, 12, 3), INK.leather, { tone: 0.5 }).paint(curve([[x - 5, 73], [x - 5.6, 70], [x, 67], [x + 5.6, 70], [x + 5, 73]]), INK.bronze, { tone: night ? -0.2 : 0.6 });
  }
  return p;
}
export const lamp = (p, x, y, h = 20) => p.paint(limb(x, y, 1, x, y - h, 0.8), INK.bronze, { tone: 0.6 }).paint(ellipse(x, y, 4, 1.4), INK.bronze, { tone: 0.4 }).paint(curve([[x - 3.6, y - h - 1], [x + 3.6, y - h - 1], [x + 2, y - h + 1.6], [x - 2, y - h + 1.6]]), INK.bronze, { tone: 1 }).paint(ellipse(x, y - h - 4, 1.4, 3), INK.dawn, { tone: 2.8 });
export const throne = (p, x, y, s, ink = INK.maurya) => { p.paint(curve([[x - 9 * s, y], [x - 9 * s, y - 24 * s], [x - 5 * s, y - 31 * s], [x, y - 33 * s], [x + 5 * s, y - 31 * s], [x + 9 * s, y - 24 * s], [x + 9 * s, y]]), INK.bronze, { tone: 0.6 }).paint(curve([[x - 7 * s, y], [x - 7 * s, y - 23 * s], [x, y - 30 * s], [x + 7 * s, y - 23 * s], [x + 7 * s, y]]), ink, { tone: 0.2 }).paint(flat(x - 12 * s, y - 5 * s, 24 * s, 5 * s), INK.bronze, { tone: 0.8, detail: (a) => (Math.floor(a) % 4 === 0 ? -0.9 : 0.2) }); for (const side of [-1, 1]) p.paint(ellipse(x + side * 11 * s, y - 7 * s, 2.4 * s, 2.6 * s), INK.bronze, { tone: 1.2 }); };
export const pot = (p, x, y, s, ink = INK.adobe) => p.paint(curve([[x - 3 * s, y - 8 * s], [x + 3 * s, y - 8 * s], [x + 5 * s, y - 4 * s], [x + 3 * s, y], [x - 3 * s, y], [x - 5 * s, y - 4 * s]]), ink, { tone: 0.5 }).paint(ellipse(x, y - 8 * s, 3.6 * s, 1.2 * s), ink, { tone: 1 });
const lotus = (p, x, y, s, ink = INK.persia) => { for (const t of [-56, -28, 0, 28, 56]) p.paint(ellipse(x + t * 0.045 * s, y - 2 * s + Math.abs(t) * 0.02 * s, 1.1 * s, 3 * s, t), ink, { tone: 1.2 - Math.abs(t) * 0.01 }); p.paint(ellipse(x, y - 1.4 * s, 1 * s, 0.8 * s), INK.yellow, { tone: 1.2 }); };
const pad = (p, x, y, r) => p.paint(ellipse(x, y, r, r * 0.42), INK.leaf, { tone: 0.3 }).paint(shape([[x, y], [x + r, y - r * 0.24], [x + r, y + r * 0.1]], { round: 0 }), INK.sea, { tone: 0.2, edge: false });
const sword = (p, x, y, turn, s = 1) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.8 * s, x + c * 12 * s, y + d * 12 * s, 0.5 * s), INK.steel, { tone: 0.8 }).paint(limb(x - d * 2 * s, y + c * 2 * s, 0.5 * s, x + d * 2 * s, y - c * 2 * s, 0.5 * s), INK.bronze, { tone: 1 }).paint(limb(x, y, 0.7 * s, x - c * 2.6 * s, y - d * 2.6 * s, 0.6 * s), INK.leather, { tone: 0.6 }); };
export const coins = (p, list, s = 1) => { for (const [x, y] of list) p.paint(ellipse(x, y, 1.6 * s, 1 * s), INK.silver, { tone: 1.1 }).dot(INK.silver, 1, x - 0.4, y - 0.4, 0.9, 0.7); };
const cartWheel = (p, x, y, r, broken = 0) => { for (let i = 0; i < 12; i += 1) { if (i < broken) continue; const a = (i / 12) * TAU + 0.3; p.paint(limb(x, y, 0.6, x + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), 0.6), INK.leather, { tone: 0.9 }); } for (let i = 0; i < 28; i += 1) { const [a, b] = [(i / 28) * TAU, ((i + 1) / 28) * TAU]; p.paint(limb(x + Math.cos(a) * r, y + Math.sin(a) * r, 1.1, x + Math.cos(b) * r, y + Math.sin(b) * r, 1.1), INK.leather, { tone: 0.5, edge: i % 7 === 0 }); } p.paint(ellipse(x, y, 2, 2), INK.bronze, { tone: 1 }); };
const lion = (p, x, y, s, ink = INK.jin) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(limb(...at(-9, -8), 0.8 * s, ...at(-14, -3), 0.6 * s), ink, { tone: 0 }).paint(ellipse(...at(-14.6, -2.4), 1.3 * s, 1.6 * s), INK.leather, { tone: 0.3 });
  for (const [a, b, t] of [[-6, -6.6, -0.8], [5, 6, -0.8], [-7.6, -8.4, 0], [3, 3.4, 0.1]]) p.paint(limb(...at(a, -6), 1.9 * s, ...at(b, -1), 1.2 * s), ink, { tone: t }).paint(ellipse(...at(b + 0.7, -0.4), 1.9 * s, 0.9 * s), ink, { tone: t + 0.2 });
  p.paint(curve([at(-10, -5), at(-9, -10.6), at(-2, -11.4), at(5, -12), at(6, -5), at(0, -4.4)]), ink, { tone: 0.3 });
};
const lionHead = (p, x, y, s, ink = INK.jin, side = 1) => {
  const at = (dx, dy) => [x + side * dx * s, y + dy * s];
  p.paint(ellipse(...at(-0.6, 0), 6 * s, 6.4 * s), INK.leather, { tone: 0.4, detail: (a, b) => (Math.floor(Math.atan2(b - y, a - x) * 9) % 2 ? -0.9 : 0.5) });
  p.paint(ellipse(...at(1.4, 0.4), 3.6 * s, 3.9 * s), ink, { tone: 0.8 }).paint(ellipse(...at(3.8, 1.8), 2.2 * s, 1.7 * s), INK.cream, { tone: 0.7 }).paint(ellipse(...at(5.4, 0.8), 0.8 * s, 0.6 * s), INK.black, { tone: 0.2 }).paint(ellipse(...at(2.6, -0.9), 0.5 * s, 0.6 * s), INK.black, { tone: -1, edge: false });
  p.paint(ellipse(...at(-1.6, -3.4), 1.1 * s, 1.2 * s), ink, { tone: 0.6 });
};
export const riding = (p, x, y, s, cloth, draw, more = {}) => { elephant(p, x, y, s, { cloth, ...more }); draw(x + 3 * s, y - 22.4 * s); };

export const CHANDRAGUPTA = {
  // 지붕의 구멍으로 달빛이 그릇에 담긴 풀집
  moonCup() {
    const p = starry();
    moonAt(p, 48, 12, 8);
    p.paint(shape([[0, 96], [0, 44], [20, 28], [40, 22], [40, 30], [22, 38], [10, 48], [10, 96]], { round: 0 }), INK.sand, { tone: -0.3, detail: straw }).paint(shape([[96, 96], [96, 44], [76, 28], [56, 22], [56, 30], [74, 38], [86, 48], [86, 96]], { round: 0 }), INK.sand, { tone: -0.5, detail: straw });
    folk(p, 26, 29, 0.62, INK.leaf, { cap: 'knot', sit: true, left: [-3, -12], right: [6, -10], gold: 0 }); p.paint(shape([[30, 25], [41, 21], [42, 26], [32, 30]], { round: 0.2 }), INK.sand, { tone: 0.6, detail: straw });
    p.paint(flat(10, 48, 76, 22), INK.adobe, { tone: -0.9, detail: (x, y) => 0.8 - Math.abs(x - 48) / 30 + planks(x, y) * 0.3 });
    p.paint(shape([[43, 26], [53, 26], [66, 78], [30, 78]], { round: 0 }), INK.cream, { tone: 0.6, edge: false, contrast: 0.2, clip: (x, y) => noise(Math.floor(x * 2), Math.floor(y * 2), 4) < 0.34 });
    earth(p, 70, INK.leather, -0.4); p.paint(ellipse(48, 82, 34, 8), INK.water, { tone: -0.6, detail: (x, y) => (Math.floor(Math.hypot((x - 48) / 4, y - 82)) % 3 === 0 ? 0.8 : -0.1) });
    lady(p, 34, 88, 1.55, INK.water, { veil: INK.snow, look: 0.8, reach: [7.4, -9.6] });
    p.paint(curve([[41, 76], [59, 76], [56, 84], [44, 84]]), INK.bronze, { tone: 0.8 }).paint(ellipse(50, 76, 9, 2.6), INK.snow, { tone: 0.8 }).paint(ellipse(50, 76, 3.8, 1.5), INK.yellow, { tone: 1.8 });
    chanakya(p, 71, 86, 1.45, { look: -0.8, right: [5, -9], left: [-8.6, -13] });
    return p;
  },
  // 항아리 속 아기를 지키고 선 황소
  cattlePen() {
    const p = dusk(); ridge(p, INK.leaf, 46, 14, 5, -0.4); banyan(p, 80, 56, 0.9, -0.2); earth(p, 54, INK.sand, 0);
    for (let x = 2; x < 60; x += 9) p.paint(limb(x, 60, 1.2, x, 42, 1.1), INK.leather, { tone: 0.4 }); for (const y of [47, 54]) p.paint(limb(0, y, 1, 58, y + 1, 1), INK.leather, { tone: 0.7 });
    ox(p, 15, 62, 0.75, INK.ginger); ox(p, 30, 60, 0.7, INK.leather, { tone: -0.2 });
    ox(p, 40, 84, 1.6, INK.snow, { tone: 0.2 });
    p.paint(curve([[56, 93], [53, 86], [56, 78], [61, 76], [71, 76], [76, 80], [78, 87], [74, 93]]), INK.adobe, { tone: 0.5 }).paint(ellipse(66, 78, 7.6, 3), INK.black, { tone: 0.6 }); baby(p, 67, 77, 1.1, INK.maurya);
    folk(p, 86, 86, 1.35, INK.sand, { skin: G, cap: 'turban', capInk: INK.adobe, ball: INK.adobe, gold: 0, beard: INK.hair, sash: INK.leaf, look: -0.9, left: [-7.4, -14], right: [5, -9] }); p.paint(limb(93, 88, 0.8, 91, 50, 0.8), INK.leather, { tone: 0.7 });
    tuft(p, [[8, 90], [48, 94, 0.8], [24, 78, 0.7]], INK.sand);
    return p;
  },
  // 등을 내준 아이들 위에서 재판하는 어린 왕
  boyCourt() {
    const p = day(); ridge(p, INK.leaf, 42, 12, 4, 0.2); field(p, 48, INK.grass, 0.3); hut(p, 14, 58, 0.8); hut(p, 34, 54, 0.6); banyan(p, 76, 62, 1.05);
    ox(p, 58, 58, 0.6, INK.cream);
    crouch(p, 40, 86, 1.35, INK.hide, { side: 1, low: false, skin: G }); p.paint(limb(54, 72, 0.9, 57, 82, 0.7), INK.leaf, { tone: 0.8 });
    child(p, 38, 76, 1.15, { sit: true, cap: 'leaves', right: [7.4, -15], left: [-3, -9], look: 0.8, sash: INK.maurya });
    child(p, 14, 88, 1.1, { skin: U, look: 0.8, pose: 'hip', sash: INK.leaf }); p.paint(limb(8, 90, 0.6, 8, 58, 0.6), INK.bamboo, { tone: 0.7 }).paint(ellipse(8, 56, 1.2, 3), INK.leaf, { tone: 0.8 });
    kneeler(p, 64, 90, 1.15, INK.sand, { side: -1, skin: T }); for (const [x, y] of [[58, 91], [61, 92.6]]) p.paint(ellipse(x, y, 1.7, 2), INK.yellow, { tone: 0.8 });
    chanakya(p, 84, 90, 1.5, { look: -0.9, pose: 'fold' });
    tuft(p, [[26, 94], [72, 94]]);
    return p;
  },
  // 보시의 방에서 머리를 풀어 헤치고 맹세하는 브라만
  almsHall() {
    const p = palace({ ink: INK.byzantium, frieze: INK.nanda });
    throne(p, 72, 66, 0.86, INK.nanda); nanda(p, 72, 57, 1.1, { sit: true, look: -0.9, left: [-8.6, -14.6] });
    for (const x of [52, 90]) nandaGuard(p, x, 74, 1.05, { look: -0.8 });
    p.paint(shape([[14, 74], [60, 74], [66, 92], [6, 92]], { round: 0 }), INK.nanda, { tone: 0, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 3 === 0 ? 0.9 : -0.1) });
    p.paint(flat(6, 58, 14, 8), INK.bronze, { tone: 0.6 }).paint(flat(5, 56, 16, 2.6), INK.bronze, { tone: 1 });
    chanakya(p, 36, 90, 1.75, { look: 0.8, right: [7, -21], left: [-6.4, -9] });
    for (const [x, y] of [[14, 86], [18, 89], [56, 86], [60, 90], [52, 91]]) p.paint(ellipse(x, y, 1.6, 1), INK.bronze, { tone: 1.2 });
    folk(p, 12, 84, 1.1, INK.snow, { cap: 'tied', hair: INK.snow, sash: INK.sand, cord: true, gold: 0, look: 0.8, left: [-3, -12], right: [3, -12] });
    return p;
  },
  // 빈디야 숲의 밤, 나무 밑에 동전을 묻는 두 사람
  buriedCoins() {
    const p = starry(); moonAt(p, 82, 14, 5); ridge(p, INK.leaf, 40, 18, 7, -1.2); ridge(p, INK.leaf, 54, 14, 3, -0.8);
    banyan(p, 20, 70, 1.25, -0.6); palm(p, 88, 66, 0.9, -0.8); earth(p, 64, INK.leather, -0.6);
    lamp(p, 50, 78, 9); glow(p, 50, 66, 20);
    p.paint(ellipse(50, 88, 17, 5.4), INK.black, { tone: 0.4 }).paint(curve([[37, 88], [40, 80], [60, 80], [63, 88], [58, 92], [42, 92]]), INK.adobe, { tone: 0.3 }).paint(ellipse(50, 80, 10, 3), INK.black, { tone: 0.2 });
    coins(p, [[44, 80], [47, 78.6], [50, 79.6], [53, 78.4], [56, 80], [48, 81], [52, 81.4], [50, 77.4]]);
    p.paint(ellipse(66, 92, 7, 2.6), INK.leather, { tone: 0.2 });
    kneeler(p, 28, 88, 1.55, INK.sand, { side: 1, hat: INK.black, skin: U }); HATS.loose((dx, dy) => [30.6 + dx * 1.35, 93 + dy * 1.35], p, 1.35); coins(p, [[37, 75.4], [38, 73.6]]);
    youth(p, 76, 90, 1.55, { look: -0.8, left: [-6.6, -11], right: [5, -9] }); p.paint(limb(64, 90, 0.9, 68, 62, 0.9), INK.leather, { tone: 0.8 }).paint(shape([[60, 90], [67, 90], [66, 96], [62, 96]], { round: 0.3 }), INK.iron, { tone: 0.8 });
    return p;
  },
  // 달군 쇠막대에 녹아 흐르는 밀랍 사자
  waxLion() {
    const p = palace({ ink: INK.jujube, frieze: INK.nanda });
    nanda(p, 74, 70, 1.2, { look: -0.8, pose: 'open' }); nandaGuard(p, 90, 74, 1.05, { look: -0.8 }); folk(p, 58, 68, 1, INK.goth, { cap: 'turban', capInk: INK.goth, look: -0.8, pose: 'fold', sash: INK.yellow });
    p.paint(flat(26, 82, 46, 4), INK.leather, { tone: 0.6 });
    lion(p, 48, 82, 1.35, INK.yellow); lionHead(p, 58, 66, 1.15, INK.yellow);
    for (const [x, y, h] of [[36, 78, 7], [44, 79, 6], [52, 78, 8], [57, 74, 10]]) p.paint(limb(x, y, 1.6, x + 0.4, y + h, 1), INK.yellow, { tone: 1.2 }); p.paint(curve([[28, 88], [34, 85], [48, 86], [62, 85], [70, 88], [66, 93], [48, 91], [36, 94]]), INK.yellow, { tone: 1 });
    for (let x = 27; x <= 71; x += 5.5) p.paint(limb(x, 85, 0.7, x, 52, 0.7), INK.iron, { tone: 0.7 }); p.paint(flat(25, 50, 48, 3), INK.iron, { tone: 0.8 });
    youth(p, 13, 90, 1.6, { look: 0.9, right: [8.4, -13], left: [-1, -11] }); p.paint(limb(13, 72, 0.8, 30, 68, 0.8), INK.iron, { tone: 0.5 }).paint(limb(30, 68, 0.9, 42, 65.6, 0.9), INK.dawn, { tone: 2.2 }); glow(p, 41, 66, 8);
    return p;
  },
  // 말 위의 알렉산드로스를 올려다보는 소년
  boyAndKing() {
    const p = day(); ridge(p, INK.far, 40, 20, 6, 0.6); waves(p, INK.sea, 46, 0.3); earth(p, 58, INK.sand, 0.2);
    for (const [x, y] of [[8, 58], [20, 56], [82, 57], [92, 59]]) p.paint(shape([[x - 7, y], [x, y - 11], [x + 7, y]], { round: 0.1 }), INK.cream, { tone: 0.3 }).paint(shape([[x - 1.6, y], [x, y - 6], [x + 1.6, y]], { round: 0 }), INK.macedon, { tone: 0 });
    for (const [x, y] of [[8, 80], [18, 77], [88, 78]]) { greek(p, x, y, 1.05, INK.macedon, { spear: true, crest: true, hat: INK.bronze }); p.paint(ellipse(x - 2, y - 11, 4, 4.4), INK.bronze, { tone: 0.8 }).paint(ellipse(x - 2, y - 11, 1.4, 1.6), INK.macedon, { tone: 0.8 }); }
    rider(p, 40, 86, 1.75, INK.macedon, INK.black, { hat: INK.ginger, skin: INK.pale, run: false, hand: [8, -17], saddle: INK.jin });
    p.paint(limb(36, 44, 1, 45, 43.6, 1), INK.snow, { tone: 1 });
    youth(p, 79, 92, 1.4, { look: -0.9, pose: 'hip' });
    tuft(p, [[60, 92], [30, 94]], INK.sand);
    return p;
  },
  // 잠든 젊은이의 이마를 핥는 사자
  lionTongue() {
    const p = dusk(); sun(p, 74, 34, 8); ridge(p, INK.rock, 48, 14, 8, -0.2); banyan(p, 18, 66, 1.1, -0.3); field(p, 58, INK.jin, -0.6);
    lion(p, 62, 78, 1.9); lionHead(p, 43, 66, 1.7, INK.jin, -1);
    p.paint(curve([[36, 70], [32, 74], [30, 79], [32.6, 80], [35, 76], [38.6, 72]]), INK.persia, { tone: 0.8 });
    p.paint(curve([[14, 84], [18, 77], [32, 76], [38, 82], [34, 90], [18, 90]]), INK.rock, { tone: 0.2, detail: crag });
    p.paint(limb(38, 87, 4.4, 58, 89, 4.4), T, { tone: 0.2 }).paint(limb(54, 89, 4.4, 70, 90, 4), INK.cream, { tone: 0.3 }).paint(limb(70, 90, 2.6, 88, 91.6, 2), T, { tone: 0.1 }).paint(ellipse(90, 91, 2, 2.6), T, { tone: 0.3 }); p.paint(limb(42, 84, 2, 54, 91, 1.7), T, { tone: 0.6 }).paint(limb(40, 83.6, 1.4, 52, 87, 1.4), INK.maurya, { tone: 0.6 });
    sleeper(p, 29, 81, 6, { skin: T, hat: INK.hair, side: 1 });
    tuft(p, [[8, 94], [76, 84, 1.2], [92, 86], [50, 95, 0.8]], INK.jin);
    return p;
  },
  // 숲에서 걸어 나와 무릎을 꿇은 야생 코끼리
  forestElephant() {
    const p = day(); ridge(p, INK.leaf, 36, 16, 3, 0); for (const [x, y, s, t] of [[8, 60, 1.1, -0.4], [88, 60, 1.05, -0.4]]) banyan(p, x, y, s, t); palm(p, 32, 54, 0.9, -0.1); palm(p, 68, 52, 0.8, -0.2); field(p, 56, INK.grass, 0.1);
    elephant(p, 44, 84, 1.55, { cloth: null });
    for (const [x, y] of [[60, 47], [64, 45.6], [68, 46.4]]) p.paint(ellipse(x, y, 1.8, 1.8), INK.yellow, { tone: 1 });
    youth(p, 84, 90, 1.45, { look: -0.9, left: [-6.6, -15], right: [5, -10] });
    folk(p, 10, 90, 1.35, INK.leather, { skin: G, cap: 'knot', capInk: INK.leather, hair: INK.iron, beard: INK.iron, sash: INK.hide, gold: 0, look: 0.9, right: [6, -12] }); p.paint(curve([[18, 60], [24, 68], [24, 78], [18, 90], [22, 78], [22, 68]]), INK.bamboo, { tone: 0.6 });
    tuft(p, [[28, 92, 1.2], [62, 93], [72, 86, 0.8]]);
    return p;
  },
  // 연꽃 못에 숨은 왕과 물가에 앉은 스승
  lotusPond() {
    const p = day(); ridge(p, INK.leaf, 40, 14, 9, -0.1); field(p, 44, INK.grass, 0.1); palm(p, 12, 50, 0.9); palm(p, 26, 46, 0.7, -0.2);
    rider(p, 74, 56, 1.05, INK.nanda, INK.horse, { hat: INK.hair, skin: U, run: false, hand: [6, -19] }); p.paint(limb(80, 52, 0.6, 81, 22, 0.6), INK.leather, { tone: 0.6 }).paint(shape([[81, 16], [83, 22], [81, 25], [79, 22]], { round: 0.6 }), INK.steel, { tone: 0.8 });
    p.paint(curve([[0, 66], [18, 60], [48, 58], [80, 61], [96, 66], [96, 96], [0, 96]]), INK.sea, { tone: 0.3, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.2) * 1.4) % 6 === 0 ? 1 : 0) });
    for (const [x, y, r] of [[10, 74, 6], [30, 70, 5], [60, 84, 7], [86, 80, 6], [16, 90, 7], [76, 92, 6], [46, 93, 5]]) pad(p, x, y, r);
    p.paint(ellipse(42, 82, 10, 2.6), INK.water, { tone: 1, edge: false }); p.paint(ellipse(42, 78, 4.8, 5.4), T, { tone: 0.6, clip: (x, y) => y < 81 }).paint(curve([[36.6, 78], [36.4, 73], [42, 70], [47.6, 73], [47.4, 78], [45, 75], [39, 75]]), INK.hair, { tone: 0.5 }); for (const x of [39.6, 43.6]) p.dot(INK.black, -1, x, 77.4, 1.1, 1.3); pad(p, 42, 70.4, 6.6); lotus(p, 46, 69, 0.9);
    for (const [x, y, s, ink] of [[12, 72, 1.1, INK.persia], [62, 81, 1.2, INK.snow], [87, 77, 1.1, INK.persia], [20, 88, 1.3, INK.snow], [74, 90, 1.1, INK.persia]]) lotus(p, x, y, s, ink);
    p.paint(curve([[60, 70], [64, 62], [90, 62], [96, 70], [82, 74]]), INK.grass, { tone: 0.4 }); chanakya(p, 54, 63, 1.15, { sit: true, look: 0.8, left: [-7.6, -7] });
    return p;
  },
  // 뜨거운 죽 한가운데를 찌른 아이
  hotPorridge() {
    const p = new Pixels(); p.paint(FULL, INK.adobe, { tone: -1, detail: (x, y) => 1.8 - Math.hypot(x - 34, y - 54) / 22 + (cloud(x, y, 5, 3) - 0.5) * 0.8 });
    p.paint(flat(62, 18, 28, 48), INK.leather, { tone: 0.4 }).paint(flat(65, 21, 22, 45), INK.night, { tone: 0.8 }); moonAt(p, 78, 28, 3.4); for (const [x, y] of [[68, 26], [71, 36], [84, 38]]) p.dot(INK.cream, 3, x, y, 1, 1);
    for (let x = 0; x < 96; x += 8) p.paint(limb(x, 0, 1.6, x + 4, 12, 1.6), INK.sand, { tone: 0, detail: straw }); p.paint(flat(0, 11, SIZE, 3), INK.leather, { tone: 0.4 }); earth(p, 66, INK.leather, -0.1);
    for (const [x, y] of [[8, 40], [20, 40]]) pot(p, x, y, 0.8); p.paint(flat(2, 40, 26, 2), INK.leather, { tone: 0.6 });
    youth(p, 82, 74, 1.2, { look: -0.8 }); chanakya(p, 66, 76, 1.3, { look: -0.9, left: [-2, -17.6], right: [4, -9.6] });
    flame(p, 12, 78, 0.7); stones(p, [[5, 79], [18, 80], [10, 82]]); pot(p, 12, 68, 1.1, INK.black);
    lady(p, 32, 86, 1.45, INK.adobe, { veil: INK.leaf, hair: INK.snow, skin: U, look: 0.7, reach: [6.6, -13] });
    child(p, 52, 90, 1.15, { sit: true, look: -0.7, right: [3.4, -18], left: [-3.4, -8.6] }); tears(p, 52, 97, 1.15);
    p.paint(curve([[36, 88], [50, 88], [47, 95], [39, 95]]), INK.black, { tone: 0.6 }).paint(ellipse(43, 88, 7, 2), INK.cream, { tone: 0.8 }).paint(ellipse(43, 88, 2, 0.8), INK.cream, { tone: -0.6 }); for (const x of [39, 43, 47]) p.paint(curve([[x, 85], [x - 1.4, 81], [x + 1.2, 77], [x, 73], [x + 2.4, 77], [x + 0.4, 81]]), INK.snow, { tone: 0.6, edge: false });
    return p;
  },
  // 눈 덮인 산에서 손을 맞잡는 두 왕
  mountainPact() {
    const p = day();
    for (const [x, h, w, t] of [[18, 44, 26, 0.2], [52, 52, 32, 0.4], [84, 40, 24, 0.1]]) { p.paint(shape([[x - w, 66], [x - w * 0.4, 66 - h * 0.6], [x, 66 - h], [x + w * 0.45, 66 - h * 0.55], [x + w, 66]], { round: 0.1 }), INK.far, { tone: t, detail: crag }).paint(shape([[x - w * 0.36, 66 - h * 0.64], [x, 66 - h], [x + w * 0.4, 66 - h * 0.62], [x + w * 0.16, 66 - h * 0.56], [x, 66 - h * 0.7], [x - w * 0.16, 66 - h * 0.52]], { round: 0.1 }), INK.snow, { tone: 0.8 }); }
    earth(p, 62, INK.stone, 0.2); stones(p, [[10, 74], [84, 76], [24, 92], [70, 93]]);
    folk(p, 88, 82, 1.15, INK.rome, { robed: true, cap: null, hair: INK.ginger, skin: INK.skin, sash: INK.snow, boots: INK.leather, look: -0.8, spear: true }); folk(p, 76, 78, 1.05, INK.india, { robed: true, cap: 'knot', capInk: INK.hide, hair: INK.ginger, beard: INK.ginger, skin: INK.skin, sash: INK.hide, boots: INK.leather, look: -0.6 });
    p.paint(shape([[8, 80], [10, 64], [27, 64], [28, 80]], { round: 0 }), INK.india, { tone: 0.2 }).paint(shape([[6, 66], [18, 52], [30, 66]], { round: 0.1 }), INK.india, { tone: 0.6 });
    chanakya(p, 22, 88, 1.35, { look: 0.8 });
    youth(p, 41, 90, 1.6, { look: 0.8, right: [6, -12.6], left: [-5, -9] }); parvata(p, 60, 90, 1.65, { look: -0.8, left: [-5.6, -12.4], right: [6, -10] });
    p.paint(ellipse(50.6, 69.8, 2, 1.7), INK.skin, { tone: 0.7 });
    return p;
  },
  // 아홉 바큇살이 부러진 수레에 오르는 공주
  oneCart() {
    const p = day(); timberWall(p, 54, 22, { gate: 70, open: true }); earth(p, 54, INK.sand, 0.2);
    p.paint(shape([[4, 66], [30, 66], [28, 54], [6, 54]], { round: 0.1 }), INK.leather, { tone: 0.4 }); cartWheel(p, 11, 68, 5); cartWheel(p, 25, 68, 5); for (const [x, y] of [[9, 53], [14, 51], [20, 52], [25, 53], [17, 48]]) p.paint(ellipse(x, y, 3, 2.6), INK.bronze, { tone: 1 }); nanda(p, 34, 74, 1.1, { look: 0.9, left: [-3, -16], right: [3, -16] }); lady(p, 7, 78, 0.9, INK.nanda, { look: 0.8 });
    horseBody(p, 84, 80, 0.9, INK.snow, { saddle: INK.maurya }); horseHead(p, 84, 80, 0.9, INK.snow, INK.silver); p.paint(limb(68, 72, 0.8, 84, 72, 0.8), INK.leather, { tone: 0.6 });
    p.paint(curve([[42, 82], [42, 66], [46, 62], [70, 62], [72, 70], [70, 82]]), INK.maurya, { tone: 0.2 }).paint(limb(42, 66, 1.1, 71, 64, 1.1), INK.bronze, { tone: 1 }).paint(flat(42, 80, 28, 2.4), INK.bronze, { tone: 0.8 });
    king(p, 63, 66, 1.2, { look: -0.9, left: [-6.4, -11] });
    cartWheel(p, 58, 84, 10, 9); for (const [x, y, t] of [[48, 92, 0.2], [54, 95, 2.8], [66, 93, 0.4], [70, 95, 2.6], [62, 95.4, 0]]) p.paint(limb(x, y, 0.6, x + Math.cos(t) * 5, y - Math.sin(t) * 2, 0.6), INK.leather, { tone: 0.9 });
    lady(p, 40, 88, 1.35, INK.persia, { veil: INK.snow, look: 0.8, reach: [8, -14.6] });
    return p;
  },
  // 혼인의 불 앞에서 맞잡은 손
  poisonMaiden() {
    const p = palace({ night: true, ink: INK.nanda, frieze: INK.india }); for (const x of [24, 72]) lamp(p, x, 70, 28);
    for (let x = 18; x < 80; x += 5) p.paint(ellipse(x, 18 + Math.abs(Math.sin((x - 18) * 0.1)) * 7, 2, 2), x % 2 ? INK.yellow : INK.rome, { tone: 1 });
    king(p, 84, 80, 1.25, { look: -0.9, left: [-5, -16], right: [5, -9] }); chanakya(p, 13, 80, 1.3, { look: 0.8, pose: 'fold' });
    p.paint(curve([[34, 92], [36, 84], [60, 84], [62, 92]]), INK.adobe, { tone: 0.4, detail: planks }); flame(p, 48, 85, 0.85); glow(p, 48, 74, 22);
    lady(p, 34, 82, 1.45, INK.byzantium, { veil: INK.byzantium, look: 0.8, reach: [9, -13] }); parvata(p, 64, 83, 1.5, { look: -0.8, left: [-9.6, -13], right: [2.4, -14] });
    p.paint(ellipse(49, 63.4, 2, 1.6), INK.skin, { tone: 0.6 }); for (const [x, y] of [[48, 66.4], [50.4, 68]]) p.paint(ellipse(x, y, 0.7, 1), INK.leaf, { tone: 1.2 });
    return p;
  },
  // 자정의 문. 무너지는 황금 장식 아래 코끼리에 탄 사람
  fallingGate() {
    const p = starry(); moonAt(p, 14, 13, 4.6); timberWall(p, 66, 30, { gate: null, tone: -0.7 }); p.paint(flat(26, 18, 46, 50), INK.leather, { tone: -0.3, detail: planks }).paint(shape([[32, 68], [32, 42], [38, 32], [49, 27], [60, 32], [66, 42], [66, 68]], { round: 0.15 }), INK.dawn, { tone: 0.8 }); earth(p, 66, INK.sand, -0.7);
    p.paint(shape([[20, 20], [76, 8], [79, 15], [23, 28]], { round: 0.1 }), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(x + y * 0.4) % 6 === 0 ? -1 : 0.3) });
    for (const [x, y, w, t] of [[30, 34, 7, 20], [70, 26, 6, -30], [60, 38, 5, 50], [38, 22, 5, 70], [78, 44, 5, 10], [24, 48, 5, -40]]) p.paint(ellipse(x, y, w, 1.8, t), x % 4 ? INK.leather : INK.bronze, { tone: 0.8 });
    riding(p, 44, 90, 1.35, INK.snow, (x, y) => folk(p, x, y + 5, 1, INK.snow, { sit: true, cap: null, hair: INK.ginger, skin: INK.skin, robed: true, sash: INK.bronze, gold: 3, look: 0.4, left: [-6, -20], right: [6, -20] }));
    for (const [x, ink] of [[8, INK.india], [88, INK.india]]) folk(p, x, 88, 1.2, ink, { robed: true, cap: 'knot', capInk: INK.hide, hair: INK.ginger, skin: INK.skin, sash: INK.hide, boots: INK.leather, gold: 0, look: x < 48 ? 0.8 : -0.8, left: [-5, -19], right: [5, -19] });
    return p;
  },
  // 벽 틈에서 밥알을 물고 나오는 개미
  antsRice() {
    const p = palace({ night: true, ink: INK.water, frieze: INK.maurya }); lamp(p, 24, 70, 24); glow(p, 24, 44, 24);
    p.paint(flat(54, 58, 40, 7), INK.leather, { tone: 0.4 }).paint(curve([[55, 60], [57, 50], [92, 50], [94, 60]]), INK.maurya, { tone: 0.3, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? 1 : 0) }).paint(ellipse(85, 51, 6, 2.6), INK.snow, { tone: 0.6 }); for (const x of [55, 92]) p.paint(limb(x, 46, 1.4, x, 72, 1.4), INK.bronze, { tone: 0.6 });
    p.paint(curve([[43, 74], [45, 66], [49, 71], [52, 64], [56, 74]]), INK.black, { tone: 0.2 });
    for (let i = 0; i < 13; i += 1) { const [x, y] = [48 - i * 1.4 + Math.sin(i) * 0.8, 74 + i * 1.6]; for (const d of [-1.1, 0, 1.1]) p.paint(ellipse(x + d, y + d * 0.3, 0.75, 0.6), INK.black, { tone: 0.4, edge: false }); p.paint(ellipse(x - 1.8, y - 0.9, 0.9, 0.55, 20), INK.snow, { tone: 1.6, edge: false }); }
    chanakya(p, 18, 90, 1.6, { look: 0.8, right: [8.6, -9], left: [-3.4, -10] });
    king(p, 72, 90, 1.55, { look: -0.8, left: [-6.6, -13] }); guard(p, 90, 92, 1.3, INK.maurya, { look: -0.8 });
    return p;
  },
  // 빈대 굴마다 불을 지르는 베 짜는 사람
  weaverFire() {
    const p = day(); hut(p, 82, 46, 0.7); hut(p, 60, 42, 0.5); hut(p, 26, 72, 2.1, 0, false); earth(p, 70, INK.sand, 0.1);
    p.paint(flat(9, 52, 26, 19), INK.black, { tone: 0.3 }); for (const x of [11, 33]) p.paint(limb(x, 72, 1, x, 52, 1), INK.leather, { tone: 0.8 }); for (const y of [54, 66]) p.paint(limb(9, y, 1, 35, y, 1), INK.leather, { tone: 0.9 }); for (let x = 13; x < 32; x += 1.8) p.line(INK.snow, 3, x, 54, x, 66, 0.5); p.paint(flat(12, 60, 20, 6), INK.maurya, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 2 ? 0.8 : -0.4) });
    for (const [x, y, s] of [[44, 78, 0.34], [50, 82, 0.3], [40, 86, 0.36]]) { p.paint(ellipse(x, y, 3.4, 1.3), INK.black, { tone: 0.2 }); flame(p, x, y, s); }
    kneeler(p, 26, 90, 1.5, INK.adobe, { side: 1, hat: INK.hair, skin: G }); p.paint(limb(33, 78, 0.8, 41, 84, 0.8), INK.leather, { tone: 0.7 }); flame(p, 42, 84, 0.2);
    child(p, 9, 90, 1, { look: 0.8, right: [3, -12], left: [-3, -8], skin: U });
    chanakya(p, 66, 90, 1.55, { look: -0.9, left: [-2, -16.8], right: [4, -9.6] }); king(p, 85, 86, 1.4, { look: -0.8 });
    return p;
  },
  // 달 밝은 가을밤, 내던져진 단검
  autumnMoon() {
    const p = palace({ night: true, ink: INK.night, open: true, frieze: INK.maurya }); moonAt(p, 48, 32, 9);
    for (const [x, y, s] of [[28, 66, 0.4], [40, 67, 0.36], [66, 66, 0.42]]) hut(p, x, y, s, -0.7); p.paint(flat(22, 63, 52, 5), INK.leather, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) });
    for (const x of [26, 70]) lamp(p, x, 76, 14);
    king(p, 70, 88, 1.7, { look: -0.9, left: [-8.8, -14.4], right: [5, -9] }); chanakya(p, 24, 89, 1.7, { look: -0.6, right: [7, -18], left: [-5, -9] });
    p.paint(curve([[38, 90], [46, 87], [54, 90], [48, 92]]), INK.black, { tone: -0.4, edge: false }); sword(p, 43, 90, -0.12, 0.9);
    return p;
  },
  // 진영의 등불 아래 도장이 찍힌 편지
  sealRing() {
    const p = starry(); for (const [x, y, s, ink] of [[14, 48, 0.9, INK.goth], [82, 48, 0.9, INK.saka], [30, 44, 0.6, INK.persia], [66, 44, 0.6, INK.yellow]]) p.paint(shape([[x - 13 * s, y], [x, y - 20 * s], [x + 13 * s, y]], { round: 0.1 }), ink, { tone: -0.5 }).paint(shape([[x - 3 * s, y], [x, y - 9 * s], [x + 3 * s, y]], { round: 0 }), INK.dawn, { tone: 0.8 }); earth(p, 48, INK.leather, -0.6);
    p.paint(shape([[12, 62], [48, 4], [84, 62]], { round: 0.1 }), INK.india, { tone: -0.3, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -0.9 : 0.1) }).paint(shape([[28, 66], [40, 24], [56, 24], [68, 66]], { round: 0 }), INK.india, { tone: -1.4 }); lamp(p, 48, 66, 22); glow(p, 48, 42, 22);
    folk(p, 25, 88, 1.6, INK.rome, { robed: true, cap: 'fur', hair: INK.ginger, skin: INK.skin, sash: INK.snow, boots: INK.leather, look: 0.9, right: [7.6, -14] });
    p.paint(shape([[36, 56], [48, 54], [50, 68], [38, 70]], { round: 0.05 }), INK.cream, { tone: 1 }); for (let i = 0; i < 4; i += 1) p.line(INK.leather, 1, 38.6 + i * 0.3, 59 + i * 2.1, 46.6 + i * 0.3, 57.8 + i * 2.1, 0.5); p.paint(ellipse(47, 67, 2, 1.9), INK.rome, { tone: 0.8 });
    rakshasa(p, 71, 88, 1.65, { look: -0.8, left: [-6.4, -16], right: [5, -9] }); p.paint(ellipse(60.6, 61.4, 0.8, 0.8), INK.bronze, { tone: 1.4 });
    folk(p, 90, 82, 1.1, INK.saka, { spear: true, capInk: INK.saka, look: -0.8, sash: INK.leather, skin: U });
    return p;
  },
  // 처형장으로 뛰어든 재상과 보석상
  friendForFriend() {
    const p = dusk(); timberWall(p, 50, 18, { gate: 20, tone: -0.3 }); earth(p, 50, INK.sand, -0.1); for (const x of [66, 80, 92]) palm(p, x, 54, 0.7, -0.5);
    for (const [x, ink] of [[36, INK.leaf], [46, INK.water], [56, INK.adobe]]) folk(p, x, 62, 0.85, INK.snow, { capInk: ink, sash: ink, gold: 0 });
    for (const x of [72, 92]) guard(p, x, 82, 1.2, INK.maurya, { look: -0.8 });
    folk(p, 81, 88, 1.4, INK.rome, { sash: INK.rome, cap: null, gold: 0, look: -0.8, left: [-1, -10], right: [1.4, -10] }); for (let i = -3; i <= 3; i += 1) p.paint(ellipse(81 + i * 1.8, 68 + (9 - i * i) * 0.4, 1.5, 1.5), INK.rome, { tone: 1.1 });
    rakshasa(p, 50, 88, 1.6, { look: 0.8, left: [-7, -13], right: [8.4, -15] });
    chanakya(p, 18, 90, 1.65, { look: 0.9, right: [7.6, -12.6], left: [3.4, -12] }); p.paint(flat(21, 69.4, 16, 2), INK.rome, { tone: 0.6 }); sword(p, 25, 68.6, 0, 0.8);
    return p;
  },
  // 산 밑에 둑을 쌓아 만든 호수
  lakeSudarshana() {
    const p = day(); p.paint(curve([[0, 60], [10, 40], [24, 24], [36, 16], [48, 12], [58, 20], [70, 26], [84, 42], [96, 56], [96, 66], [0, 66]]), INK.rock, { tone: 0.2, detail: crag }); ridge(p, INK.leaf, 58, 10, 5, 0);
    p.paint(curve([[0, 62], [30, 57], [66, 57], [96, 62], [96, 78], [0, 78]]), INK.sea, { tone: 0.6, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.2) * 1.4) % 5 === 0 ? 1.2 : 0) });
    p.paint(shape([[0, 72], [96, 70], [96, 84], [0, 86]], { round: 0 }), INK.stone, { tone: 0.4, detail: (x, y) => ((x + (Math.floor(y / 4) % 2) * 5) % 10 < 0.7 || y % 4 < 0.7 ? -1 : 0.1) }); earth(p, 85, INK.adobe, 0.1);
    p.paint(flat(40, 74, 14, 11), INK.black, { tone: 0.2 }).paint(limb(39, 73.6, 1.2, 55, 73.6, 1.2), INK.stone, { tone: 0.9 }).paint(shape([[41, 78], [53, 78], [55, 86], [62, 96], [32, 96], [39, 86]], { round: 0.1 }), INK.water, { tone: 1, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.6)) % 3 === 0 ? 1.2 : 0) });
    for (const [x, y, ink] of [[60, 72, INK.leaf], [92, 71, INK.adobe]]) { folk(p, x, y, 0.8, INK.sand, { skin: G, capInk: ink, ball: ink, sash: ink, gold: 0 }); p.paint(ellipse(x, y - 24, 4, 2), INK.sand, { tone: 0.3 }); }
    folk(p, 24, 90, 1.5, INK.snow, { sash: INK.water, ball: INK.water, beard: INK.hair, look: 0.8, right: [8, -13] }); king(p, 74, 90, 1.6, { look: -0.8, pose: 'hip' });
    return p;
  },
  // 언덕처럼 늘어선 코끼리와 두 왕
  fiveHundredElephants() {
    const p = dusk(); ridge(p, INK.rock, 44, 14, 6, 0); earth(p, 44, INK.sand, -0.1); p.paint(curve([[0, 48], [40, 46], [96, 49], [96, 54], [40, 51], [0, 54]]), INK.sea, { tone: 0.6 });
    for (const [x, y, s, t] of [[30, 54, 0.4, -0.5], [48, 53, 0.4, -0.5], [66, 54, 0.4, -0.5], [84, 53, 0.4, -0.5], [38, 62, 0.62, -0.2], [62, 62, 0.62, -0.2], [86, 63, 0.62, -0.2]]) elephant(p, x, y, s, { cloth: INK.maurya, tone: t });
    elephant(p, 62, 80, 1.05, { cloth: INK.maurya }); folk(p, 72, 57, 0.62, INK.snow, { sit: true, gold: 0 });
    greek(p, 15, 90, 1.65, INK.seleucid, { look: 0.9, right: [6, -13], crest: true, hat: INK.leather, left: [-5, -9] }); king(p, 40, 91, 1.65, { look: -0.9, left: [-6.4, -13], right: [7.6, -14] });
    p.paint(ellipse(28, 69.4, 2, 1.7), INK.skin, { tone: 0.7 }); tuft(p, [[58, 94], [88, 92]], INK.sand);
    return p;
  },
  // 해자 앞에서 나무 성벽을 적는 그리스 사신
  woodenCity() {
    const p = day(); sun(p, 82, 14, 6); timberWall(p, 58, 26, { gate: 48 }); for (const [x, y] of [[14, 40], [84, 41]]) p.paint(limb(x, 34, 0.6, x, 12, 0.6), INK.leather, { tone: 0.6 }).paint(curve([[x, 12], [x + 10, 14], [x + 8, 18], [x + 10, 22], [x, 21]]), INK.maurya, { tone: 0.5 });
    waves(p, INK.sea, 58, 0.3); p.paint(shape([[42, 58], [54, 58], [60, 76], [36, 76]], { round: 0 }), INK.leather, { tone: 0.7, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.9 : 0.1) }); earth(p, 74, INK.sand, 0.2);
    ox(p, 47, 66, 0.45, INK.cream); for (const [x, y] of [[10, 66], [80, 68], [90, 64]]) lotus(p, x, y, 0.8);
    greek(p, 24, 91, 1.6, INK.seleucid, { hat: INK.sand, look: 0.8, left: [-1.4, -11.6], right: [3.4, -12] }); bristle(p, 24, 91, 1.6, INK.sand, 0.5); p.paint(shape([[21, 70], [32, 69], [32.6, 77], [22, 78.4]], { round: 0.05 }), INK.cream, { tone: 1 }).paint(limb(31, 71, 0.5, 34.6, 63.6, 0.4), INK.bamboo, { tone: 0.9 });
    chanakya(p, 72, 91, 1.6, { tied: true, look: -0.8, left: [-3.4, -9.8], right: [3, -16.4] }); folk(p, 90, 86, 1.2, INK.leaf, { cap: null, gold: 0, sash: INK.yellow, look: -0.8, left: [-6, -14] });
    return p;
  },
  // 한밤에 잠자리를 옮기는 왕과 여자 무사
  changingRooms() {
    const p = palace({ night: true, ink: INK.leather, frieze: INK.maurya });
    for (const x of [26, 70]) { p.paint(curve([[x - 9, 68], [x - 9, 34], [x, 24], [x + 9, 34], [x + 9, 68]]), INK.bronze, { tone: 0 }).paint(curve([[x - 7, 68], [x - 7, 35], [x, 27], [x + 7, 35], [x + 7, 68]]), INK.black, { tone: 0.2 }); }
    king(p, 46, 88, 1.6, { cap: 'knot', plume: false, look: 0.7, right: [5, -10] });
    const armed = (x, y, s, look, more) => { lady(p, x, y, s, INK.maurya, { veil: null, trim: INK.bronze, skin: U, look, ...more }); p.paint(limb(x - 3.4 * s, y - 23 * s, 0.5 * s, x + 3.4 * s, y - 23 * s, 0.5 * s), INK.rome, { tone: 0.9 }); };
    armed(70, 90, 1.6, -0.6, { reach: [7, -15] }); p.paint(limb(81.4, 70, 0.8, 81.4, 56, 0.7), INK.leather, { tone: 0.6 }); flame(p, 81.4, 57, 0.5); glow(p, 81, 48, 20);
    armed(20, 88, 1.45, 0.8, { reach: [-6, -13] }); p.paint(limb(11, 92, 0.8, 11, 42, 0.8), INK.leather, { tone: 0.6 }).paint(shape([[11, 34], [13.4, 41], [11, 45], [8.6, 41]], { round: 0.6 }), INK.steel, { tone: 0.8 });
    return p;
  },
  // 이마에 점이 있는 아기를 안은 왕
  drawnDrop() {
    const p = palace({ night: true, ink: INK.byzantium, frieze: INK.maurya }); lamp(p, 82, 72, 26); glow(p, 82, 44, 20);
    p.paint(flat(8, 66, 48, 8), INK.leather, { tone: 0.3 }).paint(curve([[9, 68], [12, 60], [50, 60], [55, 68]]), INK.rome, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? 0.9 : 0) }).paint(ellipse(17, 60, 8, 3.6), INK.snow, { tone: 0.4 }); for (const x of [8, 55]) p.paint(limb(x, 54, 1.6, x, 82, 1.6), INK.bronze, { tone: 0.6 });
    sleeper(p, 19, 56, 5, { skin: T, hat: INK.black, side: 1 }); p.paint(ellipse(16, 53, 1, 1), INK.rome, { tone: 0.8, edge: false });
    for (const [x, y] of [[28, 57], [34, 58], [42, 58]]) lotus(p, x, y, 0.8, INK.snow);
    king(p, 46, 91, 1.75, { cap: 'knot', plume: false, look: -0.4, left: [-2.6, -11], right: [3.4, -11] }); tears(p, 46, 91, 1.75); baby(p, 47, 72, 1.5, INK.snow); p.paint(ellipse(42.4, 68.8, 0.8, 0.9), INK.qi, { tone: 0.2, edge: false });
    chanakya(p, 78, 90, 1.5, { tied: true, look: -0.8, left: [-1, -10], right: [1.4, -10] }); p.paint(curve([[60, 88], [70, 88], [68, 93], [62, 93]]), INK.bronze, { tone: 0.6 }).paint(ellipse(65, 88, 5, 1.4), INK.leaf, { tone: 0.2 });
    return p;
  },
  // 연기 속에 모습이 드러난 두 어린 수도승
  unseenGuests() {
    const p = palace({ ink: INK.adobe, frieze: INK.maurya });
    king(p, 48, 70, 1.45, { sit: true, look: 0.6, pose: 'open' });
    p.paint(ellipse(48, 86, 28, 8), INK.leather, { tone: 0.5 }).paint(ellipse(48, 85, 25, 6.4), INK.bronze, { tone: 0.7 }); for (const [x, y, ink] of [[36, 84, INK.yellow], [58, 83, INK.leaf], [48, 88, INK.rome]]) p.paint(ellipse(x, y, 5, 1.8), INK.leaf, { tone: 0.2 }).paint(ellipse(x, y - 1, 3, 1.6), ink, { tone: 0.9 }); p.paint(curve([[41, 84], [44, 79], [50, 78], [54, 84]]), INK.snow, { tone: 0.8 });
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(noise(i, 1, 2) * 96, 34 + noise(i, 2, 2) * 52, 6 + noise(i, 3, 2) * 5, 3 + noise(i, 4, 2) * 2), INK.silver, { tone: 0.9, edge: false, contrast: 0.3, clip: (x, y) => noise(Math.floor(x * 2), Math.floor(y * 2), i) < 0.3 });
    monk(p, 20, 84, 1.25, { sit: true, skin: T, look: 0.8, right: [7, -10], left: [-3.4, -17.6] }); monk(p, 76, 84, 1.25, { sit: true, skin: T, look: -0.8, left: [-7, -10], right: [3.4, -17.6] });
    for (const [x, y, t] of [[8, 92, 14], [14, 95, -8], [84, 93, 10], [91, 91, -12]]) p.paint(ellipse(x, y, 1.6, 2.6, t + 80), INK.snow, { tone: 1, edge: false });
    chanakya(p, 90, 72, 1.15, { tied: true, look: -0.9, left: [-6, -13] });
    return p;
  },
  // 갈라진 땅을 지나 남쪽으로 떠나는 행렬
  twelveYears() {
    const p = dusk(); sun(p, 24, 22, 9); ridge(p, INK.rock, 48, 10, 4, 0); earth(p, 48, INK.adobe, 0.1);
    for (let i = 0; i < 20; i += 1) { const [x, y] = [noise(i, 1, 9) * 96, 56 + noise(i, 2, 9) * 38]; p.line(INK.leather, 0, x, y, x + 5, y + 2, 0.6).line(INK.leather, 0, x + 5, y + 2, x + 9, y, 0.6).line(INK.leather, 0, x + 5, y + 2, x + 6, y + 6, 0.6); }
    p.paint(curve([[80, 62], [82, 40], [78, 26], [85, 38], [84, 62]]), INK.leather, { tone: 0.2 }); for (const [a, b, c, d] of [[82, 42, 92, 26], [81, 36, 70, 24], [88, 32, 95, 32], [74, 28, 72, 16]]) p.paint(limb(a, b, 0.9, c, d, 0.5), INK.leather, { tone: 0.3 });
    p.paint(ellipse(12, 62, 9, 2.4), INK.cream, { tone: 0 }); ox(p, 12, 60, 0.6, INK.stone);
    for (const [x, y, s] of [[34, 60, 0.62], [42, 61, 0.65], [51, 63, 0.7]]) monk(p, x, y, s, { back: true });
    monk(p, 30, 91, 1.6, { hair: INK.snow, look: 0.7, left: [-5, -9], right: [6, -13] }); p.paint(limb(40, 93, 0.9, 40, 56, 0.9), INK.leather, { tone: 0.7 });
    king(p, 58, 91, 1.6, { look: -0.8, cap: null, plume: false, gold: 0, sash: INK.cream, left: [-5, -9], right: [6.4, -10.6] }); folk(p, 78, 91, 1.35, INK.snow, { sash: INK.maurya, moon: true, look: -0.9, left: [-6, -13] }); p.paint(ellipse(69.6, 73.6, 1.9, 1.7), T, { tone: 0.7 });
    return p;
  },
  // 하얀 못이 내려다보이는 바위 언덕
  whiteHill() {
    const p = dusk(); sun(p, 70, 30, 9); ridge(p, INK.leaf, 50, 10, 4, -0.3); field(p, 50, INK.grass, -0.3); p.paint(ellipse(26, 56, 18, 4), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.1) % 3 === 0 ? 0.6 : -0.3) }); for (const [x, y] of [[8, 56], [44, 54]]) palm(p, x, y, 0.55, -0.4);
    p.paint(curve([[0, 96], [0, 74], [14, 66], [34, 63], [58, 64], [80, 60], [96, 66], [96, 96]]), INK.rock, { tone: 0.5, detail: (x, y) => (cloud(x * 0.6, y * 1.4, 14, 7) - 0.5) * 2 });
    monk(p, 32, 72, 1.5, { sit: true, hair: INK.snow, look: 0.7, pose: 'fold' });
    monk(p, 62, 82, 1.55, { hair: INK.iron, skin: T, look: -0.8, left: [-7.6, -11], right: [-1, -10.6] }); p.paint(curve([[45, 66], [54, 66], [52, 71], [47, 71]]), INK.leather, { tone: 0.6 }).paint(ellipse(49.5, 66, 4.5, 1.2), INK.snow, { tone: 1 });
    for (const [x, y, t] of [[76, 88, 6], [82, 91, -8], [70, 91, 4], [89, 87, 10]]) p.paint(ellipse(x, y, 1.4, 2.6, t), INK.rock, { tone: -1.4, edge: false });
    deer(p, 86, 70, 0.55); tuft(p, [[10, 80, 0.7], [54, 90, 0.7]]);
    return p;
  },
  // 바위에 글을 새기게 하는 손자
  grandsonStone() {
    const p = day(); p.paint(curve([[0, 56], [14, 38], [30, 26], [46, 22], [60, 30], [78, 40], [96, 54], [96, 64], [0, 64]]), INK.rock, { tone: 0.1, detail: crag }); field(p, 58, INK.grass, 0.3); p.paint(ellipse(84, 63, 16, 3.4), INK.sea, { tone: 0.8 });
    p.paint(curve([[18, 86], [16, 62], [24, 48], [40, 44], [56, 48], [64, 62], [62, 86], [40, 90]]), INK.stone, { tone: 0.5, detail: (x, y) => (cloud(x, y * 1.2, 9, 7) - 0.5) * 1.6 });
    for (let r = 0; r < 7; r += 1) for (let c = 0; c < 13; c += 1) { if (noise(r, c, 3) < 0.12 || (r > 4 && c > 7)) continue; const [x, y] = [24 + c * 2.7, 54 + r * 4]; p.line(INK.stone, 0, x, y, x, y + 2, 0.5).line(INK.stone, 0, x - 0.7, y + (c % 3) * 0.7, x + 0.8, y + (c % 2), 0.5); }
    folk(p, 56, 88, 1.25, INK.adobe, { skin: G, capInk: INK.adobe, ball: INK.adobe, gold: 0, sash: INK.leather, back: true, left: [-7, -14], right: [2, -17] }); p.paint(limb(47, 70, 0.7, 50, 73, 0.7), INK.iron, { tone: 1 }).paint(limb(57, 66, 0.7, 60, 62, 0.7), INK.leather, { tone: 0.8 }).paint(ellipse(56, 66.6, 1.8, 1.4), INK.iron, { tone: 0.6 });
    folk(p, 80, 90, 1.65, INK.snow, { sash: INK.maurya, ball: INK.bronze, gold: 2, tache: true, skin: U, look: -0.9, left: [-8, -14], right: [5, -9] });
    for (const [x, y] of [[8, 84], [92, 72]]) p.paint(limb(x, y, 0.8, x + 0.4, y - 9, 0.7), INK.leather, { tone: 0.5 }).paint(ellipse(x + 0.4, y - 12, 4.6, 4.4), INK.leaf, { tone: 0.5 }); deer(p, 10, 91, 0.55); tuft(p, [[30, 94], [68, 93]]);
    return p;
  },
};
