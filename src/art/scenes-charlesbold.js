import { standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, person, rider } from './people.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, starry } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { lamp } from './scenes-chandragupta.js';
import { sun, woods } from './scenes-hellas.js';
import { barge, candle, chapel, hall, keep, room, street, timber } from './scenes-jeanne.js';
import { sheet, table } from './scenes-shapur.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { goblet, smoke } from './scenes-timur.js';

// 용담공 샤를 편의 배경. 진영의 천막과 샤프롱, 뒤가 긴 투구, 천 송이 꽃 태피스트리는 그 무렵의 그림과 남은 물건을 참고했다.
// 접은 종이와 투구 끈이 뒤에도 이어지는 것은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, K = INK.pale, T = INK.stone;
const O = INK.toison, F = INK.louisxi, X = INK.swiss, Z = INK.liege, J = INK.rheinland, U = INK.lorraine;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = (tone = 0.9) => new Pixels().paint(FULL, INK.far, { tone, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.3 });
const pale = () => new Pixels().paint(FULL, T, { tone: 1, detail: (x, y) => y / 60 + (cloud(x * 0.5, y * 1.8, 16, 8) - 0.5) * 1.5 });

// ---- 물건과 자리

const land = (p, y, ink = V, tone = -0.2) => p.paint(flat(0, y, 96, 97 - y), ink, { tone, detail: (x, v) => (cloud(x * 0.9, v * 1.8, 9, 5) - 0.5) * 1.7 });
const hill = (p, pts, ink = V, tone = 0) => p.paint(curve(pts), ink, { tone, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
const water = (p, top, bottom, tone = 0.4) => p.paint(flat(0, top, 96, bottom - top), A, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 1.4, 5) === 0 ? 1.1 : -0.1) });
const swordOn = (p, x, y, s, turn = 0) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.9 * s, x + c * 17 * s, y + d * 17 * s, 0.6 * s), S, { tone: 1.2 }).paint(limb(x - d * 3 * s, y + c * 3 * s, 0.8 * s, x + d * 3 * s, y - c * 3 * s, 0.8 * s), G, { tone: 1.2 }).paint(limb(x, y, 0.8 * s, x - c * 4 * s, y - d * 4 * s, 0.8 * s), L, { tone: 0.6 }); };
const book = (p, x, y, s, ink = R) => p.paint(shape([[x - 9 * s, y], [x, y + 1.4 * s], [x + 9 * s, y], [x + 9 * s, y - 7 * s], [x - 9 * s, y - 7 * s]], { round: 0.05 }), ink, { tone: 0.4 }).paint(shape([[x - 8 * s, y - 1 * s], [x, y], [x, y - 7 * s], [x - 8 * s, y - 8 * s]], { round: 0.05 }), C, { tone: 1, detail: (u, v) => (mod((v - y) / s + 40, 2) === 0 ? -1 : 0.2) }).paint(shape([[x, y], [x + 8 * s, y - 1 * s], [x + 8 * s, y - 8 * s], [x, y - 7 * s]], { round: 0.05 }), C, { tone: 0.8, detail: (u, v) => (mod((v - y) / s + 40, 2) === 0 ? -1 : 0.2) });
// 줄무늬 천막. 문이 어둡게 열려 있다
const tent = (p, x, y, s, ink = O, stripe = null, flag = Q) => {
  p.paint(limb(x, y - 20 * s, 0.6 * s, x, y - 27 * s, 0.5 * s), L, { tone: 0.8 }).paint(shape([[x, y - 27 * s], [x + 7 * s, y - 25 * s], [x, y - 23 * s]], { round: 0 }), flag, { tone: 0.9 });
  p.paint(shape([[x - 12 * s, y], [x - 10 * s, y - 11 * s], [x + 10 * s, y - 11 * s], [x + 12 * s, y]], { round: 0.05 }), ink, { tone: 0.4, detail: (u) => (stripe && mod((u - x) / s + 60, 6) < 3 ? 1.4 : 0) }).paint(shape([[x - 13 * s, y - 10 * s], [x, y - 22 * s], [x + 13 * s, y - 10 * s]], { round: 0.05 }), stripe ?? ink, { tone: 0.7, detail: (u) => (mod((u - x) / s + 60, 6) < 1 ? -0.8 : 0.2) });
  p.paint(shape([[x - 4 * s, y], [x - 1 * s, y - 10 * s], [x + 1 * s, y - 10 * s], [x + 4 * s, y]], { round: 0 }), B, { tone: 0.2 });
};
const folded = (p, x, y, s = 1, tone = 1) => p.paint(shape([[x - 4 * s, y - 3 * s], [x + 4 * s, y - 4 * s], [x + 5 * s, y + 2 * s], [x - 3.4 * s, y + 3 * s]], { round: 0.02 }), C, { tone, detail: (u, v) => (Math.abs(u - x) < 0.6 || Math.abs(v - y) < 0.6 ? -1.3 : 0.2) });
const coffer = (p, x, y, s, open = false) => { p.paint(flat(x - 10 * s, y - 9 * s, 20 * s, 9 * s), L, { tone: 0.6, detail: (u) => (mod(u - x, 8) === 0 ? -0.8 : 0.1) }); for (const k of [-7, 0, 7]) p.paint(limb(x + k * s, y - 9 * s, 0.7 * s, x + k * s, y, 0.7 * s), I, { tone: 0.8 }); if (open) p.paint(shape([[x - 10 * s, y - 9 * s], [x - 12 * s, y - 18 * s], [x + 8 * s, y - 18 * s], [x + 10 * s, y - 9 * s]], { round: 0.05 }), L, { tone: 0.1 }); else p.paint(curve([[x - 10.6 * s, y - 8 * s], [x - 9 * s, y - 13 * s], [x, y - 14.6 * s], [x + 9 * s, y - 13 * s], [x + 10.6 * s, y - 8 * s]]), L, { tone: 0.9 }).paint(ellipse(x, y - 8 * s, 1.7 * s, 2 * s), G, { tone: 1.2 }); };
const helmet = (p, x, y, s, strap = true) => { p.paint(curve([[x - 6 * s, y], [x - 5.4 * s, y - 6 * s], [x, y - 9.4 * s], [x + 5.4 * s, y - 6 * s], [x + 6 * s, y - 0.6 * s], [x + 12 * s, y + 1.4 * s], [x + 5 * s, y + 1 * s]]), S, { tone: 0.8 }).paint(limb(x - 6 * s, y - 1 * s, 0.9 * s, x + 6 * s, y - 1 * s, 0.9 * s), O, { tone: 1 }); if (strap) p.paint(limb(x - 3 * s, y, 0.6 * s, x - 5 * s, y + 7 * s, 0.6 * s), L, { tone: 0.8 }).paint(limb(x + 2 * s, y, 0.6 * s, x + 1 * s, y + 6 * s, 0.6 * s), L, { tone: 0.8 }); };
const crown = (p, x, y, s, gem = R) => { p.paint(shape([[x - 7 * s, y], [x - 7.6 * s, y - 7 * s], [x - 4 * s, y - 4 * s], [x, y - 9 * s], [x + 4 * s, y - 4 * s], [x + 7.6 * s, y - 7 * s], [x + 7 * s, y]], { round: 0.05 }), Q, { tone: 1 }); for (const k of [-4, 0, 4]) p.paint(ellipse(x + k * s, y - 1.8 * s, 1 * s, 1 * s), gem, { tone: 1.2 }); };
const cask = (p, x, y, s) => { p.paint(curve([[x - 6 * s, y], [x - 8 * s, y - 7 * s], [x - 6 * s, y - 14 * s], [x + 6 * s, y - 14 * s], [x + 8 * s, y - 7 * s], [x + 6 * s, y]]), L, { tone: 0.8, detail: (u) => (mod((u - x) / s + 40, 3) === 0 ? -0.8 : 0.1) }); for (const d of [-3, -11]) p.paint(limb(x - 7.2 * s, y + d * s, 0.7 * s, x + 7.2 * s, y + d * s, 0.7 * s), I, { tone: 0.8 }); p.paint(ellipse(x, y - 14 * s, 6 * s, 1.8 * s), R, { tone: 0.2 }); };
const pan = (p, x, y, s, ink = G) => p.paint(curve([[x - 5 * s, y - 6 * s], [x - 4.4 * s, y], [x + 4.4 * s, y], [x + 5 * s, y - 6 * s]]), ink, { tone: 0.8 }).paint(ellipse(x, y - 6 * s, 5 * s, 1.4 * s), ink, { tone: -0.2 }).paint(curve([[x - 5 * s, y - 6 * s], [x - 3 * s, y - 11 * s], [x + 3 * s, y - 11 * s], [x + 5 * s, y - 6 * s], [x + 3.8 * s, y - 6.6 * s], [x + 2.4 * s, y - 9.8 * s], [x - 2.4 * s, y - 9.8 * s], [x - 3.8 * s, y - 6.6 * s]]), I, { tone: 0.8 });
const thistle = (p, x, y, h) => { p.paint(limb(x, y, 0.6, x, y - h, 0.5), V, { tone: 0.2 }); for (const [d, t] of [[-3, 0.35], [3, 0.5], [-2.6, 0.7]]) p.paint(limb(x, y - h * t, 0.5, x + d, y - h * t - 3, 0.3), V, { tone: 0.6 }); p.paint(ellipse(x, y - h, 1.7, 1.9), V, { tone: 0.6 }).paint(shape([[x - 2, y - h - 1], [x - 2.4, y - h - 5], [x, y - h - 3.6], [x + 2.4, y - h - 5], [x + 2, y - h - 1]], { round: 0.1 }), INK.xia, { tone: 0.8 }); };
const bare = (p, x, y, h, tone = -0.2) => { p.paint(limb(x, y, 1.7, x, y - h, 0.7), L, { tone }); for (const [a, dx, up] of [[0.4, -7, 9], [0.52, 8, 10], [0.68, -6, 8], [0.78, 5, 7], [0.9, -3, 5]]) p.paint(limb(x, y - h * a, 0.8, x + dx * h / 40, y - h * a - up * h / 40, 0.4), L, { tone }); };
const snowland = (p, y) => p.paint(flat(0, y, 96, 97 - y), W, { tone: 0.4, detail: (x, v) => (cloud(x * 0.8, v * 1.8, 10, 5) - 0.5) * 1.5 });
const stripes = (p, x, y, w, h, ink, trim) => p.paint(flat(x, y, w, h), ink, { tone: 0.5, detail: (u, v) => (mod(u + v, 12) < 2 ? 0.9 : 0) }).paint(limb(x, y, 0.9, x + w, y, 0.9), trim, { tone: 1 }).paint(limb(x, y + h, 0.9, x + w, y + h, 0.9), trim, { tone: 1 });
// 천 송이 꽃 태피스트리
const millefleur = (p, x, y, w, h) => {
  p.paint(flat(x, y, w, h), V, { tone: -1.5 }).paint(limb(x, y, 1, x + w, y, 1), D, { tone: 0.8 });
  for (let r = 0; r < h / 6 - 1; r += 1) for (let c = 0; c < w / 6 - 1; c += 1) { const [u, v] = [x + 4 + c * 6 + (r % 2) * 3, y + 5 + r * 6]; if (u > x + w - 2) continue; const ink = [R, W, INK.sea, Q, U][(c * 2 + r * 3) % 5]; p.paint(ellipse(u, v, 1.7, 1.5), ink, { tone: 0.8, edge: false }).paint(ellipse(u, v, 0.6, 0.6), Q, { tone: 1.6, edge: false }).line(V, 1, u, v + 1.6, u + 0.6, v + 3.4, 0.4); }
  p.paint(shape([[x + w / 2 - 9, y + h * 0.3], [x + w / 2 + 9, y + h * 0.3], [x + w / 2 + 8, y + h * 0.58], [x + w / 2, y + h * 0.74], [x + w / 2 - 8, y + h * 0.58]], { round: 0.1 }), A, { tone: 0.3 });
  for (const [a, b, ink] of [[-4.4, 0.38, Q], [4.4, 0.52, Q], [4.4, 0.38, R], [-4.4, 0.52, R]]) p.paint(ellipse(x + w / 2 + a, y + h * b, 3, h * 0.05), ink, { tone: 0.8 });
};

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
const beardOn = (p, x, y, s, ink, long = 1.2) => p.paint(curve([[x - 2.8 * s, y - 19.4 * s], [x - 1 * s, y - 18.6 * s], [x + 1 * s, y - 18.6 * s], [x + 2.8 * s, y - 19.4 * s], [x + 2 * s, y - 16.6 * s], [x, y - (15.6 - long) * s], [x - 2 * s, y - 16.6 * s]]), ink, { tone: 0.6 });
const chaperon = (p, x, y, s, ink) => p.paint(curve([[x + 2.4 * s, y - 24 * s], [x + 5.2 * s, y - 22 * s], [x + 5.6 * s, y - 14.6 * s], [x + 3.8 * s, y - 14.6 * s], [x + 3 * s, y - 21 * s]]), ink, { tone: 0 }).paint(curve([[x - 2.6 * s, y - 24.6 * s], [x - 1.4 * s, y - 28 * s], [x + 2.6 * s, y - 28 * s], [x + 3.4 * s, y - 24.6 * s]]), ink, { tone: 0.5 }).paint(ellipse(x, y - 23.8 * s, 4.4 * s, 1.5 * s), ink, { tone: 0.9 });
const salletOn = (p, x, y, s, metal, band) => p.paint(curve([[x - 3.9 * s, y - 21 * s], [x - 3.8 * s, y - 25 * s], [x, y - 27.6 * s], [x + 3.8 * s, y - 25 * s], [x + 4.2 * s, y - 21.4 * s], [x + 6.8 * s, y - 18.8 * s], [x + 3.6 * s, y - 20 * s], [x, y - 22.4 * s]]), metal, { tone: 0.8 }).paint(limb(x - 3.8 * s, y - 22.3 * s, 0.5 * s, x + 3.9 * s, y - 22.3 * s, 0.5 * s), band, { tone: 1 });
const feltOn = (p, x, y, s, ink, band = Q) => p.paint(curve([[x - 3 * s, y - 23 * s], [x - 2.4 * s, y - 27.4 * s], [x + 2.4 * s, y - 27.4 * s], [x + 3 * s, y - 23 * s]]), ink, { tone: 0.6 }).paint(ellipse(x, y - 22.9 * s, 5.2 * s, 1.1 * s), ink, { tone: 0.9 }).paint(limb(x - 2.8 * s, y - 24 * s, 0.45 * s, x + 2.8 * s, y - 24 * s, 0.45 * s), band, { tone: 1 });
const beretOn = (p, x, y, s, ink) => { p.paint(ellipse(x, y - 24 * s, 4.9 * s, 1.9 * s, -6), ink, { tone: 0.7 }); for (const [d, f] of [[1.4, W], [2.6, B], [3.8, W]]) p.paint(limb(x + d * s, y - 24.6 * s, 0.6 * s, x + (d + 1.8) * s, y - 29.6 * s, 0.4 * s), f, { tone: 0.8 }); };
const hoodOn = (p, x, y, s, ink) => p.paint(curve([[x - 4.2 * s, y - 16 * s], [x - 4.2 * s, y - 23 * s], [x, y - 27.4 * s], [x + 4.2 * s, y - 23 * s], [x + 4.2 * s, y - 16 * s], [x + 3 * s, y - 17 * s], [x + 3 * s, y - 21.6 * s], [x, y - 23.4 * s], [x - 3 * s, y - 21.6 * s], [x - 3 * s, y - 17 * s]]), ink, { tone: 0.7 });
const HATS = { chaperon, felt: feltOn, beret: beretOn, hood: hoodOn };
// 머리에 쓴 것과 수염을 더해 그린 사람
const man = (p, x, y, s, ink, { on = null, cap = ink, band = Q, beard = null, long = 1.2, metal = S, hat = L, legs = B, ...more } = {}) => {
  person(p, x, y, s, ink, { skin: K, hat, robe: false, legs, ...more });
  const v = lifted(y, s, more);
  if (beard && !more.back) beardOn(p, x, v, s, beard, long);
  if (on === 'sallet') salletOn(p, x, v, s, metal, band); else if (on) HATS[on](p, x, v, s, cap, band);
};
// 검은 옷과 바가지 머리, 황금 양털 목걸이. armed면 갑옷, child면 어린 모습
const bold = (p, x, y, s, { armed = false, beard = false, ...more } = {}) => {
  const v = lifted(y, s, more);
  person(p, x, y, s, armed ? S : B, { skin: K, hat: INK.hair, robe: false, legs: armed ? S : B, ...more });
  if (armed) p.paint(shape([[x - 3.4 * s, v - 14.6 * s], [x + 3.4 * s, v - 14.6 * s], [x + 3.8 * s, v - 7.4 * s], [x - 3.8 * s, v - 7.4 * s]], { round: 0.1 }), O, { tone: 0.6 }).paint(limb(x - 2.6 * s, v - 13.4 * s, 0.6 * s, x + 2.6 * s, v - 8.4 * s, 0.6 * s), R, { tone: 0.8 }).paint(limb(x + 2.6 * s, v - 13.4 * s, 0.6 * s, x - 2.6 * s, v - 8.4 * s, 0.6 * s), R, { tone: 0.8 });
  p.paint(curve([[x - 3.9 * s, v - (more.back ? 17.4 : 19.4) * s], [x - 4.3 * s, v - 22.6 * s], [x - 3.4 * s, v - 25.4 * s], [x, v - 26.4 * s], [x + 3.4 * s, v - 25.4 * s], [x + 4.3 * s, v - 22.6 * s], [x + 3.9 * s, v - (more.back ? 17.4 : 19.4) * s], [x + 3 * s, v - (more.back ? 17 : 21.8) * s], [x + 1.5 * s, v - (more.back ? 16.8 : 22) * s], [x, v - (more.back ? 16.8 : 21.9) * s], [x - 1.5 * s, v - (more.back ? 16.8 : 22) * s], [x - 3 * s, v - (more.back ? 17 : 21.8) * s]]), INK.hair, { tone: 0.5, detail: (u, w) => (mod((u - x) / s * 1.6 + (u - x) / s * (w - v + 26 * s) * 0.03 + 60, 2) === 0 ? -0.9 : 0.5) });
  if (more.back) return;
  if (beard) beardOn(p, x, v, s, INK.hair, 1.6);
  for (const [dx, dy] of [[-2.6, -15.6], [-1.6, -14.2], [0, -13.4], [1.6, -14.2], [2.6, -15.6]]) p.paint(ellipse(x + dx * s, v + dy * s, 0.5 * s, 0.5 * s), Q, { tone: 1.4 });
  p.paint(ellipse(x, v - 12.2 * s, 0.9 * s, 0.7 * s), Q, { tone: 1.4 });
};
const dame = (p, x, y, s, ink = R, { cone = Q, hair = B, ...more } = {}) => {
  gown(p, x, y, s, ink, hair, { skin: K, ...more });
  if (cone) p.paint(curve([[x + 1 * s, y - 30 * s], [x + 5.6 * s, y - 26 * s], [x + 6.4 * s, y - 14 * s], [x + 4.4 * s, y - 17 * s], [x + 3 * s, y - 24 * s]]), W, { tone: 0.6 }).paint(shape([[x - 3.2 * s, y - 23 * s], [x + 0.6 * s, y - 33 * s], [x + 2.4 * s, y - 33 * s], [x + 3.4 * s, y - 23 * s]], { round: 0.05 }), cone, { tone: 0.8 });
};
const cloth = (p, x, y, s, ink, veil, hair = L, more = {}) => { gown(p, x, y, s, ink, hair, { skin: K, ...more }); p.paint(curve([[x - 4 * s, y - 19 * s], [x - 4 * s, y - 24 * s], [x, y - 27 * s], [x + 4 * s, y - 24 * s], [x + 4 * s, y - 19 * s], [x + 2.8 * s, y - 22 * s], [x, y - 23.4 * s], [x - 2.8 * s, y - 22 * s]]), veil, { tone: 0.8 }); };
const scribe = (p, x, y, s, more = {}) => man(p, x, y, s, O, { on: 'felt', cap: B, band: L, hat: L, robe: true, ...more });
const boy = (p, x, y, s, ink = Q, more = {}) => person(p, x, y, s, ink, { skin: K, hat: L, robe: false, legs: A, ...more });
const troop = (p, y, s, ink, from, to, { step = 7, band = ink, on = 'sallet', ...more } = {}) => { for (let x = from; x < to; x += step) man(p, x, y + mod(x, 3) * 0.6, s, ink, { on, band, spear: true, stride: 1, ...more }); };

// 뒤의 유럽 편에서도 쓰는 도구
export { day, pale, land, hill, water, swordOn, book, tent, folded, coffer, helmet, crown, cask, bare, snowland, stripes, man, dame, cloth, boy, troop };

export const CHARLESBOLD = {
  // 하늘로 지나가는 창과 부러진 창
  cbLance() {
    const p = day(); woods(p, [[8, 44, 1], [22, 42, 0.9], [74, 43, 1], [90, 44, 1.1]], 0); keep(p, 50, 44, 0.42, 0.2); stripes(p, 60, 26, 34, 18, O, Q); land(p, 44, V, 0.1); dame(p, 71, 46, 0.72, R); man(p, 82, 46, 0.76, B, { on: 'chaperon' }); p.paint(flat(58, 44, 38, 5), L, { tone: 0.6 });
    rider(p, 23, 84, 1.5, O, H, { hat: S, run: true, hand: [7, -13] }); rider(p, 72, 84, 1.45, R, Y, { hat: S, run: true, hand: [-6, -15] }); p.paint(flat(0, 80, 96, 3), R, { tone: 0.7 }).paint(flat(0, 83, 96, 7), W, { tone: 0.4, detail: (x) => (mod(x, 12) < 6 ? 0 : -1.4) });
    p.paint(limb(34, 64, 1, 45, 61, 0.9), D, { tone: 1 }); for (const [x, y, r] of [[49, 57, 4], [53, 63, -3], [46, 52, -5], [57, 55, 3]]) p.paint(limb(x, y, 0.8, x + 4, y + r, 0.5), D, { tone: 1 }); p.paint(limb(64, 62, 1, 38, 24, 0.8), D, { tone: 1 }); return p;
  },
  // 돌아오지 않은 형의 투구를 든 둘째
  cbCorneille() {
    const p = dusk(); ridge(p, N, 46, 6, 3, -0.4); land(p, 50, V, -0.8); for (const [x, y, s] of [[16, 54, 0.8], [80, 55, 0.85]]) tent(p, x, y, s, O, W); standing(p, 76, 80, 1.35, Y, { saddle: O }); man(p, 34, 94, 1.85, Q, { hat: INK.hair, look: 0.8, left: [-2, -10], right: [4, -10] }); helmet(p, 37, 77, 1.05);
    bold(p, 62, 94, 1.6, { armed: true, look: -0.8, pose: 'down' }); man(p, 10, 86, 1.25, B, { on: 'chaperon', look: 0.8, pose: 'fold' }); return p;
  },
  // 불에 던져진 명단과 숲에서 만난 불빛
  cbFire() {
    const p = room({ night: true, hearth: true }); p.paint(flat(0, 0, 40, 66), N, { tone: 0.2 }); for (const [x, h] of [[6, 58], [18, 50], [31, 60]]) bare(p, x, 66, h, -0.6); p.paint(flat(38, 0, 3, 66), L, { tone: 0.2 }); fire(p, 22, 64, 0.35); fire(p, 79, 67, 0.62); folded(p, 79, 60, 0.7, 0.4); man(p, 10, 66, 0.95, B, { on: 'chaperon', look: 0.8, pose: 'fold' }); man(p, 33, 66, 0.9, INK.hide, { on: 'hood', cap: L, beard: E, look: -0.8 });
    bold(p, 52, 95, 1.75, { look: 0.8, right: [7, -12], left: [-4, -8] }); folded(p, 81, 72, 1.1); scribe(p, 91, 96, 1.45, { look: -0.8, left: [-6, -13], right: [3, -10] }); return p;
  },
  // 짚단 위에서 목의 상처를 싸매는 저녁
  cbStraw() {
    const p = dusk(); ridge(p, V, 44, 5, 6, -0.5); chapel(p, 78, 48, 0.55, -0.4); land(p, 48, D, -0.4); for (const [x, y, t] of [[12, 60, -0.9], [30, 56, 0.4], [74, 60, -1.2], [90, 66, 0.2]]) swordOn(p, x, y, 0.6, t); for (const [x, y] of [[20, 70], [84, 74]]) helmet(p, x, y, 0.55, false);
    for (const [x, y] of [[38, 83], [57, 84]]) p.paint(ellipse(x, y, 10, 5.4), Q, { tone: 0.2, detail: (u, v) => (mod(u + v * 2, 4) === 0 ? -1.1 : 0.3) }).paint(limb(x - 3, y - 5, 0.8, x - 3, y + 5, 0.8), L, { tone: 0.8 }); bold(p, 48, 79, 1.75, { armed: true, sit: true, look: 0.8, right: [6, -8], left: [-6, -8] }); p.paint(limb(43.4, 62.6, 1.4, 52.6, 62.6, 1.4), W, { tone: 1.1 }); goblet(p, 59, 78, 0.8);
    cloth(p, 24, 94, 1.7, A, W, Y, { look: 0.8, reach: [9, -17] }); man(p, 82, 94, 1.55, A, { on: 'sallet', band: O, look: -0.8, left: [-3, -11] }); return p;
  },
  // 안개 속에 창처럼 선 엉겅퀴
  cbThistles() {
    const p = pale(); for (let k = 0; k < 13; k += 1) thistle(p, 4 + k * 7.4, 60 + mod(k * 5, 4), 24 + mod(k * 7, 9)); for (const [x, y, w] of [[10, 52, 26], [46, 50, 30], [84, 53, 26], [28, 57, 30], [68, 57, 32]]) p.paint(ellipse(x, y, w, 7), W, { tone: 0.2, edge: false, detail: (u, v) => (cloud(u * 0.5, v * 2, 12, 5) - 0.5) * 1.6 }); p.paint(flat(0, 60, 96, 37), V, { tone: 0, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
    for (const [x, h] of [[58, 46], [70, 52], [82, 44], [91, 50]]) thistle(p, x, 78, h); rider(p, 24, 84, 1.55, A, H, { hat: S, run: false, hand: [7, -13] }); man(p, 54, 95, 1.5, W, { on: 'sallet', band: O, look: 0.8, pose: 'point' }); return p;
  },
  // 저도 모르게 들어선 보루
  cbBulwark() {
    const p = day(); keep(p, 74, 42, 0.45, 0.2); land(p, 44, V, 0); hill(p, [[-6, 66], [6, 48], [40, 44], [84, 46], [102, 62]], L, 0.3); for (let x = 2; x < 96; x += 6) if (x < 36 || x > 56) p.paint(shape([[x, 58], [x, 40], [x + 2, 37], [x + 4, 40], [x + 4, 58]], { round: 0.1 }), L, { tone: 0.6 }); p.paint(flat(0, 58, 96, 39), D, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
    for (const x of [8, 22, 72, 86]) man(p, x, 72, 1.05, F, { on: 'sallet', band: F, spear: true }); man(p, 36, 94, 1.75, INK.hide, { on: 'felt', cap: INK.hide, band: E, look: 0.8, left: [-7, -11], right: [6, -13] }); bold(p, 62, 94, 1.75, { look: -0.8, pose: 'open' }); p.paint(flat(80, 84, 14, 3), L, { tone: 0.8 }).paint(limb(83, 87, 1, 83, 95, 1), L, { tone: 0.6 }).paint(limb(91, 87, 1, 91, 95, 1), L, { tone: 0.6 }); return p;
  },
  // 계단 밑에서 꺼낸 자루와 하나 남은 냄비
  cbStairs() {
    const p = gloom(); hill(p, [[-6, 62], [6, 26], [34, 16], [52, 34], [60, 62]], T, -0.4); timber(p, 74, 58, 0.9, -0.5); timber(p, 92, 58, 0.8, -0.6, INK.tribe); for (const [x, y, s] of [[74, 28, 0.7], [90, 34, 0.5]]) flame(p, x, y, s); smoke(p, 82, 26, 1.1, -0.4); land(p, 58, T, -0.5);
    for (const [k, w] of [[0, 40], [1, 32], [2, 24]]) p.paint(flat(0, 88 - k * 8, w, 9), T, { tone: 0.4 + k * 0.2 }).paint(limb(0, 88 - k * 8, 0.7, w, 88 - k * 8, 0.7), T, { tone: 1.2 }); p.paint(flat(26, 80, 7, 8), B, { tone: 0 });
    man(p, 44, 95, 1.6, L, { hat: Y, look: 0.8, left: [-5, -8], right: [6, -13] }); p.paint(curve([[52, 82], [50, 74], [54, 70], [60, 70], [63, 75], [61, 82]]), D, { tone: 0.7 }).paint(limb(53, 71.4, 0.9, 61, 71.4, 0.9), R, { tone: 0.8 }); cloth(p, 74, 95, 1.75, Z, C, L, { look: -0.8, reach: [-7, -14] }); pan(p, 88, 94, 1.25); return p;
  },
  // 작은 집이 사라진 저녁의 도시
  cbEntry() {
    const p = dusk(); street(p, 50, -0.2, 0.9); chapel(p, 50, 50, 0.7, -0.2); p.paint(flat(0, 48, 96, 49), T, { tone: -0.1, detail: (x, y) => (mod(x + mod(y / 5, 2) * 5, 10) < 1 || mod(y, 5) === 0 ? -0.8 : 0.1) }); for (const [x, y, t] of [[14, 84, 0.3], [24, 90, -0.4], [8, 92, 0.1], [28, 82, 0.9]]) p.paint(limb(x - 6, y - t * 5, 1.4, x + 6, y + t * 5, 1.4), L, { tone: 0.7 });
    p.paint(flat(34, 52, 28, 3), Q, { tone: 0.8 }).paint(shape([[37, 52], [37, 42], [48, 36], [59, 42], [59, 52]], { round: 0.05 }), Q, { tone: 1, detail: (x) => (mod(x, 5) === 0 ? -0.8 : 0.2) }); for (const x of [30, 66]) man(p, x, 74, 1.05, INK.ghent, { on: 'hood', cap: W, right: [4, -20] }); for (const [x, y] of [[80, 72], [92, 74], [12, 73]]) man(p, x, y, 1.05, [L, V, INK.ghent][mod(x, 3)], { on: 'hood', cap: W, pose: 'raise' });
    bold(p, 52, 95, 1.7, { look: 0.8, pose: 'fold' }); man(p, 76, 95, 1.6, V, { on: 'chaperon', cap: O, look: -0.8, left: [-8, -14] }); return p;
  },
  // 금빛 나무와 고래가 들어오는 잔치
  cbTree() {
    const p = hall({ ink: O, tone: 0, glass: true, floor: D }); p.paint(limb(18, 72, 2.2, 18, 24, 1.4), Q, { tone: 0.4 }); for (const [x, y, r] of [[18, 20, 12], [8, 30, 8], [29, 30, 8], [18, 34, 8]]) p.paint(ellipse(x, y, r, r * 0.8), Q, { tone: 0.8, detail: (u, v) => (mod(u + v * 2, 5) === 0 ? 1.2 : mod(u - v, 5) === 0 ? -1 : 0) }); for (const [x, y, ink] of [[10, 44, R], [26, 46, A]]) p.paint(shape([[x - 3, y], [x + 3, y], [x + 2.6, y + 5], [x, y + 7], [x - 2.6, y + 5]], { round: 0.1 }), ink, { tone: 0.8 });
    p.paint(curve([[30, 78], [34, 62], [50, 56], [70, 58], [80, 66], [90, 56], [95, 60], [90, 70], [94, 78], [84, 76], [70, 82], [44, 84]]), INK.sea, { tone: 0.2, detail: (u, v) => (v > 74 && mod(u, 4) === 0 ? 1 : 0) }).paint(ellipse(42, 68, 2, 2), W, { tone: 1 }).paint(ellipse(42, 68, 1, 1), B, { tone: 0 }).paint(limb(33, 77, 0.8, 48, 76, 0.8), B, { tone: 0.2 }); for (const x of [50, 60, 70]) p.paint(limb(x, 83, 1.4, x, 88, 1.4), L, { tone: 0.4 }).paint(ellipse(x + 1, 88.6, 2.2, 1), B, { tone: 0.8 });
    dame(p, 16, 95, 1.5, W, { cone: R, hair: D, look: 0.8 }); gown(p, 32, 96, 0.95, O, Y, { skin: K, look: 0.8, reach: [5, -16] }); bold(p, 82, 96, 1.45, { look: -0.8, pose: 'open' }); return p;
  },
  // 옷도 벗지 않고 걷는 셋째 밤
  cbPeronne() {
    const p = room({ night: true }); bed(p, 6, 74, 40, O); p.paint(curve([[12, 74], [16, 69], [28, 71], [40, 68], [44, 74]]), W, { tone: 0.5 }); table(p, 84, 88, 22, 12); candle(p, 88, 78); sheet(p, 79, 78, 9, 8, C); bold(p, 54, 94, 1.85, { look: 0.8, pose: 'fold', stride: 1.7 }); man(p, 24, 95, 1.55, A, { on: 'felt', cap: B, band: A, look: 0.8, pose: 'down', stride: 1.6 }); for (const [x, y] of [[36, 93], [66, 95], [74, 96]]) p.paint(ellipse(x, y, 2.4, 0.8), B, { tone: 0.6 }); return p;
  },
  // 도끼로 깬 포도주를 모자에 담는 눈밭
  cbFrost() {
    const p = pale(); ridge(p, T, 44, 12, 5, 0.6); for (const [x, h] of [[8, 40], [88, 44], [76, 30]]) bare(p, x, 58, h); snowland(p, 54); cask(p, 44, 88, 1.25); for (const [x, y, s] of [[56, 90, 1.6], [62, 86, 1.1], [51, 94, 1.2], [66, 93, 1]]) p.paint(shape([[x - 3 * s, y], [x - 1 * s, y - 4 * s], [x + 3 * s, y - 2.6 * s], [x + 2 * s, y + 1 * s]], { round: 0.05 }), R, { tone: 0.9 });
    man(p, 22, 95, 1.75, V, { on: 'hood', cap: D, beard: Y, look: 0.8, right: [6, -21], left: [2, -19] }); p.paint(limb(33, 58, 1, 40, 72, 1), L, { tone: 0.9 }).paint(shape([[38, 66], [46, 64], [45, 74], [40, 72]], { round: 0.2 }), S, { tone: 1.1 }); man(p, 78, 94, 1.6, A, { hat: Y, look: -0.8, left: [-4, -12], right: [2, -12] }); p.paint(curve([[68, 74], [70, 81], [80, 81], [82, 74]]), INK.hide, { tone: 0.4 }).paint(ellipse(75, 74, 6, 1.8), R, { tone: 0.8 }); flakes(p, 60, 4); return p;
  },
  // 긴 의자에 앉은 신하들과 양털 장사
  cbAudience() {
    const p = hall({ tone: -0.6, rug: O }); p.paint(flat(38, 18, 20, 46), O, { tone: 0, detail: (x, y) => (mod(x + y, 9) === 0 ? 1.3 : 0) }); bold(p, 48, 62, 1.45, { sit: true, look: 0.3 }); for (const [side, xs] of [[0, [8, 20]], [1, [76, 88]]]) { p.paint(flat(side ? 68 : 0, 70, 28, 3.6), L, { tone: 0.7 }); for (const x of xs) man(p, x, 71, 1.1, [R, V, A, B][mod(x, 4)], { on: 'chaperon', cap: [B, R, V, A][mod(x, 4)], sit: true, look: side ? -0.8 : 0.8 }); }
    man(p, 34, 95, 1.7, A, { on: 'felt', cap: INK.hide, band: L, beard: E, look: 0.8, right: [6, -13], left: [-3, -12] }); p.paint(ellipse(50, 78, 7, 5.4), W, { tone: 0.6, detail: (x, y) => (mod(Math.hypot(x - 50, y - 78), 3) === 0 ? -0.9 : 0.2) }); scribe(p, 80, 96, 1.5, { look: -0.8, left: [-5, -13], right: [2, -12] }); folded(p, 73, 76, 1.1); return p;
  },
  // 젖은 여섯 줄을 읽는 왕
  cbSixLines() {
    const p = room({ hearth: true }); man(p, 26, 93, 1.85, INK.hide, { on: 'felt', cap: INK.hide, band: E, look: 0.8, right: [6, -14], left: [-1, -13] }); p.paint(shape([[34, 58], [48, 56], [50, 74], [36, 76]], { round: 0.02 }), C, { tone: 1.1 }); for (let k = 0; k < 6; k += 1) p.line(B, 0, 37, 60.6 + k * 2.4, 46.6 - (k === 5 ? 4 : 0), 59.4 + k * 2.4, 0.6); boy(p, 68, 94, 1.7, O, { legs: L, look: -0.8, left: [-4, -9], right: [4, -10] }); for (const [x, y] of [[62, 95], [73, 95]]) p.paint(ellipse(x, y, 3.6, 1.6), L, { tone: -0.6 }); person(p, 90, 82, 1.2, F, { skin: K, hat: S, spear: true, look: -0.8 }); return p;
  },
  // 적지 못한 종이
  cbNesle() {
    const p = gloom(); timber(p, 14, 54, 0.9, -0.7); chapel(p, 74, 56, 0.95, -0.6); smoke(p, 18, 26, 1.2, -0.4); smoke(p, 48, 34, 0.9, -0.4); land(p, 54, L, -0.8); for (const [x, y, t] of [[20, 66, 0.2], [34, 62, -0.5], [48, 66, 0.7]]) { p.paint(curve([[x, y], [x + 6, y - 7 + t], [x + 14, y - 8], [x + 13, y - 6.6], [x + 6.4, y - 5.4], [x + 1, y + 1]]), L, { tone: 0.8 }); }
    bold(p, 30, 94, 1.85, { armed: true, back: true }); scribe(p, 66, 95, 1.75, { look: -0.8, left: [-6, -13], right: [4, -12] }); p.paint(shape([[48, 64], [60, 63], [61, 78], [49, 79]], { round: 0.02 }), C, { tone: 1.2 }); return p;
  },
  // 빈 책상에 놓인 열쇠
  cbPlums() {
    const p = room({ night: true }); man(p, 62, 76, 1.15, A, { hat: L, look: -0.6, pose: 'down' }); table(p, 44, 86, 62, 14); p.paint(flat(24, 70, 40, 2.4), O, { tone: 0.2 }); candle(p, 20, 74); p.paint(ellipse(44, 69, 3, 1.4), G, { tone: 1.2 }).paint(ellipse(44, 69, 1.6, 0.7), B, { tone: 0.2 }).paint(limb(47, 69, 0.7, 55, 69, 0.7), G, { tone: 1.2 }).paint(limb(53, 69, 0.6, 53, 71, 0.6), G, { tone: 1.2 }); for (const [x, y] of [[28, 71], [31, 70.4], [25, 72]]) p.paint(ellipse(x, y, 1.8, 1.8), INK.xia, { tone: 0 });
    coffer(p, 14, 96, 1); scribe(p, 82, 95, 1.75, { look: -0.8, pose: 'fold' }); return p;
  },
  // 새벽 강을 내려가는 배와 쓰지 못한 관
  cbTrier() {
    const p = dusk(); sun(p, 78, 40, 6); ridge(p, V, 46, 9, 5, -0.4); chapel(p, 18, 46, 0.7, -0.2); water(p, 46, 74, 0.2); glitter(p, 78, 48); barge(p, 62, 56, 0.72); man(p, 66, 54, 0.6, Q, { on: 'felt', cap: R, beard: E }); land(p, 72, V, -0.4); rider(p, 14, 74, 0.8, O, H, { hat: L, hand: [6, -20] }); coffer(p, 40, 95, 1.35, true); crown(p, 38, 78, 1.2); p.paint(limb(48, 83, 0.9, 55, 62, 0.8), Q, { tone: 1 }).paint(ellipse(55.6, 60, 2, 2.2), Q, { tone: 1.3 });
    scribe(p, 70, 95, 1.6, { look: -0.8, left: [-5, -12], right: [3, -12] }); bold(p, 89, 96, 1.55, { back: true }); return p;
  },
  // 빵집과 이발소와 나무집이 선 진영
  cbCamp() {
    const p = day(); keep(p, 74, 40, 0.42, 0.1, INK.terracotta); water(p, 40, 46); land(p, 46, D, 0); for (const [x, y, s, a, b] of [[10, 58, 0.8, R, W], [30, 55, 0.7, O, null], [88, 60, 0.85, V, W]]) tent(p, x, y, s, a, b); p.paint(flat(42, 44, 26, 18), L, { tone: 0.7, detail: (x) => (mod(x, 4) === 0 ? -0.9 : 0.1) }).paint(shape([[39, 45], [55, 33], [71, 45]], { round: 0.05 }), INK.roof, { tone: 0.3 }).paint(flat(52, 50, 7, 12), B, { tone: 0.2 }).paint(flat(45, 48, 4, 4), Q, { tone: 1 });
    p.paint(flat(2, 80, 26, 4), L, { tone: 0.7 }); for (const [x, y] of [[7, 78], [14, 77.4], [21, 78]]) p.paint(ellipse(x, y, 3.6, 2.2), Y, { tone: 0.8 }); man(p, 14, 78, 1, C, { hat: Y, look: 0.8 }); man(p, 32, 95, 1.55, X, { on: 'sallet', band: W, look: 0.8, pose: 'open' }); man(p, 80, 95, 1.55, S, { on: 'sallet', band: R, look: -0.8, pose: 'open' }); bold(p, 56, 94, 1.7, { armed: true, look: 0, pose: 'open' }); swordOn(p, 68, 77, 0.8, -1.2); return p;
  },
  // 발치에 떨어진 장갑과 떠는 사자
  cbGlove() {
    const p = new Pixels(); p.paint(FULL, O, { tone: -0.2, detail: (x, y) => (mod(x, 12) < 1 ? -0.9 : 0.5 - y / 90) }); p.paint(shape([[30, 0], [66, 0], [58, 58], [38, 58]], { round: 0 }), INK.far, { tone: 1.8 }); land(p, 60, D, 0); tent(p, 48, 58, 0.55, R, W); bold(p, 26, 92, 1.8, { armed: true, look: 0.8, right: [6, -11] }); for (const [a, b] of [[60, 85], [61.4, 87.4], [61, 90], [59, 92.4]]) p.paint(limb(51, 89, 1.5, a, b, 1.1), L, { tone: 1 }); p.paint(limb(49, 87, 1.3, 53, 83, 1.1), L, { tone: 1 }).paint(ellipse(49.6, 89, 4.4, 3.4), L, { tone: 1.1 }).paint(shape([[38, 84.6], [46.6, 86.4], [46.6, 91.8], [39, 94.6]], { round: 0.1 }), D, { tone: 0.8 }).paint(ellipse(51, 89.4, 1.8, 1.2), R, { tone: 0.6 });
    man(p, 72, 94, 1.65, Q, { on: 'felt', cap: U, band: W, look: -0.8, left: [-4, -13], right: [2, -13] }); p.paint(shape([[60, 67], [70, 66], [71, 76], [61, 77]], { round: 0.02 }), C, { tone: 1.1 }); man(p, 90, 82, 1.3, INK.hide, { on: 'chaperon', cap: R, beard: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 새 수도의 광장에 난 물웅덩이
  cbCapital() {
    const p = pale(); street(p, 50, 0.2, 0.95); chapel(p, 50, 52, 0.75, 0.2); p.paint(flat(0, 50, 96, 47), T, { tone: 0.3, detail: (x, y) => (mod(x + mod(y / 5, 2) * 5, 10) < 1 || mod(y, 5) === 0 ? -0.8 : 0.1) }); p.paint(ellipse(52, 88, 17, 5), A, { tone: 0.5, detail: (x, y) => (mod(y, 3) === 0 ? 0.8 : 0) }); p.paint(ellipse(40, 71, 4.6, 1.4), A, { tone: 0.4 }); for (const [x, ink] of [[12, U], [24, L], [66, V], [78, U], [90, L]]) man(p, x, 70, 0.95, ink, { on: x % 2 ? 'felt' : 'hood', cap: x % 3 ? D : W, hat: L });
    bold(p, 24, 94, 1.75, { look: 0.8, right: [8, -14] }); man(p, 80, 94, 1.75, A, { on: 'sallet', band: Q, beard: Y, look: -0.8, left: [-6, -9] }); for (const [x, y] of [[74, 90], [85, 88]]) p.paint(ellipse(x, y, 1.6, 1), L, { tone: -0.6 }); return p;
  },
  // 호숫가의 빈 나무들과 이름을 적은 종이
  cbLake() {
    const p = gloom(); ridge(p, N, 44, 12, 4, 0); water(p, 46, 68, -0.5); land(p, 64, T, -0.6); for (const [x, y, h] of [[10, 70, 52], [28, 66, 40], [70, 66, 42], [88, 72, 56]]) bare(p, x, y, h, -0.5); for (const [x, y] of [[20, 74], [32, 72], [66, 72], [78, 76]]) p.paint(curve([[x - 4, y], [x - 3, y - 3], [x + 2, y - 3.4], [x + 4, y]]), [L, R, D][mod(x, 3)], { tone: 0 }).paint(ellipse(x + 5, y, 1.8, 0.8), L, { tone: 0.3 }); scribe(p, 44, 95, 1.75, { look: 0.8, left: [-3, -13], right: [5, -13] }); p.paint(shape([[46, 70], [58, 69], [60, 97], [48, 97]], { round: 0.02 }), C, { tone: 1, detail: (x, y) => (mod(y, 3) === 0 ? -1.3 : 0.2) }); for (const [x, s] of [[74, 0.8], [84, 0.8]]) helmet(p, x, 92, s, false); return p;
  },
  // 금실 태피스트리를 덮고 은 접시를 든 소년
  cbPewter() {
    const p = dusk(); ridge(p, N, 44, 10, 3, -0.2); water(p, 44, 52, 0); land(p, 50, V, -0.4); tent(p, 22, 66, 1.4, O, Q); tent(p, 82, 62, 1, R, W); coffer(p, 74, 92, 1.2, true); for (const [x, y, ink] of [[68, 80, Q], [74, 79, E], [80, 80, R]]) p.paint(ellipse(x, y, 3, 2), ink, { tone: 1.1 });
    millefleur(p, 24, 74, 34, 22); person(p, 40, 88, 1.55, X, { skin: K, hat: D, look: 0.8, right: [6, -14], left: [-5, -11] }); p.paint(curve([[29, 97], [28, 78], [33, 70], [38, 74], [36, 97]]), V, { tone: -1, detail: (x, y) => (mod(x * 3 + y * 5, 11) < 2 ? 2.6 : 0) }); p.paint(ellipse(53, 66, 7, 6.4), E, { tone: 1 }).paint(ellipse(53, 66, 4.4, 4), E, { tone: 0.2 }); man(p, 90, 95, 1.5, X, { on: 'beret', cap: X, look: -0.8, pose: 'hip', beard: Y }); return p;
  },
  // 수염을 깎게 하는 의사와 종이 상자
  cbBeard() {
    const p = new Pixels(); p.paint(FULL, O, { tone: -0.8, detail: (x, y) => (mod(x, 12) < 1 ? -0.7 : 0.9 - Math.hypot(x - 48, y - 50) / 50) }); land(p, 66, L, -0.6); bed(p, 6, 78, 50, O); p.paint(flat(6, 62, 5, 20), W, { tone: 0.5 }); bold(p, 28, 74, 1.6, { sit: true, beard: true, look: 0.8, right: [6, -9], left: [-2, -8] }); p.paint(curve([[6, 90], [8, 78], [28, 76], [48, 78], [54, 84], [55, 92]]), A, { tone: 0, detail: (x) => (mod(x, 7) === 0 ? -0.7 : 0.1) }); folded(p, 41, 77, 1.1);
    man(p, 68, 94, 1.75, INK.sea, { on: 'felt', cap: B, robe: true, beard: B, hat: B, skin: INK.tan, look: -0.8, left: [-8, -14], right: [4, -11] }); p.paint(limb(54, 69, 0.6, 50, 62, 0.8), S, { tone: 1.2 }); coffer(p, 86, 95, 0.95, true); for (const [x, y] of [[82, 84], [87, 82], [90, 85]]) folded(p, x, y, 0.8); lamp(p, 92, 72, 16); return p;
  },
  // 말 뒤에 부인을 태우고 넘는 산길
  cbYolande() {
    const p = starry(); ridge(p, N, 48, 16, 3, 0.4); hill(p, [[-6, 62], [30, 56], [66, 62], [102, 54], [102, 98], [-6, 98]], V, -1.2); for (let k = 0; k < 14; k += 1) p.paint(limb(58 + k * 3, 97, 0.5, 59 + k * 3, 80 + mod(k * 5, 4), 0.5), Q, { tone: -0.2 }).paint(ellipse(59 + k * 3, 79 + mod(k * 5, 4), 1, 2.2), Q, { tone: 0.3 }); boy(p, 80, 95, 0.95, F, { legs: W, look: -0.8 });
    gown(p, 25, 77, 1.2, F, L, { skin: K, look: 0.8, reach: [6, -14] }); p.paint(curve([[20, 55], [20, 47], [25, 44], [30, 47], [30, 55], [28, 50], [25, 48.6], [22, 50]]), W, { tone: 0.5 }); rider(p, 38, 82, 1.6, O, H, { hat: B, run: false }); man(p, 62, 82, 1.15, O, { on: 'sallet', band: O, look: -0.8, right: [4, -18] }); flame(p, 67, 60, 0.55); return p;
  },
  // 눈 덮인 천막에 찾아온 왕
  cbVisitor() {
    const p = pale(); keep(p, 74, 42, 0.42, 0.1); snowland(p, 42); for (const [x, y, s] of [[14, 58, 0.9], [38, 54, 0.7], [86, 60, 0.9]]) { tent(p, x, y, s, O); p.paint(shape([[x - 9 * s, y - 13 * s], [x, y - 22.6 * s], [x + 9 * s, y - 13 * s], [x, y - 17 * s]], { round: 0.2 }), W, { tone: 0.8 }); } man(p, 62, 93, 1.85, V, { hat: B, beard: B, long: 2, skin: INK.tan, robe: true, look: -0.8, pose: 'open' }); crown(p, 62, 50, 0.9); bold(p, 32, 94, 1.75, { armed: true, look: 0.8, pose: 'fold' }); standing(p, 88, 86, 1.1, W, { saddle: V }); scribe(p, 10, 95, 1.35, { look: 0.8, left: [-2, -13], right: [3, -14] }); flakes(p, 80, 7); return p;
  },
  // 언 못가에 선 사람들
  cbPond() {
    const p = pale(); for (const [x, h] of [[6, 46], [20, 38], [78, 44], [92, 40]]) bare(p, x, 58, h); snowland(p, 54); p.paint(ellipse(50, 76, 30, 10), INK.far, { tone: 0.6, detail: (x, y) => (mod(x * 0.7 + y * 2, 17) < 1 ? 1.4 : 0) }).paint(ellipse(50, 76, 30, 10), A, { tone: 0.8, detail: (x, y) => (mod(x * 0.6 - y * 2, 19) < 1 ? 1.5 : 0) }); helmet(p, 48, 78, 0.95); p.paint(ellipse(63, 79, 2, 1.4), Q, { tone: 1.4 }).paint(ellipse(63, 79, 1, 0.6), A, { tone: 0.6 });
    boy(p, 26, 72, 1.15, O, { legs: B, hat: B, look: 0.8, right: [6, -13] }); man(p, 72, 66, 1.05, Q, { on: 'chaperon', cap: B, look: -0.8, pose: 'fold' }); cloth(p, 14, 95, 1.6, INK.hide, A, E, { look: 0.8, reach: [7, -13] }); man(p, 34, 97, 1.35, INK.sea, { on: 'felt', cap: B, beard: B, hat: B, skin: INK.tan, robe: true, look: 0.8, pose: 'fold' }); man(p, 82, 96, 1.7, B, { hat: L, robe: true, beard: Q, long: 3.4, look: -0.8, pose: 'fold' }); flakes(p, 40, 9); return p;
  },
  // 외상 장부와 종이 상자를 여는 딸
  cbCredit() {
    const p = hall({ tone: -0.7, night: true }); table(p, 34, 88, 56, 13); book(p, 26, 74, 1.7, R); for (const [x, y, ink] of [[46, 74, E], [54, 74, E]]) goblet(p, x, y, 0.9, ink); man(p, 14, 74, 1.4, L, { on: 'chaperon', cap: R, look: 0.8, pose: 'open' }); lamp(p, 40, 74, 12); coffer(p, 88, 96, 1, true); for (const [x, y] of [[84, 85], [90, 84], [87, 82]]) folded(p, x, y, 0.8); dame(p, 68, 95, 1.75, O, { cone: O, hair: Y, look: 0.8, reach: [6, -13] }); folded(p, 79, 72, 1.3); return p;
  },
  // 천 송이 꽃 앞의 아이
  cbToday() {
    const p = new Pixels(); p.paint(FULL, C, { tone: -0.4, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 34) / 60 }); p.paint(flat(0, 74, 96, 23), L, { tone: 0.2, detail: (x, y) => (mod(y, 6) === 0 || mod(x + mod(y / 6, 2) * 14, 28) === 0 ? -0.8 : 0.1) }); millefleur(p, 10, 12, 76, 52); for (const x of [12, 48, 84]) p.paint(limb(x, 0, 1, x, 6, 1), B, { tone: 0.4 }).paint(ellipse(x, 7, 3, 1.4), Q, { tone: 1.6 }); p.paint(limb(4, 80, 0.8, 92, 80, 0.8), R, { tone: 0.8 }); for (const x of [6, 48, 90]) p.paint(limb(x, 76, 1, x, 90, 1), G, { tone: 1 });
    person(p, 72, 95, 1.65, N, { skin: K, hat: B, robe: false, legs: N, look: -0.8, left: [-8, -15] }); boy(p, 34, 95, 1.25, Q, { back: true, right: [5, -19] }); return p;
  },
};
