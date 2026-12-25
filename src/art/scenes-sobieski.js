import { standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, ridge, sky, starry } from './scene-parts.js';
import { field, paving, wall, woods } from './scenes-hellas.js';
import { chair, fog, lady, man, sheet, window0 } from './scenes-gustav.js';
import { candle, chapel, hall, keep, room, table, timber } from './scenes-jeanne.js';
import { snowField, winter } from './scenes-napoleon.js';
import { tents } from './scenes-saladin.js';
import { bristle, cannon, cushion, daylight, dusk, gloom, mud, tug, turban } from './scenes-suleiman.js';
import { rain } from './scenes-tang.js';
import { paper, smoke, stones } from './scenes-timur.js';

// 얀 소비에스키 편의 배경. 산 위의 성을 두드린 폭풍, 천장에 닿게 들어 올린 헤트만, 황소 머리 깃발, 비 오는 밤의 대포 받침, 단검 두 자루, 긴 망원경, 대재상의 천막에서 쓴 편지,
// 건초 더미 위의 왕, 무덤 언덕에 들고 간 책은 책에 적힌 대로이고 건물과 옷의 생김새는 모두 게임용 각색이다.

const { rzecz: Z, water: Q, yellow: Y, silver: V, snow: W, black: K, leather: L, rome: R, sand: D, leaf: A, bronze: B, stone: O, ginger: G, cream: C, hair: H, night: N, iron: I, steel: E, umber: U, pale: F, tan: T, krym: M, kozak: S, osman: X, hide: J, ferdinand: P } = INK;

// ---- 사람

// 두 갈래로 늘어진 콧수염
const whisker = (p, x, y, s, ink) => { for (const side of [-1, 1]) p.paint(curve([[x, y - 18.9 * s], [x + side * 1.8 * s, y - 18.9 * s], [x + side * 3 * s, y - 16.8 * s], [x + side * 2.4 * s, y - 16.6 * s], [x + side * 1.4 * s, y - 17.9 * s], [x, y - 18.1 * s]]), ink, { tone: 0.4, edge: false }); };
// 털을 두른 모자와 깃
const furhat = (p, x, y, s, cloth, trim, feather) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  if (feather) p.paint(curve([at(2.2, -26), at(1.6, -30), at(3.4, -33.4), at(5.6, -33), at(5, -29), at(3.6, -25.6)]), feather, { tone: 0.9 });
  p.paint(curve([at(-3.4, -24), at(-3, -27.6), at(-0.6, -29), at(2.2, -28.4), at(3.4, -24)]), cloth, { tone: 0.7 });
  p.paint(curve([at(-4.4, -22.4), at(-4.6, -25), at(0, -25.8), at(4.6, -25), at(4.4, -22.4), at(0, -23.4)]), trim, { tone: 0.6, detail: (px, py) => (Math.floor((px + py) / s * 1.6 + 60) % 3 === 0 ? -0.8 : 0.3) });
};
// 폴란드 귀족. 긴 겉옷과 앞자락, 띠, 노란 장화. fur 모자 털, cap 모자 천, feather 깃, beard 수염
function pole(p, x, y, s, ink, { cap = ink, trim = U, feather = null, beard = null, tash = H, under = Y, belt = B, lift = 0, hair = H, bald = false, ...more } = {}) {
  person(p, x, y, s, ink, { robe: true, boots: Y, hat: bald ? F : hair, skin: F, wear: more.back ? undefined : () => {
    const v = y + lift * s; const low = more.sit ? -8 : -1.6;
    p.paint(shape([[x - 1.5 * s, v - 15.4 * s], [x + 1.5 * s, v - 15.4 * s], [x + 2 * s, v + low * s], [x - 2 * s, v + low * s]], { round: 0.1 }), under, { tone: 0.5 });
    p.paint(limb(x - 3.6 * s, v - 9.8 * s, 0.9 * s, x + 3.6 * s, v - 9.8 * s, 0.9 * s), belt, { tone: 0.8 });
    for (const dy of [-14, -12.4]) p.paint(limb(x - 1.4 * s, v + dy * s, 0.28 * s, x + 1.4 * s, v + dy * s, 0.28 * s), B, { tone: 1.3, edge: false });
  }, ...more });
  const v = y + lift * s;
  if (beard && !more.back) bristle(p, x, v, s, beard, 1.2);
  if (tash && !more.back) whisker(p, x, v, s, tash);
  if (bald) {
    // 밀어 올린 옆머리와 정수리의 한 줌
    p.paint(curve([[x - 3.8 * s, v - 20.6 * s], [x - 4.1 * s, v - 22.8 * s], [x - 2.8 * s, v - 25.2 * s], [x, v - 26 * s], [x + 2.8 * s, v - 25.2 * s], [x + 4.1 * s, v - 22.8 * s], [x + 3.8 * s, v - 20.6 * s], [x + 3 * s, v - 22 * s], [x, v - 22.6 * s], [x - 3 * s, v - 22 * s]]), F, { tone: 0.6, edge: false });
    p.paint(ellipse(x, v - 26 * s, 1.9 * s, 1.4 * s), hair, { tone: 0.6 });
  }
  else if (cap) furhat(p, x, v, s, cap, trim, feather);
}
// 소비에스키. 하늘빛 겉옷에 깃 꽂은 붉은 모자
const jan = (p, x, y, s, { old = false, bare = false, ...more } = {}) => pole(p, x, y, s, Q, { cap: Z, trim: U, feather: W, under: W, tash: old ? V : H, hair: old ? V : H, bald: bare, ...more });
// 갑옷 입은 후사르
const winged = (p, x, y, s, side = 1) => { for (const d of [0, 1]) { const bx = x - side * (2.4 + d * 2.4) * s; p.paint(limb(bx, y - 10 * s, 0.6 * s, bx - side * 1.4 * s, y - 33 * s, 0.6 * s), L, { tone: 0.5 }); for (let i = 0; i < 9; i += 1) p.paint(ellipse(bx - side * (1.4 + i * 0.14) * s, y - (13 + i * 2.3) * s, 1.9 * s, 1 * s, side * 34), i % 2 ? W : C, { tone: 0.8 - d * 0.5 }); } };
const pike = (p, x, y, s, len = 26, ink = Z) => { p.paint(limb(x, y, 0.45 * s, x + len * 0.12 * s, y - len * s, 0.4 * s), L, { tone: 0.7 }); const [a, b] = [x + len * 0.12 * s, y - len * s]; p.paint(shape([[a, b + 1 * s], [a - 9 * s, b + 1.4 * s], [a - 6.4 * s, b + 3 * s], [a - 9 * s, b + 4.6 * s], [a - 0.4 * s, b + 4.4 * s]], { round: 0.1 }), ink, { tone: 0.6 }).paint(shape([[a, b + 0.6 * s], [a - 0.9 * s, b - 1.4 * s], [a + 0.2 * s, b - 4 * s], [a + 1 * s, b - 1.4 * s]], { round: 0.1 }), E, { tone: 1 }); };
// 말 탄 후사르
const lancer = (p, x, y, s, { coat = L, run = true, ink = Z } = {}) => { pike(p, x + 6 * s, y - 14 * s, s, 22, ink); winged(p, x - 0.6 * s, y, s); rider(p, x, y, s, E, coat, { hat: E, skin: F, run, saddle: D }); p.paint(limb(x + 0.8 * s, y - 21.6 * s, 0.4 * s, x + 3.2 * s, y - 21.6 * s, 0.4 * s), H, { tone: 0.6, edge: false }); };
// 왕이 말에 탄 모습
const mounted = (p, x, y, s, { run = false, hand = [6.4, -14.6], coat = L } = {}) => { rider(p, x, y, s, Q, coat, { hat: U, skin: F, run, saddle: Z, hand }); p.paint(curve([[x - 1.4 * s, y - 26 * s], [x - 0.6 * s, y - 29 * s], [x + 2.6 * s, y - 29 * s], [x + 3 * s, y - 26 * s]]), Z, { tone: 0.7 }).paint(curve([[x + 2 * s, y - 27 * s], [x + 1 * s, y - 32 * s], [x + 3.4 * s, y - 34 * s], [x + 3.4 * s, y - 28 * s]]), W, { tone: 0.9 }).paint(limb(x + 0.8 * s, y - 21.6 * s, 0.45 * s, x + 3.4 * s, y - 21.6 * s, 0.45 * s), H, { tone: 0.6, edge: false }); };
// 코사크. 털모자 옆으로 천 자루가 늘어진다
function cossack(p, x, y, s, ink, { bag = R, tash = H, wool = K, ...more } = {}) {
  person(p, x, y, s, ink, { robe: false, legs: S, boots: R, hat: H, skin: T, wear: more.back ? undefined : () => p.paint(limb(x - 3.6 * s, y - 10 * s, 0.9 * s, x + 3.6 * s, y - 10 * s, 0.9 * s), R, { tone: 0.8 }), ...more });
  const v = y + (more.sit ? 6.4 * s : 0);
  if (tash && !more.back) whisker(p, x, v, s, tash);
  p.paint(curve([[x + 2 * s, v - 28 * s], [x + 5.4 * s, v - 27 * s], [x + 6.2 * s, v - 22 * s], [x + 4.4 * s, v - 23 * s], [x + 3.4 * s, v - 25.6 * s]]), bag, { tone: 0.8 });
  p.paint(curve([[x - 4.2 * s, v - 22.6 * s], [x - 4 * s, v - 27 * s], [x, v - 28.8 * s], [x + 4 * s, v - 27 * s], [x + 4.2 * s, v - 22.6 * s], [x, v - 23.6 * s]]), wool, { tone: wool === K ? 1 : 0.5, detail: (px, py) => (Math.floor((px * 1.4 + py) / s * 1.4 + 60) % 3 === 0 ? -0.8 : 0.3) });
}
// 타타르
function tatar(p, x, y, s, ink = M, more = {}) {
  person(p, x, y, s, ink, { robe: false, legs: L, boots: L, hat: K, skin: T, ...more });
  if (!more.back) whisker(p, x, y, s, K);
  p.paint(curve([[x - 3 * s, y - 24 * s], [x - 2 * s, y - 28 * s], [x, y - 29.4 * s], [x + 2 * s, y - 28 * s], [x + 3 * s, y - 24 * s]]), ink, { tone: 0.6 }).paint(limb(x - 4 * s, y - 23.6 * s, 1.5 * s, x + 4 * s, y - 23.6 * s, 1.5 * s), J, { tone: 0.6 });
}
// 긴 가발을 쓴 서유럽의 장군. 모자가 있으면 챙 넓은 모자
function wigged(p, x, y, s, ink, { wig = L, cap = null, feather = W, ...more } = {}) {
  man(p, x, y, s, ink, { cap: null, hair: wig, beard: null, ...more });
  const v = y + (more.sit ? 6.4 * s : 0);
  for (const side of [-1, 1]) p.paint(curve([[x + side * 2.6 * s, v - 24.6 * s], [x + side * 4.6 * s, v - 22 * s], [x + side * 5.4 * s, v - 17 * s], [x + side * 4.6 * s, v - 13.6 * s], [x + side * 2.8 * s, v - 14.4 * s], [x + side * 3.4 * s, v - 18 * s]]), wig, { tone: 0.4, detail: (px, py) => (Math.floor(py / s * 0.8 + 60) % 2 ? -0.6 : 0.4) });
  if (!more.back) whisker(p, x, v + 0.3 * s, s * 0.9, wig);
  if (cap) { p.paint(curve([[x - 3 * s, v - 24.6 * s], [x - 2.6 * s, v - 28.4 * s], [x + 2.6 * s, v - 28.4 * s], [x + 3 * s, v - 24.6 * s]]), cap, { tone: 0.3 }).paint(ellipse(x, v - 24.4 * s, 6.6 * s, 1.5 * s, -4), cap, { tone: 0.8 }); if (feather) p.paint(curve([[x + 1.6 * s, v - 25 * s], [x - 1 * s, v - 28 * s], [x - 6 * s, v - 28 * s], [x - 8 * s, v - 24 * s], [x - 4 * s, v - 26 * s]]), feather, { tone: 0.9 }); }
}
// 넝마를 입은 사람들과 포로
const ragged = (p, x, y, s, ink, more = {}) => { person(p, x, y, s, ink, { robe: false, legs: O, boots: F, hat: L, skin: F, ...more }); p.paint(shape([[x - 2.6 * s, y - 11 * s], [x + 0.4 * s, y - 11.4 * s], [x + 0.2 * s, y - 8.4 * s], [x - 2.4 * s, y - 8 * s]], { round: 0.1 }), D, { tone: 0.8 }); };
const monk = (p, x, y, s, ink, more = {}) => person(p, x, y, s, ink, { robe: true, hat: V, skin: F, wear: more.back ? undefined : () => p.paint(limb(x - 3.4 * s, y - 9.8 * s, 0.6 * s, x + 3.4 * s, y - 9.8 * s, 0.6 * s), C, { tone: 0.8 }).paint(limb(x, y - 14 * s, 0.4 * s, x, y - 11 * s, 0.4 * s), Y, { tone: 1.2 }).paint(limb(x - 1 * s, y - 13 * s, 0.4 * s, x + 1 * s, y - 13 * s, 0.4 * s), Y, { tone: 1.2 }), ...more });
const child = (p, x, y, s, ink, more = {}) => person(p, x, y, s, ink, { robe: false, legs: O, boots: L, hat: L, skin: F, ...more });
const throng = (p, y, s, seed = 0) => { for (let x = 4, i = seed; x < SIZE + 4; x += 9.4 * s, i += 1) pole(p, x, y + (i % 2) * 2, s, [A, Z, N, R, Y, INK.pompey][i % 6], { feather: i % 3 ? null : W, back: true }); };

// ---- 물건

const crown = (p, x, y, s = 1) => p.paint(shape([[x - 5 * s, y], [x - 6 * s, y - 7 * s], [x - 2.8 * s, y - 4 * s], [x, y - 8.4 * s], [x + 2.8 * s, y - 4 * s], [x + 6 * s, y - 7 * s], [x + 5 * s, y]], { round: 0.1 }), B, { tone: 1.2 }).paint(ellipse(x, y - 2 * s, 1 * s, 1 * s), R, { tone: 1.2 });
// 둥근 방패 야니나
const janina = (p, x, y, r) => p.paint(ellipse(x, y, r, r * 1.16), Z, { tone: 0.5 }).paint(ellipse(x, y, r * 0.8, r * 0.94), Y, { tone: 0.8 }).paint(ellipse(x, y, r * 0.62, r * 0.74), Z, { tone: 0.8 }).paint(ellipse(x, y, r * 0.24, r * 0.28), B, { tone: 1.2 });
const standard = (p, x, y, h, ink, draw, side = 1) => { p.paint(limb(x, y, 0.8, x, y - h, 0.7), L, { tone: 0.6 }).paint(ellipse(x, y - h - 1, 1.2, 1.6), B, { tone: 1.2 }); p.paint(curve([[x, y - h + 1], [x + side * 10, y - h - 0.6], [x + side * 20, y - h + 1.6], [x + side * 18, y - h + 8], [x + side * 20, y - h + 14], [x + side * 10, y - h + 12], [x, y - h + 14]], { round: 0.4 }), ink, { tone: 0.4 }); if (draw) draw(x + side * 9.4, y - h + 6.6); };
// 흰 독수리
const eagle = (p) => (x, y) => { for (const side of [-1, 1]) p.paint(curve([[x, y - 1], [x + side * 3, y - 4], [x + side * 5.4, y - 4], [x + side * 5, y + 1], [x + side * 2.6, y + 3], [x, y + 2]]), W, { tone: 0.9, edge: false }); p.paint(ellipse(x, y, 1.5, 3.4), W, { tone: 1.2, edge: false }).paint(ellipse(x + 0.6, y - 4, 1.2, 1.2), W, { tone: 1.2, edge: false }).paint(ellipse(x, y + 4, 2, 1.2), W, { tone: 0.8, edge: false }); };
const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), C, { tone: 2 });
const storm = () => sky(INK.roof, (y) => 0.2 + y / 50);
const bolt = (p, x, y) => p.paint(shape([[x, y], [x + 3, y], [x, y + 9], [x + 4, y + 9], [x - 4, y + 24], [x - 1, y + 13], [x - 4, y + 13]], { round: 0 }), Y, { tone: 2.6, edge: false });
const clouds = (p, list, tone = -0.8) => { for (const [x, y, w, h] of list) p.paint(curve([[x - w, y], [x - w * 0.7, y - h], [x - w * 0.2, y - h * 0.8], [x + w * 0.2, y - h * 1.3], [x + w * 0.7, y - h * 0.7], [x + w, y]]), INK.roof, { tone, detail: (px, py) => (cloud(px, py, 8, 4) - 0.5) * 1.4 }); };
const bed = (p, x, y, w, ink) => { p.paint(flat(x - 2, y - 14, 3, 22), L, { tone: 0.4 }).paint(flat(x + w - 1, y - 6, 3, 14), L, { tone: 0.2 }).paint(flat(x, y + 2, w, 4), L, { tone: 0.6 }); p.paint(curve([[x + 1, y + 2], [x + 1, y - 6], [x + 14, y - 7], [x + 15, y + 2]]), W, { tone: 0.8 }).paint(curve([[x + 12, y + 3], [x + 12, y - 5], [x + 24, y - 9], [x + w - 8, y - 8], [x + w, y - 3], [x + w, y + 3]]), ink, { tone: 0.4, detail: (px) => (Math.floor(px) % 7 === 0 ? -0.9 : 0.2) }); };
// 천막 안
const inside = (cloth, floor = D) => { const p = new Pixels().paint(FULL, cloth, { tone: -0.5, detail: (x, y) => 0.7 - Math.hypot(x - 48, y - 34) / 44 + (Math.floor(x + (x - 48) * y * 0.004) % 12 < 1 ? -1 : 0) }); p.paint(flat(0, 60, SIZE, 36), floor, { tone: -0.2, detail: (x, y) => (Math.abs((x % 16) - 8) + Math.abs((y % 12) - 6) < 3 ? 1.2 : Math.abs((x % 16) - 8) + Math.abs((y % 12) - 6) < 5 ? -0.8 : 0) }); return p; };
const army = (p, y, n, s, ink, [from, to] = [2, 96]) => { for (let i = 0; i < n; i += 1) { const x = from + (i * (to - from)) / n; p.paint(limb(x, y, 0.3 * s, x + 0.8 * s, y - 10 * s, 0.3 * s), L, { tone: 0.6, edge: false }).paint(ellipse(x, y - 1.6 * s, 1.5 * s, 2.4 * s), ink, { tone: 0.2 + (i % 3) * 0.2 }).paint(ellipse(x, y - 4.8 * s, 1.1 * s, 1.1 * s), F, { tone: 0.4 }).paint(ellipse(x, y - 5.8 * s, 1.3 * s, 0.7 * s), i % 4 ? E : R, { tone: 0.6 }); } };
const gabion = (p, x, y, s) => p.paint(curve([[x - 5 * s, y], [x - 4.6 * s, y - 12 * s], [x + 4.6 * s, y - 12 * s], [x + 5 * s, y]]), D, { tone: 0.1, detail: (px, py) => ((Math.floor(px / 1.6) + Math.floor(py / 1.6)) % 2 ? -0.8 : 0.4) }).paint(ellipse(x, y - 12 * s, 4.6 * s, 1.6 * s), L, { tone: 0.2 });
const dome = (p, x, y, s) => { p.paint(flat(x - 5 * s, y - 24 * s, 10 * s, 24 * s), C, { tone: 0.2 }).paint(curve([[x - 6 * s, y - 24 * s], [x - 5 * s, y - 30 * s], [x, y - 34 * s], [x + 5 * s, y - 30 * s], [x + 6 * s, y - 24 * s]]), INK.leaf, { tone: 0.8 }).paint(limb(x, y - 34 * s, 0.5 * s, x, y - 39 * s, 0.4 * s), B, { tone: 1.2 }); p.paint(flat(x - 1.4 * s, y - 18 * s, 2.8 * s, 6 * s), K, { tone: 0.4 }); };
const palaceRoom = (ink, drape) => { const p = new Pixels().paint(FULL, ink, { tone: -0.2, detail: (x, y) => (Math.floor(x) % 16 < 1 || Math.abs(y - 48) < 1 ? 0.9 : 0) }); for (const x of [18, 78]) { window0(p, x - 8, 8, 16, 34, INK.far, 2); for (const side of [-1, 1]) p.paint(curve([[x + side * 8, 5], [x + side * 13, 5], [x + side * 13, 46], [x + side * 9, 44], [x + side * 10, 26]]), drape, { tone: 0.4, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.2) }); } p.paint(flat(0, 54, SIZE, 42), L, { tone: 0.2, detail: (x, y) => ((Math.floor((x + y) / 9) + Math.floor((x - y + 200) / 9)) % 2 ? -0.7 : 0.4) }); return p; };

export const SOBIESKI = {
  // 폭풍이 두드리는 산 위의 성. 창가에서 아기를 안은 어머니와 아버지
  soOlesko() {
    const p = storm(); clouds(p, [[14, 16, 24, 10], [54, 11, 28, 10], [88, 18, 22, 11]]);
    bolt(p, 20, 14); bolt(p, 84, 16);
    p.paint(curve([[14, 60], [24, 44], [36, 36], [60, 36], [74, 44], [86, 60]]), INK.leaf, { tone: -1, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 });
    keep(p, 48, 40, 0.5, -0.5, O); field(p, 56, INK.grass, -0.9); rain(p, 7);
    // 성벽 위 처마 밑의 가족
    p.paint(flat(0, 64, SIZE, 32), O, { tone: -0.4, detail: (x, y) => ((x + Math.floor(y / 7) * 5) % 14 < 1 || y % 7 < 1 ? -0.9 : 0) });
    lady(p, 38, 72, 1.5, INK.pompey, L, { look: 0.8 });
    p.paint(curve([[33, 59], [36, 54], [44, 53], [48, 56], [46, 60], [38, 62]]), W, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.7 : 0.2) }).paint(ellipse(45, 55.6, 2.9, 2.8), F, { tone: 0.7 }).paint(ellipse(45.6, 57, 0.8, 0.8), R, { tone: -0.6, edge: false }); p.line(H, 0, 43.6, 55, 44.6, 55, 0.5).line(H, 0, 46, 55, 47, 55, 0.5);
    pole(p, 62, 72, 1.5, Z, { bald: true, hair: V, tash: V, beard: V, look: -0.8, left: [-6.4, -12] }); person(p, 84, 72, 1.2, O, { robe: true, hat: W, skin: F, look: -0.8 });
    return p;
  },
  // 증조부의 무덤 앞. 방패를 든 어머니와 두 아이
  soTomb() {
    const p = hall({ ink: O, tone: -0.9, glass: true, floor: O });
    p.paint(flat(4, 38, 34, 24, -0.1), INK.ashlar, { tone: 0.5 }).paint(flat(2, 35, 38, 4, -0.2), INK.ashlar, { tone: 1 });
    for (let i = 0; i < 4; i += 1) p.paint(limb(9, 45 + i * 4, 0.5, 33 - (i % 2) * 5, 45 + i * 4, 0.5), I, { tone: -0.6 });
    p.paint(limb(7, 33.4, 2.2, 30, 32, 2.8), E, { tone: 0.5 }).paint(ellipse(33, 31, 3.2, 2.8), E, { tone: 0.9 }); candle(p, 4, 36); candle(p, 38, 36);
    child(p, 48, 66, 0.98, R, { look: -0.8, left: [-7, -14], hat: G }); child(p, 60, 68, 0.86, Q, { look: 0.8, right: [6, -12] });
    lady(p, 80, 68, 1.5, K, L, { look: -0.8, reach: [-6.6, -10] }); p.paint(curve([[74, 46], [74, 31], [80, 27], [86, 31], [86, 46], [84, 36], [76, 36]]), W, { tone: 0.8 }); janina(p, 71, 57, 7.4);
    return p;
  },
  // 파리. 총사대의 푸른 옷과 콩데
  soParis() {
    const p = daylight();
    for (const [x, h] of [[8, 34], [24, 30], [72, 31], [90, 36]]) { p.paint(flat(x - 9, 48 - h, 18, h), C, { tone: 0.1 }).paint(shape([[x - 10, 49 - h], [x - 7, 38 - h], [x + 7, 38 - h], [x + 10, 49 - h]], { round: 0.1 }), INK.roof, { tone: 0.3 }); for (const dx of [-4.6, 3]) for (const dy of [7, 17]) p.paint(flat(x + dx - 1.4, 48 - h + dy, 3.6, 6), N, { tone: 0.8 }); }
    dome(p, 48, 48, 0.9); paving(p, 48, O, 0);
    const mark = (x, y, s) => p.paint(limb(x, y - 15 * s, 0.7 * s, x, y - 8 * s, 0.7 * s), W, { tone: 1, edge: false }).paint(limb(x - 2.4 * s, y - 12.4 * s, 0.7 * s, x + 2.4 * s, y - 12.4 * s, 0.7 * s), W, { tone: 1, edge: false });
    for (const x of [10, 86]) { p.paint(limb(x + 6, 60, 0.6, x + 7, 28, 0.5), I, { tone: 0.6 }); man(p, x, 60, 1.05, INK.france, { cap: K, feather: W, lace: false, beard: null }); mark(x, 60, 1.05); }
    man(p, 32, 69, 1.5, INK.france, { cap: K, feather: Z, lace: false, look: 0.8, pose: 'hip', hair: H }); mark(32, 69, 1.5); whisker(p, 32, 69, 1.5, H);
    wigged(p, 60, 69, 1.5, R, { wig: H, look: -0.8, left: [-6.4, -18] }); pole(p, 80, 71, 1.2, Z, { bald: true, look: -0.8, pose: 'fold' });
    return p;
  },
  // 불만에 찬 병사들 사이로 들어간 스무 살의 얀
  soCamp() {
    const p = dusk(); ridge(p, INK.rock, 44, 10, 5, -0.6); mud(p, 44, -0.2);
    tents(p, [[12, 48, 0.8], [36, 46, 0.6], [84, 48, 0.8]], C); fire(p, 68, 62, 0.8);
    for (const [x, y, s, ink, more] of [[14, 60, 1.1, A, { pose: 'raise' }], [30, 58, 1, D, { look: 0.8 }], [80, 60, 1.1, R, { look: -0.8, pose: 'raise' }], [92, 64, 1.1, O, { look: -0.8 }]]) pole(p, x, y, s, ink, { cap: K, ...more });
    jan(p, 48, 66, 1.4, { bare: true, pose: 'open', look: -0.6 });
    pole(p, 26, 71, 1.15, O, { back: true, cap: L }); pole(p, 72, 71, 1.15, L, { back: true, cap: K });
    p.paint(limb(57, 69, 1.2, 62, 70, 1.4), L, { tone: 0.6 }).paint(limb(57, 69, 1.2, 57, 65, 1.3), L, { tone: 0.8 }); // 던진 신발
    return p;
  },
  // 형의 소식을 들은 밤, 다쳐 누운 얀
  soBatoh() {
    const p = room({ night: true }); moon(p, 44, 20, 3.6); janina(p, 19, 14, 6); janina(p, 19, 29, 6);
    bed(p, 16, 60, 58, Z); sleeper(p, 25, 53, 5.2, { skin: F, hat: H, side: 1 }); p.paint(limb(20.6, 50, 1.4, 28.6, 48.6, 1.4), W, { tone: 1 }); p.paint(limb(37, 57, 1.8, 50, 58, 1.4), F, { tone: 0.6 }).paint(limb(41, 57.4, 2.2, 45, 57.8, 2.2), W, { tone: 1 });
    monk(p, 82, 70, 1.4, K, { look: -0.8, left: [-6.4, -11], right: [1, -11] }); person(p, 60, 68, 1.2, N, { robe: true, hat: V, look: -0.8, left: [-6.6, -9] }); bristle(p, 60, 68, 1.2, V, 1.6);
    table(p, 9, 56, 6); candle(p, 9, 56);
    return p;
  },
  // 스웨덴 왕 앞에서 서명하는 폴란드 귀족들
  soOath() {
    const p = hall({ ink: O, tone: -0.8, floor: L, rug: INK.vasa });
    p.paint(flat(62, 48, 34, 6, -0.2), O, { tone: 0.6 }); chair(p, 80, 50, 1.25, INK.vasa);
    man(p, 80, 53, 1.5, INK.vasa, { cap: null, hair: K, feather: null, band: Y, look: -0.8, sit: true, lift: 6.4, left: [-7, -14] }); whisker(p, 80, 62.6, 1.5, K);
    p.paint(flat(63, 52, 34, 19), INK.vasa, { tone: 0.1, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) }).paint(flat(61, 49.6, 38, 3, -0.2), L, { tone: 0.8 });
    table(p, 50, 55, 13); sheet(p, 42, 52, 13, 4); p.paint(ellipse(60, 53, 2, 1.6), K, { tone: 0.6 });
    pole(p, 32, 69, 1.4, R, { bald: true, look: 0.8, right: [7, -12] }); p.paint(curve([[41, 53], [42, 46], [46, 41], [45, 48]]), W, { tone: 1 });
    jan(p, 14, 70, 1.35, { bare: true, look: 0.8, pose: 'fold' }); pole(p, 4, 62, 1.1, A, { bald: true, look: 0.8 });
    man(p, 62, 74, 1.15, INK.vasa, { cap: K, feather: Y, back: true });
    return p;
  },
  // 촛불 아래서 암호 이름을 적는 편지
  soLetters() {
    const p = palaceRoom(INK.pompey, Y); p.paint(flat(38, 10, 20, 24), B, { tone: 0.7 }).paint(flat(40, 12, 16, 20), N, { tone: 0.4 });
    for (const [x, y] of [[45, 17], [51, 21], [46, 27]]) p.paint(ellipse(x, y, 1, 1), W, { tone: 2 });
    table(p, 56, 54, 17); sheet(p, 46, 50.6, 11, 4); candle(p, 70, 54); p.paint(ellipse(62, 52, 1.8, 1.8), K, { tone: 0.6 });
    lady(p, 32, 68, 1.55, Q, K, { look: 0.8, reach: [9.4, -11.6] }); for (let i = -3; i <= 3; i += 1) p.paint(ellipse(32 + i * 1.6, 28.4 + i * i * 0.18, 0.8, 0.8), W, { tone: 1.4 });
    p.paint(curve([[46.6, 50], [48, 42], [53, 36], [52, 44]]), W, { tone: 1 });
    gown(p, 84, 66, 1.15, O, L, { look: -0.8 }); for (const [x, y] of [[12, 66], [17, 69], [8, 70]]) sheet(p, x, y, 6, 4);
    return p;
  },
  // 몬트비의 늪. 건너려는 왕과 말리는 소비에스키
  soMontwy() {
    const p = gloom(); ridge(p, INK.leaf, 38, 8, 6, -0.9); field(p, 38, INK.grass, -0.6);
    p.paint(flat(0, 42, SIZE, 16), INK.water, { tone: -0.9, detail: (x, y) => (cloud(x * 0.6, y * 2.4, 9, 6) - 0.5) * 2.4 });
    for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, 9) * 96, y = 44 + noise(i, 2, 9) * 13; p.paint(limb(x, y, 0.5, x + 1, y - 7, 0.4), INK.leaf, { tone: 0.3 }).paint(limb(x + 1, y - 7, 0.9, x + 1.1, y - 9, 0.9), L, { tone: 0.4 }); }
    army(p, 40, 22, 0.8, R); fog(p, [[24, 41, 28, 3], [78, 43, 24, 3]]);
    mud(p, 58, -0.2); rider(p, 24, 68, 1.4, K, W, { hat: K, skin: F, run: false, saddle: Z, hand: [8, -17] }); crown(p, 25.8, 31, 0.6);
    jan(p, 62, 70, 1.45, { look: -0.8, left: [-7.4, -14], right: [6.4, -18] }); pole(p, 84, 68, 1.2, A, { look: -0.8, feather: W, pose: 'fold' });
    return p;
  },
  // 말에서 내려 사과하는 도로셴코와 도리깨 든 농부
  soTruce() {
    const p = daylight(); ridge(p, INK.leaf, 40, 8, 5, -0.4); field(p, 42, INK.grass, 0); tents(p, [[86, 48, 0.8]], Z); standard(p, 72, 52, 34, Z, eagle(p));
    standing(p, 14, 60, 1.05, K, { saddle: S, mane: K }); cossack(p, 34, 70, 1.45, S, { bag: S, wool: U, look: 0.8, right: [1, -11.4], left: [-6, -8] });
    jan(p, 58, 70, 1.5, { look: -0.8, left: [-7, -13] });
    p.paint(limb(89, 70, 0.9, 87, 36, 0.8), L, { tone: 0.8 }).paint(limb(87, 36, 0.5, 92, 39, 0.5), I, { tone: 0.6 }).paint(limb(92, 39, 1.3, 93.4, 50, 1.4), L, { tone: 0.4 }); ragged(p, 80, 70, 1.3, C, { look: -0.8, hat: D, right: [6, -13] });
    return p;
  },
  // 왕관을 내려놓는 왕
  soAbdicate() {
    const p = hall({ ink: O, tone: -0.8, glass: true, floor: L, rug: Z }); p.paint(flat(28, 50, 40, 7, -0.2), O, { tone: 0.6 }); chair(p, 34, 52, 1.35, Z); standard(p, 90, 56, 44, Z, eagle(p), -1);
    table(p, 62, 50, 9); cushion(p, 62, 50, 7, R); crown(p, 62, 44, 1);
    wigged(p, 46, 63, 1.5, K, { wig: K, look: 0.8, right: [6, -13], band: Q }); jan(p, 82, 69, 1.4, { bare: true, look: -0.8, pose: 'fold' });
    monk(p, 16, 59, 1.05, INK.pompey, { look: 0.8 }); for (const [x, ink] of [[6, A], [27, R]]) pole(p, x, 73, 1.2, ink, { back: true, bald: true });
    return p;
  },
  // 천장에 닿도록 들어 올린 새 헤트만
  soCossacks() {
    const p = new Pixels().paint(FULL, L, { tone: -0.9, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 40) / 44 + (Math.floor(y) % 9 === 0 ? -1 : 0) });
    for (const y of [3, 10]) p.paint(limb(0, y, 1.8, 96, y, 1.8), L, { tone: 0.3 }); p.paint(flat(0, 60, SIZE, 36), D, { tone: -0.6, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.9 : 0.1) });
    window0(p, 4, 20, 14, 16); window0(p, 78, 20, 14, 16);
    cossack(p, 48, 48, 1.3, INK.xia, { bag: INK.xia, wool: U, right: [6, -20], left: [-6.4, -9], look: 0.6 }); p.paint(limb(56, 24, 0.7, 59, 13, 0.7), L, { tone: 0.8 }).paint(ellipse(59.4, 12, 2.2, 2.4), B, { tone: 1.2 });
    for (const [x, ink, side] of [[34, S, 1], [62, A, -1]]) cossack(p, x, 68, 1.35, ink, { look: side * 0.8, [side > 0 ? 'right' : 'left']: [side * 6, -21], [side > 0 ? 'left' : 'right']: [side * 1, -21] });
    cossack(p, 14, 68, 1.25, R, { pose: 'raise', bag: Y }); jan(p, 84, 70, 1.35, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 넘어간 카미에니에츠. 전쟁을 믿지 않던 왕
  soKamieniec() {
    const p = dusk(); p.paint(curve([[-4, 60], [2, 44], [18, 34], [58, 34], [76, 44], [84, 60]]), INK.rock, { tone: -0.2, detail: (x) => (Math.floor(x + cloud(x, 3, 6, 2) * 8) % 7 < 1 ? -1 : 0.1) }); keep(p, 38, 38, 0.6, -0.1, O);
    for (const [x, y, s] of [[20, 20, 0.9], [52, 16, 1]]) smoke(p, x, y, s); flame(p, 21, 23, 1); flame(p, 52, 20, 1);
    p.paint(flat(0, 56, SIZE, 6), INK.water, { tone: -0.6 }); mud(p, 60, -0.1);
    table(p, 40, 58, 10); sheet(p, 34, 54.8, 12, 4); wigged(p, 22, 69, 1.4, Z, { wig: K, look: 0.8, right: [6, -11] }); crown(p, 22, 34.6, 0.7);
    turban(p, 60, 68, 1.3, X, { beard: H, look: -0.8, left: [-7, -11] }); jan(p, 83, 70, 1.4, { look: -0.8, pose: 'hip' });
    return p;
  },
  // 연못가에서 풀려난 사람들
  soFreed() {
    const p = daylight(); ridge(p, INK.leaf, 38, 8, 5, -0.6); woods(p, [[6, 42, 0.8], [90, 42, 0.9], [76, 40, 0.6]], -0.2); field(p, 40, INK.grass, -0.1);
    p.paint(ellipse(48, 48, 44, 7), INK.water, { tone: 0.6, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.3)) % 4 === 0 ? 0.8 : -0.1) }).paint(limb(62, 54, 1.4, 90, 50, 1.4), L, { tone: 0.2 });
    ragged(p, 10, 62, 1.1, O, { look: 0.8 }); gown(p, 24, 64, 1.15, O, G, { look: 0.8 }); monk(p, 88, 64, 1.2, K, { look: -0.8, pose: 'open' }); ragged(p, 76, 62, 1.05, D, { look: -0.8 });
    child(p, 40, 70, 0.92, D, { look: 0.8, right: [6, -13] }); jan(p, 58, 70, 1.45, { look: -0.8, left: [-6.4, -9] });
    for (const [a, b, c, d] of [[6, 72, 12, 70], [12, 70, 17, 73], [22, 74, 28, 71], [28, 71, 32, 73]]) p.paint(limb(a, b, 0.6, c, d, 0.6), D, { tone: 0.8 }); // 끊어진 밧줄
    person(p, 74, 72, 1, K, { sit: true, hat: V, look: 0.6 }); p.paint(limb(82, 71, 1.3, 90, 70, 1.3), Z, { tone: 0.8 });
    return p;
  },
  // 발치에 내려놓은 황소 머리 깃발
  soBison() {
    const p = winter(44); tents(p, [[10, 48, 0.8], [88, 48, 0.8]], C); standard(p, 72, 52, 38, Z, eagle(p));
    turban(p, 24, 63, 1.3, R, { beard: H, look: 0.8, plume: K, pose: 'fold', cloth: U }); person(p, 8, 64, 1.1, D, { robe: false, hat: U, skin: T, look: 0.8 });
    // 눕힌 깃발
    p.paint(limb(18, 74, 0.8, 66, 70, 0.8), L, { tone: 0.6 }).paint(curve([[30, 73], [44, 71], [60, 70], [62, 80], [48, 84], [33, 84]]), R, { tone: 0.4 }).paint(curve([[43, 75], [48, 73.6], [53, 75], [51.6, 80], [48, 82], [44.6, 80]]), Y, { tone: 0.9 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 4, 76], [48 + side * 8, 75], [48 + side * 8.4, 71.6], [48 + side * 6.4, 73.6]]), Y, { tone: 1 }); p.dot(K, 0, 46, 76, 1, 1).dot(K, 0, 49, 76, 1, 1);
    jan(p, 56, 67, 1.45, { look: -0.8, left: [-6.4, -12] }); pole(p, 84, 68, 1.35, K, { trim: J, look: -0.8, tash: K, beard: K, pose: 'fold', under: A }); flakes(p, 60, 4);
    return p;
  },
  // 진눈깨비 내리는 밤, 대포 받침에 걸터앉은 대헤트만
  soRainNight() {
    const p = storm(); ridge(p, INK.rock, 40, 12, 8, -1); wall(p, 40, 12, O, { tone: -1.1, towers: [14, 48, 84] });
    for (const x of [22, 40, 58, 76]) p.paint(ellipse(x, 27, 2.2, 2.8), INK.dawn, { tone: 2, edge: false }); mud(p, 40, -1.1);
    p.paint(limb(24, 62, 2.4, 56, 62, 2.4), L, { tone: 0.2 }).paint(limb(52, 62, 1.8, 54, 70, 1.8), L, { tone: 0 }); cannon(p, 22, 66, 1.5, 1, -0.1); cannon(p, 82, 54, 1, 1, -0.2);
    jan(p, 42, 56, 1.45, { sit: true, lift: 6.4, look: 0.6, pose: 'rest' });
    man(p, 66, 69, 1.3, Z, { cap: O, lace: false, hair: Y, look: -0.8, pose: 'fold' }); pole(p, 88, 71, 1.15, O, { back: true, cap: K }); person(p, 6, 71, 1.15, L, { robe: false, hat: K, look: 0.8 });
    p.paint(ellipse(56, 72, 9, 1.8), INK.water, { tone: -0.4 }); rain(p, 3); flakes(p, 24, 9);
    return p;
  },
  // 들판의 왕 선출
  soElection() {
    const p = daylight(); dome(p, 78, 42, 0.5); timber(p, 90, 42, 0.5); timber(p, 66, 42, 0.45); field(p, 42, INK.grass, 0.2);
    for (const [x, ink] of [[8, R], [26, Y], [64, A], [84, INK.pompey]]) standard(p, x, 52, 34, ink, x === 26 ? null : eagle(p));
    army(p, 48, 26, 0.9, Z); army(p, 54, 22, 1.1, N);
    p.paint(flat(34, 56, 28, 6, -0.3), L, { tone: 0.6 }); pole(p, 48, 57, 1.4, N, { bald: true, tash: L, hair: L, look: 0.6, right: [7, -21], left: [-5, -9] });
    throng(p, 71, 1.1); for (const x of [16, 34, 66, 82]) p.paint(limb(x + 3, 54, 1.2, x + 5, 44, 1), [A, R, N, Z][x % 4], { tone: 0.6 }).paint(ellipse(x + 5.2, 43, 1.3, 1.3), F, { tone: 0.6 }).paint(curve([[x + 5, 42], [x + 8, 35], [x + 13, 31], [x + 9, 37], [x + 6.4, 43]]), E, { tone: 1.2 });
    return p;
  },
  // 단검 두 자루를 든 안나
  soDaggers() {
    const p = dusk(); ridge(p, INK.rock, 42, 9, 5, -0.6); for (const [x, y] of [[14, 40], [82, 38]]) smoke(p, x, y, 0.9); tents(p, [[74, 42, 0.36], [84, 43, 0.4], [92, 42, 0.36]], X);
    p.paint(flat(0, 46, SIZE, 50), O, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 8) * 7) % 16 < 1 || y % 8 < 1 ? -0.9 : (cloud(x, y, 9, 2) - 0.5)) }); for (const x of [2, 20, 76, 94]) p.paint(flat(x - 6, 38, 12, 9), O, { tone: 0.4 });
    p.paint(shape([[38, 45], [44, 54], [50, 48], [58, 56], [64, 45]], { round: 0.1 }), INK.rock, { tone: -1 }); stones(p, 14, 74, 12, 9, 3); // 무너진 담
    lady(p, 34, 71, 1.55, Z, L, { look: 0.8, reach: [7.6, -17] }); for (const [x, y] of [[46.6, 44], [36, 57]]) p.paint(shape([[x - 0.9, y], [x + 0.4, y - 12], [x + 1.7, y]], { round: 0.1 }), E, { tone: 1.4 }).paint(limb(x - 2.4, y, 0.8, x + 3, y, 0.8), B, { tone: 1.1 });
    pole(p, 62, 71, 1.5, R, { bald: true, tash: L, hair: L, look: -0.8, left: [-6, -17], right: [6.4, -15] }); person(p, 88, 71, 1.25, Z, { robe: false, hat: I, look: -0.8 });
    return p;
  },
  // 대포알이 뚫고 간 왕의 천막
  soTrench() {
    const p = gloom(); ridge(p, INK.rock, 38, 8, 7, -0.6); mud(p, 40, -0.3);
    p.paint(curve([[52, 54], [54, 34], [72, 18], [92, 32], [98, 54]]), Z, { tone: 0.1, detail: (x) => (Math.floor(x) % 8 < 2 ? -0.8 : 0.1) }).paint(ellipse(66, 37, 4, 3.6), K, { tone: 0.4 }).paint(shape([[72, 34], [80, 54], [66, 54]], { round: 0.2 }), K, { tone: 0.2 }).paint(ellipse(86, 38, 3.4, 3.2), INK.roof, { tone: 1.4 });
    for (const x of [6, 18, 30, 42]) gabion(p, x, 52, 1.1); p.paint(limb(0, 42, 0.9, 52, 34, 0.9), INK.iron, { tone: 0.8, edge: false }).paint(ellipse(62, 34, 1.8, 1.8), I, { tone: 0.2 });
    standing(p, 14, 66, 0.95, L, { mane: K }); p.paint(limb(30, 66, 1, 28, 50, 0.7), L, { tone: 0.4 }); for (const [x, y] of [[27, 50], [30, 53], [26, 55]]) p.paint(ellipse(x, y, 2.2, 1.2, 30), A, { tone: 0.8 });
    jan(p, 48, 70, 1.5, { look: 0.8, right: [6.4, -11], left: [-5, -8] }); pole(p, 72, 70, 1.35, K, { trim: J, tash: K, beard: K, look: -0.8, under: A }); person(p, 90, 71, 1.2, K, { robe: true, hat: U, look: -0.8 }); bristle(p, 90, 71, 1.2, V, 2);
    return p;
  },
  // 굶주린 군대가 반듯이 늘어선 아침
  soSorcerer() {
    const p = dusk(); p.paint(ellipse(48, 22, 7, 7), INK.dawn, { tone: 3 }); ridge(p, INK.rock, 40, 8, 4, -0.6); field(p, 42, INK.grass, -0.3);
    for (const [y, n, s] of [[46, 28, 0.9], [51, 24, 1.1]]) army(p, y, n, s, Z); for (const x of [20, 60]) standard(p, x, 48, 30, Z, eagle(p));
    mounted(p, 50, 60, 1.15, { hand: [7, -20] }); p.paint(curve([[57, 37], [62, 30], [68, 26], [65, 32], [59, 38]]), E, { tone: 1.4 });
    turban(p, 18, 72, 1.35, K, { beard: K, plume: R, back: true }); tatar(p, 36, 72, 1.2, M, { back: true }); tatar(p, 82, 72, 1.3, R, { look: -0.8, left: [-6.4, -16] });
    return p;
  },
  // 헤벨리우스의 긴 망원경
  soStars() {
    const p = starry(); moon(p, 78, 16, 7); for (const [x, y, r] of [[76, 14, 1.4], [80, 18, 1.8], [78, 21, 1]]) p.paint(ellipse(x, y, r, r), O, { tone: 1, edge: false });
    // 방패자리
    const stars = [[20, 8], [27, 12], [25, 20], [17, 22], [13, 14]]; stars.forEach(([x, y], i) => { const [u, v] = stars[(i + 1) % 5]; p.paint(limb(x, y, 0.2, u, v, 0.2), Q, { tone: 0.6, edge: false }); }); for (const [x, y] of stars) p.paint(ellipse(x, y, 1.1, 1.1), W, { tone: 2.6, edge: false });
    for (const [x, s] of [[6, 0.7], [90, 0.8]]) timber(p, x, 56, s, -0.9); p.paint(flat(0, 54, SIZE, 42), L, { tone: -0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.9 : 0.1) }); p.paint(limb(0, 50, 1, 96, 50, 1), L, { tone: 0.3 });
    p.paint(limb(66, 70, 1.4, 60, 20, 1.2), L, { tone: 0.3 }).paint(limb(44, 47, 2.4, 78, 24, 1.8), B, { tone: 0.6 }).paint(limb(52, 41.6, 2.7, 54, 40.2, 2.7), B, { tone: 1.3 }).paint(limb(66, 32, 2.3, 68, 30.8, 2.3), B, { tone: 1.3 });
    jan(p, 32, 70, 1.5, { look: 0.8, right: [6, -15] }); man(p, 76, 70, 1.4, K, { robe: true, cap: null, hair: W, beard: W, long: 0.6, look: -0.8, left: [-6.4, -13] }); table(p, 12, 60, 8); sheet(p, 6, 57, 11, 4); candle(p, 18, 60);
    return p;
  },
  // 도나우강의 다리와 옷이 해진 부대
  soDanube() {
    const p = daylight(); ridge(p, INK.leaf, 36, 12, 5, -0.4); chapel(p, 78, 36, 0.4); p.paint(flat(0, 38, SIZE, 18), INK.water, { tone: 0.2, detail: (x, y) => (Math.floor(y * 1.2 + Math.sin(x * 0.24) * 1.4) % 5 === 0 ? 0.9 : -0.1) });
    for (const x of [6, 26, 46, 66, 86]) p.paint(curve([[x - 8, 47], [x + 8, 47], [x + 5, 52], [x - 5, 52]]), L, { tone: 0 }); p.paint(flat(0, 43, SIZE, 4.6, -0.2), L, { tone: 0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) });
    for (const x of [12, 30, 48]) lancer(p, x, 44, 0.62, { run: false, coat: x === 30 ? W : L }); field(p, 56, INK.grass, 0);
    ragged(p, 12, 68, 1.2, X, { look: 0.8, hat: L }); ragged(p, 26, 70, 1.2, D, { look: 0.8, pose: 'raise' }); ragged(p, 40, 68, 1.15, A, { look: 0.8, hat: G });
    jan(p, 58, 71, 1.4, { look: 0.8, left: [-7.4, -13] }); wigged(p, 76, 70, 1.35, K, { cap: K, feather: null, band: P, look: -0.8, pose: 'fold' }); wigged(p, 90, 68, 1.15, Q, { cap: Q, wig: K, look: -0.8 });
    return p;
  },
  // 산 위의 무너진 성당에서 올린 새벽 미사
  soMass() {
    const p = dusk(); ridge(p, INK.far, 36, 6, 4, 0); field(p, 36, INK.grass, -0.8);
    for (let r = 0; r < 4; r += 1) for (let i = 0; i < 16; i += 1) { const x = 2 + i * 6.3 + (r % 2) * 3, y = 39 + r * 3.4; p.paint(shape([[x - 1.8 - r * 0.2, y], [x, y - 3.4 - r * 0.3], [x + 1.8 + r * 0.2, y]], { round: 0.1 }), i % 4 ? C : X, { tone: 0.4 }); }
    p.paint(curve([[-2, 100], [-2, 52], [30, 49], [70, 50], [98, 54], [98, 100]]), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x, y, 8, 5) - 0.5) * 1.8 });
    for (const [x, h] of [[8, 34], [88, 28]]) p.paint(shape([[x - 7, 62], [x - 7, 62 - h], [x - 2, 58 - h], [x + 2, 64 - h], [x + 7, 60 - h * 0.8], [x + 7, 62]], { round: 0.1 }), O, { tone: 0, detail: (px, py) => ((px + Math.floor(py / 5) * 4) % 9 < 1 || py % 5 < 1 ? -0.9 : 0.2) }).paint(curve([[x - 2.6, 52], [x - 2.6, 44], [x, 40], [x + 2.6, 44], [x + 2.6, 52]]), INK.dawn, { tone: 0.6 });
    p.paint(flat(36, 50, 26, 12, -0.2), O, { tone: 0.6 }).paint(flat(34, 48, 30, 3), W, { tone: 0.8 }); candle(p, 39, 48); candle(p, 59, 48); p.paint(limb(49, 48, 0.9, 49, 33, 0.9), Y, { tone: 1.1 }).paint(limb(44.6, 37, 0.9, 53.4, 37, 0.9), Y, { tone: 1.1 });
    monk(p, 66, 68, 1.4, L, { look: -0.8, right: [5, -18], left: [-6, -17] }); bristle(p, 66, 68, 1.4, V, 2.4);
    kneeler(p, 28, 71, 1.45, Q, { side: 1, hat: H, skin: F }); p.paint(limb(29, 52, 1.9, 19, 47, 1.5), Q, { tone: 0.8 }).paint(ellipse(17.6, 46.4, 1.6, 1.6), F, { tone: 0.6 });
    kneeler(p, 12, 73, 1.1, E, { side: 1, hat: H, skin: F }); wigged(p, 86, 71, 1.15, K, { look: -0.8, pose: 'fold', band: P });
    return p;
  },
  // 대재상의 천막에서 쓰는 편지. 날아가는 앵무새와 타조
  soTentLetter() {
    const p = inside(X, R); for (let x = 0; x < SIZE; x += 12) p.paint(curve([[x, 0], [x + 12, 0], [x + 11, 6], [x + 6, 10], [x + 1, 6]]), Y, { tone: 0.4 });
    p.paint(curve([[34, 60], [35, 26], [48, 14], [61, 26], [62, 60]]), N, { tone: 0 }).paint(ellipse(50, 26, 1, 1), W, { tone: 2 }).paint(ellipse(42, 34, 0.8, 0.8), W, { tone: 2 }); tents(p, [[44, 56, 0.34], [55, 57, 0.34]], C);
    tug(p, 8, 60, 44); 
    // 날아가는 앵무새
    p.paint(curve([[70, 22], [76, 20], [80, 15], [82, 20], [86, 22], [80, 25], [74, 26], [66, 30]]), A, { tone: 0.9 }).paint(curve([[74, 21], [71, 12], [78, 15], [80, 21]]), R, { tone: 0.8 }).paint(ellipse(86.6, 21.6, 1.4, 1), Y, { tone: 1 });
    table(p, 40, 56, 15); sheet(p, 33, 52.8, 12, 4); candle(p, 27, 56); jan(p, 58, 63, 1.5, { sit: true, lift: 6.4, look: -0.8, left: [-7.6, -13.6], bare: true }); p.paint(curve([[46.4, 51], [48, 43], [52, 38], [51, 46]]), W, { tone: 1 });
    // 묶인 타조
    p.paint(limb(82, 62, 0.8, 81, 71, 0.7), J, { tone: 0.4 }).paint(limb(87, 62, 0.8, 88, 71, 0.7), J, { tone: 0.4 }).paint(ellipse(85, 57, 8.4, 6), K, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.8 : 0.2) }).paint(curve([[91, 54], [97, 52], [96, 60], [91, 60]]), W, { tone: 0.8 }).paint(limb(79, 54, 1.4, 76, 40, 1), F, { tone: 0.4 }).paint(ellipse(75.4, 38.4, 2.2, 1.9), J, { tone: 0.6 }).paint(limb(74, 38.8, 0.7, 71, 39.6, 0.5), Y, { tone: 0.6 }).dot(K, 0, 75, 37.6, 1, 1);
    cushion(p, 14, 70, 9, Y); p.paint(curve([[3, 63], [12, 60], [22, 60], [27, 57], [23, 62], [12, 62.6]]), E, { tone: 1.2 }).paint(limb(4, 60.4, 0.9, 5, 65, 0.9), B, { tone: 1.2 });
    return p;
  },
  // 빈의 거리. 손과 옷자락에 입 맞추는 사람들
  soViennaStreet() {
    const p = daylight(); timber(p, 8, 48, 1.2, 0); timber(p, 28, 46, 1, 0.1, INK.tribe); timber(p, 90, 48, 1.2, 0); chapel(p, 62, 47, 0.86, 0.1); paving(p, 47, O, 0); stones(p, 88, 56, 10, 6, 3);
    mounted(p, 44, 64, 1.45, { hand: [8, -13] }); rider(p, 80, 60, 1.05, E, W, { hat: H, skin: F, run: false, saddle: Z });
    person(p, 68, 69, 1.15, D, { robe: false, hat: G, look: -0.8, left: [-6, -13] }); gown(p, 20, 70, 1.2, INK.leaf, Y, { look: 0.8, reach: [6.6, -13] }); child(p, 8, 72, 0.9, R, { look: 0.8, pose: 'raise' });
    kneeler(p, 34, 73, 1.05, O, { side: 1, hat: L, skin: F }); person(p, 88, 71, 1.15, INK.pompey, { robe: true, hat: INK.pompey, look: -0.8, wear: () => p.paint(limb(88, 54, 0.6, 88, 60, 0.6), Y, { tone: 1.2 }).paint(limb(86, 56, 0.6, 90, 56, 0.6), Y, { tone: 1.2 }) });
    return p;
  },
  // 온 유럽에서 온 편지
  soQueenLetter() {
    const p = inside(Z, D); p.paint(curve([[62, 60], [64, 28], [77, 16], [90, 28], [92, 60]]), INK.far, { tone: 1.6 }); p.paint(flat(63, 50, 28, 10), INK.grass, { tone: 0 }); army(p, 55, 7, 0.8, Z, [66, 90]); p.paint(limb(48, 0, 1.4, 48, 60, 1.4), L, { tone: 0.4 });
    table(p, 34, 55, 17); for (const [x, y] of [[20, 52], [29, 51], [42, 52.4], [26, 48.6]]) { sheet(p, x, y, 9, 3.4); p.paint(ellipse(x + 7, y + 2.6, 1, 1), R, { tone: 0.8 }); }
    jan(p, 28, 69, 1.5, { bare: true, look: 0.8, right: [6.4, -14] }); paper(p, 40, 47, 8, 10); pole(p, 60, 70, 1.4, INK.sui, { look: -0.8, feather: W, pose: 'fold' }); janina(p, 69, 60, 5.6); man(p, 84, 70, 1.2, L, { cap: K, feather: Y, look: -0.8, left: [-6.4, -12] }); paper(p, 75.6, 55, 5, 5);
    return p;
  },
  // 건초 더미 위의 왕
  soHay() {
    const p = dusk(); ridge(p, INK.rock, 38, 8, 5, -0.8); p.paint(flat(0, 40, SIZE, 8), INK.water, { tone: -0.4 }); field(p, 46, INK.grass, -0.6);
    p.paint(curve([[20, 72], [24, 58], [36, 50], [56, 49], [70, 56], [78, 72]]), Y, { tone: 0, detail: (x, y) => (Math.floor(x * 1.4 + y * 0.8 + noise(Math.floor(x), Math.floor(y / 3), 2) * 4) % 4 === 0 ? -1.1 : 0.4) });
    // 누운 왕
    p.paint(limb(44, 54, 4.4, 60, 58, 4), Q, { tone: 0.6 }).paint(limb(60, 58, 2.6, 72, 64, 2.2), Q, { tone: 0.3 }).paint(limb(71, 63.6, 2.2, 76, 66, 2.4), Y, { tone: 0.5 }).paint(limb(46, 56, 1.8, 54, 61, 1.5), Q, { tone: 1 }).paint(ellipse(55.4, 61.6, 1.7, 1.6), F, { tone: 0.6 }); sleeper(p, 36, 51, 5.4, { skin: F, hat: H, side: 1 }); p.paint(curve([[39.6, 49], [41, 48.2], [40.6, 51.6], [41, 54.6], [39.6, 53.8], [39.2, 51.4]]), H, { tone: 0.7 });
    person(p, 12, 68, 1.25, E, { robe: false, legs: Z, hat: H, skin: F, look: 0.8, right: [6.6, -13] }); person(p, 84, 69, 1.2, Q, { robe: false, hat: K, skin: T, look: -0.8, pose: 'raise' }); for (const side of [-1, 1]) p.paint(limb(84 + side * 4.6, 46, 0.8, 85 + side * 5.4, 57, 0.8), K, { tone: 0.6 });
    person(p, 66, 50, 0.9, K, { robe: true, hat: U, look: -0.8 }); bristle(p, 66, 50, 0.9, V, 2); fire(p, 28, 48, 0.5);
    return p;
  },
  // 눈길을 지나 크라쿠프에 닿은 성탄 전야
  soChristmas() {
    const p = starry(); for (const [x, y] of [[20, 10], [70, 8]]) p.paint(ellipse(x, y, 1.6, 1.6), Y, { tone: 2.6, edge: false }); chapel(p, 74, 46, 0.9, -0.5); timber(p, 10, 48, 1.1, -0.5); timber(p, 32, 46, 0.95, -0.4); snowField(p, 46);
    for (const [x, y] of [[10, 10], [32, 13]]) p.paint(shape([[x - 11, y + 17], [x, y + 3], [x + 11, y + 17], [x, y + 9]], { round: 0.2 }), W, { tone: 0.6 }); 
    lancer(p, 82, 54, 0.75, { run: false }); jan(p, 40, 70, 1.5, { look: 0.8, right: [6.6, -12] }); lady(p, 60, 70, 1.5, INK.pompey, K, { look: -0.8, reach: [-6, -13] }); p.paint(curve([[53, 48], [60, 44], [67, 48], [66, 53], [54, 53]]), J, { tone: 0.6 });
    child(p, 74, 72, 0.8, R, { look: -0.8 }); person(p, 18, 71, 1.2, K, { robe: true, hat: U, look: 0.8, pose: 'fold' }); bristle(p, 18, 71, 1.2, V, 2); p.paint(limb(90, 72, 0.6, 90, 58, 0.6), L, { tone: 0.5 }).paint(ellipse(90, 57, 2.6, 3), INK.dawn, { tone: 2.6 }); flakes(p, 70, 6);
    return p;
  },
  // 트라야누스의 둑이라 불리는 무덤 언덕에서 책을 덮는 왕
  soTrajan() {
    const p = sky(INK.dawn, (y) => 1 + y / 30); p.paint(ellipse(20, 16, 6, 6), Y, { tone: 3 }); ridge(p, D, 44, 5, 5, -0.2); field(p, 44, D, -0.2);
    for (let i = 0; i < 7; i += 1) p.paint(ellipse(54 + i * 7, 41 - (i % 2), 5, 1.8), INK.rock, { tone: 0.2 }); for (let i = 0; i < 9; i += 1) p.paint(limb(52 + i * 5, 41, 0.3, 52 + i * 5, 35, 0.3), X, { tone: 0.6 }).dot(X, 3, 52 + i * 5, 34, 2, 1);
    p.paint(curve([[-4, 80], [14, 58], [34, 51], [58, 52], [78, 62], [100, 80]]), INK.leaf, { tone: -0.9, detail: (x, y) => (cloud(x, y, 7, 4) > 0.55 ? 1.6 : -0.2) }); p.paint(limb(80, 66, 0.8, 82, 54, 0.6), K, { tone: 0.3 }).paint(limb(81, 60, 0.6, 85, 55, 0.5), K, { tone: 0.3 });
    jan(p, 40, 65, 1.55, { old: true, look: 0.8, right: [5.6, -12.6], left: [2.6, -12] }); p.paint(shape([[42, 46], [51, 44], [52, 50], [43, 52]], { round: 0.1 }), R, { tone: 0.6 }).paint(shape([[44, 45.4], [51, 43.6], [51.4, 45], [44.4, 46.6]], { round: 0.1 }), C, { tone: 1 });
    pole(p, 18, 70, 1.25, L, { look: 0.8, pose: 'open' }); monk(p, 68, 71, 1.25, K, { look: -0.8, right: [2, -11], left: [-2, -10] }); for (let i = 0; i < 4; i += 1) p.paint(flat(62.6, 58 - i * 2.4, 10, 2.2), [R, A, N, L][i], { tone: 0.6 }); p.paint(ellipse(90, 74, 3, 3.6), L, { tone: 0.4 });
    return p;
  },
  // 의회에서 말하는 늙은 왕
  soSejm() {
    const p = hall({ ink: O, tone: -0.8, glass: true, floor: L, rug: Z }); p.paint(flat(30, 46, 36, 8, -0.2), O, { tone: 0.6 }); chair(p, 48, 49, 1.4, Z); standard(p, 27, 52, 44, Z, eagle(p), -1); standard(p, 69, 52, 44, Z, eagle(p));
    jan(p, 48, 59, 1.5, { old: true, bare: true, pose: 'open' });
    for (const [x, y, ink, look] of [[8, 62, A, 0.8], [22, 65, INK.pompey, 0.8], [76, 65, R, -0.8], [90, 62, N, -0.8]]) pole(p, x, y, 1.15, ink, { bald: true, look, tash: x % 3 ? V : H, ...(x === 90 ? { pose: 'raise' } : { pose: 'fold' }) });
    monk(p, 34, 72, 1.1, INK.pompey, { back: true, hat: INK.pompey }); pole(p, 60, 72, 1.1, Y, { back: true, bald: true });
    return p;
  },
  // 빌라누프의 저녁 토론
  soWilanow() {
    const p = dusk(); p.paint(flat(18, 22, 60, 26), Y, { tone: 0.6 }).paint(flat(38, 14, 20, 34), Y, { tone: 0.8 }).paint(shape([[36, 15], [48, 6], [60, 15]], { round: 0.1 }), O, { tone: 0.8 }).paint(shape([[16, 23], [20, 17], [38, 17], [38, 23]], { round: 0.1 }), A, { tone: 0.4 }).paint(shape([[58, 23], [58, 17], [76, 17], [80, 23]], { round: 0.1 }), A, { tone: 0.4 });
    for (const x of [23, 31, 65, 73]) p.paint(curve([[x - 2, 38], [x - 2, 30], [x, 27], [x + 2, 30], [x + 2, 38]]), INK.dawn, { tone: 2 }); p.paint(curve([[44, 48], [44, 34], [48, 30], [52, 34], [52, 48]]), L, { tone: 0 }).paint(ellipse(48, 22, 3, 3), Z, { tone: 0.6 });
    for (const x of [22, 36, 60, 74]) p.paint(limb(x, 26, 0.7, x, 48, 0.7), W, { tone: 0.8 }); field(p, 48, INK.grass, 0); woods(p, [[6, 52, 1], [90, 52, 1]], 0.1);
    chair(p, 34, 66, 1.3, Z); jan(p, 34, 63, 1.45, { sit: true, lift: 6.4, old: true, bare: true, look: 0.8, pose: 'rest' }); monk(p, 58, 69, 1.35, K, { look: -0.8, right: [6.4, -19], left: [-6, -10] });
    person(p, 82, 70, 1.3, K, { robe: true, hat: U, look: -0.8, pose: 'open' }); p.paint(flat(20, 62, 28, 11), W, { tone: 0.2, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.2) }).paint(flat(18, 60, 32, 3, -0.2), L, { tone: 0.8 }); for (let i = 0; i < 2; i += 1) p.paint(flat(23 + i, 57.8 - i * 2.2, 9, 2.2), [R, N][i], { tone: 0.6 }); candle(p, 44, 60); bristle(p, 82, 70, 1.3, V, 2.2); wigged(p, 12, 71, 1.25, E, { wig: H, look: 0.8, pose: 'hip' });
    p.paint(limb(70, 73, 0.6, 70, 63, 0.6), L, { tone: 0.6 }).paint(ellipse(70, 60, 3.4, 3.6), A, { tone: 0.6 }); // 갓 심은 나무
    return p;
  },
  // 폭풍이 다가오는 저녁, 창가의 왕
  soSunset() {
    const p = palaceRoom(INK.tribe, Z);
    for (const x of [18, 78]) { p.paint(flat(x - 8, 8, 16, 34), INK.dawn, { tone: 0.6, detail: (u, v) => v / 16 - 1.4 }); clouds(p, [[x, 18, 8, 5]], -0.6); for (const dx of [-2.7, 2.7]) p.paint(limb(x + dx, 8, 0.4, x + dx, 42, 0.4), L, { tone: 0 }); for (const y of [19, 30]) p.paint(limb(x - 8, y, 0.4, x + 8, y, 0.4), L, { tone: 0 }); }
    bolt(p, 80, 14); janina(p, 48, 22, 9); bed(p, 22, 60, 52, R); p.paint(limb(37, 53, 3.4, 44, 56, 3.4), W, { tone: 0.6 }); sleeper(p, 31, 51, 5.6, { skin: F, hat: V, side: 1 }); p.paint(curve([[34.8, 49], [36.4, 48], [36, 51.6], [36.4, 55], [34.8, 54], [34.4, 51.4]]), V, { tone: 1 }); p.paint(limb(44, 56, 1.5, 52, 58, 1.2), W, { tone: 0.9 }).paint(ellipse(53.4, 58, 1.5, 1.4), F, { tone: 0.6 });
    lady(p, 60, 71, 1.4, K, V, { look: -0.8, reach: [-4.4, -9.4] }); monk(p, 82, 70, 1.3, INK.pompey, { hat: INK.pompey, look: -0.8, pose: 'fold' }); person(p, 10, 71, 1.25, K, { robe: true, hat: U, look: 0.8, pose: 'fold' }); bristle(p, 10, 71, 1.25, V, 2); candle(p, 90, 56);
    return p;
  },
};
