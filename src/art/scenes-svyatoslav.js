import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, starry } from './scene-parts.js';
import { capital, dromon, emperor, landWalls, palace, reeds, soil } from './scenes-belisarius.js';
import { bed } from './scenes-charlemagne.js';
import { lamp } from './scenes-chandragupta.js';
import { sun, woods } from './scenes-hellas.js';
import { sheet, table, tentsFar } from './scenes-shapur.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { moon } from './scenes-sundiata.js';
import { hearth, lodge } from './scenes-theodoric.js';
import { goblet, smoke, stones } from './scenes-timur.js';

// 스뱌토슬라프 편의 배경. 통나무 벽과 배, 뾰족투구는 그 무렵의 유물과 그림을 참고했고, 노 젓는 자리의 차림은 레온 디아코노스의 글을 따랐다.
// 안장 베개와 소년의 고삐는 연대기에 나오고, 그 물건들이 뒤에도 이어지는 것은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, K = INK.pale, T = INK.stone;
const O = INK.rusi, P = INK.romaioi, Z = INK.pecheneg, U = INK.preslav, F = INK.vyatich;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = (tone = 0.9) => new Pixels().paint(FULL, INK.far, { tone, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.3 });

// ---- 물건과 자리

const land = (p, y, ink = V, tone = -0.2) => p.paint(flat(0, y, 96, 97 - y), ink, { tone, detail: (x, v) => (cloud(x * 0.9, v * 1.8, 9, 5) - 0.5) * 1.7 });
const hill = (p, pts, ink = V, tone = 0) => p.paint(curve(pts), ink, { tone, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
const water = (p, top, bottom, tone = 0.4) => p.paint(flat(0, top, 96, bottom - top), A, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 1.4, 5) === 0 ? 1.1 : -0.1) });
const grass = (p, list) => { for (const [x, y, s = 1] of list) for (const t of [-3, 0, 3]) p.paint(limb(x, y, 0.5 * s, x + t * s, y - 6 * s, 0.3 * s), V, { tone: 0.7 }); };
// 통나무를 세워 두른 성벽과 뾰족지붕의 망루
const stake = (p, y, h, { from = -2, to = 98, tone = 0, gate = null } = {}) => {
  for (let x = from; x < to; x += 4) p.paint(shape([[x, y], [x, y - h], [x + 2, y - h - 3], [x + 4, y - h], [x + 4, y]], { round: 0.1 }), L, { tone: tone + (mod(x / 4, 2) ? 0.2 : 0.5) });
  if (gate !== null) p.paint(flat(gate - 7, y - h * 0.8, 14, h * 0.8), B, { tone: tone - 0.2 }).paint(limb(gate - 7, y - h * 0.8, 1.2, gate + 7, y - h * 0.8, 1.2), D, { tone });
};
const watch = (p, x, y, s, tone = 0) => p.paint(flat(x - 5 * s, y - 20 * s, 10 * s, 20 * s), L, { tone: tone + 0.4, detail: (u, v) => (mod(v, 4) === 0 ? -0.9 : 0.1) }).paint(shape([[x - 8 * s, y - 19 * s], [x, y - 31 * s], [x + 8 * s, y - 19 * s]], { round: 0.05 }), H, { tone: tone + 0.7 }).paint(flat(x - 1.6 * s, y - 15 * s, 3.2 * s, 4 * s), B, { tone });
const cabin = (p, x, y, s, tone = 0) => p.paint(flat(x - 9 * s, y - 9 * s, 18 * s, 9 * s), L, { tone: tone + 0.4, detail: (u, v) => (mod(v - y, 3) === 0 ? -0.9 : 0.1) }).paint(shape([[x - 12 * s, y - 8 * s], [x, y - 18 * s], [x + 12 * s, y - 8 * s]], { round: 0.05 }), D, { tone: tone - 0.1, detail: (u, v) => (mod(u + v, 4) === 0 ? -0.8 : 0.2) }).paint(flat(x - 2 * s, y - 6 * s, 4 * s, 6 * s), B, { tone });
const kyiv = (p, y, tone = 0) => { hill(p, [[-6, y + 8], [2, y - 4], [30, y - 9], [66, y - 9], [92, y - 3], [102, y + 8]], V, tone - 0.3); stake(p, y - 3, 8, { from: 14, to: 84, tone, gate: 48 }); for (const [x, s] of [[16, 0.7], [82, 0.7], [36, 0.6], [62, 0.6]]) watch(p, x, y - 3, s, tone); };
// 말을 삼킨 듯 뾰족한 앞뒤를 가진 루시의 배
const boat = (p, x, y, s, { sail = null, shields = true, tone = 0.3, oars = false } = {}) => {
  if (sail) p.paint(limb(x, y - 4 * s, 0.7 * s, x, y - 25 * s, 0.6 * s), L, { tone: 0.6 }).paint(curve([[x - 9 * s, y - 23 * s], [x + 9 * s, y - 23 * s], [x + 11 * s, y - 9 * s], [x, y - 7 * s], [x - 8 * s, y - 9 * s]]), sail, { tone: 0.8, detail: (u) => (mod((u - x) / s, 6) < 3 ? 0.3 : -0.8) });
  p.paint(curve([[x - 20 * s, y - 11 * s], [x - 14 * s, y - 5 * s], [x + 14 * s, y - 5 * s], [x + 20 * s, y - 11 * s], [x + 15 * s, y - 0.6 * s], [x + 6 * s, y + 1.4 * s], [x - 6 * s, y + 1.4 * s], [x - 15 * s, y - 0.6 * s]]), L, { tone, detail: (u, v) => (mod((v - y) / s * 1.2 + 40, 3) === 0 ? -0.9 : 0.1) });
  if (shields) for (let k = -2; k <= 2; k += 1) p.paint(ellipse(x + k * 5 * s, y - 4.6 * s, 2.3 * s, 2.3 * s), k % 2 ? C : O, { tone: 0.8 }).paint(ellipse(x + k * 5 * s, y - 4.6 * s, 0.8 * s, 0.8 * s), I, { tone: 1 });
  if (oars) for (const k of [-9, -2, 5]) p.paint(limb(x + k * s, y - 3 * s, 0.45 * s, x + (k - 5) * s, y + 5 * s, 0.7 * s), D, { tone: 0.8 });
};
// 귀 자국이 난 안장
const saddle = (p, x, y, s) => p.paint(curve([[x - 9 * s, y], [x - 9 * s, y - 6 * s], [x - 6.6 * s, y - 9 * s], [x - 4 * s, y - 5 * s], [x + 3 * s, y - 5 * s], [x + 6 * s, y - 8 * s], [x + 8.6 * s, y - 5 * s], [x + 8 * s, y]]), L, { tone: 0.9 }).paint(ellipse(x - 0.6 * s, y - 3 * s, 2.4 * s, 1.4 * s), H, { tone: -0.2 }).paint(limb(x - 9 * s, y - 0.6 * s, 0.7 * s, x + 8 * s, y - 0.6 * s, 0.7 * s), O, { tone: 0.8 });
const bridle = (p, x, y, s) => p.paint(ellipse(x, y, 3.4 * s, 3.4 * s), L, { tone: 1 }).paint(ellipse(x, y, 2.1 * s, 2.1 * s), B, { tone: 0.2 }).paint(limb(x, y + 3 * s, 0.6 * s, x - 2 * s, y + 9 * s, 0.6 * s), L, { tone: 0.8 }).paint(ellipse(x + 3 * s, y, 1 * s, 1 * s), E, { tone: 1.4 });
const shieldR = (p, x, y, r, ink = O) => p.paint(ellipse(x, y, r, r), ink, { tone: 0.6 }).paint(ellipse(x, y, r * 0.7, r * 0.7), ink, { tone: 0.2 }).paint(ellipse(x, y, r * 0.28, r * 0.28), I, { tone: 1.2 });
const swordOn = (p, x, y, s, turn = 0) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.9 * s, x + c * 17 * s, y + d * 17 * s, 0.6 * s), S, { tone: 1.2 }).paint(limb(x - d * 3 * s, y + c * 3 * s, 0.8 * s, x + d * 3 * s, y - c * 3 * s, 0.8 * s), G, { tone: 1.2 }).paint(limb(x, y, 0.8 * s, x - c * 4 * s, y - d * 4 * s, 0.8 * s), L, { tone: 0.8 }); };
const coins = (p, x, y, n, s = 1) => { for (let k = 0; k < n; k += 1) p.paint(ellipse(x + (k % 5) * 3.4 * s - 6 * s, y - Math.floor(k / 5) * 2 * s, 2 * s, 1.1 * s), Q, { tone: 0.8 + (k % 3) * 0.2 }); };
const chestG = (p, x, y, s) => { p.paint(flat(x - 9 * s, y - 8 * s, 18 * s, 8 * s), L, { tone: 0.6 }).paint(limb(x - 9 * s, y - 4 * s, 0.7 * s, x + 9 * s, y - 4 * s, 0.7 * s), G, { tone: 1 }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(x - 7 * s + k * 1.8 * s, y - (8.6 + (k % 3) * 0.8) * s, 1.8 * s, 1.2 * s), Q, { tone: 0.8 + (k % 2) * 0.4 }); };
const bird = (p, x, y, s, ink = E) => p.paint(curve([[x - 5 * s, y - 2 * s], [x - 1 * s, y - 1 * s], [x + 3 * s, y - 4 * s], [x + 2 * s, y], [x + 4 * s, y + 0.4 * s], [x, y + 1.6 * s], [x - 3 * s, y + 0.6 * s]]), ink, { tone: 0.7 });
const book = (p, x, y, s, ink = R) => p.paint(shape([[x - 8 * s, y - 1 * s], [x, y], [x, y - 7 * s], [x - 8 * s, y - 8 * s]], { round: 0.05 }), C, { tone: 1, detail: (u, v) => (mod((v - y) / s + 40, 2) === 0 ? -1 : 0.2) }).paint(shape([[x, y], [x + 8 * s, y - 1 * s], [x + 8 * s, y - 8 * s], [x, y - 7 * s]], { round: 0.05 }), C, { tone: 0.8, detail: (u, v) => (mod((v - y) / s + 40, 2) === 0 ? -1 : 0.2) }).paint(limb(x - 8 * s, y - 0.4 * s, 0.6 * s, x + 8 * s, y - 0.4 * s, 0.6 * s), ink, { tone: 0.8 });
const tent = (p, x, y, s, ink = P) => { p.paint(shape([[x - 13 * s, y], [x - 9 * s, y - 11 * s], [x, y - 20 * s], [x + 9 * s, y - 11 * s], [x + 13 * s, y]], { round: 0.05 }), ink, { tone: 0.5, detail: (u) => (mod((u - x) / s + 60, 5) < 1 ? -0.9 : 0.2) }).paint(shape([[x - 4 * s, y], [x, y - 13 * s], [x + 4 * s, y]], { round: 0 }), B, { tone: 0 }); };
const logs = (p, x, y, s) => { for (const [a, b] of [[-8, 0], [0, 0], [8, 0], [-4, -4], [4, -4]]) p.paint(limb(x + (a - 5) * s, y + b * s, 1.9 * s, x + (a + 5) * s, y + (b - 1) * s, 1.9 * s), L, { tone: 0.4 + b * -0.05 }); };

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
const stache = (p, x, y, s, ink, long = 1.6) => p.paint(curve([[x - 2.6 * s, y - (18.2 - long) * s], [x - 1.2 * s, y - 19 * s], [x + 1.2 * s, y - 19 * s], [x + 2.6 * s, y - (18.2 - long) * s], [x + 1 * s, y - 18 * s], [x - 1 * s, y - 18 * s]]), ink, { tone: 0.8 });
const beardOn = (p, x, y, s, ink, long = 1.2) => p.paint(curve([[x - 2.8 * s, y - 19.4 * s], [x - 1 * s, y - 18.6 * s], [x + 1 * s, y - 18.6 * s], [x + 2.8 * s, y - 19.4 * s], [x + 2 * s, y - 16.6 * s], [x, y - (15.6 - long) * s], [x - 2 * s, y - 16.6 * s]]), ink, { tone: 0.6 });
const coneOn = (p, x, y, s, metal = S, band = O) => p.paint(curve([[x - 4.2 * s, y - 21.4 * s], [x - 3.4 * s, y - 25.4 * s], [x, y - 29.6 * s], [x + 3.4 * s, y - 25.4 * s], [x + 4.2 * s, y - 21.4 * s], [x, y - 22.6 * s]]), metal, { tone: 0.8 }).paint(limb(x - 4.2 * s, y - 21.8 * s, 0.55 * s, x + 4.2 * s, y - 21.8 * s, 0.55 * s), band, { tone: 1 }).paint(limb(x, y - 22 * s, 0.35 * s, x, y - 19.4 * s, 0.35 * s), band, { tone: 1 });
const furOn = (p, x, y, s, ink, fur = H) => p.paint(curve([[x - 3.6 * s, y - 23.6 * s], [x - 2.4 * s, y - 27.6 * s], [x, y - 28.8 * s], [x + 2.4 * s, y - 27.6 * s], [x + 3.6 * s, y - 23.6 * s]]), ink, { tone: 0.7 }).paint(limb(x - 4 * s, y - 22.8 * s, 1.3 * s, x + 4 * s, y - 22.8 * s, 1.3 * s), fur, { tone: 0.6, detail: (u, v) => (mod(u + v, 3) === 0 ? -0.9 : 0.3) });
const feltOn = (p, x, y, s, ink = Z) => p.paint(shape([[x - 3.2 * s, y - 22.4 * s], [x - 1.8 * s, y - 29.6 * s], [x + 1.8 * s, y - 29.6 * s], [x + 3.2 * s, y - 22.4 * s]], { round: 0.2 }), C, { tone: 0.7 }).paint(curve([[x - 5 * s, y - 24.4 * s], [x, y - 22.6 * s], [x + 5 * s, y - 24.4 * s], [x + 4.2 * s, y - 21.4 * s], [x, y - 21.4 * s], [x - 4.2 * s, y - 21.4 * s]]), ink, { tone: 0.8 });
// 머리에 쓴 것과 수염을 더해 그린 사람
const man = (p, x, y, s, ink, { on = null, band = O, beard = null, stach = null, long = 1.2, cap = ink, fur = H, hat = D, ...more } = {}) => {
  person(p, x, y, s, ink, { skin: K, hat, robe: false, legs: L, ...more });
  const v = lifted(y, s, more);
  if (!more.back) { if (beard) beardOn(p, x, v, s, beard, long); if (stach) stache(p, x, v, s, stach); }
  if (on === 'cone') coneOn(p, x, v, s, S, band); else if (on === 'fur') furOn(p, x, v, s, cap, fur); else if (on === 'felt') feltOn(p, x, v, s, cap);
};
// 흰 옷과 민머리, 한쪽으로 늘어진 머리 한 가닥. child면 노란 머리의 아이
const svy = (p, x, y, s, { child = false, ...more } = {}) => {
  const v = lifted(y, s, more);
  if (child) { person(p, x, y, s, W, { skin: K, hat: D, robe: false, legs: O, ...more }); return; }
  person(p, x, y, s, W, { skin: K, hat: K, robe: false, legs: L, ...more, wear: () => p.paint(limb(x - 2 * s, v - 16.6 * s, 0.45 * s, x, v - 14 * s, 0.45 * s), O, { tone: 0.9 }).paint(limb(x + 2 * s, v - 16.6 * s, 0.45 * s, x, v - 14 * s, 0.45 * s), O, { tone: 0.9 }) });
  p.paint(curve([[x - 3.7 * s, v - (more.back ? 18 : 21) * s], [x - 4 * s, v - 23 * s], [x - 2.6 * s, v - 25.4 * s], [x, v - 26.2 * s], [x + 2.6 * s, v - 25.4 * s], [x + 4 * s, v - 23 * s], [x + 3.7 * s, v - (more.back ? 18 : 21) * s], [x, v - (more.back ? 17 : 21.9) * s]]), K, { tone: 0.6 });
  p.paint(curve([[x - 1 * s, v - 25.8 * s], [x + 2.6 * s, v - 26.8 * s], [x + 5.2 * s, v - 23.4 * s], [x + 5.4 * s, v - 18 * s], [x + 4.2 * s, v - 16.6 * s], [x + 3.8 * s, v - 21.4 * s], [x + 2 * s, v - 24.8 * s]]), D, { tone: 0.6 });
  if (!more.back) { stache(p, x, v, s, D, 2.2); p.paint(ellipse(x - 3.6 * s, v - 18.2 * s, 0.75 * s, 0.75 * s), Q, { tone: 1.4 }); }
};
const sven = (p, x, y, s, more = {}) => man(p, x, y, s, O, { on: 'cone', band: G, beard: E, long: 1.6, ...more });
const rus = (p, x, y, s, ink = O, more = {}) => man(p, x, y, s, ink, { on: 'cone', band: ink, beard: [D, Y, L][mod(x, 3)], ...more });
const boy = (p, x, y, s, more = {}) => person(p, x, y, s, C, { skin: K, hat: Y, robe: false, legs: L, ...more });
const greek = (p, x, y, s, ink = P, { beard = B, ...more } = {}) => { person(p, x, y, s, ink, { robe: true, hat: B, ...more }); if (beard && !more.back) beardOn(p, x, lifted(y, s, more), s, beard, 0.6); };
const olga = (p, x, y, s, { hair = E, veil = W, ...more } = {}) => {
  gown(p, x, y, s, A, hair, { skin: K, ...more });
  p.paint(curve([[x - 3.6 * s, y - 20 * s], [x - 4.6 * s, y - 24 * s], [x, y - 27.4 * s], [x + 4.6 * s, y - 24 * s], [x + 3.6 * s, y - 20 * s], [x + 5 * s, y - 13 * s], [x + 3.4 * s, y - 13 * s], [x + 3 * s, y - 21.6 * s], [x, y - 23.6 * s], [x - 3 * s, y - 21.6 * s], [x - 3.4 * s, y - 13 * s], [x - 5 * s, y - 13 * s]]), veil, { tone: 0.6 });
  p.paint(limb(x, y - 14.6 * s, 0.4 * s, x, y - 11.6 * s, 0.4 * s), G, { tone: 1.3 }).paint(limb(x - 1.1 * s, y - 13.6 * s, 0.4 * s, x + 1.1 * s, y - 13.6 * s, 0.4 * s), G, { tone: 1.3 });
};
const army = (p, y, s, ink, from, to, step = 7) => { for (let x = from; x < to; x += step) man(p, x, y + mod(x, 3) * 0.6, s, ink, { on: 'cone', band: ink, spear: true, stride: 1 }); };

export const SVYATOSLAV = {
  // 말의 두 귀 사이로 날아가 발치에 떨어지는 창
  rsSpearEars() {
    const p = day(); woods(p, [[6, 52, 1], [18, 50, 0.9], [84, 52, 1.1], [94, 50, 0.9]], 0); land(p, 50); army(p, 58, 0.5, F, 26, 82, 8); standing(p, 40, 84, 1.7, H, { saddle: O, mane: B }); svy(p, 38, 66, 1.05, { child: true, sit: true, look: 0.8, right: [6, -15] });
    p.paint(limb(60, 68, 0.8, 71, 84, 0.8), L, { tone: 1 }).paint(shape([[72, 82], [75, 90], [68, 86]], { round: 0.2 }), S, { tone: 1.2 }); man(p, 13, 94, 1.75, L, { beard: W, hat: E, long: 2.6, look: 0.8, right: [6, -14] }); sven(p, 89, 95, 1.55, { look: -0.8, pose: 'raise' }); grass(p, [[60, 90], [72, 94]]); return p;
  },
  // 해 질 녘 둥지로 돌아가는 새들
  rsSparrows() {
    const p = dusk(); hill(p, [[-6, 66], [10, 52], [50, 46], [90, 53], [102, 66]], V, -0.8); stake(p, 56, 9, { from: 14, to: 84, tone: -0.3, gate: 48 }); for (const [x, s] of [[26, 0.7], [42, 0.8], [66, 0.75]]) cabin(p, x, 48, s, -0.2); for (const [x, y, s] of [[26, 39, 0.5], [66, 38, 0.55]]) flame(p, x, y, s); land(p, 62, V, -0.7);
    for (const [x, y, s] of [[36, 60, 1], [52, 55, 0.9], [62, 63, 1.1], [75, 57, 0.8], [47, 68, 1.2], [84, 66, 1]]) { bird(p, x, y, s, x % 2 ? L : E); p.paint(ellipse(x - 1, y + 3 * s, 0.9, 0.9), Q, { tone: 2 }); }
    olga(p, 24, 95, 1.75, { hair: D, look: 0.8, reach: [7, -15] }); svy(p, 48, 95, 1.2, { child: true, look: 0.8, right: [6, -19], left: [-3, -10] }); return p;
  },
  // 십자가를 내미는 어머니와 돌아앉은 아들
  rsBaptism() {
    const p = lodge(); hearth(p, 48, 70, 0.9); olga(p, 26, 93, 1.85, { hair: L, look: 0.8, reach: [8, -14] }); p.paint(limb(43, 58, 1, 43, 70, 1), G, { tone: 1.4 }).paint(limb(39.4, 62, 1, 46.6, 62, 1), G, { tone: 1.4 });
    man(p, 68, 93, 1.75, W, { hat: D, look: -0.6, pose: 'fold' }); for (const [x, ink] of [[84, O], [93, F]]) rus(p, x, 76, 1.1, ink, { look: -0.8 }); return p;
  },
  // 안장을 베고 별을 보는 밤
  rsSaddlePillow() {
    const p = starry(); ridge(p, N, 54, 5, 3, -0.4); land(p, 54, V, -0.9); for (const [x, s] of [[14, 0.7], [84, 0.75]]) standing(p, x, 62, s, H, { mane: B }); fire(p, 70, 86, 0.9); saddle(p, 21, 88, 1.3); p.paint(curve([[26, 90], [28, 82], [48, 80], [60, 85], [61, 91]]), W, { tone: 0.2, detail: (x) => (mod(x, 6) === 0 ? -0.8 : 0.1) }); sleeper(p, 25, 81, 5, { skin: K, hat: K, side: 1 }); p.paint(curve([[20, 78], [23, 74], [28, 76], [25, 78]]), D, { tone: 0.6 });
    man(p, 88, 95, 1.6, L, { hat: D, look: -0.8, left: [-7, -13], right: [3, -10] }); p.paint(limb(77, 74, 0.6, 68, 80, 0.6), I, { tone: 1 }); for (const [x, y] of [[73, 76.6], [70, 78.4]]) p.paint(ellipse(x, y, 2.4, 1.4, -30), INK.mahogany, { tone: 0.8 }); return p;
  },
  // 날이 둘인 쟁기와 은화 한 닢
  rsPlough() {
    const p = day(); woods(p, [[8, 48, 1.1], [22, 46, 1], [76, 47, 1.1], [90, 48, 1.2]], 0); land(p, 48, L, 0.1); for (let k = 0; k < 6; k += 1) p.paint(limb(-2, 60 + k * 7, 0.6, 98, 56 + k * 8, 0.8), H, { tone: -0.5, edge: false }); cabin(p, 48, 54, 0.9); ox(p, 65, 77, 1.25, W);
    p.paint(limb(56, 70, 1.2, 40, 82, 1.4), L, { tone: 1 }).paint(limb(40, 82, 1.2, 30, 68, 1), L, { tone: 1 }); for (const x of [40, 45]) p.paint(shape([[x, 80], [x + 5, 86], [x - 1, 90]], { round: 0.1 }), I, { tone: 1.2 }); man(p, 24, 94, 1.7, F, { hat: Y, beard: Y, look: 0.8, right: [6, -14] }); coins(p, 41, 72.4, 1, 0.9); svy(p, 91, 95, 1.5, { look: -0.8, pose: 'hip' }); return p;
  },
  // 노새가 지고 온 금
  rsGold() {
    const p = lodge(); standing(p, 78, 74, 1.1, I, { saddle: P }); for (const [x, y, s] of [[32, 88, 1.1], [52, 84, 0.9], [50, 95, 1.2]]) chestG(p, x, y, s); greek(p, 70, 95, 1.75, Q, { look: -0.8, left: [-8, -13], right: [4, -10], beard: B }); svy(p, 14, 93, 1.75, { look: 0.8, pose: 'fold' }); sven(p, 32, 72, 1.15, { look: 0.8 }); return p;
  },
  // 고삐를 들고 적진 사이를 뛰는 소년
  rsBridle() {
    const p = day(); kyiv(p, 44); land(p, 48, Z, 0.2); water(p, 88, 97); tentsFar(p, [10, 28, 70, 88], 58, 0.8, C); for (const [x, y, s] of [[20, 72, 0.9], [80, 74, 1]]) standing(p, x, y, s, x > 50 ? H : Y, { mane: B }); man(p, 14, 92, 1.5, Z, { on: 'felt', skin: INK.tan, stach: B, hat: B, look: 0.8, pose: 'point' }); man(p, 86, 93, 1.5, Z, { on: 'felt', cap: L, skin: INK.tan, stach: B, hat: B, look: -0.8, left: [-8, -14] });
    boy(p, 49, 88, 1.5, { stride: 1.9, look: 0.8, right: [7, -17], left: [-7, -11] }); bridle(p, 60, 60, 1.3); return p;
  },
  // 강을 건너온 배와 선물을 바꾸는 두 사람
  rsPretich() {
    const p = day(); sun(p, 82, 36, 6); water(p, 44, 66); for (const [x, y, s] of [[14, 54, 0.6], [38, 52, 0.55], [62, 54, 0.6], [86, 57, 0.7], [28, 64, 0.8]]) boat(p, x, y, s, { sail: x > 60 ? null : C }); land(p, 64, D, 0.1); standing(p, 84, 84, 1.25, Y, { saddle: Z, mane: B });
    man(p, 33, 94, 1.75, A, { hat: Y, beard: Y, look: 0.8, right: [7, -13] }); shieldR(p, 47, 72, 6); man(p, 64, 94, 1.75, Z, { on: 'felt', skin: INK.tan, stach: B, hat: B, look: -0.8, left: [-6, -12] }); swordOn(p, 53, 80, 0.8, -1.2); boy(p, 12, 95, 1.3, { look: 0.8, right: [5, -16] }); bridle(p, 19, 74, 0.9); return p;
  },
  // 고향에서 온 편지를 읽는 사람
  rsLetter() {
    const p = lodge({ night: true }); lamp(p, 50, 88, 24); man(p, 26, 93, 1.75, H, { hat: L, stach: L, look: 0.8, right: [4, -13], left: [-1, -13] }); sheet(p, 30, 72, 11, 12, D); svy(p, 72, 86, 1.85, { sit: true, look: -0.8, left: [-5, -10], right: [4, -10] }); saddle(p, 88, 95, 1.1); sven(p, 92, 72, 1.1, { look: -0.8 }); return p;
  },
  // 강을 그린 가죽 지도를 사이에 둔 어머니와 아들
  rsMiddle() {
    const p = lodge(); table(p, 48, 88, 44, 14); sheet(p, 48, 72, 34, 9, D); p.paint(curve([[33, 75], [40, 70], [47, 73], [54, 69], [63, 71], [63, 72.4], [54, 70.6], [47, 74.4], [40, 71.6], [33, 76]]), A, { tone: 1 }); p.paint(ellipse(42, 71, 1.3, 1), O, { tone: 1.2 }).paint(ellipse(58, 70, 1.3, 1), Q, { tone: 1.2 });
    olga(p, 14, 94, 1.8, { look: 0.8, reach: [8, -14] }); svy(p, 83, 94, 1.8, { look: -0.8, left: [-9, -13], right: [4, -10] }); rus(p, 60, 62, 0.85, F, { look: -0.6 }); return p;
  },
  // 앓는 어머니의 침상 곁에 놓인 안장 베개
  rsOlga() {
    const p = lodge({ night: true }); bed(p, 34, 74, 56, A); sleeper(p, 42, 68, 5.4, { skin: K, hat: W, side: 1 }); lamp(p, 90, 90, 30); svy(p, 24, 86, 1.8, { sit: true, look: 0.8, right: [7, -13], left: [-3, -9] }); saddle(p, 50, 94, 1.2); for (const [x, s, h] of [[64, 1.05, D], [75, 0.95, Y], [85, 0.8, D]]) person(p, x, 95, s, x > 80 ? C : O, { skin: K, hat: h, robe: false, legs: L, look: -0.8, pose: 'fold' }); return p;
  },
  // 세 아들과 노브고로드에서 온 손님들
  rsThreeSons() {
    const p = lodge(); svy(p, 48, 74, 1.5, { sit: true, look: 0 }); person(p, 14, 92, 1.5, O, { skin: K, hat: D, robe: false, legs: L, look: 0.8, pose: 'fold' }); person(p, 31, 94, 1.35, F, { skin: K, hat: Y, robe: false, legs: L, look: 0.8, pose: 'down' }); person(p, 52, 95, 1, C, { skin: K, hat: D, robe: false, legs: R, look: 0.8, right: [6, -15] }); p.paint(limb(58, 90, 0.5, 58, 74, 0.5), L, { tone: 1 }).paint(shape([[58, 70], [59.6, 75], [56.4, 75]]), S, { tone: 1 });
    man(p, 73, 94, 1.65, A, { on: 'fur', cap: A, fur: L, beard: B, hat: B, look: -0.8, left: [-6, -9] }); man(p, 91, 95, 1.6, N, { on: 'fur', cap: N, fur: W, beard: D, look: -0.8 }); return p;
  },
  // 황제의 사절과 팔짱을 낀 공
  rsEnvoys() {
    const p = day(); ridge(p, T, 46, 9, 4, -0.2); landWalls(p, 56, 0); for (const x of [18, 50, 80]) smoke(p, x, 42, 0.8); land(p, 60, D, -0.2); svy(p, 28, 93, 1.85, { look: 0.8, pose: 'fold' }); sven(p, 10, 88, 1.4, { look: 0.8 }); greek(p, 66, 94, 1.75, P, { beard: I, hat: W, look: -0.8, left: [-6, -13], right: [3, -12] }); sheet(p, 57, 71, 9, 11, C); greek(p, 88, 90, 1.4, W, { look: -0.8 }); return p;
  },
  // 서로 다르게 적힌 두 권의 책
  rsTwoBooks() {
    const p = palace({ night: true }); person(p, 14, 92, 1.75, B, { robe: true, hat: B, skin: K, look: 0.8, right: [6, -12] }); beardOn(p, 14, 92, 1.75, E, 2); greek(p, 82, 92, 1.75, P, { look: -0.8, left: [-6, -12] }); table(p, 48, 95, 88, 17); book(p, 30, 78, 1.7, B); book(p, 66, 78, 1.7, P); lamp(p, 48, 78, 14); return p;
  },
  // 비단은 밀어 두고 칼을 든 공
  rsGifts() {
    const p = lodge(); chestG(p, 21, 95, 1.1); p.paint(curve([[58, 97], [59, 89], [66, 86], [73, 91], [74, 97]]), P, { tone: 0.8, detail: (x, y) => (Math.hypot(mod(x, 9) - 4.5, mod(y, 8) - 4) < 2 ? 1.6 : mod(x - y, 7) === 0 ? -0.7 : 0) }); svy(p, 44, 92, 1.75, { look: 0.8, left: [-3, -13], right: [5, -18] }); swordOn(p, 53, 60, 1, -0.35); greek(p, 85, 94, 1.7, A, { look: -0.8, pose: 'open', beard: null, hat: L }); sven(p, 12, 78, 1.3, { look: 0.8 }); return p;
  },
  // 불타는 왕궁을 등지고 온 사람들
  rsPreslav() {
    const p = gloom(); ridge(p, B, 46, 8, 6, 0); for (const [x, w, h] of [[24, 18, 20], [48, 26, 28], [72, 18, 18]]) p.paint(flat(x - w / 2, 56 - h, w, h), W, { tone: -1.2, detail: (u, v) => (mod(v, 5) === 0 ? -0.6 : 0.1) }).paint(shape([[x - w / 2 - 2, 57 - h], [x, 46 - h], [x + w / 2 + 2, 57 - h]], { round: 0.05 }), INK.terracotta, { tone: -0.8 }).paint(flat(x - 3, 62 - h, 6, 9), Q, { tone: 0.6 }); for (const [x, y, s] of [[26, 38, 0.6], [50, 32, 0.8], [71, 40, 0.6]]) flame(p, x, y, s); smoke(p, 82, 38, 1, -0.4); land(p, 56, L, -0.7);
    man(p, 36, 93, 1.8, B, { on: 'cone', band: O, beard: L, look: 0.8, pose: 'down' }); rus(p, 16, 88, 1.4, O, { look: 0.8 }); rus(p, 54, 82, 1.1, O, { look: 0.8 }); svy(p, 78, 94, 1.75, { look: -0.8, left: [-7, -13] }); goblet(p, 64, 71, 1); return p;
  },
  // 성벽에 기대 놓은 주인 없는 방패들
  rsThreeHundred() {
    const p = gloom(); landWalls(p, 62, -0.3); land(p, 62, L, -0.6); for (let k = 0; k < 11; k += 1) shieldR(p, 5 + k * 8.6, 68 + mod(k, 2) * 2, 5, k % 3 ? U : C); for (const [x, y] of [[62, 90], [70, 92], [66, 86]]) p.paint(ellipse(x, y, 3.8, 2.4), D, { tone: 0.9 }).line(L, 0, x - 1.6, y - 0.6, x + 1.6, y - 0.6, 0.5);
    man(p, 30, 94, 1.75, U, { on: 'fur', cap: L, fur: L, beard: L, hat: L, look: 0.8, pose: 'fold' }); svy(p, 86, 94, 1.75, { back: true }); return p;
  },
  // 보름달 아래 강가의 불
  rsMoonRite() {
    const p = starry(); moon(p, 70, 32, 8); water(p, 56, 70, -0.6); glitter(p, 70, 58); land(p, 68, V, -1); for (const [x, y, s] of [[14, 66, 0.55], [34, 62, 0.4], [86, 66, 0.5]]) { logs(p, x, y + 2, 0.5 * s); fire(p, x, y, s); } logs(p, 52, 88, 1.3); fire(p, 52, 82, 1.15);
    gown(p, 20, 94, 1.65, O, Y, { skin: K, look: 0.8 }); man(p, 86, 94, 1.65, L, { hat: E, beard: W, long: 2.6, look: -0.8, pose: 'fold' }); for (const x of [36, 70]) p.paint(limb(x, 92, 0.6, x, 72, 0.6), L, { tone: 0.6 }).paint(shape([[x, 67], [x + 1.6, 72], [x - 1.6, 72]]), S, { tone: 0.8 }); return p;
  },
  // 새벽의 회의
  rsCouncil() {
    const p = dusk(); landWalls(p, 54, -0.2); land(p, 54, D, -0.5); svy(p, 48, 80, 1.75, { look: 0, right: [7, -20], left: [-4, -10] }); for (const [x, y, s, ink] of [[12, 74, 1.1, O], [28, 70, 1, F], [70, 70, 1, L], [86, 74, 1.1, O]]) rus(p, x, y, s, ink, { look: x < 48 ? 0.8 : -0.8 }); sven(p, 16, 95, 1.6, { look: 0.8 }); for (const [x, ink] of [[84, O]]) rus(p, x, 96, 1.6, ink, { look: -0.8 }); boy(p, 62, 95, 1.2, { look: -0.6, right: [4, -12] }); bridle(p, 68, 80, 0.9); return p;
  },
  // 손바닥을 찍은 맹세의 글과 나누어 주는 곡식
  rsOath() {
    const p = palace({ night: false }); table(p, 48, 86, 44, 13); sheet(p, 48, 70, 30, 12, C); p.paint(ellipse(56, 72, 2.4, 2.4), O, { tone: 0.6, edge: false }); for (const t of [-2.4, -0.8, 0.8, 2.4]) p.paint(limb(56 + t * 0.7, 70.6, 0.5, 56 + t, 67.4, 0.5), O, { tone: 0.6, edge: false });
    svy(p, 82, 92, 1.75, { look: -0.8, left: [-8, -14] }); greek(p, 15, 92, 1.7, C, { hat: I, beard: I, look: 0.8, right: [8, -13] }); for (const [x, y] of [[34, 95], [44, 95.6], [39, 90]]) p.paint(curve([[x - 5, y], [x - 4, y - 7], [x - 1.4, y - 8.6], [x + 1.4, y - 8.6], [x + 4, y - 7], [x + 5, y]]), D, { tone: 0.6 }); return p;
  },
  // 금빛 갑옷의 황제와 노 젓는 공
  rsRower() {
    const p = day(); ridge(p, V, 42, 6, 5, -0.3); water(p, 42, 97, 0.3); glitter(p, 40, 46); hill(p, [[50, 98], [55, 78], [70, 71], [100, 68], [100, 98]], D, 0.1); dromon(p, 50, 49, 0.4, { sail: P }); rider(p, 75, 90, 1.4, Q, W, { hat: Q, run: false, saddle: P, tone: 0.8 }); greek(p, 91, 78, 1, P, { look: -0.8 });
    svy(p, 28, 74, 1.7, { sit: true, look: 0.8, right: [6, -11], left: [2, -10] }); for (const [x, ink] of [[12, C], [44, C]]) person(p, x, 72, 1.3, ink, { sit: true, skin: K, hat: x > 20 ? L : Y, robe: false, look: 0.8, left: [2, -9], right: [5, -10] }); p.paint(limb(37, 64, 0.8, 50, 92, 1), D, { tone: 1 }).paint(ellipse(51.4, 94, 2, 4, -20), D, { tone: 1 }); boat(p, 28, 84, 1.45, { shields: false, tone: 0.5 }); for (const x of [16, 6]) p.paint(limb(x, 78, 0.7, x + 9, 95, 0.9), D, { tone: 0.8 }); return p;
  },
  // 말로 가라는 늙은 장수와 배를 가리키는 공
  rsAdvice() {
    const p = dusk(); water(p, 48, 66, 0.1); for (const [x, y, s] of [[20, 58, 0.7], [44, 56, 0.6]]) boat(p, x, y, s, { sail: C }); reeds(p, 66, 5); land(p, 66, D, -0.3); standing(p, 84, 80, 1.4, H, { saddle: O, mane: B }); sven(p, 64, 95, 1.75, { look: -0.8, right: [6, -13], left: [-5, -10] }); svy(p, 27, 95, 1.8, { look: 0.8, left: [-8, -16], right: [5, -10] }); boy(p, 46, 92, 1.15, { look: 0.8, pose: 'fold' }); bridle(p, 47, 82, 0.8); return p;
  },
  // 얼어붙은 강가의 굶주린 겨울
  rsWinter() {
    const p = gloom(); ridge(p, W, 50, 5, 3, -0.8); land(p, 50, W, -0.5); water(p, 58, 68, -0.5); for (const x of [8, 30, 56, 78]) p.paint(ellipse(x, 62, 9, 2.4), W, { tone: 0.6 }); boat(p, 74, 60, 0.95, { shields: true, tone: -0.2 }); fire(p, 50, 86, 0.75); svy(p, 26, 88, 1.75, { sit: true, look: 0.8, right: [7, -8], left: [-3, -9] }); man(p, 76, 88, 1.7, L, { sit: true, hat: D, look: -0.8, left: [-6, -9], right: [3, -10] }); p.paint(ellipse(64, 82, 3, 1.5), INK.mahogany, { tone: 0.8 }); man(p, 92, 74, 1.1, O, { on: 'fur', cap: A, fur: W, beard: L, look: -0.8 }); flakes(p, 60, 4); return p;
  },
  // 문 옆에 내려놓은 안장
  rsCup() {
    const p = lodge({ night: true }); p.paint(flat(58, 24, 26, 42), N, { tone: 0.6 }).paint(limb(58, 66, 1.6, 58, 24, 1.6), D, { tone: 0.2 }).paint(limb(84, 66, 1.6, 84, 24, 1.6), D, { tone: 0.2 }).paint(limb(58, 24, 1.6, 84, 24, 1.6), D, { tone: 0.3 }); for (const [x, y] of [[64, 32], [72, 38], [78, 30], [68, 46], [80, 48]]) p.paint(ellipse(x, y, 0.6, 0.6), W, { tone: 2 }); saddle(p, 72, 92, 1.7); lamp(p, 8, 90, 26); person(p, 26, 93, 1.75, O, { skin: K, hat: D, robe: true, look: 0.8, pose: 'fold' }); boy(p, 50, 94, 1.45, { look: 0.8, left: [-4, -9], right: [4, -9] }); bridle(p, 56, 81, 0.9); return p;
  },
  // 바위가 잠긴 오늘의 강
  rsToday() {
    const p = day(); ridge(p, V, 44, 5, 7, -0.2); p.paint(flat(4, 38, 40, 12), T, { tone: 0.6, detail: (x) => (mod(x, 6) < 1.4 ? -1.2 : 0.2) }); water(p, 48, 74, 0.5); glitter(p, 66, 50); for (const [x, y, w] of [[28, 60, 8], [50, 66, 10], [74, 58, 7]]) p.paint(ellipse(x, y, w, 2.6), A, { tone: -0.9, edge: false }); hill(p, [[-6, 98], [-4, 78], [30, 71], [70, 72], [101, 78], [101, 98]], V, 0.1); p.paint(shape([[14, 86], [15, 66], [22, 60], [29, 67], [30, 86]], { round: 0.2 }), T, { tone: 0.8 }).paint(flat(18, 70, 8, 8), G, { tone: 0.8 });
    person(p, 54, 95, 1.3, Q, { skin: K, hat: B, robe: false, legs: A, look: 0.8, right: [6, -16], left: [-4, -10] }); for (const d of [-1, 1]) p.paint(limb(54 + d * 5, 66, 1.4, 54 + d * 5.6, 77, 1.1), B, { tone: 0.6 }); person(p, 78, 95, 1.75, N, { skin: K, hat: I, robe: false, legs: I, look: -0.8, left: [-6, -12] }); beardOn(p, 78, 95, 1.75, I, 0.6); return p;
  },
};
