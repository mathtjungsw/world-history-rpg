import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, modern, person, sleeper } from './people.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { ridge, starry } from './scene-parts.js';
import { cloth, day, helmet, land, swordOn, water } from './scenes-charlesbold.js';
import { house, palm, sun, woods } from './scenes-hellas.js';
import { candle } from './scenes-jeanne.js';
import { hall, sheet, table, tentsFar } from './scenes-shapur.js';
import { cannon, cushion, dusk, gloom, turban } from './scenes-suleiman.js';
import { basket, moon } from './scenes-sundiata.js';
import { blueDome, carpet, minaret, mudWall, smoke } from './scenes-timur.js';

// 란지트 싱 편의 배경. 코끼리 위의 아이, 떠내려가는 천막, 바꿔 쓴 터번, 한가운데 놓인 꾸러미, 흰옷에 진주 한 줄을 걸친 늙은 왕은 옛 책에 나온다.
// 손도장 종이를 담은 상자와 빈 의자는 게임용 각색이다. 사람이 죽거나 갇힌 일은 빈자리와 남은 물건으로만 그린다.

const K = INK.khalsa, M = INK.misl, N = INK.nawab, H = INK.pahari, Z = INK.barakzai;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, T = INK.night, F = INK.stone, X = INK.terracotta;
const TAN = INK.tan, DARK = INK.umber;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

// 앞이 뾰족하게 엇갈린 높은 터번
const wrapOn = (p, x, v, s, ink) => p.paint(curve([[x - 4.8 * s, v - 21.4 * s], [x - 4.8 * s, v - 25.4 * s], [x - 2 * s, v - 29.6 * s], [x, v - 30.6 * s], [x + 2 * s, v - 29.6 * s], [x + 4.8 * s, v - 25.4 * s], [x + 4.8 * s, v - 21.4 * s], [x, v - 24.4 * s]]), ink, { tone: 0.6, detail: (a, b) => (mod(b + Math.abs(a - x) * 0.7, 3) === 0 ? -1 : 0.3) });
const beardOn = (p, x, v, s, ink, long = 1) => p.paint(curve([[x - 3.2 * s, v - 19 * s], [x - 2.2 * s, v - 17.6 * s], [x, v - 17 * s], [x + 2.2 * s, v - 17.6 * s], [x + 3.2 * s, v - 19 * s], [x + 2.4 * s, v - 16 * s], [x, v - (15.8 - long) * s], [x - 2.4 * s, v - 16 * s]]), ink, { tone: 0.6 });
const sikh = (p, x, y, s, ink, { wrap = ink, beard = B, long = 1.6, skin = TAN, ...more } = {}) => {
  person(p, x, y, s, ink, { skin, hat: B, robe: true, ...more }); const v = y + (more.sit ? 6.4 : 0) * s;
  if (beard && !more.back) beardOn(p, x, v, s, beard, long); wrapOn(p, x, v, s, wrap);
};
const king = (p, x, y, s, { age = 'adult', ...more } = {}) => {
  sikh(p, x, y, s, age === 'elder' ? W : K, { wrap: age === 'elder' ? W : K, beard: { young: null, adult: INK.hair, elder: W }[age], long: age === 'elder' ? 3.4 : 1.8, ...more });
  if (age !== 'young' && !more.back) { const v = y + (more.sit ? 6.4 : 0) * s; for (let k = -2; k <= 2; k += 1) p.paint(ellipse(x + k * 1.3 * s, v - (11.6 + k * k * 0.5) * s, 0.55 * s, 0.55 * s), age === 'elder' ? E : W, { tone: 1.3 }); }
};
const moslem = (p, x, y, s, ink, more = {}) => turban(p, x, y, s, ink, { cloth: W, cap: ink, beard: B, skin: TAN, ...more });
const folk = (p, x, y, s, ink = C, { wrap = ink, ...more } = {}) => turban(p, x, y, s, ink, { cloth: wrap, cap: wrap, beard: null, skin: DARK, ...more });
const lady = (p, x, y, s, ink, veil = W, more = {}) => cloth(p, x, y, s, ink, veil, B, { skin: TAN, ...more });
// 붉은 군복의 영국 병사와 장교
const redcoat = (p, x, y, s, more = {}) => { modern(p, x, y, s, R, { skin: INK.pale, hat: B, ...more }); if (!more.back) for (const d of [-1, 1]) p.paint(limb(x - d * 3 * s, y - 15.4 * s, 0.5 * s, x + d * 3 * s, y - 7 * s, 0.5 * s), W, { tone: 1 }); };
const clerk = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { wrap: R, ...more });
const mashki = (p, x, y, s, more = {}) => { folk(p, x, y, s, A, more); p.paint(ellipse(x - 5.4 * s, y - 10 * s, 3.2 * s, 5 * s, 14), L, { tone: 0.4 }); };

// ---- 물건과 집

const brick = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = X } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: (u, v) => (mod(v - y, 3) === 0 || mod(u + mod((v - y) / 3, 2) * 3, 6) === 0 ? -0.6 : 0.2) });
  for (let x = from; x < to; x += 5) p.paint(curve([[x, y - h], [x, y - h - 2.4], [x + 1.8, y - h - 4], [x + 3.6, y - h - 2.4], [x + 3.6, y - h]]), ink, { tone: tone + 0.3 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.4, detail: (u, v) => (mod(v - y, 3) === 0 ? -0.6 : 0.2) }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(ellipse(q + 1.5, y - k, 1.6, 2.4), ink, { tone: tone + 0.6 }); }
  if (gate !== null) p.paint(curve([[gate - 7, y], [gate - 7, y - h * 0.55], [gate, y - h * 0.9], [gate + 7, y - h * 0.55], [gate + 7, y]]), B, { tone: tone - 0.1 });
};
// 금빛 지붕의 성전
const shrine = (p, x, y, s, ink = G) => {
  p.paint(flat(x - 15 * s, y - 14 * s, 30 * s, 14 * s), ink, { tone: 0.5, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.5 : 0.2) }); for (const d of [-9, 0, 9]) p.paint(curve([[x + (d - 2.6) * s, y], [x + (d - 2.6) * s, y - 6 * s], [x + d * s, y - 9.6 * s], [x + (d + 2.6) * s, y - 6 * s], [x + (d + 2.6) * s, y]]), L, { tone: -0.4 });
  p.paint(flat(x - 11 * s, y - 20 * s, 22 * s, 6 * s), ink, { tone: 0.8 }); for (const [d, r] of [[-13, 2.8], [13, 2.8], [0, 7]]) p.paint(curve([[x + (d - r) * s, y - (d ? 14 : 20) * s], [x + (d - r * 1.1) * s, y - ((d ? 14 : 20) + r) * s], [x + d * s, y - ((d ? 14 : 20) + r * 2) * s], [x + (d + r * 1.1) * s, y - ((d ? 14 : 20) + r) * s], [x + (d + r) * s, y - (d ? 14 : 20) * s]]), ink, { tone: 1 });
};
const palmMark = (p, x, y, s, ink = K) => { p.paint(ellipse(x, y, 2.4 * s, 2.4 * s), ink, { tone: 0.6 }); for (const [a, b] of [[-3.6, -2.6], [-2, -5.2], [0.2, -6], [2.2, -5], [4, -1.6]]) p.paint(limb(x, y - 0.4 * s, 0.85 * s, x + a * s, y + b * s, 0.75 * s), ink, { tone: 0.7 }); };
const tentOf = (p, x, y, s, ink) => { p.paint(shape([[x - 15 * s, y], [x - 12 * s, y - 11 * s], [x, y - 21 * s], [x + 12 * s, y - 11 * s], [x + 15 * s, y]], { round: 0.04 }), ink, { tone: 0.4, detail: (u) => (mod((u - x) / s, 6) < 1 ? -0.9 : 0.2) }).paint(shape([[x - 4 * s, y], [x, y - 14 * s], [x + 4 * s, y]], { round: 0 }), B, { tone: 0 }); };
const wheelGun = (p, x, y, s, side = 1) => cannon(p, x, y, s, side, 0.5);
const chairOf = (p, x, y, s, ink = R) => { p.paint(flat(x - 7 * s, y - 24 * s, 14 * s, 16 * s), L, { tone: 0.6 }).paint(flat(x - 5.4 * s, y - 22 * s, 10.8 * s, 12 * s), ink, { tone: 0.6 }).paint(flat(x - 8 * s, y - 10 * s, 16 * s, 4 * s), ink, { tone: 0.9 }); for (const d of [-7, 7]) p.paint(limb(x + d * s, y - 7 * s, 0.9 * s, x + d * s, y, 0.9 * s), L, { tone: 0.5 }); };
const boxOf = (p, x, y, s) => { p.paint(flat(x - 9 * s, y - 8 * s, 18 * s, 8 * s), L, { tone: 0.5 }).paint(flat(x - 9 * s, y - 5 * s, 18 * s, 1.2 * s), G, { tone: 0.9 }); for (const [d, t] of [[-5, -6], [0, 0], [5, 7]]) { p.paint(shape([[x + (d - 3) * s, y - 8 * s], [x + (d - 3 + t * 0.2) * s, y - 14 * s], [x + (d + 3 + t * 0.2) * s, y - 14 * s], [x + (d + 3) * s, y - 8 * s]], { round: 0 }), C, { tone: 0.8 }); palmMark(p, x + (d + t * 0.12) * s, y - 10 * s, 0.5 * s); } };
const litterOf = (p, x, y, s, ink) => { p.paint(limb(x - 18 * s, y - 14 * s, 0.8 * s, x + 18 * s, y - 14 * s, 0.8 * s), L, { tone: 0.7 }).paint(shape([[x - 10 * s, y - 15 * s], [x + 10 * s, y - 15 * s], [x + 9 * s, y - 2 * s], [x - 9 * s, y - 2 * s]], { round: 0.15 }), ink, { tone: 0.4, detail: (u) => (mod((u - x) / s, 4) === 0 ? -0.9 : 0.2) }).paint(curve([[x - 11 * s, y - 14 * s], [x - 7 * s, y - 19 * s], [x, y - 21 * s], [x + 7 * s, y - 19 * s], [x + 11 * s, y - 14 * s]]), ink, { tone: 0.9 }); };
const court = (rug, more = {}) => { const p = hall(48, 44, { rug, ink: C, ...more }); return p; };
const rainOn = (p) => { for (let k = 0; k < 44; k += 1) { const x = mod(k * 37, 97), y = mod(k * 53, 90); p.paint(limb(x, y, 0.25, x - 2, y + 6, 0.25), A, { tone: 1.2, edge: false }); } };

export const RANJIT = {
  // 코끼리 등에 나란히 탄 아버지와 아이
  rsElephant() {
    const p = day(); ridge(p, V, 44, 7, 5, 0); mudWall(p, 48, 12, { from: 50, tone: 0.2, towers: [58, 78, 94] }); land(p, 48, D, 0.1); woods(p, [[6, 52, 0.8]]); elephant(p, 40, 90, 1.7, { cloth: K }); sikh(p, 46, 50, 1.05, R, { sit: true, look: 0.8 }); king(p, 33, 51, 0.8, { age: 'young', sit: true, look: 0.8 }); moslem(p, 82, 95, 1.5, N, { look: -0.8, pose: 'raise' }); return p;
  },
  // 고개를 돌린 코끼리와 빈 등자리
  rsFever() {
    const p = dusk(); ridge(p, H, 46, 8, 3, -0.4); land(p, 50, D, -0.4); for (let k = 0; k < 8; k += 1) sikh(p, 8 + k * 7, 60 + mod(k * 3, 5), 0.75, [M, C, H, K][k % 4], { back: true, stride: 1 }); elephant(p, 78, 74, 1, { cloth: K }); lady(p, 58, 95, 1.75, R, W, { look: -0.8 }); king(p, 32, 95, 1.45, { age: 'young', look: 0.8, pose: 'down' }); helmet(p, 14, 94, 1.1); return p;
  },
  // 떠내려가는 천막과 나룻배
  rsFlood() {
    const p = gloom(); ridge(p, V, 40, 6, 6, -0.3); water(p, 40, 97, -0.1, H); for (const [x, y, s, c] of [[16, 58, 0.55, C], [80, 54, 0.45, M], [64, 66, 0.5, K]]) { tentOf(p, x, y, s, c); p.paint(ellipse(x, y, 11 * s * 1.4, 2), H, { tone: 0.5 }); } camel(p, 34, 60, 0.7); p.paint(flat(20, 56, 28, 6), H, { tone: 0.2 }); p.paint(curve([[10, 82], [22, 90], [68, 90], [84, 80], [76, 96], [20, 96]]), L, { tone: 0.4 }); lady(p, 32, 90, 1.35, R, W, { look: 0.6 }); king(p, 50, 90, 1.2, { age: 'young', look: 0.8 }); folk(p, 70, 88, 1.3, C, { look: -0.8 }); p.paint(limb(77, 58, 0.8, 84, 95, 0.8), L, { tone: 0.8 }); p.paint(flat(8, 93, 80, 4), H, { tone: 0.3 }); return p;
  },
  // 강바닥에서 대포를 끌어 올리는 소들
  rsGuns() {
    const p = day(); ridge(p, H, 38, 14, 4, 0); water(p, 42, 66, 0); land(p, 64, D, 0.1); for (const x of [14, 30, 80]) p.paint(limb(x, 52, 1.6, x + 9, 49, 1.3), G, { tone: 0.6 }).paint(ellipse(x + 3, 53, 8, 1.4), A, { tone: 0.6 }); wheelGun(p, 60, 74, 1); p.paint(limb(47, 76, 0.7, 32, 79, 0.7), D, { tone: 0.7 }); ox(p, 24, 88, 1.1, C); ox(p, 12, 94, 1.1, H); king(p, 56, 95, 1.5, { age: 'young', look: 0.8, pose: 'point' }); folk(p, 78, 95, 1.6, D, { look: -0.8, pose: 'open' }); return p;
  },
  // 닫힌 가게와 열리기 시작한 창문
  rsShops() {
    const p = day(1.1); brick(p, 34, 14, { tone: 0.2, towers: [[14, 12, 22], [84, 12, 22]], gate: 48 }); land(p, 34, D, 0.2); for (const [x, c, open] of [[0, X, 0], [25, D, 1], [55, D, 0], [79, X, 1]]) { p.paint(flat(x, 30, 19, 36), c, { tone: 0.2 }).paint(flat(x + 3, 46, 13, 20), open ? B : L, { tone: open ? 0.2 : 0.5, detail: (u) => (!open && mod(u, 3) === 0 ? -0.9 : 0.2) }).paint(shape([[x - 1, 42], [x + 20, 42], [x + 22, 48], [x - 3, 48]], { round: 0 }), open ? K : L, { tone: 0.6 }).paint(flat(x + 6, 33, 6, 6), open ? Q : L, { tone: 0.6 }); }
    folk(p, 22, 94, 1.65, I, { wrap: V, look: 0.8, pose: 'open' }); king(p, 50, 95, 1.55, { age: 'young', look: -0.8 }); moslem(p, 78, 94, 1.65, C, { look: -0.8, beard: E }); for (const k of [0, 1, 2]) p.paint(limb(6 + k * 3, 92, 0.8, 16 + k * 3, 72, 0.8), I, { tone: 0.8 }); return p;
  },
  // 쌓인 새 동전과 붉은 이마 표시
  rsCoin() {
    const p = court(R); cushion(p, 48, 66, 18, K); king(p, 48, 62, 1.5, { sit: true, look: -0.3 }); p.paint(ellipse(47.6, 38.6, 0.8, 1.2), R, { tone: 1, edge: false }); table(p, 48, 90, 40, 13); for (let k = 0; k < 11; k += 1) p.paint(ellipse(32 + k * 3.2, 75 - mod(k * 2, 3), 2.6, 1.2), E, { tone: 1 + (k % 2) * 0.4 }); clerk(p, 14, 94, 1.7, { look: 0.8, right: [7, -13] }); mashki(p, 84, 94, 1.65, { look: -0.8, left: [-7, -12] }); return p;
  },
  // 상 위의 꺼진 촛불과 안으로 들어온 군사들
  rsCondole() {
    const p = court(M, { night: true, tone: -0.5 }); carpet(p, 74, 36, T); lady(p, 30, 92, 1.7, T, W, { look: 0.8 }); candle(p, 48, 80); candle(p, 56, 82); for (const x of [78, 90]) sikh(p, x, 74, 1.15, K, { look: -0.8 }); king(p, 66, 95, 1.65, { look: -0.8, pose: 'down' }); clerk(p, 88, 96, 1.5, { look: -0.8, pose: 'down' }); sheet(p, 80, 88, 7, 6); return p;
  },
  // 바꿔 쓴 두 터번
  rsTurban() {
    const p = day(1); water(p, 48, 66, 0.3); shrine(p, 48, 48, 1, W); land(p, 64, C, 0.2); woods(p, [[6, 48, 0.8], [92, 48, 0.8]]);
    sikh(p, 32, 94, 1.85, K, { wrap: A, look: 0.8, beard: INK.hair, right: [8, -14] }); sikh(p, 64, 94, 1.85, A, { wrap: K, look: -0.8, left: [-8, -14] }); clerk(p, 88, 95, 1.4, { look: -0.8 }); sheet(p, 84, 78, 8, 7); return p;
  },
  // 맑아진 연못과 무거운 대포
  rsPond() {
    const p = day(); water(p, 44, 70, 0.4); shrine(p, 34, 46, 1.1, G); for (let k = 0; k < 4; k += 1) p.paint(ellipse(34, 52 + k * 4, 14 - k * 2, 1), G, { tone: 1, edge: false }); land(p, 68, C, 0.1); king(p, 34, 84, 1.45, { back: true }); wheelGun(p, 74, 80, 1.25); ox(p, 88, 95, 1, C); folk(p, 60, 96, 1.5, D, { look: 0.8, pose: 'open' }); lady(p, 10, 96, 1.4, M, C, { look: 0.8 }); folk(p, 19, 96, 0.9, M, { look: 0.8 }); return p;
  },
  // 강 양쪽의 두 군대와 표범
  rsGuests() {
    const p = day(); tentsFar(p, [8, 26], 44, 0.7, Q); tentsFar(p, [70, 90], 44, 0.7, W); land(p, 42, V, 0.1); water(p, 50, 60, 0.3); land(p, 68, D, 0.1); king(p, 24, 94, 1.75, { look: 0.8, pose: 'fold' }); sikh(p, 48, 94, 1.75, A, { look: -0.6, pose: 'open' }); redcoat(p, 86, 92, 1.55, { look: -0.8 });
    p.paint(ellipse(68, 88, 8, 3.6), Q, { tone: 0.8 }).paint(ellipse(60, 84, 3.4, 3), Q, { tone: 1 }).paint(limb(76, 87, 1, 80, 78, 0.8), Q, { tone: 0.8 }); for (const x of [63, 66, 70, 73]) p.paint(limb(x, 90, 1, x, 95, 0.9), Q, { tone: 0.6 }); for (let k = 0; k < 8; k += 1) p.paint(ellipse(63 + mod(k * 5, 13), 86 + mod(k * 3, 4), 0.8, 0.7), B, { tone: 0.4, edge: false }); return p;
  },
  // 사프란 그릇과 손도장이 찍힌 종이
  rsPalm() {
    const p = court(K); clerk(p, 48, 72, 1.35, { look: 0.2 }); table(p, 48, 92, 58, 16); p.paint(shape([[36, 66], [60, 66], [64, 78], [32, 78]], { round: 0.02 }), C, { tone: 1 }); palmMark(p, 48, 74, 1.15); p.paint(ellipse(72, 75, 5.6, 2.2), G, { tone: 0.8 }).paint(ellipse(72, 74.4, 4.4, 1.5), K, { tone: 0.8 }); king(p, 14, 95, 1.75, { look: 0.8, right: [8, -15] }); sikh(p, 84, 95, 1.75, M, { look: -0.8, pose: 'fold' }); return p;
  },
  // 주인 없는 말과 물 한 그릇
  rsKalian() {
    const p = dusk(); ridge(p, H, 44, 16, 8, -0.3); mudWall(p, 54, 18, { from: 30, tone: -0.2, towers: [40, 90] }); p.paint(curve([[58, 54], [58, 42], [66, 36], [74, 42], [74, 54]]), B, { tone: 0 }); land(p, 54, D, -0.3); standing(p, 66, 82, 1.25, INK.horse, { saddle: R }); wrapOn(p, 45, 129, 1.65, R); swordOn(p, 58, 94, 0.9); king(p, 24, 94, 1.75, { look: 0.8, pose: 'down' }); mashki(p, 86, 95, 1.5, { look: -0.8, pose: 'down' }); p.paint(ellipse(33, 94, 3, 1.4), G, { tone: 0.9 }); return p;
  },
  // 붉은 줄과 몰려오는 푸른 터번
  rsLine() {
    const p = day(); brick(p, 40, 12, { towers: [[10, 10, 19], [88, 10, 19]] }); land(p, 40, D, 0.1); for (let k = 0; k < 9; k += 1) redcoat(p, 58 + k * 4.6, 60 + (k % 2), 0.85, { look: -0.8 }); for (let k = 0; k < 9; k += 1) { p.paint(limb(56 + k * 4.6, 52, 0.4, 53 + k * 4.6, 44, 0.3), I, { tone: 0.8 }); } for (let k = 0; k < 12; k += 1) sikh(p, 4 + mod(k * 11, 34), 54 + Math.floor(k / 3) * 4, 0.85, T, { look: 0.8, pose: 'raise' });
    king(p, 46, 94, 1.75, { look: 0.6, pose: 'raise' }); p.paint(curve([[56, 62], [66, 58], [72, 63], [80, 59], [79, 63], [71, 67], [65, 62], [57, 66]]), K, { tone: 0.9 }); sikh(p, 18, 95, 1.75, T, { look: 0.8, pose: 'fold', long: 2.6 }); clerk(p, 84, 95, 1.5, { look: -0.8 }); return p;
  },
  // 궁궐 문 앞에 앉은 두 사람과 식은 밥
  rsHunger() {
    const p = gloom(); brick(p, 60, 36, { tone: 0, towers: [[8, 14, 44], [88, 14, 44]], gate: 48 }); land(p, 60, F, 0); sikh(p, 34, 84, 1.6, C, { wrap: W, beard: W, long: 3, sit: true, look: 0.4 }); sikh(p, 60, 84, 1.6, M, { wrap: C, beard: E, long: 2.8, sit: true, look: -0.4 }); for (const x of [40, 56]) p.paint(ellipse(x, 93, 4.4, 1.8), G, { tone: 0.8 }).paint(ellipse(x, 91.8, 3, 1.4), W, { tone: 0.6 }); king(p, 48, 57, 0.95, { look: 0, pose: 'down' }); for (const [x, y] of [[6, 82], [14, 90], [84, 84], [92, 92]]) folk(p, x, y, 1.1, [D, A, C, H][x % 4], { look: x < 48 ? 0.8 : -0.8, pose: 'down' }); return p;
  },
  // 성벽과 큰 대포를 구경하는 손님
  rsTour() {
    const p = day(1.1); brick(p, 58, 30, { tone: 0.3, towers: [[14, 16, 40], [54, 16, 40], [92, 14, 40]] }); land(p, 58, D, 0.2); for (let k = 0; k < 6; k += 1) sikh(p, 60 + k * 6, 72, 0.9, R, { look: -0.4, robe: false }); wheelGun(p, 18, 82, 1.2); king(p, 40, 94, 1.75, { look: 0.8, pose: 'point' }); redcoat(p, 64, 94, 1.75, { look: -0.8, hat: E }); folk(p, 86, 95, 1.65, C, { wrap: W, beard: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 마주 앉은 두 사람 사이의 꾸러미
  rsDiamond() {
    const p = court(Z, { tone: -0.2 }); carpet(p, 70, 40, Z); king(p, 20, 80, 1.75, { sit: true, look: 0.8 }); moslem(p, 76, 80, 1.75, Z, { sit: true, lift: 6.4, look: -0.8, beard: B, long: 1.6 }); p.paint(curve([[39, 88], [44, 83], [52, 83], [57, 88], [48, 91]]), R, { tone: 0.6 }).paint(ellipse(48, 82.4, 4.2, 3.2), W, { tone: 1.6 }).paint(ellipse(47, 81.4, 1.6, 1.2), A, { tone: 1.6, edge: false }); for (const [a, b] of [[0, -9], [-8, -6], [8, -6]]) p.paint(limb(48 + a * 0.6, 82 + b * 0.6, 0.4, 48 + a, 82 + b, 0.3), Q, { tone: 1.6, edge: false }); clerk(p, 6, 70, 1.05, { look: 0.8 }); folk(p, 92, 70, 1.05, C, { look: -0.8 }); return p;
  },
  // 비워 둔 의자
  rsChair() {
    const p = court(K, { night: true }); chairOf(p, 60, 84, 1.7, C); p.paint(curve([[52, 63], [56, 58], [64, 58], [68, 63], [60, 66]]), W, { tone: 0.8 }); king(p, 28, 94, 1.75, { look: 0.8, pose: 'down' }); clerk(p, 86, 95, 1.6, { look: -0.8, pose: 'fold' }); candle(p, 44, 72); return p;
  },
  // 초록 겉옷이 놓인 무덤 앞과 먼 도시의 연기
  rsGreen() {
    const p = dusk(); brick(p, 50, 14, { tone: -0.3, towers: [[8, 10, 20], [90, 10, 20]] }); blueDome(p, 48, 48, 1.3, { base: X, ink: W }); smoke(p, 20, 36, 0.8); smoke(p, 78, 38, 0.7); land(p, 50, D, -0.3); p.paint(curve([[36, 78], [40, 72], [56, 72], [60, 78], [54, 84], [42, 84]]), N, { tone: 0.7 }); swordOn(p, 48, 88, 1); king(p, 18, 95, 1.7, { look: 0.8, pose: 'down' }); moslem(p, 80, 95, 1.7, C, { beard: E, look: -0.8, pose: 'down' }); return p;
  },
  // 덮개를 씌운 가마와 뒤따르는 기병
  rsLitter() {
    const p = starry(); moon(p, 80, 14, 5); ridge(p, T, 44, 7, 7, 0.2); land(p, 46, V, -0.9); tentsFar(p, [8, 24], 48, 0.7, K); litterOf(p, 60, 74, 1.4, R); for (const x of [34, 86]) folk(p, x, 78, 1.1, D, { look: 0.8 }); lady(p, 70, 95, 1.7, R, W, { look: -0.8 }); king(p, 28, 95, 1.7, { look: 0.8, pose: 'down' }); sikh(p, 8, 94, 1.4, H, { wrap: Q, look: 0.8 }); clerk(p, 90, 96, 1.4, { look: -0.8 }); return p;
  },
  // 읽지 못하는 편지
  rsFrench() {
    const p = court(R); modern(p, 58, 82, 1.6, T, { skin: INK.pale, hat: I, look: -0.6 }); table(p, 60, 92, 48, 16); sheet(p, 48, 74, 14, 9); for (let k = 0; k < 3; k += 1) p.paint(limb(43, 71 + k * 2.4, 0.4, 53, 70.6 + k * 2.4, 0.4), T, { tone: 0.4 }); king(p, 20, 94, 1.75, { look: 0.8, right: [9, -16] }); modern(p, 84, 94, 1.7, M, { skin: INK.skin, hat: B, look: -0.8, left: [-7, -13] }); return p;
  },
  // 산속의 별장과 고개 숙인 사절
  rsShine() {
    const p = day(1); ridge(p, INK.far, 40, 26, 4, 0.5); ridge(p, V, 52, 14, 9, 0); woods(p, [[8, 58, 1.2], [90, 58, 1.2], [22, 56, 0.9]]); house(p, 62, 56, 1.1, 0.3); land(p, 56, V, 0.2); moslem(p, 34, 94, 1.8, C, { beard: E, long: 2, look: 0.8, pose: 'open' }); redcoat(p, 66, 94, 1.75, { look: -0.8, hat: INK.ginger }); sun(p, 34, 14, 6); return p;
  },
  // 자루가 쌓인 곳간 앞의 긴 줄
  rsGrain() {
    const p = gloom(); brick(p, 56, 26, { tone: 0.1, towers: [[8, 14, 34], [90, 14, 34]], gate: 26 }); land(p, 56, D, -0.1); for (const [x, y] of [[14, 74], [24, 74], [19, 67], [34, 76]]) p.paint(curve([[x - 6, y], [x - 5, y - 8], [x, y - 10], [x + 5, y - 8], [x + 6, y]]), C, { tone: 0.3 }); for (let k = 0; k < 8; k += 1) folk(p, 50 + k * 6.6, 66 + (k % 2) * 3, 1, [H, D, C, I][k % 4], { look: -0.8, pose: 'down', wrap: [C, H, D][k % 3] }); basket(p, 40, 90, 1.3, D); king(p, 20, 95, 1.7, { age: 'elder', look: 0.8 }); mashki(p, 58, 95, 1.6, { look: 0.8, right: [7, -12] }); lady(p, 82, 95, 1.6, H, C, { look: -0.8 }); return p;
  },
  // 금 의자에 책상다리를 한 늙은 왕
  rsQuestions() {
    const p = court(K, { tone: 0.3 }); p.paint(curve([[28, 78], [24, 58], [34, 66], [62, 66], [72, 58], [68, 78]]), G, { tone: 0.8 }); cushion(p, 48, 72, 16, R); king(p, 48, 66, 1.75, { age: 'elder', sit: true, look: 0.8, pose: 'open' }); p.paint(ellipse(38.6, 59, 1.6, 1.4), W, { tone: 1.8 }); redcoat(p, 82, 94, 1.7, { look: -0.8, hat: INK.ginger, pose: 'down' }); mashki(p, 13, 95, 1.6, { look: 0.8, right: [7, -12] }); p.paint(ellipse(25, 76, 2.4, 1.2), G, { tone: 1 }); return p;
  },
  // 침대 곁의 상자와 빈 종이
  rsBlank() {
    const p = court(null, { night: true, tone: -0.2 }); p.paint(flat(26, 74, 56, 8), L, { tone: 0.5 }).paint(flat(27, 68, 54, 7), R, { tone: 0.6 }).paint(flat(27, 65, 13, 5), W, { tone: 0.8 }); p.paint(curve([[36, 70], [44, 62], [62, 61], [78, 65], [81, 72], [36, 72]]), W, { tone: 0.3 }); sleeper(p, 34, 62, 5.4, { skin: TAN, hat: W, beard: W }); candle(p, 88, 68); clerk(p, 16, 95, 1.7, { look: 0.8, right: [8, -14] }); boxOf(p, 44, 95, 1.2); sheet(p, 68, 90, 13, 11); palmMark(p, 68, 92.4, 1); return p;
  },
  // 오늘의 무덤과 사원, 박물관 앞의 대포
  rsToday() {
    const p = day(1.1); sun(p, 82, 14, 5); minaret(p, 12, 56, 34, 2.4, 0.2); minaret(p, 36, 56, 34, 2.4, 0.2); blueDome(p, 24, 56, 1.1, { ink: W, base: X }); shrine(p, 66, 56, 1.15, W); brick(p, 62, 7, { tone: 0.3 }); land(p, 62, V, 0.2); p.paint(flat(26, 84, 40, 6), F, { tone: 0.5 }); wheelGun(p, 46, 84, 1.3); modern(p, 14, 94, 1.5, A, { skin: TAN, hat: B, look: 0.8 }); folk(p, 76, 95, 1.05, R, { look: -0.8, pose: 'raise' }); lady(p, 88, 95, 1.5, Q, C, { look: -0.8 }); palm(p, 92, 60, 0.7); return p;
  },
};
