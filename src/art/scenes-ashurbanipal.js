import { INK } from './palette.js';
import { camel, ox } from './beasts.js';
import { gown, horseBody, horseHead, kneeler, person, recliner, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, ship, starry, waves } from './scene-parts.js';
import { field, palm, sun } from './scenes-hellas.js';
import { bristle, daylight, dusk, gloom } from './scenes-suleiman.js';
import { cart, goblet, mudWall, smoke, stones, tears } from './scenes-timur.js';
import { lamp } from './scenes-tang.js';
import { lion, lioness } from './units-ashur.js';

// 아슈르바니팔 편의 배경. 포도 덩굴 아래의 잔치, 쓰러진 사자에 붓는 술, 허리에 첨필을 꽂은 왕, 화살 맞은 암사자는 니네베 궁전의 돋을새김에서,
// 왕자들의 맹세와 올케의 숙제, 점토판을 모으라는 명령은 남아 있는 글에서 가져왔다. 사람의 얼굴과 자리, 건물의 모습은 게임용 각색이다.

const T = INK.tan, U = INK.umber, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, H = INK.hair, Y = INK.yellow, F = INK.leaf, N = INK.stone, A = INK.ashur, D = INK.adobe, E = INK.elam, V = INK.babylon, Z = INK.iron;
const mod = (n, by) => ((n % by) + by) % by;
const bricks = (wide = 9, high = 4) => (x, y) => (mod(y, high) < 0.7 || mod(x + (Math.floor(y / high) % 2) * wide * 0.5, wide) < 0.7 ? -1.1 : (cloud(x, y, 4, 7) - 0.5) * 0.8);
const tassels = (x) => (mod(x, 1.6) < 0.7 ? -1.2 : 0.6);

// ---- 사람

const at = (x, y, s, lift = 0) => (dx, dy) => [x + dx * s, y + (dy + lift) * s];
// 어깨에 뭉친 곱슬머리. 사람보다 먼저 그린다
const locks = (p, x, y, s, ink = H, lift = 0) => { const a = at(x, y, s, lift); for (const side of [-1, 1]) p.paint(ellipse(...a(side * 3.9, -17.8), 1.9 * s, 3 * s), ink, { tone: 0.2, detail: (u, v) => (mod(v / s * 1.6 + u, 2) < 0.7 ? -0.8 : 0.3) }); };
// 술을 두른 옷
const fringe = (p, x, y, s, ink, lift = 0, sit = false, short = false) => {
  const a = at(x, y, s, lift);
  p.paint(limb(...a(-3.4, -16), 0.7 * s, ...a(3, -11.6), 0.7 * s), ink, { tone: 0.8, detail: tassels });
  if (short) p.paint(limb(...a(-4.2, -5.9), 0.75 * s, ...a(4.2, -5.9), 0.75 * s), ink, { tone: 0.9, detail: tassels });
  else if (!sit) { p.paint(limb(...a(-4.9, -1.4), 0.75 * s, ...a(4.9, -1.4), 0.75 * s), ink, { tone: 0.9, detail: tassels }); p.paint(limb(...a(3, -10.6), 0.6 * s, ...a(-3.8, -4), 0.6 * s), ink, { tone: 0.7, detail: tassels }); }
};
// 아시리아 사람. cap: 띠, 고깔 투구, 높은 왕관, 비늘 모자
function man(p, x, y, s, ink = A, { cap = 'band', band = G, trim = C, beard = H, long = 1.4, skin = T, hair = H, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0; const a = at(x, y, s, lift);
  locks(p, x, y, s, hair, lift);
  person(p, x, y, s, ink, { skin, hat: cap === 'spike' ? Z : hair, robe: cap !== 'spike', legs: T, tone: 0.3, ...more, wear: more.back ? undefined : () => fringe(p, x, y, s, trim, lift, more.sit, cap === 'spike') });
  if (beard && !more.back) bristle(p, x, y + lift * s, s, beard, long);
  if (cap === 'band') p.paint(limb(...a(-3.9, -22.6), 0.75 * s, ...a(3.9, -22.6), 0.75 * s), band, { tone: 1 });
  if (cap === 'spike') p.paint(curve([a(-4.2, -21.8), a(-3.4, -25.4), a(-1, -28.4), a(0, -32), a(1, -28.4), a(3.4, -25.4), a(4.2, -21.8), a(0, -23.4)]), Z, { tone: 0.7 }).paint(limb(...a(-4, -22.2), 0.6 * s, ...a(4, -22.2), 0.6 * s), G, { tone: 1 });
  if (cap === 'cowl') p.paint(curve([a(-4.2, -21.6), a(-4, -26), a(0, -29), a(4, -26), a(4.2, -21.6), a(0, -23)]), band, { tone: 0.6, detail: (u, v) => (mod(v / s, 1.6) < 0.5 ? -0.8 : 0.3) }).paint(limb(...a(-4, -22.4), 0.5 * s, ...a(4, -22.4), 0.5 * s), G, { tone: 1 });
  if (cap === 'cone') p.paint(curve([a(-4.2, -21.6), a(-3, -26), a(0, -32), a(3, -26), a(4.2, -21.6), a(0, -23)]), band, { tone: 0.6 }).paint(limb(...a(-4, -22.4), 0.6 * s, ...a(4, -22.4), 0.6 * s), G, { tone: 1 });
  if (cap === 'tiara') {
    p.paint(shape([a(-0.9, -29.6), a(0, -33.4), a(0.9, -29.6)], { round: 0.4 }), G, { tone: 1.2 });
    p.paint(shape([a(-4.2, -21.6), a(-3.3, -30), a(3.3, -30), a(4.2, -21.6), a(0, -23)], { round: 0.3 }), W, { tone: 0.6, detail: (u) => (mod((u - x) / s, 1.4) < 0.3 ? -0.8 : 0.2) });
    for (const [dy, half, k] of [[-22.6, 4, R], [-28.6, 3.4, G]]) p.paint(limb(...a(-half, dy), 0.7 * s, ...a(half, dy), 0.7 * s), k, { tone: 1 });
    p.paint(ellipse(...a(0, -25.4), 1.3 * s, 1.3 * s), G, { tone: 1.4 });
  }
}
// 임금. 허리에 첨필 두 자루를 꽂았다
function king(p, x, y, s, more = {}) {
  man(p, x, y, s, more.ink ?? A, { cap: 'tiara', trim: R, long: 2.6, ...more });
  if (more.back || more.sit) return;
  const a = at(x, y, s);
  for (const [dx, dy] of [[-3.3, -2.6], [-2.2, -2.4], [3, -3], [0.6, -5], [2.4, -7.4], [-2.6, -6.6]]) p.paint(ellipse(...a(dx, dy), 0.55 * s, 0.55 * s), G, { tone: 1.2, edge: false });
  for (const dx of [-2.6, -1.7]) p.paint(limb(...a(dx, -8.4), 0.25 * s, ...a(dx + 1, -13), 0.35 * s), INK.bamboo, { tone: 1.5 });
}
const brother = (p, x, y, s, more = {}) => man(p, x, y, s, V, { cap: 'cone', band: V, trim: W, long: 2.4, ...more });
const soldier = (p, x, y, s, more = {}) => man(p, x, y, s, A, { cap: 'spike', trim: G, long: 0.8, ...more });
const sage = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { cap: 'cowl', band: ink, trim: W, beard: Z, long: 2, ...more });
const eunuch = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { beard: null, ...more });
// 뒤로 묶은 머리띠의 엘람 사람
function elam(p, x, y, s, ink = E, { band = W, beard = H, crown = false, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0; const a = at(x, y, s, lift); const side = (more.look ?? 1) > 0 ? -1 : 1;
  p.paint(curve([a(side * 3, -23.4), a(side * 6.4, -22), a(side * 7.6, -18), a(side * 6, -18.2), a(side * 5, -20.6), a(side * 3, -21.8)]), band, { tone: 0.6 });
  person(p, x, y, s, ink, { skin: U, hat: H, robe: true, ...more });
  if (beard && !more.back) bristle(p, x, y + lift * s, s, beard, 0.4);
  if (crown) p.paint(curve([a(-4.2, -21.6), a(-4.2, -27), a(0, -29.6), a(4.2, -27), a(4.2, -21.6), a(0, -23)]), ink, { tone: 0.5 });
  p.paint(limb(...a(-3.9, -22.6), 0.7 * s, ...a(3.9, -22.6), 0.7 * s), crown ? G : band, { tone: 1 });
}
const folk = (p, x, y, s, ink, more = {}) => person(p, x, y, s, ink, { skin: T, robe: true, ...more });
// 왕궁의 여인. crown은 성벽 모양의 관
function lady(p, x, y, s, ink, { crown = false, veil = null, hair = H, skin = T, ...more } = {}) {
  gown(p, x, y, s, ink, veil ?? hair, { skin, ...more }); const a = at(x, y, s);
  p.paint(limb(...a(-7.8, -1.2), 0.6 * s, ...a(7.8, -1.2), 0.6 * s), G, { tone: 1, detail: tassels });
  if (crown) for (const dx of [-2.8, 0, 2.8]) p.paint(flat(...a(dx - 1, -26.8), 2 * s, 2.6 * s), G, { tone: 1.2 }); 
  if (crown) p.paint(limb(...a(-3.8, -23.6), 0.8 * s, ...a(3.8, -23.6), 0.8 * s), G, { tone: 1 });
}
// 엎드려 절하는 사람
function prostrate(p, x, y, s, ink, { side = 1, skin = U, hat = H } = {}) {
  const a = (dx, dy) => [x + dx * s * side, y + dy * s];
  p.paint(limb(...a(-9, -1.6), 1.6 * s, ...a(-3, -1.4), 1.4 * s), skin, { tone: -0.2 });
  p.paint(curve([a(-8, -0.6), a(-8, -5.4), a(-4, -7.6), a(3, -5.4), a(6, -2.6), a(5, -0.4)]), ink, { tone: 0.3, detail: (u) => (mod(u / s, 2) < 0.5 ? -0.7 : 0.2) });
  p.paint(limb(...a(4, -3.4), 1.3 * s, ...a(9, -0.8), 1 * s), ink, { tone: 0.5 }).paint(limb(...a(9, -0.8), 1 * s, ...a(12.6, -0.6), 0.8 * s), skin, { tone: 0.5 });
  p.paint(ellipse(...a(7.4, -3.6), 3 * s, 2.7 * s), hat, { tone: 0.3 }).paint(ellipse(...a(8.8, -2.6), 2 * s, 1.8 * s), skin, { tone: 0.4 });
}

// ---- 물건과 건물

// 쐐기 글자를 새긴 점토판
function clay(p, x, y, w, h, { tone = 0.6, turn = 0, broken = false } = {}) {
  const pts = [[x - w / 2, y - h / 2 + turn], [x + w / 2, y - h / 2 - turn], [x + w / 2, y + h / 2 - turn], broken ? [x + w * 0.1, y + h * 0.3] : [x, y + h / 2], [x - w / 2, y + h / 2 + turn]];
  p.paint(shape(pts, { round: 0.3 }), D, { tone, detail: (u, v) => (mod(v - y, 1.9) < 0.8 && noise(Math.floor(u * 1.4), Math.floor((v - y) / 1.9), 5) > 0.36 ? -1.7 : 0.3) });
}
// 점토판을 세워 둔 선반
function shelves(p, x, y, w, rows, { tone = 0, seed = 1 } = {}) {
  p.paint(flat(x, y, w, rows * 11 + 2), L, { tone: tone - 0.9 });
  for (let r = 0; r < rows; r += 1) {
    for (let k = 0; k * 5 + 3 < w - 1; k += 1) { const n = noise(k, r, seed); if (n > 0.12) clay(p, x + 3.4 + k * 5, y + 7.4 + r * 11 - n, 4, 6 + n * 2.4, { tone: tone + n * 0.8, turn: n > 0.8 ? 0.8 : 0 }); }
    p.paint(flat(x - 1, y + 11 + r * 11, w + 2, 1.8), L, { tone: tone + 0.6 });
  }
}
// 돋을새김을 두른 궁전의 방. (gx, gy)가 가장 밝다
function hall(gx, gy, { low = 58, glow = 44, tone = 0, relief = 'tree', rug = null, night = false } = {}) {
  const p = new Pixels(); const near = (x, y) => 1.1 - Math.hypot(x - gx, y - gy) / glow + tone;
  p.paint(flat(0, 0, SIZE, low), D, { tone: -0.2, detail: (x, y) => near(x, y) + (cloud(x, y, 9, 2) - 0.5) * 0.7 });
  p.paint(flat(0, 9, SIZE, 8), INK.water, { tone: 0, detail: (x, y) => near(x, y) * 0.8 + (mod(x, 6) < 0.6 || mod(y, 4) < 0.6 ? -0.8 : 0.1) });
  for (let x = 6; x < SIZE; x += 12) p.paint(ellipse(x, 13, 2.5, 2.5), W, { tone: 0.6 + near(x, 13) * 0.4 }).paint(ellipse(x, 13, 1, 1), G, { tone: 1.2, edge: false });
  p.paint(flat(0, 22, SIZE, low - 22), N, { tone: 0.5, detail: (x, y) => near(x, y) + (mod(x, 24) < 0.7 ? -1.8 : 0) });
  for (let x = 12; x < SIZE; x += 24) {
    const t = near(x, 40) * 0.8;
    if (relief === 'tree') { p.paint(limb(x, low - 3, 1, x, 30, 0.8), N, { tone: t - 0.3 }); for (const [dx, dy] of [[-6, 33], [6, 33], [-7, 40], [7, 40], [-6, 47], [6, 47], [0, 27]]) p.paint(limb(x, dy + 3, 0.6, x + dx, dy, 0.5), N, { tone: t - 0.2 }).paint(ellipse(x + dx, dy, 2.1, 1.8), N, { tone: t + 0.9 }); }
    if (relief === 'guard') man(p, x, low - 2, 1.1, N, { trim: N, beard: N, hair: N, skin: N, band: N, tone: t, boots: N, spear: false, pose: 'fold' });
    if (relief === 'hunt') { const one = new Pixels().place(0.23, x - 11, low - 26); lion(one, N, false); one.recolor(() => N); p.over(one.finish(1)); }
  }
  p.paint(flat(0, low, SIZE, SIZE - low), N, { tone: -0.6, detail: (x, y) => near(x, y) + (mod(x + (Math.floor((y - low) / 8) % 2) * 10, 20) < 0.7 || mod(y - low, 8) < 0.7 ? -0.9 : 0.1) });
  if (rug) p.paint(shape([[gx - 26, low + 8], [gx + 26, low + 8], [gx + 36, 96], [gx - 36, 96]], { round: 0 }), rug, { tone: 0.2, detail: (x, y) => (Math.abs(mod(x, 10) - 5) + Math.abs(mod(y, 8) - 4) < 2.4 ? 1.4 : mod(y, 8) < 0.8 ? -0.9 : 0) });
  if (night) p.paint(shape([[72, 26], [90, 26], [90, 50], [72, 50]], { round: 0 }), INK.night, { tone: 0.6 });
  return p;
}
// 신전 탑
function tower(p, x, y, s, { tone = 0, steps = 4, blue = true } = {}) {
  const inks = [D, INK.terracotta, INK.sand, W];
  for (let i = 0; i < steps; i += 1) { const w = (34 - i * 7) * s, h = 9 * s, top = y - (i + 1) * h; p.paint(shape([[x - w / 2 + s, top], [x + w / 2 - s, top], [x + w / 2, top + h + 1], [x - w / 2, top + h + 1]], { round: 0 }), inks[i % 4], { tone: tone + 0.1, detail: bricks(6 * s + 2, 3) }).paint(limb(x - w / 2, top, 0.8 * s, x + w / 2, top, 0.8 * s), inks[i % 4], { tone: tone + 1 }); }
  const top = y - steps * 9 * s;
  if (blue) p.paint(flat(x - 4 * s, top - 7 * s, 8 * s, 7 * s), INK.water, { tone: tone + 0.4, detail: bricks(4, 2.4) }).paint(flat(x - 1.2 * s, top - 4.4 * s, 2.4 * s, 4.4 * s), B, { tone: 0.4 });
  p.paint(shape([[x - 2.4 * s, y], [x - 1 * s, top], [x + 1 * s, top], [x + 2.4 * s, y]], { round: 0 }), INK.sand, { tone: tone + 0.6, detail: (u, v) => (mod(v, 2) < 0.7 ? -1.3 : 0.3) });
}
// 층계꼴 성가퀴의 성벽
function rampart(p, y, h, { tone = 0, from = -2, to = 98, towers = [], ink = D, gate = null, shut = false } = {}) {
  const crest = (x0, x1, top, t) => { for (let x = x0; x < x1 - 2; x += 6) p.paint(shape([[x, top + 1], [x, top - 2], [x + 1, top - 2], [x + 1, top - 4], [x + 3.4, top - 4], [x + 3.4, top - 2], [x + 4.4, top - 2], [x + 4.4, top + 1]], { round: 0 }), ink, { tone: t + 0.5 }); };
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: bricks() }); crest(from, to, y - h, tone);
  for (const x of towers) { p.paint(flat(x - 7, y - h - 8, 14, h + 8), ink, { tone: tone + 0.3, detail: bricks() }); crest(x - 8, x + 9, y - h - 8, tone + 0.3); p.paint(flat(x - 7, y - h + 1, 14, 4), INK.water, { tone: tone + 0.4, detail: bricks(4, 2) }).paint(flat(x - 1, y - h + 9, 2, 5), B, { tone: 0.3 }); }
  if (gate !== null) {
    const arch = (half, top) => shape([[gate - half, y], [gate - half, top + half * 0.8], [gate - half * 0.6, top + half * 0.2], [gate, top], [gate + half * 0.6, top + half * 0.2], [gate + half, top + half * 0.8], [gate + half, y]], { round: 0 });
    p.paint(arch(10, y - h + 3), INK.water, { tone: tone + 0.5, detail: bricks(4, 2.6) }).paint(arch(6.6, y - h + 7), shut ? L : B, { tone: shut ? 0.4 : 0.6, detail: shut ? (x, v) => (mod(x - gate, 3.2) < 0.7 ? -1.2 : mod(v, 9) < 1.4 ? 1 : 0) : undefined });
    if (shut) p.paint(flat(gate - 6.4, y - 12, 12.8, 2.6), G, { tone: 0.8 });
  }
}
// 갈대
const reeds = (p, xs, y, h, tone = 0, seed = 3) => xs.forEach((x, i) => { const n = noise(i, 1, seed) * 6; const lean = (noise(i, 2, seed) - 0.5) * 9; p.paint(limb(x, y, 0.7, x + lean, y - h - n, 0.4), F, { tone: tone + n * 0.1 }).paint(ellipse(x + lean, y - h - n - 2, 1.1, 3.6, lean * 2), INK.bamboo, { tone: tone + 0.8 }); if (i % 2) p.paint(curve([[x, y - h * 0.3], [x + 5, y - h * 0.6], [x + 9, y - h * 0.5], [x + 5, y - h * 0.5]]), F, { tone: tone + 0.3 }); });
const span = (from, to, by) => { const out = []; for (let x = from; x <= to; x += by) out.push(x); return out; };
const moon = (p, x, y, r) => { p.paint(ellipse(x, y, r * 1.35, r * 1.35), INK.night, { tone: 1.4, edge: false }).paint(ellipse(x, y, r, r), C, { tone: 2, detail: (u, v) => (cloud(u, v, r * 0.5, 3) - 0.5) * 1.2 }); };
const beast = (draw, p, x, y, s, big = true) => { const one = new Pixels().place(s, x - 48 * s, y - 84 * s); draw(one, INK.lion, big); return p.over(one.finish(1)); };
const table = (p, x, y, w, h = 9) => { p.paint(flat(x - w / 2, y - h, w, 2.4), L, { tone: 0.9 }); for (const d of [-1, 1]) p.paint(limb(x + d * (w / 2 - 2), y - h + 2, 1, x + d * (w / 2 - 1.4), y, 1), L, { tone: 0.3 }); };
const throne = (p, x, y, s) => { p.paint(flat(x - 7 * s, y - 24 * s, 14 * s, 15 * s), R, { tone: -0.2, detail: (u, v) => (mod(u, 5) < 0.8 || mod(v, 5) < 0.8 ? 1 : 0) }).paint(flat(x - 8 * s, y - 10 * s, 16 * s, 3 * s), G, { tone: 0.8 }); for (const d of [-1, 1]) p.paint(flat(x + d * 7.4 * s - s, y - 26 * s, 2 * s, 26 * s), G, { tone: 0.6 }).paint(ellipse(x + d * 7.4 * s, y - 26 * s, 1.6 * s, 1.8 * s), G, { tone: 1.2 }); };
const wheel = (p, x, y, r) => { p.paint(ellipse(x, y, r, r), L, { tone: 0.6 }).paint(ellipse(x, y, r * 0.78, r * 0.78), B, { tone: 0.4 }); for (let k = 0; k < 4; k += 1) { const a = k * 0.785 + 0.2; p.paint(limb(x - Math.cos(a) * r * 0.8, y - Math.sin(a) * r * 0.8, r * 0.07, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.07), G, { tone: 0.7 }); } p.paint(ellipse(x, y, r * 0.2, r * 0.2), G, { tone: 1.2 }); };
const grape = (p, x, y, s = 1) => { for (const [dx, dy] of [[-1.6, 0], [0, 0], [1.6, 0], [-0.8, 1.6], [0.8, 1.6], [0, 3.2]]) p.paint(ellipse(x + dx * s, y + dy * s, 1.1 * s, 1.1 * s), INK.crown, { tone: 0.7 }); };
const reveal = (p, x, y, s, side = 1) => { p.paint(curve([[x, y], [x + 1 * s * side, y - 12 * s], [x + 6 * s * side, y - 17 * s], [x + 12 * s * side, y - 15 * s], [x + 15 * s * side, y]]), L, { tone: 0.6 }); for (let k = 1; k < 6; k += 1) p.line(C, 4, x + k * 2.3 * s * side, y - (13 + (k % 3)) * s, x + k * 2.3 * s * side, y - 1, 0.6); };

export const ASHURBANIPAL = {
  // 폐허가 된 언덕 아래, 조각난 점토판이 깔린 방
  asTablets() {
    const p = new Pixels(); p.paint(FULL, D, { tone: -1.4, detail: (x, y) => 2 - Math.hypot(x - 60, y - 44) / 26 + bricks(12, 6)(x, y) * 0.5 });
    p.paint(curve([[62, -2], [92, -2], [88, 14], [76, 20], [66, 12]]), INK.far, { tone: 1.6 }); for (let k = 0; k < 34; k += 1) p.dot(INK.cream, 4, 40 + Math.floor(noise(k, 1, 4) * 44), 16 + Math.floor(noise(k, 2, 4) * 48), 1, 1);
    shelves(p, 2, 20, 27, 4, { tone: -0.1 }); shelves(p, 78, 30, 20, 3, { tone: -0.3, seed: 4 });
    p.paint(flat(0, 66, SIZE, 30), D, { tone: -0.7, detail: (x, y) => 1.2 - Math.hypot(x - 52, y - 80) / 30 });
    for (let i = 0; i < 46; i += 1) { const [x, y] = [noise(i, 1, 9) * 96, 68 + noise(i, 2, 9) * 28]; clay(p, x, y, 5 + noise(i, 3, 9) * 5, 4 + noise(i, 4, 9) * 3, { tone: 0.2 + noise(i, 5, 9) * 0.8, turn: noise(i, 6, 9) * 2 - 1, broken: i % 2 === 0 }); }
    man(p, 50, 88, 2, C, { band: A, trim: A, beard: W, hair: INK.silver, long: 3, look: 0.8, left: [-7, -13], right: [5.6, -13] }); clay(p, 63, 62, 11, 13, { tone: 1.1 }); lamp(p, 34, 66); folk(p, 78, 92, 1.4, INK.water, { look: -0.8, left: [-3, -13], right: [1, -13] }); clay(p, 73.6, 73, 6, 7, { tone: 0.9, broken: true });
    return p;
  },
  // 스승 앞에서 점토판을 누르는 왕자
  asSchool() {
    const p = hall(50, 46, { tone: 0.2, relief: null }); shelves(p, 3, 22, 26, 3); shelves(p, 68, 22, 26, 3, { seed: 5 });
    p.paint(shape([[37, 24], [59, 24], [59, 48], [37, 48]], { round: 0 }), INK.far, { tone: 1 }); tower(p, 48, 48, 0.42);
    sage(p, 26, 84, 1.8, INK.night, { look: 0.8, right: [7.6, -14] }); table(p, 58, 92, 30, 13); man(p, 60, 82, 1.45, A, { band: G, beard: null, look: -0.8, sit: false, left: [-4, -11], right: [2.6, -11] }); table(p, 58, 94, 32, 13); clay(p, 55, 76.6, 11, 6, { tone: 1 }); p.paint(limb(58, 74, 0.6, 62, 66, 0.9), INK.bamboo, { tone: 1.4 }); clay(p, 70, 78, 6, 5); sage(p, 86, 90, 1.7, INK.crown, { look: -0.8, pose: 'fold', beard: H });
    p.paint(limb(8, 94, 0.9, 12, 62, 0.9), L, { tone: 0.8 }).line(C, 3, 8, 94, 12, 62, 0.5);
    return p;
  },
  // 두 아들에게 왕좌를 나누어 주는 날
  asOath() {
    const p = hall(48, 40, { tone: 0.4, relief: 'guard', rug: R }); throne(p, 48, 74, 1.35); king(p, 48, 70, 1.5, { ink: R, sit: true, beard: Z, hair: Z, look: 0, pose: 'open' });
    man(p, 27, 82, 1.6, A, { look: 0.8, beard: null, right: [4.4, -21], band: G }); brother(p, 70, 83, 1.65, { look: -0.8, left: [-4.4, -21], long: 1 });
    for (const [x, ink] of [[7, INK.crown], [89, F]]) man(p, x, 92, 1.7, ink, { look: x < 40 ? 0.8 : -0.8, [x < 40 ? 'right' : 'left']: [x < 40 ? 4.6 : -4.6, -21] });
    for (const [x, ink] of [[18, V], [36, L], [58, INK.water], [78, INK.terracotta]]) man(p, x, 104, 1.5, ink, { back: true, right: [5, -22] });
    return p;
  },
  // 올케에게 온 숙제 편지
  asLetter() {
    const p = hall(44, 46, { tone: 0.3, relief: 'tree' }); p.paint(shape([[4, 24], [24, 24], [24, 52], [4, 52]], { round: 0 }), INK.far, { tone: 1.2 }); palm(p, 12, 54, 0.6); p.paint(flat(2, 52, 24, 3), D, { tone: 1 });
    p.paint(flat(50, 66, 44, 6), R, { tone: 0.5 }); for (const x of [53, 90]) p.paint(limb(x, 72, 1.6, x, 88, 1.4), G, { tone: 0.7 }); p.paint(ellipse(88, 62, 8, 6), INK.crown, { tone: 0.6 });
    lady(p, 66, 86, 1.8, R, { crown: true, skin: INK.pale, look: -0.8, reach: [-6, -13] }); clay(p, 53, 62, 9, 11, { tone: 1.1 }); lady(p, 26, 90, 1.85, F, { look: 0.8, reach: [7.4, -15] }); p.paint(limb(40, 60, 0.7, 45, 54, 0.6), INK.bamboo, { tone: 1.4 });
    table(p, 84, 94, 22, 9); for (const [x, h] of [[77, 5], [83, 7], [90, 4]]) clay(p, x, 85 - h / 2, 5, h);
    return p;
  },
  // 손자의 어깨를 짚은 할머니와 무릎 꿇은 신하들
  asGrandmother() {
    const p = hall(48, 44, { tone: -0.1, relief: 'guard', rug: INK.crown }); lamp(p, 12, 48); lamp(p, 84, 48);
    man(p, 58, 80, 1.75, A, { band: G, look: -0.4, pose: 'fold', long: 1 }); lady(p, 38, 82, 1.9, INK.crown, { crown: true, veil: R, look: 0.6, reach: [6.6, -14.4] });
    for (const [x, ink, side] of [[14, V, 1], [82, INK.terracotta, -1], [30, L, 1], [68, INK.water, -1]]) kneeler(p, x, x < 20 || x > 80 ? 90 : 96, 1.6, ink, { side, skin: T });
    return p;
  },
  // 사람이 지나지 못하게 우거진 갈대밭
  asReeds() {
    const p = dusk(); sun(p, 24, 34, 8); ridge(p, INK.far, 50, 8, 3, -0.2); waves(p, INK.water, 50, 0.2); reeds(p, span(2, 96, 5), 60, 24, -0.8, 2); field(p, 62, F, -0.2);
    beast(lion, p, 66, 74, 0.44); reeds(p, span(38, 96, 4), 78, 18, 0, 5); for (const [x, y] of [[80, 66], [84, 66], [49, 72], [52, 72]]) p.paint(ellipse(x, y, 0.9, 0.9), Y, { tone: 2, edge: false });
    ox(p, 42, 74, 0.85, L); folk(p, 12, 92, 1.7, INK.hide, { look: 0.8, skin: U, robe: false, legs: U, right: [6, -13] }); p.paint(limb(22, 94, 0.8, 23, 54, 0.8), L, { tone: 0.8 }); folk(p, 33, 96, 1.15, INK.terracotta, { look: 0.8, pose: 'fold' }); reeds(p, span(62, 98, 4), 98, 26, 0.6, 8);
    return p;
  },
  // 쓰러진 사자들 위에 포도주를 붓는 왕
  asLibation() {
    const p = dusk(); sun(p, 80, 30, 7); rampart(p, 54, 18, { tone: -0.3, towers: [14, 40], to: 52 }); field(p, 54, INK.sand, -0.1); palm(p, 88, 60, 0.8);
    const lying = (x, y, s, mane) => { p.paint(curve([[x - 15 * s, y], [x - 15 * s, y - 6 * s], [x - 6 * s, y - 9 * s], [x + 8 * s, y - 8 * s], [x + 12 * s, y]]), INK.lion, { tone: 0.2 }).paint(limb(x - 10 * s, y - 1, 1.5 * s, x - 18 * s, y, 1.2 * s), INK.lion, { tone: 0 }).paint(limb(x + 5 * s, y - 1, 1.6 * s, x + 16 * s, y + 1, 1.3 * s), INK.lion, { tone: 0.4 }); p.paint(ellipse(x + 11 * s, y - 5 * s, 6 * s, 5.4 * s), mane, { tone: 0.5, detail: (a, b) => (mod(a + b * 0.6, 2) < 0.7 ? -0.8 : 0.3) }).paint(ellipse(x + 15 * s, y - 3.4 * s, 4 * s, 3.2 * s), INK.lion, { tone: 0.6 }).line(B, 1, x + 14 * s, y - 4.6 * s, x + 17 * s, y - 4.2 * s, 0.6).paint(ellipse(x + 18.6 * s, y - 3 * s, 0.8 * s, 0.8 * s), B, { tone: 0.6 }); };
    table(p, 88, 66, 12, 10); flame(p, 88, 56, 0.6); lying(66, 76, 1, INK.horse); lying(64, 92, 1.3, B); king(p, 32, 88, 2.05, { look: 0.8, right: [8.8, -13.6], left: [-4, -12] }); goblet(p, 51, 62, 1.1); p.paint(limb(53, 60, 0.7, 60, 76, 0.5), R, { tone: 0.6 }); p.paint(curve([[14, 92], [10, 70], [16, 46], [18, 46], [13, 70], [17, 92]]), L, { tone: 0.8 });
    return p;
  },
  // 쇠사슬 풀린 네코
  asNecho() {
    const p = hall(44, 44, { tone: 0.3, relief: 'guard', rug: INK.kemet }); throne(p, 22, 78, 1.35); king(p, 22, 75, 1.55, { sit: true, look: 0.8, right: [6.8, -12] });
    man(p, 58, 86, 1.9, W, { cap: 'none', beard: null, look: -0.8, pose: 'open', trim: G, hair: B }); for (const [x, k] of [[-4, 0], [4, 1]]) p.paint(limb(58 + x * 1.9, 66, 1.4, 58 + x * 1.9 + 2, 68, 1.3), G, { tone: 1.2 }); p.paint(limb(51, 58, 1, 65, 58, 1), G, { tone: 1.2 });
    for (let k = 0; k < 7; k += 1) p.paint(ellipse(40 + k * 3, 92 + (k % 2), 1.8, 1.2), Z, { tone: 0.6 }); soldier(p, 84, 88, 1.75, { spear: true, look: -0.8 }); p.paint(ellipse(40, 80, 3.4, 1.4), G, { tone: 1.2 });
    return p;
  },
  // 테베에서 뽑아 가는 오벨리스크
  asObelisks() {
    const p = daylight(); ridge(p, INK.sand, 48, 12, 6, 0); sun(p, 50, 13, 6); field(p, 54, INK.sand, 0.2); 
    for (const x of [4, 74]) p.paint(shape([[x + 2, 14], [x + 18, 14], [x + 22, 62], [x - 2, 62]], { round: 0 }), INK.sand, { tone: 0.3, detail: (u, v) => (mod(v, 7) < 0.7 ? -0.8 : noise(Math.floor(u / 2), Math.floor(v / 3), 3) > 0.72 ? -0.8 : 0.1) }).paint(flat(x, 11, 20, 4), INK.sand, { tone: 0.9 }); p.paint(flat(22, 30, 54, 32), INK.sand, { tone: -0.2 }).paint(flat(40, 38, 16, 24), B, { tone: 0.6 });
    p.paint(shape([[30, 64], [31.4, 12], [33.5, 6], [35.6, 12], [37, 64]], { round: 0 }), G, { tone: 0.9, detail: (u, v) => (noise(Math.floor(u), Math.floor(v / 2), 7) > 0.66 ? -1.2 : 0.2) });
    folk(p, 62, 78, 1.25, W, { look: -0.8, pose: 'fold' }); tears(p, 62, 78, 1.25); folk(p, 73, 79, 0.95, C, { look: -0.8, left: [-4, -10] }); eunuch(p, 88, 80, 1.3, R, { look: -0.8 });
    p.paint(shape([[42, 86], [94, 78], [98, 84], [44, 94]], { round: 0 }), G, { tone: 0.8, detail: (u, v) => (noise(Math.floor(u / 2), Math.floor(v), 7) > 0.66 ? -1.2 : 0.2) }).paint(shape([[42, 86], [36, 91], [44, 94]], { round: 0 }), G, { tone: 1.4 });
    for (const x of [50, 64, 78]) p.paint(ellipse(x, 95 - (x - 50) * 0.18, 2.6, 2.6), L, { tone: 0.4 }); p.line(C, 3, 38, 90, 8, 79, 1);
    soldier(p, 28, 92, 1.5, { look: -0.8, left: [-6, -11], right: [-2, -11] }); soldier(p, 12, 94, 1.55, { look: -0.8, left: [-6, -11], right: [-2, -11] });
    return p;
  },
  // 물가에 내린 티로스의 왕자
  asTyre() {
    const p = daylight(); waves(p, INK.sea, 40, 0.2); p.paint(curve([[60, 42], [66, 34], [92, 34], [98, 42]]), N, { tone: 0.2 }); rampart(p, 37, 9, { from: 66, to: 94, ink: INK.sand, towers: [72, 88] }); ship(p, 'trireme', INK.canaan, 74, 62, 0.42);
    p.paint(curve([[0, 60], [30, 58], [60, 66], [98, 74], [98, 98], [0, 98]]), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 });
    king(p, 24, 88, 1.95, { look: 0.8, right: [7.6, -13] }); man(p, 56, 90, 1.6, INK.canaan, { beard: null, look: -0.8, band: G, left: [-6.8, -15], right: [6.6, -15], stride: 1.5 }); p.line(W, 4, 46, 60, 48, 56, 0.8).line(W, 4, 66, 58, 64, 54, 0.8); lady(p, 78, 92, 1.5, R, { veil: INK.canaan, look: -0.8 }); lady(p, 90, 95, 1.35, INK.water, { veil: W, look: -0.8 }); soldier(p, 7, 90, 1.55, { spear: true, look: 0.8 });
    return p;
  },
  // 꿈을 꾸는 기게스 곁에 선 신
  asGyges() {
    const p = starry(); p.paint(curve([[20, 62], [12, 40], [20, 14], [46, 4], [74, 8], [90, 28], [86, 54], [70, 64]]), INK.night, { tone: 1.6, edge: false, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 1.4 });
    p.paint(ellipse(50, 28, 15, 15), G, { tone: 0.8 }).paint(ellipse(50, 28, 12, 12), INK.night, { tone: 1.2 }); for (const side of [-1, 1]) p.paint(curve([[50 + side * 13, 24], [50 + side * 34, 18], [50 + side * 40, 24], [50 + side * 36, 32], [50 + side * 14, 34]]), G, { tone: 0.9, detail: (x) => (mod(x, 3) < 0.8 ? -1.2 : 0.3) }); p.paint(curve([[42, 40], [58, 40], [62, 56], [50, 53], [38, 56]]), G, { tone: 0.7, detail: (x) => (mod(x, 3) < 0.8 ? -1.2 : 0.3) });
    man(p, 50, 50, 1.25, A, { cap: 'tiara', trim: G, look: 0, pose: 'raise', long: 2 });
    p.paint(flat(0, 72, SIZE, 24), INK.lydia, { tone: -1.2 }); p.paint(shape([[10, 74], [86, 74], [92, 92], [4, 92]], { round: 0.2 }), R, { tone: 0 }); p.paint(ellipse(24, 74, 13, 6), W, { tone: 0.5 }); sleeper(p, 24, 70, 7.6, { hat: INK.ginger, beard: INK.ginger, skin: INK.pale }); p.paint(curve([[30, 72], [50, 66], [78, 70], [88, 82], [88, 92], [28, 92]]), INK.lydia, { tone: 0.4, detail: (x, y) => (Math.abs(mod(x, 12) - 6) + Math.abs(mod(y, 9) - 4.5) < 2.4 ? -1.5 : 0) });
    return p;
  },
  // 두 손을 벌린 우알리와 어린 왕자
  asMannai() {
    const p = gloom(); ridge(p, INK.far, 44, 22, 5, 0); ridge(p, INK.mannai, 56, 14, 8, -0.4); mudWall(p, 58, 16, { ink: N, from: 46, towers: [58, 84] }); smoke(p, 72, 42, 0.8); field(p, 58, INK.grass, -0.2);
    for (const [x, y, c] of [[82, 68, INK.ginger], [80, 82, INK.horse]]) { horseBody(p, x, y, 0.95, c); horseHead(p, x, y, 0.95, c); }
    king(p, 20, 86, 1.9, { look: 0.8, pose: 'fold' }); man(p, 52, 88, 1.75, INK.mannai, { look: -0.8, pose: 'open', trim: INK.hide, band: G, long: 0.6 }); folk(p, 72, 95, 1.15, INK.mannai, { look: -0.8, pose: 'fold' }); tears(p, 72, 95, 1.15);
    soldier(p, 4, 90, 1.5, { spear: true, look: 0.8 });
    return p;
  },
  // 굶주린 엘람 사람들에게 내어 준 곡식
  asGrain() {
    const p = daylight(); sun(p, 82, 14, 6); rampart(p, 56, 22, { towers: [12, 50], to: 62, gate: 31 }); field(p, 56, INK.sand, 0.1);
    p.paint(curve([[4, 84], [12, 68], [22, 62], [34, 70], [42, 84]]), INK.bamboo, { tone: 0.8, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 3) > 0.6 ? -0.8 : 0.4) }); for (const [x, y] of [[48, 82], [54, 86]]) p.paint(curve([[x - 5, y], [x - 5, y - 8], [x, y - 11], [x + 5, y - 8], [x + 5, y]]), C, { tone: 0.2 }).paint(limb(x - 2, y - 10, 0.8, x + 2, y - 10, 0.8), L, { tone: 0.6 });
    man(p, 24, 92, 1.75, A, { look: 0.8, right: [7.4, -13] }); p.paint(ellipse(38, 70, 4, 2.4), G, { tone: 0.8 }).paint(ellipse(38, 69, 3.2, 1.4), INK.bamboo, { tone: 1.3 }); elam(p, 62, 92, 1.65, E, { look: -0.8, left: [-6.8, -13], right: [-2, -12] }); elam(p, 78, 90, 1.5, INK.jujube, { look: -0.8, pose: 'fold', band: G }); folk(p, 90, 94, 1.1, E, { look: -0.8, left: [-5, -14], skin: U }); eunuch(p, 8, 95, 1.45, INK.crown, { look: 0.8, pose: 'fold' }); clay(p, 9, 80, 5, 6);
    return p;
  },
  // 왕의 발을 붙잡은 엘람의 왕자들
  asExiles() {
    const p = hall(30, 44, { tone: 0.1, relief: 'guard', rug: E }); throne(p, 20, 78, 1.35); king(p, 20, 75, 1.55, { sit: true, look: 0.8, right: [5, -11] }); elam(p, 60, 78, 1.5, INK.jujube, { look: -0.8, pose: 'open', band: G }); prostrate(p, 48, 94, 1.5, E, { side: -1 }); elam(p, 77, 84, 1.6, INK.water, { look: -0.8, pose: 'fold' });
    elam(p, 90, 92, 1.55, INK.leather, { look: -0.8, band: R }); p.paint(curve([[70, 96], [66, 78], [70, 58], [72, 58], [69, 78], [73, 96]]), L, { tone: 0.8 }); folk(p, 74, 97, 1.05, E, { look: -0.8, left: [-4, -13], skin: U });
    return p;
  },
  // 활과 칼을 든 별의 여신
  asArbela() {
    const p = starry(); for (let k = 0; k < 16; k += 1) { const a = k * Math.PI / 8; const r = k % 2 ? 30 : 42; p.paint(limb(54 + Math.cos(a) * 14, 34 + Math.sin(a) * 14, 2.6, 54 + Math.cos(a) * r, 34 + Math.sin(a) * r, 0.5), INK.dawn, { tone: 0.8, edge: false }); } p.paint(ellipse(54, 34, 21, 25), INK.dawn, { tone: 1.8, edge: false });
    for (const side of [-1, 1]) { p.paint(limb(54 + side * 5, 40, 2, 54 + side * 13, 18, 2.4), G, { tone: 0.6 }); for (const d of [-1.6, 1.6]) p.paint(ellipse(54 + side * 14 + d, 14, 1, 3, side * 16), W, { tone: 0.8 }); }
    beast(lioness, p, 56, 73, 0.5, false); lady(p, 54, 61, 1.8, R, { crown: true, look: -0.6, reach: [-7.4, -16] }); p.paint(curve([[40, 46], [34, 32], [39, 14], [41, 15], [37, 32], [42, 45]]), G, { tone: 1 }).line(W, 4, 41, 15, 41, 45, 0.5); p.paint(shape([[66, 40], [68, 38], [82, 18], [83, 14], [79, 16]], { round: 0.2 }), INK.steel, { tone: 1 });
    p.paint(flat(0, 74, SIZE, 22), N, { tone: -0.7, detail: (x, y) => (mod(x + (y > 84 ? 10 : 0), 20) < 0.7 || mod(y - 74, 10) < 0.7 ? -0.9 : 0.9 - Math.abs(x - 54) / 46) }); kneeler(p, 18, 90, 1.8, A, { side: 1, hat: G, skin: T }); lamp(p, 32, 66); folk(p, 84, 93, 1.65, INK.night, { look: -0.8, left: [-6, -15], right: [6, -15] });
    return p;
  },
  // 포도 덩굴 아래의 잔치. 새들이 앉지 않는 나무 하나
  asGarden() {
    const p = daylight(); field(p, 50, INK.grass, 0.1); palm(p, 10, 58, 1); palm(p, 88, 58, 0.95); for (const [x, y] of [[26, 26], [30, 22], [78, 20]]) p.line(B, 2, x - 2, y - 1, x, y, 0.6).line(B, 2, x, y, x + 2, y - 1, 0.6);
    // 멀리 가지에 매단 것
    p.line(L, 1, 4, 24, 3, 34, 0.6).paint(ellipse(3.4, 37, 2.6, 3.2), B, { tone: 0.8 });
    for (const x of [26, 76]) p.paint(limb(x, 66, 1.2, x + 1, 22, 1), L, { tone: 0.5 }); p.paint(curve([[22, 24], [36, 14], [52, 12], [68, 14], [82, 24], [66, 20], [52, 19], [38, 20]]), F, { tone: 0.4 }); for (let k = 0; k < 15; k += 1) p.paint(ellipse(24 + k * 4, 21 - Math.sin(k / 14 * Math.PI) * 6, 3, 2.4, k * 40), F, { tone: 0.6 + (k % 3) * 0.2 }); for (const x of [32, 42, 53, 63, 72]) grape(p, x, 21, 0.9);
    p.paint(flat(26, 62, 48, 5), G, { tone: 0.6 }).paint(flat(27, 57, 46, 5), R, { tone: 0.5 }); for (const x of [29, 71]) p.paint(limb(x, 67, 1.6, x, 82, 1.4), G, { tone: 0.7 }); recliner(p, 46, 60, 1.5, A, { hat: H, skin: T }); bristle(p, 41.8, 65.6, 1.5, H, 1.8); p.paint(limb(36, 31.4, 1.1, 47.4, 31.4, 1.1), G, { tone: 1.1 });
    throne(p, 74, 86, 0.95); lady(p, 70, 86, 1.45, R, { crown: true, skin: INK.pale, look: -0.8, reach: [-5.4, -14] }); goblet(p, 62, 65, 0.7); table(p, 50, 88, 14, 14); for (const [x, c] of [[46, R], [50, Y], [54, INK.crown]]) p.paint(ellipse(x, 72.6, 1.8, 1.7), c, { tone: 0.8 });
    folk(p, 14, 90, 1.5, W, { look: 0.8, beard: null, right: [3, -13] }); reveal(p, 18, 78, 0.8, 1); lady(p, 90, 92, 1.45, INK.water, { look: -0.8, reach: [-5, -19] }); p.paint(ellipse(82, 60, 4, 5.4, -20), W, { tone: 0.8 });
    return p;
  },
  // 노래꾼을 앞세우고 니네베로 들어오는 행렬
  asParade() {
    const p = daylight(); tower(p, 80, 52, 0.75, { tone: -0.2 }); rampart(p, 62, 28, { towers: [20, 58], gate: 39 }); field(p, 62, INK.sand, 0.1);
    for (const x of [8, 26, 52, 70, 88]) folk(p, x, 36, 0.75, [V, R, F, C, INK.crown][x % 5], { pose: 'raise' });
    man(p, 74, 88, 1.7, INK.hide, { cap: 'none', trim: L, look: -0.8, pose: 'fold', legs: T }); p.line(C, 3, 67, 71, 58, 78, 0.9); p.paint(limb(70, 60, 0.5, 74, 66, 0.5), C, { tone: 0.6 }).paint(limb(78, 60, 0.5, 74, 66, 0.5), C, { tone: 0.6 }).paint(curve([[70.6, 66], [77.4, 66], [78.6, 73], [74, 76], [69.4, 73]]), L, { tone: 0.3 });
    soldier(p, 53, 90, 1.65, { look: -0.8, right: [6, -10] }); folk(p, 34, 90, 1.55, V, { look: -0.8, left: [-4, -11] }); reveal(p, 33, 82, 0.85, -1); folk(p, 8, 94, 1.5, INK.hide, { look: 0.8, right: [2.6, -12] }); p.paint(ellipse(12, 77, 4.6, 5), R, { tone: 0.5 }).paint(ellipse(12, 77, 3.4, 3.8), C, { tone: 0.6 }); soldier(p, 91, 92, 1.65, { spear: true, look: -0.8 });
    return p;
  },
  // 닫힌 바빌론의 성문과 돌아서는 사신
  asBrothers() {
    const p = gloom(); tower(p, 18, 44, 0.8, { tone: -0.4 }); rampart(p, 68, 34, { towers: [26, 74], gate: 50, shut: true, ink: V, tone: -0.1 }); for (const [x, y] of [[8, 46], [90, 46]]) p.paint(ellipse(x, y, 3, 2), G, { tone: 0.9 }).paint(limb(x - 3, y + 3, 0.8, x + 3, y + 3, 0.8), G, { tone: 0.8 });
    brother(p, 50, 37, 0.9, { pose: 'open' }); soldier(p, 34, 40, 0.75, { spear: true }); soldier(p, 66, 40, 0.75, { spear: true }); field(p, 68, INK.sand, -0.2);
    eunuch(p, 32, 92, 1.75, A, { look: 0.8, right: [6, -16] }); clay(p, 44, 63, 6, 7); horseBody(p, 74, 90, 1.25, INK.horse, { saddle: A }); horseHead(p, 74, 90, 1.25, INK.horse); soldier(p, 56, 94, 1.55, { back: true, right: [5.4, -12] });
    return p;
  },
  // 두 형제 사이를 오간 누이
  asSister() {
    const p = hall(48, 42, { tone: 0, relief: 'tree', rug: V }); lamp(p, 8, 50); lamp(p, 90, 50); throne(p, 74, 80, 1.4); brother(p, 74, 77, 1.6, { sit: true, look: -0.8, pose: 'fold' });
    lady(p, 38, 88, 2, F, { look: 0.8, reach: [8, -16] }); for (const [x, y, h] of [[8, 94, 12], [16, 96, 9]]) p.paint(curve([[x - 4, y], [x - 5, y - h * 0.6], [x - 2, y - h], [x + 2, y - h], [x + 5, y - h * 0.6], [x + 4, y]]), INK.terracotta, { tone: 0.4 }).paint(ellipse(x, y - h, 2.4, 1), B, { tone: 0.6 });
    return p;
  },
  // 글이 적힌 달
  asMoon() {
    const p = starry(); moon(p, 58, 32, 25); for (let r = 0; r < 7; r += 1) for (let k = -6; k <= 6; k += 1) { const [x, y] = [58 + k * 3.2, 16 + r * 5.2]; if (Math.hypot(x - 58, y - 32) < 21 && noise(k, r, 8) > 0.25) { p.paint(limb(x, y - 1, 0.7, x + (noise(k, r, 9) > 0.5 ? 1.6 : 0), y + 1.4, 0.3), INK.leather, { tone: 0.2, edge: false }); } }
    ridge(p, INK.night, 72, 6, 4, -1.2); tower(p, 86, 74, 0.55, { tone: -1.6 }); p.paint(flat(0, 74, SIZE, 22), D, { tone: -0.9, detail: bricks(12, 7) }); folk(p, 24, 90, 1.9, INK.crown, { look: 0.8, right: [7, -20], left: [-6, -14] }); sage(p, 72, 92, 1.7, INK.night, { look: -0.8, pose: 'fold' }); lamp(p, 48, 72);
    return p;
  },
  // 수염으로 발 앞을 쓰는 탐마리투
  asBeard() {
    const p = hall(34, 46, { tone: 0.2, relief: 'guard', rug: R }); throne(p, 22, 78, 1.4); king(p, 22, 75, 1.6, { sit: true, look: 0.8, pose: 'rest' }); prostrate(p, 56, 90, 1.75, L, { side: -1 }); p.paint(curve([[41, 86], [44, 90], [38, 93], [32, 93], [36, 89]]), H, { tone: 0.6 });
    elam(p, 74, 82, 1.45, E, { look: -0.8, pose: 'open' }); elam(p, 88, 86, 1.5, INK.night, { look: -0.8, pose: 'fold', band: G }); eunuch(p, 6, 92, 1.6, INK.crown, { look: 0.8, pose: 'fold' }); prostrate(p, 82, 97, 1.2, E, { side: -1 });
    return p;
  },
  // 바빌론의 불
  asFire() {
    const p = sky2(R); tower(p, 22, 58, 0.9, { tone: -1 }); rampart(p, 72, 26, { tone: -0.9, towers: [44, 88] }); for (const [x, y, s] of [[10, 50, 1.2], [34, 48, 1.4], [60, 50, 1.8], [76, 46, 1.4]]) { smoke(p, x, y - 14, s * 0.8, -1.2); flame(p, x, y, s); }
    p.paint(flat(0, 72, SIZE, 24), D, { tone: -0.8, detail: (x, y) => 1.4 - Math.hypot(x - 56, (y - 72) * 1.4) / 30 }); brother(p, 54, 86, 1.8, { look: -0.4, pose: 'open', tone: 0.1 }); for (const [x, y, s] of [[34, 88, 1.5], [74, 88, 1.6], [90, 92, 1.3], [16, 94, 1.3]]) flame(p, x, y, s);
    return p;
  },
  // 씻어 내는 바빌론의 거리
  asStreets() {
    const p = gloom(); tower(p, 48, 48, 0.7, { tone: -0.3 }); rampart(p, 66, 20, { tone: -0.3 }); for (const [x, w, h] of [[0, 28, 34], [70, 28, 38]]) p.paint(flat(x, 66 - h, w, h), D, { tone: -0.1, detail: bricks() }).paint(flat(x + w * 0.4, 52, 7, 14), B, { tone: 0.4 }).paint(flat(x + 4, 40, 4, 5), B, { tone: 0.4 }); p.paint(flat(0, 64, SIZE, 32), N, { tone: -0.2, detail: bricks(14, 7) });
    p.paint(curve([[34, 96], [44, 84], [66, 80], [82, 86], [78, 96]]), INK.water, { tone: 0.8, edge: false }); lady(p, 24, 88, 1.8, V, { look: 0.8 }); folk(p, 66, 86, 1.6, C, { look: -0.8, right: [2, -10], left: [-6, -9] }); p.paint(shape([[52, 70], [59, 72], [56, 80], [50, 78]], { round: 0.3 }), L, { tone: 0.6 }).paint(limb(52, 74, 1.2, 46, 86, 2), INK.water, { tone: 1.2 }); lady(p, 86, 92, 1.5, D, { veil: INK.terracotta, look: -0.8, reach: [-4, -12] }); folk(p, 74, 95, 1, W, { look: -0.8 }); lamp(p, 8, 72);
    return p;
  },
  // 수사의 왕좌에 앉았다 내려온 왕
  asTammaritu() {
    const p = hall(48, 40, { tone: 0.1, relief: 'tree' }); throne(p, 48, 72, 1.5); p.paint(limb(40, 56, 1, 57, 54, 1), G, { tone: 1 }); elam(p, 50, 90, 1.85, INK.jujube, { look: 0.8, crown: true, left: [-7, -11], right: [7, -11] }); soldier(p, 30, 92, 1.75, { look: 0.8, right: [5.4, -12] }); soldier(p, 71, 92, 1.75, { look: -0.8, left: [-5.4, -12] });
    p.paint(shape([[2, 24], [16, 24], [16, 56], [2, 56]], { round: 0 }), INK.dawn, { tone: 0.8 }); smoke(p, 9, 48, 0.6); for (const [x, y, c] of [[84, 94, G], [90, 92, INK.silver], [88, 87, G]]) p.paint(ellipse(x, y, 5, 4), c, { tone: 0.8 });
    return p;
  },
  // 허물어지는 수사의 신전 탑
  asSusa() {
    const p = sky2(INK.dawn); ridge(p, INK.far, 50, 10, 6, -0.6); tower(p, 34, 66, 1.05, { tone: -0.1, steps: 3, blue: true }); for (const x of [26, 40]) p.paint(curve([[x, 38], [x - 2, 32], [x + 1, 27], [x + 3, 32], [x + 3, 38]]), G, { tone: 1.2 }); smoke(p, 74, 44, 1.1); flame(p, 74, 56, 1.3); flame(p, 88, 58, 1); p.paint(ellipse(82, 58, 14, 5), F, { tone: -1 });
    field(p, 66, INK.sand, -0.3); stones(p, 52, 74, 12, 7, 5, INK.water); cart(p, 26, 88, 0.95); for (const [x, c] of [[18, G], [26, INK.silver], [34, N]]) man(p, x, 80, 0.85, c, { cap: 'cone', band: c, trim: c, beard: c, hair: c, skin: c, boots: c, pose: 'fold' }); ox(p, 58, 90, 0.85, L);
    soldier(p, 78, 90, 1.65, { look: -0.8, left: [-5, -14] }); elam(p, 90, 95, 1.5, W, { look: -0.8, pose: 'fold', beard: null }); tears(p, 90, 95, 1.5); soldier(p, 7, 94, 1.5, { look: 0.8, right: [5, -13] });
    return p;
  },
  // 우루크로 돌아온 여신
  asNanaya() {
    const p = daylight(); sun(p, 14, 14, 6); tower(p, 74, 52, 0.95); field(p, 52, INK.grass, 0.1); palm(p, 8, 60, 0.9); palm(p, 94, 62, 0.85); p.paint(curve([[0, 74], [40, 66], [98, 64], [98, 98], [0, 98]]), INK.sand, { tone: 0.3 });
    p.paint(flat(26, 71, 44, 3), L, { tone: 0.8 }); p.paint(flat(38, 62, 20, 9), G, { tone: 0.8, detail: (x) => (mod(x, 4) < 0.8 ? -1 : 0.2) }); lady(p, 48, 63, 1.5, G, { crown: true, skin: G, hair: G, look: 0, reach: null });
    for (const x of [24, 38, 58, 72]) man(p, x, 91 + (x % 3), 1.35, [W, C, W, C][Math.floor(x / 20)], { band: V, trim: V, look: 0.8, left: [-3.4, -15], right: [3.4, -15] }); lady(p, 88, 95, 1.4, R, { veil: INK.crown, look: -0.8, reach: [-6, -19] }); folk(p, 8, 96, 1.15, V, { look: 0.8, pose: 'raise' }); for (const [x, y] of [[18, 96], [50, 96], [80, 97]]) p.paint(ellipse(x, y, 2, 1.2), F, { tone: 0.8 }).paint(ellipse(x + 1, y - 1, 1, 1), R, { tone: 1 });
    return p;
  },
  // 물이 모자란 사막의 행군
  asDesert() {
    const p = sky2(INK.dawn, 0.8); sun(p, 70, 20, 9); for (const [y, tone, s] of [[46, 0.4, 3], [56, 0.1, 6], [66, 0.4, 8]]) p.paint({ box: FULL.box, at: (x, v) => (v > y - Math.sin((x + s * 20) / 15) * 5 ? [0, 0, 1] : null) }, INK.sand, { tone, detail: (x, v) => Math.sin((x + s * 20) / 15) * 0.6 + (mod(v + Math.sin(x / 5), 4) < 0.7 ? -0.5 : 0) });
    for (let k = 0; k < 8; k += 1) soldier(p, 44 + k * 7, 60 + Math.sin(k) * 1.4, 0.55, { spear: true }); camel(p, 72, 82, 1.35, { load: R, coat: INK.sand }); soldier(p, 20, 92, 1.8, { look: 0.8, right: [6.8, -12.6], left: [2, -10] }); p.paint(curve([[28, 78], [27, 70], [33, 66], [39, 70], [39, 78]]), L, { tone: 0.5 }).paint(limb(37, 68, 1.4, 41, 64, 1), L, { tone: 0.8 }); p.paint(ellipse(45, 66, 0.9, 1.5), INK.water, { tone: 1.6 }); soldier(p, 52, 94, 1.65, { look: -0.8, left: [-3, -16.6], right: [1, -14] }); goblet(p, 48, 70, 0.7); soldier(p, 90, 96, 1.4, { look: -0.8, sit: false, pose: 'rest' });
    return p;
  },
  // 낙타가 넘치는 시장
  asCamels() {
    const p = daylight(); rampart(p, 50, 18, { towers: [14, 82], gate: 48 }); field(p, 50, INK.sand, 0.2); for (const [x, c] of [[0, R], [66, V]]) { for (const d of [2, 28]) p.paint(limb(x + d, 78, 0.9, x + d, 46, 0.9), L, { tone: 0.5 }); p.paint(shape([[x - 2, 50], [x + 4, 42], [x + 27, 42], [x + 33, 50]], { round: 0 }), c, { tone: 0.4, detail: (u) => (mod(u, 6) < 3 ? 1.6 : 0) }); }
    camel(p, 40, 70, 0.95, { load: null, coat: INK.sand }); camel(p, 62, 74, 1.05, { load: null, coat: C }); camel(p, 48, 86, 1.25, { load: null, coat: INK.xiongnu });
    for (const x of [6, 14, 22]) p.paint(curve([[x - 3, 86], [x - 4, 79], [x - 1.6, 74], [x + 1.6, 74], [x + 4, 79], [x + 3, 86]]), INK.terracotta, { tone: 0.5 }); man(p, 16, 95, 1.45, INK.leather, { look: 0.8, right: [6.6, -13] }); goblet(p, 27, 77, 0.8); folk(p, 32, 97, 1.3, INK.arab, { look: -0.8, pose: 'fold', skin: U, robe: true }); folk(p, 86, 94, 1.4, C, { look: -0.8, left: [-3, -12], right: [1, -12] }); clay(p, 80, 77, 7, 8, { tone: 1 }); man(p, 70, 97, 1.45, F, { look: 0.8 }); p.paint(limb(59, 86, 0.7, 62, 72, 0.5), F, { tone: 0.6 }); for (const d of [-3, 0, 3]) p.paint(ellipse(61 + d, 72, 2, 3, d * 10), F, { tone: 0.8 });
    return p;
  },
  // 네 왕이 끄는 수레
  asYoked() {
    const p = daylight(); tower(p, 82, 52, 0.7); rampart(p, 60, 22, { to: 66, towers: [12, 54], gate: 33 }); field(p, 60, N, 0.1);
    p.paint(flat(4, 58, 30, 17), INK.horse, { tone: 0.2, detail: (x, y) => (mod(x, 7) < 0.8 || mod(y, 6) < 0.8 ? 1.4 : 0) }).paint(flat(2, 56, 34, 3), G, { tone: 1 }); king(p, 18, 70, 1.6, { look: 0.8, right: [6, -12] }); p.paint(flat(4, 62, 30, 13), INK.horse, { tone: 0.2, detail: (x, y) => (mod(x, 7) < 0.8 || mod(y, 6) < 0.8 ? 1.4 : 0) }).paint(flat(2, 60, 34, 3), G, { tone: 1 }); wheel(p, 18, 80, 11); p.paint(limb(30, 74, 1.5, 94, 72, 1.3), L, { tone: 0.8 });
    elam(p, 50, 84, 1.45, INK.jujube, { look: 0.8, left: [-3, -11], right: [4, -10], crown: true }); man(p, 66, 84, 1.45, INK.hide, { cap: 'none', trim: C, look: 0.8, skin: U, right: [4, -10], left: [-3, -11] }); elam(p, 56, 94, 1.55, E, { look: 0.8, right: [4, -10], left: [-3, -11] }); elam(p, 78, 94, 1.55, INK.adobe, { look: 0.8, crown: true, right: [4, -10], left: [-3, -11], beard: Z });
    for (const [x, y] of [[50, 67], [66, 67], [56, 76], [78, 76]]) p.paint(limb(x - 6, y, 1, x + 6, y, 1), L, { tone: 1 }); soldier(p, 93, 90, 1.45, { look: -0.8, spear: true });
    return p;
  },
  // 점토판이 천장까지 쌓인 서고
  asLibrary() {
    const p = hall(50, 48, { tone: 0.3, relief: null, low: 62 }); shelves(p, 1, 16, 32, 4, { tone: 0.1 }); shelves(p, 64, 16, 31, 4, { tone: 0.1, seed: 6 }); shelves(p, 37, 22, 23, 3, { tone: 0.3, seed: 9 });
    king(p, 50, 90, 2.1, { look: -0.4, left: [-5.6, -13], right: [4, -12] }); clay(p, 37, 62, 10, 12, { tone: 1.2 }); sage(p, 82, 90, 1.7, INK.night, { look: -0.8, left: [-3, -12], right: [2, -12] }); for (const [x, h] of [[74, 6], [80, 7]]) clay(p, x, 70, 5, h, { tone: 0.9 });
    folk(p, 14, 92, 1.35, C, { look: 0.8, right: [2, -13], left: [-2, -13] }); for (let k = 0; k < 3; k += 1) clay(p, 14, 76 - k * 3.4, 9, 3.6, { tone: 0.6 + k * 0.2 }); for (const [x, y] of [[30, 94], [34, 92], [66, 95]]) p.paint(curve([[x - 5, y + 2], [x - 5, y - 5], [x + 5, y - 5], [x + 5, y + 2]]), L, { tone: 0.4, detail: (u) => (mod(u, 2.4) < 0.7 ? -1 : 0.2) }); lamp(p, 66, 66);
    return p;
  },
  // 다시 일어서는 암사자를 새기는 석공
  asCarver() {
    const p = new Pixels(); p.paint(FULL, D, { tone: -0.7, detail: (x, y) => 1 - Math.hypot(x - 52, y - 40) / 44 }); p.paint(flat(8, 8, 82, 54), N, { tone: 0.5, detail: (x, y) => 0.7 - Math.hypot(x - 52, y - 34) / 60 + (cloud(x, y, 5, 3) - 0.5) * 0.6 }); p.paint(flat(8, 8, 82, 3), N, { tone: 1.1 }).paint(flat(8, 56, 82, 4), N, { tone: 0.8 });
    // 앞발로 버티고 뒷다리를 끄는 암사자
    const S = (shapeOf, tone, detail) => p.paint(shapeOf, N, { tone, detail }); S(curve([[18, 52], [22, 44], [36, 38], [52, 32], [66, 26], [72, 32], [68, 42], [54, 48], [36, 54], [22, 56]]), 1.1); S(limb(26, 50, 3.4, 14, 54, 2), 0.9); S(limb(32, 52, 3, 20, 57, 1.6), 1.2); S(limb(62, 38, 3.6, 66, 48, 2.4), 1.3); S(limb(66, 48, 2.4, 70, 56, 2), 1.3); S(limb(56, 42, 3.2, 57, 56, 2), 0.9); S(limb(20, 48, 1, 9, 42, 0.8), 0.8);
    S(ellipse(75, 24, 7.4, 6.6), 1.4); S(curve([[78, 20], [86, 21], [87, 25], [80, 26]]), 1.6); S(curve([[78, 27], [84, 27], [82, 31], [77, 30]]), 1.2); S(ellipse(71, 18, 2.4, 2.8), 1.2); p.line(N, 0, 76, 21, 79, 21, 0.9).line(N, 0, 79, 26.4, 86, 26, 0.8); for (const [x, y] of [[40, 40], [48, 36], [30, 45]]) { p.paint(limb(x, y, 0.8, x - 6, y - 14, 0.7), N, { tone: 1.6 }).paint(ellipse(x - 6.4, y - 15, 1.6, 2.8, 24), N, { tone: 1.6 }); }
    p.paint(flat(0, 64, SIZE, 32), D, { tone: -0.3, detail: (x, y) => 0.8 - Math.hypot(x - 50, y - 78) / 50 }); stones(p, 62, 96, 10, 5, 3, N); man(p, 84, 98, 1.6, N, { band: A, trim: A, beard: Z, look: -0.8, left: [-6, -19], right: [5.6, -17], cap: 'band' }); p.paint(limb(74, 68, 0.9, 71, 60, 0.6), Z, { tone: 1 }).paint(limb(93, 71, 0.8, 93, 62, 0.8), L, { tone: 0.8 }).paint(ellipse(93, 61, 3, 2.2), L, { tone: 1 });
    king(p, 16, 98, 1.6, { look: 0.8, pose: 'fold' }); lamp(p, 44, 74);
    return p;
  },
  // 등불 앞에 홀로 앉은 늙은 왕
  asLament() {
    const p = hall(38, 62, { tone: -0.7, glow: 34, relief: 'hunt', night: true }); moon(p, 82, 36, 4.6); throne(p, 46, 82, 1.7); king(p, 46, 80, 1.9, { sit: true, look: -0.8, beard: Z, hair: Z, left: [-2, -15.4], right: [4.6, -10], long: 3 });
    p.paint(limb(24, 66, 1.2, 24, 92, 1.4), G, { tone: 0.8 }).paint(ellipse(24, 65, 4.4, 1.8), G, { tone: 1 }); flame(p, 24, 64, 0.7); for (const [x, y, t] of [[74, 90, 0.5], [82, 94, -0.6], [68, 95, 0.4]]) clay(p, x, y, 9, 6, { tone: 0.3, turn: t, broken: x === 82 }); goblet(p, 14, 95, 1);
    return p;
  },
  // 불타 무너진 니네베와 구워진 점토판
  asRuin() {
    const p = sky2(INK.dawn, 0.4); smoke(p, 22, 44, 1.3); smoke(p, 74, 40, 1.5); ridge(p, D, 56, 12, 7, -0.8); rampart(p, 62, 20, { from: 2, to: 30, towers: [18], tone: -0.6 }); p.paint(shape([[60, 64], [60, 34], [66, 30], [70, 38], [76, 36], [80, 46], [88, 48], [90, 64]], { round: 0 }), D, { tone: -0.4, detail: bricks() }); p.paint(curve([[64, 64], [64, 50], [70, 46], [76, 50], [76, 64]]), INK.dawn, { tone: 0.2 }); for (const [x, y, s] of [[12, 44, 1], [66, 36, 0.9], [86, 48, 1.1]]) flame(p, x, y, s);
    p.paint(flat(0, 64, SIZE, 32), L, { tone: -0.9, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 }); for (let i = 0; i < 38; i += 1) { const [x, y] = [noise(i, 1, 6) * 96, 68 + noise(i, 2, 6) * 26]; if (Math.hypot(x - 48, y - 82) < 11) continue; const s = 5 + noise(i, 3, 6) * 5; p.paint(shape([[x - s / 2, y - 2], [x + s / 2, y - 3], [x + s / 2, y + 2], [x - s / 2, y + 3]], { round: 0.3 }), INK.terracotta, { tone: 0.4, detail: (a, b) => (mod(b, 1.8) < 0.7 && noise(Math.floor(a * 1.4), Math.floor(b), 4) > 0.4 ? -1.4 : 0.4) }); }
    clay(p, 48, 82, 20, 22, { tone: 1 }); p.paint(ellipse(48, 95, 13, 2), B, { tone: 0.3, edge: false }); fire(p, 88, 90, 0.7); fire(p, 8, 88, 0.6);
    return p;
  },
};
function sky2(ink, lift = 0) { return new Pixels().paint(FULL, ink, { tone: -1 + lift, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 1.8, 12, 5) - 0.5) * 1.8 }); }
