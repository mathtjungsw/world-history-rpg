import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, person, sleeper } from './people.js';
import { Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, glitter, ridge, starry } from './scene-parts.js';
import { field, sun, woods } from './scenes-hellas.js';
import { chest, seat, tentsFar, veiled } from './scenes-shapur.js';
import { bristle, cushion, daylight, dusk, gloom } from './scenes-suleiman.js';
import { chariot } from './scenes-thutmose.js';
import { carpet, cart, mudWall, smoke, snowPeaks, stones } from './scenes-timur.js';
import { jarR, lamp, loaf, river, room } from './scenes-yusuf.js';

// 수필룰리우마 1세 편의 장면. 사방에서 불탄 수도, 마른 우물, 신전 앞의 절, 편지를 든 사신, 전차 세 대로 온 왕자는 토판의 말에서 떠올렸다.
// 토판 가장자리에 누른 손톱자국과 안쪽 선반에 돌려놓은 토판, 삐걱거리는 바퀴는 이야기를 잇는 상징이다. 사람의 얼굴과 자리, 방의 모습은 게임용 각색이며, 죽음은 그리지 않았다.

const T = INK.hatti, Q = INK.canaan, M = INK.mitanni, S = INK.kadesh, KA = INK.kaska, HA = INK.hayasa, IS = INK.isuwa;
const G = INK.bronze, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, K = INK.hair, N = INK.stone, P = INK.adobe, Z = INK.far, O = INK.horse;
const mod = (n, by) => ((n % by) + by) % by;

// ---- 사람

const at = (x, y, s, lift = 0) => (dx, dy) => [x + dx * s, y + (dy + lift) * s];
// 히타이트 사람. 뒤로 넘긴 긴 머리와 띠, 가장자리에 술을 두른 긴 옷. cap: band, skull, helm, null
function man(p, x, y, s, ink = T, { cap = 'band', band = G, trim = G, hair = K, beard = null, skin = INK.skin, long = 1, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0; const a = at(x, y, s, lift);
  if (cap === 'helm') p.paint(curve([a(-1, -30), a(-5, -33), a(-8.6, -28), a(-9, -18), a(-7.4, -14), a(-6.6, -20), a(-5, -26), a(0, -27)]), band, { tone: 0.6 });
  for (const d of [-1, 1]) p.paint(curve([a(d * 3, -23), a(d * 5.2, -20), a(d * 5.4, -14), a(d * 3.4, -13.4), a(d * 3, -18)]), hair, { tone: 0.2 });
  person(p, x, y, s, ink, { skin, hat: hair, robe: cap !== 'helm', legs: skin, ...more });
  if (!more.back && !more.sit && cap !== 'helm') p.paint(limb(...a(-4.8, -1.3), 0.6 * s, ...a(4.8, -1.3), 0.6 * s), trim, { tone: 1, detail: (u) => (mod(u, 1.6) < 0.6 ? -1.2 : 0.4) }).paint(limb(...a(-3.2, -15.6), 0.6 * s, ...a(3, -9), 0.6 * s), trim, { tone: 0.8 });
  if (beard && !more.back) bristle(p, x, y + lift * s, s, beard, long);
  if (cap === 'band') p.paint(limb(...a(-3.9, -22.6), 0.7 * s, ...a(3.9, -22.6), 0.7 * s), band, { tone: 1 });
  if (cap === 'skull') p.paint(curve([a(-4.3, -21.8), a(-4, -25), a(0, -28), a(4, -25), a(4.3, -21.8), a(0, -23.4)]), INK.kemet, { tone: 0.6 }).paint(limb(...a(-4.1, -22.4), 0.7 * s, ...a(4.1, -22.4), 0.7 * s), band, { tone: 1.1 });
  if (cap === 'helm') p.paint(curve([a(-4.3, -21.6), a(-3.6, -26), a(0, -30.6), a(3.6, -26), a(4.3, -21.6), a(0, -23)]), G, { tone: 0.7 });
}
// 수필룰리우마. 푸른 모자와 붉은 옷. 나이에 따라 머리빛이 바뀐다
const lord = (hair) => (p, x, y, s, more = {}) => man(p, x, y, s, T, { cap: 'skull', hair, trim: G, ...more });
const young = lord(K), king = lord(E), old = lord(W);
const hapa = (p, x, y, s, more = {}) => { const a = at(x, y, s, more.sit ? 6.4 : 0); veiled(p, x, y, s, V, C, more); if (!more.back) for (const d of [-1.6, 0, 1.6]) p.paint(ellipse(...a(d, -14.6 + (d ? 0 : 0.6)), 0.6 * s, 0.6 * s), R, { tone: 1 }); };
const scribe = (p, x, y, s, more = {}) => { const a = at(x, y, s, more.sit ? 6.4 : 0); man(p, x, y, s, D, { hair: Y, band: L, trim: L, skin: INK.pale, ...more }); if (!more.back) slab(p, ...a(5.4, -12), 5 * s, 6 * s); };
const groom = (p, x, y, s, more = {}) => person(p, x, y, s, L, { skin: INK.tan, hat: L, legs: D, ...more });
const himuili = (p, x, y, s, more = {}) => man(p, x, y, s, G, { cap: 'helm', band: R, ...more });
const hannutti = (p, x, y, s, more = {}) => man(p, x, y, s, E, { cap: 'helm', band: W, hair: L, ...more });
const zita = (p, x, y, s, more = {}) => man(p, x, y, s, R, { cap: 'helm', band: B, ...more });
const herder = (p, x, y, s, more = {}) => man(p, x, y, s, W, { hair: Y, band: L, trim: L, skin: INK.tan, ...more });
const heir = (p, x, y, s, more = {}) => man(p, x, y, s, W, { hair: L, skin: INK.pale, cap: 'skull', trim: R, ...more });
const boy = (p, x, y, s, ink = T, more = {}) => man(p, x, y, s, ink, { skin: INK.pale, band: R, ...more });
const troop = (p, xs, y, s, ink = T, more = {}) => xs.forEach((x, i) => man(p, x, y + (i % 2) * 2 * s, s, ink, { cap: 'helm', band: ink, spear: true, ...more }));
const hill = (p, x, y, s, ink = KA, more = {}) => { const a = at(x, y, s, more.sit ? 6.4 : 0); person(p, x, y, s, ink, { skin: INK.tan, hat: H, robe: true, ...more }); if (!more.back) bristle(p, x, y + (more.sit ? 6.4 : 0) * s, s, more.gray ? W : O, 1.6); p.paint(curve([a(-4.6, -21.4), a(-4.4, -26), a(0, -28), a(4.4, -26), a(4.6, -21.4), a(0, -23)]), H, { tone: 0.5, detail: (u, v) => (cloud(u, v, 2, 5) - 0.5) * 3 }); };
const syrian = (p, x, y, s, ink = Q, more = {}) => { const a = at(x, y, s, more.sit ? 6.4 : 0); man(p, x, y, s, ink, { skin: INK.tan, hair: B, beard: B, long: 1.6, band: R, ...more }); if (more.cone) p.paint(curve([a(-4.2, -21.8), a(-3, -26), a(0, -31), a(3, -26), a(4.2, -21.8), a(0, -23)]), G, { tone: 0.8 }); };

// ---- 물건과 건물

// 쐐기 글자와 가장자리의 손톱자국을 새긴 토판. nails는 초승달 개수, blank는 뒷면
function slab(p, x, y, w, h, { nails = 0, blank = false, crack = false, tone = 0.7 } = {}) {
  p.paint(shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { round: 0.4 }), P, { tone, detail: (u, v) => (!blank && v < y + h * 0.28 && mod(v - y, 2.4) < 1 && noise(Math.floor(u * 1.2), Math.floor((v - y) / 2.4), 5) > 0.36 ? -1.8 : (cloud(u, v, 5, 3) - 0.5) * 0.8) });
  const r = Math.max(1, w * 0.07);
  for (let k = 0; k < nails; k += 1) { const u = x - w * 0.3 + k * w * 0.2; p.paint(curve([[u - r, y + h * 0.42], [u - r * 0.6, y + h * 0.36], [u + r * 0.6, y + h * 0.36], [u + r, y + h * 0.42], [u, y + h * 0.385]]), L, { tone: -0.6, edge: false }); }
  if (crack) p.line(B, 0, x + w * 0.1, y - h * 0.5, x - w * 0.06, y - h * 0.1, 1).line(B, 0, x - w * 0.06, y - h * 0.1, x + w * 0.12, y + h * 0.2, 1).line(B, 0, x + w * 0.12, y + h * 0.2, x, y + h * 0.5, 1);
}
const hand = (p, x, y, s, side = 1, skin = INK.skin, cuff = T) => {
  p.paint(limb(x + 16 * s * side, y - 14 * s, 5 * s, x + 7 * s * side, y - 6 * s, 3.6 * s), cuff, { tone: 0.4 });
  p.paint(ellipse(x + 4 * s * side, y - 4 * s, 4.6 * s, 3.8 * s), skin, { tone: 0.5 }).paint(limb(x + 3 * s * side, y - 3 * s, 1.7 * s, x - 1 * s * side, y, 1.5 * s), skin, { tone: 0.8 }).paint(ellipse(x - 1.2 * s * side, y - 0.2 * s, 1 * s, 0.8 * s), INK.pale, { tone: 1.2 });
  for (const k of [0, 1, 2]) p.paint(limb(x + (3 + k * 2) * s * side, y - (7 - k) * s, 1.3 * s, x + (-1 + k * 2) * s * side, y - (7.6 - k) * s, 1.1 * s), skin, { tone: 0.4 });
};
const shelf = (p, x, y, w, rows, seed = 1, skip = null) => {
  p.paint(flat(x, y, w, rows * 13 + 2), L, { tone: -0.9 });
  for (let r = 0; r < rows; r += 1) { for (let k = 0; k * 7 + 5 < w; k += 1) if (`${r},${k}` !== skip) slab(p, x + 4.4 + k * 7, y + 8 + r * 13 - noise(k, r, seed), 5.4, 7 + noise(k, r, seed) * 3, { tone: noise(r, k, seed) * 0.8 }); p.paint(flat(x - 1, y + 13 + r * 13, w + 2, 2), L, { tone: 0.6 }); }
};
// 큰 돌을 짜 맞춘 하투사의 성벽. gate는 사자 문
const hattusa = (p, y, h, { tone = 0, from = -2, to = 98, towers = [], gate = null, burnt = false } = {}) => {
  const big = (u, v) => (mod(v - y, 7) < 0.8 || mod(u + Math.floor((v - y) / 7) * 5, 13) < 0.8 ? -1.3 : (cloud(u, v, 6, 4) - 0.5) * 1.4);
  const mudTop = burnt ? O : D;
  p.paint(flat(from, y - h * 0.5, to - from, h * 0.5), N, { tone, detail: big }).paint(flat(from, y - h, to - from, h * 0.5), mudTop, { tone: tone + 0.2, detail: (u, v) => (burnt ? (cloud(u, v, 5, 9) - 0.6) * 4 : mod(v, 4) < 0.7 ? -0.8 : 0) });
  if (!burnt) for (let u = from; u < to; u += 7) p.paint(shape([[u, y - h + 1], [u + 1, y - h - 3], [u + 4, y - h - 3], [u + 5, y - h + 1]], { round: 0.5 }), mudTop, { tone: tone + 0.5 });
  for (const u of towers) { const top = burnt ? h + noise(u, 1, 3) * 6 - 4 : h + 9; p.paint(flat(u - 8, y - top, 16, top), mudTop, { tone: tone + 0.4, detail: (a, v) => (burnt ? (cloud(a, v, 5, 9) - 0.6) * 4 : mod(v, 4) < 0.7 ? -0.8 : 0) }).paint(flat(u - 8, y - h * 0.5, 16, h * 0.5), N, { tone: tone + 0.3, detail: big }); if (!burnt) for (const d of [-8, -2, 4]) p.paint(flat(u + d, y - top - 3, 4, 4), mudTop, { tone: tone + 0.7 }); }
  if (gate !== null) { p.paint(curve([[gate - 9, y], [gate - 8, y - h * 0.6], [gate, y - h * 0.95], [gate + 8, y - h * 0.6], [gate + 9, y]]), N, { tone: tone + 0.8 }).paint(curve([[gate - 6, y], [gate - 5.4, y - h * 0.55], [gate, y - h * 0.8], [gate + 5.4, y - h * 0.55], [gate + 6, y]]), B, { tone: 0.4 }); for (const d of [-1, 1]) p.paint(ellipse(gate + d * 10, y - h * 0.34, 3.4, 4), N, { tone: tone + 1.1 }).dot(B, 0, gate + d * 10 - 1.4, y - h * 0.36, 1, 1).dot(B, 0, gate + d * 10 + 1, y - h * 0.36, 1, 1).line(B, 0, gate + d * 10 - 1, y - h * 0.24, gate + d * 10 + 1, y - h * 0.24, 1); }
};
const scroll = (p, x, y, s) => slab(p, x, y, 6 * s, 8 * s);
const goat = (p, x, y, s) => { p.paint(ellipse(x, y - 6 * s, 6 * s, 3.4 * s), W, { tone: 0.4 }).paint(ellipse(x + 7 * s, y - 10 * s, 2.6 * s, 2.2 * s), W, { tone: 0.6 }).paint(limb(x + 5 * s, y - 8 * s, 1.4 * s, x + 7 * s, y - 10 * s, 1.4 * s), W, { tone: 0.4 }).paint(curve([[x + 6 * s, y - 12 * s], [x + 3 * s, y - 16 * s], [x + 6 * s, y - 15 * s], [x + 7.6 * s, y - 12 * s]]), L, { tone: 0.8 }).dot(B, 0, x + 8 * s, y - 10.6 * s, 1, 1); for (const d of [-4, -2, 2, 4]) p.paint(limb(x + d * s, y - 4 * s, 0.7 * s, x + d * s, y, 0.6 * s), W, { tone: 0 }); };
const wheelR = (p, x, y, r, tone = 0.6) => { p.paint(ellipse(x, y, r, r), L, { tone }).paint(ellipse(x, y, r * 0.78, r * 0.78), D, { tone: -0.6 }); for (let k = 0; k < 3; k += 1) { const a = k * 1.047 + 0.3; p.paint(limb(x - Math.cos(a) * r * 0.8, y - Math.sin(a) * r * 0.8, r * 0.09, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.09), L, { tone: tone + 0.3 }); } p.paint(ellipse(x, y, r * 0.2, r * 0.2), G, { tone: 1 }); };
const farChariots = (p, xs, y, s, ink) => xs.forEach((x, i) => chariot(p, x, y + (i % 2) * 2, s, { coat: i % 2 ? O : L, body: ink, trim: ink, plume: ink, riders: (a) => { person(p, ...a(-9, -6), 0.9 * s, ink, { hat: B, skin: INK.tan }); } }));
const palace = (gx = 48) => { const p = room({ window: INK.dawn }); carpet(p, 74, 38, T, gx); return p; };
const bed = (p, x, y, w, cloth) => { p.paint(shape([[x - w / 2, y - 6], [x + w / 2, y - 8], [x + w / 2 + 3, y + 8], [x - w / 2 - 3, y + 10]], { round: 0.2 }), cloth, { tone: 0.4, detail: (u) => (mod(u, 7) < 1 ? -0.8 : 0.2) }); p.paint(flat(x - w / 2 - 3, y + 8, w + 6, 3), L, { tone: 0.6 }); for (const d of [-1, 1]) p.paint(flat(x + d * w / 2 - 1.5, y + 9, 3, 7), L, { tone: 0.2 }); };
const ash = (p, seed) => { for (let i = 0; i < 34; i += 1) p.dot(N, 3, Math.floor(noise(i, 1, seed) * 94), Math.floor(noise(i, 2, seed) * 60), 1, 1); };

export const SUPPILULIUMA = {
  // 불탄 하투사. 재 속에서 토판을 찾는 사람
  spAsh() {
    const p = gloom(); ridge(p, N, 40, 10, 5, -0.6); hattusa(p, 58, 24, { tone: -0.5, towers: [14, 70], burnt: true, gate: 42 }); field(p, 56, N, -0.6); smoke(p, 74, 36, 0.8); smoke(p, 22, 42, 0.6); ash(p, 4);
    for (const [x, y, t] of [[8, 72, 8], [88, 70, -10], [66, 66, 4]]) p.paint(limb(x, y, 1.6, x + t, y - 14, 1.2), B, { tone: 0.6 }); stones(p, 78, 84, 12, 6, 3);
    for (const [x, y] of [[30, 86], [50, 90], [42, 80]]) slab(p, x, y, 7, 5, { nails: 0 }); hapa(p, 34, 92, 1.5, { right: [6, -10] }); slab(p, 46, 74, 11, 8, { nails: 3 }); young(p, 68, 94, 1.65, { left: [-7, -14] });
    return p;
  },
  // 병상 머리맡, 젖은 토판에 손톱을 누른다
  spNail() {
    const p = room({ night: true, window: INK.night }); lamp(p, 14, 34); bed(p, 66, 50, 48, R); sleeper(p, 84, 40, 5.4, { hat: W, side: -1 }); young(p, 22, 74, 1.25, { right: [6, -13] });
    p.paint(flat(6, 74, 84, 22), L, { tone: 0.2, detail: (u, v) => (mod(v, 6) < 0.7 ? -0.8 : 0) }); slab(p, 42, 84, 40, 20, { nails: 1 }); hand(p, 38, 92, 1.5, 1);
    return p;
  },
  // 소 떼가 내려오는 골짜기를 풀숲에서 본다
  spCow() {
    const p = daylight(); snowPeaks(p, 34, 6); woods(p, [[8, 44, 1], [22, 42, 0.8], [88, 43, 1]]); field(p, 40, V, 0); river(p, 50, 8, 2);
    for (const [x, y, s, k] of [[30, 54, 0.55, L], [48, 52, 0.5, H], [64, 55, 0.6, O], [80, 52, 0.5, L]]) ox(p, x, y, s, k); hill(p, 40, 56, 0.6); hill(p, 73, 56, 0.55);
    young(p, 34, 94, 1.45, { right: [8, -16] }); himuili(p, 64, 95, 1.45, { left: [-5, -10] }); scribe(p, 88, 95, 1.3);
    for (let i = 0; i < 40; i += 1) { const x = i * 2.6 - 2, h = 7 + noise(i, 1, 6) * 11; p.paint(limb(x, 98, 0.8, x + (noise(i, 2, 6) - 0.5) * 6, 98 - h, 0.4), V, { tone: 0.3 + noise(i, 3, 6) }); }
    return p;
  },
  // 무기를 내려놓은 아홉 부족
  spNine() {
    const p = daylight(); sun(p, 82, 14, 6); ridge(p, V, 44, 12, 7, -0.2); woods(p, [[88, 46, 1]]); field(p, 44, V, 0.1); mudWall(p, 52, 12, { towers: [70], from: 58, to: 90 });
    for (const [i, x] of [6, 16, 26, 36, 46].entries()) hill(p, x, 58 + (i % 2) * 2, 0.8, [KA, L, KA, H, KA][i]); for (let k = 0; k < 9; k += 1) p.paint(limb(28 + k * 4, 80 + (k % 3) * 2, 0.8, 44 + k * 4, 72 + (k % 2) * 2, 0.8), L, { tone: 0.6 }).paint(ellipse(45 + k * 4, 71.6 + (k % 2) * 2, 1.6, 1.1), E, { tone: 1 });
    hill(p, 24, 94, 1.55, KA, { right: [7, -14], gray: true }); young(p, 72, 94, 1.6, { left: [-6, -15] }); herder(p, 90, 92, 1.3, { left: [-5, -14] }); return p;
  },
  // 병든 왕의 방. 누가 가겠느냐
  spSick() {
    const p = palace(); lamp(p, 80, 32); bed(p, 34, 54, 50, R); man(p, 26, 52, 1.35, C, { sit: true, hair: W, band: R, right: [8, -15] }); heir(p, 58, 70, 1.1, { pose: 'fold' });
    hapa(p, 12, 94, 1.4, { right: [6, -14] }); p.paint(curve([[18, 72], [27, 72], [25, 78], [20, 78]]), P, { tone: 0.8 }); young(p, 72, 95, 1.75, { left: [-8, -20], pose: 'hip' }); return p;
  },
  // 티완자나의 밤. 바퀴를 손보는 마부
  spCamp() {
    const p = starry(); ridge(p, N, 50, 12, 4, -0.8); field(p, 48, V, -1); tentsFar(p, [12, 32, 88], 58, 0.9, T); standing(p, 78, 74, 0.8, L); standing(p, 60, 70, 0.7, O);
    fire(p, 46, 88, 0.8); wheelR(p, 20, 84, 11); groom(p, 32, 94, 1.4, { left: [-6, -9] }); young(p, 66, 94, 1.5, { left: [-5, -13] }); himuili(p, 88, 95, 1.35); return p;
  },
  // 충성을 맹세하는 날
  spOath() {
    const p = palace(); lamp(p, 14, 32); lamp(p, 82, 32); seat(p, 48, 60, 1.3); heir(p, 48, 54, 1.4, { sit: true, right: [6, -13] }); for (const [x, k] of [[14, A], [28, V], [70, IS], [84, G]]) man(p, x, 68, 1, k);
    p.paint(flat(34, 76, 34, 4), L, { tone: 0.8 }).paint(flat(38, 80, 3, 14), L, { tone: 0.2 }).paint(flat(61, 80, 3, 14), L, { tone: 0.2 }); slab(p, 52, 70, 18, 13, { nails: 2 }); young(p, 26, 95, 1.7, { right: [8, -15] }); himuili(p, 84, 96, 1.45, { pose: 'fold' }); return p;
  },
  // 맨 안쪽 선반에 돌려놓은 토판
  spBroken() {
    const p = room({ night: true, window: INK.night }); shelf(p, 44, 12, 48, 4, 3, '2,3'); slab(p, 69.4, 45, 7, 9, { blank: true, tone: 1.2 }); lamp(p, 36, 24);
    scribe(p, 78, 94, 1.5, { left: [-6, -21] }); young(p, 26, 95, 1.8, { back: true }); himuili(p, 6, 88, 1.2); return p;
  },
  // 돌아온 패장과 짧은 편지
  spLetter() {
    const p = palace(); shelf(p, 6, 14, 30, 2, 5); seat(p, 66, 74, 1.6); king(p, 66, 68, 1.6, { sit: true, left: [-8, -14], hair: K }); himuili(p, 22, 94, 1.6, { right: [5, -10] }); p.paint(limb(17, 72, 1.1, 27, 76, 1.1), W, { tone: 0.8 }); 
    scribe(p, 88, 94, 1.35); slab(p, 46, 86, 12, 7); loaf(p, 38, 92, 0.9); return p;
  },
  // 하야사로 시집가는 누이의 수레
  spSister() {
    const p = daylight(); snowPeaks(p, 38, 9); field(p, 42, V, 0.1); hattusa(p, 54, 16, { from: -2, to: 34, towers: [10], tone: 0.1, gate: 26 }); for (const x of [74, 86]) hill(p, x, 58, 0.75, HA);
    cart(p, 62, 80, 1); ox(p, 86, 80, 0.8, H); chest(p, 60, 72, 16, 8, R); veiled(p, 40, 94, 1.6, R, T, { reach: null }); young(p, 18, 95, 1.6, { right: [6, -14] }); scribe(p, 66, 96, 1.25, { left: [-5, -15] }); return p;
  },
  // 와슈칸니의 왕궁. 이집트로 보낼 전차 자랑
  spMitanni() {
    const p = room({ window: INK.dawn, ink: M }); carpet(p, 72, 40, M); seat(p, 26, 72, 1.5); syrian(p, 26, 66, 1.6, M, { sit: true, cone: true, right: [8, -16] }); lamp(p, 50, 30);
    chariot(p, 70, 66, 0.7, { coat: L, body: T, trim: R, plume: T, run: false }); syrian(p, 52, 94, 1.3, INK.crown); scroll(p, 60, 80, 1.2); syrian(p, 84, 95, 1.4, D, { left: [-6, -14] }); return p;
  },
  // 유프라테스를 건너며 뜯은 전차
  spEuphrates() {
    const p = dusk(); sun(p, 70, 22, 7); ridge(p, D, 38, 8, 5, 0.2); river(p, 38, 28, 3); glitter(p, 70, 40); for (const x of [16, 40, 62]) { p.paint(curve([[x - 10, 52], [x + 10, 52], [x + 7, 57], [x - 7, 57]]), L, { tone: 0.6 }); wheelR(p, x + 3, 47, 4); man(p, x - 5, 53, 0.6, T, { cap: 'helm', band: T }); }
    field(p, 66, D, 0.1); wheelR(p, 34, 84, 10); p.paint(shape([[44, 92], [46, 78], [62, 78], [64, 92]], { round: 0.3 }), R, { tone: 0.6 }).paint(limb(44, 80, 1, 64, 80, 1), G, { tone: 1 }); groom(p, 20, 95, 1.45, { right: [5, -20] }); p.paint(limb(18, 66, 0.5, 26, 66, 0.5), G, { tone: 1.4 }); king(p, 76, 95, 1.65, { hair: K, left: [-7, -17] }); return p;
  },
  // 지붕이 뚫린 쿠트마르를 선물로 준다
  spKutmar() {
    const p = room({ ink: D }); p.paint(curve([[52, -2], [82, -2], [86, 8], [76, 16], [66, 12], [56, 15], [50, 6]]), Z, { tone: 1.6 }); p.paint(shape([[56, 66], [82, 66], [96, 97], [52, 97]], { round: 0 }), D, { tone: 1.1, edge: false, detail: (u, v) => (cloud(u, v, 8, 3) - 0.5) * 0.8 });
    stones(p, 72, 90, 14, 7, 4, D); person(p, 34, 94, 1.55, IS, { skin: INK.tan, hat: IS, robe: true, right: [7, -21] }); bristle(p, 34, 94, 1.55, K, 0.8); p.paint(limb(50, 80, 1.4, 56, 74, 1.4), G, { tone: 1.2 }).paint(ellipse(48, 82, 2.6, 2.6), G, { tone: 1 });
    king(p, 64, 95, 1.7, { hair: K, left: [-7, -11] }); man(p, 12, 92, 1.3, G, { cap: 'helm', band: V }); return p;
  },
  // 마른 우물
  spWell() {
    const p = daylight(); sun(p, 20, 12, 8); ridge(p, D, 40, 5, 8, 0.4); mudWall(p, 48, 14, { towers: [66, 88], from: 58, tone: 0.2 }); field(p, 46, D, 0.4);
    for (let i = 0; i < 12; i += 1) { const x = noise(i, 1, 9) * 92, y = 60 + noise(i, 2, 9) * 34; p.line(L, 2, x, y, x + 5, y + 2, 0.6).line(L, 2, x + 5, y + 2, x + 8, y - 1, 0.6); } standing(p, 16, 72, 0.8, O);
    p.paint(ellipse(46, 84, 15, 7), N, { tone: 0.6 }).paint(ellipse(46, 81, 11, 4.4), B, { tone: 0.2 }); for (const d of [-13, 13]) p.paint(limb(46 + d, 84, 1.3, 46 + d, 54, 1.3), L, { tone: 0.6 }); p.paint(limb(32, 54, 1.5, 60, 54, 1.5), L, { tone: 0.8 }).line(D, 3, 46, 54, 46, 66, 1); p.paint(shape([[42, 66], [50, 66], [49, 74], [43, 74]], { round: 0.2 }), L, { tone: 0.8 });
    zita(p, 72, 94, 1.5, { left: [-7, -13] }); king(p, 88, 95, 1.55, { hair: K }); hapa(p, 14, 95, 1.3); return p;
  },
  // 빵을 들고 온 니야의 왕
  spAleppo() {
    const p = daylight(); ridge(p, D, 42, 8, 6, 0.2); p.paint(curve([[52, 46], [60, 32], [84, 32], [94, 46]]), D, { tone: 0.2 }); mudWall(p, 34, 10, { towers: [66, 80], from: 60, to: 86 }); field(p, 44, D, 0.2); tentsFar(p, [10, 26], 54, 0.9, T); farChariots(p, [74], 58, 0.4, Q);
    syrian(p, 58, 94, 1.65, D, { beard: E, hair: E, band: Q, left: [-7, -13], right: [-3, -13] }); p.paint(ellipse(48, 74, 9, 3), L, { tone: 0.5 }); for (const x of [43, 48, 53]) loaf(p, x, 72, 0.9); king(p, 22, 95, 1.7, { hair: K, right: [6, -13] }); man(p, 86, 94, 1.35, A, { cap: 'skull', hair: B }); return p;
  },
  // 길어진 짐수레와 상아 의자
  spQatna() {
    const p = dusk(); sun(p, 18, 20, 6); ridge(p, D, 42, 6, 3, 0); mudWall(p, 46, 14, { towers: [72, 90], from: 64 }); field(p, 44, D, -0.1);
    for (const [x, y, s] of [[18, 56, 0.45], [42, 58, 0.5], [68, 62, 0.6]]) { cart(p, x, y, s); chest(p, x, y - 4, 14 * s, 9 * s, [R, INK.crown, A][Math.round(x) % 3]); }
    cart(p, 30, 86, 1.05); jarR(p, 20, 78, 0.8, G); jarR(p, 28, 78, 0.9, INK.terracotta); p.paint(flat(37, 66, 9, 11), W, { tone: 0.6 }).paint(flat(36, 62, 2, 16), W, { tone: 0.9 }).paint(flat(37, 72, 10, 2), G, { tone: 1 });
    zita(p, 58, 94, 1.4, { left: [-7, -14] }); king(p, 80, 95, 1.6, { hair: K, left: [-4, -12] }); hapa(p, 8, 95, 1.3); return p;
  },
  // 긴 밧줄에 묶인 킨자의 왕자와 귀족들
  spPrince() {
    const p = daylight(); snowPeaks(p, 36, 5); field(p, 42, V, 0.1); river(p, 48, 6, 1); for (const [i, x] of [58, 70, 82, 94].entries()) syrian(p, x, 66 - i * 1, 0.85 - i * 0.05, [S, R, S, D][i]);
    p.line(C, 4, 44, 78, 56, 60, 1).line(C, 4, 56, 60, 94, 56, 1); syrian(p, 42, 94, 1.65, S, { beard: null, left: [-3, -11], right: [3, -11] }); p.paint(ellipse(42, 76, 4, 1.8), C, { tone: 0.8 }); hannutti(p, 14, 95, 1.55, { right: [6, -13] }); king(p, 76, 95, 1.65, { hair: K, left: [-8, -14] }); p.paint(curve([[56, 76], [66, 70], [68, 82], [58, 86]]), H, { tone: 0.6 }); return p;
  },
  // 삼나무 산에서 한 해를 적는다
  spCedar() {
    const p = daylight(); snowPeaks(p, 32, 8); field(p, 40, V, 0); for (const [x, y, s] of [[12, 60, 1.2], [84, 58, 1.1], [30, 50, 0.7], [62, 49, 0.7]]) { p.paint(limb(x, y, 1.8 * s, x, y - 34 * s, 1.2 * s), L, { tone: 0.4 }); for (const [dy, w] of [[-12, 14], [-20, 12], [-27, 9], [-33, 5]]) p.paint(ellipse(x, y + dy * s, w * s, 3 * s), V, { tone: -0.2 - dy * 0.02, detail: (u, v) => (cloud(u, v, 3, 5) - 0.5) * 3 }); }
    for (const y of [82, 87]) p.paint(limb(4, y, 2.4, 40, y - 3, 2.4), O, { tone: 0.6 }).paint(ellipse(41, y - 3, 1.8, 2.4), D, { tone: 0.8 }); scribe(p, 52, 94, 1.5, { right: [4, -13] }); king(p, 74, 95, 1.7, { hair: K, pose: 'hip' }); hapa(p, 20, 95, 1.35, { right: [6, -9] }); return p;
  },
  // 허리까지 쌓은 벽과 문
  spWall() {
    const p = gloom(); ridge(p, V, 40, 12, 4, -0.5); woods(p, [[8, 44, 1.1], [90, 45, 1.1]], -0.4); field(p, 42, V, -0.4); p.paint(flat(4, 56, 88, 12), N, { tone: 0.2, detail: (u, v) => (mod(v, 5) < 0.7 || mod(u + Math.floor(v / 5) * 4, 10) < 0.7 ? -1.2 : 0.1) });
    for (const x of [38, 58]) p.paint(flat(x - 2, 34, 4, 34), L, { tone: 0.6 }); p.paint(flat(36, 32, 24, 4), L, { tone: 0.9 }).paint(flat(40, 37, 16, 31), L, { tone: 0.1, detail: (u) => (mod(u, 4) < 0.7 ? -1 : 0.2) });
    man(p, 18, 72, 0.9, D, { sit: true }); stones(p, 26, 76, 6, 5, 2); man(p, 76, 72, 0.9, D, { sit: true }); fire(p, 28, 92, 0.6); jarR(p, 28, 84, 1.1, G); hapa(p, 14, 95, 1.35, { right: [6, -14] }); herder(p, 58, 94, 1.45, { left: [-6, -13] }); king(p, 80, 95, 1.6, { left: [-6, -16] }); return p;
  },
  // 사제 아들과 염소, 북쪽 막사
  spSix() {
    const p = daylight(); ridge(p, D, 40, 9, 3, 0.1); field(p, 42, D, 0.2); troop(p, [6, 16, 26, 72, 82, 92], 56, 0.7); farChariots(p, [48], 58, 0.42, T);
    goat(p, 40, 92, 1.15); goat(p, 62, 80, 0.8); man(p, 22, 95, 1.6, W, { cap: 'skull', hair: K, trim: W, right: [6, -11] }); king(p, 74, 95, 1.65, { left: [-5, -13] }); man(p, 92, 92, 1.3, G, { cap: 'helm', band: T, left: [-5, -16] }); return p;
  },
  // 이집트 왕비의 편지. 뒤에 포위한 도시가 보인다
  spWidow() {
    const p = gloom(); p.paint(curve([[44, 50], [54, 34], [88, 34], [98, 50]]), D, { tone: -0.2 }); mudWall(p, 36, 12, { towers: [58, 74, 90], from: 50, tone: -0.2 }); river(p, 46, 10, 1); field(p, 54, D, -0.3); p.paint(shape([[-2, -2], [44, -2], [30, 30], [20, 98], [-2, 98]], { round: 0 }), T, { tone: 0.1, detail: (u) => (mod(u, 9) < 1 ? -1 : 0.1) });
    for (const [x, y] of [[56, 60], [70, 62], [84, 60]]) { tentsFar(p, [x], y, 0.6, T); } king(p, 40, 95, 1.75, { right: [6, -18], left: [-3, -16] }); slab(p, 51, 62, 12, 15); zita(p, 68, 95, 1.4, { left: [-5, -15] }); man(p, 88, 94, 1.4, A, { cap: 'skull', hair: B, right: [4, -12] }); return p;
  },
  // 위쪽 신전에는 절을, 아래 도시에서는 짐을
  spTemple() {
    const p = dusk(); p.paint(flat(0, 40, SIZE, 14), N, { tone: 0, detail: (u, v) => (mod(v, 5) < 0.7 ? -1 : 0.1) }); p.paint(flat(26, 12, 46, 28), D, { tone: 0.4, detail: (u, v) => (mod(v, 4) < 0.6 ? -0.6 : 0) }).paint(flat(22, 9, 54, 4), D, { tone: 0.9 }); for (const x of [34, 64]) p.paint(flat(x - 2, 18, 4, 22), L, { tone: 0.6 }); p.paint(flat(42, 20, 14, 20), INK.dawn, { tone: 1.6 }); flame(p, 49, 38, 0.8); kneeler(p, 28, 52, 0.8, T, { hat: INK.kemet, side: 1 });
    field(p, 54, D, -0.2); for (const [x, k] of [[66, M], [77, D], [88, M]]) person(p, x, 68, 0.8, k, { skin: INK.tan, hat: B, robe: true }); chest(p, 18, 74, 16, 8, G); jarR(p, 34, 74, 0.9, G); veiled(p, 34, 95, 1.55, M, D, { reach: null }); man(p, 62, 95, 1.6, INK.crown, { cap: 'skull', hair: L, left: [-4, -11] }); king(p, 88, 95, 1.5); return p;
  },
  // 이집트 사신 하니 앞에서 옛 조약을 읽는다
  spHani() {
    const p = palace(); lamp(p, 16, 32); shelf(p, 30, 12, 34, 2, 7); seat(p, 74, 72, 1.6); king(p, 74, 66, 1.65, { sit: true, left: [-7, -16] }); person(p, 26, 94, 1.75, W, { skin: INK.tan, hat: INK.tan, robe: true, right: [6, -18], left: [-6, -18] }); for (const d of [-2, 0, 2]) p.paint(ellipse(26 + d * 1.75, 68.4 + (d ? 0 : 1), 1.4, 1.2), d ? INK.kemet : G, { tone: 1 });
    man(p, 6, 88, 1.2, A, { cap: 'skull', hair: B }); scribe(p, 52, 95, 1.35); slab(p, 60, 78, 13, 10, { nails: 1 }); return p;
  },
  // 떠나는 잔난자. 남쪽 길의 수레
  spSon() {
    const p = daylight(); sun(p, 76, 16, 6); ridge(p, V, 42, 8, 9, 0.2); field(p, 44, V, 0.2); p.paint(curve([[40, 98], [52, 70], [66, 56], [60, 46], [66, 46], [76, 58], [70, 72], [68, 98]]), D, { tone: 0.6 }); farChariots(p, [58], 66, 0.55, W);
    hattusa(p, 52, 20, { from: -2, to: 30, towers: [6], gate: 20 }); boy(p, 48, 95, 1.55, A, { left: [-7, -13] }); king(p, 24, 95, 1.75, { right: [6, -13] }); slab(p, 36, 74, 7, 6, { nails: 1 }); man(p, 74, 95, 1.5, G, { cap: 'helm', band: T, left: [-6, -15] }); p.paint(curve([[62, 60], [58, 70], [62, 82], [60, 70]]), L, { tone: 0.8 }); hapa(p, 92, 94, 1.25); return p;
  },
  // 금이 간 작은 토판과 고개 숙인 왕
  spNews() {
    const p = room({ night: true, window: INK.night }); lamp(p, 80, 30); carpet(p, 74, 38, T); man(p, 82, 84, 1.3, G, { cap: 'helm', band: T, pose: 'fold' }); cushion(p, 40, 84, 15, R); old(p, 40, 82, 1.9, { sit: true, hair: E, left: [-3, -8], right: [3, -8] }); slab(p, 40, 78, 9, 8, { nails: 1, crack: true });
    jarR(p, 64, 92, 1); p.paint(ellipse(56, 92, 6, 2.2), P, { tone: 0.6 }).paint(ellipse(56, 91.4, 4.4, 1.4), A, { tone: 1.2 }); return p;
  },
  // 전차 세 대와 옷 한 벌로 온 왕자
  spThree() {
    const p = dusk(); sun(p, 20, 22, 7); ridge(p, D, 42, 7, 7, 0); field(p, 44, D, 0); for (const [x, y, s] of [[70, 58, 0.5], [84, 66, 0.6], [62, 74, 0.72]]) chariot(p, x, y, s, { coat: x % 4 ? L : O, body: M, trim: D, plume: M, run: false });
    king(p, 26, 94, 1.75, { right: [7, -11] }); kneeler(p, 48, 94, 1.5, C, { side: -1, hat: B, skin: INK.tan }); groom(p, 80, 95, 1.35, { left: [-5, -9] }); hapa(p, 8, 95, 1.25); return p;
  },
  // 문이 열리고 꽃이 날린다. 하파는 던지지 않는다
  spCaptive() {
    const p = daylight(); hattusa(p, 62, 36, { towers: [16, 80], gate: 48, tone: 0.1 }); field(p, 60, D, 0.1); for (const [x, k] of [[36, INK.kemet], [46, W], [56, INK.kemet]]) person(p, x, 74, 0.85, W, { skin: INK.tan, hat: k === W ? B : k, robe: true }); troop(p, [22, 72], 76, 0.95);
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(noise(i, 1, 12) * 94, 14 + noise(i, 2, 12) * 66, 1.2, 1), [R, INK.yellow, W][i % 3], { tone: 1, edge: false }); for (const [x, k] of [[10, V], [88, A]]) person(p, x, 90, 1.1, k, { hat: L, skin: INK.skin, robe: true, right: [5, -26], left: [-5, -26] });
    hapa(p, 34, 96, 1.6); old(p, 66, 95, 1.65, { hair: E, left: [-5, -12] }); return p;
  },
  // 앓는 왕에게 토판 두 장을 가져온 막내
  spTablet() {
    const p = room({ night: true, window: INK.dawn }); lamp(p, 82, 30); bed(p, 34, 58, 54, R); old(p, 22, 54, 1.45, { sit: true, right: [7, -13] }); boy(p, 66, 92, 1.45, W, { left: [-7, -16], right: [6, -16] }); slab(p, 52, 66, 12, 14, { nails: 2 }); slab(p, 79, 68, 12, 14);
    hapa(p, 90, 95, 1.2); fire(p, 14, 94, 0.55); jarR(p, 14, 88, 0.9, G); return p;
  },
  // 두 편의 글을 나란히 놓고 손톱을 누른다
  spLast() {
    const p = room({ window: INK.dawn }); shelf(p, 6, 12, 40, 3, 9); shelf(p, 62, 12, 30, 2, 4); boy(p, 50, 74, 1.5, T, { cap: 'skull', right: [5, -10], left: [-5, -10] }); scribe(p, 84, 76, 1.15, { hair: E });
    p.paint(flat(4, 72, 88, 26), L, { tone: 0.3, detail: (u, v) => (mod(v, 6) < 0.7 ? -0.8 : 0) }); slab(p, 28, 84, 32, 19); slab(p, 68, 84, 32, 19, { nails: 1 }); hand(p, 60, 92, 1.1, 1); return p;
  },
};
