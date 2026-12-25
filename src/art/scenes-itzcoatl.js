import { INK } from './palette.js';
import { crouch, kneeler, person } from './people.js';
import { Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, starry, waves } from './scene-parts.js';
import { field, paving, sun } from './scenes-hellas.js';
import { checker, day, grass, mat, moon, peaks, pot, twist, water } from './scenes-pachacuti.js';
import { bristle, dusk, gloom } from './scenes-suleiman.js';
import { dust, smoke, stones, tears } from './scenes-timur.js';

// 이츠코아틀 편의 배경. 채소 장터와 물길, 흰 흙과 깃, 찰코의 우리, 굽는 연기, 꺾인 옥수수, 넓은 둑길, 금뱀은 뒤란과 익스틀릴소치틀의 책에 나오는 장면이다.
// 층층이 오르는 신전과 붉은 띠를 두른 흰 집, 물 위의 밭, 통나무배는 지금 남은 터와 옛 그림책을 참고했고, 나머지는 게임용 각색이다.

const T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, H = INK.hair, Y = INK.yellow, F = INK.leaf, N = INK.stone, S = INK.silver, D = INK.night, A = INK.adobe;
const M = INK.mexica, P = INK.tepanec, O = INK.acolhua, X = INK.xochimilca, Z = INK.cuitlahuaca, V = INK.tlalhuica, K = INK.chalca;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const barbs = (x, y) => (mod(x * 0.8 + y, 3) === 0 ? -0.8 : 0.3);

// ---- 도시와 호수

const lime = (x, y) => (cloud(x, y, 9, 6) - 0.5) * 1.1;
// 층층이 오르는 신전. tops는 꼭대기 집의 지붕 빛깔
function temple(p, x, y, s, { tone = 0, tops = [R, INK.water], steps = 4, glow = false } = {}) {
  for (let k = 0; k < steps; k += 1) {
    const [half, top] = [(24 - k * 4.4) * s, y - (k + 1) * 7.6 * s];
    p.paint(shape([[x - half + 1.6 * s, top], [x + half - 1.6 * s, top], [x + half, top + 8 * s], [x - half, top + 8 * s]], { round: 0 }), C, { tone: tone - 0.5 + k * 0.12, detail: (a, b) => lime(a, b) - (a - x) / half * 0.5 }).paint(flat(x - half + 1.2 * s, top - 0.4 * s, (half - 1.2 * s) * 2, 1.5 * s), C, { tone: tone + 0.9 });
  }
  const top = y - steps * 7.6 * s;
  p.paint(shape([[x - 5.6 * s, top], [x + 5.6 * s, top], [x + 8.6 * s, y], [x - 8.6 * s, y]], { round: 0 }), A, { tone: tone + 0.5, detail: (a, b) => (mod(b / s, 2) === 0 ? -1.3 : 0.4) });
  for (const side of [-1, 1]) p.paint(limb(x + side * 6 * s, top, 0.8 * s, x + side * 9 * s, y, 1 * s), C, { tone: tone + 0.7 });
  const n = tops.length; const w = n > 1 ? 7.4 * s : 10 * s;
  tops.forEach((ink, k) => {
    const cx = x + (k - (n - 1) / 2) * 8.4 * s;
    p.paint(flat(cx - w / 2, top - 7 * s, w, 7.2 * s), C, { tone: tone + 0.4, detail: lime }).paint(flat(cx - w * 0.22, top - 5 * s, w * 0.44, 5 * s), glow ? INK.dawn : B, { tone: glow ? 1.6 : 0.3 });
    p.paint(shape([[cx - w * 0.6, top - 6.8 * s], [cx - w * 0.44, top - 15 * s], [cx + w * 0.44, top - 15 * s], [cx + w * 0.6, top - 6.8 * s]], { round: 0 }), ink, { tone: tone + 0.4 });
    for (const dy of [9.4, 12.4]) for (const dx of [-0.24, 0, 0.24]) p.paint(ellipse(cx + dx * w, top - dy * s, 0.6 * s, 0.6 * s), W, { tone: tone + 1, edge: false });
  });
}
// 회를 바르고 붉은 띠를 두른 평평한 지붕의 집
function house(p, x, y, s, { tone = 0, wide = 11, high = 11, lit = false, ink = R } = {}) {
  p.paint(flat(x - wide * s, y - high * s, wide * 2 * s, high * s), C, { tone: tone + 0.2, detail: (a, b) => lime(a, b) - (a - x) / wide / s * 0.4 }).paint(flat(x - (wide + 0.8) * s, y - (high + 2) * s, (wide + 0.8) * 2 * s, 2.6 * s), ink, { tone: tone + 0.3 });
  p.paint(flat(x - 2.6 * s, y - 7 * s, 5.2 * s, 7 * s), lit ? INK.dawn : B, { tone: lit ? 1.5 : 0.3 }).paint(flat(x - 3.6 * s, y - 8 * s, 7.2 * s, 1.4 * s), A, { tone: tone + 0.8 });
}
// 멀리 보이는 두 화산과 호수의 하늘
const volcanoes = (p, y, tone = 0.2) => peaks(p, y, [[22, 22, 20], [38, 15, 22], [74, 26, 22]], tone);
const reeds = (p, xs, y, h, tone = 0.4) => xs.forEach((x, i) => { for (const k of [-1.4, 0, 1.5]) p.paint(limb(x + k, y, 0.5, x + k * 1.9 + (i % 2), y - h + Math.abs(k) * 3, 0.35), F, { tone: tone + k * 0.2 }); p.paint(ellipse(x + (i % 2), y - h - 1, 0.9, 2.6), INK.horse, { tone: tone + 0.4 }); });
// 물 위에 띄운 밭(치남파)
const chinampa = (p, x, y, w, h, crop = F, tone = 0) => { p.paint(shape([[x + 2, y], [x + w - 2, y], [x + w, y + h], [x, y + h]], { round: 0.1 }), L, { tone: tone - 0.2, detail: (a, b) => (mod(b, 3) === 0 ? -1 : 0.3) }); for (let a = x + 3; a < x + w - 1; a += 3.4) for (let b = y + 1.6; b < y + h; b += 3) p.paint(ellipse(a + noise(a, b, 3), b - 0.8, 1.2, 1.7), crop, { tone: tone + 0.5 + noise(b, a, 4) * 0.6 }); };
// 통나무배
const canoe = (p, x, y, s, ink = M) => p.paint(shape([[x - 22 * s, y - 6 * s], [x - 17 * s, y - 5 * s], [x + 17 * s, y - 5 * s], [x + 22 * s, y - 6.6 * s], [x + 19 * s, y + 0.4 * s], [x + 14 * s, y + 3 * s], [x - 14 * s, y + 3 * s], [x - 19 * s, y + 0.4 * s]], { round: 0.5 }), L, { tone: 0.4, detail: (a, b) => (mod(b / s + Math.sin(a * 0.2), 3) === 0 ? -1.1 : 0.2) }).paint(limb(x - 21 * s, y - 4.8 * s, 0.7 * s, x + 21 * s, y - 5 * s, 0.7 * s), ink, { tone: 0.9 });
const maizeRow = (p, x, y, s, { bent = false, tone = 0 } = {}) => {
  if (bent) { p.paint(limb(x, y, 0.8 * s, x + 1 * s, y - 8 * s, 0.7 * s), F, { tone }).paint(limb(x + 1 * s, y - 8 * s, 0.7 * s, x + 9 * s, y - 3 * s, 0.5 * s), INK.bamboo, { tone: tone + 0.3 }); for (const [a, b, t] of [[4, -8, -30], [7, -6, 40]]) p.paint(ellipse(x + a * s, y + b * s, 0.9 * s, 3.6 * s, t), INK.bamboo, { tone: tone + 0.2 }); return; }
  p.paint(limb(x, y, 0.8 * s, x + 0.6 * s, y - 22 * s, 0.5 * s), F, { tone });
  for (const [b, side] of [[-6, 1], [-9, -1], [-13, 1], [-16, -1]]) p.paint(ellipse(x + side * 3.2 * s, y + b * s, 0.9 * s, 4 * s, side * 56), F, { tone: tone + 0.4 });
  p.paint(ellipse(x + 1.6 * s, y - 11 * s, 1.2 * s, 2.6 * s, 14), Y, { tone: tone + 0.7 }).paint(ellipse(x + 0.7 * s, y - 23 * s, 1 * s, 2.6 * s), INK.bamboo, { tone: tone + 0.6 });
};
// 방 안. (gx, gy)가 가장 밝다. 기둥 사이로 밤이나 낮이 보인다
function hall(gx, gy, { low = 60, glow = 38, tone = 0, night = false, ink = R, doors = [16, 80] } = {}) {
  const p = new Pixels(); const near = (x, y, k = 1) => 1.1 - Math.hypot(x - gx, (y - gy) * k) / glow + tone;
  p.paint(flat(0, 0, SIZE, low), C, { tone: -0.5, detail: (x, y) => near(x, y) * 0.8 + lime(x, y) * 0.7 });
  for (const x of doors) p.paint(flat(x - 8, 24, 16, low - 24), night ? D : INK.far, { tone: night ? 0.4 : 0.9, detail: (a, b) => b / 60 }).paint(flat(x - 10, 21, 20, 3.6), A, { tone: near(x, 22) * 0.6 });
  p.paint(flat(0, 8, SIZE, 9), ink, { tone: 0, detail: (x, y) => near(x, y) * 0.6 });
  for (let x = 6; x < SIZE; x += 12) p.paint(ellipse(x, 12.5, 2.4, 2.4), C, { tone: near(x, 12) * 0.5 + 0.5 });
  for (let x = 3; x < SIZE; x += 9) p.paint(limb(x, 1.4, 1.8, x, 4, 1.8), L, { tone: near(x, 4) * 0.5 });
  p.paint(flat(0, low, SIZE, SIZE - low), A, { tone: -0.8, detail: (x, y) => near(x, y, 0.8) + (cloud(x * 0.6, y * 2, 8, 6) - 0.5) * 0.9 });
  return p;
}
// 갈대를 엮은 등받이 자리(이크팔리)
const icpalli = (p, x, y, s, ink = INK.bamboo) => p.paint(shape([[x - 8 * s, y - 22 * s], [x + 8 * s, y - 22 * s], [x + 9 * s, y], [x - 9 * s, y]], { round: 0.3 }), ink, { tone: 0.4, detail: (a, b) => (checker(a, b, 2.4 * s, 2.4 * s) > 0 ? 0.5 : -0.7) }).paint(limb(x - 8 * s, y - 22 * s, 1 * s, x + 8 * s, y - 22 * s, 1 * s), ink, { tone: 1 });

// ---- 사람

// 머리에 쓴 것. knot 묶어 세운 머리, crown 터키석 관, eagle 독수리, jaguar 재규어, cone 금빛 고깔, wreath 꽃, reed 갈대 모자, cotton 흰 모자, priest 긴 머리, band 끈
function cap(p, x, y, s, kind, ink, back, hair) {
  const at = (a, b) => [x + a * s, y + b * s];
  const strip = (b, tint, r = 0.6) => p.paint(limb(...at(-3.9, b), r * s, ...at(3.9, b), r * s), tint, { tone: 0.9 });
  const quill = (a, b, tint, turn, long = 3) => p.paint(ellipse(...at(a, b), 0.95 * s, long * s, turn), tint, { tone: 0.8, detail: barbs });
  if (['knot', 'crown', 'wreath', 'reed'].includes(kind)) p.paint(ellipse(...at(0, -27.6), 2 * s, 1.8 * s), hair, { tone: 0.6 }).paint(limb(...at(-1.8, -26.4), 0.5 * s, ...at(1.8, -26.4), 0.5 * s), kind === 'knot' ? ink : R, { tone: 1 });
  if (kind === 'knot') strip(-22.6, ink);
  if (kind === 'crown') p.paint(shape([at(-4.2, -21.8), at(-4, -24), at(-1.4, -25), at(0, -29.4), at(1.4, -25), at(4, -24), at(4.2, -21.8), at(0, -22.8)], { round: 0.2 }), ink, { tone: 0.9 }).paint(limb(...at(-4, -21.8), 0.36 * s, ...at(4, -21.8), 0.36 * s), G, { tone: 1.3 });
  if (kind === 'eagle' || kind === 'jaguar') {
    const [coat, eye] = kind === 'eagle' ? [ink === M ? W : ink, Y] : [INK.bamboo, F];
    for (const [a, turn] of [[-4, -44], [-2, -20], [2, 20], [4, 44]]) quill(a, -28.6, a % 4 ? F : ink, turn);
    p.paint(curve([at(-5, -17.4), at(-5, -24.6), at(-2.6, -28.4), at(2.6, -28.4), at(5, -24.6), at(5, -17.4), at(3.7, -21.4), at(0, -22.4), at(-3.7, -21.4)]), coat, { tone: 0.6, detail: kind === 'jaguar' ? (a, b) => (Math.hypot(mod(a, 3) - 1, mod(b, 3) - 1) < 0.8 ? -2.2 : 0.3) : barbs });
    if (!back) { for (const side of [-1, 1]) p.paint(ellipse(...at(side * 2.3, -25.6), 0.8 * s, 0.6 * s), eye, { tone: 1.6, edge: false }).paint(ellipse(...at(side * 2.2, -25.6), 0.3 * s, 0.4 * s), B, { tone: -1, edge: false }); p.paint(shape([at(-1.3, -26), at(1.3, -26), at(0, -21.6)], { round: 0.6 }), kind === 'eagle' ? Y : C, { tone: 1 }); }
  }
  if (kind === 'cone') { for (const [a, turn] of [[-3.4, -40], [3.4, 40]]) quill(a, -27, ink, turn); p.paint(shape([at(-4.2, -21.8), at(-0.9, -32), at(0.9, -32), at(4.2, -21.8), at(0, -22.8)], { round: 0.4 }), G, { tone: 0.8, detail: (a, b) => (mod(b / s, 3) === 0 ? -1 : 0.3) }); strip(-22, ink, 0.7); }
  if (kind === 'wreath') { strip(-22.8, F, 0.8); for (const [k, a] of [-3.6, -1.8, 0, 1.8, 3.6].entries()) p.paint(ellipse(...at(a, -23.2 - (2 - Math.abs(k - 2)) * 0.4), 1.15 * s, 1.15 * s), k % 2 ? W : ink, { tone: 0.9 }).paint(ellipse(...at(a, -23.2 - (2 - Math.abs(k - 2)) * 0.4), 0.45 * s, 0.45 * s), Y, { tone: 1.3, edge: false }); }
  if (kind === 'reed') p.paint(curve([at(-3.6, -23), at(-2.6, -28), at(2.6, -28), at(3.6, -23)]), INK.bamboo, { tone: 0.5, detail: (a, b) => ((mod(a, 2) + mod(b, 2)) % 2 ? -0.7 : 0.4) }).paint(ellipse(...at(0, -23), 7 * s, 1.5 * s), INK.bamboo, { tone: 0.7 }).paint(limb(...at(-3.4, -24), 0.5 * s, ...at(3.4, -24), 0.5 * s), ink, { tone: 0.9 });
  if (kind === 'cotton') { for (const [a, tint, turn] of [[-3, F, -34], [3, Y, 34]]) quill(a, -28.6, tint, turn); p.paint(shape([at(-4.2, -21.6), at(-3, -31), at(3, -31), at(4.2, -21.6), at(0, -22.8)], { round: 0.6 }), W, { tone: 0.6, detail: (a, b) => (mod(b / s, 3) === 0 ? -0.9 : 0.3) }); strip(-22, ink, 0.8); }
  if (kind === 'priest') { for (const side of [-1, 1]) for (const k of [0, 1.3]) p.paint(limb(...at(side * (3.3 + k * 0.4), -23), 0.9 * s, ...at(side * (4.2 + k), -10 + k), 0.6 * s), hair, { tone: 0.6, detail: twist }); strip(-22.6, ink); if (!back) p.paint(limb(...at(-3, -20.2), 0.45 * s, ...at(3, -20.2), 0.45 * s), B, { tone: 0.8, edge: false }); }
  if (['knot', 'crown', 'cone', 'cotton', 'wreath'].includes(kind) && !back) for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.7, -18.7), 0.9 * s, 1 * s), kind === 'knot' ? G : M, { tone: 1.1 });
}
// 아랫단과 허리천에 무늬를 넣은 옷
const loin = (x, y, s, ink) => (p) => { p.paint(shape([[x - 1.6 * s, y - 10.4 * s], [x + 1.6 * s, y - 10.4 * s], [x + 1.5 * s, y - 3.4 * s], [x - 1.5 * s, y - 3.4 * s]], { round: 0.2 }), ink, { tone: 0.7, detail: (a, b) => (mod(b / s * 1.2, 3) === 0 ? -1.2 : 0.2) }); };
const quilted = (x, y, s, ink) => (p) => { for (let r = 0; r < 4; r += 1) for (let k = -2; k <= 2; k += 1) p.paint(ellipse(x + (k + (r % 2) * 0.5) * 1.5 * s, y - (14.6 - r * 2.2) * s, 0.24 * s, 0.24 * s), ink, { tone: -1.2, edge: false }); loin(x, y, s, ink)(p); };
// 멕시코 골짜기 사람. on 머리에 쓴 것, band 그 색, quilt 누빈 갑옷, trim 허리천
function folk(p, x, y, s, ink = M, { on = 'knot', band = null, trim = null, quilt = null, hair = H, skin = T, beard = null, cape = null, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  if (cape && !more.back && !more.sit) p.paint(curve([[x - 3.4 * s, y - 16.6 * s], [x - 7 * s, y - 8 * s], [x - 6.4 * s, y - 2.4 * s], [x + 6.4 * s, y - 2.4 * s], [x + 7 * s, y - 8 * s], [x + 3.4 * s, y - 16.6 * s]]), cape, { tone: -0.3, detail: (a) => (mod(a / s, 3) === 0 ? -0.8 : 0.2) });
  person(p, x, y, s, ink, { skin, hat: hair, robe: false, legs: skin, boots: L, ...(more.back ? {} : quilt ? { wear: quilted(x, y + dy, s, quilt) } : trim ? { wear: loin(x, y + dy, s, trim) } : {}), ...more });
  if (on) cap(p, x, y + dy, s, on, band ?? (ink === C || ink === W ? M : ink), more.back, hair);
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, 0.3);
}
const warrior = (p, x, y, s, ink = M, more = {}) => folk(p, x, y, s, C, { band: ink, quilt: ink, ...more });
// 뿔처럼 감아올린 머리에 웃옷(위필)을 입은 여인
function lady(p, x, y, s, ink = W, { trim = M, hair = H, cloth = null, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { skin: T, hat: hair, robe: true, boots: L, look: 0.6, wear: (q) => { q.paint(shape([[x - 1.9 * s, y + dy - 17 * s], [x + 1.9 * s, y + dy - 17 * s], [x + 1.4 * s, y + dy - 13 * s], [x - 1.4 * s, y + dy - 13 * s]], { round: 0.1 }), trim, { tone: 0.7 }); if (!more.sit) q.paint(limb(x - 4.6 * s, y - 2.4 * s, 0.9 * s, x + 4.6 * s, y - 2.4 * s, 0.9 * s), trim, { tone: 0.6, detail: (a) => (mod(a / s, 2) === 0 ? 1.4 : 0) }); }, ...more });
  for (const side of [-1, 1]) p.paint(ellipse(x + side * 2.6 * s, y + dy - 27 * s, 1.5 * s, 2.3 * s, side * 24), hair, { tone: 0.7 }).paint(ellipse(x + side * 2.4 * s, y + dy - 25.6 * s, 1.5 * s, 0.6 * s), cloth ?? trim, { tone: 0.9 }).paint(ellipse(x + side * 3.8 * s, y + dy - 18.4 * s, 0.8 * s, 0.9 * s), G, { tone: 1.1 });
}
// 이츠코아틀: 터키석 관에 초록 깃, 붉은 깃옷
function hero(p, x, y, s, { drum = false, hair = H, plumes = true, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  if (plumes) for (const [a, turn] of [[-3.6, -44], [-1.9, -22], [0, 0], [1.9, 22], [3.6, 44]]) p.paint(ellipse(x + a * 1.2 * s, y + dy - (29 - Math.abs(a) * 0.4) * s, 0.95 * s, 3.8 * s, turn), F, { tone: 0.8, detail: barbs });
  if (drum) p.paint(shape([[x - 8 * s, y - 20 * s], [x - 3.4 * s, y - 21 * s], [x - 2.4 * s, y - 11 * s], [x - 7 * s, y - 10 * s]], { round: 0.3 }), G, { tone: 0.9, detail: (a, b) => (mod(b / s, 3) === 0 ? -1.1 : 0.3) }).paint(ellipse(x - 5.7 * s, y - 20.6 * s, 2.5 * s, 1 * s), C, { tone: 0.9 });
  folk(p, x, y, s, R, { on: 'crown', band: M, cape: drum ? null : M, trim: W, hair, ...more });
  if (!more.back && !more.pose && !more.left) for (const k of [-2, -1, 0, 1, 2]) p.paint(ellipse(x + k * 1.2 * s, y + dy - (13.6 - Math.abs(k) * 0.7) * s, 0.6 * s, 0.7 * s), G, { tone: 1.3 });
}
const elder = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { band: R, trim: R, hair: S, robe: true, beard: S, ...more });
const crowd = (p, xs, y, s, inks, more = {}) => xs.forEach((x, i) => (i % 3 === 2 ? lady(p, x, y + (i % 2) * 1.6 * s, s, W, { trim: inks[i % inks.length], ...more }) : folk(p, x, y + (i % 2) * 1.6 * s, s, inks[i % inks.length], { on: i % 2 ? 'knot' : null, trim: C, ...more })));

// ---- 물건

// 깃을 드리운 둥근 방패와 창
const shield = (p, x, y, r, ink = M, face = C) => { for (let k = -3; k <= 3; k += 1) p.paint(ellipse(x + k * r * 0.27, y + r * (1.15 - Math.abs(k) * 0.05), r * 0.15, r * 0.42, -k * 3), k % 2 ? ink : C, { tone: 0.6, detail: barbs }); p.paint(ellipse(x, y, r, r), G, { tone: 0.8 }).paint(ellipse(x, y, r * 0.84, r * 0.84), face, { tone: 0.6 }); p.paint(shape([[-0.7, 0.4], [-0.7, 0], [-0.35, 0], [-0.35, -0.35], [0, -0.35], [0, -0.65], [0.4, -0.65], [0.66, -0.3], [0.35, 0], [0.35, 0.35], [0, 0.35], [0, 0.68], [-0.4, 0.68]].map(([a, b]) => [x + a * r, y + b * r]), { round: 0 }), ink, { tone: 0.6 }); };
const lance = (p, x, y, h, ink = M) => { p.paint(limb(x, y, 0.55, x, y - h, 0.5), L, { tone: 0.7 }).paint(ellipse(x, y - h - 2.6, 1.8, 4), D, { tone: 1.5 }).paint(ellipse(x, y - h - 2.6, 0.9, 2.8), INK.bamboo, { tone: 0.7 }).paint(ellipse(x, y - h + 3, 1.7, 1.3), ink, { tone: 0.9 }); };
const basket = (p, x, y, s, fill = F) => { for (const k of [-1, 0, 1]) p.paint(ellipse(x + k * 2.2 * s, y - 5.4 * s, 1.5 * s, 2.4 * s, k * 24), fill, { tone: 0.8 }); p.paint(shape([[x - 4.6 * s, y - 4.6 * s], [x + 4.6 * s, y - 4.6 * s], [x + 3.6 * s, y], [x - 3.6 * s, y]], { round: 0.4 }), INK.bamboo, { tone: 0.4, detail: (a, b) => ((mod(a, 2) + mod(b, 2)) % 2 ? -0.7 : 0.4) }); };
const bowl = (p, x, y, s, fill = F, ink = INK.terracotta) => p.paint(ellipse(x, y - 2.4 * s, 2.8 * s, 1.2 * s), fill, { tone: 0.9 }).paint(curve([[x - 3.4 * s, y - 2.4 * s], [x + 3.4 * s, y - 2.4 * s], [x + 2 * s, y], [x - 2 * s, y]]), ink, { tone: 0.5 });
const cotton = (p, x, y, s) => { for (const [a, b] of [[-2.4, 0], [2.4, 0], [0, -1.8], [-1, 1], [1.4, 1]]) p.paint(ellipse(x + a * s, y + b * s, 2.2 * s, 1.9 * s), W, { tone: 0.9 }); };
const drum = (p, x, y, s) => p.paint(shape([[x - 5 * s, y - 14 * s], [x + 5 * s, y - 14 * s], [x + 4 * s, y - 4 * s], [x + 4.6 * s, y], [x + 1.6 * s, y], [x, y - 3 * s], [x - 1.6 * s, y], [x - 4.6 * s, y], [x - 4 * s, y - 4 * s]], { round: 0.2 }), INK.horse, { tone: 0.5, detail: (a, b) => (mod(b / s, 4) === 0 ? 1.2 : 0) }).paint(ellipse(x, y - 14 * s, 5.2 * s, 1.7 * s), C, { tone: 0.9 });
const book = (p, x, y, w, h, tone = 0.7) => { const n = 4; for (let k = 0; k < n; k += 1) { const a = x + (k * w) / n; p.paint(shape([[a, y + (k % 2) * 1.6], [a + w / n, y + ((k + 1) % 2) * 1.6], [a + w / n, y + h + ((k + 1) % 2) * 1.6], [a, y + h + (k % 2) * 1.6]], { round: 0 }), C, { tone: tone + (k % 2 ? -0.3 : 0.2) }); for (const [dy, ink] of [[0.3, [R, M, Y, F][k]], [0.7, [F, R, M, B][k]]]) p.paint(ellipse(a + w / n / 2, y + h * dy + 0.8, w / n * 0.26, h * 0.13), ink, { tone: 0.6 }); } };
const tribute = (p, x, y, s, ink = M) => p.paint(curve([[x - 5 * s, y], [x - 4 * s, y - 6 * s], [x - 1 * s, y - 7 * s], [x, y - 9 * s], [x + 1 * s, y - 7 * s], [x + 4 * s, y - 6 * s], [x + 5 * s, y]]), ink, { tone: 0.4, detail: (a) => (mod(a, 4) === 0 ? 1.2 : 0) });
const duck = (p, x, y, s, side = 1) => p.paint(ellipse(x, y - 2 * s, 3.6 * s, 2 * s), INK.ginger, { tone: 0.5, detail: barbs }).paint(limb(x + side * 2.6 * s, y - 3 * s, 0.8 * s, x + side * 3.8 * s, y - 6 * s, 1.2 * s), F, { tone: 0.6 }).paint(shape([[x + side * 4.4 * s, y - 6.6 * s], [x + side * 6.6 * s, y - 5.8 * s], [x + side * 4.4 * s, y - 5.2 * s]], { round: 0.3 }), Y, { tone: 0.9 });
const goldSnake = (p, x, y, s) => { for (let k = 0; k < 16; k += 1) { const a = (k / 16) * Math.PI * 2; p.paint(ellipse(x + Math.cos(a) * 5 * s, y + Math.sin(a) * 2.4 * s, 1.5 * s, 1.4 * s), G, { tone: 1 + (k % 2) * 0.4 }); } p.paint(limb(x + 3 * s, y - 2 * s, 1.2 * s, x + 3.6 * s, y - 6 * s, 1.1 * s), G, { tone: 1.2 }).paint(ellipse(x + 4.6 * s, y - 7 * s, 2.2 * s, 1.5 * s), G, { tone: 1.5 }).paint(ellipse(x + 5 * s, y - 7.4 * s, 0.4 * s, 0.4 * s), R, { tone: 1, edge: false }); };
const blossoms = (p, list, ink = X) => { for (const [x, y, s] of list) { p.paint(limb(x, y, 0.4 * s, x, y - 5 * s, 0.35 * s), F, { tone: 0.6 }); for (let k = 0; k < 5; k += 1) { const a = (k / 5) * Math.PI * 2; p.paint(ellipse(x + Math.cos(a) * 1.5 * s, y - 6 * s + Math.sin(a) * 1.5 * s, 1 * s, 1 * s), ink, { tone: 0.9 }); } p.paint(ellipse(x, y - 6 * s, 0.8 * s, 0.8 * s), Y, { tone: 1.3 }); } };
const banner = (p, x, y, h, ink = M) => { p.paint(limb(x, y, 0.8, x, y - h, 0.7), L, { tone: 0.7 }); p.paint(ellipse(x, y - h, 5, 5), F, { tone: 0.6, detail: barbs }).paint(ellipse(x, y - h, 3.4, 3.4), ink, { tone: 0.8 }).paint(ellipse(x, y - h, 1.6, 1.6), G, { tone: 1.4 }); };

export const ITZCOATL = {
  // 물가의 채소 장터. 바구니를 인 어머니와 어린 이츠코아틀
  izMarket() {
    const p = day(); volcanoes(p, 38); water(p, 38, 60, 0.2); temple(p, 70, 40, 0.42, { tone: 0.1, tops: [P] }); for (const [x, s] of [[48, 0.42], [58, 0.36], [84, 0.4], [92, 0.36]]) house(p, x, 41, s, { ink: P }); canoe(p, 18, 52, 0.5, P); folk(p, 14, 49, 0.55, P, { on: 'reed', left: [-5, -9], right: [4, -13] });
    p.paint(flat(0, 58, SIZE, 38), A, { tone: 0.1, detail: (x, y) => (cloud(x * 0.6, y * 2, 9, 5) - 0.5) * 1.6 });
    for (const [x, ink] of [[80, P], [92, V]]) p.paint(limb(x, 66, 0.7, x, 47, 0.7), L, { tone: 0.6 }); p.paint(shape([[74, 45], [98, 45], [98, 52], [72, 52]], { round: 0 }), P, { tone: 0.5, detail: (x) => (mod(x, 6) < 3 ? 1.6 : 0) });
    lady(p, 86, 70, 1.05, W, { trim: V, sit: true, look: -0.6 }); mat(p, 84, 72, 11, 8, INK.bamboo); for (const [x, f] of [[77, R], [84, Y], [91, F]]) basket(p, x, 79, 0.8, f);
    folk(p, 60, 74, 1.15, P, { look: -0.8, on: 'knot', trim: W, pose: 'hip' });
    lady(p, 34, 92, 1.85, W, { trim: P, left: [-4.6, -26], right: [4, -11], look: 0.5 }); basket(p, 32, 43, 1.5, F); folk(p, 53, 93, 1.15, M, { on: null, trim: W, look: -0.9, left: [-6, -14], right: [3.4, -9] });
    mat(p, 13, 82, 11, 9, INK.bamboo); for (const [x, y, f] of [[7, 86, F], [16, 88, V], [12, 94, R]]) basket(p, x, y, 0.9, f); for (const [x, y] of [[74, 91], [84, 93], [92, 90]]) p.paint(ellipse(x, y, 3.4, 2.6), V, { tone: 0.5, detail: (a) => (mod(a, 2) === 0 ? -0.8 : 0.4) });
    return p;
  },
  // 물길이 섬으로 이어지는 밤, 무너진 갈대 말뚝과 왕궁의 불빛
  izAqueduct() {
    const p = starry(); moon(p, 76, 16, 6); ridge(p, INK.far, 40, 12, 5, -1.6); water(p, 40, SIZE, -1.2);
    temple(p, 26, 46, 0.6, { tone: -1, glow: true }); for (const [x, s] of [[6, 0.5], [46, 0.56], [58, 0.46]]) house(p, x, 47, s, { tone: -1, lit: true });
    p.paint(flat(0, 46, 66, 5), L, { tone: -0.8 });
    for (let k = 0; k < 9; k += 1) { const [x, y] = [40 + k * 7, 52 + k * 2.6]; if (k === 4 || k === 5) continue; p.paint(limb(x, y + 9, 0.8, x, y - 2, 0.8), L, { tone: 0 }).paint(shape([[x - 4, y - 2], [x + 4, y + 0.6], [x + 4, y + 4], [x - 4, y + 1.4]], { round: 0 }), C, { tone: -0.6 }).paint(limb(x - 4, y - 1.4, 0.7, x + 4, y + 1.2, 0.7), INK.water, { tone: 1.4 }); }
    for (const [x, y, t] of [[66, 68, 30], [73, 70, -20], [80, 74, 50]]) p.paint(ellipse(x, y, 0.9, 5, t), L, { tone: 0 }); dust(p, [[70, 74, 6]], 0.6);
    p.paint(curve([[0, 96], [0, 74], [18, 71], [40, 76], [56, 86], [60, 96]]), L, { tone: -0.8, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.4 });
    folk(p, 40, 91, 1.35, INK.iron, { on: 'crown', cape: W, trim: W, left: [-5, -12], right: [8, -16], look: 0.8, tone: -0.1 }); hero(p, 20, 93, 1.6, { look: 0.8, plumes: false, tone: -0.1 }); lance(p, 6, 92, 46); reeds(p, [54, 88, 94], 95, 20, -0.7);
    return p;
  },
  // 늙은 연설가 앞에서 활과 화살을 받는 새 왕
  izThrone() {
    const p = hall(48, 44, { glow: 46, tone: 0.2 }); for (const x of [16, 80]) temple(p, x, 60, 0.32, { tone: 0.2 });
    p.paint(flat(24, 58, 48, 6), C, { tone: 0.5, detail: lime }).paint(flat(20, 63, 56, 6), R, { tone: 0.2 }); for (let x = 24; x < 76; x += 8) p.paint(ellipse(x, 66, 1.7, 1.7), C, { tone: 0.8 });
    icpalli(p, 48, 58, 1.3); hero(p, 48, 53, 1.55, { sit: true, left: [-7, -14], right: [7, -14], look: -0.4 });
    p.paint(curve([[34, 20], [30, 28], [30, 42], [35, 50], [33, 50], [28, 42], [28, 28], [32, 20]]), INK.horse, { tone: 0.8 }).line(C, 3, 33, 21, 34, 50, 0.6); for (const [k, x] of [59, 61.6, 64].entries()) p.paint(limb(x, 52, 0.4, x + 2 + k, 26, 0.4), INK.bamboo, { tone: 0.9 }).paint(ellipse(x + 2 + k, 26, 1, 2.6), k % 2 ? W : R, { tone: 0.9 });
    elder(p, 22, 90, 1.65, { left: [-4, -10], right: [8, -18], look: 0.9 });
    folk(p, 74, 88, 1.45, D, { on: 'eagle', band: M, trim: M, look: -0.8 }); folk(p, 90, 92, 1.4, M, { on: 'knot', band: R, trim: W, look: -0.9 }); folk(p, 5, 92, 1.3, O, { on: 'crown', band: O, trim: C, look: 0.9 });
    folk(p, 48, 93, 1.25, C, { back: true, on: 'knot', band: Y });
    return p;
  },
  // 상자를 부순 뒤 왕 곁에 앉은 조카. 바깥에는 뒤쫓던 사람들
  izBox() {
    const p = hall(40, 48, { glow: 40, tone: 0.1, night: true, doors: [78] }); for (const x of [73, 84]) folk(p, x, 60, 0.75, P, { on: 'knot', look: -0.8, tone: -0.7 }); lance(p, 89, 60, 25, P);
    flame(p, 57, 34, 0.8); p.paint(limb(57, 60, 0.8, 57, 36, 0.8), L, { tone: 0.5 });
    mat(p, 32, 70, 27, 18, INK.bamboo); icpalli(p, 20, 74, 1.2); hero(p, 20, 72, 1.6, { sit: true, look: 0.8, left: [-4, -10], right: [8, -13] });
    folk(p, 46, 74, 1.45, INK.water, { sit: true, on: 'knot', band: Y, trim: W, look: -0.8, left: [-6, -11], right: [3, -9] });
    p.paint(shape([[60, 80], [80, 77], [84, 90], [64, 94]], { round: 0 }), INK.horse, { tone: 0.3, detail: (x, y) => (mod(y, 4) === 0 ? -1 : 0.2) }).paint(shape([[60, 80], [80, 77], [77, 83], [63, 86]], { round: 0 }), B, { tone: 0.4 }).paint(shape([[82, 72], [98, 77], [96, 82], [80, 78]], { round: 0 }), INK.horse, { tone: 0.8 }); p.paint(limb(66, 81, 0.8, 74, 74, 0.8), INK.horse, { tone: 0.9 });
    bowl(p, 34, 88, 1.3, Y); bowl(p, 45, 91, 1.2, F); pot(p, 8, 94, 1.1, INK.terracotta);
    return p;
  },
  // 신의 꾸러미를 업은 사제와 젊은 틀라카엘렐
  izBundle() {
    const p = dusk(); sun(p, 14, 26, 6); volcanoes(p, 46, -0.6); water(p, 46, 58, -0.4); temple(p, 72, 58, 0.72, { tone: -0.3 }); house(p, 38, 58, 0.55, { tone: -0.4 }); house(p, 94, 58, 0.6, { tone: -0.4 });
    paving(p, 57, A, -0.5);
    crowd(p, [6, 17, 28], 73, 0.95, [N, O, V], { look: 0.8, tone: -0.1 }); crowd(p, [80, 91], 72, 0.95, [F, V], { look: -0.8, tone: -0.1 });
    // 업은 꾸러미
    p.paint(curve([[25, 52], [22, 72], [29, 80], [43, 80], [46, 66], [43, 50], [34, 46]]), W, { tone: 0.4, detail: (x, y) => (mod(x + y * 0.4, 6) === 0 ? -1 : 0.2) }).paint(limb(24, 62, 1, 45, 60, 1), M, { tone: 0.9 }).paint(limb(25, 70, 1, 45, 69, 1), R, { tone: 0.9 }); for (const [x, t] of [[27, -30], [33, -8], [39, 14]]) p.paint(ellipse(x, 42, 1.8, 7, t), F, { tone: 0.8, detail: barbs });
    folk(p, 46, 93, 1.7, D, { on: 'priest', band: M, trim: M, look: 0.8, left: [-5, -15], right: [3, -15] });
    folk(p, 72, 93, 1.7, R, { on: 'eagle', band: M, trim: W, look: -0.9, left: [-8, -17], right: [5, -8] });
    folk(p, 13, 95, 1.35, C, { on: null, trim: N, look: 0.9, pose: 'fold' }); smoke(p, 73, 24, 0.5, 0.2);
    return p;
  },
  // 적의 왕에게 흰 흙과 깃, 방패와 화살을 바치는 사신
  izChalk() {
    const p = hall(58, 40, { glow: 44, tone: 0.1, ink: P, doors: [12] });
    p.paint(flat(46, 52, 50, 7), C, { tone: 0.3, detail: lime }).paint(flat(42, 58, 54, 6), P, { tone: 0 }); icpalli(p, 72, 53, 1.45, G); folk(p, 72, 48, 1.7, P, { sit: true, on: 'cone', band: P, trim: G, look: -0.8, left: [-6, -13], right: [5, -10] });
    for (const x of [48, 92]) { lance(p, x + 4, 66, 40, P); warrior(p, x, 66, 1.1, P, { look: -0.8, on: x > 60 ? 'jaguar' : 'knot' }); }
    mat(p, 55, 76, 23, 16, P); bowl(p, 47, 88, 1.8, W); bowl(p, 60, 90, 1.7, B); for (const [x, t] of [[69, -20], [71, 6], [74, 28]]) p.paint(ellipse(x, 82, 1.2, 5, t), [W, F, W][mod(x, 3)], { tone: 0.9, detail: barbs });
    folk(p, 24, 92, 1.8, D, { on: 'eagle', band: M, trim: M, look: 0.9, left: [-3, -11], right: [8, -14] }); shield(p, 42, 70, 6.4); p.paint(limb(6, 90, 0.5, 16, 62, 0.5), G, { tone: 1.2 });
    folk(p, 5, 92, 1.3, P, { on: 'knot', look: 0.9, tone: -0.2 }); return p;
  },
  // 광장에서 그릇을 두고 다짐하는 백성과 귀족
  izBowls() {
    const p = gloom(); volcanoes(p, 44, -0.4); water(p, 44, 52, -0.4); temple(p, 48, 60, 0.86, { tone: -0.2 }); for (const x of [10, 86]) house(p, x, 60, 0.8, { tone: -0.3 }); paving(p, 58, N, -0.3);
    crowd(p, [5, 16, 27], 76, 1.05, [N, V, C], { look: 0.8 }); hero(p, 48, 75, 1.35, { look: -0.6, left: [-6, -15], right: [6, -15] });
    folk(p, 72, 77, 1.3, D, { on: 'eagle', band: M, trim: M, look: -0.8 }); folk(p, 88, 78, 1.25, M, { band: R, trim: W, look: -0.8 });
    folk(p, 20, 95, 1.6, C, { on: null, trim: N, look: 0.7, left: [-3, -11], right: [6, -13] }); lady(p, 38, 96, 1.45, W, { trim: V, look: 0.7 }); elder(p, 82, 95, 1.55, { look: -0.8, left: [-7, -15] });
    mat(p, 61, 83, 13, 8, INK.bamboo); bowl(p, 55, 90, 1.1, Y); for (const [x, y, t] of [[62, 88, 20], [67, 90, -30], [70, 86, 60], [64, 92, 10]]) p.paint(shape([[x - 2.4, y], [x, y - 2], [x + 2.6, y - 0.6], [x + 0.6, y + 1.8]], { round: 0.2 }), INK.terracotta, { tone: 0.4 + (t % 3) * 0.2 });
    return p;
  },
  // 밤에 우리 문을 열어 주는 찰코의 콰테오친
  izCage() {
    const p = starry(); moon(p, 18, 16, 5); peaks(p, 48, [[70, 32, 26], [32, 24, 22]], -1.2); house(p, 82, 60, 1, { tone: -1, ink: K, lit: true }); field(p, 58, A, -1.2);
    p.paint(flat(4, 34, 48, 3), L, { tone: 0 }).paint(flat(4, 82, 48, 4), L, { tone: 0 });
    folk(p, 18, 84, 1.45, M, { band: R, trim: W, look: 0.9, left: [-3, -9], right: [5, -16] }); folk(p, 36, 84, 1.35, F, { trim: C, look: 0.9 });
    for (const x of [5, 12, 26, 44, 51]) p.paint(limb(x, 34, 1.2, x, 85, 1.2), INK.horse, { tone: 0.2 }); for (const y of [46, 72]) p.paint(limb(4, y, 0.9, 30, y, 0.9), INK.bamboo, { tone: 0.2, detail: twist });
    // 열린 문
    p.paint(shape([[52, 35], [61, 40], [61, 92], [52, 85]], { round: 0 }), INK.horse, { tone: 0.3, detail: (x) => (mod(x, 3) === 0 ? -1.4 : 0.4) });
    folk(p, 74, 92, 1.75, C, { on: 'knot', band: K, trim: K, look: -0.9, left: [-7.4, -15], right: [6.6, -15] }); p.paint(limb(85.6, 92, 0.7, 85.6, 62, 0.7), L, { tone: 0.8 }); flame(p, 85.6, 62, 0.9);
    basket(p, 56, 95, 0.9, Y); grass(p, [66, 94], 95, 6, F); return p;
  },
  // 산기슭을 덮은 흰 무명 갑옷의 군사들
  izCotton() {
    const p = day(); sun(p, 82, 16, 6); volcanoes(p, 50, 0.1); ridge(p, F, 56, 14, 6, -0.5); field(p, 44, F, -0.2);
    for (let row = 0; row < 5; row += 1) for (let x = 3 + (row % 2) * 3; x < SIZE; x += 6.4) { const y = 49 + row * 4.4; p.paint(ellipse(x, y - 3, 1.7, 2.4), W, { tone: 0.6 }).paint(ellipse(x, y - 6.4, 1.2, 1.3), T, { tone: 0.4 }).paint(limb(x + 2, y, 0.3, x + 2, y - 11, 0.3), L, { tone: 0.5 }); }
    for (const [x, ink] of [[22, R], [56, F], [86, V]]) banner(p, x, 74, 24, ink);
    for (const [x, ink] of [[8, R], [22, V], [72, R], [88, O]]) { warrior(p, x, 82, 1.1, ink, { look: x < 40 ? 0.8 : -0.8 }); shield(p, x - 5, 73, 3.6, ink); }
    folk(p, 40, 93, 1.75, INK.water, { on: 'jaguar', band: Y, trim: Y, look: 0.8, left: [-4, -10], right: [7, -16] }); hero(p, 62, 93, 1.75, { drum: true, look: -0.8, left: [-6, -15], right: [5, -9] });
    folk(p, 18, 96, 1.4, C, { on: 'knot', band: W, quilt: R, look: 0.8 }); folk(p, 84, 96, 1.4, C, { on: 'crown', band: R, quilt: R, hair: INK.iron, look: -0.8 });
    return p;
  },
  // 빈 정원의 한증막과 떨어진 금빛 고깔
  izSteam() {
    const p = dusk(); ridge(p, INK.far, 42, 12, 4, -0.8); temple(p, 78, 50, 0.62, { tone: -0.5, tops: [P] }); smoke(p, 76, 24, 0.9); smoke(p, 92, 34, 0.7); house(p, 22, 48, 0.7, { tone: -0.5, ink: P });
    p.paint(flat(0, 48, SIZE, 8), C, { tone: -0.6, detail: lime }).paint(flat(0, 46, SIZE, 3), P, { tone: -0.2 }); field(p, 55, F, -0.7);
    // 둥근 한증막
    p.paint(curve([[18, 84], [18, 62], [28, 48], [46, 44], [62, 50], [70, 64], [70, 84]]), A, { tone: 0.1, detail: (x, y) => (mod(y, 6) === 0 || mod(x + mod(y / 6, 2) * 5, 10) === 0 ? -1.2 : 0.3) }).paint(curve([[36, 84], [36, 71], [44, 66], [52, 71], [52, 84]]), B, { tone: 0.2 }).paint(curve([[33, 72], [44, 62], [55, 72], [52, 73], [44, 67], [36, 73]]), C, { tone: 0.4 });
    for (const [x, y, r] of [[46, 58, 4], [52, 48, 5], [47, 37, 6], [55, 27, 7]]) p.paint(ellipse(x, y, r, r * 0.7), S, { tone: 0.9, edge: false });
    p.paint(shape([[60, 91], [72, 84], [75, 90]], { round: 0.4 }), G, { tone: 1 }).paint(limb(73, 83, 1, 76, 91, 1), P, { tone: 1 }); for (const [x, t] of [[78, 60], [80, 90]]) p.paint(ellipse(x, 88, 1.2, 4.6, t), P, { tone: 0.8, detail: barbs });
    hero(p, 12, 93, 1.5, { drum: true, look: 0.9, left: [-3, -9], right: [5, -9] }); folk(p, 88, 93, 1.5, INK.water, { on: 'jaguar', band: Y, trim: Y, look: -0.9, pose: 'rest' }); blossoms(p, [[30, 95, 1], [38, 93, 0.8], [96, 78, 0.9]], R);
    return p;
  },
  // 밧줄과 말뚝으로 밭을 나누는 사람들
  izLand() {
    const p = day(); volcanoes(p, 36); water(p, 36, 46, 0.3); ridge(p, F, 48, 8, 3, -0.3); temple(p, 82, 48, 0.4, { tone: 0.1 });
    p.paint(flat(0, 46, SIZE, 50), L, { tone: 0.3, detail: (x, y) => (mod((x - 48) / (1 + (y - 46) * 0.03), 7) === 0 ? -1.2 : 0.3) + (cloud(x, y, 5, 5) - 0.5) });
    for (const [x, y, w, h, c] of [[4, 50, 26, 9, F], [36, 49, 24, 9, Y], [66, 51, 28, 9, F]]) chinampa(p, x, y, w, h, c);
    for (const [a, b, c, d] of [[8, 72, 56, 64], [56, 64, 92, 74]]) p.line(C, 4, a, b, c, d, 1); for (const [x, y] of [[8, 74], [56, 66], [92, 76]]) p.paint(limb(x, y + 3, 1, x, y - 9, 1), L, { tone: 0.8 }).paint(shape([[x, y - 9], [x + 6, y - 8], [x + 6, y - 4], [x, y - 3]], { round: 0.1 }), M, { tone: 0.8 });
    folk(p, 18, 78, 1.15, C, { on: null, trim: N, look: 0.7, left: [-6, -9], right: [6, -11] }); crouch(p, 72, 80, 1.15, V, { side: 1, skin: T });
    hero(p, 38, 94, 1.65, { look: 0.8, left: [-4, -10], right: [7, -15] }); book(p, 48, 72, 15, 10); folk(p, 62, 94, 1.6, D, { on: 'eagle', band: M, trim: M, look: -0.8, left: [-6, -13], right: [3, -10] });
    folk(p, 86, 95, 1.45, D, { on: 'priest', band: M, trim: W, look: -0.8, robe: true }); folk(p, 12, 96, 1.4, M, { trim: W, look: 0.8, pose: 'fold' });
    return p;
  },
  // 찢어진 바구니를 들고 돌아온 여인들
  izBaskets() {
    const p = dusk(); sun(p, 80, 24, 6); water(p, 40, 58, -0.2); ridge(p, INK.far, 42, 10, 4, -0.7); temple(p, 18, 48, 0.5, { tone: -0.5, tops: [P] }); reeds(p, [40, 46, 86, 92], 60, 14, -0.2);
    p.paint(curve([[30, 58], [40, 57], [96, 78], [96, 96], [0, 96], [0, 62]]), A, { tone: -0.2, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 8, 5) - 0.5) * 1.6 });
    lady(p, 26, 88, 1.6, W, { trim: V, look: 0.7, left: [-2.4, -17.6], right: [4, -10] }); tears(p, 26, 88, 1.6); lady(p, 46, 92, 1.7, W, { trim: X, look: 0.7, left: [-4, -10], right: [5, -11] }); tears(p, 46, 92, 1.7); lady(p, 10, 80, 1.25, C, { trim: M, look: 0.8 });
    p.paint(shape([[50, 73], [62, 72], [60, 80], [56, 76], [53, 81]], { round: 0.2 }), INK.bamboo, { tone: 0.4, detail: (a, b) => ((mod(a, 2) + mod(b, 2)) % 2 ? -0.7 : 0.4) }); for (const [x, y, ink] of [[60, 88, F], [66, 92, R], [30, 94, Y], [36, 95, F]]) p.paint(ellipse(x, y, 2.4, 1.6), ink, { tone: 0.7 });
    folk(p, 74, 90, 1.7, D, { on: 'eagle', band: M, trim: M, look: -0.9, left: [-7, -14], right: [4, -8] }); warrior(p, 90, 94, 1.45, M, { look: -0.9 });
    return p;
  },
  // 찰코에 모인 영주들. 저마다 고개를 돌린다
  izCouncil() {
    const p = hall(48, 60, { glow: 46, tone: 0, ink: K, night: true, doors: [16, 48, 80] });
    mat(p, 48, 66, 36, 26, K);
    icpalli(p, 48, 66, 1.05); folk(p, 48, 60, 1.35, K, { sit: true, on: 'crown', band: K, trim: G, look: 0, left: [-7, -13], right: [7, -13] });
    folk(p, 22, 73, 1.4, X, { sit: true, on: 'wreath', trim: F, look: 0.8, left: [-3, -9], right: [6, -13] }); folk(p, 74, 73, 1.4, Z, { sit: true, on: 'reed', trim: W, look: -0.8 });
    folk(p, 13, 91, 1.55, V, { sit: true, on: 'cotton', trim: C, look: 0.8 }); folk(p, 83, 91, 1.55, C, { sit: true, on: 'crown', band: F, trim: F, hair: S, beard: S, look: -0.8, left: [-6, -13], right: [3, -9] });
    for (const t of [-1, 1]) p.paint(limb(48 - t * 6, 85, 1, 48 + t * 6, 82, 1), L, { tone: 0.3 }); flame(p, 48, 83, 0.8); folk(p, 36, 97, 1.3, P, { back: true, on: 'knot' }); for (const [x, y] of [[32, 78], [64, 79]]) bowl(p, x, y, 1.1, Y); return p;
  },
  // 여인의 옷을 덧입고 돌아온 사신들. 아무도 웃지 않는다
  izSkirts() {
    const p = hall(50, 46, { glow: 46, tone: 0.2, doors: [14] }); temple(p, 14, 60, 0.32, { tone: 0.2 });
    p.paint(flat(58, 56, 38, 7), C, { tone: 0.4, detail: lime }); icpalli(p, 78, 57, 1.35); hero(p, 78, 52, 1.6, { sit: true, look: -0.8, left: [-7, -14], right: [4, -10] });
    const dressed = (x, y, s, ink, on, more = {}) => { folk(p, x, y, s, W, { robe: true, on, band: M, look: 0.8, wear: (q) => { q.paint(limb(x - 4.6 * s, y - 2.6 * s, 1 * s, x + 4.6 * s, y - 2.6 * s, 1 * s), ink, { tone: 0.6, detail: (a) => (mod(a, 3) === 0 ? 1.4 : 0) }).paint(shape([[x - 2 * s, y - 17 * s], [x + 2 * s, y - 17 * s], [x + 1.4 * s, y - 12.6 * s], [x - 1.4 * s, y - 12.6 * s]], { round: 0.1 }), ink, { tone: 0.7 }); }, ...more }); };
    dressed(12, 84, 1.35, V, 'knot'); dressed(28, 88, 1.5, X, 'knot', { pose: 'fold' }); dressed(48, 93, 1.75, P, 'eagle', { left: [-4, -10], right: [4, -10] });
    folk(p, 72, 92, 1.45, M, { trim: W, band: R, look: -0.8, pose: 'fold' }); elder(p, 89, 94, 1.4, { look: -0.8 }); return p;
  },
  // 성문 앞 바람길에서 오리와 물고기를 굽는 연기
  izSmoke() {
    const p = day(); ridge(p, F, 40, 12, 7, -0.3); p.paint(flat(48, 30, 48, 26), C, { tone: 0.1, detail: lime }).paint(flat(48, 27, 48, 4), P, { tone: 0.3 }).paint(flat(64, 36, 14, 20), B, { tone: 0.2 }).paint(flat(61, 33, 20, 4), A, { tone: 0.7 }); temple(p, 84, 30, 0.42, { tone: 0.1, tops: [P] });
    for (const [x, on] of [[55, 'knot'], [71, 'cone'], [88, 'knot']]) folk(p, x, 30, 0.8, P, { on, look: -0.8, left: [-3, -15] });
    field(p, 55, INK.bamboo, 0);
    for (const [x, y, r] of [[30, 66, 6], [38, 60, 7], [47, 54, 8], [57, 48, 8], [67, 41, 9], [78, 36, 8]]) p.paint(ellipse(x, y, r, r * 0.6), S, { tone: 0.9, edge: false });
    for (const [x, y, s] of [[22, 80, 0.95], [48, 84, 1]]) { p.paint(limb(x - 11 * s, y, 0.7, x - 11 * s, y - 13 * s, 0.7), L, { tone: 0.6 }).paint(limb(x + 11 * s, y, 0.7, x + 11 * s, y - 13 * s, 0.7), L, { tone: 0.6 }).paint(limb(x - 13 * s, y - 13 * s, 0.7, x + 13 * s, y - 13 * s, 0.7), INK.horse, { tone: 0.8 }); fire(p, x, y + 2, 0.7 * s); }
    duck(p, 18, 70, 1.1); duck(p, 27, 70, 1.1); for (const x of [42, 49, 56]) p.paint(ellipse(x, 74, 1.5, 4), S, { tone: 0.6 }).paint(shape([[x - 1.6, 80], [x, 77], [x + 1.6, 80]], { round: 0 }), S, { tone: 0.8 });
    warrior(p, 8, 93, 1.6, M, { look: 0.8, right: [7, -14] }); folk(p, 36, 96, 1.35, C, { on: 'reed', band: M, trim: M, look: 0.8, left: [-5, -10], right: [6, -13] }); warrior(p, 68, 95, 1.5, M, { look: -0.8, left: [-7, -13] });
    basket(p, 84, 92, 1.4, INK.water); shield(p, 92, 82, 4.6); return p;
  },
  // 갈대밭의 세 젊은이와 머리칼 주머니
  izHair() {
    const p = dusk(); sun(p, 50, 26, 7); ridge(p, INK.far, 42, 10, 6, -0.7); water(p, 42, 64, -0.2); temple(p, 82, 46, 0.42, { tone: -0.6 }); field(p, 62, F, -0.5); reeds(p, [4, 10, 16, 80, 87, 93], 68, 26, -0.1);
    folk(p, 16, 86, 1.35, C, { on: null, trim: F, look: 0.8, left: [-3, -10], right: [6, -13] }); folk(p, 34, 90, 1.45, C, { on: 'knot', band: F, trim: V, look: 0.8, left: [-3, -10], right: [7, -13] }); folk(p, 88, 90, 1.45, C, { on: 'knot', band: Y, trim: M, look: -0.8, left: [-6, -13], right: [3, -10] });
    folk(p, 62, 93, 1.75, D, { on: 'eagle', band: M, trim: M, look: -0.7, left: [-6, -12], right: [5, -9] });
    for (const [x, y] of [[25, 71], [45, 73], [78, 74]]) p.paint(curve([[x - 3.4, y - 2], [x - 4, y + 4], [x, y + 6], [x + 4, y + 4], [x + 3.4, y - 2]]), INK.hide, { tone: 0.6 }).paint(limb(x - 3, y - 2, 0.9, x + 3, y - 2, 0.9), R, { tone: 0.8 }).paint(ellipse(x, y - 4, 2, 2.4), H, { tone: 0.8, detail: (a) => (mod(a, 2) === 0 ? 0.9 : -0.2) });
    shield(p, 46, 91, 5); return p;
  },
  // 공을 세운 이들에게 칭호와 깃 장식을 내리는 왕
  izTitles() {
    const p = day(); volcanoes(p, 40); temple(p, 48, 60, 1.05, { tone: 0.2 }); for (const x of [8, 88]) house(p, x, 60, 0.9); paving(p, 59, N, 0.1);
    for (const x of [22, 74]) banner(p, x, 66, 34, x < 40 ? M : R);
    crowd(p, [4, 14, 84, 94], 74, 0.95, [M, V, F, O], {});
    hero(p, 44, 86, 1.75, { look: 0.8, left: [-4, -10], right: [8, -19] }); for (const [x, t] of [[60, -24], [63, 0], [66, 24]]) p.paint(ellipse(x, 44, 1.5, 7, t), F, { tone: 0.9, detail: barbs }); p.paint(ellipse(62, 53, 2.4, 2.4), G, { tone: 1.2 });
    kneeler(p, 70, 92, 1.55, D, { side: -1, skin: T }); folk(p, 86, 95, 1.45, R, { on: 'knot', band: Y, trim: C, look: -0.9 }); folk(p, 24, 93, 1.5, M, { band: R, trim: W, look: 0.8 }); elder(p, 8, 95, 1.4, { look: 0.9 });
    return p;
  },
  // 불타는 그림책과 지켜보는 서기
  izBooks() {
    const p = starry(); temple(p, 50, 56, 1, { tone: -1.1, glow: true }); for (const x of [8, 90]) house(p, x, 56, 0.9, { tone: -1.2 });
    p.paint(flat(0, 55, SIZE, 41), N, { tone: -1.2, detail: (x, y) => 2 - Math.hypot(x - 50, (y - 80) * 1.3) / 20 + ((mod(x + mod(y / 6, 2) * 6, 12) === 0 || mod(y, 6) === 0) ? -0.7 : 0) });
    stones(p, 50, 86, 16, 5, 4, L); for (const [x, y, t] of [[38, 82, 0], [53, 84, 0], [45, 77, 0]]) book(p, x, y, 13, 7, 0.4 + t); fire(p, 50, 84, 1.7); flame(p, 40, 80, 1.1); flame(p, 60, 81, 1.2); smoke(p, 52, 48, 1, -0.6);
    for (const [x, y] of [[36, 50], [64, 42], [70, 54], [30, 38]]) p.paint(ellipse(x, y, 0.8, 0.8), INK.dawn, { tone: 1.6, edge: false });
    folk(p, 14, 92, 1.65, C, { on: 'priest', band: B, trim: B, hair: S, look: 0.9, left: [-3, -11], right: [4, -11] }); book(p, 7, 70, 15, 10); hero(p, 84, 92, 1.65, { look: -0.9, pose: 'fold' }); folk(p, 72, 74, 1.05, D, { on: 'eagle', band: M, trim: M, look: -0.8, tone: -0.1 });
    return p;
  },
  // 소치밀코의 잔칫상에서 놀라 물러앉은 영주들
  izFeast() {
    const p = hall(48, 62, { glow: 42, tone: 0.1, ink: X, night: true, doors: [16, 80] }); for (const x of [16, 80]) moon(p, x - 3, 34, 3);
    for (let x = 4; x < SIZE; x += 10) p.paint(ellipse(x, 21 + mod(x, 3), 2.2, 2.2), [X, W, Y][mod(x, 3)], { tone: 0.9 });
    folk(p, 48, 62, 1.5, F, { sit: true, on: 'wreath', band: X, trim: X, hair: INK.iron, look: 0.3, left: [-7, -17], right: [7, -17] });
    folk(p, 19, 72, 1.5, X, { sit: true, on: 'wreath', trim: F, look: 0.8, left: [-7, -14], right: [2, -18.5] }); folk(p, 78, 72, 1.5, C, { sit: true, on: 'wreath', band: Y, trim: X, look: -0.8, left: [-2, -18.5], right: [7, -14] });
    mat(p, 48, 72, 26, 14, X); for (const [x, y, f] of [[34, 80, Y], [46, 77, F], [62, 79, V], [56, 84, Y]]) bowl(p, x, y, 1.3, f);
    // 엎어진 그릇과 흩어진 떡
    p.paint(curve([[36, 92], [36, 87], [43, 84], [48, 88], [47, 93]]), INK.terracotta, { tone: 0.5 }).paint(ellipse(46.6, 89.6, 1.6, 3.4, 14), B, { tone: 0.4 }); for (const [x, y] of [[52, 90], [57, 93], [51, 94]]) p.paint(ellipse(x, y, 2.6, 1.6), Y, { tone: 0.6 });
    folk(p, 14, 97, 1.55, D, { back: true, on: 'priest', band: X }); lady(p, 85, 96, 1.5, W, { trim: X, look: -0.8, left: [-2.6, -17.6], right: [4, -10] }); return p;
  },
  // 꺾인 옥수수밭과 상처 입고 돌아온 목화 장수
  izMaize() {
    const p = day(); ridge(p, F, 40, 16, 5, -0.4); ridge(p, F, 48, 9, 9, 0); p.paint(shape([[64, 28], [66.4, 28], [70, 33], [64, 38], [72, 43], [70, 50], [58, 50], [64, 43], [57, 38], [66, 33]], { round: 0.6 }), A, { tone: 0 }); field(p, 46, L, 0.2);
    for (const [x, y] of [[4, 58], [14, 56], [24, 59], [80, 57], [90, 59]]) maizeRow(p, x, y, 0.8, { tone: 0 }); for (const [x, y] of [[34, 60], [46, 58], [58, 61], [70, 59]]) maizeRow(p, x, y, 0.95, { bent: true, tone: 0.1 });
    for (const [x, y] of [[4, 78], [17, 74], [76, 76], [88, 73]]) maizeRow(p, x, y, 1.05, { bent: true, tone: 0.2 });
    folk(p, 34, 92, 1.65, C, { on: 'knot', band: W, trim: V, look: 0.8, left: [-3, -10], right: [3.4, -13] }); p.paint(limb(28.4, 56, 0.9, 39.8, 53.4, 0.9), W, { tone: 0.9 }); folk(p, 15, 95, 1.45, INK.hide, { on: null, trim: V, look: 0.8, left: [-3, -9], right: [6, -9] }); p.paint(limb(24, 95, 0.8, 24, 74, 0.8), L, { tone: 0.8 });
    cotton(p, 48, 92, 1); cotton(p, 55, 95, 0.8); p.paint(shape([[42, 88], [53, 86], [54, 92], [44, 94]], { round: 0.4 }), INK.hide, { tone: 0.2 });
    hero(p, 82, 93, 1.7, { look: -0.8, left: [-8, -14], right: [4, -10] }); folk(p, 63, 90, 1.45, D, { on: 'eagle', band: M, trim: M, look: -0.8 }); return p;
  },
  // 호수를 가로지르는 넓은 둑길을 놓는 사람들
  izCauseway() {
    const p = day(); volcanoes(p, 34); waves(p, INK.water, 34, 0); temple(p, 50, 38, 0.42, { tone: 0.1 }); for (const x of [34, 66]) house(p, x, 38, 0.4);
    for (const [x, y, w, h, c] of [[2, 46, 20, 6, X], [74, 45, 20, 6, F], [0, 58, 18, 7, F]]) chinampa(p, x, y, w, h, c);
    p.paint(shape([[46, 38], [54, 38], [84, 96], [14, 96]], { round: 0 }), C, { tone: -0.1, detail: (x, y) => (cloud(x, y * 1.6, 6, 5) - 0.5) * 1.6 }); for (const side of [-1, 1]) for (let y = 42; y < 96; y += 5) p.paint(limb(50 + side * (4 + (y - 38) * 0.55), y + 5, 0.4 + (y - 38) * 0.018, 50 + side * (4 + (y - 38) * 0.55), y - 1 - (y - 38) * 0.05, 0.4 + (y - 38) * 0.018), L, { tone: 0.4 });
    p.paint(shape([[42, 54], [59, 54], [61, 58], [40, 58]], { round: 0 }), INK.water, { tone: 0.4 }); for (const y of [54.6, 57.4]) p.paint(limb(40, y, 0.7, 61, y, 0.7), INK.horse, { tone: 0.7 });
    folk(p, 44, 74, 1.05, C, { on: 'wreath', band: X, trim: X, look: 0.8, left: [-3, -17], right: [3, -17] }); basket(p, 44, 48, 1, N); crouch(p, 60, 78, 1.15, INK.hide, { side: 1, skin: T }); stones(p, 68, 80, 5, 4, 3, N);
    canoe(p, 88, 74, 0.55, X); folk(p, 86, 71, 0.75, X, { on: 'reed', left: [-5, -9], right: [4, -12] });
    folk(p, 28, 94, 1.5, C, { on: 'knot', band: X, trim: F, look: 0.8, left: [-2, -16], right: [6, -16] }); p.paint(limb(37, 94, 1.5, 37, 66, 1.5), L, { tone: 0.7 }); hero(p, 62, 96, 1.55, { look: -0.7, left: [-7, -16], right: [4, -9] }); folk(p, 81, 97, 1.35, P, { on: 'crown', band: P, trim: W, look: -0.8 });
    return p;
  },
  // 나란히 앉은 세 왕
  izThree() {
    const p = hall(48, 42, { glow: 52, tone: 0.25, ink: M, doors: [] });
    for (const [x, ink] of [[17, O], [48, M], [79, P]]) { p.paint(flat(x - 11, 20, 22, 34), ink, { tone: 0.1, detail: (a, b) => (mod(b, 9) === 0 ? -1 : 0.2) }).paint(ellipse(x, 28, 5.4, 5.4), G, { tone: 1 }).paint(ellipse(x, 28, 3.2, 3.2), R, { tone: 0.8 }); }
    p.paint(flat(2, 62, 92, 6), C, { tone: 0.5, detail: lime }).paint(flat(0, 67, SIZE, 6), R, { tone: 0.1 }); for (let x = 5; x < SIZE; x += 9) p.paint(ellipse(x, 70, 1.8, 1.8), C, { tone: 0.8 });
    for (const x of [17, 48, 79]) icpalli(p, x, 63, 1.35);
    folk(p, 17, 58, 1.6, INK.water, { sit: true, on: 'crown', band: O, trim: Y, look: 0.7, left: [-5, -10], right: [6, -13] }); hero(p, 48, 58, 1.65, { sit: true, look: 0, left: [-6, -12], right: [6, -12] }); folk(p, 79, 58, 1.6, P, { sit: true, on: 'crown', band: P, trim: W, look: -0.7, left: [-6, -13], right: [5, -10] });
    for (const [x, ink] of [[20, O], [48, M], [76, P]]) tribute(p, x, 90, 1.3, ink); basket(p, 34, 92, 1.1, Y); basket(p, 62, 92, 1.1, F); folk(p, 5, 97, 1.3, D, { back: true, on: 'eagle', band: M }); folk(p, 91, 97, 1.3, C, { back: true, on: 'knot', band: O }); return p;
  },
  // 금뱀과 옥을 들고 찾아간 여인들과 네사우알코요틀
  izGoldSnake() {
    const p = dusk(); sun(p, 20, 22, 6); ridge(p, F, 42, 14, 4, -0.7); water(p, 42, 50, -0.2); temple(p, 78, 52, 0.55, { tone: -0.3, tops: [O] }); p.paint(flat(0, 50, SIZE, 7), C, { tone: -0.2, detail: lime }).paint(flat(0, 48, SIZE, 3), O, { tone: 0.2 }); field(p, 56, F, -0.4);
    for (const [x, y, s] of [[6, 62, 1.2], [90, 64, 1.2], [96, 78, 1.1], [46, 62, 0.9]]) blossoms(p, [[x, y, s], [x + 4, y + 2, s * 0.8]], mod(x, 2) ? R : X);
    lady(p, 14, 80, 1.25, C, { trim: M, look: 0.8 }); lady(p, 26, 86, 1.4, W, { trim: V, look: 0.8, left: [-3, -10], right: [5, -13] }); bowl(p, 34, 70, 1, F); lady(p, 44, 92, 1.65, M, { trim: Y, look: 0.8, left: [3, -13], right: [7, -13] }); goldSnake(p, 55, 69, 1.05);
    folk(p, 74, 92, 1.75, INK.water, { on: 'crown', band: O, trim: Y, cape: Y, look: -0.8, left: [-6, -14], right: [5, -9] }); folk(p, 91, 86, 1.25, O, { on: 'jaguar', band: Y, trim: C, look: -0.8 }); return p;
  },
  // 물의 도시에서 춤을 청하러 온 사신을 물리치는 영주
  izDance() {
    const p = day(); volcanoes(p, 38); water(p, 38, 62, 0.3); for (const [x, w] of [[4, 18], [74, 18]]) chinampa(p, x, 50, w, 7, F); canoe(p, 48, 52, 0.5, Z); folk(p, 45, 49, 0.6, Z, { on: 'reed', left: [-5, -9], right: [4, -13] }); temple(p, 84, 46, 0.42, { tops: [Z] });
    p.paint(flat(0, 60, SIZE, 36), C, { tone: 0, detail: (x, y) => (mod(x + mod(y / 7, 2) * 6, 12) === 0 || mod(y, 7) === 0 ? -0.9 : 0.2) + lime(x, y) }); reeds(p, [2, 8, 90, 95], 64, 20, 0.3);
    drum(p, 14, 80, 1.1); lady(p, 26, 82, 1.25, W, { trim: Z, look: 0.6, left: [-6, -17], right: [5, -11] }); lady(p, 40, 78, 1.15, C, { trim: X, look: 0.6, left: [-5, -11], right: [6, -17] });
    folk(p, 56, 90, 1.7, Z, { on: 'crown', band: Z, trim: W, cape: W, look: 0.9, left: [-4, -10], right: [8, -16] });
    folk(p, 82, 91, 1.55, M, { band: R, trim: W, look: -0.9, left: [-4, -10], right: [4, -10] }); folk(p, 93, 82, 1.2, C, { trim: M, look: -0.9 }); folk(p, 34, 96, 1.35, C, { on: 'priest', band: Z, trim: Z, look: 0.8 }); return p;
  },
  // 이기고 돌아온 소년들의 배와 뭍에서 기다리는 사람들
  izReturn() {
    const p = day(); sun(p, 78, 16, 6); volcanoes(p, 36); waves(p, INK.water, 36, 0.2); temple(p, 18, 42, 0.5, { tone: 0.1 }); house(p, 40, 42, 0.5); house(p, 4, 42, 0.44);
    for (const [x, y, s] of [[66, 48, 0.5], [88, 54, 0.55]]) { for (const k of [-6, 4]) folk(p, x + k * s * 2, y - 2, s * 1.2, C, { on: null, trim: M, left: [-4, -18], right: [4, -10] }); canoe(p, x, y + 2, s); }
    for (const [x, on] of [[46, null], [58, 'knot'], [71, null], [83, null]]) folk(p, x, 78, 1.15, C, { on, quilt: M, look: -0.8, left: x === 58 ? [-4, -23] : [-4, -10], right: x === 83 ? [4, -23] : [4, -10] }); shield(p, 66, 66, 3.8, Z); canoe(p, 64, 80, 1.3); for (const x of [48, 62, 76]) p.paint(limb(x, 74, 0.7, x - 5, 90, 0.7), INK.bamboo, { tone: 0.9 }); duck(p, 74, 74, 0.9);
    p.paint(curve([[0, 96], [0, 72], [22, 73], [38, 82], [46, 96]]), A, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.5, 6, 5) - 0.5) * 1.5 }); hero(p, 24, 93, 1.6, { look: 0.9, left: [-4, -10], right: [7, -17], hair: INK.iron }); folk(p, 8, 90, 1.4, D, { on: 'eagle', band: M, trim: M, look: 0.9 });
    return p;
  },
  // 바위에 얼굴을 새기는 석공들 앞에 앉은 늙은 왕
  izCarving() {
    const p = dusk(); sun(p, 14, 22, 6); ridge(p, F, 48, 10, 4, -0.7); water(p, 48, 56, -0.3); field(p, 55, A, -0.4); grass(p, [6, 12, 90], 62, 8, F);
    p.paint(curve([[34, 72], [32, 40], [40, 18], [56, 8], [76, 8], [90, 20], [96, 40], [96, 74]]), N, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 6) - 0.5) * 2 });
    for (const [x, on] of [[50, true], [76, false]]) {
      p.paint(ellipse(x, 38, 9, 11), N, { tone: 0.9 }).paint(shape([[x - 9, 31], [x - 9, 27], [x - 3, 25], [x, 17], [x + 3, 25], [x + 9, 27], [x + 9, 31], [x, 28.6]], { round: 0.2 }), N, { tone: 1.4 });
      for (const side of [-1, 1]) { p.paint(ellipse(x + side * 3.6, 36, 2, 1.1), N, { tone: -1.2 }).paint(ellipse(x + side * 9.4, 40, 2, 2.4), N, { tone: 1.3 }); if (on) p.paint(ellipse(x + side * 7, 19, 1.8, 6, side * 34), N, { tone: 1, detail: barbs }); }
      p.paint(limb(x, 36, 0.8, x, 41, 1.3), N, { tone: 1.6 }).paint(limb(x - 3, 45, 0.7, x + 3, 45, 0.7), N, { tone: -1.2 });
    }
    p.paint(limb(63, 74, 0.9, 63, 52, 0.9), L, { tone: 0.6 }).paint(limb(90, 74, 0.9, 90, 52, 0.9), L, { tone: 0.6 }).paint(limb(60, 54, 1.1, 93, 54, 1.1), INK.horse, { tone: 0.7 });
    folk(p, 84, 54, 0.95, C, { on: null, trim: N, look: -0.8, left: [-6, -18], right: [5, -20] }); folk(p, 58, 80, 1.25, INK.hide, { on: 'knot', band: N, trim: N, hair: INK.iron, back: true, left: [-4, -20], right: [5, -22] }); stones(p, 74, 82, 8, 4, 5, N);
    mat(p, 24, 80, 17, 12, INK.bamboo); hero(p, 22, 80, 1.6, { sit: true, hair: S, look: 0.8, left: [-4, -9], right: [6, -12] }); folk(p, 42, 95, 1.45, INK.water, { on: 'crown', band: O, trim: Y, look: -0.6 }); folk(p, 86, 96, 1.4, M, { band: R, trim: W, look: -0.8 }); folk(p, 6, 97, 1.3, D, { on: 'eagle', band: M, trim: M, look: 0.8 });
    return p;
  },
};
