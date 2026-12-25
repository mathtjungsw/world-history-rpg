import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, flakes, ridge, sky, starry } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { at, chinBeard, commoner, earth, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { field, paving, sun, wall } from './scenes-hellas.js';
import { arrowAt, bowAt, day, hallRoom, house, lances, woman, yurt } from './scenes-huoqubing.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar, lattice } from './scenes-qijiguang.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { gate, willow } from './scenes-tang.js';
import { dust, goblet, paper, smoke, tears } from './scenes-timur.js';
import { grazing } from './scenes-steppe.js';
import { bareTree, bowl, desk, elder, lantern, moon, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 이원호 편의 배경. 푸른 일산과 두 깃발, 동쪽 집에서 들리는 쇠 가는 소리, 정수리를 미는 가위, 해골 잔, 낙타 위의 투석기, 벽에 쓴 이름, 상자 속의 방, 황금과 바꾼 물,
// 대추와 거북 그림, 흰 홑옷, 잃어버린 보검은 『송사』와 『몽계필담』, 『요사』, 『서하서사』에 나온 물건이고, 무덤은 하란산 기슭의 서하 왕릉을 떠올렸다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 사람을 죽이거나 다치게 한 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, P = INK.huanchu, J = INK.jujube, Q = INK.bamboo;
const X = INK.tangut, M = INK.dasong, Z = INK.huihe, O = INK.khitan;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const locksOf = (x, y) => (Math.floor(x * 1.4 + y * 0.6) % 3 === 0 ? -0.9 : 0.3);

// ---- 사람

export const collar = (p, a, trim = C) => p.paint(curve([a(-3, -17), a(0, -15.2), a(3, -17), a(2.4, -15), a(0, -13.6), a(-2.4, -15)]), trim, { tone: 0.7 });
export const beltOf = (p, a, s, ink = G) => p.paint(limb(...a(-3.7, -10), 0.7 * s, ...a(3.7, -10), 0.7 * s), ink, { tone: 0.8 });
export const plates = (p, x, yy, s, metal) => { const a = at(x, yy, s); p.paint(curve([a(-3.6, -16.4), a(3.6, -16.4), a(3.4, -8.8), a(-3.4, -8.8)]), metal, { tone: 0.8, detail: (u, v) => (Math.floor((v - yy) / s * 1.1 + 60) % 2 === 0 || Math.floor((u - x) / s * 1.1 + 60) % 3 === 0 ? -0.8 : 0.4) }); beltOf(p, a, s, L); };
// 매끈하게 민 머리. person이 그린 머리카락 결을 덮는다
export const pate = (p, a, skin) => p.paint(curve([a(-3.7, -20.8), a(-3.9, -22.8), a(-2.7, -25), a(0, -25.8), a(2.7, -25), a(3.9, -22.8), a(3.7, -20.8), a(2.6, -21.4), a(0, -21.7), a(-2.6, -21.4)]), skin, { tone: 0.75, contrast: 2.4, edge: false });
// 정수리를 밀고 귀 앞에만 머리를 늘어뜨린 서하 사람. armor면 쇠 미늘 갑옷
const xia = (p, x, y, s, ink = X, { armor = null, arms = null, beard = INK.hair, long = 0.8, trim = R, skin = T, hair = INK.hair, ring = G, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: skin, skin, robe: !armor, legs: L, tone: 0.4, spear: arms === 'spear', ...more, wear: () => { if (more.back) return; if (armor) plates(p, x, yy, s, armor); else { collar(p, a, trim); beltOf(p, a, s, L); } } });
  if (!more.back) pate(p, a, skin);
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  for (const side of [-1, 1]) p.paint(curve([a(side * 3.2, -24.6), a(side * 4.8, -23.8), a(side * 5.2, -19), a(side * 4.6, -15.6), a(side * 3.7, -19.4)]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: locksOf }).paint(ellipse(...a(side * 4.5, -17.6), 0.8 * s, 0.9 * s), ring, { tone: 1.4 });
  if (more.back) p.paint(curve([a(-3.6, -21.6), a(3.6, -21.6), a(3, -16.4), a(-3, -16.4)]), hair, { tone: 0.4, detail: locksOf });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
// 금박 구름 관을 쓴 서하의 장군
const chief = (p, x, y, s, ink = X, { metal = G, plain = false, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); xia(p, x, y, s, ink, { armor: plain ? null : S, ...more });
  p.paint(curve([a(-4.2, -22), a(-4, -26.6), a(0, -28.6), a(4, -26.6), a(4.2, -22), a(0, -23.4)]), B, { tone: 0.9 }).paint(curve([a(-3.2, -23), a(-3.4, -26), a(-1.8, -26), a(-1.8, -29), a(0, -31.4), a(1.8, -29), a(1.8, -26), a(3.4, -26), a(3.2, -23), a(0, -24)]), metal, { tone: 1.2 }).paint(ellipse(...a(0, -26.4), 0.8 * s, 1 * s), R, { tone: 1.3 }).paint(limb(...a(-4.2, -22.4), 0.5 * s, ...a(4.2, -22.4), 0.5 * s), R, { tone: 1 });
};
// 이원호. young 붉은 옷과 검은 관, 그 밖에는 흰 옷과 붉은 안을 댄 흰 모전 관, 뒤로 늘인 붉은 끈. ink로 옷 빛깔을 바꾼다
const li = (p, x, y, s, { young = false, ink = young ? R : W, crown = true, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (crown && !young) for (const [d, w] of [[-4.6, 1.5], [-6.2, 1.2]]) p.paint(limb(...a(-3, -25), w * s, ...a(d, -19), w * s), R, { tone: 0.8 }).paint(limb(...a(d, -19), w * s, ...a(d - 1.2, -11.6), w * 0.7 * s), R, { tone: 1 });
  person(p, x, y, s, ink, { hat: crown ? INK.hair : T, skin: T, robe: true, tone: 0.6, ...more, wear: () => { if (more.back) return; collar(p, a, young ? B : R); beltOf(p, a, s, G); p.paint(limb(...a(-1.6, -14.6), 0.6 * s, ...a(1.6, -10.6), 0.6 * s), young ? B : R, { tone: 0.6 }); } });
  if (!young && !more.back) chinBeard(p, x, yy, s, INK.hair, 1.2);
  for (const side of [-1, 1]) p.paint(ellipse(...a(side * 4.4, -18), 0.85 * s, 1 * s), G, { tone: 1.4 });
  if (!crown) { pate(p, a, T); for (const side of [-1, 1]) p.paint(curve([a(side * 3.2, -24.6), a(side * 4.8, -23.8), a(side * 5, -19), a(side * 3.7, -19.4)]), INK.hair, { tone: 0.4 }); return; }
  if (young) { p.paint(curve([a(-4.1, -22), a(-3.8, -27.4), a(0, -29), a(3.8, -27.4), a(4.1, -22), a(0, -23.4)]), B, { tone: 1 }).paint(limb(...a(-4, -22.6), 0.5 * s, ...a(4, -22.6), 0.5 * s), G, { tone: 1 }); return; }
  p.paint(curve([a(-4.3, -22), a(-3.9, -27), a(0, -30), a(3.9, -27), a(4.3, -22), a(0, -23.4)]), W, { tone: 1 }).paint(curve([a(-5.6, -25), a(-4.3, -23.4), a(0, -24.6), a(4.3, -23.4), a(5.6, -25), a(4.6, -21.7), a(0, -22.9), a(-4.6, -21.7)]), R, { tone: 1 }).paint(limb(...a(-4, -24), 0.35 * s, ...a(4, -24), 0.35 * s), G, { tone: 1.3 });
  if (!more.back) p.paint(curve([a(0, -29.4), a(1.3, -27.2), a(0, -25), a(-1.3, -27.2)]), G, { tone: 1.4 }).paint(ellipse(...a(0, -27.2), 0.5 * s, 0.7 * s), R, { tone: 1.4 });
};
// 두 날개가 옆으로 곧게 뻗은 복두를 쓴 송나라 벼슬아치
export const clerk = (p, x, y, s, ink = R, { beard = INK.hair, long = 1.4, skin = F, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin, robe: true, tone: 0.5, ...more, wear: () => { if (!more.back) { collar(p, a, C); beltOf(p, a, s, B); } } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  p.paint(limb(...a(-9, -24.4), 0.5 * s, ...a(9, -24.4), 0.5 * s), B, { tone: 0.7 }).paint(curve([a(-4, -22), a(-3.9, -25.6), a(-3, -28.6), a(3, -28.6), a(3.9, -25.6), a(4, -22), a(0, -23.2)]), B, { tone: 1 });
};
// 둥근 전립에 붉은 술을 단 송나라 군사
export const song = (p, x, y, s, { ink = M, arms = 'spear', metal = I, plume = R, beard = null, long = 1, cap = I, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin: T, robe: false, legs: L, spear: arms === 'spear', ...more, wear: () => { if (!more.back) plates(p, x, yy, s, metal); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  p.paint(ellipse(...a(0, -23), 5.6 * s, 1.5 * s), cap, { tone: 0.7 }).paint(curve([a(-3.7, -23), a(-3.2, -26.6), a(0, -28.4), a(3.2, -26.6), a(3.7, -23)]), cap, { tone: 1 }).paint(ellipse(...a(0, -29), 1.6 * s, 1.5 * s), plume, { tone: 1.2 });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
// 앞머리를 밀고 털옷을 입은 거란 사람. crown이면 털모자
export const liao = (p, x, y, s, { ink = O, crown = null, armor = null, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); xia(p, x, y, s, ink, { trim: H, ring: A, armor, ...more });
  if (!more.back && !armor) p.paint(curve([a(-4, -16.4), a(0, -14.4), a(4, -16.4), a(3.4, -13.6), a(0, -12.4), a(-3.4, -13.6)]), H, { tone: 0.8 });
  if (crown) p.paint(curve([a(-3.7, -23.4), a(-3, -27.6), a(0, -29), a(3, -27.6), a(3.7, -23.4)]), crown, { tone: 0.9 }).paint(curve([a(-4.7, -21.8), a(-4.5, -24.6), a(0, -25.6), a(4.5, -24.6), a(4.7, -21.8), a(0, -23)]), H, { tone: 0.8, detail: (u, v) => (noise(Math.floor(u * 2), Math.floor(v * 2), 3) - 0.5) * 2 }).paint(ellipse(...a(0, -27), 0.8 * s, 1 * s), G, { tone: 1.3 });
};
export const lady = (p, x, y, s, ink, more = {}) => woman(p, x, y, s, ink, more);
export const queen = (p, x, y, s, ink, more = {}) => { lady(p, x, y, s, ink, more); const a = at(x, y, s); p.paint(curve([a(-3.4, -25), a(-3.2, -28), a(-1.6, -27), a(0, -31), a(1.6, -27), a(3.2, -28), a(3.4, -25), a(0, -26)]), G, { tone: 1.2 }); };
const crowd = (p, xs, y, s, more = {}) => xs.forEach((x, i) => commoner(p, x, y + (i % 2) * 2 * s, s, [D, V, K, J, A, Q][i % 6], { look: x < 48 ? 0.8 : -0.8, ...(i % 3 === 0 ? { pose: 'raise' } : {}), ...more }));
const troop = (p, xs, y, s, more = {}) => xs.forEach((x, i) => xia(p, x, y + (i % 2) * 1.4 * s, s, X, { armor: I, arms: 'spear', beard: null, ...more }));
const camp = (p, xs, y, s, more = {}) => xs.forEach((x, i) => song(p, x, y + (i % 2) * 1.4 * s, s, more));
const monk = (p, x, y, s, ink = INK.dawn, more = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, ink, { hat: more.skin ?? U, skin: U, robe: true, ...more, wear: () => { if (!more.back) p.paint(limb(...a(3.4, -16.4), 1 * s, ...a(-3, -8), 1.1 * s), J, { tone: 0.6 }); } }); if (!more.back) pate(p, a, more.skin ?? U); };
// 한쪽 무릎을 꿇은 서하 사람. 머리를 밀고 귀 뒤에만 남겼다
const bend = (p, x, y, s, ink, side, skin = T) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; kneeler(p, x, y, s, ink, { side, hat: skin, skin }); p.paint(ellipse(...a(1.4, -19), 3.4 * s, 2.7 * s), skin, { tone: 0.8, contrast: 2.4 }).paint(ellipse(...a(2, -17.4), 2.6 * s, 2.4 * s), skin, { tone: 0.6, contrast: 2.4, edge: false }).paint(ellipse(...a(3.3, -17.6), 0.4 * s, 0.55 * s), B, { tone: -2, edge: false }).paint(curve([a(-1.6, -20.4), a(0.2, -20), a(0.4, -16.6), a(-0.8, -14), a(-2.2, -15.6)]), INK.hair, { tone: 0.5, detail: locksOf }).paint(ellipse(...a(0.4, -15.6), 0.8 * s, 0.9 * s), G, { tone: 1.4 }); };

// ---- 물건

export const canopy = (p, x, y, w, ink = A) => { p.paint(limb(x, y, 0.8, x, y + 44, 0.9), L, { tone: 0.7 }); p.paint(curve([[x - w, y + 5], [x - w * 0.6, y - 1], [x, y - 4], [x + w * 0.6, y - 1], [x + w, y + 5], [x, y + 3]]), ink, { tone: 0.7, detail: (u) => (Math.floor((u - x) / w * 5 + 20) % 2 ? -0.5 : 0.3) }); for (let i = -3; i <= 3; i += 1) p.paint(limb(x + i * w * 0.3, y + 4, 0.5, x + i * w * 0.3, y + 7, 0.4), G, { tone: 1 }); };
const helan = (p, y, tone = 0) => {
  ridge(p, INK.far, y, 24, 11, tone + 0.3);
  const line = (seed, tall) => Array.from({ length: 33 }, (_, i) => [i * 3, y + 3 - tall * (0.35 + cloud(i * 3, 10, 17, seed) * 0.8 + (noise(i, 3, seed) - 0.5) * 0.22 + (i % 2 ? 0.1 : 0))]);
  for (const [seed, tall, ink, t] of [[5, 24, INK.far, -0.1], [8, 14, K, 0]]) p.paint(shape([[-2, y + 12], ...line(seed, tall), [98, y + 12]], { round: 0 }), ink, { tone: tone + t, detail: (u, v) => (Math.floor(u * 0.45 + v * 0.8 + cloud(u, v, 6, seed) * 5) % 4 === 0 ? -1 : 0.2) + (cloud(u, v, 5, 6) - 0.5) });
};
export const curtain = (p, x, y, w, h, ink = R, tone = 0) => p.paint(shape([[x, y], [x + w, y], [x + w + 1, y + h], [x - 1, y + h]], { round: 0 }), ink, { tone: tone + 0.3, detail: (u) => Math.sin(u * 1.3) * 0.9 });
export const wallOf = (p, y, h, { from = 0, to = SIZE, tone = 0, ink = INK.adobe } = {}) => { p.paint(flat(from, y, to - from, h), ink, { tone: tone + 0.2, detail: (u, v) => (Math.floor(v) % 6 === 0 ? -0.8 : 0) + (cloud(u, v, 8, 4) - 0.5) }); for (let x = from; x < to - 3; x += 8) p.paint(flat(x, y - 4, 5, 5), ink, { tone: tone + 0.5 }); };
const bed = (p, x, y, w, ink = Y) => { p.paint(flat(x, y, w, 6), L, { tone: 0.7 }); for (const d of [1, w - 4]) p.paint(flat(x + d, y + 6, 3, 7), L, { tone: 0 }); p.paint(flat(x + 1, y - 3.4, w - 2, 4), ink, { tone: 0.6 }); };
export const rug = (p, y, ink = R) => p.paint(shape([[16, y], [80, y], [92, 96], [4, 96]], { round: 0 }), ink, { tone: 0, detail: (x, v) => (Math.floor(x + v) % 12 === 0 || Math.floor(x - v + 96) % 12 === 0 ? 0.9 : 0) });
// 네모반듯하고 획이 많은 서하 글자
const glyph = (p, x, y, s, ink = B, k = 0) => { const l = (a, b, c, d) => p.line(ink, 1, x + a * s, y + b * s, x + c * s, y + d * s, 0.2 * s + 0.35), on = (n) => (k * 7 + n * 5 + Math.floor(k / 3) * n) % 3 !== 0; l(0, 0.7, 4.4, 0.7); l(0.5, 1, 0.2, 5); if (on(1)) l(2.2, 0, 2.2, 5); else { l(2.4, 0, 2.4, 2.4); l(2.4, 2.8, 1.2, 5); l(2.6, 2.8, 4.4, 5); } if (on(2)) l(0.3, 2.5, 4.3, 2.5); if (on(3)) { l(4, 0.8, 4, 5); l(1.2, 4.7, 4, 4.7); } if (on(4)) l(1.2, 3.7, 3.4, 3.7); if (on(5)) l(3.2, 0, 3.2, 2.4); if (!on(6)) l(1.1, 0, 1.1, 2.4); };
const script = (p, x, y, w, h, s = 1.2, ink = C) => { p.paint(shape([[x, y], [x + w, y - 0.6], [x + w, y + h - 0.6], [x, y + h]], { round: 0.02 }), ink, { tone: 1 }); let k = 0; for (let v = y + 1.6; v + 5 * s < y + h; v += 6.4 * s) for (let u = x + 1.6; u + 4.4 * s < x + w; u += 5.8 * s) glyph(p, u, v, s, B, k += 1); };
export const books = (p, x, y, n) => { for (let i = 0; i < n; i += 1) p.paint(flat(x + (i % 2), y - i * 2.6, 11, 2.4), [A, J, V, N][i % 4], { tone: 0.5 }).paint(flat(x + 9 + (i % 2), y - i * 2.6 + 0.4, 2, 1.6), C, { tone: 1 }); };
const lute = (p, x, y, s) => p.paint(ellipse(x, y, 4 * s, 5 * s), J, { tone: 0.9 }).paint(limb(x, y - 4 * s, 0.9 * s, x + 2 * s, y - 13 * s, 0.7 * s), L, { tone: 0.6 }).paint(limb(x + 2 * s, y - 13 * s, 0.9 * s, x + 4 * s, y - 14 * s, 0.6 * s), B, { tone: 0.8 }).line(C, 3, x, y + 3 * s, x + 1.6 * s, y - 12 * s, 0.6);
export const sheep = (p, x, y, s, ink = C) => { for (const d of [-3, -1.4, 2, 3.4]) p.paint(limb(x + d * s, y - 3 * s, 0.6 * s, x + d * s, y, 0.5 * s), INK.umber, { tone: 0 }); p.paint(ellipse(x, y - 5 * s, 5.4 * s, 3.4 * s), ink, { tone: 0.7, detail: (u, v) => (noise(Math.floor(u), Math.floor(v), 2) - 0.5) * 2 }).paint(ellipse(x + 5.4 * s, y - 6.6 * s, 2.2 * s, 1.7 * s, 20), INK.umber, { tone: 0.6 }).paint(ellipse(x + 3.8 * s, y - 7.8 * s, 1.1 * s, 0.6 * s), INK.umber, { tone: 0.3 }); };
const mouse = (p, x, y, s, side = 1) => p.paint(ellipse(x, y, 2.6 * s, 1.5 * s), INK.ginger, { tone: 0.8 }).paint(ellipse(x + side * 2.4 * s, y - 0.4 * s, 1.2 * s, 1 * s), INK.ginger, { tone: 1.1 }).paint(ellipse(x + side * 1.8 * s, y - 1.5 * s, 0.6 * s, 0.6 * s), INK.ginger, { tone: 0.4 }).line(L, 2, x - side * 2.4 * s, y + 0.4, x - side * 5 * s, y - 0.8 * s, 0.6);
const skull = (p, x, y, s) => p.paint(curve([[x - 3.6 * s, y - 3 * s], [x + 3.6 * s, y - 3 * s], [x + 3 * s, y + 0.6 * s], [x + 1.4 * s, y + 2 * s], [x - 1.4 * s, y + 2 * s], [x - 3 * s, y + 0.6 * s]]), C, { tone: 0.9 }).paint(ellipse(x, y - 3 * s, 3.7 * s, 1 * s), G, { tone: 1.2 }).paint(ellipse(x, y - 3 * s, 2.8 * s, 0.6 * s), J, { tone: 0.6 }).paint(ellipse(x - 1.3 * s, y - 0.4 * s, 0.9 * s, 1 * s), B, { tone: 0 }).paint(ellipse(x + 1.3 * s, y - 0.4 * s, 0.9 * s, 1 * s), B, { tone: 0 });
const stupa = (p, x, y, s, tone = 0) => { for (const [d, w, h] of [[0, 9, 5], [-5, 7.6, 9], [-14, 6.6, 8], [-22, 5.6, 7.4], [-29.4, 4.6, 6.6], [-36, 3.6, 6]]) p.paint(flat(x - w * s, y + (d - h) * s, w * 2 * s, h * s), INK.adobe, { tone: tone + 0.4, detail: (u) => (Math.abs(u - x) < 1.2 * s && d < 0 ? -2 : 0) }).paint(flat(x - (w + 1) * s, y + (d - h) * s, (w + 1) * 2 * s, 1.4 * s), L, { tone: tone + 0.6 }); p.paint(shape([[x - 2.4 * s, y - 42 * s], [x + 2.4 * s, y - 42 * s], [x, y - 52 * s]], { round: 0.2 }), G, { tone: tone + 1 }); };
const tomb = (p, x, y, s, tone = 0) => p.paint(curve([[x - 12 * s, y], [x - 9.6 * s, y - 9 * s], [x - 6 * s, y - 17 * s], [x - 1.4 * s, y - 23 * s], [x + 1.8 * s, y - 23 * s], [x + 6 * s, y - 16 * s], [x + 9.4 * s, y - 9 * s], [x + 12 * s, y]]), INK.adobe, { tone: tone + 0.3, detail: (u, v) => (Math.floor((y - v) / s) % 5 === 0 ? -0.9 : 0) + (cloud(u, v, 4, 3) - 0.5) * 1.6 + (u > x + 2 * s ? -0.6 : 0.2) });
export const sling = (p, x, y, s) => { for (const [a, b] of [[-5, -1.6], [5, 1.6]]) p.paint(limb(x + a * s, y, 0.9 * s, x + b * s, y - 13 * s, 0.8 * s), L, { tone: 0.6 }); p.paint(limb(x - 11 * s, y - 9 * s, 0.9 * s, x + 13 * s, y - 20 * s, 0.7 * s), Q, { tone: 0.9 }).paint(ellipse(x + 14 * s, y - 20 * s, 2.4 * s, 2 * s), L, { tone: 0.5 }).paint(ellipse(x + 14 * s, y - 21.6 * s, 1.9 * s, 1.8 * s), K, { tone: 1.1 }); };

export const LIYUANHAO = {
  // 변방의 시장. 푸른 일산과 두 깃발 앞의 붉은 옷 젊은이, 기둥 뒤에서 붓을 든 화가
  lhMarket() {
    const p = day(); ridge(p, D, 40, 12, 6, 0.2); wallOf(p, 34, 22, { tone: -0.1 }); house(p, 14, 58, 0.9, { roof: L, wall: D }); earth(p, 58, D, 0.2); for (const [x, ink] of [[80, V], [62, J]]) { p.paint(shape([[x - 12, 48], [x + 12, 48], [x + 9, 40], [x - 9, 40]], { round: 0 }), ink, { tone: 0.6, detail: (u) => (Math.floor(u) % 5 < 2 ? 0.8 : -0.2) }); for (const d of [-10, 10]) p.paint(limb(x + d, 66, 0.8, x + d, 48, 0.8), L, { tone: 0.4 }); basket(p, x - 4, 67, 0.8); jar(p, x + 6, 67, 0.7, INK.terracotta); }
    flagAt(p, 28, 16, 50, R, G, 1); flagAt(p, 64, 14, 50, R, G, 1); xia(p, 34, 72, 1.1, V, { look: 0.8 }); canopy(p, 47, 26, 17); standing(p, 24, 88, 1.15, B, { saddle: R }); li(p, 50, 93, 1.8, { young: true, look: 0.8, pose: 'hip' }); bowAt(p, 38, 82, 1.1, -1);
    p.paint(limb(76, 96, 1.6, 76, 50, 1.5), L, { tone: 0.5 }); clerk(p, 87, 93, 1.45, K, { look: -0.8, left: [-5, -12], right: [-1, -9] }); paper(p, 77, 78, 9, 10); p.paint(limb(79, 74, 0.6, 84, 70, 0.6), Q, { tone: 0.9 }).paint(ellipse(76.6, 78, 2, 2.4), B, { tone: 1.4 }); return p;
  },
  // 풀밭의 말 떼. 손을 들어 심부름꾼을 가로막은 소년과 화난 아버지
  lhPasture() {
    const p = day(1.6); helan(p, 40); field(p, 46, INK.grass, 0.1); for (const [x, y, c] of [[12, 56, INK.horse], [28, 53, B], [44, 58, L], [80, 55, C], [92, 60, INK.ginger]]) grazing(p, x, y, 0.55, c); yurt(p, 66, 60, 0.85, { ink: C, trim: R }); jar(p, 88, 74, 0.8, INK.terracotta); basket(p, 78, 75, 1); for (const [x, y] of [[8, 74], [15, 76]]) p.paint(flat(x - 5, y - 6, 11, 5), x === 8 ? R : A, { tone: 0.7, detail: (u) => (Math.floor(u) % 4 === 0 ? -0.8 : 0.2) });
    chief(p, 76, 92, 1.75, R, { plain: true, beard: I, long: 2.4, look: -0.8, left: [-8.4, -14.6] }); li(p, 48, 92, 1.3, { young: true, look: 0.8, pose: 'open' }); bend(p, 20, 92, 1.55, D, 1, T); return p;
  },
  // 강가의 신부 행렬. 요나라의 수레와 언덕을 덮은 맞이 기병
  lhWedding() {
    const p = dusk(); ridge(p, INK.far, 40, 16, 4, -0.2); p.paint(curve([[0, 58], [0, 40], [22, 34], [48, 42], [60, 58]]), INK.grass, { tone: -0.5, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 2 }); for (let i = 0; i < 11; i += 1) rider(p, 4 + (i * 9) % 46, 45 + Math.floor(i / 5) * 5 + (i % 3), 0.38, X, i % 2 ? INK.horse : B); lances(p, [6, 14, 22, 30, 38, 46], 46, 16, 0.6);
    earth(p, 58, D, -0.2); flagAt(p, 92, 18, 46, O, H, 1); p.paint(flat(58, 44, 28, 24), R, { tone: 0.2 }).paint(curve([[54, 45], [62, 36], [72, 32], [82, 36], [90, 45]]), G, { tone: 0.7 }); curtain(p, 60, 46, 8, 20, Y, 0.3); curtain(p, 77, 46, 8, 20, Y, 0); lady(p, 72.5, 67, 0.95, O, { look: -0.4 }); for (const x of [62, 83]) p.paint(ellipse(x, 72, 7, 7), L, { tone: 0.6 }).paint(ellipse(x, 72, 5, 5), D, { tone: -0.6 }).paint(ellipse(x, 72, 1.6, 1.6), G, { tone: 1 });
    ox(p, 44, 78, 0.95, L); liao(p, 84, 93, 1.55, { crown: B, look: -0.8, pose: 'fold' }); li(p, 24, 93, 1.75, { ink: R, young: true, look: 0.8, right: [7, -12] }); return p;
  },
  // 조서를 받는 뜰. 멀찍이 선 젊은 왕과 귀를 기울이는 송나라 사신, 담 너머의 불빛
  lhEnvoyHall() {
    const p = gloom(); wallOf(p, 34, 24, { ink: K, tone: -0.4 }); for (const x of [74, 90]) { p.paint(ellipse(x, 34, 11, 7), INK.dawn, { tone: 1.6, edge: false, contrast: 0.5, clip: (u, v) => v < 30 }); } house(p, 82, 46, 0.9, { roof: I, wall: L, tone: -0.6 }); for (const [x, y] of [[74, 26], [80, 22], [88, 25], [84, 18], [70, 20]]) p.dot(INK.dawn, 4, x, y, 1, 1); hall(p, 28, 56, 0.72, -0.2); paving(p, 58, K, -0.3);
    p.paint(flat(52, 72, 16, 3), L, { tone: 0.8 }); for (const x of [54, 64]) p.paint(flat(x, 75, 2, 8), L, { tone: 0.2 }); goblet(p, 57, 72, 1); bowl(p, 64, 72, 1, G); clerk(p, 80, 93, 1.75, V, { look: 0.8, right: [5.6, -18], left: [-6, -11] }); scrollText(p, 63, 72, 9, 7, 3); chief(p, 8, 88, 1.3, X, { look: 0.8 }); li(p, 28, 93, 1.8, { look: -0.8, pose: 'hip', ink: R }); xia(p, 46, 84, 1.1, V, { look: 0.8, pose: 'fold' }); return p;
  },
  // 머리를 미는 광장. 가위를 든 이발사와 바닥에 쌓인 머리카락, 털 깎은 양
  lhShaving() {
    const p = day(1.5); helan(p, 40, 0.1); wallOf(p, 40, 18, { tone: 0 }); earth(p, 57, D, 0.2); for (const [x, y] of [[10, 66], [20, 68], [80, 66], [90, 68]]) xia(p, x, y, 0.85, x % 20 === 0 ? A : V, { beard: null, look: x < 48 ? 0.8 : -0.8 }); paper(p, 60, 50, 14, 11); p.paint(limb(60, 72, 0.9, 60, 44, 0.9), L, { tone: 0.5 }); script(p, 53, 44, 14, 12, 0.9);
    li(p, 72, 90, 1.7, { look: -0.8, crown: false, left: [-6.4, -13] }); p.paint(ellipse(34, 88, 12, 4), L, { tone: 0.6 }); person(p, 34, 85, 1.65, D, { sit: true, hat: INK.hair, skin: T, robe: true, look: 0.8, pose: 'fold' }); const a = at(34, 95.6, 1.65); p.paint(curve([a(-1.8, -23), a(-1.6, -26), a(2.4, -26), a(3.2, -23), a(0.6, -22)]), T, { tone: 1 }); xia(p, 14, 91, 1.55, X, { look: 0.8, right: [7.4, -20] });
    p.paint(limb(25, 60, 0.8, 32, 56, 0.5), S, { tone: 1.4 }).paint(limb(25, 57, 0.8, 32, 58, 0.5), S, { tone: 1 }); for (const [x, y] of [[44, 93], [49, 90], [28, 95], [53, 94]]) p.paint(ellipse(x, y, 3.4, 1.3, x), INK.hair, { tone: 0.5, detail: locksOf }); sheep(p, 90, 95, 1.1); return p;
  },
  // 새 궁성. 흙벽과 붉은 기둥의 큰 집, 붉은 옷 관리와 금관 장수, 사냥감을 둘러싼 자리
  lhXingqing() {
    const p = day(1.7); helan(p, 38, 0.2); hall(p, 48, 52, 0.95, 0.2); for (const x of [12, 86]) hall(p, x, 54, 0.45, 0); wallOf(p, 50, 10, { from: 0, to: 26 }); wallOf(p, 50, 10, { from: 70, to: 96 }); paving(p, 60, D, 0.2); for (const [x, i] of [[8, R], [17, P], [26, R]]) clerk(p, x, 72, 0.9, i, { look: 0.8, pose: 'fold' }); for (const x of [70, 79, 88]) chief(p, x, 72, 0.9, X, { look: -0.8 });
    p.paint(ellipse(50, 86, 18, 6), J, { tone: 0.4 }); li(p, 28, 88, 1.6, { sit: true, look: 0.8, right: [7.4, -13] }); chief(p, 72, 88, 1.6, X, { sit: true, look: -0.8, left: [-6, -12] }); p.paint(ellipse(50, 86, 8, 3), G, { tone: 0.8 }).paint(ellipse(50, 83.4, 5.4, 3), INK.ginger, { tone: 0.6 }); bowAt(p, 90, 90, 1, 1); arrowAt(p, 78, 95, 92, 94, 1); xia(p, 50, 72, 1, V, { look: 0.8, pose: 'open' }); return p;
  },
  // 문밖의 말. 등잔 앞에 앉은 아내와 문간에 선 그림자
  lhWeimuHouse() {
    const p = room(30, 48, N, 60); p.paint(flat(62, 14, 28, 48), N, { tone: 0.8 }).paint(ellipse(76, 26, 4, 4), C, { tone: 1.8 }); p.paint(flat(60, 11, 32, 4), L, { tone: 0.7 }); for (const x of [60, 89]) p.paint(flat(x, 13, 3, 50), L, { tone: 0.4 }); standing(p, 79, 62, 0.8, B, { saddle: R }); lattice(p, 10, 14, 24, 24, N); taper(p, 44, 72, 1.2); desk(p, 42, 72, 9); p.paint(ellipse(36, 71, 3.6, 1.4), G, { tone: 0.9 });
    lady(p, 24, 92, 1.75, N, { look: 0.8, pin: E }); p.paint(limb(...at(24, 92, 1.75)(-3, -24), 0.8, ...at(24, 92, 1.75)(3, -24), 0.8), W, { tone: 1 }); li(p, 74, 93, 1.8, { look: -0.8, pose: 'down' }); p.paint(ellipse(48, 94, 5, 1.6), W, { tone: 0.6 }); return p;
  },
  // 비파를 세워 둔 방. 거울 앞에서 돌아보는 아내와 문을 연 남편
  lhSuoshi() {
    const p = hallRoom(28, 36, A, 58); curtain(p, 10, 2, 13, 54, R, 0.2); lattice(p, 30, 12, 22, 26, INK.dawn); p.paint(flat(66, 12, 22, 48), B, { tone: 0.4 }).paint(flat(64, 9, 26, 4), L, { tone: 0.8 }); flakes(p, 0, 1);
    p.paint(ellipse(42, 62, 8, 9), G, { tone: 1 }).paint(ellipse(42, 62, 6, 7), E, { tone: 1 }); desk(p, 42, 72, 12); jar(p, 50, 72, 0.6, J); lute(p, 12, 86, 1.7); lady(p, 32, 93, 1.75, A, { look: 0.8, reach: [5, -13] }); for (const [x, y, ink] of [[46, 92, INK.dawn], [51, 95, R]]) p.paint(ellipse(x, y, 2.2, 1.2), ink, { tone: 1.4 }); li(p, 76, 92, 1.8, { look: -0.8, pose: 'down' }); saber(p, 86, 74, 92, 90, 1.2); return p;
  },
  // 하주의 역관. 나뭇잎 불경을 안은 천축 승려와 창을 엇갈려 막은 군사
  lhMonk() {
    const p = day(1.2); ridge(p, D, 38, 14, 7, 0); wallOf(p, 26, 32, { tone: -0.1 }); p.paint(flat(36, 30, 26, 30), B, { tone: 0.3 }).paint(flat(32, 26, 34, 5), L, { tone: 0.8 }); earth(p, 58, D, 0.1); for (const [x, s] of [[10, 0.9], [20, 0.85], [84, 0.85]]) monk(p, x, 68, s, x === 20 ? D : INK.dawn, { look: x < 48 ? 0.8 : -0.8, pose: 'fold' }); camel(p, 78, 82, 0.95, { load: J });
    xia(p, 14, 91, 1.5, X, { armor: I, look: 0.8 }); xia(p, 82, 93, 1.5, X, { armor: I, look: -0.8 }); monk(p, 44, 92, 1.75, INK.dawn, { look: 0.8, pose: 'fold' }); for (let i = 0; i < 5; i += 1) p.paint(flat(35, 74 + i * 1.8, 19, 1.5), i % 2 ? D : C, { tone: 0.8 }); p.line(R, 2, 44, 73, 44, 83, 1); for (const [a, b, c, d] of [[20, 92, 66, 52], [76, 92, 30, 52]]) p.paint(limb(a, b, 1, c, d, 0.9), L, { tone: 0.8 }).paint(ellipse(c, d, 1.6, 2.4, a < 48 ? 48 : -48), S, { tone: 1.2 }); return p;
  },
  // 군사를 모으는 벌판. 은패를 든 왕과 쇠갑옷 기병, 낙타 위의 투석기
  lhMuster() {
    const p = day(1.5); helan(p, 38, 0.1); earth(p, 46, D, 0.1); for (let r = 0; r < 3; r += 1) troop(p, [4, 13, 22, 31, 40, 49, 58, 67].map((x) => x + r * 3), 52 + r * 6, 0.52 + r * 0.08); for (const [x, ink] of [[8, X], [34, R], [60, B]]) flagAt(p, x, 14, 32, ink, G, 0.9); rider(p, 20, 80, 0.95, I, B, { hat: I, run: false, saddle: I });
    camel(p, 66, 84, 1.35, { load: R, coat: D, humps: 2 }); sling(p, 64, 58, 1.15); xia(p, 57, 95, 1.3, D, { look: 0.8, right: [6, -17] }); chief(p, 9, 93, 1.3, X, { look: 0.8, pose: 'fold' }); li(p, 31, 94, 1.75, { look: 0.8, right: [7.6, -17], ink: W }); p.paint(shape([[42, 56], [48, 56], [48.6, 68], [41.4, 68]], { round: 0.3 }), E, { tone: 1.4 }).paint(ellipse(45, 54.6, 1.6, 1.6), R, { tone: 1 }); return p;
  },
  // 글자를 만드는 밤. 획 많은 글자를 가득 쓴 벽과 붓을 든 두 사람, 하품하는 아이
  lhScript() {
    const p = room(46, 44, L, 58); script(p, 8, 8, 34, 42, 1.4); script(p, 54, 8, 34, 42, 1.4); lampTree(p, 48, 58, 30); books(p, 6, 70, 6); books(p, 80, 68, 5); li(p, 26, 84, 1.7, { sit: true, look: 0.8, right: [6.4, -9.4] }); const a = at(70, 95, 1.7);
    person(p, 70, 84, 1.7, P, { sit: true, hat: I, skin: F, robe: true, look: -0.8, left: [-6, -9.4] }); chinBeard(p, 70, 94.9, 1.7, I, 3); p.paint(curve([a(-4.1, -22), a(-3.8, -26), a(0, -28), a(3.8, -26), a(4.1, -22), a(0, -23.4)]), B, { tone: 1 }); desk(p, 48, 80, 21); script(p, 40, 71, 16, 9, 1.2); for (const [x, d] of [[36, 4], [59, -4]]) p.paint(limb(x, 78, 0.8, x + d, 70, 0.6), Q, { tone: 0.9 }); xia(p, 48, 95, 0.85, V, { beard: null, look: 0 }); p.paint(ellipse(53, 91, 2.4, 1.4), B, { tone: 0.8 }); return p;
  },
  // 하란산의 맹세. 해골 잔을 높이 든 왕과 둘러선 우두머리들, 비어 있는 자리 하나
  lhSkull() {
    const p = starry(); helan(p, 44, -0.9); field(p, 50, INK.grass, -1); for (const [x, y] of [[8, 66], [91, 70]]) fire(p, x, y, 0.5); for (const x of [53, 86]) chief(p, x, 68, 1, X, { look: x < 48 ? 0.8 : -0.8, pose: 'fold' }); p.paint(ellipse(48, 86, 26, 8), J, { tone: 0 }); fire(p, 49, 88, 0.55);
    li(p, 26, 93, 1.8, { look: 0.8, right: [6.6, -21] }); skull(p, 39, 53, 1.9); chief(p, 72, 93, 1.7, X, { look: -0.8, pose: 'fold', trim: A }); p.paint(ellipse(91, 91, 6, 2.4), H, { tone: 0.6 }); saber(p, 86, 93, 96, 88, 0.9); return p;
  },
  // 불타는 집을 뒤로한 숙부. 창 안에 앉은 늙은 어머니와 강가의 말
  lhMotherFire() {
    const p = starry(); ridge(p, N, 42, 12, 4, 0.2); earth(p, 56, D, -1); p.paint(ellipse(32, 38, 34, 26), INK.dawn, { tone: 0.6, edge: false, contrast: 0.4, clip: (x, y) => Math.hypot(x - 32, y - 38) < 30 - noise(Math.floor(x), Math.floor(y), 3) * 10 }); house(p, 32, 62, 1.5, { roof: L, wall: D, tone: -0.2 }); p.paint(flat(22, 44, 20, 15), INK.dawn, { tone: 1.6 }); const a = at(32, 71, 1);
    person(p, 32, 65, 1, K, { sit: true, hat: E, skin: T, robe: true, look: 0.4, pose: 'fold' }); p.paint(ellipse(...a(0, -27), 2, 1.6), E, { tone: 0.8 }); p.paint(flat(20, 58, 24, 14), D, { tone: -0.3 }).paint(flat(19, 57, 26, 2.4), L, { tone: 0.8 }); for (const [x, y, s] of [[12, 58, 0.55], [52, 60, 0.6], [44, 28, 0.35], [20, 30, 0.4]]) fire(p, x, y, s); smoke(p, 34, 20, 1);
    standing(p, 82, 78, 0.95, B, { saddle: L }); for (const [x, y] of [[92, 90], [86, 86]]) commoner(p, x, y, 0.9, x === 92 ? V : J, { look: -0.8 }); chief(p, 64, 94, 1.8, A, { beard: I, long: 2.4, metal: E, look: -0.8, left: [-3, -20], right: [5, -8] }); tears(p, 64, 94, 1.8); xia(p, 14, 94, 1.45, X, { look: 0.8, pose: 'open' }); return p;
  },
  // 단 위의 새 황제. 붉은 일산과 하란산, 엎드린 신하들
  lhAltar() {
    const p = day(1.8); helan(p, 38, 0.3); field(p, 46, INK.bamboo, 0); for (const [x, ink] of [[6, X], [18, R], [78, R], [90, X]]) flagAt(p, x, 14, 46, ink, G, 1); for (const [y, w] of [[74, 40], [67, 31], [60, 22]]) p.paint(flat(48 - w, y, w * 2, 8), K, { tone: 0.4, detail: (u, v) => (Math.floor(v) % 4 === 0 ? -0.8 : (cloud(u, v, 6, 2) - 0.5)) }).paint(flat(48 - w, y, w * 2, 1.6), W, { tone: 0.6 }); p.paint(shape([[42, 60], [54, 60], [58, 82], [38, 82]], { round: 0 }), R, { tone: 0.4 });
    canopy(p, 58, 12, 17, R); li(p, 47, 62, 1.45, { look: 0, pose: 'open' }); lampTree(p, 27, 60, 14); chief(p, 72, 68, 0.95, X, { look: -0.8 }); clerk(p, 25, 67, 0.95, R, { look: 0.8, pose: 'fold' }); for (const [x, y, s, side, ink] of [[14, 90, 1.25, 1, P], [32, 94, 1.3, 1, R], [66, 94, 1.3, -1, X], [84, 90, 1.25, -1, V]]) if (ink === X || ink === V) bend(p, x, y, s, ink, side); else kneeler(p, x, y, s, ink, { side, hat: B, skin: F }); return p;
  },
  // 송나라의 궁궐 문. 붙은 방과 부러진 도장, 글을 들고 온 서하 사신
  lhLetter() {
    const p = day(1.2); wall(p, 22, 36, K, { towers: [12, 84], tone: 0 }); gate(p, 48, 58, 0.8, 0.1); paving(p, 58, D, 0.1); p.paint(flat(10, 42, 24, 20), L, { tone: 0.4 }); scrollText(p, 12, 44, 20, 16, 7); p.paint(ellipse(26, 56, 2.2, 2.2), R, { tone: 1.2 }); crowd(p, [8, 18, 28, 38], 74, 0.9, { back: true, pose: 'down' }); camp(p, [64, 76, 88], 70, 0.95, { look: -0.8 });
    xia(p, 56, 93, 1.75, A, { look: -0.8, left: [-6.4, -13], right: [-1, -9], beard: null }); script(p, 38, 67, 13, 9, 1.1); clerk(p, 24, 94, 1.65, P, { look: 0.8, pose: 'point', long: 2 }); song(p, 86, 94, 1.5, { look: -0.8, arms: 'sword', beard: INK.hair }); return p;
  },
  // 찻상을 앞에 둔 늙은 관리와 공손히 엎드린 사신. 창밖 산채의 성문이 열려 있다
  lhFanyong() {
    const p = room(70, 34, L, 60); p.paint(flat(54, 10, 36, 34), A, { tone: 1.8 }); ridge2(p, 56, 88, 34); p.paint(flat(66, 26, 14, 14), K, { tone: 0.4 }).paint(flat(70, 30, 6, 10), INK.dawn, { tone: 1.4 }); for (const x of [62, 66, 72, 80]) p.paint(ellipse(x, 41, 0.9, 1.6), X, { tone: 0.6 }); p.paint(flat(52, 8, 40, 3), L, { tone: 0.9 }).paint(flat(52, 43, 40, 3), L, { tone: 0.8 }).paint(flat(71, 10, 1.6, 34), L, { tone: 0.6 }); scrollText(p, 10, 10, 18, 30, 8); lampTree(p, 40, 60, 28);
    clerk(p, 26, 84, 1.75, P, { sit: true, beard: E, long: 3.4, look: 0.8, right: [6.6, -12] }); desk(p, 42, 82, 17); bowl(p, 38, 78, 1.1, G); jar(p, 50, 82, 0.6, C); bowl(p, 56, 82, 0.9, G); bend(p, 76, 92, 1.7, X, -1, T); scrollText(p, 54, 90, 11, 6, 3); clerk(p, 8, 91, 1.2, V, { look: 0.8, pose: 'fold' }); return p;
  },
  // 눈 덮인 연주. 언덕 위의 두 장수가 두 성 사이의 강을 내려다본다
  lhYanSnow() {
    const p = sky(INK.far, (y) => 1.2 + y / 40); ridge(p, W, 34, 16, 5, -0.7); field(p, 36, W, -0.5); for (const [f, t] of [[38, 62], [76, 99]]) { wallOf(p, 44, 12, { from: f, to: t, ink: K, tone: 0 }); for (let i = 0; i < 3; i += 1) house(p, f + 7 + i * 9, 45, 0.34, { roof: W }); wallOf(p, 58, 7, { from: f, to: t, ink: K, tone: 0.3 }); } p.paint(curve([[66, 36], [70, 36], [71, 46], [75, 56], [72, 66], [80, 82], [54, 82], [62, 66], [66, 56], [67, 46]]), A, { tone: 0.9, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 4 === 0 ? 0.9 : -0.2) }); smoke(p, 88, 42, 0.5);
    p.paint(curve([[0, 96], [0, 70], [30, 70], [60, 79], [96, 82], [96, 96]]), W, { tone: 0.2, detail: (x, y) => (cloud(x, y, 7, 2) - 0.5) * 2 }); li(p, 18, 92, 1.75, { look: 0.8, pose: 'down' }); chief(p, 42, 93, 1.6, X, { look: -0.8, right: [8.6, -15] }); standing(p, 78, 94, 0.95, B, { saddle: R }); flagAt(p, 5, 20, 70, X, R, 1); flakes(p, 90, 6); return p;
  },
  // 벽에 크게 쓴 두 이름. 술잔을 든 두 선비와 들이닥친 순라군
  lhTavern() {
    const p = room(56, 30, D, 58); p.paint(flat(6, 6, 60, 40), C, { tone: 0.6, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) }); for (let r = 0; r < 2; r += 1) for (let i = 0; i < 5; i += 1) glyphHan(p, 9 + i * 11, 10 + r * 17, 1.8, i + r * 2); p.paint(flat(72, 12, 18, 48), N, { tone: 0.6 }).paint(flat(70, 9, 22, 4), L, { tone: 0.7 }); lantern(p, 68, 14, 0.9);
    desk(p, 38, 78, 20); jar(p, 26, 78, 0.8, J); jar(p, 46, 78, 0.8, J); goblet(p, 36, 78, 1); person(p, 18, 93, 1.7, R, { hat: INK.hair, skin: F, robe: true, look: 0.8, right: [6.6, -20] }); chinBeard(p, 18, 93, 1.7, INK.hair, 2); p.paint(limb(29, 60, 0.9, 36, 48, 0.8), Q, { tone: 0.9 }).paint(ellipse(36.6, 47, 1.4, 2.2, 30), B, { tone: 0.6 }); p.paint(ellipse(18, 46, 2.8, 2.6), INK.hair, { tone: 0.6 }); person(p, 50, 93, 1.6, V, { hat: INK.hair, skin: T, robe: true, look: -0.8, right: [3, -18] }); p.paint(ellipse(50, 49.6, 2.6, 2.4), INK.hair, { tone: 0.6 }); goblet(p, 55.6, 65, 1); xia(p, 81, 92, 1.65, X, { armor: I, look: -0.8, arms: 'spear' }); return p;
  },
  // 불타는 편지. 화로 앞에 선 범중엄과 놀란 관리
  lhFanLetter() {
    const p = room(30, 36, N, 60); lattice(p, 62, 12, 26, 26, N); moon(p, 72, 20, 3); books(p, 8, 58, 8); books(p, 22, 58, 5); banner(p, M, 44, 6, 40); lampTree(p, 88, 60, 24); for (const x of [44, 56]) p.paint(limb(x, 90, 1, x, 80, 1), G, { tone: 0.4 }); p.paint(curve([[40, 78], [60, 78], [57, 85], [43, 85]]), G, { tone: 0.8 }); fire(p, 50, 80, 0.6); script(p, 43, 58, 12, 9, 1); p.paint(ellipse(49, 66, 6, 2), INK.dawn, { tone: 2.4 });
    clerk(p, 26, 93, 1.8, P, { beard: I, long: 3, look: 0.8, right: [8.6, -16.4] }); clerk(p, 78, 93, 1.6, V, { look: -0.8, pose: 'open' }); return p;
  },
  // 시장에 떨어진 상자와 벽에 쓴 시. 방을 읽는 사람들과 붓을 든 선비
  lhTempleWall() {
    const p = day(1.3); hall(p, 34, 34, 0.8, 0); p.paint(flat(4, 24, 60, 38), C, { tone: 0.6, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) }); for (let i = 0; i < 4; i += 1) for (let r = 0; r < 4; r += 1) glyphHan(p, 50 - i * 9, 26 + r * 8.4, 1.15, i * 3 + r); p.paint(flat(0, 20, 68, 5), I, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) }); pine(p, 86, 58, 1); paving(p, 60, D, 0); flagAt(p, 74, 18, 42, X, R, 0.9);
    person(p, 20, 92, 1.7, R, { hat: INK.hair, skin: F, robe: true, look: -0.8, back: true, right: [6.6, -20] }); const a = at(20, 92, 1.7); p.paint(limb(...a(-9, -24.4), 0.9, ...a(9, -24.4), 0.9), B, { tone: 0.7 }).paint(curve([a(-4, -22), a(-3.8, -28), a(3.8, -28), a(4, -22)]), B, { tone: 1 }).paint(limb(31, 58, 0.8, 35, 48, 0.7), Q, { tone: 1 }); li(p, 48, 93, 1.7, { look: -0.8, pose: 'hip' });
    p.paint(flat(66, 86, 14, 8), L, { tone: 0.7 }).paint(shape([[65, 86], [79, 86], [84, 79], [70, 79]], { round: 0 }), L, { tone: 0.2 }); scrollText(p, 68, 80, 10, 7, 3); commoner(p, 88, 93, 1.4, K, { look: -0.8, left: [-5, -10], right: [2, -18] }); for (let i = 0; i < 6; i += 1) p.paint(limb(84 + i, 95 - i * 0.3, 0.7, 88 + i * 1.6, 78, 0.6), Q, { tone: 0.8 }); return p;
  },
  // 돌아오는 길의 울음. 헌 옷과 종이돈을 든 가족들이 말 머리를 막아섰다
  lhSoul() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 9, -0.2); field(p, 50, L, -0.6); for (const x of [6, 14]) bareTree(p, x, 60, 0.9); crowd(p, [42, 52, 62, 72, 82, 92], 64, 0.75, { pose: 'open' }); crowd(p, [66, 78, 90], 74, 0.9, { look: -0.8 }); rider(p, 20, 90, 1.5, R, INK.horse, { hat: B, skin: F, run: false, hand: [2.6, -21.6] }); p.paint(limb(8, 52.6, 0.7, 34, 52.6, 0.7), B, { tone: 0.7 }).paint(limb(19.4, 63, 2, 25, 57.4, 1.9), R, { tone: 0.9 });
    gown(p, 62, 93, 1.7, W, E, { look: -0.8, reach: [-8, -16] }); p.paint(limb(...at(62, 93, 1.7)(-3.6, -24), 1, ...at(62, 93, 1.7)(3.6, -24), 1), W, { tone: 1 }); tears(p, 62, 93, 1.7); p.paint(curve([[42, 64], [51, 62], [54, 66], [50, 68], [50, 79], [43, 79], [43, 68], [39, 67]]), D, { tone: 0.5 }); elder(p, 84, 94, 1.5, K, { look: -0.8, pose: 'raise' }); tears(p, 84, 94, 1.5);
    for (const [x, y] of [[30, 58], [46, 50], [62, 88], [56, 94], [26, 92], [68, 44], [12, 48], [52, 40]]) p.paint(ellipse(x, y, 2, 1.5, x), C, { tone: 1.2 }).paint(ellipse(x, y, 0.6, 0.5), L, { tone: 0.4 }); return p;
  },
  // 마른 우물. 물 한 바가지를 든 노인과 아이들, 우물가의 금덩이
  lhDryWell() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 28); wall(p, 30, 26, K, { towers: [14, 82], tone: 0 }); flagAt(p, 82, 8, 22, M, W, 0.9); earth(p, 56, D, 0.2); for (let i = 0; i < 12; i += 1) p.line(L, 1, 8 + (i * 17) % 84, 62 + (i * 7) % 30, 13 + (i * 17) % 84, 64 + (i * 7) % 30, 0.7); crowd(p, [8, 20, 78, 90], 70, 0.85, { pose: 'open' }); p.paint(limb(52, 74, 1.2, 52, 46, 1.2), L, { tone: 0.6 }).paint(limb(78, 74, 1.2, 78, 46, 1.2), L, { tone: 0.6 }).paint(limb(50, 47, 1.4, 80, 47, 1.4), L, { tone: 0.8 }).line(C, 2, 65, 48, 65, 70, 0.9);
    p.paint(ellipse(65, 78, 15, 7), K, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.4 + y * 0.5) % 3 === 0 ? -0.8 : 0.2) }).paint(ellipse(65, 75, 12, 4), B, { tone: 0 }); elder(p, 17, 93, 1.7, D, { look: 0.8, left: [-1, -10], right: [4, -10] }); bowl(p, 20, 77.6, 1.5, L); for (const [x, s, ink] of [[34, 1, J], [45, 0.9, V]]) commoner(p, x, 95, s, ink, { look: -0.8, pose: 'raise' }); song(p, 88, 92, 1.4, { look: -0.8, arms: null, pose: 'fold' }); for (const [x, y] of [[58, 84], [63, 87]]) p.paint(ellipse(x, y, 2.8, 1.8), G, { tone: 1.6 }); return p;
  },
  // 움에 갇힌 심부름꾼. 위에서 대추와 거북 그림을 들고 내려다보는 두 장수
  lhJujube() {
    const p = gloom(); helan(p, 30, -0.4); earth(p, 36, D, -0.4); p.paint(curve([[14, 96], [16, 66], [26, 58], [48, 56], [70, 58], [80, 66], [82, 96]]), B, { tone: 0.2 }).paint(curve([[20, 96], [22, 72], [32, 64], [48, 62], [64, 64], [74, 72], [76, 96]]), L, { tone: -0.6, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 2 }); p.paint(ellipse(48, 93, 20, 4), Q, { tone: 0.1, detail: (x, y) => (Math.floor(x * 0.8 + y * 2) % 3 === 0 ? -1 : 0.3) }); person(p, 48, 84, 1.5, K, { sit: true, hat: INK.hair, skin: T, robe: true, look: 0.8, pose: 'open' }); chinBeard(p, 48, 93.6, 1.5, INK.hair, 0.6);
    chief(p, 22, 58, 1.45, X, { look: 0.8, right: [6.6, -13] }); chief(p, 76, 58, 1.45, R, { look: -0.8, left: [-6, -13] }); paper(p, 36, 38, 12, 12); p.paint(ellipse(36, 39, 3.6, 2.8), V, { tone: 0.7 }).paint(ellipse(39.8, 38, 1.2, 1), V, { tone: 1 }); for (const [x, y] of [[33, 42], [39, 42]]) p.paint(ellipse(x, y, 0.9, 0.8), V, { tone: 0.6 }); for (const [x, y] of [[62, 39], [65, 37], [65, 41]]) p.paint(ellipse(x, y, 1.8, 1.5), J, { tone: 1.1 }); for (const [x, y] of [[36, 94], [40, 95]]) p.paint(ellipse(x, y, 1.6, 1.3), J, { tone: 1.1 }); p.paint(limb(66, 92, 1, 66, 58, 1), L, { tone: 0.7 }).paint(limb(73, 92, 1, 73, 58, 1), L, { tone: 0.5 }); for (let y = 62; y < 92; y += 6) p.paint(limb(66, y, 0.8, 73, y, 0.8), L, { tone: 0.8 }); return p;
  },
  // 쥐 떼가 지나간 밭. 빈 바구니를 든 양치기와 병든 신하를 보낸 왕
  lhMice() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 30); sun(p, 76, 18, 6); ridge(p, D, 40, 12, 8, -0.1); house(p, 16, 52, 0.75, { roof: L, wall: D }); for (const x of [6, 26]) flagAt(p, x, 28, 26, W, null, 0.7); earth(p, 50, D, 0); for (let i = 0; i < 26; i += 1) { const x = (i * 29) % 94 + 1, y = 55 + (i % 6) * 5; p.paint(limb(x, y, 0.5, x + (i % 3 - 1) * 2, y - 4, 0.5), Q, { tone: 0.2 }); }
    for (let i = 0; i < 26; i += 1) mouse(p, 4 + (i * 37) % 90, 58 + (i * 11) % 36, 0.7 + (i % 3) * 0.15, i % 2 ? 1 : -1); xia(p, 74, 92, 1.65, D, { look: -0.8, skin: U, left: [-3, -10], right: [2, -10] }); basket(p, 72, 80, 1.5); li(p, 28, 93, 1.75, { look: 0.8, left: [-3, -20] }); tears(p, 28, 93, 1.75); for (const [x, y] of [[48, 92], [56, 88], [88, 94], [12, 90]]) mouse(p, x, y, 1.1, x % 3 ? 1 : -1); return p;
  },
  // 산 위의 새 궁실. 잔치 자리의 왕과 등을 돌리고 투덜대는 장수
  lhTiandu() {
    const p = dusk(); ridge(p, INK.far, 44, 24, 6, -0.1); hall(p, 34, 50, 0.95, 0.3); hall(p, 72, 46, 0.6, 0.1); field(p, 50, INK.grass, -0.5); for (const x of [10, 58]) lantern(p, x, 40, 1); for (const x of [12, 56]) pine(p, x + 20, 58, 0.5); p.paint(ellipse(34, 80, 27, 9), R, { tone: 0.2 }); li(p, 24, 76, 1.5, { sit: true, look: 0.8, right: [6.4, -13] }); goblet(p, 35, 68, 1); lady(p, 46, 84, 1.35, INK.dawn, { look: -0.8 }); p.paint(ellipse(34, 88, 7, 2.6), G, { tone: 0.9 }); for (const [x, ink] of [[31, R], [34, INK.dawn], [37, V]]) p.paint(ellipse(x, 86, 2, 1.8), ink, { tone: 1 });
    lute(p, 8, 88, 1.1); chief(p, 76, 94, 1.8, R, { look: 0.8, pose: 'hip' }); xia(p, 93, 90, 1.3, X, { armor: I, look: -0.8, right: [2, -17] }); return p;
  },
  // 흰 옷의 태자. 책 앞에 앉은 아들과 등을 돌린 아버지, 창밖의 눈
  lhNingming() {
    const p = room(26, 40, N, 60); p.paint(flat(58, 12, 30, 30), N, { tone: 1.2 }); flakes(p, 0, 2); for (const [x, y] of [[62, 18], [70, 26], [78, 16], [84, 30], [66, 34], [74, 36], [82, 22]]) p.dot(W, 4, x, y, 1, 1); p.paint(flat(56, 9, 34, 4), L, { tone: 0.7 }).paint(flat(56, 41, 34, 3), L, { tone: 0.7 }).paint(flat(72, 12, 2, 30), L, { tone: 0.5 }); scrollText(p, 12, 10, 14, 32, 7); lampTree(p, 42, 60, 28); books(p, 6, 72, 5);
    person(p, 28, 84, 1.75, W, { sit: true, hat: INK.hair, skin: F, robe: true, look: 0.8, pose: 'fold' }); p.paint(ellipse(28, 47.6, 2.8, 2.6), INK.hair, { tone: 0.6 }).paint(limb(22, 53.6, 0.9, 34, 53.6, 0.9), W, { tone: 1 }); desk(p, 40, 84, 13); p.paint(shape([[32, 82], [41, 83], [50, 82], [50, 78], [41, 80], [32, 78]], { round: 0.05 }), C, { tone: 1 }); li(p, 74, 93, 1.8, { back: true }); return p;
  },
  // 움에서 꺼낸 심부름꾼에게 옷을 입히는 왕. 한낮의 해와 서쪽 산
  lhMidday() {
    const p = day(1.9); p.paint(ellipse(48, 13, 8, 8), INK.dawn, { tone: 3 }); for (let i = 0; i < 12; i += 1) { const t = i * Math.PI / 6; p.line(INK.dawn, 3, 48 + Math.cos(t) * 10, 13 + Math.sin(t) * 10, 48 + Math.cos(t) * 14, 13 + Math.sin(t) * 14, 1); } helan(p, 42, 0.3); earth(p, 48, D, 0.3); wallOf(p, 44, 12, { from: 66, to: 96 }); flagAt(p, 86, 14, 34, X, R, 0.9); p.paint(ellipse(84, 68, 9, 3.4), B, { tone: 0.2 }).paint(limb(80, 68, 0.8, 80, 56, 0.8), L, { tone: 0.7 }).paint(limb(86, 68, 0.8, 86, 56, 0.8), L, { tone: 0.5 }).paint(limb(80, 60, 0.7, 86, 60, 0.7), L, { tone: 0.8 });
    li(p, 34, 92, 1.8, { look: 0.8, right: [8, -14], left: [-5, -8] }); person(p, 60, 93, 1.6, K, { hat: INK.hair, skin: T, robe: true, look: -0.8, pose: 'fold' }); chinBeard(p, 60, 93, 1.6, INK.hair, 1.4); p.paint(curve([[50, 68], [55, 64], [66, 64], [71, 69], [72, 90], [66, 92], [64, 72], [57, 72], [55, 91], [49, 88]]), H, { tone: 0.7, detail: (u, v) => (noise(Math.floor(u), Math.floor(v), 4) - 0.5) * 1.8 }); xia(p, 82, 94, 1.45, A, { look: -0.8, left: [-4, -11], right: [1, -10] }); script(p, 73, 74, 9, 8, 0.9); xia(p, 11, 90, 1.35, X, { armor: I, look: 0.8, arms: 'spear' }); return p;
  },
  // 빈 칼집. 칼을 앞에 둔 왕과 무릎 꿇은 장수, 휘장 뒤의 늙은 유모
  lhSword() {
    const p = hallRoom(48, 32, J, 58); throne(p, 30, 60, 1.05); li(p, 30, 56, 1.5, { sit: true, look: 0.8, pose: 'fold' }); lampTree(p, 56, 58, 28); curtain(p, 74, 2, 20, 58, P, 0); gown(p, 79, 68, 1.15, L, E, { look: -0.8 }); curtain(p, 82, 2, 12, 66, P, -0.2); rug(p, 66); p.paint(flat(18, 76, 28, 3), L, { tone: 0.9 }); for (const x of [20, 42]) p.paint(flat(x, 79, 2, 7), L, { tone: 0.3 }); saber(p, 23, 73, 44, 73, 1.4); for (const x of [28, 34]) p.paint(ellipse(x, 73, 0.8, 0.8), R, { tone: 1.4 });
    bend(p, 66, 92, 1.75, R, -1, J); p.paint(limb(80, 90, 1.5, 92, 78, 1.2), B, { tone: 0.8 }).paint(ellipse(80, 90, 1.8, 1.8), G, { tone: 1.2 }); xia(p, 8, 92, 1.4, X, { armor: I, look: 0.8, arms: 'spear' }); return p;
  },
  // 요나라 궁정의 장막. 화난 황제 앞에 엎드린 서하 사신
  lhLiaoEnvoy() {
    const p = room(48, 30, O, 58); for (let i = 0; i < 9; i += 1) p.paint(limb(48, -4, 0.8, i * 12, 26, 0.8), L, { tone: 0.6 }); for (let i = -2; i < 13; i += 1) { p.paint(limb(i * 9, 24, 0.7, i * 9 + 18, 56, 0.7), L, { tone: 0.3 }); p.paint(limb(i * 9 + 18, 24, 0.7, i * 9, 56, 0.7), L, { tone: 0.1 }); } p.paint(flat(0, 22, 96, 4), R, { tone: 0.5 }); throne(p, 48, 64, 1.1); liao(p, 48, 58, 1.55, { sit: true, crown: Y, ink: Y, look: 0.4, right: [8.4, -14.6] }); for (const x of [16, 30, 68, 82]) liao(p, x, 72, 1.05, { crown: x % 4 ? B : N, look: x < 48 ? 0.8 : -0.8, pose: 'fold', ink: x % 4 ? O : A });
    rug(p, 74, O); bend(p, 44, 93, 1.6, X, 1, T); script(p, 56, 88, 10, 7, 0.9); liao(p, 82, 94, 1.65, { ink: N, crown: N, look: -0.8, pose: 'point', beard: INK.hair, long: 2 }); xia(p, 11, 94, 1.5, O, { armor: S, look: 0.8, arms: 'spear', ring: A }); return p;
  },
  // 하곡의 술잔. 무릎 꿇은 서하 왕과 잔을 내리는 요나라 황제, 언덕을 덮은 군대
  lhHequ() {
    const p = dusk(); ridge(p, D, 42, 14, 5, 0); earth(p, 48, D, -0.2); for (let i = 0; i < 15; i += 1) rider(p, 40 + (i * 11) % 58, 50 + Math.floor(i / 5) * 5, 0.4, O, i % 2 ? B : INK.horse); lances(p, [44, 52, 60, 68, 76, 84, 92], 50, 18, 0.6); for (const [x, s] of [[12, 1.3], [30, 0.9]]) tentAt(p, x, 62, s, O, 0.1); flagAt(p, 90, 14, 40, O, H, 1); flagAt(p, 40, 16, 40, O, H, 0.9);
    p.paint(ellipse(48, 90, 40, 8), J, { tone: 0.2 }); bend(p, 28, 92, 1.75, W, 1, T); const hx = 28 + 5 * 1.75, hy = 92 - 13 * 1.75; p.paint(curve([[hx - 6, hy + 1], [hx - 4, hy - 6], [hx + 2, hy - 8], [hx + 7, hy - 3], [hx + 7, hy + 1]]), W, { tone: 1 }).paint(limb(hx - 6, hy + 1, 1.2, hx + 7, hy + 1, 1.2), R, { tone: 1 }).paint(limb(hx - 5, hy, 1.6, hx - 12, hy + 12, 1.1), R, { tone: 0.8 }); liao(p, 64, 93, 1.8, { ink: Y, crown: Y, look: -0.8, left: [-7, -12] }); goblet(p, 50, 72, 1.2); liao(p, 87, 93, 1.6, { ink: O, crown: B, beard: I, long: 2.6, look: -0.8, left: [-5, -17] }); return p;
  },
  // 돌아가는 부마. 모래 언덕의 부러진 창과 얼굴을 싸맨 사람들
  lhCaptives() {
    const p = sky(D, (y) => 1.6 + y / 44); for (const [y, t] of [[40, 0.4], [50, 0.1]]) p.paint(curve([[0, 96], [0, y], [24, y - 7], [50, y + 3], [76, y - 5], [96, y + 1], [96, 96]]), D, { tone: t, detail: (x, v) => (Math.floor(v + Math.sin(x * 0.12) * 3) % 5 === 0 ? -0.6 : 0.2) }); for (const [x, y, d] of [[14, 60, 6], [88, 58, -5], [74, 64, 8]]) p.paint(limb(x, y, 0.9, x + d, y - 15, 0.8), L, { tone: 0.6 }); p.paint(curve([[80, 40], [90, 42], [88, 50], [80, 48]]), A, { tone: 0.2 }).paint(limb(80, 62, 0.8, 80, 38, 0.8), L, { tone: 0.5 });
    for (const [x, y, s] of [[20, 74, 0.95], [32, 77, 1], [8, 78, 1]]) { liao(p, x, y, s, { beard: null, look: 0.8, pose: 'fold' }); p.paint(limb(...at(x, y, s)(-3.2, -17.8), 1.1 * s, ...at(x, y, s)(3.2, -17.8), 1.1 * s), W, { tone: 0.8 }); } standing(p, 78, 86, 1.15, C, { saddle: A }); xia(p, 90, 94, 1.45, X, { armor: I, look: -0.8 }); liao(p, 46, 93, 1.75, { ink: A, crown: A, beard: null, look: -0.8, pose: 'fold' }); dust(p, [[62, 92, 7], [28, 94, 6]], 0.4); return p;
  },
  // 은과 비단, 차 상자가 쌓인 뜰. 금빛 도장을 받는 왕과 하늘을 보는 선비
  lhSeal() {
    const p = day(1.3); gate(p, 40, 52, 0.85, 0); paving(p, 54, D, 0.1); for (const [x, y, ink] of [[8, 66, L], [20, 66, L], [14, 58, L], [80, 66, R], [92, 66, A], [86, 59, V]]) p.paint(flat(x - 6, y - 8, 12, 8), ink, { tone: 0.6, detail: (u, v) => (Math.floor(v) % 4 === 0 ? -0.8 : 0.2) }).paint(flat(x - 1, y - 8, 2, 8), G, { tone: 0.9 }); for (const [x, y] of [[30, 66], [34, 66], [32, 63]]) p.paint(ellipse(x, y, 2.4, 1.5), E, { tone: 1.4 }); camel(p, 68, 70, 0.85, { load: J });
    clerk(p, 54, 93, 1.7, R, { look: -0.8, left: [-6.6, -12], long: 1.8 }); p.paint(flat(38, 71, 7, 5), G, { tone: 1.4 }).paint(ellipse(41.5, 69.6, 2.4, 1.8), G, { tone: 1.6 }).paint(flat(38, 76, 7, 1.4), R, { tone: 1 }); li(p, 25, 93, 1.8, { look: 0.8, right: [6.4, -11.6] }); const a = at(84, 94, 1.6); person(p, 84, 94, 1.6, J, { hat: INK.hair, skin: F, robe: true, look: 0.8, pose: 'fold' }); chinBeard(p, 84, 94, 1.6, INK.hair, 3); p.paint(limb(...a(-9, -24.4), 0.8, ...a(9, -24.4), 0.8), B, { tone: 0.7 }).paint(curve([a(-4, -22), a(-3.4, -28.4), a(3.4, -28.4), a(4, -22), a(0, -23)]), B, { tone: 1 }); return p;
  },
  // 두 갈래 강가. 아기를 안은 여승과 사냥 말
  lhLiangcha() {
    const p = day(1.7); helan(p, 38, 0.2); field(p, 44, INK.grass, 0.1); p.paint(curve([[0, 56], [36, 54], [52, 60], [96, 48], [96, 55], [58, 68], [96, 78], [96, 86], [46, 74], [0, 66]]), A, { tone: 0.8, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 1.6) % 4 === 0 ? 0.8 : -0.2) }); willow(p, 12, 60, 0.75); yurt(p, 78, 48, 0.55, { ink: C, trim: P }); rushes(p, 80, 74, 6, V, 0.8); p.paint(curve([[0, 96], [0, 76], [40, 78], [74, 88], [96, 90], [96, 96]]), INK.grass, { tone: 0.3 });
    standing(p, 17, 90, 1.1, B, { saddle: R }); li(p, 36, 94, 1.65, { look: 0.8, right: [6, -13] }); gown(p, 60, 93, 1.7, K, INK.hair, { look: -0.8, reach: [-5, -11] }); const a = at(60, 93, 1.7); p.paint(curve([a(-4.2, -21), a(-3.8, -25.4), a(0, -27.4), a(3.8, -25.4), a(4.2, -21), a(0, -23)]), K, { tone: 1 }).paint(ellipse(...a(-2, -11), 6.4, 3.8, -14), R, { tone: 1 }).paint(ellipse(...a(-5, -12.4), 2.6, 2.6), F, { tone: 0.9 }).paint(limb(...a(3, -14), 2, ...a(1, -9.4), 1.8), K, { tone: 0.9 }); xia(p, 86, 95, 1.4, P, { look: -0.8, pose: 'fold', beard: null }); return p;
  },
  // 엎어 놓은 거울. 붉은 예복의 신부와 고개 돌린 태자, 문을 나서는 왕
  lhBride() {
    const p = hallRoom(48, 34, R, 58); for (const x of [12, 72]) curtain(p, x, 2, 13, 54, Y, 0); for (const x of [30, 48, 66]) lantern(p, x, 14, 1); lattice(p, 38, 22, 20, 24, INK.dawn); rug(p, 64, J); li(p, 76, 78, 1.45, { look: -0.8, left: [-6, -13] }); queen(p, 52, 90, 1.7, INK.dawn, { look: 0 }); tears(p, 52, 90, 1.7);
    xia(p, 24, 93, 1.75, W, { beard: null, trim: B, look: -0.8, pose: 'down' }); p.paint(ellipse(40, 93, 6, 2.4), G, { tone: 0.8 }).paint(ellipse(40, 92.2, 4.4, 1.5), G, { tone: 1.3 }).paint(ellipse(40, 91.8, 1.2, 0.7), G, { tone: 0.3 }); for (const [x, y] of [[66, 93], [71, 95]]) p.paint(ellipse(x, y, 1.8, 1), R, { tone: 1.6 }); return p;
  },
  // 하란산 아래의 이궁과 탑. 잔을 권하는 국상, 불경을 옮기는 젊은이
  lhPalace() {
    const p = day(1.5); helan(p, 40, 0.1); stupa(p, 18, 58, 0.95, 0); for (const [x, y, s] of [[52, 46, 0.55], [76, 44, 0.6], [62, 54, 0.8]]) hall(p, x, y, s, 0.2); field(p, 56, INK.grass, 0); paving(p, 66, K, 0); p.paint(ellipse(56, 88, 28, 8), R, { tone: 0.2 }); li(p, 44, 85, 1.6, { sit: true, look: 0.8, right: [5, -11] }); goblet(p, 52.6, 78, 1); chief(p, 76, 92, 1.65, P, { plain: true, metal: G, beard: INK.hair, long: 1.6, look: -0.8, left: [-7, -13], right: [-2, -10] }); jar(p, 63, 74, 0.7, G);
    xia(p, 16, 93, 1.6, V, { beard: null, look: 0.8, right: [6, -11], left: [1, -9] }); script(p, 20, 74, 12, 12, 1.1); for (const [x, ink] of [[56, R], [60, V]]) p.paint(ellipse(x, 91, 2.2, 1.8), ink, { tone: 1 }); return p;
  },
  // 정월 보름 밤. 등불 가득한 궁의 열린 문과 문간에 선 태자, 쏟아진 잔
  lhLantern() {
    const p = room(30, 36, N, 60); p.paint(flat(54, 8, 34, 54), N, { tone: 0.9 }); moon(p, 78, 18, 5); for (const [x, y] of [[60, 24], [68, 30], [84, 32], [62, 38], [76, 36]]) lantern(p, x, y, 0.62); p.paint(flat(50, 5, 42, 4), L, { tone: 0.8 }); for (const x of [51, 87]) p.paint(flat(x, 8, 4, 54), R, { tone: 0.5 }); for (const [x, i] of [[60, 0], [82, 1]]) xia(p, x, 66, 0.85, i ? N : B, { beard: null, look: -0.8 }); lampTree(p, 40, 60, 28); curtain(p, 4, 2, 12, 56, Y, -0.2);
    p.paint(flat(4, 86, 38, 5), L, { tone: 0.6 }).paint(flat(5, 82, 36, 5), R, { tone: 0.5 }); li(p, 23, 80, 1.75, { sit: true, look: 0.8, left: [-6, -9], right: [6, -9], crown: false }); p.paint(curve([[34, 82], [37, 76], [43, 75], [47, 81]]), W, { tone: 0.8 }).paint(limb(34, 82, 1, 47, 81, 1), R, { tone: 1 }); p.paint(ellipse(50, 93, 5, 1.6), J, { tone: 0.6 }).paint(shape([[43, 90], [48, 88.6], [49, 92], [44, 93]], { round: 0.4 }), G, { tone: 1.3 }); xia(p, 72, 93, 1.75, W, { beard: null, trim: B, look: -0.8, pose: 'down' }); return p;
  },
  // 하란산 기슭의 흙무덤들. 서하 글자가 남은 비석
  lhTailing() {
    const p = dusk(); sun(p, 82, 24, 6); helan(p, 44, -0.2); earth(p, 50, D, 0); for (const [x, y, s] of [[12, 56, 0.4], [34, 54, 0.34], [84, 56, 0.44], [60, 53, 0.3]]) tomb(p, x, y, s, -0.1); tomb(p, 58, 78, 1.5, 0.2); wallOf(p, 74, 5, { from: 22, to: 44, tone: -0.4 }); wallOf(p, 76, 5, { from: 76, to: 96, tone: -0.4 }); for (let i = 0; i < 16; i += 1) { const x = (i * 23) % 94, y = 66 + (i * 7) % 28; p.paint(limb(x, y, 0.5, x + 1.4, y - 4, 0.4), Q, { tone: 0.2 }).paint(limb(x, y, 0.5, x - 1.6, y - 3, 0.4), Q, { tone: 0 }); }
    p.paint(flat(8, 54, 24, 36), K, { tone: 0.5 }).paint(curve([[7, 55], [12, 48], [20, 46], [28, 48], [33, 55]]), K, { tone: 0.8 }).paint(flat(5, 89, 30, 5), K, { tone: 0.2 }); let k = 2; for (let v = 57.4; v < 84; v += 8) for (let u = 11.4; u < 28; u += 9.4) glyph(p, u, v, 1.3, B, k += 1); for (const [x, y, s] of [[76, 94, 0.9], [88, 90, 0.8]]) sheep(p, x, y, s); p.paint(limb(40, 94, 0.6, 52, 90, 0.6), L, { tone: 0.6 }); return p;
  },
};

// 벽에 흘려 쓴 큰 글씨
function glyphHan(p, x, y, s, k) { const l = (a, b, c, d) => p.line(B, 0, x + a * s, y + b * s, x + c * s, y + d * s, 0.3 * s + 0.5); l(0, 1, 4.4, 0.6); l(2.2, 0, 2, 6); if (k % 2) l(0.4, 3, 4, 2.8); else { l(2, 3, 0, 6); l(2.2, 3, 4.4, 6); } if (k % 3 === 0) { l(0.6, 4.6, 3.8, 4.4); l(4, 1, 3.6, 4); } }
// 창밖으로 보이는 먼 산
function ridge2(p, from, to, y) { p.paint(curve([[from - 2, y + 9], [from + 4, y - 6], [from + 12, y - 12], [from + 20, y - 7], [from + 28, y - 13], [to + 2, y + 9]]), INK.far, { tone: 0, clip: (x) => x > from - 1 && x < to + 1 }); }
