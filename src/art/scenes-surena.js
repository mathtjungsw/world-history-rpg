import { camel } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, person, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { banner, fire, flame, ridge, starry, waves } from './scene-parts.js';
import { rushes } from './scenes-guanyiwu.js';
import { column, palm, sun } from './scenes-hellas.js';
import { altar, chest, cypress, floor, folk, ground, halo, hall, iran, iwan, legion, pavilion, seat, sheet, steed, table, tentsFar, toga, veiled, wall } from './scenes-shapur.js';
import { bristle, daylight, dusk, gloom } from './scenes-suleiman.js';
import { dust, goblet, horseman, kettledrum, stones, tears } from './scenes-timur.js';
import { moon } from './scenes-zhuyuanzhang.js';

// 수레나 편의 배경. 관을 씌우는 일, 저울에 단 신전의 보물, 펴 보인 손바닥, 화살 실은 낙타, 끊어진 다리와 뽑히지 않는 독수리, 외투로 덮은 갑옷, 시위를 푼 활, 금 재갈의 말, 앞뒤로 멘 자루와
// 잔치의 연극은 플루타르코스의 크라수스 전과 디오의 『로마사』에 나온다. 사람과 집, 옷의 모습은 게임용 각색이다. 죽이거나 다치게 한 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hair, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, X = INK.byzantium, P = INK.water, J = INK.adobe;
const A = INK.parthia, M = INK.mithrid, O = INK.osroene, Z = INK.armenia;
const mod = (n, by) => ((n % by) + by) % by;
const at = (x, y, s) => (dx, dy) => [x + dx * s, y + dy * s];
const down = (more, s) => (more.sit ? 6.4 * s : 0);
const waveLine = (u, v) => (mod(u + Math.sin(v * 0.6) * 1.2, 2) < 0.6 ? -0.9 : 0.3);
const scales = (s) => (u, v) => (mod(v / s, 1.4) < 0.4 || mod(u / s + (Math.floor(v / s / 1.4) % 2) * 0.7, 1.4) < 0.35 ? -1 : 0.4);

// ---- 사람

// 수레나. 키가 크고, 가운데로 가른 긴 머리에 금띠. boy 어린아이, war 금빛 비늘 갑옷
function su(p, x, y, s, { boy = false, war = false, ink = A, ...more } = {}) {
  const a = at(x, y + down(more, s), s);
  if (!boy) for (const d of [-1, 1]) p.paint(curve([a(d * 1.6, -25.6), a(d * 4.6, -23.4), a(d * 5.4, -18.4), a(d * 6, -13.6), a(d * 4, -12.6), a(d * 3.2, -18)]), H, { tone: 0.5, detail: waveLine });
  person(p, x, y, s, ink, { skin: F, robe: !war, legs: A, hat: H, ...more, wear: more.back ? undefined : () => {
    if (war) p.paint(curve([a(-3.6, -16), a(3.6, -16), a(3.6, -9), a(4.6, -4.6), a(-4.6, -4.6), a(-3.6, -9)]), G, { tone: 0.8, detail: scales(s) }).paint(limb(...a(-3.4, -10.6), 0.6 * s, ...a(3.4, -10.6), 0.6 * s), R, { tone: 0.8 });
    else for (let k = -3; k <= 3; k += 1) p.paint(ellipse(...a(k * 0.9, -14.4 - Math.abs(k) * 0.4), 0.45 * s, 0.45 * s), G, { tone: 1.3, edge: false });
  } });
  if (more.back) return;
  if (!boy) { p.paint(limb(...a(-3.8, -22.6), 0.5 * s, ...a(3.8, -22.6), 0.5 * s), G, { tone: 1.3 }).paint(ellipse(...a(0, -23), 0.8 * s, 0.9 * s), R, { tone: 1.3 }).paint(limb(...a(0, -25.8), 0.2 * s, ...a(0, -23.6), 0.2 * s), L, { tone: 0.6, edge: false }); p.paint(limb(...a((more.look ?? 0) * 0.3 - 0.7, -17.95), 0.26 * s, ...a((more.look ?? 0) * 0.3 + 0.7, -17.95), 0.26 * s), R, { tone: 1, edge: false }); }
  else p.paint(limb(...a(-3.6, -22.6), 0.5 * s, ...a(3.6, -22.6), 0.5 * s), A, { tone: 1 });
}
// 다른 파르티아 사람. 이마 위로 덥수룩하게 뭉친 머리
function par(p, x, y, s, ink = A, { hair = H, beard = hair, long = 1, armor = false, ...more } = {}) {
  const a = at(x, y + down(more, s), s);
  iran(p, x, y, s, ink, { cap: 'none', hair, beard, long, robe: !armor, legs: ink, ...more });
  if (more.back) return;
  if (armor) p.paint(curve([a(-3.4, -15.8), a(0, -14.4), a(3.4, -15.8), a(3.3, -11.8), a(-3.3, -11.8)]), I, { tone: 0.7, detail: scales(s) });
  p.paint(curve([a(-4.4, -21.4), a(-4.8, -25), a(-3, -28.4), a(-1.4, -26.8), a(0.2, -29.4), a(1.8, -27), a(3.6, -28.2), a(4.8, -24.8), a(4.4, -21.4), a(2, -22.8), a(-2, -22.8)]), hair, { tone: 0.7, detail: waveLine }).paint(limb(...a(-4.1, -22.4), 0.45 * s, ...a(4.1, -22.4), 0.45 * s), G, { tone: 1 });
}
const king = (p, x, y, s, more = {}) => iran(p, x, y, s, R, { cap: 'tall', cloth: A, band: G, beard: L, hair: L, long: 1.8, ...more });
const grandpa = (p, x, y, s, more = {}) => iran(p, x, y, s, A, { cap: 'none', beard: W, hair: W, long: 2.6, ...more });
const vagises = (p, x, y, s, more = {}) => iran(p, x, y, s, N, { cloth: N, band: E, beard: W, hair: W, long: 2.2, ...more });
const healer = (p, x, y, s, more = {}) => veiled(p, x, y, s, C, P, more);
// 덮개를 씌운 말과 창을 든 철갑기병
function heavy(p, x, y, s, { cloak = false, ...more } = {}) {
  horseman(p, x, y, s, cloak ? L : A, { coat: cloak ? J : I, metal: cloak ? L : S, lance: true, run: false, ...more });
  if (!cloak) p.paint(curve([[x - 10 * s, y - 13 * s], [x + 6 * s, y - 13 * s], [x + 8 * s, y - 5 * s], [x - 11 * s, y - 5 * s]]), S, { tone: 0.9, detail: scales(s * 0.9) });
}
// 크라수스. 희끗한 짧은 머리, 붉은 겉옷. black 상복처럼 검은 겉옷
const crassus = (p, x, y, s, { cloth = R, ...more } = {}) => { toga(p, x, y, s, { hair: I, stripe: cloth, ...more }); const a = at(x, y + down(more, s), s); if (!more.back) p.paint(curve([a(-4.6, -15.6), a(-1.4, -16.6), a(-2, -6), a(-6, -2.4)]), cloth, { tone: 0.5, detail: (u) => (mod(u / s, 1.4) < 0.4 ? -0.8 : 0.2) }); };
const cassius = (p, x, y, s, more = {}) => legion(p, x, y, s, R, { metal: L, ...more });
const greek = (p, x, y, s, ink = C, { hair = L, beard = hair, long = 0.8, ...more } = {}) => { person(p, x, y, s, ink, { hat: hair, robe: true, ...more }); if (beard && !more.back) bristle(p, x, y + down(more, s), s, beard, long); };
const row = (p, xs, y, s, more = {}) => xs.forEach((x, i) => legion(p, x, y + (i % 2) * s, s, R, { metal: i % 2 ? I : S, spear: true, ...more }));
const shield = (p, x, y, s) => p.paint(shape([[x - 4 * s, y - 13 * s], [x + 4 * s, y - 13 * s], [x + 4.4 * s, y], [x - 4.4 * s, y]], { round: 0.2 }), R, { tone: 0.5 }).paint(ellipse(x, y - 6.6 * s, 1.5 * s, 1.7 * s), G, { tone: 1.1 }).paint(limb(x, y - 12 * s, 0.4 * s, x, y - 1 * s, 0.4 * s), G, { tone: 0.8 });

// ---- 물건

const eagle = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.8 * s, x, y - h, 0.8 * s), L, { tone: 0.7 }); for (const d of [-1, 1]) p.paint(curve([[x, y - h - 2 * s], [x + d * 5 * s, y - h - 7 * s], [x + d * 7 * s, y - h - 6 * s], [x + d * 4 * s, y - h - 0.6 * s]]), G, { tone: 1 }); p.paint(ellipse(x, y - h - 2.4 * s, 1.6 * s, 3 * s), G, { tone: 1.2 }).paint(ellipse(x + 0.5 * s, y - h - 5.8 * s, 1.2 * s, 1.2 * s), G, { tone: 1.4 }).paint(flat(x - 3 * s, y - h, 6 * s, 1.4 * s), G, { tone: 0.8 }); };
const crownAt = (p, x, y, s) => { p.paint(curve([[x - 4 * s, y], [x - 4.4 * s, y - 5 * s], [x - 2.4 * s, y - 8 * s], [x + 2.4 * s, y - 8 * s], [x + 4.4 * s, y - 5 * s], [x + 4 * s, y]]), A, { tone: 0.8 }).paint(limb(x - 4 * s, y - 0.4 * s, 0.9 * s, x + 4 * s, y - 0.4 * s, 0.9 * s), G, { tone: 1.3 }); for (let k = 0; k <= 6; k += 1) { const a = (Math.PI * k) / 6; p.paint(ellipse(x - Math.cos(a) * 4 * s, y - 2 * s - Math.sin(a) * 6 * s, 0.6 * s, 0.6 * s), W, { tone: 1.3, edge: false }); } p.paint(ellipse(x, y - 4.4 * s, 1.3 * s, 1.5 * s), G, { tone: 1.3 }); };
const arrows = (p, x, y, s, n = 6) => { for (let k = 0; k < n; k += 1) { const dx = (k - (n - 1) / 2) * 1.3 * s; p.paint(limb(x + dx * 0.7, y, 0.35 * s, x + dx, y - 11 * s, 0.35 * s), D, { tone: 0.6 }).paint(ellipse(x + dx, y - 11 * s, 0.8 * s, 1.7 * s), k % 2 ? W : R, { tone: 1 }); } p.paint(shape([[x - n * 0.62 * s, y - 6.6 * s], [x + n * 0.62 * s, y - 6.6 * s], [x + n * 0.5 * s, y + 0.6 * s], [x - n * 0.5 * s, y + 0.6 * s]], { round: 0.15 }), L, { tone: 0.6 }); };
// 화살을 잔뜩 실은 낙타
const loaded = (p, x, y, s) => { camel(p, x, y, s, { load: L }); for (const dx of [-5, 0, 5]) arrows(p, x + dx * s - 1.4 * s, y - 14 * s, 0.62 * s, 5); };
const pan = (p, x, y, s, l = 0) => { p.paint(limb(x, y, 0.8 * s, x, y - 24 * s, 0.8 * s), G, { tone: 1 }).paint(limb(x - 11 * s, y - (23 - l) * s, 0.7 * s, x + 11 * s, y - (23 + l) * s, 0.7 * s), G, { tone: 1.2 }).paint(ellipse(x, y, 5 * s, 1.6 * s), G, { tone: 0.8 }); for (const d of [-1, 1]) { const [u, v] = [x + d * 11 * s, y - (23 + d * l) * s]; for (const k of [-3.6, 3.6]) p.line(G, 3, u, v, u + k * s, v + 13 * s, 0.6); p.paint(curve([[u - 5 * s, v + 13 * s], [u + 5 * s, v + 13 * s], [u + 2.4 * s, v + 16 * s], [u - 2.4 * s, v + 16 * s]]), G, { tone: 0.9 }); } };
const coins = (p, x, y, w, seed = 2) => { for (let r = 0; r < 4; r += 1) for (let k = -w * (1 - r * 0.24); k <= w * (1 - r * 0.24); k += 2.2) p.paint(ellipse(x + k + noise(k + 30, r, seed), y - r * 1.4, 1.5, 0.9), Y, { tone: 0.6 + noise(r, k + 40, seed) }); };
const footprints = (p, list) => { for (const [x, y] of list) p.paint(ellipse(x, y, 1.6, 0.8), D, { tone: -1.4, edge: false }); };
const birds = (p, list) => { for (const [x, y, r] of list) p.line(B, 1, x - r, y - r * 0.5, x, y, 0.8).line(B, 1, x, y, x + r, y - r * 0.5, 0.8); };
const dune = (p, y, h, seed, tone = 0.1) => ridge(p, D, y, h, seed, tone);
const mask = (p, x, y, s, sad = true) => { p.paint(curve([[x - 3.4 * s, y - 4 * s], [x + 3.4 * s, y - 4 * s], [x + 3 * s, y + 2 * s], [x, y + 5 * s], [x - 3 * s, y + 2 * s]]), C, { tone: 0.9 }).paint(curve([[x - 4 * s, y - 2 * s], [x - 3.6 * s, y - 6 * s], [x, y - 7.4 * s], [x + 3.6 * s, y - 6 * s], [x + 4 * s, y - 2 * s], [x, y - 4 * s]]), INK.ginger, { tone: 0.6 }); for (const d of [-1, 1]) p.paint(ellipse(x + d * 1.4 * s, y - 1.2 * s, 0.7 * s, 0.7 * s), B, { tone: 0.2 }); p.paint(ellipse(x, y + (sad ? 2 : 1.6) * s, 1.2 * s, (sad ? 1.3 : 0.7) * s), B, { tone: 0.2 }); };
const spears = (p, xs, y, h) => xs.forEach((x, i) => p.paint(limb(x, y, 0.5, x + (i % 2 ? 0.8 : -0.6), y - h - (i % 3) * 2, 0.5), L, { tone: 0.6 }).paint(shape([[x + (i % 2 ? 0.8 : -0.6), y - h - 5 - (i % 3) * 2], [x + 1.8, y - h - (i % 3) * 2], [x - 1.6, y - h - (i % 3) * 2]], { round: 0.1 }), S, { tone: 1.1 }));

export const SURENA = {
  // 관을 보여 주는 할아버지와 북을 만지는 아이
  suCrown() {
    const p = hall(48, 42, { tone: 0.3, rug: A, drape: R }); altar(p, 10, 84, 0.8);
    seat(p, 32, 86, 1.1); grandpa(p, 33, 78, 1.9, { sit: true, look: 0.8, left: [-6, -9], right: [7.4, -13.4] }); crownAt(p, 50, 62, 1.3);
    su(p, 70, 91, 1.35, { boy: true, look: -0.8, left: [-6.4, -15.4], right: [5, -9] }); kettledrum(p, 87, 93, 1.15); p.paint(limb(79, 80, 0.6, 87, 85, 0.6), L, { tone: 0.9 });
    return p;
  },
  // 관 하나를 사이에 두고 등 돌린 두 형제
  suBrothers() {
    const p = hall(48, 38, { tone: -0.1, rug: R, drape: A }); for (const x of [6, 92]) altar(p, x, 76, 0.8); p.paint(ellipse(48, 78, 15, 5), G, { tone: 0.2 }).paint(flat(41, 66, 14, 12), G, { tone: 0.5 }).paint(ellipse(48, 66, 9, 3), G, { tone: 1 }); crownAt(p, 48, 65, 1.4);
    king(p, 21, 91, 1.95, { look: -0.8, cap: 'none', left: [-5.6, -9], right: [1.4, -10] }); iran(p, 76, 91, 1.95, M, { cloth: M, band: W, beard: L, hair: L, long: 1.4, look: 0.8, left: [-1.4, -10], right: [6, -8] });
    return p;
  },
  // 왕의 머리에 관을 씌우는 수레나
  suCoronation() {
    const p = hall(50, 40, { tone: 0.6, rug: A, drape: A }); seat(p, 60, 88, 1.3); king(p, 60, 80, 1.75, { sit: true, cap: 'none', look: 0, pose: 'rest' });
    su(p, 34, 87, 2.15, { look: 0.8, left: [8.6, -22.6], right: [12.6, -21.4] }); crownAt(p, 60, 46, 1.4);
    grandpa(p, 85, 92, 1.7, { look: -0.8, pose: 'fold' }); par(p, 11, 92, 1.45, A, { look: 0.8 }); halo(p, 60, 36, 7); crownAt(p, 60, 46, 1.4);
    return p;
  },
  // 성벽의 사다리와 그리스 극장, 두 말을 쓰는 장터
  suSeleucia() {
    const p = daylight(); sun(p, 14, 14, 6); p.paint(flat(0, 48, SIZE, 7), P, { tone: 0.4, detail: (x, y) => (mod(x + y * 3, 9) < 2 ? 0.9 : 0) }); for (const x of [4, 90]) palm(p, x, 52, 0.7);
    wall(p, 62, 22, { ink: J, tone: 0.2, from: 30, towers: [44, 82] }); ground(p, 58, D, 0.2); for (const x of [58, 65]) p.paint(limb(x - 3, 80, 0.7, x + 2, 34, 0.7), L, { tone: 0.8 }); for (let k = 0; k < 8; k += 1) p.paint(limb(55.6 + k * 0.6, 76 - k * 5.4, 0.6, 62.6 + k * 0.6, 76 - k * 5.4, 0.6), L, { tone: 1 });
    for (const x of [6, 16, 26]) column(p, x, 40, 24, 0.9, C, 0.4); p.paint(shape([[0, 38], [16, 28], [32, 38]], { round: 0 }), C, { tone: 0.6 }).paint(flat(0, 37, 32, 3), C, { tone: 0.9 });
    greek(p, 27, 92, 1.85, C, { hair: W, long: 1.8, look: 0.8, right: [6.4, -11] }); p.paint(curve([[37, 72], [40, 68], [43, 72], [41, 74], [41, 80], [39, 80], [39, 74]]), G, { tone: 1.2 });
    su(p, 63, 92, 2.0, { war: true, look: -0.8, left: [-6.6, -12], right: [4, -9] }); healer(p, 87, 93, 1.4, { look: -0.8, reach: [3, -10] });
    return p;
  },
  // 굶주린 도시의 성문과 엎드린 형제
  suBabylon() {
    const p = dusk(); sun(p, 80, 24, 7); wall(p, 62, 32, { ink: INK.sasan, tone: 0, towers: [32, 62], gate: 17 }); ground(p, 62, D, -0.2);
    p.paint(curve([[12, 62], [22, 62], [60, 80], [70, 96], [30, 96]]), D, { tone: 0.6 }); seat(p, 76, 92, 1.1); king(p, 76, 85, 1.8, { sit: true, look: -0.8, left: [-6, -9] });
    kneeler(p, 43, 91, 1.9, M, { side: 1, hat: L, skin: F }); p.paint(ellipse(57, 93, 4, 1.2), D, { tone: -1.2, edge: false }); crownAt(p, 56, 93, 0.8);
    for (const [x, y] of [[9, 72], [18, 76], [26, 71]]) folk(p, x, y, 0.95, x % 4 ? C : D, { look: 0.8, pose: 'fold' }); chest(p, 12, 92, 12, 6, L); p.paint(ellipse(12, 85, 5, 1.4), B, { tone: 0.2 });
    return p;
  },
  // 신전의 보물을 저울에 다는 크라수스
  suScales() {
    const p = new Pixels(); p.paint(FULL, C, { tone: -0.6, detail: (x, y) => 1.3 - Math.hypot(x - 48, y - 44) / 40 }); for (const x of [8, 26, 70, 88]) column(p, x, 66, 58, 1.2, C, 0.1); floor(p, 64, K, -0.1);
    p.paint(flat(40, 28, 16, 34), J, { tone: 0.3 }).paint(ellipse(48, 28, 8, 7), J, { tone: 0.6 }).paint(ellipse(48, 32, 3.4, 4), G, { tone: 1.1 }).paint(curve([[43, 50], [44, 37], [52, 37], [53, 50]]), G, { tone: 0.8 });
    table(p, 50, 88, 38, 12); pan(p, 50, 76, 0.95, 1.6); coins(p, 39.6, 64.4, 3); p.paint(curve([[58, 67], [62, 67], [61, 60], [59, 60]]), I, { tone: 0.7 });
    crassus(p, 20, 91, 1.95, { look: 0.8, right: [6.6, -13], left: [-3, -9] }); cassius(p, 82, 91, 1.85, { look: -0.8, left: [-6, -13], right: [5, -8] }); sheet(p, 69, 66, 8, 10); coins(p, 50, 95, 13, 5); chest(p, 34, 95, 10, 6, G);
    return p;
  },
  // 손바닥을 펴 보이는 늙은 사신
  suPalm() {
    const p = pavilion(R, { floorInk: L, open: INK.dawn }); tentsFar(p, [42, 54], 60, 0.5, C); eagle(p, 88, 74, 44, 1.1);
    seat(p, 73, 88, 1.15); crassus(p, 73, 80, 1.75, { sit: true, look: -0.8, right: [6, -9] }); cassius(p, 91, 92, 1.4, { look: -0.8, pose: 'hip' });
    vagises(p, 32, 90, 2.1, { look: 0.8, left: [-5.4, -8], right: [7.6, -16.6] }); const [x, y] = [48, 55]; p.paint(ellipse(x, y, 3.4, 3.8), T, { tone: 0.8 }); for (const [dx, dy] of [[-2.8, -6.4], [-0.9, -7.8], [1.1, -7.4], [3, -5.8]]) p.paint(limb(x + dx * 0.7, y - 2.4, 0.95, x + dx, y + dy, 0.8), T, { tone: 0.9 }); p.paint(limb(x - 2.6, y + 0.6, 0.95, x - 5.4, y - 2, 0.85), T, { tone: 0.8 }).line(T, 0, x - 2, y - 0.4, x + 2, y - 1.4, 0.6).line(T, 0, x - 1.6, y + 1.4, x + 1.8, y + 0.4, 0.6);
    par(p, 10, 91, 1.45, N, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 천막과 거울을 내리고 화살을 싣는 낙타 떼
  suCamels() {
    const p = dusk(); sun(p, 20, 26, 7); dune(p, 56, 9, 5); ground(p, 54, D, 0.2); for (const [x, y, s] of [[84, 58, 0.42], [68, 56, 0.4], [52, 57, 0.42], [36, 56, 0.4]]) camel(p, x, y, s, { load: R });
    loaded(p, 66, 82, 1.45); camelMan(p, 44, 92, 1.6, 0.8); su(p, 19, 91, 2.05, { look: 0.8, right: [6.6, -14], left: [-4, -9] });
    p.paint(limb(88, 94, 0.8, 91, 97, 0.8), G, { tone: 0.9 }).paint(ellipse(86, 90, 4.4, 5.2), G, { tone: 1 }).paint(ellipse(86, 90, 3.2, 4), W, { tone: 1 }); arrows(p, 59, 95, 1, 7); arrows(p, 69, 96, 0.9, 6);
    return p;
  },
  // 산길을 그린 지도를 펴는 아르메니아 왕
  suArmenia() {
    const p = pavilion(R, { floorInk: J, open: INK.dawn }); p.paint(shape([[34, 60], [42, 38], [48, 46], [53, 34], [62, 60]], { round: 0.05 }), INK.far, { tone: 0.6 }).paint(shape([[40, 44], [42, 38], [45, 43]], { round: 0 }), W, { tone: 1 }).paint(shape([[50, 42], [53, 34], [56, 42]], { round: 0 }), W, { tone: 1 });
    table(p, 48, 90, 34, 12); p.paint(shape([[32, 78], [36, 70], [61, 70], [65, 78]], { round: 0 }), C, { tone: 0.9 }); for (const [x, y] of [[41, 75], [46, 73], [51, 75]]) p.paint(shape([[x - 2, y + 1], [x, y - 2], [x + 2, y + 1]], { round: 0 }), L, { tone: 0.7 }); p.line(R, 2, 36, 77, 58, 72, 0.8);
    iran(p, 20, 91, 1.95, Z, { cap: 'none', look: 0.8, beard: H, long: 0.8, right: [7.6, -10], left: [-5, -8] }); const a = at(20, 91, 1.95); for (const dx of [-3, -1, 1, 3]) p.paint(shape([a(dx - 1, -23), a(dx, -29.6), a(dx + 1, -23)], { round: 0 }), Z, { tone: 1 }); p.paint(limb(...a(-4, -22.8), 1.2, ...a(4, -22.8), 1.2), G, { tone: 1.2 });
    crassus(p, 78, 91, 1.95, { look: 0.8, left: [-5.6, -8], right: [6.4, -13.4] }); eagle(p, 92, 70, 38, 0.8);
    return p;
  },
  // 번개 치는 강과 끊어진 배다리, 뽑히지 않는 독수리
  suBridge() {
    const p = gloom(); p.paint(shape([[66, 0], [60, 14], [65, 15], [57, 32], [70, 13], [65, 12], [72, 0]], { round: 0 }), Y, { tone: 2.4 }); ridge(p, N, 44, 6, 8, -0.4); waves(p, P, 42, -0.4);
    for (const [x, y, t] of [[8, 58, 0], [24, 57, 0], [40, 59, 0.1], [78, 54, 0], [91, 53, 0]]) p.paint(curve([[x - 9, y], [x + 9, y], [x + 6, y + 6], [x - 6, y + 6]]), L, { tone: t }); p.paint(shape([[-2, 53], [44, 53], [47, 57], [-2, 57]], { round: 0 }), L, { tone: 0.9, detail: (x) => (mod(x, 5) < 0.8 ? -1.2 : 0.2) }).paint(shape([[74, 49], [98, 48], [98, 52], [72, 53]], { round: 0 }), L, { tone: 0.7, detail: (x) => (mod(x, 5) < 0.8 ? -1.2 : 0.2) }); for (const [x, y, r] of [[54, 58, 14], [61, 63, -20], [68, 57, 30]]) p.paint(limb(x - 4, y + r * 0.1, 1.2, x + 4, y - r * 0.1, 1.2), L, { tone: 0.8 });
    ground(p, 70, J, -0.4); eagle(p, 48, 88, 36, 1.5); legion(p, 32, 93, 1.75, R, { look: 0.8, left: [5.4, -14], right: [8.4, -11], stride: 1.6 }); legion(p, 65, 93, 1.75, R, { metal: S, look: -0.8, left: [-8.4, -12], right: [-5.6, -15], stride: 1.6 });
    p.paint(curve([[76, 92], [78, 86], [90, 86], [92, 92], [84, 95]]), L, { tone: 0.6 }).paint(ellipse(84, 87, 6, 2), INK.umber, { tone: 0.8, detail: (x, y) => (mod(x * 2 + y * 3, 3) < 1 ? 1 : -0.4) }); crassus(p, 10, 92, 1.4, { look: 0.8, right: [6.4, -19] });
    return p;
  },
  // 사막으로 가는 곧은 길을 가리키는 친절한 사람
  suGuide() {
    const p = daylight(); sun(p, 76, 12, 6); dune(p, 52, 8, 3, 0.2); ground(p, 50, D, 0.3); p.paint(curve([[-2, 60], [18, 54], [30, 60], [26, 72], [8, 82], [-2, 84]]), P, { tone: 0.5, detail: (x, y) => (mod(x + y * 3, 8) < 2 ? 0.9 : 0) }); rushes(p, 2, 88, 7, V, 0.8); for (const x of [8, 20]) palm(p, x, 56, 0.6);
    p.paint(curve([[56, 96], [66, 60], [70, 52], [72, 52], [76, 62], [88, 96]]), D, { tone: 0.9 });
    iran(p, 63, 91, 2, O, { cloth: O, band: W, beard: H, long: 0.8, look: -0.8, left: [-5, -9], right: [8.8, -17.6] }); crassus(p, 35, 91, 1.9, { look: 0.8, right: [5.6, -12] }); cassius(p, 12, 93, 1.6, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 끝없는 모래와 빈 물주머니
  suThirst() {
    const p = daylight(); p.paint(ellipse(48, 12, 9, 9), INK.dawn, { tone: 3 }); dune(p, 46, 9, 7, 0.4); dune(p, 56, 8, 2, 0.2); ground(p, 58, D, 0.3); for (let k = 0; k < 9; k += 1) legion(p, 30 + k * 7, 58 + (k % 2), 0.5, R, { spear: true }); eagle(p, 60, 56, 16, 0.5);
    legion(p, 26, 90, 1.85, R, { look: 0.8, metal: L, left: [-2, -17], right: [2.6, -19], stride: 1.3 }); p.paint(curve([[30, 55], [36, 52], [40, 56], [38, 61], [31, 60]]), INK.hide, { tone: 0.5 }).paint(ellipse(34, 64, 0.7, 1.2), P, { tone: 1.6 });
    kneeler(p, 55, 92, 1.7, R, { side: -1, hat: I }); horseman(p, 80, 74, 0.95, O, { coat: INK.horse, metal: C, run: true }); footprints(p, [[68, 78], [64, 82], [70, 86], [74, 82], [78, 90], [84, 86]]);
    p.paint(curve([[10, 92], [8, 86], [14, 84], [18, 88], [16, 93]]), INK.hide, { tone: 0.2 });
    return p;
  },
  // 외투로 갑옷을 덮은 군대와 북을 살피는 수레나
  suCloaks() {
    const p = daylight(); sun(p, 12, 16, 5); dune(p, 50, 7, 4, 0.2); ground(p, 50, D, 0.1); for (const [x, y] of [[56, 60], [74, 62], [91, 60]]) heavy(p, x, y, 0.72, { cloak: true }); dust(p, [[62, 63, 8], [84, 65, 9]], 0.4);
    kettledrum(p, 60, 86, 1.6); par(p, 78, 92, 1.85, A, { look: -0.8, left: [-6.6, -13], right: [-4, -10] }); p.paint(limb(66, 68, 0.8, 60, 74, 0.8), L, { tone: 0.9 }).paint(ellipse(60, 74.4, 1.6, 1.6), C, { tone: 1 });
    su(p, 30, 91, 2.15, { war: true, look: 0.8, right: [6.8, -14], left: [-4.4, -9] }); p.paint(curve([[14, 92], [16, 66], [24, 56], [27, 60], [23, 74], [24, 92]]), L, { tone: 0.5 }); p.paint(ellipse(46.6, 57, 3.2, 4.2), G, { tone: 1 }).paint(ellipse(46.6, 57, 2.2, 3.2), W, { tone: 1.2 });
    return p;
  },
  // 모래 언덕의 푸블리우스와 두 그리스 사람
  suHill() {
    const p = dusk(); sun(p, 82, 28, 8); dune(p, 60, 8, 6, -0.2); p.paint(curve([[-4, 96], [-4, 66], [20, 54], [48, 50], [76, 55], [100, 68], [100, 96]]), D, { tone: 0.1, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 1.6 });
    for (const [x, y] of [[20, 58], [80, 60], [90, 64], [10, 62]]) shield(p, x, y + 4, 0.7); spears(p, [16, 24, 76, 86], 62, 20);
    legion(p, 48, 89, 2, R, { metal: L, look: 0, left: [-7.6, -13], right: [7.4, -13] }); p.paint(curve([[31, 61], [36, 58], [38, 63], [34, 66]]), C, { tone: 0.8, detail: (x, y) => (mod(x + y, 2.4) < 0.6 ? -1 : 0.3) });
    greek(p, 27, 92, 1.75, C, { hair: I, look: 0.8, right: [5.8, -14], left: [-4.6, -10] }); greek(p, 70, 92, 1.75, V, { hair: L, look: -0.8, left: [-5.6, -14] }); p.paint(curve([[84, 94], [82, 88], [88, 86], [92, 90], [90, 95]]), INK.hide, { tone: 0.3 }); birds(p, [[30, 18, 4], [40, 24, 3], [22, 28, 3]]);
    return p;
  },
  // 줄 사이를 걸으며 외치는 아버지
  suFather() {
    const p = gloom(); sun(p, 48, 34, 7); dune(p, 54, 7, 9, -0.4); ground(p, 54, D, -0.3); p.paint(limb(74, 53, 0.5, 74, 26, 0.5), L, { tone: 0.5 }).paint(shape([[74, 22], [76, 27], [72, 27]], { round: 0 }), S, { tone: 1 }).paint(curve([[74, 28], [84, 27], [86, 34], [74, 36]]), A, { tone: 0.8 }); for (const x of [64, 74, 84, 92]) horseman(p, x, 58, 0.45, A, { coat: B, metal: I, run: false }); dust(p, [[78, 60, 12]], 0);
    row(p, [6, 18], 76, 1.15, { look: 0.8 }); row(p, [80, 92], 78, 1.15, { look: -0.8 }); row(p, [10, 87], 94, 1.6);
    crassus(p, 48, 92, 2.2, { cloth: N, look: 0, left: [-7.8, -14], right: [6.6, -21] }); tears(p, 48, 92, 2.2);
    return p;
  },
  // 외투를 뒤집어쓰고 누운 크라수스와 다친 사람을 돌보는 의원
  suNight() {
    const p = starry(); moon(p, 80, 14, 5); ridge(p, N, 56, 6, 5, -0.6); ground(p, 54, D, -1); for (const [x, y] of [[62, 60], [74, 58], [88, 61]]) { halo(p, x, y, 3); flame(p, x, y + 1, 0.4); } tentsFar(p, [20, 34, 8], 60, 0.7, R);
    p.paint(curve([[4, 80], [8, 72], [20, 68], [34, 70], [42, 76], [42, 82], [6, 83]]), N, { tone: 0.6, detail: (x, y) => (mod(x + y * 0.5, 6) < 0.9 ? -1 : 0.2) }); for (const x of [2.6, 5]) p.paint(ellipse(x, 82, 2.6, 1.7), L, { tone: 0.8 }); shield(p, 48, 78, 0.8);
    fire(p, 90, 90, 0.8); healer(p, 72, 90, 1.8, { look: -0.8, reach: [-7, -9] });
    p.paint(shape([[32, 92], [68, 91], [70, 96], [32, 97]], { round: 0.1 }), L, { tone: 0.4 }); p.paint(curve([[42, 93], [46, 87], [62, 87], [68, 93]]), R, { tone: 0.6, detail: (x) => (mod(x, 5) < 0.8 ? -0.8 : 0.2) }); sleeper(p, 38, 89, 3.8, { skin: F, hat: L }); p.paint(limb(34.6, 86, 1.2, 41.6, 86, 1.2), C, { tone: 1 }); p.paint(ellipse(22, 92, 4, 1.6), G, { tone: 0.8 }).paint(ellipse(22, 91.4, 3.2, 1), P, { tone: 1 });
    return p;
  },
  // 성벽 위의 카시우스와 아래에서 이름을 부르는 통역
  suWallCall() {
    const p = daylight(); sun(p, 86, 14, 5); ground(p, 62, D, 0.2); wall(p, 74, 34, { ink: J, tone: 0.1, to: 58, towers: [12, 50], gate: 31 }); cassius(p, 31, 44, 1.2, { look: 0.8, right: [5, -13] }); crassus(p, 20, 44, 1.0, { look: 0.8 }); p.paint(flat(14, 39, 28, 6), J, { tone: 0.5, detail: (x, y) => (mod(x, 6) < 0.7 || mod(y, 3) < 0.6 ? -1 : 0.2) });
    par(p, 48, 93, 1.75, P, { beard: null, look: -0.8, left: [-3, -18.4], right: [2.8, -18.4] }); su(p, 76, 92, 2.05, { war: true, look: -0.8, left: [-5.6, -10] }); banner(p, A, 91, 90, 46); par(p, 90, 94, 1.35, A, { armor: true, look: -0.8 });
    return p;
  },
  // 궁수자리 별 아래 갈대 늪의 길잡이
  suScorpion() {
    const p = starry(); ridge(p, N, 58, 6, 11, -0.6); p.paint(flat(0, 56, SIZE, 40), INK.grass, { tone: -1.3, detail: (x, y) => (cloud(x, y * 2, 8, 3) - 0.5) * 1.6 }); for (const [x, y, w] of [[30, 70, 26], [72, 82, 24], [18, 90, 20]]) p.paint(ellipse(x, y, w, 5), P, { tone: -0.5, detail: (u, v) => (mod(u + v * 3, 11) < 2 ? 1 : 0) });
    const bow = [[62, 12], [70, 8], [78, 13], [80, 22], [74, 30]]; bow.forEach(([x, y], i) => { p.paint(ellipse(x, y, 1.2, 1.2), Y, { tone: 2.4, edge: false }); if (i) p.line(INK.far, 3, bow[i - 1][0], bow[i - 1][1], x, y, 0.5); }); p.line(INK.far, 2, 62, 12, 74, 30, 0.4).line(INK.far, 3, 58, 28, 84, 14, 0.5); for (const [x, y] of [[58, 28], [84, 14]]) p.paint(ellipse(x, y, 1.2, 1.2), Y, { tone: 2.4, edge: false });
    greek(p, 25, 92, 1.8, D, { hair: L, long: 0.6, look: 0.8, left: [-6.6, -18], right: [6.6, -9] }); p.paint(limb(13, 60, 0.8, 13, 50, 0.9), L, { tone: 0.8 }); halo(p, 13, 46, 7); fire(p, 13, 51, 0.5); cassius(p, 72, 92, 1.85, { look: -0.8, right: [5.8, -21.6], left: [-4.6, -9] }); crassus(p, 50, 90, 1.6, { look: -0.8, left: [-5, -9] });
    rushes(p, 80, 95, 6, INK.bamboo, 1); rushes(p, 34, 96, 5, INK.bamboo, 0.9);
    return p;
  },
  // 활시위를 풀고 오른손을 내미는 수레나
  suUnstrung() {
    const p = daylight(); ridge(p, K, 48, 12, 6, 0); p.paint(curve([[46, 62], [64, 40], [84, 32], [100, 34], [100, 70], [46, 70]]), J, { tone: 0.1, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 }); ground(p, 60, INK.bamboo, 0); row(p, [74, 84, 93], 46, 0.75, { look: -0.8 }); shield(p, 79, 48, 0.6); shield(p, 89, 48, 0.6);
    steed(p, 28, 90, 1.7, D, { saddle: A }); su(p, 27, 76, 1.9, { war: true, look: 0.8, left: [-6, -10.6], right: [9.4, -13] }); p.paint(curve([[20, 63], [35, 63], [41, 78], [36, 82], [18, 82], [15, 76]]), A, { tone: 0.6, detail: (x) => (mod(x, 4) < 0.7 ? -0.8 : 0.2) }).paint(limb(15.6, 81, 0.8, 39, 81, 0.8), G, { tone: 1.2 }).paint(limb(31, 68, 3.4, 33, 78, 2.8), A, { tone: 1 }).paint(limb(33, 78, 2.6, 34, 86, 2.2), L, { tone: 0.8 }).paint(ellipse(36, 87.4, 3.6, 2), L, { tone: 0.9 });
    p.paint(curve([[8, 46], [14, 46], [17, 56], [15, 64], [17, 74], [12, 80], [15, 73], [12.6, 64], [14.8, 56], [12.4, 48]]), C, { tone: 0.8 }).line(W, 4, 9, 46.4, 6, 62, 0.6).line(W, 4, 6, 62, 9, 72, 0.6);
    vagises(p, 60, 93, 1.6, { look: 0.8, pose: 'fold' }); par(p, 78, 93, 1.45, A, { armor: true, look: 0.8, pose: 'open' });
    return p;
  },
  // 방패를 두드리는 군사들 사이로 언덕을 내려가는 크라수스
  suDescent() {
    const p = gloom(); sun(p, 20, 30, 6); ridge(p, N, 58, 8, 3, -0.4); ground(p, 60, INK.bamboo, -0.4); p.paint(curve([[100, 24], [78, 28], [60, 44], [40, 66], [10, 96], [100, 96]]), J, { tone: 0, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 }); p.paint(curve([[22, 96], [46, 72], [64, 54], [70, 56], [58, 76], [46, 96]]), D, { tone: 0.6 });
    row(p, [70, 82, 92], 46, 0.95, { look: -0.8 }); for (const x of [76, 87]) shield(p, x, 50, 0.8); row(p, [80, 92], 88, 1.5, { look: -0.8 }); shield(p, 86, 92, 1.1);
    legion(p, 62, 76, 1.45, R, { crest: R, look: -0.8 }); crassus(p, 41, 89, 1.95, { look: -0.8, left: [-5.8, -9] }); for (const [x, y] of [[8, 74], [18, 72]]) steed(p, x, y, 0.62, D, { saddle: A }); kneeler(p, 17, 90, 1.5, A, { side: 1, hat: INK.ginger, skin: T });
    return p;
  },
  // 금 재갈을 물린 말
  suGolden() {
    const p = dusk(); sun(p, 16, 24, 6); ridge(p, K, 52, 12, 9, -0.2); ground(p, 56, INK.bamboo, -0.1);
    steed(p, 42, 88, 2, W, { saddle: A }); p.paint(limb(71.6, 52.6, 0.9, 69.8, 60.4, 0.9), G, { tone: 1.4 }).paint(limb(63.4, 50.6, 0.6, 71, 56, 0.6), G, { tone: 1.2 }).paint(ellipse(70.4, 60.6, 1.5, 1.5), G, { tone: 1.6 }); p.line(G, 4, 69.6, 61, 52, 66, 0.8).line(G, 4, 52, 66, 34, 64, 0.8);
    p.paint(curve([[32, 66], [50, 65], [52, 78], [31, 79]]), A, { tone: 0.7 }).paint(limb(31, 78, 0.8, 52, 77.6, 0.8), G, { tone: 1.2 });
    su(p, 15, 92, 2.1, { war: true, look: 0.8, right: [7, -12.6] }); crassus(p, 87, 92, 1.95, { look: -0.8, left: [-5.2, -9], right: [4, -8] }); iran(p, 37, 95, 1.25, L, { cap: 'none', beard: W, hair: W, long: 1.4, look: 0.8, pose: 'fold' });
    return p;
  },
  // 싸움이 끝난 언덕에 남은 것들
  suAfter() {
    const p = dusk(); sun(p, 50, 34, 9); ridge(p, K, 56, 11, 4, -0.4); ground(p, 58, INK.bamboo, -0.4); stones(p, 82, 62, 10, 7, 5);
    shield(p, 14, 88, 1.3); p.paint(limb(26, 92, 0.9, 32, 58, 0.9), L, { tone: 0.6 }); eagle(p, 44, 84, 20, 1); p.paint(curve([[48, 90], [56, 84], [68, 86], [74, 91], [66, 95], [52, 95]]), R, { tone: 0.3, detail: (x, y) => (mod(x + y, 5) < 0.8 ? -1 : 0.2) }); for (const [x, t] of [[56, 0.6], [60, 0.9], [64, 0.5]]) p.paint(limb(x - 6, 93, 1.1, x + 10, 89, 1.1), D, { tone: t }); p.paint(limb(55, 90, 0.9, 58, 94, 0.9), R, { tone: 0.9 });
    p.paint(curve([[34, 95], [31, 86], [36, 82], [42, 86], [41, 94]]), L, { tone: 0.5 }).paint(ellipse(36, 91, 2.6, 3), G, { tone: 1.3 }).paint(ellipse(36, 91, 1.2, 1.6), L, { tone: 0.2 });
    su(p, 82, 90, 2, { war: true, look: -0.8, left: [-5, -9], right: [4.6, -9] }); par(p, 22, 72, 1.1, A, { armor: true, look: 0.8, pose: 'raise' }); row(p, [54, 62, 70], 68, 0.7, { look: 0.8, spear: false }); birds(p, [[20, 20, 4], [30, 14, 3], [74, 18, 4]]);
    return p;
  },
  // 우스운 행렬. 닮은 포로와 노래꾼
  suMock() {
    const p = daylight(); wall(p, 50, 22, { ink: J, tone: 0.2, towers: [18, 52, 84] }); for (const [x, c] of [[6, V], [34, P], [66, Y], [94, R]]) folk(p, x, 50, 0.8, c, { look: x > 48 ? -0.8 : 0.8, pose: 'raise' }); ground(p, 54, D, 0.3); for (let k = 0; k < 26; k += 1) p.paint(ellipse(noise(k, 1, 3) * 96, 58 + noise(k, 2, 3) * 36, 1.2, 0.8), k % 2 ? R : Y, { tone: 1, edge: false });
    camel(p, 84, 80, 0.95, { load: R }); folk(p, 81, 66, 0.9, A, { robe: false, look: 0.8, right: [4, -18] }); p.paint(limb(85, 51, 0.6, 94, 46, 1.3), G, { tone: 1.1 });
    steed(p, 45, 88, 1.55, INK.horse, { saddle: G }); person(p, 44, 74, 1.7, X, { robe: true, sit: false, hat: I, look: -0.4, pose: 'fold' }); p.paint(curve([[32, 66], [56, 66], [60, 82], [30, 82]]), X, { tone: 0.6, detail: (x) => (mod(x, 4) < 0.8 ? -0.9 : 0.2) });
    for (const [x, c] of [[12, Y], [24, V]]) { folk(p, x, 93, 1.5, c, { hat: L, look: 0.8, right: [4.6, -13], left: [-1, -11] }); } p.paint(curve([[25, 82], [22, 74], [23, 67], [25, 67], [25.4, 74], [28, 79], [32, 79], [34.6, 74], [35, 67], [37, 67], [38, 74], [35, 82]]), G, { tone: 0.9 }).paint(limb(22.4, 68.6, 0.7, 37.6, 68.6, 0.7), L, { tone: 0.9 }); for (const x of [27.4, 30, 32.6]) p.line(W, 4, x, 69, x, 79, 0.5); toga(p, 76, 94, 1.35, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 앞뒤로 자루를 멘 사람의 그림을 가리키는 원로
  suSenate() {
    const p = new Pixels(); p.paint(FULL, C, { tone: -0.4, detail: (x, y) => 1.1 - Math.hypot(x - 46, y - 34) / 42 }); p.paint(flat(28, 12, 40, 34), J, { tone: 0.4 }).paint(flat(30, 14, 36, 30), C, { tone: 1 });
    folk(p, 47, 43, 1.05, L, { robe: false, legs: D, hat: L, look: 0.8, stride: 1.4 }); p.paint(limb(41, 26, 0.7, 56, 25, 0.7), L, { tone: 0.6 }).paint(ellipse(58, 31, 3.6, 5), Y, { tone: 0.7 }).paint(ellipse(37, 33, 5, 6.6), A, { tone: 0.5 });
    for (const x of [10, 86]) column(p, x, 66, 56, 1.1, C, 0.3); floor(p, 64, K, 0.2); for (const [x, c] of [[43, I], [54, W], [90, L]]) greek(p, x, 72, 0.95, C, { hair: c, sit: true, look: x > 48 ? 0.8 : 0.4 });
    greek(p, 24, 92, 1.9, C, { hair: W, long: 1.8, look: 0.8, right: [6.4, -18.6], left: [-4, -9] }); su(p, 72, 92, 2.05, { look: -0.8, left: [-6.6, -14], right: [5, -8] }); p.paint(shape([[52, 62], [60, 60], [61, 70], [53, 72]], { round: 0.1 }), L, { tone: 0.8 }).paint(shape([[53.4, 63.4], [59, 62], [59.8, 68.6], [54.4, 70]], { round: 0 }), C, { tone: 1.1, detail: (x, y) => (mod(y, 1.8) < 0.6 ? -1.6 : 0.2) });
    return p;
  },
  // 잔치의 비극 배우와 두 왕
  suBacchae() {
    const p = hall(48, 40, { tone: 0.3, rug: Z, drape: Z, night: true }); for (const x of [8, 88]) { altar(p, x, 74, 0.9); halo(p, x, 54, 6); }
    seat(p, 24, 80, 1); king(p, 24, 73, 1.45, { sit: true, look: 0.8 }); seat(p, 72, 80, 1); iran(p, 72, 73, 1.45, Z, { sit: true, cap: 'none', long: 0.8, look: -0.8 }); const a = at(72, 73 + 6.4 * 1.45, 1.45); for (const dx of [-3, -1, 1, 3]) p.paint(shape([a(dx - 1, -23), a(dx, -28.6), a(dx + 1, -23)], { round: 0 }), Z, { tone: 1 }); p.paint(limb(...a(-4, -22.8), 0.9, ...a(4, -22.8), 0.9), G, { tone: 1.2 });
    person(p, 48, 93, 1.95, V, { robe: true, hat: H, look: 0, left: [-7, -17], right: [7.6, -13] }); const b = at(48, 93, 1.95); for (let k = -3; k <= 3; k += 1) p.paint(ellipse(...b(k * 1.2, -23.4 + Math.abs(k) * 0.4), 1.7, 1.2), V, { tone: 1 }); mask(p, 64, 66, 1.35); p.paint(limb(34, 95, 0.9, 34, 52, 0.9), L, { tone: 0.8 }).paint(ellipse(34, 49, 2.8, 4), V, { tone: 0.9 }).paint(curve([[33, 56], [37, 62], [33, 70], [36, 78], [33, 84], [34, 76], [31, 69], [34, 62]]), V, { tone: 1 });
    table(p, 15, 95, 20, 9); goblet(p, 10, 86, 1); goblet(p, 19, 86, 1); p.paint(ellipse(85, 93, 6, 2), G, { tone: 1 }); for (const [dx, dy] of [[-3, -2], [0, -2.4], [3, -2], [-1.4, -4], [1.6, -4]]) p.paint(ellipse(85 + dx, 93 + dy, 1.7, 1.7), X, { tone: 0.9 });
    return p;
  },
  // 왕의 문 앞에 선 수레나와 북을 치는 할아버지
  suLastCrown() {
    const p = dusk(); iwan(p, 56, 72, 1.1, { ink: J, tone: 0, dark: R }); ground(p, 70, K, -0.1); p.paint(curve([[44, 96], [48, 72], [64, 72], [72, 96]]), R, { tone: 0.5 }); seat(p, 56, 71, 0.7); king(p, 56, 67, 0.95, { sit: true, look: 0 });
    for (const x of [38, 75]) par(p, x, 78, 1.1, A, { armor: true, spear: true, look: x < 50 ? 0.8 : -0.8 }); su(p, 57, 95, 1.95, { back: true, left: [-3.6, -15], right: [3.6, -15] }); p.paint(ellipse(57, 53.6, 6.6, 7.4), H, { tone: 0.6, detail: waveLine }).paint(curve([[51, 56], [63, 56], [65, 73], [57, 75], [49, 73]]), H, { tone: 0.4, detail: waveLine }).paint(limb(50.6, 51.6, 0.9, 63.4, 51.6, 0.9), G, { tone: 1.3 });
    grandpa(p, 20, 90, 1.7, { look: 0.8, left: [1, -12], right: [7.4, -13] }); kettledrum(p, 32, 94, 1.25); p.paint(limb(33, 69, 0.7, 31, 80, 0.7), L, { tone: 0.9 }); halo(p, 88, 46, 5); flame(p, 88, 49, 0.6); p.paint(limb(88, 92, 1, 88, 50, 1), G, { tone: 0.7 });
    return p;
  },
  // 물길 옆 포도밭의 늙은 포로와 의원
  suMargiana() {
    const p = daylight(); sun(p, 80, 14, 6); ridge(p, INK.far, 42, 9, 6, 0.4); ground(p, 42, V, -0.1); wall(p, 50, 12, { ink: J, tone: 0.4, from: 46, towers: [62, 88] }); for (const x of [8, 18, 28]) cypress(p, x, 50, 20, 0.1);
    p.paint(curve([[26, 49], [44, 49], [52, 66], [60, 96], [36, 96], [38, 72], [36, 58]]), P, { tone: 0.8, detail: (x, y) => (mod(x + y * 2, 9) < 2 ? 0.9 : 0) }); for (const [x, y, s] of [[70, 62, 0.8], [88, 64, 0.8], [8, 66, 0.9]]) { p.paint(limb(x, y, 0.8 * s, x, y - 14 * s, 0.8 * s), L, { tone: 0.6 }); for (const [dx, dy] of [[-5, -13], [0, -16], [5, -13], [-2, -10], [3, -10]]) p.paint(ellipse(x + dx * s, y + dy * s, 4 * s, 3 * s), V, { tone: 0.8 }); for (const [dx, dy] of [[-3, -8], [2, -7]]) p.paint(ellipse(x + dx * s, y + dy * s, 1.8 * s, 2.6 * s), X, { tone: 0.9 }); }
    greek(p, 24, 92, 1.85, D, { hair: W, long: 0.8, look: 0.8, right: [7, -13] }); p.paint(limb(37, 58, 0.8, 39, 92, 0.8), L, { tone: 0.8 }).paint(shape([[35.6, 90], [42, 89], [42, 96], [36.6, 97]], { round: 0.1 }), I, { tone: 0.8 });
    healer(p, 72, 92, 1.8, { look: -0.8, reach: [-5.6, -9] }); folk(p, 88, 93, 1.1, Y, { hat: H, look: -0.8, robe: false, legs: C }); p.paint(curve([[86, 79], [94, 78], [93, 86], [87, 87]]), L, { tone: 0.8 }).paint(ellipse(90, 78.6, 4, 1.2), P, { tone: 1 }); p.paint(ellipse(66, 78, 3.4, 1.4), L, { tone: 0.8 }); for (const dx of [-1.8, 0.2, 2]) p.paint(ellipse(66 + dx, 76.4, 1.3, 1.4), X, { tone: 1 });
    return p;
  },
};

// 화살을 싣는 낙타 몰이꾼. 머리에 천을 감았다
function camelMan(p, x, y, s, look) {
  iran(p, x, y, s, D, { cap: 'none', beard: H, long: 0.6, skin: U, look, left: [3.6, -13], right: [7, -17], robe: false, legs: C });
  const a = at(x, y, s); p.paint(curve([a(-4.4, -21.6), a(-4.6, -25), a(-1.4, -27.6), a(2.4, -27.2), a(4.8, -24.6), a(4.4, -21.6), a(0, -23)]), C, { tone: 0.8, detail: (u, v) => (mod(v + u * 0.5, 2.4) < 0.7 ? -1 : 0.3) });
}
