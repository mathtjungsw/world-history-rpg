import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, person } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, flame, flakes, ridge, sky, starry, glitter, waves } from './scene-parts.js';
import { at, chinBeard, commoner, earth, lampTree, room, trimmed } from './scenes-guanyiwu.js';
import { pine } from './scenes-goryeo.js';
import { field, sun, woods } from './scenes-hellas.js';
import { arrowAt, bowAt, day, hallRoom, house, hu, lances, tile, woman, yurt } from './scenes-huoqubing.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { carpet, paper, smoke, stones, tears } from './scenes-timur.js';
import { bareTree, bench, boat, bowl, desk, lantern, moon, mound, slab, taper, tentAt } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 척계광 편의 배경. 풀을 지고 건넌 갯벌, 잔치에서 사라진 장군, 밤의 가마, 밧줄에 매단 화약, 빗속의 삼천 명, 속이 빈 망루, 싸움 수레,
// 흰옷을 입은 동호리, 평원대의 비석은 『명사』와 『기효신서』, 담륜의 상소, 명나라와 조선 사람의 글에 나온 장면이다. 열두 명의 줄은 『기효신서』의 원앙진을 따랐다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 사람을 죽인 자리는 그 순간을 그리지 않고, 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, H = INK.hide, N = INK.night, E = INK.silver, Y = INK.yellow, Q = INK.bamboo;
const M = INK.daming, Z = INK.wokou, O = INK.mongol;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const brickwork = (x, y) => (Math.floor(y) % 4 === 0 || Math.floor(x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? -1 : 0.2);

// ---- 사람

// 척계광. 붉은 전포에 푸른 띠. helm이면 봉황 날개 투구, 아니면 검은 두건. old면 흰 수염
const qi = (p, x, y, s, { helm = false, old = false, young = false, ink = R, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s), hair = old ? E : INK.hair;
  person(p, x, y, s, ink, { hat: hair, skin: T, robe: true, tone: 0.5, ...more, wear: () => {
    if (more.back) return;
    trimmed(p, x, yy, s, A)();
    p.paint(limb(...a(-3.6, -9.6), 0.7 * s, ...a(3.6, -9.6), 0.7 * s), A, { tone: 0.4 });
    if (helm) for (const side of [-1, 1]) p.paint(curve([a(side * 2, -16.6), a(side * 5.6, -16), a(side * 6, -12.6), a(side * 3, -13)]), S, { tone: 0.9 });
  } });
  if (!young && !more.back) chinBeard(p, x, yy, s, hair, old ? 2.4 : 1.2);
  if (helm) {
    p.paint(curve([a(0, -28), a(-4, -31), a(-8, -30), a(-10, -26), a(-6, -27.4)]), R, { tone: 0.9 });
    for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -23), a(side * 6, -25), a(side * 7.4, -29.6), a(side * 4.4, -27.6), a(side * 3, -25.6)]), G, { tone: side < 0 ? 1.2 : 0.7 });
    p.paint(curve([a(-4.1, -22), a(-3.4, -26), a(0, -28.2), a(3.4, -26), a(4.1, -22), a(0, -23.4)]), S, { tone: 1 }).paint(limb(...a(-4, -22.8), 0.5 * s, ...a(4, -22.8), 0.5 * s), G, { tone: 1 }).paint(ellipse(...a(0.4, -25), 0.9 * s, 1 * s), INK.sea, { tone: 1.2 });
  } else p.paint(curve([a(-4, -23), a(-3.4, -27.4), a(0, -28.6), a(3.4, -27.4), a(4, -23), a(0, -24)]), B, { tone: 1.1 }).paint(limb(...a(-4, -23.4), 0.5 * s, ...a(4, -23.4), 0.5 * s), old ? E : A, { tone: 0.7 });
};
// 챙 넓은 무쇠 모자를 쓴 명나라 군사. arms: spear langxian shield gun
const ming = (p, x, y, s, { arms = 'spear', ink = M, cloth = false, beard = null, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  if (arms === 'langxian') { p.paint(limb(...a(5, 0), 0.6 * s, ...a(5, -40), 0.4 * s), Q, { tone: 0.8 }).paint(shape([a(5, -44), a(6, -40), a(4, -40)], { round: 0.4 }), S, { tone: 1.1 }); for (let i = 0; i < 6; i += 1) for (const side of [-1, 1]) p.line(V, 2 + (i % 2), ...a(5, -23 - i * 3), ...a(5 + side * (4.4 - i * 0.3), -26 - i * 3), 0.8 * s); }
  if (arms === 'trident') { p.paint(limb(...a(5, 0), 0.5 * s, ...a(5, -28), 0.5 * s), L, { tone: 0.6 }); for (const dx of [-2.2, 0, 2.2]) p.paint(limb(...a(5, -27), 0.45 * s, ...a(5 + dx, -32), 0.3 * s), S, { tone: 1 }); }
  person(p, x, y, s, ink, { hat: INK.hair, skin: T, robe: false, legs: C, spear: arms === 'spear', ...(arms === 'langxian' || arms === 'trident' ? { right: [5, -12] } : arms === 'gun' ? { left: [2, -12], right: [6, -12] } : {}), ...more, wear: () => { if (!more.back) p.paint(limb(...a(-3.4, -9.4), 0.6 * s, ...a(3.4, -9.4), 0.6 * s), L, { tone: 0.7 }); } });
  if (beard && !more.back) chinBeard(p, x, y + sat(more, s), s, beard, 0.6);
  if (cloth) p.paint(ellipse(...a(0, -27), 1.6 * s, 1.5 * s), INK.hair, { tone: 0.6 }).paint(limb(...a(-3.9, -23), 0.8 * s, ...a(3.9, -23), 0.8 * s), cloth, { tone: 0.8 });
  else p.paint(curve([a(-6, -21.8), a(-3.4, -23.6), a(-2.6, -26.6), a(0, -27.8), a(2.6, -26.6), a(3.4, -23.6), a(6, -21.8), a(0, -23)]), I, { tone: 0.8 }).paint(ellipse(...a(0, -28.4), 0.9 * s, 1.1 * s), R, { tone: 1 });
  if (arms === 'shield') { const [cx, cy] = a(-4.6, -9); p.paint(ellipse(cx, cy, 5 * s, 5.4 * s), Q, { tone: 0.6, detail: (u, v) => (Math.floor(Math.hypot(u - cx, v - cy)) % 3 === 0 ? -1 : 0.2) }).paint(ellipse(cx, cy, 2.8 * s, 3 * s), Y, { tone: 0.6 }); for (const d of [-1, 1]) p.paint(ellipse(cx + d * 1.1 * s, cy - 0.6 * s, 0.5 * s, 0.6 * s), B, { tone: 0.2 }).line(B, 1, cx + d * 2.1 * s, cy - 2.2 * s, cx + d * 0.5 * s, cy - 1.4 * s, 0.6 * s); p.line(R, 2, cx - 1.2 * s, cy + 1.3 * s, cx + 1.2 * s, cy + 1.3 * s, 0.7 * s); }
  if (arms === 'gun') p.paint(limb(...a(0, -10), 0.7 * s, ...a(5, -12.4), 0.6 * s), L, { tone: 0.6 }).paint(limb(...a(4, -12), 0.5 * s, ...a(14, -16), 0.4 * s), I, { tone: 1 });
};
// 양 날개를 단 검은 관을 쓴 관리
const officer = (p, x, y, s, ink, { beard = INK.hair, long = 2, badge = true, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (!more.back) for (const side of [-1, 1]) p.paint(limb(...a(side * 3, -24.6), 0.7 * s, ...a(side * 8, -25.4), 0.8 * s), B, { tone: 1 });
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin: F, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back && badge) p.paint(flat(...a(-2.2, -14.6), 4.4 * s, 4 * s), A, { tone: 0.5 }).paint(ellipse(...a(0, -12.6), 1.3 * s, 1 * s), W, { tone: 1 }); if (!more.back) p.paint(limb(...a(-3.6, -9.4), 0.5 * s, ...a(3.6, -9.4), 0.5 * s), B, { tone: 1 }); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  p.paint(curve([a(-4, -22.8), a(-3.8, -26), a(-2.4, -26.2), a(-2, -28.8), a(2, -28.8), a(2.4, -26.2), a(3.8, -26), a(4, -22.8), a(0, -24)]), B, { tone: 1.1 });
};
// 앞머리를 민 왜구. arms: sword spear
const wo = (p, x, y, s, { ink = Z, arms = null, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  if (arms === 'sword') p.paint(curve([a(5, -11), a(8, -20), a(9, -30), a(10, -30), a(9.4, -19), a(6, -10)]), S, { tone: 1.2 });
  person(p, x, y, s, ink, { hat: T, skin: T, robe: false, legs: T, spear: arms === 'spear', ...(arms === 'sword' ? { right: [5.4, -11.4] } : {}), ...more });
  for (const side of [-1, 1]) p.paint(curve([a(side * 2.4, -26), a(side * 4.4, -24), a(side * 4.2, -19), a(side * 3.2, -22)]), INK.hair, { tone: 0.4 });
  p.paint(limb(...a(-1, -26.6), 0.9 * s, ...a(1.2, -28.8), 0.8 * s), INK.hair, { tone: 0.7 });
};
const old = (p, x, y, s, ink, { beard = E, ...more } = {}) => { const yy = y + sat(more, s), a = at(x, yy, s); person(p, x, y, s, ink, { hat: beard, skin: T, robe: true, ...more }); if (!more.back) chinBeard(p, x, yy, s, beard, 3); p.paint(curve([a(-4, -23), a(-3, -27), a(0, -28), a(3, -27), a(4, -23), a(0, -24)]), L, { tone: 0.6 }); };
const troop = (p, xs, y, s, more = {}) => xs.forEach((x, i) => ming(p, x, y + (i % 2) * s, s, more));

// ---- 물건

export const lattice = (p, x, y, w, h, light = INK.dawn) => p.paint(flat(x, y, w, h), light, { tone: 1.8 }).paint(flat(x, y, w, h), L, { tone: 0.4, detail: () => 0, clip: (a, b) => (a - x) % (w / 3) < 1 || (b - y) % (h / 4) < 1 || a > x + w - 1.4 || b > y + h - 1.4 });
// 큰 돛배. 대나무 살을 댄 돛 둘
export const junk = (p, x, y, s, { ink = R, hull = L } = {}) => {
  const a = at(x, y, s);
  for (const [dx, h, w] of [[-7, 30, 9], [9, 24, 7.4]]) p.paint(limb(...a(dx, -5), 0.7 * s, ...a(dx, -h - 3), 0.5 * s), L, { tone: 0.6 }).paint(shape([a(dx - w * 0.4, -h), a(dx + w * 0.8, -h + 3), a(dx + w, -9), a(dx - w * 0.5, -8)], { round: 0.2 }), ink, { tone: 0.3, detail: (u, v) => (Math.floor((v - y) / s * 0.36 + 40) % 2 === 0 ? -0.5 : 0.5) });
  p.paint(curve([a(-24, -10), a(-19, 2), a(17, 2), a(25, -11), a(16, -6), a(-15, -5)]), hull, { tone: 0.3, detail: (u, v) => (Math.floor((v - y) / s + 40) % 3 === 0 ? -0.9 : 0.1) }).paint(ellipse(...a(19, -5), 1.4 * s, 1.4 * s), W, { tone: 1 }).paint(ellipse(...a(19.4, -5), 0.6 * s, 0.7 * s), B, { tone: 0.2 });
};
// 산등성이를 타고 가는 벽돌 성벽과 망루
const longWall = (p, pts, s, tone = 0) => {
  pts.slice(1).forEach(([x, y], i) => { const [x0, y0] = pts[i]; p.paint(shape([[x0, y0 - 6 * s], [x, y - 6 * s], [x, y + 3 * s], [x0, y0 + 3 * s]], { round: 0 }), K, { tone: tone + 0.4, edge: false, detail: (a, b) => (Math.floor(b - (a - x0) * (y - y0) / (x - x0 || 1)) % 3 === 0 ? -0.6 : 0.1) }); const n = Math.max(2, Math.floor(Math.hypot(x - x0, y - y0) / (2.6 * s))); for (let k = 0; k < n; k += 1) { const t = k / n; p.paint(flat(x0 + (x - x0) * t, y0 + (y - y0) * t - 8.4 * s, 1.4 * s, 2.6 * s), K, { tone: tone + 0.8, edge: false }); } });
};
const beacon = (p, x, y, s, tone = 0) => {
  const a = at(x, y, s);
  p.paint(shape([a(-9, -20), a(9, -20), a(10, 0), a(-10, 0)], { round: 0.05 }), K, { tone: tone + 0.6, detail: brickwork }); for (let k = 0; k < 5; k += 1) p.paint(flat(...a(-10 + k * 4.4, -23), 2.6 * s, 3.4 * s), K, { tone: tone + 0.9 });
  for (const dx of [-5.6, 0, 5.6]) p.paint(shape([a(dx - 1.7, -8), a(dx - 1.7, -13), a(dx, -15), a(dx + 1.7, -13), a(dx + 1.7, -8)], { round: 0.4 }), B, { tone: 0.3 });
  p.paint(flat(...a(-5, -29), 10 * s, 6 * s), R, { tone: tone + 0.2 }).paint(curve([a(-9, -28), a(-6, -32), a(6, -32), a(9, -28), a(0, -29)]), I, { tone: tone + 0.6, detail: tile });
};
export const pot = (p, x, y, s) => p.paint(ellipse(x, y - 4 * s, 7 * s, 5 * s), I, { tone: 0.4 }).paint(ellipse(x, y - 8 * s, 6 * s, 1.8 * s), C, { tone: 0.7 }).paint(ellipse(x, y + 1 * s, 6 * s, 1.6 * s), INK.dawn, { tone: 2 });
export const jar = (p, x, y, s, ink = L) => p.paint(curve([[x - 2.6 * s, y - 11 * s], [x + 2.6 * s, y - 11 * s], [x + 5.6 * s, y - 6 * s], [x + 3.6 * s, y], [x - 3.6 * s, y], [x - 5.6 * s, y - 6 * s]]), ink, { tone: 0.4 }).paint(limb(x - 2.8 * s, y - 11 * s, 0.9 * s, x + 2.8 * s, y - 11 * s, 0.9 * s), R, { tone: 0.8 });
export const wagon = (p, x, y, s, tone = 0) => {
  const a = at(x, y, s);
  p.paint(shape([a(-15, -22), a(15, -23), a(15, -6), a(-15, -5)], { round: 0.02 }), L, { tone: tone + 0.6, detail: (u) => (Math.floor((u - x) / s + 60) % 6 === 0 ? -1.2 : 0.1) }).paint(limb(...a(-15, -22), 1 * s, ...a(15, -23), 1 * s), R, { tone: tone + 0.7 });
  for (const dx of [-7, 7]) p.paint(ellipse(...a(dx, -14.4), 2.8 * s, 2.8 * s), B, { tone: 0.3 }).paint(limb(...a(dx, -14), 1.5 * s, ...a(dx - 8, -13), 1.3 * s), I, { tone: 1 });
  for (const dx of [-8, 8]) { const [cx, cy] = a(dx, -4); p.paint(ellipse(cx, cy, 5 * s, 5 * s), L, { tone: 0.3 }).paint(ellipse(cx, cy, 3.4 * s, 3.4 * s), B, { tone: 0.4 }); for (let k = 0; k < 4; k += 1) p.line(L, 3, cx + Math.cos(k * 0.785) * 4 * s, cy + Math.sin(k * 0.785) * 4 * s, cx - Math.cos(k * 0.785) * 4 * s, cy - Math.sin(k * 0.785) * 4 * s, 0.8 * s); }
};
export const straw = (p, x, y, s) => { p.paint(ellipse(x, y, 6 * s, 2.6 * s), INK.grass, { tone: 0.6, detail: (a, b) => (Math.floor(b * 1.6 + a * 0.2) % 3 === 0 ? -1 : 0.3) }).paint(limb(x, y - 2.4 * s, 0.6 * s, x, y + 2.4 * s, 0.6 * s), L, { tone: 0.8 }); };
const ringCakes = (p, x, y, n, s = 1) => { for (let i = 0; i < n; i += 1) p.paint(ellipse(x + i * 3.6 * s, y + Math.sin((i / Math.max(1, n - 1)) * Math.PI) * 4 * s, 2.4 * s, 2.4 * s), D, { tone: 0.8 }).paint(ellipse(x + i * 3.6 * s, y + Math.sin((i / Math.max(1, n - 1)) * Math.PI) * 4 * s, 0.8 * s, 0.8 * s), L, { tone: 0 }); };
const sedan = (p, x, y, s, ink = N) => { const a = at(x, y, s); p.paint(limb(...a(-22, -10), 0.8 * s, ...a(22, -10), 0.8 * s), L, { tone: 0.7 }).paint(flat(...a(-8, -24), 16 * s, 22 * s), ink, { tone: 0.6 }).paint(flat(...a(-4, -20), 8 * s, 12 * s), INK.dawn, { tone: 0.8 }).paint(curve([a(-10, -23), a(-7, -28), a(0, -31), a(7, -28), a(10, -23)]), ink, { tone: 1.2 }).paint(ellipse(...a(0, -31.6), 1.3 * s, 1.3 * s), G, { tone: 1.1 }); };

export const QIJIGUANG = {
  // 등주의 가난한 집. 네 짝뿐인 창문 아래 마주 앉은 늙은 아버지와 책을 펴는 아이
  qjHouse() {
    const p = room(30, 40, L, 60); for (let i = 0; i < 2; i += 1) for (let k = 0; k < 2; k += 1) lattice(p, 20 + i * 14 + k * 0, 14 + k * 17, 13, 16);
    p.paint(flat(64, 10, 24, 34), C, { tone: 0.3 }); scrollText(p, 67, 12, 18, 30, 4); p.paint(flat(2, 40, 14, 20), L, { tone: 0.2 }).paint(flat(2, 49, 14, 1.4), L, { tone: 1 });
    desk(p, 48, 72, 17); paper(p, 42, 70, 12, 5); paper(p, 55, 70, 9, 5); taper(p, 63, 72, 0.9); taper(p, 34, 72, 0.9);
    old(p, 24, 86, 1.75, K, { look: 0.8, sit: true, right: [6.4, -11] }); commoner(p, 72, 90, 1.35, R, { skin: F, look: -0.8, left: [-6, -12] }); jar(p, 90, 92, 0.9); return p;
  },
  // 1550년의 북경. 성벽 너머로 오르는 연기와 활줄을 매어 주는 젊은이
  qjSmoke() {
    const p = gloom(); ridge(p, INK.far, 40, 12, 5, -0.6); for (const [x, s] of [[14, 0.9], [38, 0.7], [84, 1]]) { fire(p, x, 44, s * 0.6); smoke(p, x, 40, s); }
    p.paint(flat(0, 44, SIZE, 16), K, { tone: 0.2, detail: brickwork }); for (let k = 0; k < 9; k += 1) p.paint(flat(k * 11.4, 37, 7, 8), K, { tone: 0.6 }); p.paint(flat(0, 60, SIZE, 36), K, { tone: -0.3, detail: (x, y) => ((x + Math.floor(y / 6) * 7) % 16 < 1 || y % 6 < 1 ? -0.8 : 0) });
    banner(p, M, 60, 16, 40); ming(p, 88, 66, 0.9, { back: true }); ming(p, 10, 68, 0.95, { back: true });
    const b = at(70, 91, 1.65); ming(p, 70, 91, 1.65, { arms: null, beard: E, look: -0.8, ink: D, pose: 'open' }); qi(p, 34, 92, 1.75, { young: true, look: 0.8, right: [7, -13] }); bowAt(p, 51, 72, 1.7); p.line(L, 2, ...b(0, 0), ...b(1, 0), 1); return p;
  },
  // 아침 바다의 군막. 시를 쓰는 척계광과 물고기를 든 아내
  qjSeaPoem() {
    const p = dusk(); sun(p, 68, 30, 7); waves(p, A, 40, 0.2); glitter(p, 68, 42); for (const [x, y, s] of [[20, 46, 0.35], [42, 44, 0.28], [84, 48, 0.4]]) junk(p, x, y, s, { ink: R }); earth(p, 60, D, 0.2); pine(p, 8, 66, 1.1);
    for (const x of [28, 92]) p.paint(limb(x, 90, 1, x, 30, 1), L, { tone: 0.6 }); p.paint(curve([[24, 32], [60, 22], [96, 30], [96, 36], [60, 30], [24, 38]]), C, { tone: 0.5 });
    desk(p, 50, 76, 15); paper(p, 50, 74, 18, 7); p.line(N, 1, 45, 72, 46, 76, 0.8).line(N, 1, 50, 72, 51, 76, 0.8).line(N, 1, 55, 72, 56, 76, 0.8);
    qi(p, 36, 88, 1.7, { sit: true, look: 0.6, right: [7, -10] }); p.paint(limb(47, 80, 0.7, 50, 70, 0.6), L, { tone: 1 });
    woman(p, 80, 92, 1.75, V, { look: -0.8, reach: [-7.6, -14], pin: G }); p.paint(ellipse(66, 74, 5, 2.2, -12), E, { tone: 0.9 }).paint(shape([[70, 73], [74, 69], [74, 75]], { round: 0.1 }), E, { tone: 0.6 }).line(L, 3, 66, 68, 64, 74, 0.8); return p;
  },
  // 항주의 관청. 차를 권하는 총독과 비단옷의 상인, 병풍 뒤의 군사
  qjTrap() {
    const p = hallRoom(48, 40, L, 58); p.paint(flat(22, 12, 52, 38), INK.osman, { tone: 0.2 }); for (const x of [22, 35, 48, 61]) p.paint(flat(x, 12, 12.6, 38), C, { tone: 0.4 }).paint(shape([[x + 1.4, 34], [x + 4, 24], [x + 6, 29], [x + 9, 20], [x + 11.4, 34]], { round: 0.5 }), K, { tone: 0.4 }).paint(flat(x + 1.4, 37, 10, 2.4), A, { tone: 0.8 }).line(L, 1, x + 4, 44, x + 9, 41, 1).paint(ellipse(x + 9, 40.6, 2, 1.4), V, { tone: 0.5 });
    lances(p, [16, 80], 56, 46, 0.8); ming(p, 14, 62, 0.9, { arms: null, look: 0.8 }); ming(p, 84, 62, 0.9, { arms: null, look: -0.8 }); carpet(p, 74, 42, R);
    desk(p, 48, 76, 16); bowl(p, 41, 76, 1, W); bowl(p, 55, 76, 1, W); scrollText(p, 44, 70, 9, 4, 3);
    officer(p, 24, 86, 1.75, R, { sit: true, look: 0.8, right: [6.8, -12], long: 2.4 });
    person(p, 72, 86, 1.75, INK.osman, { sit: true, hat: INK.hair, skin: T, robe: true, look: -0.8, wear: () => p.paint(ellipse(72, 82, 5, 4), G, { tone: 0.9 }) }); chinBeard(p, 72, 97, 1.75, INK.hair, 2); p.paint(curve([[64.6, 56], [66, 47], [72, 44.6], [78, 47], [79.4, 56], [72, 54]]), N, { tone: 1 }).paint(ellipse(72, 51, 1.6, 1.8), V, { tone: 1.4 }); return p;
  },
  // 비 오는 잠항의 진영. 벼슬을 뺏긴 두 장수가 화톳불 앞에 앉아 있다
  qjCamp() {
    const p = gloom(); ridge(p, V, 44, 26, 4, -0.8); waves(p, A, 46, -0.6); junk(p, 78, 54, 0.55, { ink: L }); smoke(p, 74, 40, 0.8); earth(p, 60, D, -0.4); tentAt(p, 16, 70, 1.3, C, -0.2); tentAt(p, 90, 72, 1.1, C, -0.4); rain(p, 5);
    p.paint(ellipse(48, 84, 10, 3.4), L, { tone: -0.4 }); flame(p, 48, 84, 0.8); for (const [x, y] of [[40, 87], [48, 89], [56, 87]]) p.paint(ellipse(x, y, 2.6, 1.6), K, { tone: 0.4 });
    qi(p, 24, 84, 1.7, { sit: true, look: 0.8, ink: K, right: [5.6, -9] }); person(p, 74, 84, 1.75, N, { sit: true, hat: I, skin: J, robe: true, look: -0.8, left: [-6, -12] }); chinBeard(p, 74, 95, 1.75, I, 3.4);
    p.paint(curve([[36, 92], [44, 90], [46, 95], [38, 96]]), B, { tone: 1 }); return p;
  },
  // 훈련장. 요란하게 창을 돌리는 군사와 고개를 젓는 장군
  qjDrill() {
    const p = day(); ridge(p, V, 42, 14, 5, -0.2); house(p, 22, 48, 0.9); flagAt(p, 84, 14, 40, M); earth(p, 48, D, 0.3); troop(p, [40, 50, 60, 70, 80], 62, 0.75, { arms: 'spear' });
    ming(p, 32, 90, 1.7, { arms: null, cloth: W, stride: 2, left: [-6.6, -15], right: [6.6, -17], look: 0.8, pose: 'raise' }); p.paint(limb(12, 64, 1, 56, 58, 1), L, { tone: 0.9 }).paint(shape([[56, 55.6], [64, 57], [56, 60.4]], { round: 0.4 }), S, { tone: 1.2 }).paint(ellipse(54, 58.4, 2, 3), R, { tone: 1 });
    for (const [r, tone] of [[30, 1.2], [24, 0.8]]) for (let k = 0; k < 9; k += 1) { const t = Math.PI * (1.12 + k * 0.09); p.line(W, 3, 33 + Math.cos(t) * r, 70 + Math.sin(t) * r * 0.9, 33 + Math.cos(t + 0.12) * r, 70 + Math.sin(t + 0.12) * r * 0.9, tone); }
    qi(p, 76, 92, 1.75, { look: -0.8, pose: 'fold' }); return p;
  },
  // 의오의 광산 어귀. 손바닥을 살피는 장군과 줄을 선 광부들
  qjMiners() {
    const p = day(0.9); ridge(p, L, 40, 26, 6, 0.1); mound(p, 74, 56, 40, 36, L); p.paint(shape([[60, 58], [60, 38], [70, 30], [80, 38], [80, 58]], { round: 0.2 }), B, { tone: 0 }); for (const x of [59, 80]) p.paint(limb(x, 58, 1.8, x, 34, 1.8), L, { tone: 0.8 }); p.paint(limb(57, 34, 1.8, 83, 34, 1.8), L, { tone: 1 }); earth(p, 58, D, -0.1); stones(p, 90, 64, 9, 7, 3); basket(p, 10, 66, 1.1); stones(p, 10, 60, 4, 4, 5);
    for (const [x, y, s, ink] of [[30, 66, 0.9, L], [44, 65, 0.9, A], [70, 68, 0.95, K], [86, 74, 1.1, V]]) { commoner(p, x, y, s, ink, { skin: U, pose: 'hip' }); p.paint(limb(x + 6 * s, y, 0.6, x + 6 * s, y - 22 * s, 0.6), L, { tone: 0.8 }).paint(curve([[x + 1 * s, y - 20 * s], [x + 6 * s, y - 24 * s], [x + 11 * s, y - 20 * s], [x + 6 * s, y - 21.6 * s]]), I, { tone: 0.9 }); }
    commoner(p, 62, 92, 1.8, L, { skin: U, look: -0.8, left: [-7.6, -13], sleeve: true }); p.paint(limb(55, 53.6, 1.4, 69, 53.6, 1.4), R, { tone: 0.7 }); qi(p, 32, 92, 1.75, { look: 0.8, right: [7.6, -12] }); return p;
  },
  // 원앙진 열두 명. 방패 둘, 낭선 둘, 긴 창 넷, 짧은 무기 둘
  qjDuck() {
    const p = day(); ridge(p, V, 38, 12, 7, -0.1); woods(p, [[8, 44, 0.8], [90, 44, 0.9]]); field(p, 42, INK.grass, 0); p.paint(curve([[8, 98], [30, 46], [70, 46], [92, 98]]), D, { tone: 0.3 }); flagAt(p, 47, 14, 36, R);
    ming(p, 48, 57, 0.75, { arms: null, cloth: W, ink: D }); basket(p, 48, 61, 0.7); for (const x of [32, 62]) ming(p, x, 58, 0.8, { arms: 'trident' });
    for (const [x, y] of [[21, 70], [36, 69], [60, 69], [75, 70]]) ming(p, x, y, 0.95, { arms: 'spear' });
    for (const x of [12, 80]) ming(p, x, 84, 1.25, { arms: 'langxian', ink: V }); for (const x of [31, 67]) ming(p, x, 95, 1.5, { arms: 'shield', ink: R, look: 0 });
    ming(p, 48, 84, 1.25, { arms: null, cloth: R, look: 0, right: [6.4, -20] }); return p;
  },
  // 신하소의 성벽 위. 투구를 쓴 여인들과 북을 치는 부인
  qjWall() {
    const p = dusk(); ridge(p, INK.far, 44, 16, 5, -0.2); waves(p, A, 48, -0.2); for (const [x, y] of [[14, 52], [30, 50], [52, 53], [70, 51]]) boat(p, x, y, 0.4, { sail: Z }); for (const x of [20, 28, 60, 66]) wo(p, x, 60, 0.4, { arms: 'spear' });
    p.paint(flat(0, 58, SIZE, 10), K, { tone: 0.3, detail: brickwork }); for (let k = 0; k < 8; k += 1) p.paint(flat(k * 12.6, 50, 8, 9), K, { tone: 0.7 }); p.paint(flat(0, 68, SIZE, 28), K, { tone: -0.2, detail: (x, y) => ((x + Math.floor(y / 6) * 7) % 16 < 1 || y % 6 < 1 ? -0.8 : 0) });
    for (const [x, ink] of [[10, R], [34, M], [90, R]]) flagAt(p, x, 20, 46, ink);
    for (const [x, ink] of [[14, A], [30, V], [84, D]]) { woman(p, x, 84, 1.2, ink, { look: 0.6 }); const a = at(x, 84, 1.2); p.paint(curve([a(-5.4, -22), a(-3.6, -26), a(0, -28), a(3.6, -26), a(5.4, -22), a(0, -23.6)]), I, { tone: 0.9 }).paint(ellipse(...a(0, -28.6), 1, 1.3), R, { tone: 1 }); lances(p, [x + 7], 84, 34, 0.8); }
    p.paint(ellipse(72, 78, 9, 9), R, { tone: 0.2 }).paint(ellipse(70, 78, 7, 8), C, { tone: 0.8 }); woman(p, 54, 93, 1.8, R, { look: 0.8, reach: [8.4, -16], pin: G }); p.paint(limb(66, 66, 0.9, 71, 74, 0.8), L, { tone: 1 }).paint(ellipse(71, 74, 1.8, 1.8), C, { tone: 1 }); return p;
  },
  // 백수양의 이튿날. 타 버린 집과 흩어진 은 꾸러미, 붓을 든 관리
  qjSilver() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 6, -0.4); for (const x of [16, 36, 56, 76]) p.paint(limb(x, 60, 2, x + noise(x, 1, 2) * 3, 28 + noise(x, 2, 2) * 10, 1.6), B, { tone: 0.6 }); p.paint(limb(14, 34, 1.6, 58, 30, 1.4), B, { tone: 0.8 }).paint(limb(56, 44, 1.6, 80, 34, 1.4), B, { tone: 0.5 }); p.paint(flat(4, 52, 88, 9), I, { tone: 0, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 }); smoke(p, 26, 48, 1); smoke(p, 66, 46, 1.1); earth(p, 60, D, -0.6);
    for (const [x, y] of [[36, 80], [46, 86], [54, 79], [40, 92], [58, 90]]) p.paint(curve([[x - 5, y], [x - 3, y - 4], [x + 3, y - 4], [x + 5, y], [x, y + 2]]), C, { tone: 0.2 }).paint(ellipse(x - 1, y - 3.6, 2, 1.2), E, { tone: 1.4 }).paint(ellipse(x + 2, y - 2.8, 1.8, 1.1), E, { tone: 1.1 }); saber(p, 30, 94, 14, 88, 0.9); p.paint(curve([[62, 74], [72, 72], [74, 76], [64, 78]]), Z, { tone: 0.4 });
    officer(p, 78, 92, 1.75, A, { look: -0.8, left: [-6, -13], long: 1.4 }); paper(p, 66, 70, 9, 9); qi(p, 20, 86, 1.55, { helm: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 산길에서 구멍 뚫린 떡을 끈에 꿰는 의원과 목에 건 군사들
  qjCake() {
    const p = day(1); ridge(p, V, 40, 24, 5, 0); ridge(p, V, 52, 14, 9, -0.4); woods(p, [[6, 56, 1], [92, 56, 1.1]]); earth(p, 56, D, 0.1); troop(p, [24, 34, 44, 54, 64], 64, 0.6, {});
    p.paint(curve([[62, 76], [62, 66], [72, 60], [82, 66], [82, 76]]), L, { tone: 0.4 }).paint(ellipse(72, 72, 5, 4), INK.dawn, { tone: 1.8 }); smoke(p, 72, 60, 0.5, 0.2); basket(p, 52, 94, 1.4); ringCakes(p, 46, 86, 4, 1);
    old(p, 74, 92, 1.7, V, { look: -0.8, left: [-7.6, -13] }); ringCakes(p, 50, 72, 5, 1); qi(p, 32, 92, 1.75, { helm: true, look: 0.8, right: [7, -14] }); ringCakes(p, 25, 63, 5, 0.9); ming(p, 10, 92, 1.4, { arms: null, cloth: R, left: [-2, -16], right: [3, -16] }); ringCakes(p, 5, 70, 4, 0.8); return p;
  },
  // 썰물의 갯벌. 풀을 한 단씩 진 군사들과 널빤지를 탄 어부, 저편의 섬
  qjMud() {
    const p = day(0.9); waves(p, A, 34, 0.1); ridge(p, V, 44, 26, 3, -0.4); p.paint(flat(30, 38, 40, 6), L, { tone: 0.2, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.2) }); for (const x of [38, 52, 64]) p.paint(shape([[x - 4, 38], [x, 32], [x + 4, 38]], { round: 0.1 }), D, { tone: 0.2 }); smoke(p, 52, 32, 0.4); mud(p, 46, 0.1);
    for (const [x, y, w] of [[12, 56, 10], [80, 54, 12], [34, 72, 8], [88, 80, 9]]) p.paint(ellipse(x, y, w, 1.8), A, { tone: 0.8 }); for (let r = 0; r < 5; r += 1) for (let k = 0; k < 3; k += 1) straw(p, 50 + (k - 1) * (5 + r * 2.4), 52 + r * 8, 0.5 + r * 0.17);
    for (const [x, y, s] of [[40, 60, 0.6], [58, 61, 0.6], [30, 72, 0.85], [70, 73, 0.85]]) { ming(p, x, y, s, { arms: null, back: true }); straw(p, x, y - 16 * s, 0.95 * s); }
    p.paint(curve([[62, 92], [92, 88], [96, 91], [66, 96]]), L, { tone: 0.8 }); commoner(p, 80, 91, 1.4, D, { skin: U, look: -0.8, left: [-6, -13] }); const a = at(80, 91, 1.4); p.paint(shape([a(-7, -22), a(0, -30), a(7, -22)], { round: 0.3 }), Q, { tone: 0.6 }); qi(p, 32, 94, 1.65, { helm: true, look: 0.8, right: [8.4, -14] }); return p;
  },
  // 복주의 잔치. 비어 있는 주인의 자리와 웃는 손님, 뒷문의 말
  qjFeast() {
    const p = hallRoom(40, 40, R, 56); for (const x of [22, 40, 58]) lantern(p, x, 14, 1.1); p.paint(flat(72, 14, 20, 44), N, { tone: 0.4 }); moon(p, 86, 22, 3); standing(p, 82, 58, 0.75, INK.horse, { saddle: R }); for (const x of [71, 92]) p.paint(limb(x, 12, 1.4, x, 58, 1.4), L, { tone: 0.8 });
    p.paint(flat(30, 40, 20, 20), L, { tone: 0.8 }).paint(flat(33, 36, 14, 10), G, { tone: 0.4 }); bowl(p, 40, 62, 0.8, G); carpet(p, 66, 44, INK.osman); desk(p, 40, 72, 26); for (const [x, ink] of [[22, W], [32, G], [48, W], [58, G]]) bowl(p, x, 72, 0.9, ink); jar(p, 40, 73, 0.7, A);
    officer(p, 18, 90, 1.6, V, { look: 0.8, right: [6.6, -16] }); p.paint(ellipse(29.6, 63.6, 1.7, 1.5), W, { tone: 1.2 }); woman(p, 62, 86, 1.3, A, { look: -0.6, reach: [-5, -13] }); p.paint(limb(52, 72, 0.8, 62, 68, 0.8), Q, { tone: 0.9 }); old(p, 38, 92, 1.4, D, { look: -0.6 }); qi(p, 84, 93, 1.5, { helm: true, back: true }); return p;
  },
  // 새벽의 흥화성 문. 쪼그려 자는 군사들과 술동이를 내오는 노인
  qjDawn() {
    const p = dusk(); sun(p, 14, 42, 6); ridge(p, INK.far, 48, 12, 4, 0); gate(p, 62, 60, 1.05); earth(p, 60, D, 0.2); for (const [x, y, s] of [[10, 70, 0.85], [22, 72, 0.9], [84, 72, 0.9], [94, 76, 1]]) { ming(p, x, y - 5 * s, s, { arms: null, sit: true, look: 0 }); lances(p, [x + 5 * s], y, 24, 0.6); }
    ox(p, 40, 76, 0.8, L); jar(p, 60, 80, 1); jar(p, 70, 82, 1.1); jar(p, 65, 88, 1.1); old(p, 78, 93, 1.7, K, { look: -0.8, left: [-7, -13] }); commoner(p, 92, 92, 1.1, A, { skin: F, look: -0.8 }); qi(p, 34, 93, 1.75, { helm: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 평원대의 절벽 위. 돌에 글을 새기는 석공과 바다에 술을 붓는 장군
  qjToast() {
    const p = day(1.3); waves(p, A, 36, 0.3); for (const [x, y, s] of [[14, 44, 0.3], [34, 42, 0.24], [56, 46, 0.36]]) junk(p, x, y, s, { ink: C }); p.paint(curve([[-4, 100], [-4, 60], [24, 62], [60, 58], [100, 52], [100, 100]]), K, { tone: 0.1, detail: (x, y) => (cloud(x, y, 9, 5) - 0.5) * 1.8 }); pine(p, 90, 60, 1.3);
    p.paint(shape([[60, 72], [62, 34], [78, 32], [82, 70]], { round: 0.1 }), K, { tone: 0.8 }); for (let i = 0; i < 4; i += 1) p.line(R, 1, 65 + i * 4, 38, 65.6 + i * 4, 50 + (i % 2) * 6, 1.2); commoner(p, 84, 80, 1.05, D, { skin: U, look: -0.8, left: [-6, -14], right: [-3, -17] });
    desk(p, 50, 86, 12); jar(p, 46, 86, 0.7); bowl(p, 56, 86, 0.8, W); officer(p, 70, 94, 1.5, V, { look: -0.8, left: [-6, -13] }); qi(p, 26, 92, 1.75, { look: -0.8, left: [-7.6, -13] }); p.paint(ellipse(12.6, 69, 2.6, 1.6), W, { tone: 1.1 }).line(A, 4, 11, 70, 8, 82, 1.4); return p;
  },
  // 재가 된 흥화성. 불탄 거리와 문자가 적힌 군복, 산으로 피하는 사람들
  qjCity() {
    const p = gloom(); ridge(p, INK.far, 38, 16, 5, -0.6); for (const [x, s] of [[16, 0.7], [50, 0.9], [80, 0.75]]) { house(p, x, 52, s, { tone: -0.9, roof: B, wall: I }); fire(p, x + 4, 48, s * 0.7); smoke(p, x, 38, s); } earth(p, 54, D, -0.6); stones(p, 60, 62, 12, 5, 4);
    for (const [x, y, ink] of [[88, 70, V], [78, 69, L], [68, 68, A]]) commoner(p, x, y, 0.75, ink, { back: true }); p.paint(limb(24, 92, 0.9, 26, 60, 0.9), L, { tone: 0.6 }).paint(limb(14, 66, 0.8, 38, 64, 0.8), L, { tone: 0.8 }).paint(shape([[15, 66], [37, 64], [36, 86], [31, 82], [26, 87], [21, 83], [17, 86]], { round: 0.1 }), M, { tone: 0.3 }).paint(flat(22, 69, 8, 11), C, { tone: 0.7 }); p.line(B, 1, 24, 71, 28, 71, 0.8).line(B, 1, 23.4, 73.4, 28.6, 73.4, 0.8).line(B, 1, 26, 71, 24, 78, 0.8).line(B, 1, 26, 74, 28.4, 78, 0.8);
    old(p, 54, 92, 1.7, K, { look: -0.6, right: [3.4, -9.6] }); tears(p, 54, 92, 1.7); qi(p, 82, 94, 1.55, { helm: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 군막의 지도 앞에 모인 세 장군과 순무
  qjThree() {
    const p = room(48, 36, L, 58); p.paint(shape([[-4, 0], [100, 0], [100, 14], [48, 4], [-4, 14]], { round: 0 }), M, { tone: -0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) }); lampTree(p, 8, 60, 32); lampTree(p, 88, 60, 32);
    p.paint(flat(28, 16, 40, 28), C, { tone: 0.4 }).paint(curve([[52, 18], [66, 18], [66, 42], [56, 42], [60, 32]]), A, { tone: 0.6 }); for (const [x, y] of [[36, 24], [44, 36], [54, 30]]) p.paint(ellipse(x, y, 1.6, 1.6), R, { tone: 1 }); p.line(R, 2, 34, 40, 52, 31, 1.2);
    officer(p, 48, 72, 1.5, M, { look: 0, long: 2.2, right: [6, -15] }); desk(p, 48, 80, 18); scrollText(p, 38, 76, 20, 5, 6); qi(p, 24, 92, 1.7, { helm: true, look: 0.8, right: [6.6, -12] });
    const a = at(74, 92, 1.7); person(p, 74, 92, 1.7, N, { hat: INK.hair, skin: J, robe: true, look: -0.8, pose: 'fold' }); chinBeard(p, 74, 92, 1.7, I, 3.6); p.paint(curve([a(-4, -22.6), a(-3, -26.6), a(0, -28), a(3, -26.6), a(4, -22.6), a(0, -24)]), I, { tone: 0.8 }).paint(ellipse(...a(0, -29), 1.6, 2.2), A, { tone: 1 });
    const b = at(91, 88, 1.45); person(p, 91, 88, 1.45, I, { hat: INK.hair, skin: J, robe: true, look: -0.8, pose: 'hip' }); chinBeard(p, 91, 88, 1.45, INK.hair, 2.4); p.paint(curve([b(-4, -22.6), b(-3, -26.6), b(0, -28), b(3, -26.6), b(4, -22.6), b(0, -24)]), B, { tone: 1.2 }); return p;
  },
  // 어두운 밤의 골목. 문 앞에 내려앉은 가마와 문을 여는 어머니
  qjChairs() {
    const p = starry(); moon(p, 78, 14, 5); house(p, 24, 56, 1.35, { tone: -0.4 }); house(p, 82, 52, 0.9, { tone: -0.7 }); earth(p, 56, N, 0.8); p.paint(flat(18, 40, 12, 16), INK.dawn, { tone: 1.6 }); willow(p, 54, 58, 0.8);
    sedan(p, 62, 84, 1.15, N); for (const x of [40, 86]) commoner(p, x, 86, 1.15, L, { back: x < 50, look: -0.8 }); lantern(p, 90, 66, 1); p.paint(limb(90, 60, 0.6, 90, 90, 0.6), L);
    woman(p, 14, 88, 1.5, L, { hair: E, look: 0.8, reach: [7, -14], pin: L }); woman(p, 34, 92, 1.6, A, { look: -0.8, reach: [-6.6, -14], pin: W }); tears(p, 34, 92, 1.6); return p;
  },
  // 선유성의 밤 성벽. 화약통을 멘 군사들이 밧줄을 타고 오른다
  qjRope() {
    const p = starry(); ridge(p, INK.far, 42, 16, 5, -1); for (const [x, y] of [[8, 44], [18, 46], [84, 45], [92, 43], [74, 47]]) p.paint(ellipse(x, y, 1.6, 1.4), INK.dawn, { tone: 1.8 }); flagAt(p, 78, 24, 18, R, null, 0.4); flagAt(p, 88, 22, 18, R, null, 0.4);
    p.paint(shape([[22, 34], [74, 34], [78, 98], [18, 98]], { round: 0 }), K, { tone: -0.3, detail: brickwork }); for (let k = 0; k < 5; k += 1) p.paint(flat(21 + k * 11.4, 27, 7.4, 8), K, { tone: 0.1 });
    officer(p, 48, 36, 1.05, N, { look: 0, long: 1, left: [-5, -5], right: [5, -5] }); commoner(p, 30, 34, 0.85, V, { look: 0.8 }); commoner(p, 66, 34, 0.85, L, { look: -0.8 }); p.paint(limb(72, 32, 0.6, 72, 18, 0.6), L).paint(ellipse(72, 16, 2, 3), INK.dawn, { tone: 2 });
    for (const [x, y] of [[36, 66], [58, 80]]) { p.line(D, 4, x + 3, 30, x + 3, 98, 1.4); ming(p, x, y, 1.25, { arms: null, cloth: R, back: true, left: [-2, -24], right: [3, -28] }); p.paint(ellipse(x, y - 13, 5, 6), L, { tone: 0.6 }).paint(limb(x - 5, y - 13, 0.8, x + 5, y - 13, 0.8), G, { tone: 0.8 }); }
    ming(p, 8, 94, 1.3, { arms: null, cloth: R, look: 0.8, left: [2, -18] }); ming(p, 88, 95, 1.4, { arms: null, cloth: R, look: -0.8, left: [-6, -12] }); p.paint(ellipse(76, 88, 5, 6), L, { tone: 0.6 }); return p;
  },
  // 냇가의 사탕 움막. 빈 단지를 태우는 의원과 돌아선 장군
  qjSugar() {
    const p = dusk(); ridge(p, V, 44, 20, 4, -0.4); field(p, 48, INK.grass, -0.3); p.paint(curve([[0, 66], [40, 58], [96, 60], [96, 68], [50, 68], [0, 76]]), A, { tone: 0.5 }); for (let i = 0; i < 26; i += 1) { const x = i < 13 ? i * 2.4 : 62 + (i - 13) * 2.8, h = 20 + noise(i, 1, 3) * 10; p.paint(limb(x, 58, 0.8, x + 1, 58 - h, 0.7), Q, { tone: 0.6 }).line(V, 3, x + 1, 58 - h, x + 5, 54 - h, 1.2).line(V, 2, x + 1, 60 - h, x - 3, 57 - h, 1.2); }
    p.paint(shape([[34, 64], [36, 44], [64, 44], [66, 64]], { round: 0 }), Q, { tone: 0, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.2) }).paint(shape([[29, 47], [50, 30], [71, 47]], { round: 0.1 }), D, { tone: 0.1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.2) }).paint(flat(45, 50, 11, 14), B, { tone: 0.2 }); p.line(R, 3, 45, 52, 56, 62, 1.6).line(R, 3, 56, 52, 45, 62, 1.6);
    fire(p, 46, 86, 0.75); for (const [x, y] of [[36, 90], [44, 93], [56, 91]]) jar(p, x, y, 0.7, L); old(p, 74, 92, 1.7, V, { look: -0.8, left: [-8, -12] }); pot(p, 90, 92, 0.8); qi(p, 18, 93, 1.7, { helm: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 언덕의 작은 사당. 향을 피우는 장군과 지켜보는 노인
  qjShrine() {
    const p = dusk(); ridge(p, INK.far, 46, 16, 7, 0); pine(p, 14, 60, 1.4); pine(p, 86, 58, 1.2); field(p, 54, INK.grass, -0.2); mound(p, 50, 74, 36, 16, V, true); p.paint(flat(38, 40, 24, 20), R, { tone: 0.2 }).paint(flat(44, 44, 12, 16), B, { tone: 0.2 }).paint(curve([[30, 42], [36, 34], [40, 28], [60, 28], [64, 34], [70, 42], [50, 40]]), I, { tone: 0.6, detail: tile }); slab(p, 50, 60, 6, 9);
    p.paint(ellipse(50, 76, 5, 3), G, { tone: 0.5 }); for (const x of [48, 50, 52]) p.paint(limb(x, 75, 0.4, x, 66, 0.4), R, { tone: 0.9 }); smoke(p, 50, 66, 0.35, 0.6);
    qi(p, 34, 92, 1.7, { back: false, look: 0.8, right: [7, -13] }); old(p, 74, 93, 1.65, K, { look: -0.8, pose: 'fold' }); return p;
  },
  // 바닷가의 두 장수. 늙은 용과 젊은 호랑이를 수놓은 깃발
  qjDragon() {
    const p = day(1.1); waves(p, A, 40, 0.2); ridge(p, V, 44, 12, 8, -0.1); junk(p, 30, 60, 0.95, { ink: R }); junk(p, 72, 54, 0.6, { ink: C }); earth(p, 66, D, 0.3);
    for (const [x, ink] of [[4, N], [80, R]]) flagAt(p, x, 10, 62, ink, null, 1.2); p.line(G, 4, 7, 20, 11, 15, 1.6).line(G, 4, 11, 15, 14, 20, 1.6).line(G, 4, 14, 20, 18, 14, 1.6).paint(ellipse(18, 14, 1.8, 1.6), G, { tone: 1.2 }); p.paint(ellipse(88, 17, 3.6, 3.4), Y, { tone: 0.8 }).line(B, 1, 86, 15, 90, 15, 0.8).line(B, 1, 86, 18, 90, 18, 0.8); for (const d of [-2.4, 2.4]) p.paint(ellipse(88 + d, 13.6, 1.2, 1.2), Y, { tone: 1 });
    const a = at(32, 92, 1.8); person(p, 32, 92, 1.8, N, { hat: INK.hair, skin: J, robe: true, look: 0.8, right: [6.4, -13] }); chinBeard(p, 32, 92, 1.8, E, 4.4); p.paint(curve([a(-4, -22.6), a(-3, -26.6), a(0, -28), a(3, -26.6), a(4, -22.6), a(0, -24)]), I, { tone: 0.8 }).paint(ellipse(...a(0, -29), 1.7, 2.4), A, { tone: 1 }); p.paint(limb(18, 96, 1.2, 14, 40, 1.1), L, { tone: 0.8 });
    qi(p, 66, 92, 1.75, { helm: true, look: -0.8, left: [-6.6, -13] }); return p;
  },
  // 계주의 병영. 활줄이 없는 활을 내미는 늙은 군사
  qjNorth() {
    const p = gloom(); ridge(p, L, 40, 26, 5, 0.2); longWall(p, [[0, 34], [20, 26], [40, 32], [62, 20], [96, 28]], 0.5, -0.2); earth(p, 50, D, -0.1); house(p, 20, 58, 0.95, { roof: L }); bareTree(p, 88, 62, 1.1);
    for (const [x, ink] of [[36, L], [47, K], [58, D], [69, L]]) { ming(p, x, 68, 0.95, { arms: null, ink, beard: E, look: 0 }); } lances(p, [41, 63], 68, 30, 0.7); p.paint(limb(80, 66, 0.7, 88, 40, 0.7), L, { tone: 0.5 });
    ming(p, 64, 92, 1.7, { arms: null, ink: D, beard: E, look: -0.8, left: [-7, -13], right: [-3, -11] }); p.paint(curve([[47, 78], [50, 70], [54, 64], [55, 66], [52, 71], [49, 79]]), L, { tone: 0.8 }); qi(p, 30, 93, 1.75, { helm: true, look: 0.8, right: [8, -13] }); return p;
  },
  // 큰비 속에 꼿꼿이 선 삼천 명과 놀라 바라보는 변방의 군사
  qjRain() {
    const p = gloom(); ridge(p, INK.far, 38, 16, 5, -0.4); earth(p, 42, D, -0.5); for (let r = 0; r < 5; r += 1) for (let k = 0; k < 9 - r; k += 1) ming(p, 34 + k * (6 + r * 1.3) - r * 3, 46 + r * 7.4, 0.42 + r * 0.11, { arms: r % 2 ? 'langxian' : 'spear', look: 0 });
    for (const [x, y, w] of [[20, 80, 12], [60, 88, 14], [88, 84, 8]]) p.paint(ellipse(x, y, w, 2), A, { tone: 0.8 }); house(p, 8, 60, 0.9, { tone: -0.3, roof: L }); ming(p, 10, 82, 1.2, { arms: null, ink: L, look: 0.8, beard: INK.hair, left: [-3, -22], right: [3, -22] }); qi(p, 34, 94, 1.75, { helm: true, look: 0.8, pose: 'down' }); rain(p, 7); rain(p, 11); return p;
  },
  // 산꼭대기의 망루 공사. 벽돌을 지고 오르는 군사들
  qjTower() {
    const p = day(1.1); ridge(p, INK.far, 40, 26, 5, 0.3); longWall(p, [[0, 38], [16, 28], [30, 34], [46, 22], [58, 30]], 0.5, 0.2); beacon(p, 16, 27, 0.4, 0.3); beacon(p, 46, 21, 0.4, 0.3); p.paint(curve([[-4, 100], [-4, 66], [30, 60], [60, 52], [100, 54], [100, 100]]), V, { tone: -0.2, detail: (x, y) => (cloud(x, y, 8, 4) - 0.5) * 2 }); longWall(p, [[0, 66], [30, 60], [58, 54]], 1.1, 0); beacon(p, 74, 60, 1.35, 0);
    for (const x of [58, 92]) p.paint(limb(x, 66, 0.8, x, 20, 0.8), Q, { tone: 0.7 }); for (const y of [32, 46]) p.paint(limb(56, y, 0.7, 94, y, 0.7), Q, { tone: 0.9 }); p.paint(curve([[20, 100], [34, 78], [60, 62], [68, 64], [48, 82], [44, 100]]), D, { tone: 0.3 });
    for (const [x, y, s] of [[58, 70, 0.7], [48, 78, 0.9]]) { ming(p, x, y, s, { arms: null, cloth: R, back: true }); for (let k = 0; k < 3; k += 1) p.paint(flat(x - 4 * s, y - (13 + k * 3) * s, 8 * s, 2.6 * s), K, { tone: 0.9 }); }
    qi(p, 30, 94, 1.7, { look: 0.8, left: [-3, -14], right: [3.4, -14] }); p.paint(flat(22, 66, 17, 5), K, { tone: 1 }); ming(p, 82, 94, 1.5, { arms: null, cloth: R, look: -0.8, left: [-7, -14], beard: INK.hair }); p.paint(flat(64, 72, 10, 4), K, { tone: 0.9 }); return p;
  },
  // 들판에 둘러친 싸움 수레와 그 안의 말과 대포
  qjCart() {
    const p = day(1.2); ridge(p, INK.far, 38, 14, 6, 0.3); field(p, 40, Q, 0); for (const x of [6, 14, 22, 78, 86, 94]) hu(p, x, 46, 0.35, { ink: O }); for (const [x, y] of [[20, 58], [42, 56], [64, 56], [86, 58]]) wagon(p, x, y, 0.66, 0.1); for (const x of [31, 53, 75]) flagAt(p, x, 34, 22, R, null, 0.5);
    standing(p, 14, 74, 0.8, INK.horse, { saddle: M }); standing(p, 32, 75, 0.8, INK.ginger, { saddle: M }); wagon(p, 76, 80, 1.15, 0.2); troop(p, [50, 58], 74, 0.75, { arms: 'spear' });
    qi(p, 34, 94, 1.65, { helm: true, look: 0.8, right: [8, -13] }); ming(p, 62, 95, 1.5, { arms: null, beard: INK.hair, look: -0.8, pose: 'hip' }); return p;
  },
  // 희봉구 성문 앞의 눈밭. 흰옷을 입고 엎드린 추장과 묶인 숙부
  qjWhite() {
    const p = gloom(); ridge(p, INK.far, 40, 24, 4, 0.2); longWall(p, [[0, 30], [24, 24], [40, 34]], 0.7, 0); longWall(p, [[70, 34], [96, 26]], 0.7, 0); gate(p, 54, 54, 0.95, -0.1); earth(p, 54, W, 0.2); for (const [x, y, s] of [[70, 62, 0.6], [79, 63, 0.6], [88, 62, 0.6]]) hu(p, x, y, s, { ink: L, look: -0.8, pose: 'fold' });
    kneeler(p, 66, 90, 1.7, W, { side: -1, skin: T, tone: 0.9 }); hu(p, 88, 90, 1.4, { ink: R, look: -0.8, pose: 'fold' }); hu(p, 14, 90, 1.5, { ink: O, bare: true, hair: E, beard: E, look: 0.8, pose: 'fold' }); for (const y of [74, 78]) p.line(D, 4, 8, y, 20, y - 1, 1.4); ming(p, 26, 74, 1, { arms: 'spear', look: 0.8 }); qi(p, 40, 93, 1.7, { helm: true, look: 0.8, right: [7.6, -12] }); flakes(p, 46, 3); return p;
  },
  // 재상의 서재. 촛불 앞의 장거정과 벽에 걸린 북쪽 지도
  qjPatron() {
    const p = hallRoom(48, 34, L, 56); p.paint(flat(26, 12, 44, 32), C, { tone: 0.4 }); for (const pts of [[[29, 26], [36, 20], [44, 25], [54, 18], [66, 23]]]) pts.slice(1).forEach(([x, y], i) => p.line(K, 0, ...pts[i], x, y, 2)); for (const [x, y] of [[36, 20], [54, 18], [66, 23]]) p.paint(flat(x - 1.4, y - 3, 3, 4), R, { tone: 0.7 }); p.line(A, 2, 30, 40, 48, 32, 1.6).line(A, 2, 48, 32, 68, 36, 1.6);
    carpet(p, 72, 42, INK.osman); officer(p, 34, 78, 1.75, R, { sit: true, long: 6, look: 0.8, right: [6.4, -12] }); desk(p, 46, 82, 20); scrollText(p, 40, 77, 16, 6, 5); taper(p, 30, 82, 1.1); taper(p, 63, 82, 1.1); for (let k = 0; k < 4; k += 1) p.paint(flat(82, 56 - k * 4, 13, 3.6), [N, R, V, L][k], { tone: 0.6 }); qi(p, 80, 93, 1.7, { look: -0.8, pose: 'fold' }); return p;
  },
  // 등주의 겨울 바다. 창가에 앉은 늙은 척계광과 약그릇을 든 아우
  qjWinter() {
    const p = room(48, 30, L, 60); p.paint(flat(16, 10, 50, 34), INK.far, { tone: 1.6 }).paint(flat(16, 28, 50, 16), A, { tone: 0.5, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 7, 3) - 0.5) * 2 }); boat(p, 30, 32, 0.3); boat(p, 52, 34, 0.36); for (const x of [15, 40, 65]) p.paint(flat(x, 8, 2.4, 38), L, { tone: 0.8 }); p.paint(flat(13, 44, 56, 3.4), L, { tone: 1 }).paint(flat(13, 7, 56, 3), L, { tone: 0.9 });
    for (let r = 0; r < 3; r += 1) for (let k = 0; k < 4; k += 1) p.paint(flat(74 + (k % 2), 50 - r * 13 - k * 3, 17, 2.8), [N, R, V, L, A][(r * 2 + k) % 5], { tone: 0.6 }); for (let r = 0; r < 3; r += 1) p.paint(flat(72, 53 - r * 13, 22, 1.8), L, { tone: 0.9 });
    p.paint(limb(7, 62, 0.9, 7, 24, 0.9), L, { tone: 0.6 }).paint(shape([[7, 9], [9.6, 18], [7, 24], [4.4, 18]], { round: 0.5 }), S, { tone: 1.1 }).paint(curve([[4.6, 24], [9.4, 24], [10, 31], [7, 29], [4, 31]]), R, { tone: 0.8 }); bench(p, 34, 84, 18); qi(p, 34, 78, 1.8, { sit: true, old: true, ink: K, look: -0.6, right: [4, -9] }); paper(p, 44, 82, 10, 7);
    qi(p, 74, 93, 1.65, { ink: A, look: -0.8, left: [-7, -13] }); bowl(p, 62, 72, 1.2, W); smoke(p, 62, 69, 0.3, 1); return p;
  },
  // 1599년의 평원대. 큰 비석을 올려다보는 조선 선비와 항구의 장삿배
  qjStele() {
    const p = day(1.4); sun(p, 14, 18, 5); waves(p, A, 40, 0.4); for (const [x, y, s, ink] of [[14, 50, 0.42, C], [34, 46, 0.3, R], [30, 58, 0.55, D]]) junk(p, x, y, s, { ink }); p.paint(curve([[-4, 100], [-4, 74], [30, 70], [54, 62], [100, 58], [100, 100]]), K, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 5) - 0.5) * 1.6 }); house(p, 84, 62, 0.8, { roof: INK.sea }); pine(p, 94, 72, 1.1);
    slab(p, 60, 84, 24, 56); const strokes = [[[-2.4, -2, 2.4, -2.4], [0, -4, 0, 4], [-2.4, 1, 2.6, 0.6]], [[-2.4, -3, 2.4, -3], [-2, -3, -2.6, 4], [2.2, -3, 2.2, 3.6], [-2, 0.4, 2.2, 0.2]], [[0, -4, -2.8, 3.6], [0, -1, 2.8, 3.8], [-2.4, -2, 2.4, -2.2]], [[-2.6, -3.4, 2.6, -3.6], [0, -3.4, 0, 3.6], [-2.8, 3.6, 2.8, 3.4], [-2, 0, 2, 0]]];
    for (let k = 0; k < 2; k += 1) for (let i = 0; i < 4; i += 1) for (const [a, b, c, d] of strokes[(i * 3 + k * 2 + (i > 1 ? 1 : 0)) % 4]) p.line(R, 1, 55.6 + k * 9 + a, 38 + i * 11 + b, 55.6 + k * 9 + c, 38 + i * 11 + d, 1);
    commoner(p, 84, 88, 1.2, V, { skin: F, look: -0.8, pose: 'fold' }); const a = at(32, 93, 1.75); person(p, 32, 93, 1.75, W, { hat: INK.hair, skin: F, robe: true, look: 0.8, left: [-2, -10], right: [4, -12] }); chinBeard(p, 32, 93, 1.75, INK.hair, 1.6); p.paint(ellipse(...a(0, -23.6), 11, 2.4), B, { tone: 0.9 }).paint(curve([a(-3, -23.6), a(-2.4, -29.6), a(2.4, -29.6), a(3, -23.6)]), B, { tone: 1.2 }); paper(p, 37, 74, 8, 6); arrowAt(p, 34, 70, 38, 74, 0.6); return p;
  },
};
