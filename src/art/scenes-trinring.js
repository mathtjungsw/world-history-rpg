import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { at, chinBeard, earth, rushes } from './scenes-guanyiwu.js';
import { crowd, helmet } from './scenes-guoziyi.js';
import { field, sun, wall } from './scenes-hellas.js';
import { day, hallRoom, lances, yurt } from './scenes-huoqubing.js';
import { basket, flagAt, scrollText } from './scenes-nurhaci.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { carpet, snowPeaks, trellis } from './scenes-timur.js';
import { bowl, desk, lantern, moon, mound } from './scenes-zhuyuanzhang.js';

// 가르친링 편의 배경. 수백 명이 드는 큰 불려(拂廬) 천막과 상중에 입는 검은 옷, 붉은 흙을 칠한 얼굴은 『신당서』 토번전에 나온다.
// 이 빠진 냄비와 다섯 숟가락, 겨자씨 자루는 지은 물건이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const O = INK.tubo, H = INK.hide, T = INK.tan, F = INK.pale, U = INK.umber, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, HR = INK.hair, P = INK.jujube, M = INK.tang, X = INK.yanqi, S = INK.steel;
const fur = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);

// ---- 사람

// 높이 감은 모자와 땋은 머리의 토번 사람. wrap은 모자의 색, 없으면 맨머리
const bod = (p, x, y, s, ink = O, { wrap = ink, tall = 3, trim = Y, hair = HR, beard = null, long = 0.6, paint = true, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  for (const d of [-1, 1]) p.paint(limb(...a(d * 3.4, -20.4), 1 * s, ...a(d * 4.3, -12), 0.8 * s), hair, { tone: d < 0 ? 0.3 : 0, detail: (u, v) => (Math.floor(v / s * 1.2) % 2 ? -0.8 : 0.4) }).paint(ellipse(...a(d * 4.3, -11.6), 0.8 * s, 0.8 * s), A, { tone: 1.2 });
  person(p, x, y, s, ink, { hat: hair, skin: U, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back) p.paint(limb(...a(2.6, -16.6), 0.8 * s, ...a(-2.4, -11), 0.8 * s), trim, { tone: 0.8 }).paint(limb(...a(-3.4, -11), 0.7 * s, ...a(3.4, -11), 0.7 * s), L, { tone: 0.6 }); more.wear?.(p); } });
  if (paint && !more.back) for (const d of [-1, 1]) p.paint(ellipse(...a(d * 1.9, -19.6), 0.8 * s, 0.6 * s), R, { tone: 0.8, edge: false });
  if (beard && !more.back) chinBeard(p, x, a(0, 0)[1], s, beard, long);
  if (wrap) for (let k = 0; k < tall; k += 1) p.paint(ellipse(...a(0, -23.6 - k * 2.2), (4.2 - k * 0.4) * s, 1.5 * s, -8), wrap, { tone: k % 2 ? 1 : 0.6 });
};
// 가르친링. 노란 띠를 두른 붉은 옷과 가운데 터키석. old면 수염과 머리가 하얗다
const tri = (p, x, y, s, { old = false, bare = false, ...more } = {}) => {
  bod(p, x, y, s, O, { tall: 4, hair: old ? E : HR, beard: old ? E : HR, long: old ? 1.4 : 0.6, wrap: bare ? null : O, ...more });
  if (!bare && !more.back) p.paint(ellipse(...at(x, y + sat(more, s), s)(0, -25.8), 1 * s, 1.1 * s), G, { tone: 1.4 });
};
const tsenba = (p, x, y, s, more = {}) => bod(p, x, y, s, L, { wrap: R, beard: HR, long: 1.6, trim: G, ...more });
const herd = (p, x, y, s, more = {}) => bod(p, x, y, s, D, { wrap: O, tall: 1, trim: L, robe: false, legs: L, ...more });
const lhamo = (p, x, y, s, more = {}) => { gown(p, x, y, s, P, HR, { skin: T, ...more }); const a = at(x, y, s); p.paint(limb(...a(-3.6, -9.6), 0.7 * s, ...a(3.6, -9.6), 0.7 * s), V, { tone: 0.9 }); for (let k = 0; k < 2; k += 1) p.paint(ellipse(...a(0, -23.8 - k * 2), (4 - k * 0.4) * s, 1.4 * s, -8), Y, { tone: 0.6 + k * 0.3 }); };
const gong = (p, x, y, s, more = {}) => bod(p, x, y, s, A, { wrap: O, tall: 2, trim: W, skin: T, ...more });
// 찬보. 높이 감은 모자 앞에 금판을 세운다
const king = (p, x, y, s, more = {}) => { bod(p, x, y, s, R, { wrap: W, tall: 4, trim: G, skin: T, ...more }); if (!more.back) { const a = at(x, y + sat(more, s), s); for (const [d, h] of [[-2.4, 2.4], [0, 4], [2.4, 2.4]]) p.paint(shape([a(d - 1, -23), a(d + 1, -23), a(d, -23.4 - h)], { round: 0.1 }), G, { tone: 1.3 }); } };
const lady = (p, x, y, s, ink, { hair = HR, pin = G, ...more } = {}) => { gown(p, x, y, s, ink, hair, { skin: F, ...more }); const a = at(x, y, s); p.paint(ellipse(...a(0, -26), 2.2 * s, 2 * s), hair, { tone: 0.6 }).paint(limb(...a(-3, -25), 0.5 * s, ...a(3, -26), 0.5 * s), pin, { tone: 1.3 }); };
// 복두를 쓴 당나라 사람
const envoy = (p, x, y, s, ink = R, { beard = HR, ...more } = {}) => { const a = at(x, y + sat(more, s), s); if (!more.back) for (const d of [-1, 1]) p.paint(limb(...a(d * 3.4, -23), 0.8 * s, ...a(d * 6, -19), 0.7 * s), B, { tone: 0.5 }); person(p, x, y, s, ink, { hat: B, skin: F, robe: true, ...more }); if (!more.back) chinBeard(p, x, a(0, 0)[1], s, beard, 0.9); p.paint(ellipse(...a(0, -26.2), 2.4 * s, 1.8 * s), B, { tone: 0.6 }); };
// 토욕혼 노인. 챙 넓은 모자와 흰 수염
const azha = (p, x, y, s, { hair = E, ...more } = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, A, { hat: hair, skin: T, robe: true, ...more }); if (!more.back) chinBeard(p, x, a(0, 0)[1], s, hair, 2); p.paint(ellipse(...a(0, -23.6), 6 * s, 1.3 * s), D, { tone: 0.6 }).paint(curve([a(-3, -24), a(-2.2, -28), a(2.2, -28), a(3, -24)]), D, { tone: 0.9 }); };
const officer = (p, x, y, s, ink = M, more = {}) => { person(p, x, y, s, ink, { hat: S, skin: T, ...more }); if (!more.back) p.paint(ellipse(...at(x, y + sat(more, s), s)(0, -26.6), 0.9 * s, 1.8 * s), R, { tone: 1.1 }); };

// ---- 짐승과 물건

const horse = (p, x, y, s, coat, more = {}) => standing(p, x, y, s, coat, { mane: I, ...more });
// 배와 다리로 긴 털이 늘어진 야크. face가 -1이면 왼쪽을 본다
const yak = (p, x, y, s, { coat = B, face = 1, tone = 0.6 } = {}) => {
  const a = (dx, dy) => [x + dx * s * face, y + dy * s];
  p.paint(curve([a(-13, -11), a(-17, -7), a(-16, 0), a(-12, -2), a(-11, -9)]), coat, { tone: tone + 0.4, detail: fur });
  for (const d of [-9, -5, 6, 9]) p.paint(limb(...a(d, -5), 1.6 * s, ...a(d, -0.6), 1.3 * s), coat, { tone: tone - 0.6 });
  p.paint(curve([a(-13, -9), a(-11, -14), a(-3, -14.6), a(4, -17.6), a(10, -14), a(12, -7), a(10, -1.6), a(5, -3.4), a(1, -1.4), a(-4, -3), a(-9, -1.4), a(-13, -4)]), coat, { tone, detail: (u, v) => (v > y - 8 * s ? (Math.floor(u / s * 1.4) % 3 === 0 ? -1.2 : 0.4) : fur(u, v) * 0.6) });
  p.paint(curve([a(9, -12), a(14, -13), a(18, -9), a(18, -4.4), a(15, -3), a(11, -5)]), coat, { tone: tone + 0.3 }).paint(ellipse(...a(17, -5), 1.6 * s, 1.5 * s), I, { tone: 0.8 }).dot(W, 0, ...a(15.4, -9), 1, 1);
  p.paint(curve([a(12, -12), a(10, -16), a(12, -20), a(12.6, -16.4), a(14, -13.4)]), C, { tone: 1 }).paint(curve([a(15, -12), a(19, -15), a(19, -19.6), a(20.6, -15), a(17, -10.6)]), C, { tone: 0.8 });
};
const pot = (p, x, y, s, { steam = false, gruel = C } = {}) => {
  const a = at(x, y, s);
  p.paint(curve([a(-8, -8), a(8, -8), a(7.6, -2.6), a(4, 0.4), a(-4, 0.4), a(-7.6, -2.6)]), I, { tone: 0.4 }).paint(ellipse(...a(0, -8), 8.4 * s, 2.4 * s), I, { tone: 1.1 }); if (gruel) p.paint(ellipse(...a(0, -7.8), 6.8 * s, 1.6 * s), gruel, { tone: 0.6 }); else p.paint(ellipse(...a(0, -7.8), 6.8 * s, 1.6 * s), B, { tone: 0.5 });
  p.paint(shape([a(3, -10.6), a(7.4, -10), a(5, -6.6)], { round: 0 }), gruel ? L : B, { tone: 0.1 });
  if (steam) for (const [d, h] of [[-3, 9], [2, 13]]) p.paint(curve([a(d - 1, -10), a(d - 2.6, -10 - h * 0.5), a(d + 0.4, -10 - h), a(d + 1, -10 - h * 0.5), a(d + 0.6, -10)]), W, { tone: 0.4, edge: false, contrast: 0.3 });
};
const spoon = (p, x, y, s, turn = 0) => { const c = Math.cos(turn), n = Math.sin(turn); p.paint(limb(x, y, 0.6 * s, x + 8 * s * c, y + 8 * s * n, 0.6 * s), L, { tone: 1 }).paint(ellipse(x, y, 1.8 * s, 1.3 * s), L, { tone: 1.4 }); };
const embers = (p, x, y, s) => { for (const [a, b, c, d] of [[-7, 1, 6, -1], [7, 1, -6, -1]]) p.paint(limb(x + a * s, y + b * s, 1.4 * s, x + c * s, y + d * s, 1.2 * s), L, { tone: 0.3 }); flame(p, x, y - 1 * s, 0.5 * s); };
const glow = (p, x, y, r) => { for (const [k, t] of [[1, -1.6], [0.78, -1], [0.55, -0.3]]) p.paint(ellipse(x, y, r * k, r * 0.38 * k), INK.bamboo, { tone: t, edge: false, contrast: 0.4 }); };
const drift = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.6, 10, 4) - 0.5) * 1.6 });
const clouds = (p, list) => { for (const [x, y, w] of list) p.paint(ellipse(x, y, w, w * 0.32), W, { tone: 0.8, edge: false }); };
const lake = (p, top, tone = 0.4) => waves(p, INK.sea, top, tone);
const sack = (p, x, y, s, ink = D, fill = null) => { const a = at(x, y, s); p.paint(curve([a(-5, 0), a(-5.4, -6), a(-3, -9), a(3, -9), a(5.4, -6), a(5, 0)]), ink, { tone: 0.5, detail: (u, v) => (Math.floor(u / s + v / s) % 4 === 0 ? -0.8 : 0.2) }).paint(ellipse(...a(0, -9), 3.8 * s, 1.4 * s), fill ?? ink, { tone: fill ? 1 : 0.1 }); };
const sheep = (p, x, y, s) => { const a = at(x, y, s); for (const d of [-2, 2]) p.paint(limb(...a(d, -2), 0.6 * s, ...a(d, 0.4), 0.5 * s), B, { tone: 0.3 }); p.paint(ellipse(...a(0, -3.4), 4 * s, 2.6 * s), W, { tone: 0.5, detail: fur }).paint(ellipse(...a(4, -3), 1.4 * s, 1.2 * s), B, { tone: 0.6 }); };
// 네모지고 검은 야크 털 천막. 밧줄이 거미 다리처럼 뻗는다
const blackTent = (p, x, y, s, { ink = B, open = true } = {}) => {
  const a = at(x, y, s);
  for (const d of [-1, 1]) for (const [u, v] of [[8, -13], [15, -9]]) p.paint(limb(...a(d * u, v), 0.35 * s, ...a(d * (u + 10), 0.6), 0.35 * s), L, { tone: 0.8 });
  p.paint(curve([a(-17, 0), a(-15.6, -9), a(-8, -14), a(-3, -15), a(3, -15), a(8, -14), a(15.6, -9), a(17, 0)]), ink, { tone: 0.8, detail: (u) => (Math.floor(u / s) % 5 === 0 ? -1.2 : 0.2) });
  if (open) p.paint(curve([a(-4, 0), a(-3, -8), a(0, -10), a(3, -8), a(4, 0)]), INK.dawn, { tone: 1.2 });
  p.paint(flat(x - 9 * s, y - 15.4 * s, 18 * s, 1.4 * s), O, { tone: 0.8 });
};
const cartAt = (p, x, y, s, { wheel = 3, tilt = 0 } = {}) => {
  const a = at(x, y, s);
  p.paint(shape([a(-14, -8 + tilt), a(13, -8 - tilt), a(13, -5 - tilt), a(-14, -5 + tilt)], { round: 0 }), L, { tone: 0.6 }).paint(limb(...a(13, -6 - tilt), 0.9 * s, ...a(24, -3 - tilt), 0.8 * s), L, { tone: 0.8 });
  p.paint(ellipse(...a(-2, wheel - 6), 7 * s, 7 * s), L, { tone: 0.2 }).paint(ellipse(...a(-2, wheel - 6), 5 * s, 5 * s), D, { tone: -0.6 }); for (const k of [0, 1, 2]) { const r = k * 1.05; p.paint(limb(...a(-2 - Math.cos(r) * 6, wheel - 6 - Math.sin(r) * 6), 0.6 * s, ...a(-2 + Math.cos(r) * 6, wheel - 6 + Math.sin(r) * 6), 0.6 * s), L, { tone: 0.7 }); }
};

export const TRINRING = {
  // 한 냄비에 둘러앉은 다섯 형제와 아버지
  trPot() {
    const p = trellis({ night: true, felt: N, floor: L }); carpet(p, 64, 38, O); glow(p, 48, 80, 28);
    bod(p, 48, 66, 0.9, P, { sit: true, hair: E, beard: E, long: 2, trim: G, tall: 4 });
    tsenba(p, 74, 72, 0.86, { sit: true, beard: null, look: -0.8, left: [-6, -9] }); bod(p, 22, 72, 0.86, N, { sit: true, wrap: P, look: 0.8, right: [6, -9] });
    embers(p, 48, 90, 0.9); pot(p, 48, 86, 1.3, { steam: true });
    tri(p, 14, 88, 0.96, { sit: true, bare: true, look: 0.8, right: [6, -10] }); gong(p, 84, 88, 0.86, { sit: true, wrap: null, look: -0.8, left: [-6, -9] }); for (const [x, y, t] of [[41, 76, -2.4], [56, 77, -0.6], [49, 75, -1.5]]) spoon(p, x, y, 0.9, t);
    return p;
  },
  // 소금 자루와 침을 뱉는 노인, 호숫가의 양 떼
  trSaltLake() {
    const p = day(1.5); clouds(p, [[20, 28, 13], [70, 32, 16]]); ridge(p, INK.far, 48, 11, 4, 0.7); lake(p, 47); field(p, 58, INK.grass, 0.2);
    for (const [x, y, s] of [[12, 66, 0.8], [26, 63, 0.7], [40, 66, 0.8], [88, 64, 0.7]]) sheep(p, x, y, s);
    sack(p, 50, 92, 1.1, D, W); sack(p, 61, 90, 0.9, C, W); azha(p, 26, 91, 1, { right: [5, -11], look: 0.8 }); tri(p, 74, 92, 1.04, { left: [-7, -9], look: -0.8 }); azha(p, 91, 88, 0.78, { hair: HR, back: true });
    return p;
  },
  // 빈 수레 옆에서 마주 선 두 장수
  trPact() {
    const p = dusk(); sun(p, 72, 44, 6); ridge(p, INK.far, 54, 9, 5, 0); earth(p, 53, D, -0.1); rushes(p, 0, 64, 7, INK.bamboo, 0.7);
    cartAt(p, 26, 70, 0.8, { tilt: 1.6 }); cartAt(p, 62, 64, 0.5); lances(p, [84, 88, 92], 68, 22);
    officer(p, 34, 92, 1.06, W, { look: 0.8, right: [7, -10], beard: HR }); tri(p, 66, 92, 1.06, { look: -0.8, left: [-7, -10] }); helmet(p, 14, 92, 1);
    return p;
  },
  // 장안에서 돌아와 신발의 모래를 터는 사신
  trScholar() {
    const p = trellis({ felt: O, floor: D }); carpet(p, 68, 34, N); desk(p, 72, 70, 12); scrollText(p, 65, 61, 13, 8, 4);
    bod(p, 30, 88, 1.04, P, { wrap: P, tall: 2, sit: true, skin: T, paint: false, right: [8, -9], look: 0.8 }); p.paint(curve([[41, 69], [47, 68], [48, 74], [54, 78], [54, 81], [43, 80]]), L, { tone: 0.8 }).paint(ellipse(44, 69, 3, 1.2), B, { tone: 0.4 }).paint(limb(44, 80.6, 0.7, 54, 81, 0.7), B, { tone: 0.6 }); for (let i = 0; i < 9; i += 1) p.dot(D, 1, 50 + (i % 3), 82 + i, 1, 1);
    mound(p, 51, 92, 5, 3, D); tri(p, 74, 91, 1.04, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 활짝 열린 성문과 북 앞의 장수
  trOpenGate() {
    const p = day(1.1); ridge(p, INK.far, 44, 10, 8, 0.6); field(p, 58, INK.bamboo, 0); wall(p, 34, 30, INK.adobe, { towers: [6, 90] });
    p.paint(flat(34, 42, 28, 24), B, { tone: 0.6 }).paint(flat(37, 45, 22, 21), D, { tone: 0.7 }); for (const d of [-1, 1]) p.paint(shape([[48 + d * 14, 42], [48 + d * 24, 46], [48 + d * 24, 71], [48 + d * 14, 66]], { round: 0 }), L, { tone: d < 0 ? 0.6 : 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
    for (const x of [14, 80]) flagAt(p, x, 14, 24, M, G, 0.8);
    officer(p, 45, 66, 0.72, M, { left: [-5, -13], right: [6, -13] }); p.paint(ellipse(54, 60, 4.6, 5), R, { tone: 0.6 }).paint(ellipse(54, 60, 3.4, 3.8), C, { tone: 0.8 });
    tri(p, 30, 94, 1.02, { back: true }); tsenba(p, 68, 94, 1, { back: true, right: [7, -20] }); lances(p, [6, 90], 96, 34);
    return p;
  },
  // 맨발의 아들과 베로 싼 관
  trBarefoot() {
    const p = gloom(); ridge(p, INK.far, 50, 12, 6, -0.2); earth(p, 52, INK.bamboo, -0.4); blackTent(p, 76, 66, 0.9);
    p.paint(shape([[14, 78], [50, 74], [54, 83], [18, 88]], { round: 0.05 }), L, { tone: 0.4, detail: (x, y) => (Math.floor(y + x * 0.1) % 5 === 0 ? -1 : 0.2) }).paint(limb(30, 76, 1, 33, 86, 1), W, { tone: 0.9 }).paint(limb(43, 75, 1, 46, 84.6, 1), W, { tone: 0.9 });
    kneeler(p, 38, 94, 0.94, W, { side: -1, skin: F }); lhamo(p, 84, 91, 0.96, { reach: [-6, -9] }); tri(p, 65, 91, 1.02, { look: -0.8, pose: 'fold' }); for (const [x, y] of [[10, 92], [16, 95], [4, 95]]) p.paint(ellipse(x, y, 1.6, 0.8), D, { tone: -0.8 });
    return p;
  },
  // 포로의 얼굴을 보고 눈을 비비는 왕
  trLikeness() {
    const p = trellis({ felt: W, floor: O }); carpet(p, 62, 40, N); p.paint(flat(58, 74, 30, 6), G, { tone: 0.5 }).paint(flat(60, 69, 26, 6), O, { tone: 0.7 });
    king(p, 72, 72, 1.04, { sit: true, left: [-1.6, -20], look: -0.8 }); officer(p, 34, 92, 1.06, M, { hat: HR, look: 0.8, left: [-1.4, -9], right: [1.4, -9] }); p.paint(limb(31.4, 82, 0.8, 36, 82, 0.8), D, { tone: 1 }); tsenba(p, 14, 90, 0.94, { look: 0.8 }); tri(p, 90, 92, 0.92, { look: -0.8 });
    return p;
  },
  // 붉은 고개에 앉아 숨을 고르는 사신
  trRedRidge() {
    const p = day(1.3); clouds(p, [[70, 28, 14]]); snowPeaks(p, 46); p.paint(curve([[0, 62], [20, 54], [48, 58], [76, 52], [96, 58], [96, 96], [0, 96]]), P, { tone: 0.4, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 8, 2) - 0.5) * 2 });
    for (const [x, h] of [[82, 26], [88, 22]]) flagAt(p, x, 36, h, x === 82 ? O : M, null, 0.8);
    mound(p, 34, 92, 9, 7, K); envoy(p, 34, 84, 1.06, P, { sit: true, beard: I, right: [3, -14], look: 0.8 }); tsenba(p, 66, 91, 1.06, { sit: true, look: -0.8, left: [-7, -10] }); basket(p, 50, 92, 0.7); horse(p, 12, 78, 0.6, INK.ginger);
    return p;
  },
  // 어깨까지 내려오는 투구를 쓴 아이
  trTwoBoys() {
    const p = trellis({ felt: O, floor: L }); carpet(p, 66, 34, N); lances(p, [10, 15, 82, 87], 74, 40);
    p.paint(flat(38, 78, 20, 6), L, { tone: 0.6 }); person(p, 48, 80, 0.86, R, { hat: HR, skin: T, sit: true, robe: true });
    p.paint(curve([[38, 71], [38, 61], [43, 55], [48, 53], [53, 55], [58, 61], [58, 71], [48, 68]]), S, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) }).paint(limb(38, 66, 1, 58, 66, 1), G, { tone: 1 }).paint(ellipse(48, 51, 1.4, 3), O, { tone: 1.2 }); for (const x of [45, 51]) p.paint(ellipse(x, 69, 1.4, 1), B, { tone: 0.2 });
    tri(p, 24, 93, 1.06, { look: 0.8, right: [6, -13] }); bod(p, 78, 92, 1, L, { wrap: W, beard: HR, look: -0.8, pose: 'raise' });
    return p;
  },
  // 풀지 않은 보따리 앞의 공주와 대신
  trGuest() {
    const p = trellis({ night: true, felt: K, floor: L }); lantern(p, 48, 50, 1.1); glow(p, 48, 84, 26);
    p.paint(flat(36, 82, 24, 4), L, { tone: 0.7 }); p.paint(curve([[40, 82], [39, 75], [44, 71], [52, 71], [57, 75], [56, 82]]), C, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -0.8 : 0.2) }).paint(curve([[48, 72], [42, 66], [45, 71], [48, 70], [51, 71], [54, 66]]), C, { tone: 1 });
    p.paint(flat(66, 50, 12, 18), L, { tone: 0.2 }).paint(limb(68, 53, 0.8, 76, 53, 0.8), B); p.paint(curve([[69, 53], [75, 53], [76, 64], [68, 64]]), R, { tone: 0.2 });
    lady(p, 74, 92, 1.04, P, { hair: E, reach: [-6, -9] }); tri(p, 22, 92, 1.04, { bare: true, look: 0.8, pose: 'fold' });
    return p;
  },
  // 숟가락 하나가 남은 자리
  trEmptySeat() {
    const p = trellis({ night: true, felt: N, floor: L }); carpet(p, 64, 38, O); glow(p, 48, 80, 26); embers(p, 48, 92, 0.8); pot(p, 48, 88, 1.2);
    p.paint(ellipse(48, 62, 10, 3.4), P, { tone: 0.8 }).paint(ellipse(48, 61.4, 8, 2.4), P, { tone: 1.2 }); spoon(p, 45, 60.6, 1.1, 0.1);
    tri(p, 14, 88, 0.98, { sit: true, bare: true, look: 0.8 }); tsenba(p, 25, 74, 0.86, { sit: true, look: 0.8 }); bod(p, 72, 74, 0.86, V, { sit: true, wrap: H, look: -0.8 }); gong(p, 84, 90, 0.92, { sit: true, look: -0.8, left: [-6, -12] });
    return p;
  },
  // 산에서 사막으로 내려가는 낙타와 야크몰이
  trWestRoad() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 40); sun(p, 24, 34, 6); snowPeaks(p, 46, 7); earth(p, 50, D, 0.5);
    p.paint(curve([[0, 74], [26, 62], [52, 70], [80, 60], [96, 64], [96, 96], [0, 96]]), D, { tone: 0.7, detail: (x, y) => Math.sin(x * 0.3 + y * 1.2) * 0.7 });
    camel(p, 76, 72, 0.62, { humps: 2, load: O }); camel(p, 54, 76, 0.7, { humps: 2, load: A }); rider(p, 24, 86, 0.8, O, INK.ginger, { hat: G, run: false }); herd(p, 78, 93, 1, { look: -0.8, right: [2, -21] }); sack(p, 90, 94, 0.7, L);
    return p;
  },
  // 붉은 천을 드리운 혼례 천막과 술을 따르는 대신
  trWedding() {
    const p = day(1.6); clouds(p, [[26, 26, 12]]); ridge(p, INK.far, 48, 10, 3, 0.8); lake(p, 48, 0.6); field(p, 54, INK.grass, 0.3); yurt(p, 24, 66, 1.1, { trim: R }); blackTent(p, 78, 66, 0.8, { ink: O });
    for (let i = 0; i < 9; i += 1) p.paint(shape([[8 + i * 10, 36 + Math.sin(i * 0.8) * 3], [14 + i * 10, 36 + Math.sin(i * 0.8 + 0.5) * 3], [11 + i * 10, 42 + Math.sin(i * 0.8) * 3]], { round: 0 }), [R, Y, A, W, V][i % 5], { tone: 0.8 });
    azha(p, 34, 92, 1.04, { sit: true, right: [6, -11], look: 0.8 }); bowl(p, 43, 85, 1, G); tri(p, 66, 91, 1.06, { old: false, beard: I, long: 1, look: -0.8, left: [-9, -13] }); p.paint(curve([[53, 74], [58, 72], [60, 78], [56, 82], [52, 80]]), L, { tone: 0.7 }); sheep(p, 88, 92, 1.2);
    return p;
  },
  // 홀로 돌아온 아우와 고개를 끄덕이지 않는 왕
  trColdSpring() {
    const p = hallRoom(48, 34, O, 60); carpet(p, 66, 34, N); p.paint(flat(38, 66, 22, 7), G, { tone: 0.5 }); king(p, 48, 64, 0.96, { sit: true, look: 0 });
    bod(p, 22, 93, 1, N, { wrap: null, trim: E, look: 0.8, left: [-1, -8], right: [1, -8] }); p.paint(limb(17, 80, 1.1, 27, 76, 1.1), W, { tone: 0.8 }); tri(p, 72, 93, 1.06, { back: false, beard: I, long: 1, look: -0.8, left: [-7, -14] });
    return p;
  },
  // 냄비를 다시 자루에 넣은 저녁
  trGungton() {
    const p = gloom(); ridge(p, N, 52, 12, 9, 0); drift(p, 54); blackTent(p, 24, 70, 1); flakes(p, 22, 6); for (const x of [62, 74, 86]) yurt(p, x, 62, 0.36, { ink: K, trim: O });
    for (const [a, b, c, d] of [[-6, 0, 5, -2], [6, 0, -5, -2]]) p.paint(limb(48 + a, 86 + b, 1.4, 48 + c, 86 + d, 1.2), L, { tone: 0.2 }); p.paint(ellipse(48, 85, 4, 1.4), I, { tone: 0.2 });
    tri(p, 66, 92, 1.06, { beard: I, long: 1, sit: true, look: -0.6, pose: 'fold' }); p.paint(curve([[78, 94], [77, 86], [81, 82], [89, 82], [92, 86], [91, 94]]), L, { tone: 0.6 }).paint(ellipse(85, 82, 4, 1.4), I, { tone: 1 }); bod(p, 24, 93, 1, S, { wrap: O, trim: O, look: 0.8, pose: 'hip' }); horse(p, 90, 76, 0.5, INK.ginger);
    return p;
  },
  // 좁쌀 자루와 겨자씨 자루를 가져온 사신
  trMillet() {
    const p = day(1.3); clouds(p, [[24, 28, 12], [74, 32, 13]]); ridge(p, INK.far, 48, 11, 6, 0.6); lake(p, 47); field(p, 57, INK.bamboo, 0.3); blackTent(p, 80, 66, 0.72); lances(p, [58, 62], 66, 22);
    sack(p, 42, 92, 1.3, C, Y); sack(p, 56, 93, 1.2, L, INK.ginger); envoy(p, 22, 91, 1.04, M, { right: [7, -11], look: 0.8 }); tri(p, 76, 92, 1.08, { old: true, look: -0.8, left: [-7, -10] }); for (let i = 0; i < 12; i += 1) p.dot(Y, 3, 36 + (i * 7) % 14, 93 + (i % 3), 1, 1);
    return p;
  },
  // 호숫가에 겨자씨를 뿌리는 늙은 대신과 아들
  trSeeds() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 36); ridge(p, INK.far, 46, 11, 4, 0.4); lake(p, 46, 0.7); earth(p, 58, L, 0.4);
    for (const y of [70, 77, 85, 93]) p.paint(limb(0, y, 1, 96, y - 5, 1), L, { tone: -0.8, edge: false }); for (const [x, y] of [[8, 62], [90, 60], [80, 64]]) mound(p, x, y, 5, 3, K);
    tri(p, 34, 90, 1.08, { old: true, look: 0.8, right: [8, -9] }); sack(p, 22, 80, 0.8, L, INK.ginger); for (let i = 0; i < 10; i += 1) p.dot(INK.ginger, 3, 43 + (i * 5) % 12, 82 + (i * 3) % 10, 1, 1);
    gong(p, 70, 93, 1.02, { look: -0.8, left: [-6, -8], right: [6, -7] }); p.paint(limb(77, 78, 0.8, 80, 94, 0.8), L, { tone: 1 });
    return p;
  },
  // 언 강가에 앉아 받아 적는 사신
  trWildFox() {
    const p = gloom(); ridge(p, INK.far, 48, 12, 5, 0.1); drift(p, 50); p.paint(curve([[0, 58], [40, 60], [96, 54], [96, 64], [42, 70], [0, 66]]), A, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.3 + y) % 6 === 0 ? 1 : 0) });
    p.paint(curve([[82, 57], [86, 54], [91, 54], [94, 51], [95, 54], [92, 58], [90, 60], [84, 60]]), INK.ginger, { tone: 0.8 }).paint(curve([[82, 57], [76, 55], [75, 59], [82, 60]]), INK.ginger, { tone: 1.2 });
    desk(p, 32, 85, 10); scrollText(p, 26, 77, 12, 7, 4); envoy(p, 18, 84, 1.02, V, { sit: true, right: [6, -10], look: 0.8 }); tri(p, 70, 86, 1.08, { sit: true, old: true, look: -0.8, left: [-6, -12] }); flakes(p, 16, 11);
    return p;
  },
  // 가득 찬 활통과 등 돌린 왕
  trHunt() {
    const p = dusk(); ridge(p, INK.far, 52, 12, 8, 0); field(p, 52, INK.bamboo, -0.3); blackTent(p, 78, 64, 0.8, { ink: O }); horse(p, 16, 74, 0.7, W);
    p.paint(limb(48, 92, 1, 48, 66, 1), L, { tone: 0.6 }); p.paint(curve([[43, 74], [53, 74], [52, 92], [44, 92]]), L, { tone: 0.9 }); for (const x of [44.5, 47, 49.5, 52]) p.paint(limb(x, 74, 0.5, x, 66, 0.5), D, { tone: 0.8 }).paint(ellipse(x, 65.4, 1.2, 2), W, { tone: 0.9 });
    king(p, 30, 93, 1.06, { look: -0.8, pose: 'fold' }); lady(p, 70, 92, 1.04, N, { pin: Y, reach: [-6, -8] }); bod(p, 88, 91, 0.94, B, { wrap: K, trim: E, skin: F, paint: false, look: -0.8 });
    return p;
  },
  // 눈 속의 큰 냄비와 남은 사람들
  trLastPot() {
    const p = starry(); moon(p, 76, 30, 4); ridge(p, N, 54, 11, 6, 0); drift(p, 56); for (const x of [8, 18, 78, 90]) p.paint(ellipse(x, 62, 2.4, 0.9), I, { tone: 0.2 });
    crowd(p, [16, 27, 70, 82], 74, 0.72, { skin: U, pose: 'fold' }); glow(p, 48, 84, 32); embers(p, 48, 90, 1); pot(p, 48, 86, 1.6, { steam: true });
    tri(p, 24, 92, 1.06, { old: true, look: 0.8, right: [8, -13] }); spoon(p, 34, 78, 1.1, 0.5); herd(p, 76, 93, 1, { look: -0.8, left: [-1, -8], right: [1, -8] }); lhamo(p, 92, 92, 0.92); flakes(p, 18, 8);
    return p;
  },
  // 빈 자리를 향해 노래하는 왕
  trToadSong() {
    const p = trellis({ night: true, felt: O, floor: L }); carpet(p, 64, 38, N); lantern(p, 28, 48, 1); lantern(p, 68, 48, 1); glow(p, 48, 82, 28);
    p.paint(ellipse(72, 82, 9, 3), O, { tone: 0.8 }).paint(ellipse(72, 81.4, 7, 2), O, { tone: 1.2 }); bowl(p, 72, 92, 1.1, G);
    king(p, 32, 92, 1.1, { look: 0.8, right: [8, -14], left: [-4, -8] }); lady(p, 54, 74, 0.86, N, { pin: Y });
    return p;
  },
  // 동쪽으로 가는 장막들과 남는 노인
  trEastward() {
    const p = sky(INK.dawn, (y) => 1 + y / 32); sun(p, 80, 38, 7); ridge(p, INK.far, 52, 10, 5, 0.6); field(p, 52, INK.grass, 0.1); p.paint(curve([[40, 96], [58, 74], [76, 62], [86, 54], [90, 54], [84, 66], [76, 80], [70, 96]]), D, { tone: 0.7 });
    for (const [x, y, s] of [[82, 60, 0.3], [75, 66, 0.4]]) camel(p, x, y, s, { humps: 2, load: A }); yak(p, 62, 76, 0.56); for (const [x, y] of [[10, 66], [20, 64], [29, 67]]) sheep(p, x, y, 0.8);
    azha(p, 24, 91, 1.04, { right: [6, -10], look: 0.8 }); gong(p, 46, 92, 1.04, { left: [-6, -10], look: -0.8 }); tsenba(p, 82, 92, 1.04, { hair: E, beard: E, look: -0.8 }); pot(p, 66, 93, 0.8, { gruel: null });
    return p;
  },
  // 노란 꽃이 핀 청해 호숫가와 야크
  trYellow() {
    const p = day(1.8); clouds(p, [[18, 30, 14], [60, 27, 16], [86, 34, 10]]); snowPeaks(p, 44, 5); lake(p, 44, 0.8); earth(p, 52, INK.grass, 0.4);
    p.paint(curve([[0, 56], [30, 53], [64, 55], [96, 52], [96, 96], [0, 96]]), Y, { tone: 0.6, detail: (x, y) => (noise(Math.floor(x * 1.4), Math.floor(y * 1.4), 5) > 0.72 ? -2.2 : (cloud(x, y * 2, 6, 3) - 0.5) * 1.4) });
    yak(p, 28, 78, 0.94); yak(p, 70, 70, 0.6, { face: -1, coat: W, tone: 0.4 }); for (const [x, y] of [[8, 92], [20, 95], [48, 92], [60, 95], [78, 91], [90, 94]]) { p.paint(limb(x, y + 4, 0.6, x + 0.6, y - 7, 0.5), V, { tone: 0.6 }); for (const [u, v] of [[-1.6, -7], [1.8, -8], [0.2, -10]]) p.paint(ellipse(x + u, y + v, 1.6, 1.4), Y, { tone: 1.4 }); }
    pot(p, 82, 86, 0.8, { gruel: Y });
    return p;
  },
};
