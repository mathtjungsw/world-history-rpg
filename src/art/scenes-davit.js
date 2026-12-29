import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { modern, person } from './people.js';
import { cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { flakes, flame, ridge, starry } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { boy, cloth, coffer, day, folded, helmet, land, man, pale, snowland, tent, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { candle, hall, keep, room, sheep } from './scenes-jeanne.js';
import { table, tentsFar } from './scenes-shapur.js';
import { dusk, gloom, turban } from './scenes-suleiman.js';
import { kettledrum } from './scenes-timur.js';

// 다비트 4세 편의 배경. 책을 실은 낙타와 책 끝의 스물네 표, 금화 자루, 나무 위에서 부르는 사람, 앓는 이의 이불, 가슴의 금 천사상은 전기에 나온다.
// 왕관 안쪽의 헝겊과 낙타의 이름, 밤에 손을 씻는 모습은 게임용 각색이다. 사람이 다치거나 죽은 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, T = INK.stone, A = INK.water;
const K = INK.georgia, F = INK.tiflis, SKIN = INK.skin;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const bricks = (u, v) => (mod(v, 6) === 0 || mod(u + (mod(v, 12) < 6 ? 0 : 5), 11) === 0 ? -0.9 : 0.1);

// ---- 물건

// 펼친 책. marks만큼 짧은 표가 보인다
const psalter = (p, x, y, s = 1, marks = 5) => {
  p.paint(shape([[x - 9 * s, y - 4 * s], [x, y - 2 * s], [x + 9 * s, y - 4 * s], [x + 9 * s, y + 4 * s], [x, y + 6 * s], [x - 9 * s, y + 4 * s]], { round: 0.1 }), K, { tone: 0.5 });
  p.paint(shape([[x - 8 * s, y - 5 * s], [x - 0.5 * s, y - 3 * s], [x - 0.5 * s, y + 4.4 * s], [x - 8 * s, y + 2.6 * s]], { round: 0.05 }), C, { tone: 0.9 }).paint(shape([[x + 0.5 * s, y - 3 * s], [x + 8 * s, y - 5 * s], [x + 8 * s, y + 2.6 * s], [x + 0.5 * s, y + 4.4 * s]], { round: 0.05 }), C, { tone: 1.2 });
  for (let k = 0; k < 3; k += 1) p.paint(limb(x - 6.6 * s, y - 2.8 * s + k * 2 * s, 0.35 * s, x - 2 * s, y - 1.6 * s + k * 2 * s, 0.35 * s), L, { tone: 0.6, edge: false });
  for (let k = 0; k < marks; k += 1) p.paint(limb(x + (1.8 + k * 1.2) * s, y - 1.8 * s, 0.35 * s, x + (1.8 + k * 1.2) * s, y + 0.8 * s, 0.35 * s), R, { tone: 0.8, edge: false });
};
const shut = (p, x, y, s = 1, ink = R) => p.paint(flat(x - 6 * s, y - 3 * s, 12 * s, 3 * s), ink, { tone: 0.6 }).paint(flat(x - 5 * s, y - 2.2 * s, 11.4 * s, 1.4 * s), C, { tone: 0.9 });
const pile = (p, x, y, s, n = 4) => { for (let k = 0; k < n; k += 1) shut(p, x + (k % 2 ? 1 : -0.6) * s, y - k * 3.2 * s, s, [R, V, A, Y, N][k % 5]); };
// 책 상자를 실은 낙타 각주
const footnote = (p, x, y, s) => { camel(p, x, y, s, { load: K }); };
// 조지아 교회. 원뿔 지붕을 인 둥근 탑
const church = (p, x, y, s, { roof = V, moon = false, ink = C, half = false } = {}) => {
  p.paint(flat(x - 15 * s, y - 17 * s, 30 * s, 17 * s), ink, { tone: 0.3, detail: bricks }).paint(shape([[x - 17 * s, y - 16 * s], [x, y - 25 * s], [x + 17 * s, y - 16 * s]], { round: 0 }), roof, { tone: 0.4 });
  p.paint(shape([[x - 3 * s, y], [x - 3 * s, y - 7 * s], [x, y - 10 * s], [x + 3 * s, y - 7 * s], [x + 3 * s, y]], { round: 0.2 }), B, { tone: 0.3 });
  for (const d of [-9, 9]) p.paint(limb(x + d * s, y - 6 * s, 1.1 * s, x + d * s, y - 11 * s, 1.1 * s), B, { tone: 0.4 });
  p.paint(flat(x - 6 * s, y - 35 * s, 12 * s, 14 * s), ink, { tone: 0.6 }); for (const d of [-3.4, 0, 3.4]) p.paint(limb(x + d * s, y - 25 * s, 0.7 * s, x + d * s, y - 31 * s, 0.7 * s), B, { tone: 0.4 });
  if (half) { for (const d of [-9, 9]) p.paint(limb(x + d * s, y - 17 * s, 0.7, x + d * s, y - 44 * s, 0.7), L, { tone: 0.6 }); for (const h of [24, 33, 42]) p.paint(limb(x - 11 * s, y - h * s, 0.7, x + 11 * s, y - h * s, 0.7), L, { tone: 0.8 }); return; }
  p.paint(shape([[x - 7.6 * s, y - 34 * s], [x, y - 49 * s], [x + 7.6 * s, y - 34 * s]], { round: 0 }), roof, { tone: 0.6 });
  if (moon) p.paint(curve([[x - 3 * s, y - 55 * s], [x - 1.6 * s, y - 51.6 * s], [x + 1.6 * s, y - 51.6 * s], [x + 3 * s, y - 55 * s], [x + 1.2 * s, y - 53 * s], [x - 1.2 * s, y - 53 * s]]), Q, { tone: 1.2 });
  else p.paint(limb(x, y - 48 * s, 0.7 * s, x, y - 55 * s, 0.7 * s), G, { tone: 1 }).paint(limb(x - 2 * s, y - 52.6 * s, 0.7 * s, x + 2 * s, y - 52.6 * s, 0.7 * s), G, { tone: 1 });
};
const banner = (p, x, y, h, ink = K) => p.paint(limb(x, y, 0.8, x, y - h, 0.7), L, { tone: 0.6 }).paint(shape([[x + 1, y - h + 1], [x + 16, y - h + 3], [x + 12, y - h + 7], [x + 16, y - h + 12], [x + 1, y - h + 12]], { round: 0.05 }), ink, { tone: 0.8 });
const window = (p, x, y, w, h, ink = INK.far, tone = 1.6) => p.paint(flat(x, y, w, h), ink, { tone }).paint(flat(x - 2, y + h, w + 4, 4), T, { tone: 0.6 }).paint(flat(x - 2, y - 3, w + 4, 4), L, { tone: 0.6 });
const coin = (p, x, y, s = 1) => p.paint(ellipse(x, y, 1.7 * s, 1.3 * s), Q, { tone: 1.4 });
const bag = (p, x, y, s = 1) => p.paint(curve([[x - 5 * s, y], [x - 5.6 * s, y - 5 * s], [x - 2 * s, y - 8 * s], [x - 3 * s, y - 11 * s], [x + 3 * s, y - 11 * s], [x + 2 * s, y - 8 * s], [x + 5.6 * s, y - 5 * s], [x + 5 * s, y]]), L, { tone: 0.8 }).paint(limb(x - 2.6 * s, y - 8 * s, 0.7 * s, x + 2.6 * s, y - 8 * s, 0.7 * s), R, { tone: 0.9 });
const letters = (p, x, y, s, n) => { for (let k = 0; k < n; k += 1) folded(p, x + (mod(k * 5, 7) - 3) * s, y - k * 1.7 * s, 0.9 * s, 0.6 + (k % 3) * 0.3); };
const basin = (p, x, y, s = 1) => p.paint(curve([[x - 9 * s, y - 5 * s], [x + 9 * s, y - 5 * s], [x + 6 * s, y], [x - 6 * s, y]]), G, { tone: 0.6 }).paint(ellipse(x, y - 5 * s, 9 * s, 2.2 * s), A, { tone: 0.9 });
const ruin = (p, x, y, s) => p.paint(shape([[x - 9 * s, y], [x - 9 * s, y - 11 * s], [x - 5 * s, y - 14 * s], [x - 3 * s, y - 8 * s], [x + 2 * s, y - 10 * s], [x + 4 * s, y - 5 * s], [x + 9 * s, y - 6 * s], [x + 9 * s, y]], { round: 0 }), T, { tone: 0.2, detail: bricks });

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 붉은 옷에 금빛 띠를 두른 왕
const king = (p, x, y, s, { age = 'adult', bare = false, plainWear = null, ...more } = {}) => {
  const v = lifted(y, s, more), hair = age === 'elder' ? E : B;
  person(p, x, y, s, plainWear ?? K, { skin: SKIN, hat: hair, robe: true, ...more });
  if (!plainWear) p.paint(limb(x, v - 14.6 * s, 1.1 * s, x, y - 2 * s, 1.2 * s), G, { tone: 0.9, edge: false, detail: (a, b) => (mod(b, 4) < 1 ? -0.9 : 0.2) }).paint(limb(x - 3.4 * s, v - 14.4 * s, 0.9 * s, x + 3.4 * s, v - 14.4 * s, 0.9 * s), G, { tone: 1, edge: false });
  if (!bare) { p.paint(curve([[x - 4.2 * s, v - 22.4 * s], [x - 3.6 * s, v - 25.4 * s], [x, v - 27 * s], [x + 3.6 * s, v - 25.4 * s], [x + 4.2 * s, v - 22.4 * s]]), G, { tone: 1.1 }).paint(ellipse(x, v - 23.6 * s, 0.8 * s, 0.8 * s), R, { tone: 1, edge: false }); if (!more.back) for (const d of [-4.4, 4.4]) for (let k = 0; k < 3; k += 1) p.paint(ellipse(x + d * s, v - (21.4 - k * 1.5) * s, 0.6 * s, 0.6 * s), W, { tone: 1.3, edge: false }); }
  if (more.back || age === 'young') return;
  p.paint(curve([[x - 2.5 * s, v - 18.8 * s], [x + 2.5 * s, v - 18.8 * s], [x + 1.7 * s, v - 14.8 * s], [x, v - 13.6 * s], [x - 1.7 * s, v - 14.8 * s]]), hair, { tone: 0.6 });
};
// 모자는 머리 위에 따로 그린다. y는 머리 가운데의 높이
const kerchiefOn = (p, x, y, s, ink, side = 1) => { p.paint(curve([[x - 4.4 * s, y - 0.4 * s], [x - 4 * s, y - 3.6 * s], [x, y - 5.4 * s], [x + 4 * s, y - 3.6 * s], [x + 4.4 * s, y - 0.4 * s], [x, y - 1.8 * s]]), ink, { tone: 0.7 }).paint(shape([[x - 3.8 * side * s, y - 1.4 * s], [x - 7.4 * side * s, y + 0.6 * s], [x - 6.4 * side * s, y + 3 * s], [x - 3.8 * side * s, y + 0.6 * s]], { round: 0.3 }), ink, { tone: 0.4 }); };
const cowlOn = (p, x, y, s, ink) => { for (const d of [-1, 1]) p.paint(shape([[x + d * 3.6 * s, y - 2 * s], [x + d * 5 * s, y], [x + d * 5.4 * s, y + 7 * s], [x + d * 3.8 * s, y + 7.4 * s], [x + d * 3.6 * s, y + 1 * s]], { round: 0.3 }), ink, { tone: 0.3 }); p.paint(curve([[x - 4.6 * s, y - 0.6 * s], [x - 4.2 * s, y - 4.4 * s], [x, y - 6.4 * s], [x + 4.2 * s, y - 4.4 * s], [x + 4.6 * s, y - 0.6 * s], [x, y - 2 * s]]), ink, { tone: 0.6 }); };
const roundOn = (p, x, y, s, ink, trim = G) => p.paint(curve([[x - 4.3 * s, y - 1 * s], [x - 4 * s, y - 5 * s], [x, y - 6.4 * s], [x + 4 * s, y - 5 * s], [x + 4.3 * s, y - 1 * s], [x, y - 2 * s]]), ink, { tone: 0.6 }).paint(limb(x - 4 * s, y - 1.8 * s, 0.7 * s, x + 4 * s, y - 1.8 * s, 0.7 * s), trim, { tone: 0.8 });
const pointOn = (p, x, y, s, ink, fur = W) => p.paint(curve([[x - 3.8 * s, y - 1.6 * s], [x - 2.4 * s, y - 6 * s], [x + 0.8 * s, y - 10.4 * s], [x + 2.6 * s, y - 6 * s], [x + 3.8 * s, y - 1.6 * s]]), ink, { tone: 0.7 }).paint(limb(x - 3.8 * s, y - 1.8 * s, 1.1 * s, x + 3.8 * s, y - 1.8 * s, 1.1 * s), fur, { tone: 0.6 });
const brow = (y, s, more) => lifted(y, s, more) - 20.6 * s;
// 책을 나르는 마카. 푸른 두건을 쓴다
const maka = (p, x, y, s, { old = false, ...more } = {}) => { man(p, x, y, s, D, { hat: old ? E : L, ...(old ? { beard: E } : {}), ...more }); kerchiefOn(p, x, brow(y, s, more), s, A, (more.look ?? 1) > 0 ? 1 : -1); };
const monk = (p, x, y, s, { ink = N, beard = W, ...more } = {}) => { man(p, x, y, s, ink, { hat: beard, beard, robe: true, ...more }); cowlOn(p, x, brow(y, s, more), s, ink); };
const lord = (p, x, y, s, ink, { cap = ink, trim = G, ...more } = {}) => { man(p, x, y, s, ink, { robe: true, ...more }); roundOn(p, x, brow(y, s, more), s, cap, trim); };
const steppe = (p, x, y, s, ink, { fur = W, ...more } = {}) => { man(p, x, y, s, ink, { hat: more.beard ?? B, beard: B, ...more }); const v = lifted(y, s, more); for (const d of [-4.6, 4.6]) p.paint(limb(x + d * s, v - 20 * s, 0.9 * s, x + d * 1.05 * s, v - 11 * s, 0.7 * s), more.beard ?? B, { tone: 0.5 }); pointOn(p, x, brow(y, s, more), s, ink, fur); };
const guard = (p, x, y, s, ink = K, more = {}) => man(p, x, y, s, ink, { on: 'sallet', metal: S, band: ink, ...more });
const queen = (p, x, y, s, more = {}) => cloth(p, x, y, s, R, Q, B, more);

export const DAVIT = {
  // 책 상자를 진 노새와 뒤돌아보지 않는 길
  dvFlood() {
    const p = dusk(); ridge(p, N, 40, 8, 6, -0.1); church(p, 78, 42, 0.42, { roof: L }); for (const x of [66, 74, 82]) p.paint(curve([[x, 36], [x - 4, 28], [x + 1, 20], [x - 3, 10], [x + 7, 20], [x + 2, 28], [x + 4, 36]]), I, { tone: 0.2, edge: false }); land(p, 44, V, -0.6); p.paint(curve([[60, 44], [66, 44], [56, 62], [70, 97], [10, 97], [40, 66]]), D, { tone: -0.1 }); woods(p, [[8, 56, 0.9], [18, 53, 0.7], [91, 56, 0.9]]);
    lord(p, 24, 90, 1.75, V, { hat: L, beard: L, look: -0.8, right: [7, -7], left: [-5, -10] }); person(p, 40, 93, 1.2, K, { skin: SKIN, hat: B, robe: true, look: -0.8, pose: 'fold' }); shut(p, 40, 78, 0.9); standing(p, 72, 88, 1.3, H, {}); coffer(p, 70, 70, 0.75); boy(p, 88, 95, 1.25, D, { look: -0.8, pose: 'open' }); return p;
  },
  // 무너진 성과 큰 왕관
  dvQuake() {
    const p = pale(); ridge(p, T, 44, 9, 5, 0); ruin(p, 76, 48, 1.2); ruin(p, 20, 46, 0.9); land(p, 48, D, -0.1); for (const pts of [[[0, 66], [14, 70], [22, 67], [40, 73], [38, 77], [22, 71], [14, 74]], [[62, 70], [76, 66], [84, 70], [97, 64], [97, 67], [84, 74], [76, 70]], [[70, 84], [76, 90], [72, 97], [67, 97], [71, 90]]]) p.paint(shape(pts, { round: 0 }), L, { tone: -1.4, edge: false });
    man(p, 32, 94, 1.8, V, { hat: L, beard: L, look: 0.8, right: [8, -17], left: [6, -14], robe: true }); king(p, 56, 94, 1.45, { age: 'young', bare: true, look: -0.8, pose: 'fold' }); p.paint(curve([[47, 66], [48, 58], [56, 54], [64, 58], [65, 66], [56, 63]]), G, { tone: 1.1 }).paint(ellipse(56, 62, 1.4, 1.4), R, { tone: 1, edge: false }); boy(p, 82, 95, 1.3, D, { look: -0.8 }); return p;
  },
  // 새 옷을 입은 리파리트와 뒤를 보는 개
  dvTail() {
    const p = hall({ rug: K }); banner(p, 8, 50, 38); king(p, 22, 78, 1.5, { age: 'young', look: 0.8, pose: 'fold' }); monk(p, 42, 92, 1.5, { look: 0.8, right: [6, -11], left: [-3, -9] }); folded(p, 51, 74, 1); lord(p, 72, 94, 1.75, F, { hat: B, beard: B, look: -0.8, pose: 'open' });
    p.paint(curve([[80, 90], [82, 84], [92, 84], [94, 90]]), Y, { tone: 0.6 }).paint(ellipse(79, 83, 3.4, 3), Y, { tone: 0.8 }).paint(limb(83, 90, 0.9, 83, 95, 0.9), Y, { tone: 0.4 }).paint(limb(92, 90, 0.9, 92, 95, 0.9), Y, { tone: 0.4 }).paint(curve([[93, 86], [96, 82], [95, 77], [91, 77], [92, 80], [91.4, 83]]), Y, { tone: 0.9 }).dot(B, 0, 78, 82, 1.4, 1.4); return p;
  },
  // 문으로 들어온 이들과 지붕의 사다리
  dvCouncil() {
    const p = hall({ glass: true, rug: R }); for (const x of [72, 82]) p.paint(limb(x, 52, 0.9, x - 4, 8, 0.9), L, { tone: 0.7 }); for (let k = 0; k < 6; k += 1) p.paint(limb(71.4 - k * 0.7, 46 - k * 7, 0.7, 81.4 - k * 0.7, 46 - k * 7, 0.7), L, { tone: 0.9 }); for (const [x, y, c] of [[12, 70, N], [28, 66, L], [70, 66, B], [86, 70, F]]) monk(p, x, y, 1.05, { ink: c, beard: x % 4 ? E : L, look: x < 48 ? 0.8 : -0.8, pose: 'fold' });
    king(p, 24, 95, 1.6, { age: 'young', look: 0.8, pose: 'open' }); lord(p, 56, 94, 1.8, W, { hat: W, beard: W, look: -0.8, right: [6, -10], left: [-7, -13] }); p.paint(limb(56, 45, 0.7, 56, 51, 0.7), G, { tone: 1 }).paint(limb(53.6, 47.4, 0.7, 58.4, 47.4, 0.7), G, { tone: 1 }); p.paint(shape([[38, 74], [46, 72], [47, 90], [39, 92]], { round: 0.05 }), C, { tone: 1 }); for (let k = 0; k < 5; k += 1) p.paint(limb(40, 77 + k * 2.6, 0.35, 45, 76 + k * 2.6, 0.35), L, { tone: 0.6, edge: false }); monk(p, 82, 95, 1.55, { look: -0.8, pose: 'fold' }); return p;
  },
  // 네 번째 말과 밤의 물그릇
  dvBelt() {
    const p = starry(); tentsFar(p, [12, 88], 50, 1.1, C); land(p, 50, V, -0.8); standing(p, 74, 78, 1.35, E, { saddle: K }); man(p, 58, 90, 1.5, Y, { hat: E, look: 0.8, right: [9, -15], left: [6, -12], robe: true }); king(p, 24, 92, 1.75, { age: 'young', bare: true, plainWear: C, sit: true, look: 0.8, right: [7, -7], left: [4, -6] }); basin(p, 42, 92, 1.1); psalter(p, 12, 94, 0.7, 0); p.paint(limb(80, 95, 1.2, 94, 92, 1.2), L, { tone: 0.8 }).paint(ellipse(80, 95, 2, 1.8), G, { tone: 1 }); candle(p, 60, 97); return p;
  },
  // 짓고 있는 겔라티와 짧은 이불
  dvGelati() {
    const p = room({ night: false }); window(p, 5, 10, 32, 34); p.paint(curve([[5, 44], [12, 37], [28, 36], [37, 42], [37, 44]]), V, { tone: 0.4 }); church(p, 21, 40, 0.56, { half: true }); bed(p, 48, 72, 46, C); p.paint(curve([[56, 71], [60, 64], [76, 63], [84, 66], [84, 72]]), K, { tone: 0.6, detail: (x, y) => ((mod(x / 5, 2) + mod(y / 4, 2)) % 2 ? -0.8 : 0.3) }); p.paint(ellipse(57, 60, 5.4, 5), E, { tone: 0.8 }).paint(ellipse(57, 62, 4.4, 4), SKIN, { tone: 0.6 }).paint(curve([[53, 62], [61, 62], [59, 68], [55, 68]]), E, { tone: 0.8 }); for (const x of [87, 91]) p.paint(ellipse(x, 68, 1.5, 2.6), SKIN, { tone: 0.9 });
    king(p, 74, 95, 1.6, { look: 0.8, right: [7, -14], left: [4, -12] }); monk(p, 24, 95, 1.6, { ink: L, beard: E, look: 0.8, pose: 'point' }); pile(p, 44, 95, 0.9, 3); return p;
  },
  // 나무 위에서 부르는 사람
  dvBag() {
    const p = day(1.1); ridge(p, V, 42, 7, 5, 0); land(p, 44, V, 0.2); p.paint(curve([[0, 74], [50, 66], [97, 72], [97, 97], [0, 97]]), D, { tone: 0.3, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.5 }); p.paint(limb(76, 74, 2.4, 74, 26, 1.8), L, { tone: 0.3 }).paint(limb(74, 46, 1.4, 94, 38, 1), L, { tone: 0.3 }); for (const [x, y, r] of [[62, 24, 10], [76, 16, 13], [90, 24, 10]]) p.paint(ellipse(x, y, r, r * 0.7), V, { tone: 0.5, detail: (u, v) => (cloud(u, v, 5, 3) - 0.5) * 2 });
    boy(p, 86, 41, 0.95, C, { look: -0.8, right: [6, -19], left: [-7, -19] }); king(p, 26, 93, 1.75, { look: 0.8, right: [7, -12], left: [-4, -9] }); bag(p, 40, 78, 0.8); for (const [x, y] of [[36, 90], [41, 93], [46, 89]]) coin(p, x, y); lord(p, 62, 95, 1.6, Y, { cap: L, hat: E, beard: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 동쪽 별과 서쪽 별
  dvDaughters() {
    const p = dusk(); ridge(p, N, 44, 9, 4, -0.1); for (const x of [12, 84]) p.paint(shape([[x, 8], [x + 1.6, 13], [x + 6, 14], [x + 2.4, 17], [x + 3.6, 22], [x, 19], [x - 3.6, 22], [x - 2.4, 17], [x - 6, 14], [x - 1.6, 13]], { round: 0 }), Q, { tone: 2 }); land(p, 48, V, -0.4); p.paint(curve([[0, 58], [48, 66], [97, 58], [97, 66], [50, 76], [0, 66]]), D, { tone: 0.2 }); standing(p, 10, 72, 0.85, E, { saddle: A }); standing(p, 88, 72, 0.85, H, { saddle: K });
    king(p, 48, 90, 1.75, { bare: true, look: 0.4, right: [8, -11], left: [-8, -11] }); shut(p, 34, 74, 0.8); shut(p, 63, 74, 0.8); cloth(p, 24, 95, 1.6, A, C, B, { look: 0.8, reach: [8, -14] }); cloth(p, 74, 95, 1.55, K, Q, L, { look: -0.8, reach: [-8, -14] }); return p;
  },
  // 양을 세는 다리알의 문
  dvDarial() {
    const p = pale(); for (const [a, b, c] of [[-4, 30, -4], [100, 66, 100]]) p.paint(shape([[a, 0], [b + (a < 0 ? -8 : 8), 0], [b, 24], [b + (a < 0 ? 6 : -6), 52], [c, 60]], { round: 0 }), T, { tone: a < 0 ? -0.2 : 0.1, detail: (x, y) => (cloud(x * 1.4, y * 0.7, 7, 5) - 0.5) * 2 }); keep(p, 76, 30, 0.6, 0, T); p.paint(flat(30, 34, 36, 6), L, { tone: 0.5 }).paint(flat(33, 40, 5, 14), L, { tone: 0.6 }).paint(flat(58, 40, 5, 14), L, { tone: 0.6 }); land(p, 52, V, 0.1); for (let k = 0; k < 4; k += 1) steppe(p, 42 + (k % 2) * 9, 56 + k * 3, 0.6 + k * 0.03, [R, A, Y, V][k], { look: -0.4 });
    for (const [x, y] of [[62, 74], [74, 72], [70, 82]]) sheep(p, x, y, 0.85); king(p, 46, 94, 1.65, { look: -0.2, pose: 'open' }); steppe(p, 20, 95, 1.75, V, { fur: H, beard: E, look: 0.8, pose: 'open' }); man(p, 82, 96, 1.65, N, { hat: Y, beard: Y, look: -0.8, right: [4, -9], left: [-8, -12] }); p.paint(ellipse(82, 58.6, 8.4, 4), B, { tone: 0.8 }).paint(ellipse(82, 55.6, 6, 3.4), B, { tone: 1 }); return p;
  },
  // 밀린 편지와 빈 의자
  dvForty() {
    const p = room({ night: true }); p.paint(flat(64, 40, 3, 34), L, { tone: 0.5 }).paint(flat(64, 58, 18, 3), L, { tone: 0.7 }).paint(flat(79, 60, 3, 16), L, { tone: 0.4 }); p.paint(curve([[63, 40], [70, 38], [70, 58], [64, 58]]), N, { tone: 0.7 }); table(p, 44, 88, 40, 14); letters(p, 36, 73, 1.1, 9); candle(p, 54, 74); p.paint(limb(58, 74, 0.6, 62, 62, 0.5), W, { tone: 1 }).paint(ellipse(58, 73, 2.4, 1.6), B, { tone: 0.6 });
    king(p, 20, 92, 1.7, { bare: true, plainWear: B, sit: true, look: 0.8, pose: 'down' }); maka(p, 82, 95, 1.6, { look: -0.8, right: [4, -10], left: [-6, -12] }); letters(p, 72, 77, 0.8, 4); queen(p, 50, 97, 1.35, { look: -0.8, reach: [-5, -12] }); p.paint(ellipse(43, 81, 4, 3), W, { tone: 0.8 }).paint(ellipse(40.6, 79.6, 1.9, 1.9), SKIN, { tone: 0.8 }); return p;
  },
  // 스물네 개의 표
  dvMarks() {
    const p = starry(); ridge(p, N, 44, 7, 5, -0.2); land(p, 48, V, -0.8); tent(p, 84, 66, 1.3, C, K); footnote(p, 18, 70, 1); flame(p, 46, 72, 0.42); p.paint(shape([[14, 84], [62, 78], [66, 96], [12, 97]], { round: 0.03 }), C, { tone: 0.9 }); for (let k = 0; k < 24; k += 1) p.paint(limb(18 + (k % 12) * 3.6 + Math.floor(k / 12) * 0.6, 86 - (k % 12) * 0.36 + Math.floor(k / 12) * 6, 0.55, 18.4 + (k % 12) * 3.6 + Math.floor(k / 12) * 0.6, 89.4 - (k % 12) * 0.36 + Math.floor(k / 12) * 6, 0.55), R, { tone: 0.8, edge: false });
    king(p, 74, 95, 1.7, { sit: true, bare: true, look: -0.8, right: [2, -8], left: [-8, -8] }); monk(p, 60, 76, 1.05, { beard: L, look: -0.8, pose: 'fold' }); maka(p, 34, 77, 1.05, { look: 0.8, pose: 'open' }); return p;
  },
  // 산더미 같은 물건과 냄비
  dvSpoils() {
    const p = day(1.1); ridge(p, V, 42, 9, 6, 0); land(p, 46, V, 0.1); tentsFar(p, [14, 30], 54, 0.9, Q); standing(p, 84, 64, 0.9, L, {}); for (const [x, y, c] of [[40, 66, R], [48, 62, A], [56, 66, Q]]) p.paint(limb(x - 9, y, 2.4, x + 9, y - 1, 2.4), c, { tone: 0.6, detail: (u) => (mod(u, 5) === 0 ? -0.9 : 0.2) }); for (const [x, y] of [[36, 72], [44, 73], [52, 71], [60, 73], [66, 71]]) coin(p, x, y, 1.4); helmet(p, 70, 70, 0.9); kettledrum(p, 60, 92, 1.2);
    man(p, 78, 95, 1.7, W, { on: 'sallet', metal: S, band: W, hat: Q, beard: Q, look: -0.8, right: [4, -9], left: [-7, -10] }); p.paint(limb(78, 72, 1, 78, 82, 1), R, { tone: 0.9 }).paint(limb(74, 75.6, 1, 82, 75.6, 1), R, { tone: 0.9 }); king(p, 20, 94, 1.65, { look: 0.8, pose: 'open' }); man(p, 42, 95, 1.35, H, { hat: Y, beard: Y, look: -0.8, right: [6, -10], left: [-6, -10] }); p.paint(curve([[33, 78], [51, 78], [49, 88], [42, 91], [35, 88]]), I, { tone: 0.7 }).paint(ellipse(42, 78, 9, 2.4), B, { tone: 0.4 }); return p;
  },
  // 금요일의 모스크
  dvFriday() {
    const p = pale(); p.paint(flat(0, 0, 97, 60), C, { tone: 0.2 }); for (const x of [16, 48, 80]) p.paint(shape([[x - 11, 60], [x - 11, 28], [x - 7, 17], [x, 11], [x + 7, 17], [x + 11, 28], [x + 11, 60]], { round: 0.15 }), x === 48 ? A : INK.far, { tone: x === 48 ? 0.4 : 1.4, detail: x === 48 ? (u, v) => ((mod(u / 4, 2) + mod(v / 4, 2)) % 2 ? -0.6 : 0.4) : undefined }); for (const x of [32, 64]) p.paint(flat(x - 2, 24, 4, 38), T, { tone: 0.6 }); p.paint(flat(0, 60, 97, 37), F, { tone: 0.2, detail: (x, y) => (mod(y, 9) === 0 || mod(x + y, 16) < 1 ? 1 : 0) });
    for (const [a, x] of [[0, 66], [1, 75], [2, 84]]) p.paint(flat(x, 62 - a * 7, 10, 9 + a * 7), L, { tone: 0.5 + a * 0.2 }); turban(p, 80, 54, 1.15, W, { beard: E, cap: F, trim: F, look: -0.8, pose: 'open' }); for (const [x, y, c] of [[12, 78, C], [28, 76, V], [46, 78, D]]) turban(p, x, y, 0.95, c, { cap: W, trim: W, back: true }); king(p, 32, 96, 1.6, { bare: true, sit: true, look: 0.8, pose: 'fold' }); person(p, 56, 96, 1.5, K, { skin: SKIN, hat: B, robe: true, sit: true, look: 0.8, pose: 'fold' }); bag(p, 74, 95, 0.8); return p;
  },
  // 해가 기울도록 이어진 토론과 큰 솥
  dvDebate() {
    const p = hall({ glass: true, rug: K }); pile(p, 10, 74, 1, 7); king(p, 26, 82, 1.5, { look: 0.8, pose: 'open' }); for (const [x, y, s] of [[70, 74, 1.2], [86, 76, 1.2]]) monk(p, x, y, s, { ink: B, beard: x > 80 ? E : B, look: -0.8, pose: 'fold' }); monk(p, 64, 95, 1.65, { ink: B, beard: B, look: -0.8, right: [3, -9], left: [-8, -14] }); p.paint(shape([[57, 58], [64, 42], [71, 58]], { round: 0.1 }), B, { tone: 0.7 }); monk(p, 10, 96, 1.35, { ink: L, beard: E, look: 0.8, pose: 'fold' }); p.paint(curve([[34, 82], [52, 82], [50, 92], [43, 95], [36, 92]]), I, { tone: 0.6 }).paint(ellipse(43, 82, 9, 2.4), Y, { tone: 0.8 }); for (const x of [38, 43, 48]) p.paint(curve([[x, 79], [x - 1.6, 75], [x + 0.6, 71], [x - 0.4, 67], [x + 2, 71], [x + 0.4, 75], [x + 1.4, 79]]), W, { tone: 0.8, edge: false }); maka(p, 86, 97, 1.4, { look: -0.8, pose: 'open' }); return p;
  },
  // 사흘째의 책 읽는 소리
  dvAngel() {
    const p = room({ night: true }); bed(p, 8, 78, 54, K); p.paint(curve([[24, 78], [28, 70], [48, 69], [58, 73], [60, 79]]), C, { tone: 0.5 }); p.paint(ellipse(19, 71, 5.2, 4.8), SKIN, { tone: 0.6 }).paint(curve([[15, 72], [24, 72], [22, 80], [17, 80]]), B, { tone: 0.7 }).paint(curve([[14, 71], [15, 65], [20, 64], [24, 67], [22, 68]]), B, { tone: 0.7 }); queen(p, 46, 95, 1.7, { look: -0.8, reach: [-6, -12] }); psalter(p, 36, 76, 0.85, 0);
    table(p, 76, 84, 24, 12); candle(p, 70, 72); p.paint(ellipse(80, 63, 1.8, 1.8), Q, { tone: 1.4 }).paint(shape([[80, 65], [83.4, 72], [76.6, 72]], { round: 0.1 }), Q, { tone: 1.2 }); for (const d of [-1, 1]) p.paint(curve([[80 + d, 66], [80 + d * 6.4, 62], [80 + d * 6, 69], [80 + d * 2, 70]]), Q, { tone: 0.8 }); p.paint(limb(84, 72, 0.6, 94, 70, 0.6), L, { tone: 1 }); maka(p, 88, 96, 1.35, { sit: true, look: -0.8, pose: 'down' }); return p;
  },
  // 초승달이 있던 지붕
  dvAni() {
    const p = day(1.2); sun(p, 14, 14, 5); church(p, 60, 62, 1, { ink: INK.terracotta, roof: L, moon: true }); for (const x of [10, 26, 90]) church(p, x, 56, 0.4, { ink: INK.terracotta, roof: L }); land(p, 60, D, 0.4); for (let k = 0; k < 7; k += 1) guard(p, 30 + k * 8, 68 + (k % 2), 0.55, K, { pose: 'fold' }); king(p, 28, 94, 1.75, { bare: true, look: 0.8, pose: 'fold' }); lord(p, 58, 95, 1.7, R, { cap: C, trim: R, hat: E, beard: E, look: -0.8, right: [7, -14], left: [-6, -10] }); maka(p, 84, 96, 1.4, { look: -0.8 }); return p;
  },
  // 술탄이 보낸 새와 쉬는 겨울
  dvWinter() {
    const p = gloom(); ridge(p, W, 40, 9, 5, 0.2); snowland(p, 46); flakes(p, 40, 7); tentsFar(p, [12, 28], 54, 0.9, D); footnote(p, 84, 66, 0.9); flame(p, 48, 90, 0.5); king(p, 24, 92, 1.65, { bare: true, sit: true, look: 0.8, right: [6, -8], left: [3, -7] }); psalter(p, 38, 82, 0.75, 4); person(p, 66, 93, 1.55, K, { skin: SKIN, hat: B, robe: true, sit: true, look: -0.8, pose: 'fold' }); maka(p, 86, 95, 1.45, { sit: true, look: -0.8, pose: 'open' });
    p.paint(curve([[6, 74], [10, 66], [17, 64], [20, 68], [15, 75]]), A, { tone: 0.8 }).paint(limb(18, 66, 1.4, 19, 57, 1.1), A, { tone: 1 }).paint(ellipse(19.4, 55, 1.9, 1.7), A, { tone: 1 }).paint(limb(21, 55, 0.6, 23, 55.6, 0.4), Q, { tone: 1 }); for (let k = 0; k < 4; k += 1) p.paint(limb(8, 72, 0.9, 0 + k * 0.6, 77 + k * 3.4, 0.9), V, { tone: 0.6 }).paint(ellipse(0.6 + k * 0.6, 78 + k * 3.4, 1.2, 1.2), Q, { tone: 0.8 }); return p;
  },
  // 세 장 남은 책
  dvLast() {
    const p = room({ night: false }); window(p, 5, 10, 32, 34, W, 0.4); p.paint(shape([[5, 44], [12, 32], [18, 37], [28, 25], [37, 40], [37, 44]], { round: 0 }), INK.far, { tone: 0.6 }); bed(p, 34, 78, 58, K); p.paint(curve([[36, 78], [42, 70], [66, 69], [76, 78]]), C, { tone: 0.5 }); p.paint(ellipse(82, 68, 5, 4.8), SKIN, { tone: 0.5 }).paint(curve([[77, 70], [87, 71], [82, 79], [76, 77]]), E, { tone: 0.8 }).paint(curve([[78, 65], [80, 62], [86, 63], [88, 69], [84, 66]]), E, { tone: 0.8 });
    king(p, 54, 95, 1.65, { age: 'young', sit: true, look: 0.8, right: [6, -8], left: [3, -7] }); psalter(p, 68, 85, 0.8, 0); maka(p, 16, 95, 1.65, { old: true, look: 0.8, pose: 'fold' }); for (const x of [30, 90]) candle(p, x, 97); return p;
  },
  // 문 바닥의 돌
  dvStone() {
    const p = day(1.3); p.paint(flat(0, 0, 97, 70), C, { tone: 0.1, detail: bricks }); p.paint(shape([[26, 70], [26, 28], [34, 16], [48, 10], [62, 16], [70, 28], [70, 70]], { round: 0.15 }), INK.far, { tone: 1.5 }); church(p, 48, 58, 0.62); p.paint(flat(26, 57, 45, 14), V, { tone: 0.4 }); p.paint(flat(70, 28, 7, 42), I, { tone: 0.3, detail: (x, y) => (mod(y, 7) === 3 ? 1.2 : 0) }); p.paint(flat(0, 70, 97, 27), T, { tone: 0 }); p.paint(shape([[30, 73], [66, 73], [76, 94], [20, 94]], { round: 0.02 }), T, { tone: 0.9 }); for (let k = 0; k < 3; k += 1) p.paint(limb(33 - k * 2.4, 78 + k * 5, 0.6, 63 + k * 2.4, 78 + k * 5, 0.6), B, { tone: 0.6, edge: false, detail: (x) => (mod(x, 5) < 1 ? 3 : 0) });
    p.paint(limb(68, 87, 0.7, 68.6, 91, 0.7), R, { tone: 0.6, edge: false }); modern(p, 84, 95, 1.6, N, { hat: W, look: -0.8, pose: 'open' }); p.paint(curve([[84 - 7.4, 60], [77.4, 56], [84, 53], [90.6, 56], [91.4, 60], [84, 58]]), L, { tone: 0.6 }).paint(limb(78, 60.6, 1, 72, 61.6, 0.9), L, { tone: 0.4 }); person(p, 14, 94, 1.2, Q, { skin: INK.pale, hat: B, look: 0.8, pose: 'open', robe: true }); return p;
  },
};
