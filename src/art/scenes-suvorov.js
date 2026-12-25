import { standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, modern, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, starry } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { field, house, paving, sun, wall, woods } from './scenes-hellas.js';
import { crossbelts, dame, gun, salon, winter } from './scenes-napoleon.js';
import { bristle, dusk, gloom, mud, turban } from './scenes-suleiman.js';
import { rain } from './scenes-tang.js';
import { cart, paper, smoke, tears } from './scenes-timur.js';
import { bowl, desk, mound, room, taper, tentAt } from './scenes-zhuyuanzhang.js';

// 수보로프 편의 배경. 은화, 되돌려 준 칼, 가린 거울, 뛰어넘은 의자, 십자를 그은 작전 종이, 다락의 짚과 ‘아버지 망토’는
// 블리스(1920)와 스폴딩(1890)의 전기에 나오는 장면이다. 사람과 방, 거리의 생김새는 게임용 각색이다.

const C = INK.catherine, W = INK.snow, F = INK.pale, L = INK.leather, G = INK.bronze, B = INK.black, S = INK.steel, R = INK.rome, V = INK.leaf, N = INK.night, D = INK.sand, U = INK.umber, H = INK.hair, K = INK.cream, A = INK.water;
const day = () => new Pixels().paint(FULL, A, { tone: 0.6, detail: (x, y) => y / 30 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.2 });
const at = (x, y, s) => (a, b) => [x + a * s, y + b * s];

// ---- 사람

// 수탉의 볏처럼 삐죽 솟은 앞머리. (x, y)는 정수리
const tuft = (p, x, y, s, hair = W) => { for (const [a, b, c] of [[-2, -2, -0.3], [2.6, -2.2, 1], [0.6, -3.4, 1.2]]) p.paint(curve([[x - 1.5 * s, y + 0.9 * s], [x + a * s - 0.5 * s, y + b * 0.6 * s], [x + (a + c) * s, y + b * s], [x + a * s + 0.9 * s, y + b * 0.5 * s], [x + 1.5 * s, y + 0.9 * s]]), hair, { tone: 1 }); };

// 수보로프. 앞머리가 수탉의 볏처럼 솟은 마른 노인. shirt면 셔츠 바람, cloak이면 해진 망토, young이면 검은 머리
function suvo(p, x, y, s, { shirt = false, cloak = false, young = false, star = !shirt, ink = C, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0; const o = at(x, y + dy, s); const hair = young ? H : W;
  if (cloak) p.paint(curve([o(-3.6, -17), o(-7.4, -10), o(-8.4, -2), o(-4, -3.4), o(0, -2.4), o(4, -3.2), o(8.2, -2.2), o(7.2, -10), o(3.6, -17)]), INK.stone, { tone: -0.3, detail: (a) => (Math.floor((a - x) / s + 40) % 3 === 0 ? -0.8 : 0.1) });
  modern(p, x, y, s, shirt ? W : ink, { hat: hair, skin: F, legs: shirt ? W : K, ...more, wear() {
    if (shirt || more.back) return;
    p.paint(shape([o(-1.4, -16.6), o(1.4, -16.6), o(1.8, -6), o(-1.8, -6)], { round: 0.2 }), W, { tone: 0.4 });
    if (!young) p.paint(limb(...o(-3, -15.6), 0.8 * s, ...o(2.6, -8), 0.8 * s), A, { tone: 1 });
  } });
  tuft(p, ...o(0, -25.4), s, hair);
  if (star && !young && !more.back) p.paint(ellipse(...o(2.6, -13.2), 1 * s, 1 * s), INK.silver, { tone: 1.6 });
}
// 세모 모자에 가루 뿌린 머리의 벼슬아치·장군
function noble(p, x, y, s, ink = N, { hat = false, hair = W, sash = null, gold = true, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0; const o = at(x, y + dy, s);
  modern(p, x, y, s, ink, { hat: hair, skin: F, tone: 0.5, ...more, wear() {
    p.paint(shape([o(-1.5, -16.6), o(1.5, -16.6), o(2, -5.8), o(-2, -5.8)], { round: 0.2 }), W, { tone: 0.5 });
    if (sash) p.paint(limb(...o(-3, -15.6), 0.9 * s, ...o(2.8, -7.6), 0.9 * s), sash, { tone: 0.9 });
    if (gold) for (const side of [-1, 1]) p.paint(ellipse(...o(side * 3.5, -15.9), 1.5 * s, 0.7 * s), G, { tone: 1 });
  } });
  if (hat) p.paint(curve([o(-6.4, -22.6), o(-3.4, -26), o(0, -28), o(3.4, -26), o(6.4, -22.6), o(0, -24)]), B, { tone: 0.9 }).paint(limb(...o(-5.6, -23), 0.35 * s, ...o(5.6, -23), 0.35 * s), G, { tone: 0.8 });
  else if (!more.back) for (const side of [-1, 1]) p.paint(ellipse(...o(side * 3.8, -21), 1 * s, 1.6 * s), hair, { tone: 0.6 });
}
// 러시아 척탄병. 앞이 높은 놋쇠 모자나 술 달린 투구
function soldat(p, x, y, s, { ink = C, musket = true, tall = false, bare = false, ...more } = {}) {
  const o = at(x, y, s);
  if (musket) p.paint(limb(...o(5, -29), 0.6 * s, ...o(5, -3), 0.85 * s), L, { tone: 0.6 }).paint(limb(...o(5, -36), 0.35 * s, ...o(5, -29), 0.5 * s), S, { tone: 1.2 });
  modern(p, x, y, s, ink, { skin: F, hat: L, ...(musket ? { right: [5, -11] } : {}), ...more, wear: () => !more.back && crossbelts(p, x, y, s) });
  if (bare) return;
  if (tall) p.paint(curve([o(-3.8, -22.6), o(-3.2, -28), o(0, -32.4), o(3.2, -28), o(3.8, -22.6)]), G, { tone: 0.7 }).paint(ellipse(...o(0, -27), 1.1 * s, 1.5 * s), R, { tone: 0.8 });
  else p.paint(curve([o(-4, -22.6), o(-3.4, -26.2), o(0, -27.4), o(3.4, -26.2), o(4, -22.6)]), B, { tone: 0.8 }).paint(curve([o(-3.6, -26), o(-1, -29.6), o(3, -28.8), o(3.8, -26), o(0, -27)]), W, { tone: 0.6 }).paint(limb(...o(-3.8, -23), 0.45 * s, ...o(3.8, -23), 0.45 * s), G, { tone: 0.9 });
}
// 털모자를 쓴 코사크
function cossack(p, x, y, s, { ink = N, beard = H, ...more } = {}) {
  const o = at(x, y + (more.sit ? 6.4 * s : 0), s);
  person(p, x, y, s, ink, { hat: H, skin: INK.skin, robe: false, legs: A, boots: B, ...more });
  p.paint(curve([o(-3.8, -22), o(-3.8, -27), o(0, -28.6), o(3.8, -27), o(3.8, -22)]), INK.hide, { tone: 0.1, detail: (a, b) => (noise(Math.floor(a), Math.floor(b), 4) - 0.5) * 1.6 }).paint(curve([o(2, -27.4), o(6, -26), o(5.4, -21), o(3.6, -24)]), R, { tone: 0.6 });
  if (beard && !more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, beard, 0.6);
}
const peasant = (p, x, y, s, ink = D, { beard = null, ...more } = {}) => { person(p, x, y, s, ink, { hat: L, skin: F, robe: false, legs: INK.stone, ...more }); if (beard && !more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, beard, 0.7); };
// 검은 옷의 사제와 수도사
const monk = (p, x, y, s, { beard = INK.silver, ...more } = {}) => { const o = at(x, y, s); person(p, x, y, s, B, { hat: B, skin: F, robe: true, tone: 0.8, ...more }); if (more.back) return; p.paint(curve([o(-3.6, -22.4), o(-3.4, -29), o(3.4, -29), o(3.6, -22.4)]), B, { tone: 1 }); bristle(p, x, y, s, beard, 1.2); p.paint(limb(...o(0, -13.4), 0.4 * s, ...o(0, -9), 0.4 * s), G, { tone: 1.4 }).paint(limb(...o(-1.4, -12), 0.4 * s, ...o(1.4, -12), 0.4 * s), G, { tone: 1.4 }); };
// 머릿수건을 쓴 할머니나 아낙
const kerchief = (p, x, y, s, ink, scarf = R, more = {}) => { const o = at(x, y, s); gown(p, x, y, s, ink, scarf, { skin: F, ...more }); p.paint(curve([o(-3.8, -19), o(-4, -23), o(0, -26.4), o(4, -23), o(3.8, -19), o(2.9, -21.8), o(0, -23.6), o(-2.9, -21.8)]), scarf, { tone: 0.8 }).paint(limb(...o(-2.4, -16.6), 0.8 * s, ...o(2.4, -16.6), 0.8 * s), scarf, { tone: 0.6 }); };
const empress = (p, x, y, s, ink, hair = W, more = {}) => { const o = at(x, y, s); gown(p, x, y, s, ink, hair, { skin: F, ...more }); p.paint(limb(...o(-2.8, -15.4), 0.7 * s, ...o(2, -11.2), 0.7 * s), A, { tone: 1.2 }).paint(curve([o(-2.4, -25.6), o(-2.8, -29), o(-1, -27.4), o(0, -30.2), o(1, -27.4), o(2.8, -29), o(2.4, -25.6)]), G, { tone: 1.4 }); };

// ---- 물건과 장소

export const rooster = (p, x, y, s, side = 1) => {
  const o = (a, b) => [x + a * side * s, y + b * s];
  for (const [a, b, c, d] of [[-4, -7, -11, -13], [-4, -6, -12, -9], [-4, -5, -11, -5]]) p.paint(limb(...o(a, b), 1.6 * s, ...o(c, d), 1 * s), V, { tone: -0.2 });
  p.paint(curve([o(-6, -7), o(-2, -9), o(2, -11), o(4, -15), o(6, -14), o(5.4, -8), o(2, -3.6), o(-3, -3.4)]), INK.ginger, { tone: 0.6, detail: (a, b) => (Math.floor((a + b) / s) % 3 === 0 ? -0.6 : 0.1) }).paint(ellipse(...o(5, -15.6), 2 * s, 1.9 * s), INK.ginger, { tone: 0.9 });
  p.paint(curve([o(3, -17), o(3.4, -20), o(4.6, -18.4), o(5.4, -20.6), o(6.4, -18.4), o(7.4, -19.4), o(7, -16.8)]), R, { tone: 1 }).paint(ellipse(...o(6.4, -13), 0.9 * s, 1.5 * s), R, { tone: 0.8 }).paint(shape([o(6.6, -16.4), o(9.2, -15.2), o(6.6, -14.6)], { round: 0.1 }), INK.dawn, { tone: 1 }).paint(ellipse(...o(5.4, -16), 0.4 * s, 0.4 * s), B, { tone: 0, edge: false });
  for (const a of [-0.8, 1.6]) p.paint(limb(...o(a, -4), 0.5 * s, ...o(a, -0.4), 0.5 * s), INK.dawn, { tone: 0.6 }).paint(limb(...o(a - 1, 0), 0.4 * s, ...o(a + 1.8, 0), 0.4 * s), INK.dawn, { tone: 0.6 });
};
const chair = (p, x, y, s, ink = R) => { p.paint(flat(x - 5 * s, y - 19 * s, 10 * s, 11 * s), ink, { tone: 0.6 }); for (const side of [-1, 1]) p.paint(limb(x + side * 5 * s, y - 20 * s, 0.9 * s, x + side * 5 * s, y, 0.8 * s), G, { tone: 0.6 }); p.paint(limb(x - 5 * s, y - 20 * s, 0.9 * s, x + 5 * s, y - 20 * s, 0.9 * s), G, { tone: 0.9 }).paint(flat(x - 5.6 * s, y - 9 * s, 11.2 * s, 3 * s), ink, { tone: 1 }); };
// 양파 모양 지붕의 교회
const church = (p, x, y, s, { ink = K, dome = G, tone = 0.1 } = {}) => {
  p.paint(flat(x - 11 * s, y - 16 * s, 22 * s, 16 * s), ink, { tone }).paint(shape([[x - 13 * s, y - 15 * s], [x, y - 22 * s], [x + 13 * s, y - 15 * s]], { round: 0.1 }), V, { tone });
  for (const [dx, h, r] of [[-7, 24, 2.6], [7, 24, 2.6], [0, 30, 4]]) { const cx = x + dx * s, cy = y - h * s; p.paint(flat(cx - r * 0.6 * s, cy, r * 1.2 * s, 9 * s), ink, { tone: tone + 0.1 }).paint(curve([[cx - r * 0.7 * s, cy + 0.6 * s], [cx - r * s, cy - r * 0.9 * s], [cx, cy - r * 2.4 * s], [cx + r * s, cy - r * 0.9 * s], [cx + r * 0.7 * s, cy + 0.6 * s]]), dome, { tone: tone + 0.7 }).paint(limb(cx, cy - r * 2.2 * s, 0.35 * s, cx, cy - (r * 2.2 + 4) * s, 0.35 * s), G, { tone: 1.2 }).paint(limb(cx - 1.2 * s, cy - (r * 2.2 + 2.6) * s, 0.35 * s, cx + 1.2 * s, cy - (r * 2.2 + 2.6) * s, 0.35 * s), G, { tone: 1.2 }); }
  for (const dx of [-7, 0, 7]) p.paint(flat(x + (dx - 1.2) * s, y - 12 * s, 2.4 * s, 5 * s), B, { tone: 1 }); p.paint(shape([[x - 2.4 * s, y], [x - 2.4 * s, y - 4 * s], [x, y - 6 * s], [x + 2.4 * s, y - 4 * s], [x + 2.4 * s, y]], { round: 0.4 }), L, { tone: 0 });
};
// 통나무집
const izba = (p, x, y, s, { snow = false, tone = 0 } = {}) => {
  p.paint(flat(x - 15 * s, y - 15 * s, 30 * s, 15 * s), INK.horse, { tone, detail: (a, b) => (Math.floor((b - y) / s + 60) % 3 === 0 ? -0.9 : 0.2) }).paint(shape([[x - 18 * s, y - 14 * s], [x, y - 28 * s], [x + 18 * s, y - 14 * s]], { round: 0.1 }), snow ? W : INK.bamboo, { tone: snow ? 0.3 : -0.4, detail: (a) => (Math.floor(a) % 4 === 0 ? -0.5 : 0.1) });
  for (const dx of [-8, 8]) p.paint(flat(x + (dx - 3) * s, y - 11 * s, 6 * s, 6 * s), K, { tone: 0.6 }).paint(flat(x + (dx - 2.2) * s, y - 10.2 * s, 4.4 * s, 4.4 * s), INK.dawn, { tone: 1.4 }); p.paint(flat(x - 2.6 * s, y - 10 * s, 5.2 * s, 10 * s), L, { tone: 0.2 });
};
const alps = (p, base, h, seed, tone = 0) => { for (let i = 0; i < 6; i += 1) { const x = i * 20 - 4 + noise(i, 1, seed) * 10, top = base - h * (0.6 + noise(i, 2, seed) * 0.5), w = 15 + noise(i, 3, seed) * 7; const rock = (a, b) => (a - x + (b - top) * 0.3 > 0 ? -0.9 : 0.2) + (cloud(a, b, 6, seed) - 0.5) * 1.4; p.paint(shape([[x - w, base], [x - w * 0.4, base - (base - top) * 0.55], [x, top], [x + w * 0.5, base - (base - top) * 0.5], [x + w, base]], { round: 0.05 }), INK.rock, { tone, detail: rock }).paint(shape([[x - w * 0.36, base - (base - top) * 0.6], [x, top], [x + w * 0.42, base - (base - top) * 0.58], [x + w * 0.18, base - (base - top) * 0.66], [x, base - (base - top) * 0.52], [x - w * 0.16, base - (base - top) * 0.68]], { round: 0.05 }), W, { tone: tone + 0.6, detail: (a) => (a > x ? -0.8 : 0.2) }); } };
const boards = (p, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), INK.horse, { tone, detail: (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + Math.floor(y / 6) * 17) % 31 === 0 ? -0.8 : 0.1) });
const straw = (p, x, y, w, h) => { p.paint(curve([[x - w, y], [x - w * 0.8, y - h], [x, y - h * 1.3], [x + w * 0.8, y - h], [x + w, y]]), INK.bamboo, { tone: 0.6, detail: (a, b) => (Math.floor(a * 1.4 + Math.sin(b) * 2) % 3 === 0 ? -0.9 : 0.3) }); for (let i = 0; i < 16; i += 1) { const a = x + (noise(i, 1, 8) - 0.5) * w * 2.1; p.line(INK.bamboo, 3, a, y - h * noise(i, 2, 8), a + (noise(i, 3, 8) - 0.5) * 8, y - h * noise(i, 4, 8) - 2, 0.6); } };
// 쌍두 독수리를 수놓은 벽걸이
const eagle = (p, x, y, s) => {
  p.paint(shape([[x - 11 * s, y - 15 * s], [x + 11 * s, y - 15 * s], [x + 11 * s, y + 15 * s], [x, y + 21 * s], [x - 11 * s, y + 15 * s]], { round: 0.1 }), INK.dawn, { tone: 0.7 }).paint(limb(x - 12 * s, y - 15 * s, 1.1 * s, x + 12 * s, y - 15 * s, 1.1 * s), G, { tone: 1 });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i += 1) p.paint(limb(x + side * 1.6 * s, y - (2 - i * 0.9) * s, 1.1 * s, x + side * (8.6 - i * 0.9) * s, y - (9 - i * 3.6) * s, 0.9 * s), B, { tone: 0.6 });
    p.paint(limb(x, y - 3 * s, 1.2 * s, x + side * 2.4 * s, y - 8 * s, 1 * s), B, { tone: 0.8 }).paint(ellipse(x + side * 2.8 * s, y - 8.6 * s, 1.5 * s, 1.4 * s), B, { tone: 0.9 }).paint(limb(x + side * 4 * s, y - 8.6 * s, 0.5 * s, x + side * 5.6 * s, y - 8 * s, 0.3 * s), R, { tone: 0.6 }).paint(limb(x + side * 1.4 * s, y + 6 * s, 0.6 * s, x + side * 4 * s, y + 10 * s, 0.6 * s), G, { tone: 0.6 });
  }
  p.paint(curve([[x - 3 * s, y - 4 * s], [x + 3 * s, y - 4 * s], [x + 2.6 * s, y + 5 * s], [x + 3 * s, y + 12 * s], [x - 3 * s, y + 12 * s], [x - 2.6 * s, y + 5 * s]]), B, { tone: 0.5 }).paint(shape([[x - 2.2 * s, y - 2 * s], [x + 2.2 * s, y - 2 * s], [x + 2.2 * s, y + 2 * s], [x, y + 4.4 * s], [x - 2.2 * s, y + 2 * s]], { round: 0.2 }), R, { tone: 0.8 }).paint(curve([[x - 2 * s, y - 11 * s], [x - 1.8 * s, y - 13.6 * s], [x, y - 12.6 * s], [x + 1.8 * s, y - 13.6 * s], [x + 2 * s, y - 11 * s]]), G, { tone: 1 });
};
// 네모난 유리 등
const lamp = (p, x, y, s = 1) => { p.paint(limb(x, y - 12 * s, 0.4 * s, x, y - 6 * s, 0.4 * s), INK.iron).paint(flat(x - 3 * s, y - 4 * s, 6 * s, 8 * s), INK.dawn, { tone: 1.8 }).paint(ellipse(x, y + 0.6 * s, 1.2 * s, 2.2 * s), INK.dawn, { tone: 3.4 }).paint(shape([[x - 4 * s, y - 4 * s], [x, y - 7.6 * s], [x + 4 * s, y - 4 * s]], { round: 0.1 }), INK.iron, { tone: 0.8 }).paint(limb(x - 3.2 * s, y + 4 * s, 0.7 * s, x + 3.2 * s, y + 4 * s, 0.7 * s), INK.iron, { tone: 0.8 }); for (const side of [-1, 1]) p.paint(limb(x + side * 3 * s, y - 4 * s, 0.4 * s, x + side * 3 * s, y + 4 * s, 0.4 * s), INK.iron, { tone: 0.8 }); };
const books = (p, x, y, inks) => inks.forEach((ink, i) => p.paint(flat(x + (i % 2) * 1.2, y - (i + 1) * 3, 13, 2.8), ink, { tone: 0.5 }).paint(flat(x + 11 + (i % 2) * 1.2, y - (i + 1) * 3 + 0.5, 2, 1.8), K, { tone: 1 }));

export const SUVOROV = {
  // 책더미에 묻힌 약한 아이와 키 큰 손님, 팔짱 낀 아버지
  svBoyStudy() {
    const p = room(30, 48, { ink: L, floor: INK.horse, low: 62, window: false, glow: 32 });
    p.paint(flat(4, 12, 30, 48), INK.horse, { tone: 0 }); for (let r = 0; r < 4; r += 1) { for (let i = 0; i < 8; i += 1) p.paint(flat(6 + i * 3.3, 15 + r * 11.4 + (noise(i, r, 3) > 0.6 ? 1.6 : 0), 2.8, 8.4 - (noise(i, r, 3) > 0.6 ? 1.6 : 0)), [R, V, INK.qi, G, U][Math.floor(noise(i, r, 7) * 5)], { tone: 0.4 }); p.paint(flat(4, 23.6 + r * 11.4, 30, 1.6), L, { tone: 0.7 }); }
    p.paint(flat(44, 14, 20, 28), K, { tone: 0.5 }).paint(flat(45.6, 15.6, 16.8, 24.8), A, { tone: 1.6 }).paint(limb(54, 15, 0.6, 54, 41, 0.6), K).paint(limb(45, 28, 0.6, 63, 28, 0.6), K); for (let i = 0; i < 12; i += 1) p.dot(W, 4, 47 + noise(i, 1, 4) * 14, 17 + noise(i, 2, 4) * 21, 0.8, 0.8);
    person(p, 72, 88, 1.15, R, { hat: W, skin: U, robe: false, legs: K, boots: B, look: -0.8, wear: () => p.paint(shape([[70, 69], [74, 69], [74.6, 81], [69.4, 81]], { round: 0.2 }), W, { tone: 0.6 }) });
    noble(p, 89, 84, 0.95, V, { pose: 'fold', look: -0.8, gold: false });
    person(p, 31, 80, 0.95, INK.qi, { sit: true, hat: L, skin: F, robe: false, look: 0.8, left: [-2.4, -9], right: [3, -9] });
    p.paint(shape([[24, 76], [31, 77.6], [38, 76], [38, 82], [31, 83.4], [24, 82]], { round: 0.1 }), K, { tone: 1.2, detail: (x, y) => (Math.floor(y) % 2 ? -0.5 : 0.1) }).line(L, 1, 31, 77.6, 31, 83.2, 0.6);
    books(p, 5, 92, [R, V, INK.qi, U]); books(p, 44, 93, [INK.qi, G, R]); taper(p, 14, 79, 0.7);
    return p;
  },
  // 페테르고프의 분수 곁, 보초의 발끝에 놓인 은화
  svSentryRouble() {
    const p = day(); p.paint(flat(6, 22, 84, 28), G, { tone: 0.2 }).paint(shape([[3, 23], [12, 14], [84, 14], [93, 23]], { round: 0.1 }), V, { tone: 0.3 });
    for (let x = 12; x < 86; x += 10) p.paint(flat(x, 27, 5, 9), K, { tone: 1 }).paint(flat(x + 0.8, 28, 3.4, 7), A, { tone: 0.2 }).paint(flat(x + 6.4, 24, 2, 26), K, { tone: 0.8 });
    for (const x of [18, 78]) { p.paint(ellipse(x, 60, 13, 3.4), INK.stone, { tone: 0.8 }).paint(ellipse(x, 59.4, 11, 2.4), A, { tone: 1.2 }); for (const dx of [-7, -3, 0, 3, 7]) p.paint(curve([[x, 59], [x + dx * 0.7, 40 + Math.abs(dx)], [x + dx, 59], [x + dx * 0.6, 44 + Math.abs(dx)]]), W, { tone: 1, edge: false }); }
    field(p, 50, V, 0.4); for (const x of [18, 78]) { p.paint(ellipse(x, 60, 13, 3.4), INK.stone, { tone: 0.8 }).paint(ellipse(x, 59.4, 11, 2.4), A, { tone: 1.2 }); for (const dx of [-7, -3.4, 0, 3.4, 7]) p.paint(limb(x, 59, 0.5, x + dx * 0.6, 42 + Math.abs(dx), 0.7), W, { tone: 1 }).paint(limb(x + dx * 0.6, 42 + Math.abs(dx), 0.7, x + dx, 59, 0.5), W, { tone: 0.8 }); }
    p.paint(shape([[38, 50], [58, 50], [84, 98], [12, 98]], { round: 0 }), D, { tone: 0.8, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 1.4 });
    soldat(p, 36, 90, 1.35, { ink: C, tall: true, look: 0 });
    empress(p, 66, 86, 1.25, INK.osman, L, { look: -0.8, reach: [-7, -8] }); dame(p, 87, 80, 0.85, A, W);
    p.paint(ellipse(48, 92, 2.6, 1.5), INK.silver, { tone: 1.8 }).line(W, 4, 48, 85.6, 48, 88.4, 0.8).line(W, 4, 43.6, 88.6, 45.4, 89.8, 0.8).line(W, 4, 52.4, 88.6, 50.6, 89.8, 0.8);
    return p;
  },
  // 담을 넘어 쏟아지는 병사들과 놀란 수도사
  svMonastery() {
    const p = day(); ridge(p, V, 44, 8, 5, -0.6); church(p, 24, 50, 1.05, { dome: A }); field(p, 48, INK.grass, 0);
    church(p, 24, 50, 1.05, { dome: A }); p.paint(flat(38, 40, 58, 20), W, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.5 : 0.1) }).paint(limb(38, 40, 1.6, 96, 40, 1.6), V, { tone: 0.6 });
    for (const [x, y] of [[50, 47], [82, 46]]) { soldat(p, x, y, 0.8, { musket: false, pose: 'raise' }); } p.paint(flat(38, 43, 58, 17), W, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.5 : 0.1) }); for (const x of [46, 54, 78, 86]) p.paint(ellipse(x, 43, 1.2, 1.4), F, { tone: 0.6 });
    p.paint(limb(66, 64, 0.8, 63, 34, 0.8), L, { tone: 0.6 }).paint(limb(72, 64, 0.8, 69, 34, 0.8), L, { tone: 0.6 }); for (let y = 38; y < 64; y += 5) p.paint(limb(63.4 + (y - 34) * 0.1, y, 0.5, 69.4 + (y - 34) * 0.1, y, 0.5), L, { tone: 0.9 });
    soldat(p, 67, 60, 0.85, { back: true, musket: false, pose: 'raise' }); soldat(p, 88, 80, 1, { look: -0.8 });
    soldat(p, 57, 84, 1.05, { musket: true, look: -0.8 }); monk(p, 22, 88, 1.25, { look: 0.8, left: [-7, -19], right: [7, -19] }); monk(p, 7, 76, 0.85, { beard: H, pose: 'fold' });
    for (const [x, y] of [[72, 90], [78, 92]]) p.paint(curve([[x - 3, y], [x - 2.6, y - 5], [x, y - 5], [x + 0.4, y - 2], [x + 4, y - 1.6], [x + 4, y]]), B, { tone: 0.9 });
    return p;
  },
  // 크라쿠프 성문 앞에서 칼을 되돌려 주다
  svSwordBack() {
    const p = gloom(); ridge(p, INK.rock, 40, 8, 9, 0.2); wall(p, 28, 34, INK.terracotta, { towers: [8, 88], tone: 0.1 }); for (const [x, w, h] of [[30, 13, 16], [66, 13, 20]]) p.paint(flat(x - w / 2, 28 - h, w, h + 6), INK.terracotta, { tone: 0.4 }).paint(shape([[x - w * 0.7, 29 - h], [x, 15 - h], [x + w * 0.7, 29 - h]], { round: 0.1 }), V, { tone: 0.2 }).paint(flat(x - 1.4, 34 - h, 2.8, 5), B, { tone: 1 });
    p.paint(shape([[37, 63], [37, 44], [48, 34], [59, 44], [59, 63]], { round: 0.4 }), B, { tone: 0.6 }); mud(p, 60, 0.1);
    for (const [x, y] of [[43, 63], [52, 64]]) noble(p, x, y, 0.62, W, { hair: L, gold: false });
    noble(p, 28, 88, 1.25, W, { hat: true, hair: L, look: 0.8, right: [8, -11.6] }); suvo(p, 56, 88, 1.25, { young: true, look: -0.8, left: [-8, -11.6] });
    p.paint(limb(32, 73.4, 0.9, 53, 73.4, 0.6), S, { tone: 1.4 }).paint(limb(36, 71, 0.8, 36, 76, 0.8), G, { tone: 1.2 }).paint(ellipse(32.4, 73.4, 1.4, 1.2), G, { tone: 1.2 });
    soldat(p, 74, 82, 0.95); soldat(p, 87, 85, 1); modern(p, 9, 82, 0.95, W, { hat: L, skin: F, pose: 'fold', look: 0.8 });
    return p;
  },
  // 천막 안 북 위에 놓인 손바닥만 한 종이
  svThreeInchNote() {
    const p = starry(); p.paint(flat(0, 34, SIZE, 14), A, { tone: -0.4, detail: (x, y) => (Math.floor(y + cloud(x, y, 9, 3) * 6) % 4 === 0 ? 0.8 : 0) }); ridge(p, INK.rock, 36, 7, 4, -1.4); for (const [x, y, s] of [[20, 34, 0.6], [30, 35, 0.5], [70, 34, 0.7]]) flame(p, x, y, s);
    field(p, 48, INK.rock, -0.6);
    p.paint(shape([[0, 0], [30, 0], [16, 60], [0, 96]], { round: 0 }), K, { tone: -0.4, detail: (x, y) => (Math.floor(x + y * 0.2) % 7 === 0 ? -0.7 : 0) }).paint(shape([[96, 0], [68, 0], [82, 60], [96, 96]], { round: 0 }), K, { tone: -0.5, detail: (x, y) => (Math.floor(x - y * 0.2 + 40) % 7 === 0 ? -0.7 : 0) });
    lamp(p, 49, 14, 0.9);
    const o = at(56, 88, 1.3); p.paint(flat(48, 74, 24, 15), R, { tone: 0.3, detail: (x, y) => (Math.floor(x + (y % 8)) % 6 === 0 ? 1 : 0) }).paint(ellipse(60, 74, 12, 3.6), K, { tone: 0.8 }).paint(ellipse(60, 89, 12, 3), G, { tone: 0.2 });
    suvo(p, 35, 84, 1.35, { young: true, look: 0.8, right: [9, -11], sit: true, shirt: true, star: false }); p.paint(limb(...o(-8, -10.8), 0.4, ...o(-5, -17), 1.1), W, { tone: 1.4 });
    paper(p, 58, 73, 6, 3.6); bowl(p, 67, 73, 0.7); soldat(p, 82, 86, 1.05, { look: -0.8 });
    return p;
  },
  // 초가 가득한 모스크바 교회의 혼례
  svWedding() {
    const p = new Pixels().paint(FULL, INK.osman, { tone: -0.5, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 40) / 40 });
    p.paint(flat(10, 8, 76, 52), G, { tone: 0.2 }); for (let r = 0; r < 2; r += 1) for (let i = 0; i < 6; i += 1) { const x = 16.5 + i * 12.6, y = 14 + r * 23; p.paint(shape([[x - 5, y + 19], [x - 5, y + 5], [x, y], [x + 5, y + 5], [x + 5, y + 19]], { round: 0.4 }), [A, R, V][(i + r) % 3], { tone: 0.1 }).paint(ellipse(x, y + 7.4, 3.6, 3.6), G, { tone: 1.6 }).paint(ellipse(x, y + 7.6, 1.8, 2.2), INK.skin, { tone: 0.6 }).paint(curve([[x - 3.4, y + 18], [x - 2.4, y + 10.6], [x + 2.4, y + 10.6], [x + 3.4, y + 18]]), [R, U, N][(i * 2 + r) % 3], { tone: 0.5 }); }
    boards(p, 60, -0.2); p.paint(shape([[36, 60], [60, 60], [74, 98], [22, 98]], { round: 0 }), R, { tone: 0.3 });
    monk(p, 48, 72, 1, { look: 0 }); p.paint(curve([[43, 58], [53, 58], [55, 71], [41, 71]]), G, { tone: 0.9, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.6 : 0.1) }); bristle(p, 48, 72, 1, INK.silver, 1.2);
    suvo(p, 34, 91, 1.25, { young: true, look: 0.8, left: [1.6, -18], right: [5, -9] }); gown(p, 61, 91, 1.25, W, L, { skin: F, look: -0.8 });
    p.paint(curve([[56.4, 62], [53, 78], [52, 90], [56, 88], [57.6, 70]]), W, { tone: 1.2 }).paint(curve([[57, 59.4], [57, 56], [59.6, 57.6], [61, 54.4], [62.6, 57.6], [65, 56], [65, 59.4]]), G, { tone: 1.5 }).paint(curve([[29.4, 57], [29.4, 52.6], [32, 54.4], [34, 51.4], [36, 54.4], [38.4, 52.6], [38.4, 57]]), G, { tone: 1.5 });
    for (const [x, y] of [[8, 92], [18, 86], [79, 86], [89, 92]]) p.paint(limb(x, y, 1, x, y - 18, 0.9), G, { tone: 0.8 }).paint(ellipse(x, y - 21, 1.5, 3), INK.dawn, { tone: 3 }).paint(ellipse(x, y, 3, 1.2), G, { tone: 0.4 });
    return p;
  },
  // 열이 나는 이마를 짚은 수보로프와 삿대질하는 카멘스키. 천막 안 탁자를 사이에 둔 두 장군
  svSixDays() {
    const p = room(48, 32, { ink: K, floor: L, low: 62, window: false, glow: 44 }); for (let x = 0; x < 96; x += 12) p.line(L, 2, 48 + (x - 48) * 0.2, 0, x, 62, 0.6);
    p.paint(shape([[38, 62], [44, 20], [52, 20], [58, 62]], { round: 0 }), A, { tone: 1 }).paint(flat(39, 48, 18, 14), V, { tone: 0.4 }); tentAt(p, 45, 57, 0.5, K); tentAt(p, 53, 60, 0.4, K); lamp(p, 48, 12, 0.8);
    noble(p, 78, 88, 1.3, V, { hat: true, look: -0.8, left: [-9, -14], sash: R }); suvo(p, 19, 88, 1.3, { young: true, look: 0.8, left: [-3, -21.4], right: [6, -8] });
    noble(p, 48, 73, 0.95, INK.qi, { pose: 'fold', look: 0 }); desk(p, 48, 76, 18); p.paint(shape([[34, 76], [60, 75.4], [62, 79], [33, 79.4]], { round: 0.1 }), K, { tone: 1.1, detail: (x, y) => (cloud(x, y, 4, 5) > 0.55 ? -0.9 : 0.1) }).paint(limb(38, 77, 0.5, 52, 78, 0.5), R, { tone: 0.8 }); bowl(p, 62, 77, 0.8);
    return p;
  },
  // 바퀴 달린 나무 우리와 횃불
  svPugachev() {
    const p = starry(); ridge(p, INK.bamboo, 52, 5, 6, -1.6); field(p, 52, INK.bamboo, -1.1);
    const cage = (x, y, s) => { person(p, x, y - 7 * s, s, U, { sit: true, hat: H, skin: INK.skin, robe: false, pose: 'fold', look: 0 }); bristle(p, x, y - 0.6 * s, s, H, 1.2); p.paint(limb(x - 4 * s, y - 11 * s, 0.7 * s, x + 4 * s, y - 11 * s, 0.7 * s), INK.iron, { tone: 1 }); };
    p.paint(flat(26, 40, 44, 32), B, { tone: 0.1 }); cage(48, 72, 1.2); for (let x = 27; x <= 70; x += 6.1) p.paint(limb(x, 38, 0.9, x, 73, 0.9), L, { tone: 0.7 }); p.paint(flat(24, 35, 48, 4.4), L, { tone: 0.9 }).paint(flat(22, 71, 52, 4.6), L, { tone: 0.5 });
    for (const x of [32, 64]) { p.paint(ellipse(x, 80, 7.6, 7.6), L, { tone: 0.6 }).paint(ellipse(x, 80, 5.4, 5.4), B, { tone: 0.4 }); for (const [a, b] of [[6, 0], [0, 6], [4.4, 4.4], [-4.4, 4.4]]) p.paint(limb(x - a, 80 - b, 0.7, x + a, 80 + b, 0.7), L, { tone: 0.8 }); p.paint(ellipse(x, 80, 1.8, 1.8), INK.iron, { tone: 0.8 }); }
    const torch = (x, y) => { p.paint(limb(x, y, 1, x, y - 12, 1.2), L, { tone: 0.6 }); flame(p, x, y - 13, 0.8); };
    cossack(p, 12, 90, 1.2, { look: 0.8, right: [6, -15] }); torch(19.4, 73); cossack(p, 86, 90, 1.2, { look: -0.8, left: [-6, -15], ink: R }); torch(79, 73); suvo(p, 49, 95, 1, { young: true, back: true });
    return p;
  },
  // 포도밭 언덕을 떠나는 달구지
  svCrimeaCarts() {
    const p = dusk(); p.paint(flat(0, 38, SIZE, 12), INK.sea, { tone: 0.6 }); glitter(p, 70, 40); sun(p, 70, 34, 5); p.paint(flat(0, 39, SIZE, 10), INK.sea, { tone: 0.4 }); glitter(p, 70, 40);
    p.paint(curve([[-4, 60], [-4, 38], [18, 34], [40, 46], [60, 50], [100, 47], [100, 100], [-4, 100]]), INK.sand, { tone: 0, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 }); church(p, 17, 40, 0.5, { ink: INK.stone, dome: INK.terracotta }); for (const [x, y, s] of [[34, 47, 0.36], [45, 50, 0.32]]) house(p, x, y, s);
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 4; i += 1) { const x = 5 + i * 8 + r * 2, y = 55 + r * 7; p.paint(limb(x, y, 0.6, x, y - 6, 0.5), L).paint(ellipse(x, y - 6, 3, 2.2), V, { tone: 0.3 }).paint(ellipse(x + 1, y - 4, 1, 1.2), INK.osman, { tone: 0.6 }); }
    cart(p, 60, 63, 0.7); p.paint(curve([[51, 58], [52, 50], [60, 47], [68, 51], [69, 58]]), INK.rome, { tone: 0 }); cart(p, 88, 58, 0.5); p.paint(curve([[82, 54], [84, 49], [92, 49], [94, 54]]), INK.qi, { tone: 0 });
    cart(p, 58, 90, 1.05); p.paint(flat(46, 74, 9, 8), L, { tone: 0.9 }).paint(ellipse(61, 78, 6, 4), INK.terracotta, { tone: 0.4 }).paint(flat(66, 73, 6, 9), INK.qi, { tone: 0.3 }).paint(limb(66, 76, 0.5, 72, 76, 0.5), G);
    kerchief(p, 80, 90, 1.1, N, B, { look: -0.8 }); peasant(p, 91, 92, 0.75, D, { look: -0.8 }); peasant(p, 19, 93, 1.2, U, { beard: W, robe: true, look: 0.8, right: [6, -13] }); p.paint(limb(26, 80, 0.7, 31, 70, 0.6), L, { tone: 0.6 }); for (const [x, y] of [[28, 73], [32, 71], [31, 67]]) p.paint(ellipse(x, y, 1.9, 1.5), V, { tone: 0.8 });
    return p;
  },
  // 잔치가 끝난 초원의 둥근 천막들, 말없이 선 노인
  svNogaiSteppe() {
    const p = new Pixels().paint(FULL, INK.roof, { tone: 0.6, detail: (x, y) => y / 40 + (cloud(x * 0.5, y * 2, 14, 6) - 0.5) * 1.4 }); ridge(p, INK.bamboo, 44, 4, 3, -0.6); field(p, 44, INK.bamboo, -0.4);
    const yurt = (x, y, s, tone = 0) => p.paint(flat(x - 9 * s, y - 8 * s, 18 * s, 8 * s), K, { tone: tone - 0.3, detail: (a) => (Math.floor(a) % 4 === 0 ? -0.5 : 0.1) }).paint(curve([[x - 10 * s, y - 7.4 * s], [x - 5 * s, y - 14 * s], [x, y - 15.6 * s], [x + 5 * s, y - 14 * s], [x + 10 * s, y - 7.4 * s]]), K, { tone }).paint(flat(x - 2 * s, y - 7 * s, 4 * s, 7 * s), R, { tone: -0.3 });
    for (const [x, y, s] of [[8, 47, 0.5], [22, 46, 0.4], [36, 48, 0.5], [56, 46, 0.4], [72, 48, 0.5], [90, 46, 0.45]]) yurt(x, y, s, -0.2); yurt(82, 62, 1.1); yurt(12, 60, 0.9);
    p.paint(curve([[0, 72], [26, 66], [50, 70], [74, 78], [96, 74], [96, 80], [72, 84], [48, 76], [26, 72], [0, 78]]), A, { tone: 0.2, detail: (x, y) => (Math.floor(y + cloud(x, y, 9, 3) * 6) % 3 === 0 ? 0.8 : 0) });
    smoke(p, 56, 58, 0.8); mound(p, 56, 60, 6, 2.4, B);
    turban(p, 30, 93, 1.3, INK.sand, { look: 0.8 }); bristle(p, 30, 93, 1.3, W, 1.3); tears(p, 30, 93, 1.3); kerchief(p, 50, 92, 1, INK.osman, INK.hide, { look: -0.6 });
    p.paint(ellipse(70, 91, 6, 1.8), G, { tone: 0.2 }).paint(ellipse(82, 93, 3, 1.2), G, { tone: 0 }); p.paint(limb(76, 88, 0.6, 88, 86, 0.6), L, { tone: 0.6 });
    return p;
  },
  // 키이우의 잔치. 콩콩 뛰는 장군을 보는 여제와 대신들
  svKievBall() {
    const p = salon({ wall: INK.osman, drape: G }); eagle(p, 48, 30, 1.1);
    empress(p, 22, 86, 1.25, W, W, { look: 0.8 }); noble(p, 41, 82, 1.05, V, { sash: R, look: 0.8 }); noble(p, 84, 84, 1.05, A, { look: -0.8, gold: false }); dame(p, 8, 76, 0.75, INK.qi, W); dame(p, 93, 74, 0.7, R, W);
    const o = at(64, 88, 1.2); suvo(p, 64, 86, 1.2, { look: -0.8, left: [-8, -17], right: [8, -17], sit: false }); p.paint(limb(...o(-6, 2), 0.5, ...o(-3.6, 3), 0.5), W, { tone: 1.2 }).paint(limb(...o(4, 3), 0.5, ...o(6.4, 2), 0.5), W, { tone: 1.2 }); rooster(p, 47, 95, 0.75);
    return p;
  },
  // 킨부른 모래톱. 물 건너 배들의 불빛과 편지
  svLetterNatasha() {
    const p = starry(); p.paint(flat(0, 36, SIZE, 18), INK.sea, { tone: -0.4, detail: (x, y) => (Math.floor(y + cloud(x, y, 9, 3) * 6) % 4 === 0 ? 0.7 : 0) }); p.paint(ellipse(16, 14, 6, 6), K, { tone: 1.5 }); glitter(p, 16, 38);
    for (const [x, y, s] of [[36, 42, 0.9], [58, 40, 0.7], [78, 44, 1.1]]) { p.paint(curve([[x - 9 * s, y - 2], [x - 7 * s, y + 3], [x + 7 * s, y + 3], [x + 10 * s, y - 3]]), B, { tone: 0.6 }); for (const dx of [-4, 1, 6]) p.paint(limb(x + dx * s, y - 2, 0.5, x + dx * s, y - 15 * s, 0.4), B, { tone: 0.8 }); for (const dx of [-5, -1, 3, 7]) p.paint(ellipse(x + dx * s, y, 0.8, 0.8), INK.dawn, { tone: 3 }); }
    p.paint(curve([[-4, 100], [-4, 56], [26, 51], [60, 55], [100, 52], [100, 100]]), D, { tone: -0.5, detail: (x, y) => (cloud(x * 0.6, y * 2, 9, 3) - 0.5) * 1.8 });
    p.paint(flat(50, 72, 30, 4), L, { tone: 0.8 }).paint(limb(54, 76, 1.2, 52, 90, 1), L).paint(limb(76, 76, 1.2, 78, 90, 1), L); paper(p, 60, 70.6, 11, 4); taper(p, 74, 72, 0.9); p.paint(ellipse(68, 71, 1.6, 1.3), N, { tone: 1.4 });
    suvo(p, 38, 80, 1.4, { look: 0.8, right: [9.6, -10], sit: true }); p.paint(limb(51, 74, 0.4, 53.6, 65, 1.1), W, { tone: 1.5 });
    rooster(p, 18, 93, 0.95); soldat(p, 89, 80, 0.85, { look: -0.8 }); return p;
  },
  // 야시의 궁. 두 팔을 벌린 공작과 뻣뻣하게 선 장군
  svNotMerchant() {
    const p = salon({ wall: R, drape: INK.osman, floor: U }); p.paint(curve([[14, 74], [80, 74], [90, 90], [6, 90]]), INK.osman, { tone: 0.3, detail: (x, y) => (Math.floor(x) % 8 === 0 || Math.floor(y) % 6 === 0 ? 0.9 : 0) });
    noble(p, 32, 91, 1.45, V, { sash: A, look: 0.8, left: [-8, -14], right: [8.4, -14] }); p.paint(ellipse(35, 73, 1.6, 1.6), INK.silver, { tone: 1.8 });
    suvo(p, 67, 90, 1.25, { look: -0.8, left: [-3.6, -8], right: [3.6, -8] }); noble(p, 88, 82, 0.9, N, { look: -0.8, pose: 'fold' }); noble(p, 8, 80, 0.85, A, { pose: 'fold', look: 0.8 });
    return p;
  },
  // 큰 가발의 신랑과 천장 솔을 가리키는 백작
  svFinlandWedding() {
    const p = room(48, 30, { ink: L, floor: INK.horse, low: 60, window: false, glow: 40 }); for (const x of [8, 70]) { p.paint(flat(x, 16, 18, 20), K, { tone: 0.6 }).paint(flat(x + 1.4, 17.4, 15.2, 17.2), A, { tone: 1.4 }).paint(limb(x + 9, 17, 0.5, x + 9, 35, 0.5), K); for (const dx of [-1, 17]) p.paint(flat(x + dx, 15, 3, 22), R, { tone: 0.6 }); }
    for (let i = 0; i < 9; i += 1) p.paint(curve([[34 + i * 3.4, 11], [35.6 + i * 3.4, 16 - Math.abs(i - 4) * 0.4], [37.2 + i * 3.4, 11]]), [R, V, G][i % 3], { tone: 0.8 }); p.paint(limb(33, 11, 0.5, 66, 11, 0.5), V, { tone: 0.6 });
    noble(p, 50, 89, 1.2, INK.osman, { look: -0.8, gold: false, pose: 'open' }); for (const [dx, dy, r] of [[0, -31, 6], [-5, -26, 4], [5, -26, 4], [-5.6, -20, 3], [5.6, -20, 3], [-3, -35, 3.6], [3.4, -35, 3.6]]) p.paint(ellipse(50 + dx, 88 + dy * 1.2 + 5, r, r), W, { tone: 0.6, clip: (x, y) => !(Math.abs(x - 50) < 4.2 && y > 61.6), detail: (x, y) => (Math.floor(Math.hypot(x - 50 - dx, y - 93 - dy * 1.2)) % 2 ? -0.7 : 0.2) });
    suvo(p, 24, 90, 1.25, { look: 0.8, left: [0.6, -18.6], right: [8.8, -17] }); gown(p, 71, 88, 1.1, W, INK.ginger, { skin: F, look: -0.8 }); kerchief(p, 88, 90, 1.1, V, K, { look: -0.8 });
    p.paint(limb(6, 92, 0.8, 12, 56, 0.8), L, { tone: 0.7 }).paint(curve([[8, 57], [8, 50], [13, 47], [18, 50], [17, 57]]), W, { tone: 0.4, detail: (x) => (Math.floor(x) % 2 ? -0.8 : 0.2) });
    return p;
  },
  // 달밤의 행군. 천막 앞에서 수탉처럼 우는 노인
  svRoosterMarch() {
    const p = starry(); p.paint(ellipse(74, 15, 7, 7), K, { tone: 1.6 }); ridge(p, N, 46, 6, 7, -0.4); woods(p, [[6, 50, 0.7], [90, 50, 0.7]], 0.5); field(p, 48, V, -1);
    p.paint(curve([[96, 52], [60, 50], [44, 56], [66, 64], [96, 66], [96, 58], [72, 58], [62, 55], [96, 56]]), D, { tone: -0.9 }); [94, 87, 80, 73, 66, 59].forEach((x, i) => soldat(p, x, 58 - (i % 2), 0.5, { look: -0.8 }));
    tentAt(p, 17, 78, 1.6, K, -0.5); tentAt(p, 78, 78, 1, K, -0.8); fire(p, 82, 91, 0.7); p.paint(ellipse(82, 82, 4.6, 3.4), INK.iron, { tone: 0.8 }).paint(limb(76, 80, 0.4, 88, 80, 0.4), INK.iron, { tone: 1 });
    suvo(p, 44, 92, 1.45, { shirt: true, star: false, look: 0.8, left: [-7.4, -15], right: [7.4, -15] }); rooster(p, 24, 95, 1, 1); soldat(p, 64, 90, 0.95, { bare: true, musket: false, look: -0.8, left: [-3, -20], right: [6, -8] });
    for (const [x, y] of [[54, 62], [58, 58], [61, 53]]) p.paint(limb(x, y, 0.5, x + 3, y - 2, 0.5), INK.dawn, { tone: 2 }); return p;
  },
  // 강 건너 불타는 프라가를 등지고 온 대표들, 칼을 내던진 장군
  svWarsawPeace() {
    const p = dusk().darken(FULL, 0.3); for (const x of [10, 22, 40, 62, 84]) { p.paint(flat(x - 5, 26 + (x % 7), 10, 16), INK.terracotta, { tone: -1.2 }).paint(shape([[x - 6, 27 + (x % 7)], [x, 19 + (x % 7)], [x + 6, 27 + (x % 7)]], { round: 0.1 }), B, { tone: 0.4 }); } church(p, 52, 42, 0.7, { ink: INK.stone, dome: V, tone: -0.9 });
    for (const [x, y, s] of [[14, 32, 1], [32, 38, 0.8], [70, 32, 1.1], [90, 34, 0.8]]) { smoke(p, x, y - 8, 0.8); flame(p, x, y, s); } p.paint(flat(0, 41, SIZE, 14), A, { tone: -0.5, detail: (x, y) => (Math.floor(y + cloud(x, y, 9, 3) * 6) % 3 === 0 ? 0.7 : 0) }); for (const x of [14, 32, 70, 90]) for (let i = 0; i < 4; i += 1) p.paint(limb(x - 4 + i, 43.4 + i * 2.8, 0.6, x + 4 - i, 43.4 + i * 2.8, 0.6), INK.dawn, { tone: 1.2, edge: false }); mud(p, 54, 0);
    p.paint(curve([[74, 54], [77, 60], [92, 60], [96, 53], [88, 56], [80, 56]]), L, { tone: 0.4 });
    noble(p, 62, 88, 1.2, B, { hair: INK.silver, look: -0.8, gold: false, pose: 'fold' }); tears(p, 62, 88, 1.2); noble(p, 77, 86, 1.1, U, { hair: L, look: -0.8, gold: false, left: [-6, -13] }); noble(p, 90, 90, 1.1, N, { hair: INK.silver, look: -0.8, gold: false });
    p.paint(limb(6, 86, 3.4, 26, 86, 3.4), L, { tone: 0.5 }).paint(ellipse(26, 86, 2.6, 3.4), D, { tone: 0.8 }); suvo(p, 36, 90, 1.35, { look: 0.8, left: [-8.4, -14], right: [8.4, -14] });
    p.paint(limb(12, 94, 0.7, 30, 92.6, 0.6), S, { tone: 1.4 }).paint(limb(15, 91.8, 0.8, 15.6, 95.6, 0.8), G, { tone: 1 }); return p;
  },
  // 의자를 뛰어넘는 원수
  svStools() {
    const p = salon({ wall: V, drape: R, floor: U, chandelier: false }); for (const [x, ink] of [[14, R], [32, R], [66, R], [84, R]]) chair(p, x, 88, 1.05, ink); chair(p, 49, 88, 1.05, R);
    suvo(p, 49, 66, 1.1, { look: 0.8, left: [-8, -19], right: [8, -19], stride: 2.2 }); for (const dx of [-9, 0, 9]) p.paint(limb(49 + dx, 69, 0.4, 49 + dx * 1.2, 73, 0.4), W, { tone: 1.2, edge: false });
    noble(p, 7, 78, 0.85, N, { pose: 'fold', look: 0.8 }); peasant(p, 90, 80, 1, D, { left: [-2, -18], right: [2, -18], look: -0.8, beard: H }); return p;
  },
  // 거울을 가린 궁, 침실 바닥의 짚
  svTaurid() {
    const p = salon({ wall: A, drape: G, chandelier: true }); for (const x of [20, 76]) p.paint(flat(x - 10, 14, 20, 46), G, { tone: 0.8 }).paint(curve([[x - 8, 16], [x + 8, 16], [x + 9, 57], [x + 3, 59], [x - 4, 57], [x - 9, 59]]), W, { tone: 0.2, detail: (a) => (Math.floor(a) % 4 === 0 ? -0.8 : 0.1) }); eagle(p, 48, 32, 1);
    straw(p, 74, 84, 22, 9); empress(p, 26, 90, 1.35, INK.osman, W, { look: 0.8, reach: [7, -11] }); suvo(p, 57, 91, 1.25, { look: -0.8, left: [-6, -12] }); dame(p, 7, 80, 0.8, K, W); p.paint(flat(38.5, 71, 3.4, 4.6), A, { tone: 1.8 }).paint(flat(38.9, 73, 2.6, 2.4), W, { tone: 1 }); return p;
  },
  // 가루 뿌린 머리의 열병식과 비뚤어진 모자
  svPaulParade() {
    const p = winter(50); for (const [x, w, h] of [[48, 92, 22]]) { p.paint(flat(x - w / 2, 50 - h, w, h), D, { tone: 0.3 }); for (let a = 6; a < 90; a += 8) p.paint(flat(a, 34, 4, 9), K, { tone: 0.8 }).paint(flat(a + 0.7, 35, 2.6, 7), N, { tone: 0.4 }); p.paint(limb(2, 28, 1.4, 94, 28, 1.4), W, { tone: 0.6 }); }
    for (let r = 0; r < 2; r += 1) for (let i = 0; i < 8; i += 1) { const x = 8 + i * 11.4 + r * 3, y = 60 + r * 7; soldat(p, x, y, 0.62, { ink: V, tall: true, look: 0 }); p.paint(ellipse(x - 2.4, y - 12.4, 0.8, 1), W, { tone: 1 }).paint(ellipse(x + 2.4, y - 12.4, 0.8, 1), W, { tone: 1 }); }
    noble(p, 32, 92, 1.3, V, { hat: true, look: 0.8, right: [8.4, -16], sash: A }); p.paint(limb(27, 74, 0.8, 24, 93, 0.8), L, { tone: 0.6 }); suvo(p, 64, 92, 1.3, { look: 0.8 }); p.paint(curve([[56, 57], [60, 53.4], [66, 53], [71, 57.4], [73, 62], [64, 58.6]]), B, { tone: 0.9 }).paint(limb(57, 57.4, 0.5, 72, 61.4, 0.5), G, { tone: 0.8 }); noble(p, 86, 86, 0.95, N, { hat: true, look: -0.8, pose: 'fold' }); flakes(p, 30, 9); return p;
  },
  // 북쪽 숲속의 낡은 집, 맨발로 아이들과 노는 노인
  svKonchansk() {
    const p = day(); for (const [x, y, s] of [[4, 56, 0.9], [18, 50, 0.7], [52, 50, 0.8], [90, 56, 1], [78, 50, 0.7]]) pine(p, x, y, s); field(p, 50, V, 0.2); izba(p, 36, 62, 1.05); p.paint(curve([[60, 62], [76, 58], [96, 60], [96, 70], [78, 71], [62, 68]]), A, { tone: 0.5 }); for (let i = 0; i < 12; i += 1) { const x = 60 + noise(i, 1, 3) * 36, y = 62 + noise(i, 2, 3) * 9; p.line(V, 3, x, y, x + 1, y - 6, 0.8); }
    church(p, 80, 53, 0.42, { ink: INK.horse, dome: V }); p.paint(curve([[0, 78], [40, 64], [52, 64], [70, 98], [0, 98]]), D, { tone: 0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 1.6 });
    suvo(p, 40, 90, 1.35, { shirt: true, star: false, look: 0.8, left: [-6, -10], right: [7.6, -14], boots: F }); peasant(p, 60, 88, 0.82, W, { look: -0.8, boots: F }); peasant(p, 73, 92, 0.75, R, { look: -0.8, pose: 'raise', boots: F }); kerchief(p, 86, 91, 0.72, A, R, { look: -0.6 }); noble(p, 12, 86, 1.05, N, { hat: true, look: 0.8, pose: 'fold', gold: false });
    for (const [x, y] of [[55, 62], [50, 57], [59, 55]]) p.paint(ellipse(x, y, 1.6, 1.1), INK.ginger, { tone: 0.8 }).paint(limb(x, y - 0.5, 0.5, x - 2, y - 2.4, 0.4), INK.ginger, { tone: 0.4 }); return p;
  },
  // 십자 훈장을 걸고 빙그르르 도는 원수
  svStoodAlone() {
    const p = salon({ wall: K, drape: C, chandelier: true }); eagle(p, 48, 30, 1.2); p.paint(shape([[20, 68], [76, 68], [88, 98], [8, 98]], { round: 0 }), R, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 9 === 0 ? 0.8 : 0) });
    noble(p, 28, 88, 1.25, V, { look: 0.8, right: [7, -13], sash: A }); p.paint(curve([[22, 57], [22, 53], [25, 55], [28, 51.6], [31, 55], [34, 53], [34, 57]]), G, { tone: 1.5 });
    suvo(p, 60, 90, 1.3, { look: -0.8, left: [-8, -19], right: [8, -19] }); p.paint(curve([[56, 69], [58, 75], [60, 77], [62, 75], [64, 69], [60, 74]]), R, { tone: 1 }).paint(limb(60, 75.4, 0.9, 60, 81, 0.9), W, { tone: 1.6 }).paint(limb(57.4, 78, 0.9, 62.6, 78, 0.9), W, { tone: 1.6 });
    p.paint(curve([[47, 93], [60, 97], [73, 93], [60, 95.6]]), W, { tone: 1.2 }); noble(p, 86, 84, 1, A, { look: -0.8, left: [-6, -14] }); noble(p, 8, 82, 0.9, N, { look: 0.8, pose: 'fold' }); return p;
  },
  // 작전 종이에 그은 커다란 십자
  svCrossPlan() {
    const p = salon({ wall: INK.osman, drape: K, chandelier: false }); noble(p, 20, 76, 1.05, W, { look: 0.8, pose: 'fold', sash: R }); noble(p, 78, 76, 1.05, W, { look: -0.8, left: [-6, -18] }); suvo(p, 48, 75, 1.2, { look: 0, left: [-6, -9], right: [4, -8] });
    p.paint(shape([[6, 74], [90, 74], [96, 98], [0, 98]], { round: 0 }), L, { tone: 0.4 }).paint(shape([[20, 76], [76, 76], [82, 95], [14, 95]], { round: 0 }), K, { tone: 1, detail: (x, y) => (Math.floor(y) % 4 === 0 && noise(Math.floor(x / 3), Math.floor(y / 4), 3) > 0.35 ? -1 : 0.1) });
    p.paint(limb(24, 78, 1.1, 74, 93, 1.4), N, { tone: 0.8 }).paint(limb(73, 78, 1.1, 21, 93, 1.4), N, { tone: 0.8 }).paint(limb(53, 73, 0.5, 58, 62, 1.4), W, { tone: 1.4 }); p.paint(ellipse(86, 82, 3.4, 2.4), N, { tone: 0.9 }); taper(p, 9, 86, 1); return p;
  },
  // 밀라노의 동쪽 문, 꽃을 던지는 사람들
  svMilanEaster() {
    const p = day(); for (const [x, h] of [[6, 30], [20, 24], [78, 26], [92, 32]]) house(p, x, 56, h / 30); p.paint(flat(26, 18, 44, 44), K, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.5 : 0.1) }).paint(shape([[23, 19], [48, 8], [73, 19]], { round: 0.05 }), K, { tone: 0.5 }).paint(shape([[38, 62], [38, 36], [48, 27], [58, 36], [58, 62]], { round: 0.5 }), A, { tone: 1 });
    for (const x of [30, 35, 61, 66]) p.paint(limb(x, 22, 1.5, x, 61, 1.5), W, { tone: 0.6 }); for (const [dx, h] of [[0, 20], [-5, 15], [5, 15], [-9, 11], [9, 11]]) p.paint(shape([[48 + dx - 2, 60], [48 + dx, 60 - h], [48 + dx + 2, 60]], { round: 0 }), W, { tone: 0.2 }); paving(p, 61, INK.stone, 0.2);
    for (const [x, ink] of [[6, R], [16, V], [25, INK.osman], [72, A], [81, R], [91, G]]) (x % 2 ? kerchief(p, x, 70, 0.75, ink, K) : peasant(p, x, 70, 0.8, ink, { pose: 'raise' })); rider(p, 46, 91, 1.35, C, INK.horse, { hat: W, skin: F, run: false, saddle: R }); tuft(p, 46.6, 55.2, 1.35);
    cossack(p, 82, 91, 1.1, { look: -0.8 }); soldat(p, 13, 92, 1.05, { look: 0.8 }); for (let i = 0; i < 26; i += 1) p.dot([R, INK.dawn, W][i % 3], 3, noise(i, 1, 6) * 95, 22 + noise(i, 2, 6) * 62, 1.2, 1.2); return p;
  },
  // 빈에서 온 명령서와 이탈리아 지도
  svViennaOrder() {
    const p = room(48, 40, { ink: D, floor: INK.terracotta, low: 60, window: false, glow: 40 }); p.paint(shape([[34, 58], [34, 20], [48, 10], [62, 20], [62, 58]], { round: 0.4 }), A, { tone: 1.4 }); alps(p, 46, 22, 4, 0.4); p.paint(flat(0, 0, 34, 60), D, { tone: 0, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) }).paint(flat(62, 0, 34, 60), D, { tone: 0, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) }).paint(flat(34, 0, 28, 12), D, { tone: 0 }).paint(flat(34, 46, 28, 14), V, { tone: 0.5 });
    p.paint(limb(34, 12, 1.3, 34, 60, 1.3), K, { tone: 0.6 }).paint(limb(62, 12, 1.3, 62, 60, 1.3), K, { tone: 0.6 }).paint(limb(34, 12, 1.3, 62, 12, 1.3), K, { tone: 0.6 }).paint(limb(33, 58, 1.6, 63, 58, 1.6), K, { tone: 0.8 }); p.paint(flat(6, 18, 22, 26), K, { tone: 0.9, detail: (x, y) => (cloud(x, y, 5, 3) > 0.56 ? -1 : 0.1) }).line(R, 2, 10, 24, 22, 38, 1).line(A, 2, 26, 22, 12, 36, 1);
    noble(p, 80, 88, 1.15, V, { hair: H, look: -0.8, pose: 'open', sash: R }); suvo(p, 26, 90, 1.35, { look: 0.8, left: [1, -14], right: [5, -13] }); paper(p, 30, 73, 9, 9); p.paint(ellipse(33, 76, 1.6, 1.6), R, { tone: 1 }); desk(p, 54, 80, 13); bowl(p, 48, 80, 0.8, G); taper(p, 60, 80, 0.8); return p;
  },
  // 비 내리는 티치노 골짜기로 들어가는 두 노인
  svGammaRide() {
    const p = gloom(); alps(p, 58, 44, 7, -0.4); p.paint(curve([[-4, 100], [-4, 54], [20, 48], [36, 62], [60, 62], [78, 46], [100, 50], [100, 100]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 2 }); p.paint(curve([[44, 58], [52, 58], [62, 74], [96, 96], [30, 98], [52, 76]]), D, { tone: -0.3, detail: (x, y) => (cloud(x, y, 4, 5) - 0.5) * 1.8 }); for (const [x, y, s] of [[8, 58, 0.7], [90, 54, 0.6]]) pine(p, x, y, s); [48, 52, 56].forEach((x, i) => soldat(p, x, 62 + i * 3, 0.42 + i * 0.04, { back: true }));
    p.paint(curve([[61, 60], [54, 66], [50, 78], [58, 78], [65, 72]]), INK.stone, { tone: -0.3 }); rider(p, 66, 93, 1.3, INK.stone, INK.horse, { hat: W, skin: F, run: false }); tuft(p, 66.6, 58.4, 1.3);
    rider(p, 26, 90, 1.2, U, INK.ginger, { hat: L, skin: INK.skin, run: false }); p.paint(ellipse(27, 59.6, 7, 1.8), L, { tone: 0.7 }).paint(curve([[27, 65], [27.4, 70], [30, 71], [31, 65]]), W, { tone: 0.6 }); rain(p, 7); return p;
  },
  // 킨치히 고개. 벼랑길에 한 줄로 늘어선 행렬
  svKinzig() {
    const p = day(); alps(p, 52, 46, 3, 0.2); p.paint(curve([[-4, 100], [-4, 30], [18, 34], [40, 50], [66, 40], [84, 22], [100, 20], [100, 100]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.2, y * 0.7, 8, 3) - 0.5) * 2.2 });
    const path = [[4, 93], [26, 87], [48, 82], [70, 75], [84, 67], [70, 61], [52, 58], [60, 50], [76, 42], [88, 30]]; for (let i = 1; i < path.length; i += 1) p.paint(limb(...path[i - 1], 3 - i * 0.24, ...path[i], 3 - i * 0.26), D, { tone: 0.6 });
    [[88, 30], [80, 38], [68, 46], [58, 51], [55, 58], [64, 60], [74, 63]].forEach(([x, y], i) => soldat(p, x, y, 0.32 + i * 0.03, { back: i % 2 === 0 })); [[83, 68, 0.7], [71, 75, 0.8]].forEach(([x, y, s]) => soldat(p, x, y, s));
    standing(p, 52, 83, 0.85, INK.horse); p.paint(limb(43, 72, 1.6, 61, 70, 1.4), G, { tone: 0.8 }).paint(limb(52, 72, 0.6, 52, 79, 0.6), L, { tone: 0.6 }); peasant(p, 34, 87, 1, U, { back: true, right: [6, -12] }); suvo(p, 15, 92, 1.2, { cloak: true, look: 0.8, right: [7, -14] }); p.paint(limb(24, 75, 0.7, 25, 94, 0.7), L, { tone: 0.8 });
    p.paint(curve([[56, 98], [70, 86], [96, 74], [96, 98]]), B, { tone: 0.4, detail: (x, y) => (cloud(x, y, 6, 8) - 0.5) * 2 }); return p;
  },
  // 무오타 골짜기 수도원에서 무릎 꿇은 노인
  svMuottaCouncil() {
    const p = room(48, 34, { ink: INK.stone, floor: L, low: 62, window: false, glow: 36 }); p.paint(shape([[38, 40], [38, 16], [48, 8], [58, 16], [58, 40]], { round: 0.4 }), A, { tone: 1 }); p.paint(shape([[38, 40], [44, 24], [50, 32], [55, 22], [58, 28], [58, 40]], { round: 0.1 }), W, { tone: 0.6 }).paint(limb(48, 9, 0.6, 48, 40, 0.6), L).paint(limb(38, 26, 0.6, 58, 26, 0.6), L); p.paint(limb(16, 14, 1.2, 16, 34, 1.2), L, { tone: 0.8 }).paint(limb(9, 20, 1.2, 23, 20, 1.2), L, { tone: 0.8 });
    lamp(p, 78, 18, 1); noble(p, 10, 78, 0.95, V, { look: 0.8, sash: R }); noble(p, 27, 74, 0.95, V, { hair: INK.silver, look: 0.8, pose: 'raise' }); noble(p, 72, 74, 0.95, V, { hair: H, look: -0.8, left: [-6.4, -21], right: [5, -8] }); noble(p, 88, 79, 1, N, { hair: L, look: -0.8, pose: 'fold' });
    noble(p, 59, 89, 1.25, V, { hair: INK.ginger, look: -0.8, sash: A, left: [-9, -9], right: [-4, -9] }); kneeler(p, 34, 92, 1.35, C, { side: 1, hat: W, skin: F }); tuft(p, 36, 63.6, 1.35); p.paint(ellipse(39.6, 71.4, 0.7, 1.2), INK.far, { tone: 2 }); return p;
  },
  // 눈보라의 파닉스 고개. 벼랑으로 떨어지는 대포
  svPanix() {
    const p = new Pixels().paint(FULL, INK.roof, { tone: 0.9, detail: (x, y) => (cloud(x * 0.5, y * 1.5, 14, 6) - 0.5) * 1.8 + y / 60 }); alps(p, 50, 40, 9, 0.5); p.paint(curve([[-4, 100], [-4, 50], [22, 46], [50, 56], [66, 62], [70, 80], [62, 100]]), W, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 10, 4) - 0.5) * 1.8 });
    p.paint(curve([[66, 62], [100, 74], [100, 100], [62, 100], [70, 80]]), B, { tone: 0.7, detail: (x, y) => (cloud(x, y, 7, 8) - 0.5) * 2 }); [[8, 53], [16, 51], [24, 51], [32, 53], [40, 56], [48, 60]].forEach(([x, y], i) => soldat(p, x, y, 0.42 + i * 0.02, { ink: INK.stone, back: true }));
    const barrel = new Pixels(); gun(barrel, 80, 78, 0.85, -0.1); p.over(barrel.finish(1)); for (const [x, y] of [[70, 66], [74, 62], [92, 88], [96, 82]]) p.paint(ellipse(x, y, 1.6, 1.4), W, { tone: 0.8 });
    soldat(p, 60, 70, 0.75, { musket: false, bare: true, right: [7, -12], left: [5, -10], look: 0.8 });
    p.paint(curve([[29, 60], [22, 66], [19, 78], [27, 79], [34, 72]]), INK.stone, { tone: -0.3 }); rider(p, 35, 93, 1.3, INK.stone, INK.horse, { hat: W, skin: F, run: false }); tuft(p, 35.6, 58.4, 1.3); cossack(p, 17, 94, 1.15, { look: 0.8, right: [8, -15] }); cossack(p, 53, 94, 1.1, { look: -0.8, left: [-8, -14] }); flakes(p, 110, 13); return p;
  },
  // 프라하의 겨울. 넬슨의 편지와 초상화
  svPragueNelson() {
    const p = room(66, 40, { ink: V, floor: INK.horse, low: 62, window: false, glow: 40 }); p.paint(flat(8, 12, 30, 34), K, { tone: 0.5 }).paint(flat(10, 14, 26, 30), N, { tone: 0.6 }); for (const [x, h] of [[13, 10], [20, 17], [29, 12]]) p.paint(flat(x - 2.4, 44 - h, 5, h), INK.stone, { tone: 0 }).paint(shape([[x - 3.4, 44.6 - h], [x, 36 - h], [x + 3.4, 44.6 - h]], { round: 0 }), W, { tone: 0.2 }); for (let i = 0; i < 18; i += 1) p.dot(W, 4, 11 + noise(i, 1, 4) * 24, 15 + noise(i, 2, 4) * 27, 0.9, 0.9); p.paint(limb(23, 14, 0.7, 23, 44, 0.7), K).paint(limb(10, 29, 0.7, 36, 29, 0.7), K);
    p.paint(ellipse(66, 27, 13, 16), G, { tone: 0.9 }).paint(ellipse(66, 27, 10.6, 13.6), A, { tone: 0.2 }); const frame = new Pixels(); modern(frame, 66, 57.4, 1.25, N, { hat: W, skin: F, look: -0.6, left: [-2.4, -13], tone: 1 }); frame.paint(curve([[57, 29.6], [61, 24.6], [66, 22.4], [71, 24.6], [75, 29.6], [66, 28]]), B, { tone: 1 }); p.over(frame.finish(1));
    p.paint(flat(0, 46, SIZE, 16), L, { tone: 0.2, detail: (x) => (Math.floor(x) % 12 === 0 ? -0.9 : 0.1) }).paint(limb(0, 46, 1.2, 96, 46, 1.2), L, { tone: 0.9 }); suvo(p, 34, 91, 1.4, { look: 0.8, left: [1, -13.6], right: [5.4, -13] }); paper(p, 39, 73, 10, 9); desk(p, 74, 78, 17); p.paint(ellipse(66, 77, 2, 1.6), N, { tone: 1 }).paint(limb(67, 76, 0.4, 70, 68, 1), W, { tone: 1.4 }); taper(p, 60, 78, 0.8); noble(p, 87, 93, 1.1, N, { look: -0.8, gold: false }); return p;
  },
  // 마지막 침상. 딱딱한 침대와 훈장들, 시를 쓰는 조카사위
  svLastBed() {
    const p = room(30, 44, { ink: D, floor: INK.horse, low: 62, window: false, glow: 36 }); p.paint(flat(68, 12, 20, 28), K, { tone: 0.5 }).paint(flat(70, 14, 16, 24), INK.dawn, { tone: 1 }).paint(limb(78, 14, 0.6, 78, 38, 0.6), K).paint(limb(70, 26, 0.6, 86, 26, 0.6), K);
    p.paint(flat(20, 12, 12, 15), G, { tone: 1 }).paint(flat(21.6, 13.6, 8.8, 11.8), R, { tone: 0.2 }).paint(ellipse(26, 18, 2.6, 2.8), G, { tone: 1.6 }).paint(ellipse(26, 18.2, 1.4, 1.7), INK.skin, { tone: 0.6 }); taper(p, 12, 32, 0.6); p.paint(flat(8, 32, 8, 2), L, { tone: 0.6 });
    p.paint(flat(4, 50, 5, 32), L, { tone: 0.7 }).paint(flat(62, 60, 4, 24), L, { tone: 0.6 }); p.paint(flat(6, 70, 58, 9), L, { tone: 0.3 }); p.paint(curve([[7, 70], [8, 61], [22, 60], [24, 70]]), W, { tone: 0.8 }); sleeper(p, 19, 63.6, 5.4, { hat: W, skin: F, tone: 0.4 }); p.paint(curve([[24, 71], [27, 62], [42, 59], [58, 64], [63, 76], [40, 78], [22, 76]]), C, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.4) % 7 === 0 ? -0.7 : 0.1) }); p.paint(limb(28, 65, 1.6, 40, 66, 1.4), W, { tone: 0.4 }).paint(ellipse(41, 66, 1.8, 1.6), F, { tone: 0.6 });
    noble(p, 80, 90, 1.25, V, { hair: L, look: -0.8, gold: false, left: [-2, -13], right: [3, -14] }); paper(p, 78, 74, 9, 8); peasant(p, 53, 93, 1.05, D, { look: -0.8, beard: H, pose: 'fold' }); tears(p, 53, 93, 1.05); p.paint(flat(4, 86, 22, 4), L, { tone: 0.6 }); for (const [x, ink] of [[8, INK.silver], [14, G], [20, INK.silver]]) p.paint(ellipse(x, 84.6, 2.2, 2.2), ink, { tone: 1.4 }).paint(ellipse(x, 84.6, 0.9, 0.9), R, { tone: 1 }); return p;
  },
  // 네프스키 수도원으로 가는 길을 가득 메운 병사와 백성
  svFarewell() {
    const p = dusk(); church(p, 78, 50, 1.15, { ink: D, dome: B, tone: 0 }); p.paint(flat(0, 34, 58, 18), D, { tone: -0.2 }); for (let x = 3; x < 58; x += 7) p.paint(flat(x, 38, 3, 7), N, { tone: 0.6 }); p.paint(limb(0, 34, 1.2, 58, 34, 1.2), K, { tone: 0.6 }); paving(p, 51, INK.stone, 0);
    for (let i = 0; i < 9; i += 1) peasant(p, 5 + i * 11, 60 + (i % 2) * 2, 0.62, [U, N, R, D, V][i % 5], { back: true }); p.paint(flat(26, 66, 46, 5), B, { tone: 0.7 }).paint(shape([[29, 66], [33, 57], [65, 57], [69, 66]], { round: 0.1 }), INK.rome, { tone: 0.3 }).paint(limb(33, 57.4, 0.8, 65, 57.4, 0.8), G, { tone: 1.2 }).paint(limb(29, 65, 0.8, 69, 65, 0.8), G, { tone: 1 }); p.paint(limb(42, 57, 0.8, 56, 55, 0.6), S, { tone: 1.4 }).paint(curve([[44, 56], [45, 51], [50, 49.4], [55, 51.6], [55, 56]]), B, { tone: 1 }).paint(limb(45, 55, 0.5, 55, 55, 0.5), G, { tone: 1 });
    p.paint(flat(24, 71, 50, 4), L, { tone: 0.4 }); for (const x of [32, 66]) p.paint(ellipse(x, 79, 6, 6), L, { tone: 0.5 }).paint(ellipse(x, 79, 4, 4), INK.stone, { tone: -0.6 }).paint(limb(x - 4, 79, 0.6, x + 4, 79, 0.6), L).paint(limb(x, 75, 0.6, x, 83, 0.6), L);
    soldat(p, 12, 92, 1.3, { bare: true, musket: true, look: 0.8 }); bristle(p, 12, 92, 1.3, INK.silver, 0.6); tears(p, 12, 92, 1.3); p.paint(limb(9, 68, 0.5, 8, 73, 0.5), W); soldat(p, 85, 92, 1.25, { bare: true, look: -0.8 }); tears(p, 85, 92, 1.25); kerchief(p, 50, 94, 0.95, N, B, { look: 0 }); rooster(p, 30, 95, 0.8); return p;
  },
};
