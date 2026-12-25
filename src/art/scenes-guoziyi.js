import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, flakes, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { at, chinBeard, commoner, earth, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { field, paving, sun, wall } from './scenes-hellas.js';
import { arrowAt, bowAt, day, hallRoom, house, hu, lances, woman } from './scenes-huoqubing.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar, lattice, pot } from './scenes-qijiguang.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, willow } from './scenes-tang.js';
import { cart, dust, goblet, smoke, tears } from './scenes-timur.js';
import { grazing } from './scenes-steppe.js';
import { armorStand, bowl, desk, elder, lantern, moon, mound, slab, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 곽자의 편의 배경. 한 상에서 말하지 않던 두 장수, 침상 곁의 숙종, 주작대로의 북, 칼을 든 어머니, 투구를 벗은 노장, 열어 둔 대문, 노기의 문병은 『자치통감』과 『구당서』,
// 두목의 글에 나온 장면이고, 직녀의 수레는 『태평광기』의 전설이다. 사람과 집, 옷의 모습은 게임용 각색이다. 사람을 죽인 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, P = INK.huanchu, J = INK.jujube, Q = INK.bamboo;
const M = INK.tang, X = INK.dayan, Z = INK.huihe, O = INK.tubo;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const planks = (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : (cloud(x * 0.3, y * 2, 6, 3) - 0.5) * 0.8);

// ---- 사람

// 검은 복두. 뒤로 두 끝이 늘어진다
const putou = (p, x, yy, s, cloth = B) => {
  const a = at(x, yy, s);
  for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -23.6), a(side * 5.8, -22), a(side * 6.2, -18), a(side * 4.8, -19.6), a(side * 3.8, -21.6)]), cloth, { tone: side < 0 ? 0.9 : 0.4 });
  p.paint(curve([a(-4.1, -22), a(-3.8, -25.4), a(0, -27), a(3.8, -25.4), a(4.1, -22), a(0, -23.4)]), cloth, { tone: 1 }).paint(ellipse(...a(-1.6, -27.4), 2 * s, 1.6 * s), cloth, { tone: 1.3 }).paint(ellipse(...a(1.6, -27.4), 2 * s, 1.6 * s), cloth, { tone: 0.9 });
};
// 둥근 깃 옷에 복두를 쓴 사람
export const lord = (p, x, y, s, ink = J, { beard = INK.hair, long = 1.4, cloth = B, skin = F, hatless = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin, robe: true, tone: 0.5, ...more, wear: () => { if (!more.back) p.paint(curve([a(-3, -17), a(0, -15.2), a(3, -17), a(2.4, -15), a(0, -13.6), a(-2.4, -15)]), C, { tone: 0.7 }); p.paint(limb(...a(-3.6, -10), 0.7 * s, ...a(3.6, -10), 0.7 * s), B, { tone: 0.8 }).paint(ellipse(...a(0.6, -10), 0.9 * s, 0.8 * s), G, { tone: 1.2 }); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  if (!hatless) putou(p, x, yy, s, cloth); else p.paint(ellipse(...a(0, -27), 1.7 * s, 1.5 * s), beard ?? INK.hair, { tone: 0.6 });
};
export const plateOf = (p, x, yy, s, metal, disc) => { const a = at(x, yy, s); p.paint(curve([a(-3.6, -16.4), a(3.6, -16.4), a(3.4, -8.8), a(-3.4, -8.8)]), metal, { tone: 0.8, detail: (u, v) => (Math.floor((v - yy) / s * 1.1 + 60) % 2 === 0 ? -0.8 : 0.4) }); for (const d of [-1.7, 1.7]) p.paint(ellipse(...a(d, -13.4), 1.4 * s, 1.4 * s), disc, { tone: 1.3 }); p.paint(limb(...a(-3.6, -9), 0.6 * s, ...a(3.6, -9), 0.6 * s), L, { tone: 0.6 }); };
// 곽자의. young 검은 수염, old 흰 수염, plate 갑옷과 자줏빛 전포
const guo = (p, x, y, s, { young = false, old = false, plate = false, ink = plate ? P : old ? P : J, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s), hair = young ? INK.hair : old ? E : I;
  if (plate) p.paint(curve([a(-3.6, -16.6), a(-6.6, -12), a(-7.6, -3), a(-4, -2), a(4, -2), a(7.6, -3), a(6.6, -12), a(3.6, -16.6)]), P, { tone: -0.2, detail: (u) => (Math.floor((u - x) / s + 60) % 4 === 0 ? -0.7 : 0.1) });
  person(p, x, y, s, plate ? M : ink, { hat: hair, skin: T, robe: !plate, legs: L, tone: 0.5, ...more, wear: () => { if (more.back) return; if (plate) plateOf(p, x, yy, s, S, G); else p.paint(curve([a(-3, -17), a(0, -15.2), a(3, -17), a(2.4, -15), a(0, -13.6), a(-2.4, -15)]), C, { tone: 0.7 }).paint(limb(...a(-3.6, -10), 0.7 * s, ...a(3.6, -10), 0.7 * s), B, { tone: 0.8 }); } });
  if (!more.back) chinBeard(p, x, yy, s, hair, young ? 0.6 : old ? 3.4 : 2.4);
  putou(p, x, yy, s);
};
// 귀 덮개가 옆으로 뻗은 당나라 투구를 쓴 군사
export const tang = (p, x, y, s, { ink = M, arms = 'spear', metal = I, plume = R, disc = G, beard = null, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: INK.hair, skin: T, robe: false, legs: L, spear: arms === 'spear', ...more, wear: () => { if (!more.back) plateOf(p, x, yy, s, metal, disc); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, 1.4);
  for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -23), a(side * 6, -24.4), a(side * 5.6, -21), a(side * 4.6, -18.4), a(side * 3.8, -20)]), metal, { tone: side < 0 ? 0.7 : 0.3 });
  p.paint(curve([a(-4, -21.6), a(-3.8, -25.4), a(0, -28.2), a(3.8, -25.4), a(4, -21.6), a(0, -23.2)]), metal, { tone: 0.9 }).paint(ellipse(...a(0, -29), 0.9 * s, 1.5 * s), plume, { tone: 1.2 }).paint(limb(...a(-3.9, -22.4), 0.4 * s, ...a(3.9, -22.4), 0.4 * s), G, { tone: 1 });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
const ranks = (p, xs, y, s, more = {}) => xs.forEach((x, i) => tang(p, x, y + (i % 2) * 1.4 * s, s, more));
// 회흘 사람. gold면 앞이 솟은 관
const hui = (p, x, y, s, { gold = false, arms = false, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); hu(p, x, y, s, { ink: Z, bare: true, beard: INK.hair, long: 0.8, arms, ...more });
  if (gold) p.paint(curve([a(-4.1, -22.6), a(-3.6, -26), a(-1, -28), a(0.4, -31.4), a(1.8, -28), a(3.8, -26), a(4.1, -22.6), a(0, -23.8)]), G, { tone: 1.1 }).paint(ellipse(...a(0.4, -27.4), 0.9 * s, 1.4 * s), R, { tone: 1.3 });
  else p.paint(curve([a(-3.6, -23.6), a(-3, -27.4), a(0, -29.4), a(3, -27.4), a(3.6, -23.6)]), Z, { tone: 0.9 }).paint(curve([a(-4.6, -21.8), a(-4.4, -24.6), a(0, -25.6), a(4.4, -24.6), a(4.6, -21.8), a(0, -23)]), H, { tone: 0.8, detail: (u, v) => (noise(Math.floor(u * 2), Math.floor(v * 2), 3) - 0.5) * 2 });
};
// 붉은 천을 높이 감은 토번 군사
const tubo = (p, x, y, s, { arms = 'spear', ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); person(p, x, y, s, O, { hat: INK.hair, skin: INK.umber, robe: true, legs: L, boots: L, spear: arms === 'spear', ...more });
  for (const [dy, w, t] of [[-24, 4.2, 0.6], [-26.4, 3.9, 1], [-28.8, 3.3, 0.7]]) p.paint(ellipse(...a(0, dy), w * s, 1.5 * s, -8), O, { tone: t });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
export const emperor = (p, x, y, s, { ink = Y, beard = INK.hair, long = 1.4, ...more } = {}) => { lord(p, x, y, s, ink, { beard, long, ...more }); p.paint(limb(...at(x, y + sat(more, s), s)(-3.8, -23), 0.5 * s, ...at(x, y + sat(more, s), s)(3.8, -23), 0.5 * s), G, { tone: 1.3 }); };
const lady = (p, x, y, s, ink, more = {}) => woman(p, x, y, s, ink, more);
export const crowd = (p, xs, y, s, more = {}) => xs.forEach((x, i) => commoner(p, x, y + (i % 2) * 2 * s, s, [D, V, K, J, A, Q][i % 6], { look: x < 48 ? 0.8 : -0.8, ...(i % 3 === 0 ? { pose: 'raise' } : {}), ...more }));

// ---- 물건

export const helmet = (p, x, y, s) => p.paint(curve([[x - 4 * s, y], [x - 3.8 * s, y - 4 * s], [x, y - 7 * s], [x + 3.8 * s, y - 4 * s], [x + 4 * s, y]]), S, { tone: 1 }).paint(limb(x - 5 * s, y, 0.6 * s, x + 5 * s, y, 0.6 * s), G, { tone: 1.2 }).paint(ellipse(x, y - 7.8 * s, 1 * s, 1.8 * s), R, { tone: 1.2 });
export const bed = (p, x, y, w, ink = Y) => { p.paint(flat(x, y, w, 6), L, { tone: 0.7 }); for (const d of [1, w - 4]) p.paint(flat(x + d, y + 6, 3, 7), L, { tone: 0 }); p.paint(flat(x + 1, y - 3.4, w - 2, 4), ink, { tone: 0.6 }); };
const curtain = (p, x, y, w, h, ink = R, tone = 0) => p.paint(shape([[x, y], [x + w, y], [x + w + 1, y + h], [x - 1, y + h]], { round: 0 }), ink, { tone: tone + 0.3, detail: (u) => Math.sin(u * 1.3) * 0.9 });
export const door = (p, x, y, w, h, ink = R) => { for (const side of [-1, 1]) { const left = side < 0 ? x - w * 1.7 : x + w * 0.7; p.paint(flat(left, y - h, w, h), ink, { tone: side < 0 ? 0.5 : 0.1 }); for (let r = 0; r < 4; r += 1) for (let c = 0; c < 3; c += 1) p.paint(ellipse(left + w * (0.2 + c * 0.3), y - h * (0.16 + r * 0.22), 0.7, 0.7), G, { tone: 1.3 }); } };
const wallOf = (p, y, h, { from = 0, to = SIZE, tone = 0, ink = INK.adobe } = {}) => { p.paint(flat(from, y, to - from, h), ink, { tone: tone + 0.2, detail: (u, v) => (Math.floor(v) % 6 === 0 ? -0.8 : 0) + (cloud(u, v, 8, 4) - 0.5) }); for (let x = from; x < to - 3; x += 8) p.paint(flat(x, y - 4, 5, 5), ink, { tone: tone + 0.5 }); };
export const scrolls = (p, x, y, n, s = 1) => { for (let r = 0, left = n; left > 0; r += 1, left -= 1) for (let i = 0; i < left; i += 1) p.paint(limb(x + (r * 0.5 + i) * 4 * s, y - r * 3 * s, 1.7 * s, x + (r * 0.5 + i) * 4 * s + 2 * s, y - r * 3 * s, 1.7 * s), i % 3 === 0 ? Y : C, { tone: 0.8 }).paint(ellipse(x + (r * 0.5 + i) * 4 * s, y - r * 3 * s, 0.8 * s, 0.8 * s), L, { tone: 0.6 }); };
const furrows = (p, y) => { for (let i = -6; i < 8; i += 1) p.line(L, 0, 48 + i * 8, y, 48 + i * 18, 96, 0.9); };
const sprout = (p, x, y, s) => { for (const d of [-1.4, 0, 1.4]) p.paint(limb(x, y, 0.4 * s, x + d * s, y - 3.4 * s, 0.4 * s), V, { tone: 0.9 }); };

export const GUOZIYI = {
  // 병주의 거리. 묶인 젊은 군인을 두고 술잔을 든 채 나선 시인
  gzBingzhou() {
    const p = day(); ridge(p, INK.far, 38, 10, 6, 0.3); house(p, 20, 58, 1.1, { roof: I }); house(p, 80, 56, 1, { roof: I }); earth(p, 58, D, 0); willow(p, 50, 60, 0.75);
    flagAt(p, 88, 22, 34, R, W, 0.8); lord(p, 78, 84, 1.45, A, { look: -0.8, right: [-6, -14] }); tang(p, 12, 88, 1.45, { look: 0.8 });
    guo(p, 32, 92, 1.75, { young: true, ink: D, left: [-2, -9], right: [2, -9], look: 0.8 }); for (const y of [-9, -11.4]) p.paint(limb(...at(32, 92, 1.75)(-4, y), 0.8, ...at(32, 92, 1.75)(4, y + 0.6), 0.8), Q, { tone: 1 });
    lord(p, 56, 93, 1.7, W, { cloth: W, look: 0.4, right: [7.6, -15], left: [-6, -12], long: 2 }); goblet(p, 69, 67, 1.1); jar(p, 90, 94, 0.9, J); return p;
  },
  // 칠석 밤 은주의 빈집. 붉은 빛 속으로 내려온 휘장 친 수레와 직녀
  gzWeaver() {
    const p = starry(); p.paint(ellipse(56, 34, 40, 30), R, { tone: 1, edge: false, contrast: 0.4, detail: (x, y) => 1.4 - Math.hypot(x - 56, y - 34) / 14, clip: (x, y) => Math.hypot(x - 56, (y - 34) * 1.3) < 38 - noise(Math.floor(x), Math.floor(y), 5) * 12 });
    for (let i = 0; i < 34; i += 1) p.dot(C, 4, Math.floor(6 + i * 2.6 + noise(i, 2, 8) * 8), Math.floor(26 - i * 0.7 + noise(i, 4, 8) * 10), 1, 1);
    for (const [x, y, w] of [[34, 54, 16], [56, 58, 22], [78, 53, 14]]) p.paint(ellipse(x, y, w, 5), W, { tone: 0.8, edge: false, detail: (u, v) => (cloud(u, v, 6, 3) - 0.5) * 2 });
    p.paint(flat(38, 16, 34, 34), G, { tone: 0.4 }).paint(flat(41, 20, 28, 28), J, { tone: 0.6 }); lady(p, 55, 50, 1.15, A, { look: -0.4 }); curtain(p, 36, 14, 8, 38, Y, 0.4); curtain(p, 66, 14, 8, 38, Y, 0.1); p.paint(curve([[32, 17], [42, 10], [55, 5], [68, 10], [78, 17]]), G, { tone: 1.1 }).paint(ellipse(55, 5, 2.4, 2.6), R, { tone: 1.4 });
    for (const x of [40, 70]) p.paint(ellipse(x, 53, 6, 6), G, { tone: 0.7 }).paint(ellipse(x, 53, 3.6, 3.6), W, { tone: 0.6 });
    earth(p, 72, D, -1); wallOf(p, 60, 36, { from: 0, to: 13, tone: -1 }); p.paint(limb(0, 58, 1.8, 17, 55, 1.6), L, { tone: -0.2 }); guo(p, 30, 94, 1.6, { young: true, back: true }); p.paint(flat(15, 92, 26, 3), Q, { tone: 0 }); standing(p, 82, 94, 0.8, INK.horse, { saddle: L }); return p;
  },
  // 사막의 성. 기둥을 뽑아 수레에 싣는 군사들과 우물가의 늙은 장수
  gzSandFort() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28); ridge(p, D, 44, 14, 4, 0.2); wallOf(p, 38, 24, { from: 6, to: 58 }); p.paint(flat(26, 46, 12, 16), B, { tone: 0.2 }); flagAt(p, 14, 12, 24, M, W, 0.9); earth(p, 60, D, 0.3); dust(p, [[74, 62, 12], [90, 60, 10]], 0.6);
    for (const [x, y] of [[68, 60], [78, 58], [88, 61]]) p.paint(limb(x, y, 1.6, x, y - 13, 1.4), L, { tone: 0.5 }); commoner(p, 74, 66, 0.85, L, { pose: 'raise' }); cart(p, 68, 80, 0.85); for (const d of [0, 3, 6]) p.paint(limb(56, 72 - d, 1.4, 82, 71 - d, 1.4), L, { tone: 0.8 - d * 0.1 });
    p.paint(ellipse(18, 84, 11, 4.4), K, { tone: 0.6 }).paint(ellipse(18, 83, 8, 2.8), B, { tone: 0 }); guo(p, 38, 93, 1.75, { plate: true, look: -0.8 }); person(p, 60, 94, 1.55, D, { hat: INK.hair, skin: INK.umber, robe: true, look: -0.8, pose: 'open' }); p.paint(limb(...at(60, 94, 1.55)(-3.6, -23), 0.8, ...at(60, 94, 1.55)(3.6, -23), 0.8), R, { tone: 1 }); return p;
  },
  // 한 상에 마주 앉아 서로 흘겨보는 두 장수
  gzTable() {
    const p = room(56, 40, L, 60); lances(p, [8, 13, 83, 88], 60, 40, 1); lattice(p, 36, 12, 24, 24, INK.dawn); banner(p, M, 66, 8, 44); banner(p, M, 16, 8, 44);
    guo(p, 24, 82, 1.75, { sit: true, plate: true, look: -0.8, pose: 'fold' }); tang(p, 72, 82, 1.75, { sit: true, arms: null, metal: S, disc: A, plume: A, beard: INK.hair, look: 0.8, pose: 'fold' }); desk(p, 48, 80, 19); pot(p, 48, 80, 0.7); bowl(p, 36, 80, 1.1, G); bowl(p, 60, 80, 1.1, G); for (const [a, b] of [[34, 77], [62, 77]]) p.line(L, 3, a - 4, b, a + 3, b - 2, 0.8); taper(p, 55, 80, 0.8); tang(p, 48, 62, 0.95, { pose: 'open', arms: null }); return p;
  },
  // 갈림길. 북쪽의 범양을 바라보다 군사를 돌리는 장수와 조서를 든 심부름꾼
  gzRecall() {
    const p = dusk(); sun(p, 16, 32, 7); ridge(p, INK.far, 44, 20, 5, -0.2); field(p, 48, INK.grass, -0.5); p.paint(curve([[52, 48], [58, 48], [70, 70], [50, 96], [12, 96], [44, 66]]), D, { tone: 0.2 });
    for (let i = 0; i < 9; i += 1) tang(p, 61 - i * 2 + (i % 3) * 5, 52 + i * 1.9, 0.36 + i * 0.03, { back: i % 2 === 0 }); wall(p, 34, 9, K, { towers: [], from: 72, to: 96, tone: -0.2 });
    rider(p, 74, 90, 1.3, J, INK.horse); guo(p, 30, 93, 1.8, { plate: true, look: 0.8, left: [-5, -8] }); tang(p, 50, 94, 1.55, { plume: B, disc: R, beard: INK.hair, look: 0.8, arms: null, pose: 'point' }); scrollText(p, 84, 60, 9, 7, 3); return p;
  },
  // 영무의 작은 조정. 풀밭에 선 서른 명과 양을 굽는 불
  gzLingwu() {
    const p = day(); ridge(p, D, 40, 16, 6, 0.2); wallOf(p, 34, 17, { from: 0, to: 96, tone: -0.2 }); field(p, 50, INK.grass, -0.1); tentAt(p, 48, 60, 1.35, Y, 0.3); flagAt(p, 20, 16, 40, Y, R, 1); flagAt(p, 68, 16, 40, M, W, 1);
    for (const [x, i] of [[10, J], [19, V], [77, A], [87, J]]) lord(p, x, 66, 0.9, i, { look: x < 48 ? 0.8 : -0.8, pose: 'fold' }); emperor(p, 45, 86, 1.6, { look: -0.8, left: [-6.6, -12] });
    guo(p, 20, 93, 1.75, { plate: true, look: 0.8, pose: 'fold' }); fire(p, 74, 92, 0.55); p.paint(limb(59, 78, 0.9, 91, 76, 0.9), L, { tone: 0.8 }).paint(ellipse(75, 77, 8, 4), INK.ginger, { tone: 0.6 }); for (const x of [60, 90]) p.paint(limb(x, 78, 1, x, 92, 1), L, { tone: 0.5 }); tang(p, 88, 95, 1.2, { arms: null, look: -0.8 }); return p;
  },
  // 위수의 나루. 말 목을 끌어안고 건너온 장수와 빈 말
  gzFerry() {
    const p = gloom(); ridge(p, INK.far, 38, 18, 3, -0.5); wall(p, 28, 12, K, { towers: [16], from: 6, to: 32, tone: -0.7 }); smoke(p, 22, 24, 1); waves(p, A, 42, -0.7); for (const [x, y] of [[18, 52], [34, 47], [82, 54]]) p.paint(limb(x - 4, y, 0.8, x + 5, y - 2, 0.7), L, { tone: 0.4 }); helmet(p, 62, 52, 0.7);
    p.paint(curve([[0, 96], [0, 78], [30, 72], [70, 74], [96, 70], [96, 96]]), D, { tone: -0.6, detail: (x, y) => (cloud(x, y, 7, 4) - 0.5) * 2 }); standing(p, 72, 88, 1.15, INK.black, { saddle: L }); tang(p, 52, 93, 1.6, { plume: B, disc: R, beard: INK.hair, look: -0.8, arms: null, left: [-3, -11], right: [6, -13] }); tears(p, 52, 93, 1.6);
    guo(p, 24, 93, 1.75, { plate: true, look: 0.8, left: [-2, -9], right: [2, -10] }); scrollText(p, 20, 70, 10, 7, 4); rushes(p, 84, 96, 5, Q, 1); return p;
  },
  // 봉상의 밤 잔치. 잔을 내려놓고 엎드려 다짐하는 장수
  gzVow() {
    const p = hallRoom(48, 36, Y, 60); throne(p, 60, 62, 1); emperor(p, 60, 56, 1.35, { sit: true, look: -0.4, right: [6, -11] }); lampTree(p, 18, 60, 30); lampTree(p, 88, 60, 30);
    p.paint(flat(24, 62, 72, 34), R, { tone: -0.1, detail: (x, y) => (Math.floor(x) % 12 === 0 || Math.floor(y) % 12 === 0 ? 0.9 : 0) }); kneeler(p, 40, 88, 1.8, P, { side: 1, hat: B, skin: T }); putou(p, 44, 94, 1.5); lord(p, 82, 90, 1.5, A, { beard: null, look: -0.8, pose: 'fold' }); tang(p, 12, 91, 1.45, { look: 0.8, arms: null, beard: INK.hair, plume: P }); goblet(p, 62, 86, 1.2); return p;
  },
  // 부풍의 풀밭. 양고기를 떼어 건네는 노장과 회흘 왕자
  gzFeast() {
    const p = day(); ridge(p, INK.far, 38, 14, 5, 0.3); field(p, 46, INK.grass, 0); for (const [x, s] of [[14, 0.8], [36, 0.65], [84, 0.85]]) tentAt(p, x, 58, s * 1.2, x === 36 ? M : Z, 0.2); for (const [x, y, c] of [[58, 54, INK.horse], [70, 57, C], [50, 58, L]]) grazing(p, x, y, 0.5, c);
    flagAt(p, 92, 20, 40, Z, G, 1); hui(p, 84, 80, 1.1, { look: -0.8, pose: 'fold' }); tang(p, 10, 82, 1.2, { look: 0.8 }); p.paint(ellipse(48, 88, 24, 8), R, { tone: 0.3 }); guo(p, 27, 84, 1.75, { sit: true, plate: true, look: 0.8, right: [7.4, -13] }); hui(p, 68, 84, 1.7, { sit: true, gold: true, beard: null, look: -0.8, left: [-6, -12] });
    p.paint(ellipse(48, 88, 9, 3.4), G, { tone: 0.8 }).paint(ellipse(48, 85.6, 6, 3), INK.ginger, { tone: 0.6 }).paint(ellipse(43, 75, 3.6, 2.4, -20), INK.ginger, { tone: 0.8 }).paint(limb(45, 74, 0.8, 49, 71, 0.8), W, { tone: 1 }); jar(p, 60, 95, 0.8, J); return p;
  },
  // 장안의 성문 앞. 말 앞에서 절하는 왕과 말에서 뛰어내린 왕자
  gzBow() {
    const p = day(1.6); gate(p, 24, 58, 1.05); paving(p, 58, D, 0.1); crowd(p, [48, 56, 64, 74, 84, 92], 62, 0.72); standing(p, 78, 84, 1.25, INK.horse, { saddle: Z }); flagAt(p, 92, 26, 50, Z, G, 1);
    kneeler(p, 30, 92, 1.7, R, { side: 1, hat: INK.hair, skin: F }); putou(p, 34, 97, 1.45); hui(p, 58, 94, 1.65, { gold: true, beard: null, look: -0.8, pose: 'open' }); guo(p, 10, 90, 1.45, { plate: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 장안의 큰길. 물동이를 든 노인과 말에서 내린 장수
  gzReturn() {
    const p = day(1.5); gate(p, 50, 50, 0.95, 0.2); for (const [x, s] of [[8, 0.9], [90, 0.95]]) house(p, x, 60, s, { roof: I }); paving(p, 54, D, 0.2); crowd(p, [4, 12, 20, 28], 68, 0.82); crowd(p, [68, 76, 84, 92], 68, 0.82); ranks(p, [42, 48, 54, 60], 62, 0.62);
    standing(p, 82, 90, 1.1, L, { saddle: P, mane: C }); guo(p, 60, 93, 1.75, { plate: true, look: -0.8, left: [-7, -11] }); elder(p, 34, 93, 1.6, K, { look: 0.8, right: [7, -10], left: [-4, -9] }); tears(p, 34, 93, 1.6); jar(p, 18, 95, 1.3, INK.terracotta); for (let i = 0; i < 9; i += 1) p.line(B, 0, 13 + (i % 5) * 2.2, 86 + Math.floor(i / 5) * 3, 13 + (i % 5) * 2.2, 88 + Math.floor(i / 5) * 3, 0.5); return p;
  },
  // 아홉 깃발 앞에 앉은 환관과 말없이 선 두 노장
  gzNine() {
    const p = gloom(); ridge(p, INK.far, 40, 12, 7, -0.2); field(p, 50, INK.grass, -0.5); [M, R, A, V, P, Y, J, N, C].forEach((ink, i) => flagAt(p, 4 + i * 10, 10 + (i % 2) * 5, 46 - (i % 2) * 5, ink, W, 0.78)); ranks(p, [8, 20, 32, 62, 74, 86], 62, 0.7);
    p.paint(shape([[34, 66], [62, 66], [64, 78], [32, 78]], { round: 0.1 }), L, { tone: 0.4 }).paint(shape([[37, 44], [59, 44], [60, 67], [36, 67]], { round: 0.1 }), R, { tone: 0.2 }); lord(p, 48, 66, 1.4, R, { sit: true, beard: null, look: 0, pose: 'fold' }); guo(p, 20, 93, 1.75, { plate: true, look: 0.8, pose: 'fold' }); tang(p, 76, 93, 1.7, { arms: null, metal: S, disc: A, plume: A, beard: INK.hair, look: -0.8, pose: 'hip' }); return p;
  },
  // 물에 잠긴 업성. 시렁 위에서 손을 흔드는 사람들과 띄워 보낸 뗏목
  gzRat() {
    const p = gloom(); wall(p, 18, 34, K, { towers: [12, 84], tone: -0.4 }); waves(p, A, 50, -0.5); for (const [x, y] of [[26, 48], [60, 44]]) { for (const d of [-9, 9]) p.paint(limb(x + d, y + 16, 1.1, x + d, y, 1), L, { tone: 0.3 }); p.paint(flat(x - 13, y, 26, 2.6), L, { tone: 0.6 }); }
    commoner(p, 20, 48, 0.95, K, { pose: 'raise', look: 0.8 }); lady(p, 31, 48, 0.9, J, {}); commoner(p, 54, 44, 0.95, D, { pose: 'raise', look: -0.8 }); elder(p, 66, 44, 0.9, K, {}); p.paint(ellipse(78, 60, 5, 1.4), L, { tone: 0.3 }).paint(ellipse(78, 57.6, 3, 1.6), H, { tone: 0.2 }).paint(ellipse(81, 56.8, 1.2, 1), H, { tone: 0.4 }).line(H, 1, 75, 58, 70, 60, 0.6);
    for (let i = 0; i < 6; i += 1) p.paint(limb(18 + i * 1.6, 84 + i * 1.8, 1.7, 70 + i * 1.6, 80 + i * 1.8, 1.7), L, { tone: i % 2 ? 0.8 : 0.4 }); tang(p, 34, 87, 1.6, { arms: null, plume: B, disc: R, beard: INK.hair, look: 0.8, right: [6, -20] }); commoner(p, 58, 86, 1.45, V, { look: -0.8, left: [-5, -13], right: [-1, -9] }); p.paint(limb(47, 56, 0.9, 56, 96, 0.9), Q, { tone: 0.8 }); waves(p, A, 93, -0.4); return p;
  },
  // 해 질 녘 하양의 다리. 솥을 진 군사가 마지막으로 건넌다
  gzBridge() {
    const p = dusk(); sun(p, 24, 34, 7); ridge(p, INK.far, 42, 12, 5, -0.4); smoke(p, 40, 34, 1.1); waves(p, A, 44, -0.4); glitter(p, 24, 46); for (let i = 0; i < 7; i += 1) p.paint(curve([[4 + i * 13, 62 + i * 1.6], [8 + i * 13, 68 + i * 1.6], [15 + i * 13, 68 + i * 1.6], [18 + i * 13, 61 + i * 1.6]]), L, { tone: 0.1 }); p.paint(shape([[0, 56], [96, 66], [96, 73], [0, 62]], { round: 0 }), L, { tone: 0.7, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.1) });
    for (const [x, y] of [[10, 58], [20, 59], [30, 60]]) commoner(p, x, y, 0.8, x === 20 ? J : D, { look: 0.8 }); tang(p, 58, 66, 1.15, { arms: null, look: 0.8, left: [-3, -14], right: [3, -12] }); p.paint(ellipse(48, 48, 6.6, 7.4), I, { tone: 0.7 }).paint(ellipse(46.6, 47, 4, 5), I, { tone: -0.4 });
    p.paint(curve([[56, 96], [60, 80], [80, 74], [96, 73], [96, 96]]), D, { tone: -0.5, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 2 }); guo(p, 82, 94, 1.6, { plate: true, look: -0.8, left: [-6, -13] }); lantern(p, 70, 80, 1.1); tang(p, 64, 95, 1.2, { arms: null, look: -0.8, pose: 'raise' }); p.paint(limb(72, 78, 0.8, 76, 66, 0.8), L, { tone: 0.8 }).paint(curve([[73, 66], [79, 62], [82, 68], [77, 70]]), S, { tone: 1.2 }); return p;
  },
  // 떠나는 말. 돌아보지 않는 노장과 뒤따라 뛰는 군사들
  gzFarewell() {
    const p = dusk(); sun(p, 82, 30, 7); ridge(p, INK.far, 44, 14, 8, -0.2); field(p, 48, INK.grass, -0.5); p.paint(curve([[74, 48], [80, 48], [84, 72], [70, 96], [20, 96], [62, 68]]), D, { tone: 0.3 }); for (const [x, s] of [[8, 0.8], [26, 0.7]]) tentAt(p, x, 58, s * 1.2, M, -0.2); flagAt(p, 40, 22, 34, M, W, 0.9);
    ranks(p, [6, 18, 30], 70, 0.85, { arms: null, pose: 'open' }); rider(p, 72, 80, 1.35, P, L, { hat: B, skin: T, saddle: P, run: true }); p.paint(curve([[74, 52], [77.6, 52.4], [77, 56], [75, 58.6], [73.8, 55]]), I, { tone: 0.8 }); dust(p, [[52, 83, 8], [44, 86, 6]], 0.5); tang(p, 14, 92, 1.6, { arms: null, look: 0.8, right: [7, -15] }); tears(p, 14, 92, 1.6); tang(p, 34, 94, 1.5, { arms: null, look: 0.8, pose: 'raise' }); tears(p, 34, 94, 1.5); basket(p, 52, 95, 0.9); return p;
  },
  // 병든 황제의 침상. 발 너머로 새어 드는 새벽빛
  gzBedside() {
    const p = room(20, 40, L, 62); lattice(p, 6, 14, 20, 26, INK.dawn); curtain(p, 36, 2, 10, 62, Y, 0); curtain(p, 86, 2, 10, 62, Y, -0.3); p.paint(flat(34, 2, 62, 5), Y, { tone: 0.8 }); taper(p, 30, 60, 1.1);
    bed(p, 40, 76, 52, C); p.paint(flat(78, 66, 13, 8), R, { tone: 0.6 }); sleeper(p, 80, 66, 5.4, { skin: F, hat: I, side: -1, beard: I }); p.paint(curve([[42, 74], [44, 64], [56, 61], [72, 65], [75, 75]]), Y, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 9 === 0 ? -0.9 : 0.1) }); p.paint(limb(66, 67, 1.6, 56, 70, 1.5), F, { tone: 0.8 });
    guo(p, 42, 88, 1.75, { sit: true, look: 0.8, right: [7, -13], ink: P }); tears(p, 42, 99, 1.75); lord(p, 12, 92, 1.45, V, { beard: null, look: 0.8, pose: 'fold' }); bowl(p, 28, 92, 1.1, W); return p;
  },
  // 강주의 군영. 부서진 문과 빈 쌀독, 갑옷만 남은 자리
  gzYuanzhen() {
    const p = gloom(); wall(p, 24, 30, K, { towers: [80], tone: -0.6 }); p.paint(flat(30, 30, 26, 26), B, { tone: 0 }); for (const [a, b, c, d] of [[28, 56, 34, 28], [56, 28, 64, 56]]) p.paint(limb(a, b, 3.4, c, d, 3), L, { tone: 0.1, detail: planks }); smoke(p, 70, 24, 0.9); mud(p, 56, -0.1); armorStand(p, 51, 72, 1.2);
    for (const [x, y] of [[12, 74], [22, 78]]) jar(p, x, y, 1.2, INK.terracotta); p.paint(ellipse(27, 80, 6, 2), C, { tone: 0.2 }); for (const [x, y] of [[62, 68], [72, 70]]) p.paint(limb(x, y, 0.8, x + 9, y - 6, 0.8), L, { tone: 0.8 }).paint(shape([[x + 8, y - 9], [x + 13, y - 8], [x + 11, y - 3]], { round: 0.4 }), I, { tone: 0.8 });
    guo(p, 28, 94, 1.75, { plate: true, look: 0.8, right: [8.4, -14] }); tang(p, 73, 93, 1.6, { arms: null, plume: B, metal: B, beard: INK.hair, look: -0.8, pose: 'open' }); tang(p, 88, 92, 1.4, { look: -0.8 }); return p;
  },
  // 천 통의 조서를 쌓아 둔 방. 황제의 글씨를 쓰다듬는 사람
  gzEdicts() {
    const p = room(50, 40, J, 60); for (const x of [4, 64]) { p.paint(flat(x, 10, 28, 50), L, { tone: 0.2 }); for (let r = 0; r < 4; r += 1) { p.paint(flat(x + 1.4, 12 + r * 12, 25, 10), B, { tone: 0.2 }); for (let i = 0; i < 6; i += 1) p.paint(ellipse(x + 4 + i * 4, 18.6 + r * 12, 1.9, 1.9), i % 3 === r % 3 ? Y : C, { tone: 0.7 }).paint(ellipse(x + 4 + i * 4, 18.6 + r * 12, 0.7, 0.7), L, { tone: 0.4 }); } }
    lampTree(p, 48, 60, 28); scrolls(p, 4, 92, 5, 1.2); emperor(p, 66, 84, 1.7, { sit: true, ink: R, look: -0.8, left: [-6, -9.6], right: [2, -9] }); desk(p, 56, 84, 18); scrollText(p, 42, 78, 20, 8, 6); taper(p, 72, 84, 0.9); guo(p, 32, 92, 1.65, { look: 0.8, pose: 'fold', ink: P }); scrolls(p, 78, 95, 3, 1.1); return p;
  },
  // 연기 오르는 개원문. 서른 기와 마주친 사백 기병
  gzKaiyuan() {
    const p = gloom(); gate(p, 48, 56, 1.15, -0.4); smoke(p, 12, 40, 1.3); smoke(p, 88, 42, 1.2); fire(p, 90, 54, 0.6); paving(p, 56, K, -0.6); for (let i = 0; i < 6; i += 1) rider(p, 58 + i * 7, 64 + (i % 2) * 3, 0.55, J, i % 2 ? INK.black : INK.horse); lances(p, [58, 66, 74, 82, 90], 62, 24, 0.7);
    cart(p, 78, 78, 0.6); lord(p, 90, 82, 1, Y, { beard: null, look: -0.8 }); guo(p, 24, 92, 1.85, { plate: true, old: true, look: 0.8, right: [8.8, -14.4] }); lord(p, 7, 90, 1.35, V, { look: 0.8 }); tang(p, 62, 93, 1.65, { metal: S, plume: B, disc: B, beard: INK.hair, look: -0.8, arms: 'sword' }); return p;
  },
  // 밤의 주작대로. 북을 치는 젊은이들과 먼 산의 횃불
  gzDrum() {
    const p = starry(); ridge(p, N, 40, 24, 5, 0.9); for (let i = 0; i < 22; i += 1) { const x = 4 + i * 4.2, y = 38 - cloud(x, 35, 32, 5) * 16 + noise(i, 1, 4) * 8; p.paint(ellipse(x, y, 0.9, 1.4), INK.dawn, { tone: 2.6, edge: false }); } gate(p, 50, 56, 0.85, -0.6); for (const [x, s] of [[6, 0.9], [92, 0.95]]) house(p, x, 62, s, { roof: I, tone: -0.9 }); paving(p, 58, K, -1);
    for (const [x, y] of [[36, 62], [58, 60], [66, 63]]) tubo(p, x, y, 0.62, { back: true, arms: null }); crowd(p, [14, 24, 76, 86], 74, 1, { pose: 'raise' }); for (const [x, y] of [[20, 50], [82, 50]]) fire(p, x, y, 0.28);
    p.paint(limb(48, 90, 2, 48, 72, 2), L, { tone: 0.6 }).paint(ellipse(48, 76, 15, 15), R, { tone: 0.3 }).paint(ellipse(48, 76, 12, 12), C, { tone: 0.8 }).paint(ellipse(48, 76, 4, 4), R, { tone: 0.9 }); commoner(p, 24, 94, 1.65, A, { look: 0.8, right: [8, -14], left: [-4, -20] }); p.paint(limb(37, 71, 0.9, 43, 74, 0.9), L, { tone: 1 }); commoner(p, 74, 94, 1.65, J, { look: -0.8, left: [-8, -14], right: [5, -20] }); p.paint(limb(61, 71, 0.9, 54, 74, 0.9), L, { tone: 1 }); return p;
  },
  // 산수의 동쪽 길. 눈 덮인 길에 엎드린 장수와 가마에서 내린 황제
  gzChan() {
    const p = sky(INK.far, (y) => 1.2 + y / 36); ridge(p, W, 42, 14, 5, -0.8); wall(p, 34, 14, K, { towers: [14, 40], from: 0, to: 54, tone: -0.2 }); field(p, 48, W, -0.5); waves(p, A, 52, 0); p.paint(shape([[0, 58], [96, 54], [96, 60], [0, 64]], { round: 0 }), K, { tone: 0.6 }); field(p, 62, W, -0.3); ranks(p, [6, 16, 26, 36], 72, 0.8, { pose: 'fold', arms: null });
    p.paint(flat(66, 38, 24, 26), Y, { tone: 0.3 }).paint(curve([[62, 39], [70, 32], [78, 28], [86, 32], [94, 39]]), R, { tone: 0.8 }); curtain(p, 69, 40, 18, 22, R, 0.2); for (const x of [58, 95]) lord(p, x, 74, 0.95, V, { beard: null }); emperor(p, 66, 92, 1.7, { ink: R, look: -0.8, left: [-7.4, -11], right: [6, -11] }); kneeler(p, 34, 92, 1.75, P, { side: 1, hat: B, skin: T }); putou(p, 38, 97, 1.5); flakes(p, 46, 5); return p;
  },
  // 분주의 군막. 칼을 들고 쫓는 어머니와 달아나는 아들의 등
  gzMother() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 4, -0.3); earth(p, 54, D, -0.5); for (const [x, s] of [[14, 1.4], [46, 0.9]]) tentAt(p, x, 60, s, x === 14 ? J : L, 0); flagAt(p, 32, 14, 44, M, W, 0.9); standing(p, 84, 74, 1, INK.black, { saddle: L }); ranks(p, [56, 64, 74], 64, 0.7, { back: true });
    tang(p, 72, 92, 1.6, { arms: null, back: true, plume: B, stride: 1.8 }); helmet(p, 54, 94, 0.8); gown(p, 34, 92, 1.7, L, E, { look: 0.8, reach: [7, -16] }); const a = at(34, 92, 1.7); p.paint(ellipse(...a(0, -27), 3, 2.6), E, { tone: 0.7 }).paint(limb(...a(-3.6, -24), 1, ...a(3.6, -24), 1), R, { tone: 1 }); saber(p, ...a(7, -16), ...a(14, -28), 1.7); tears(p, 34, 92, 1.7); return p;
  },
  // 건릉 남쪽의 새벽. 안개 속에서 갑자기 드러난 대군
  gzDawn() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 24); p.paint(curve([[14, 46], [34, 20], [46, 14], [58, 22], [80, 46]]), INK.far, { tone: -0.2, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) }); for (const x of [36, 58]) p.paint(flat(x, 30, 3, 15), K, { tone: 0.5 }); field(p, 45, INK.grass, -0.4); for (let r = 0; r < 3; r += 1) ranks(p, [6, 16, 26, 36, 46, 56, 66, 76, 86].map((x) => x + r * 3), 53 + r * 7, 0.6 + r * 0.12); for (const x of [10, 38, 70]) flagAt(p, x, 18, 36, M, W, 0.9);
    for (const [x, y, w] of [[14, 71, 20], [54, 73, 26], [88, 70, 18]]) p.paint(ellipse(x, y, w, 2.6), W, { tone: 0.6, edge: false, contrast: 0.5, detail: (u, v) => (cloud(u, v * 2, 7, 3) - 0.5) * 2 }); guo(p, 34, 94, 1.8, { plate: true, old: true, look: 0.8, right: [6, -20], left: [-5, -8] }); hu(p, 82, 95, 1.4, { ink: Z, back: true, felt: Z }); tang(p, 58, 94, 1.5, { look: 0.8, beard: null, plume: R }); return p;
  },
  // 빈주의 군영 문. 다리 저는 늙은 군사와 온 관리, 갑옷 입은 무리
  gzHead() {
    const p = day(1); ridge(p, INK.far, 38, 10, 7, 0); wallOf(p, 28, 28, { from: 0, to: 96, tone: -0.2 }); p.paint(flat(54, 32, 24, 26), B, { tone: 0.2 }); p.paint(flat(50, 28, 32, 5), L, { tone: 0.8 }); earth(p, 56, D, 0); ranks(p, [54, 62, 70, 78, 86, 93], 70, 0.95, { look: -0.8 });
    tang(p, 74, 93, 1.7, { arms: null, plume: P, beard: INK.hair, metal: S, look: -0.8, pose: 'fold' }); lord(p, 40, 93, 1.75, K, { look: 0.8, pose: 'open', long: 1.8 }); standing(p, 2, 84, 0.95, INK.horse, { saddle: L }); elder(p, 21, 93, 1.45, D, { look: 0.8, left: [-6, -10] }); p.paint(limb(11, 74, 0.9, 13, 95, 0.9), L, { tone: 0.8 }); return p;
  },
  // 경양의 들판. 투구와 창을 땅에 두고 맨몸으로 나아가는 노장, 말에서 내려 절하는 회흘의 추장들
  gzHelmet() {
    const p = day(1.5); ridge(p, INK.far, 40, 12, 3, 0.2); field(p, 46, INK.bamboo, 0); wall(p, 34, 12, K, { towers: [8], from: 0, to: 26, tone: 0 }); for (let i = 0; i < 7; i += 1) rider(p, 40 + i * 8.6, 56 + (i % 2) * 3, 0.52, Z, [INK.horse, INK.black, L][i % 3]); for (const x of [50, 72, 90]) flagAt(p, x, 20, 30, Z, G, 0.8);
    helmet(p, 14, 93, 1.5); p.paint(limb(4, 84, 0.9, 30, 95, 0.9), L, { tone: 0.8 }).paint(shape([[30, 93], [36, 97], [30, 97]], { round: 0.3 }), S, { tone: 1.2 }); guo(p, 36, 92, 2, { old: true, ink: P, look: 0.8, right: [7, -12] }); hui(p, 62, 92, 1.8, { gold: true, look: -0.8, left: [-6.4, -12], beard: INK.hair }); bowAt(p, 76, 88, 1.1, -1); arrowAt(p, 70, 95, 80, 94, 1);
    for (const [x, y, s] of [[80, 78, 1.2], [92, 86, 1.3]]) { kneeler(p, x, y, s, Z, { side: -1, hat: INK.hair, skin: T }); p.paint(ellipse(x - 5 * s, y - 13.4 * s, 3.2 * s, 1.8 * s), H, { tone: 0.8 }); } return p;
  },
  // 하중의 밭. 소를 모는 늙은 왕과 비뚤어진 이랑
  gzField() {
    const p = day(1.7); ridge(p, INK.far, 38, 10, 8, 0.4); willow(p, 86, 58, 0.8); house(p, 16, 52, 0.7, { roof: L }); field(p, 50, L, 0); furrows(p, 52); for (let i = 0; i < 20; i += 1) sprout(p, (i * 23) % 94 + 2, 56 + (i % 5) * 4, 0.7); for (const [x, y] of [[30, 58], [48, 56], [66, 60]]) commoner(p, x, y, 0.7, M, { look: 0.8 });
    ox(p, 72, 86, 1.5, INK.ginger); guo(p, 34, 92, 1.7, { old: true, ink: D, look: 0.8, right: [6.6, -10], left: [2, -9] }); p.paint(limb(44, 74, 1.1, 54, 91, 1.2), L, { tone: 0.8 }).paint(limb(54, 91, 1, 64, 80, 1), L, { tone: 0.5 }).paint(shape([[51, 90], [59, 92], [53, 96]], { round: 0.2 }), I, { tone: 0.9 }); tang(p, 12, 94, 1.5, { arms: null, look: 0.8, plume: R, pose: 'hip' }); return p;
  },
  // 부마의 집. 등을 돌린 공주와 연못에 빠진 신 한 짝, 매를 든 아버지
  gzGolden() {
    const p = hallRoom(48, 34, J, 58); lattice(p, 36, 12, 26, 26, INK.dawn); curtain(p, 10, 2, 14, 54, R); curtain(p, 74, 2, 14, 54, R); p.paint(ellipse(82, 86, 16, 6.4), K, { tone: 0.7 }).paint(ellipse(82, 86, 13, 4.6), A, { tone: 0.8 }).paint(ellipse(80, 85, 3, 1.4, -10), R, { tone: 1.2 });
    lady(p, 74, 74, 1.4, R, { look: 0.8 }); kneeler(p, 46, 88, 1.55, A, { side: -1, hat: INK.hair, skin: F }); guo(p, 18, 92, 1.8, { old: true, look: 0.8, right: [6, -20] }); p.paint(limb(28, 58, 1.1, 38, 46, 0.9), Q, { tone: 0.8 }); p.paint(ellipse(58, 93, 3.4, 1.6), R, { tone: 1 }); lampTree(p, 62, 58, 24); return p;
  },
  // 겨울 산의 무덤. 파헤친 흙과 넘어진 비석, 눈물을 흘리는 아들
  gzTomb() {
    const p = sky(INK.far, (y) => 0.8 + y / 40); ridge(p, INK.far, 42, 16, 6, -0.2); field(p, 48, INK.grass, -0.9); for (const [x, y, s] of [[12, 60, 0.9], [84, 58, 1]]) pine(p, x, y, s); mound(p, 56, 72, 25, 24, L, true); p.paint(ellipse(48, 70, 9, 5), B, { tone: 0 }); for (const [x, y, w] of [[34, 76, 8], [68, 77, 9]]) mound(p, x, y, w, 7, D); p.paint(shape([[74, 82], [92, 76], [94, 81], [76, 88]], { round: 0.1 }), K, { tone: 0.8 }); p.paint(limb(28, 80, 0.8, 38, 66, 0.8), L, { tone: 0.8 });
    guo(p, 22, 93, 1.8, { old: true, look: 0.8, left: [-2, -10], right: [2, -10], ink: K }); tears(p, 22, 93, 1.8); lord(p, 60, 94, 1.4, K, { look: -0.8, pose: 'fold' }); flakes(p, 40, 8); return p;
  },
  // 활짝 열린 대문. 물통을 든 장수, 짐꾼과 떡장수, 머리를 빗는 부인
  gzGates() {
    const p = day(1.6); wallOf(p, 34, 28, { ink: K, tone: 0.1 }); p.paint(flat(30, 24, 38, 38), INK.dawn, { tone: 0.4 }); hall(p, 49, 50, 0.55, 0.2); paving(p, 60, K, 0); p.paint(flat(24, 20, 50, 5), L, { tone: 0.8 }).paint(curve([[18, 21], [28, 14], [49, 11], [70, 14], [80, 21]]), I, { tone: 0.9 }); door(p, 49, 64, 11, 38);
    lady(p, 45, 70, 1.05, P, { hair: I, look: 0.4 }); lady(p, 55, 70, 1, R, { look: -0.4 }); tang(p, 26, 90, 1.5, { arms: null, look: 0.8, right: [7, -8], metal: S, beard: INK.hair }); p.paint(shape([[33, 77], [44, 77], [42, 87], [35, 87]], { round: 0.1 }), L, { tone: 0.8 }).paint(ellipse(38.5, 77, 5.4, 1.6), A, { tone: 1.3 }); commoner(p, 9, 92, 1.4, V, { look: 0.8 }); basket(p, 12, 95, 1.1); commoner(p, 88, 90, 1.4, D, { look: -0.8, left: [-6, -12] }); basket(p, 76, 80, 0.9); guo(p, 62, 94, 1.65, { old: true, look: -0.8, pose: 'hip' }); return p;
  },
  // 빈 막료들의 방. 앉은 이 없는 자리와 갑옷 한 벌, 홀로 남은 노인
  gzRegret() {
    const p = room(76, 36, N, 60); lattice(p, 8, 12, 22, 26, N); moon(p, 20, 20, 3.4); armorStand(p, 45, 66, 1.35); for (const [x, y] of [[14, 74], [80, 74], [22, 88]]) { desk(p, x, y, 9); p.paint(ellipse(x - 2, y - 0.4, 3.4, 1.2), B, { tone: 0.8 }); p.paint(limb(x + 2, y, 0.6, x + 6, y - 2, 0.6), Q, { tone: 0.8 }); }
    guo(p, 58, 90, 1.7, { sit: true, old: true, look: -0.8, left: [-3.4, -9], right: [3.4, -9] }); taper(p, 80, 74, 1); lord(p, 86, 93, 1.4, V, { back: true }); scrollText(p, 32, 90, 12, 6, 4); return p;
  },
  // 문병. 병풍 앞의 늙은 재상과 얼굴이 푸른 손님
  gzBlue() {
    const p = room(30, 40, J, 60); for (let i = 0; i < 4; i += 1) p.paint(flat(8 + i * 13, 16 + (i % 2) * 2, 12, 46), C, { tone: 0.5 - (i % 2) * 0.4 }).paint(shape([[8.6 + i * 13, 50], [8.6 + i * 13, 40], [12 + i * 13, 32 + (i % 3) * 3], [15 + i * 13, 39], [17 + i * 13, 34], [19.4 + i * 13, 38], [19.4 + i * 13, 50]], { round: 0.4 }), INK.far, { tone: 0.4 }); lattice(p, 68, 14, 22, 26, INK.dawn); p.paint(flat(66, 40, 27, 22), L, { tone: -0.5 });
    bed(p, 4, 78, 44, R); guo(p, 26, 79, 1.7, { sit: true, old: true, look: 0.8, pose: 'fold' }); desk(p, 52, 82, 8); bowl(p, 52, 82, 1.1, W); taper(p, 57, 82, 0.8); lord(p, 76, 93, 1.75, INK.terracotta, { skin: INK.far, look: -0.8, pose: 'fold', long: 0.8 }); return p;
  },
  // 손자들의 문안. 끄덕이는 노인 앞에 줄지어 선 아이들
  gzNod() {
    const p = hallRoom(48, 34, P, 58); lampTree(p, 14, 58, 28); lampTree(p, 82, 58, 28); throne(p, 48, 62, 1); guo(p, 48, 56, 1.45, { sit: true, old: true, look: 0, pose: 'fold' }); lord(p, 20, 72, 1.2, A, { look: 0.8, beard: I }); lord(p, 76, 72, 1.2, V, { look: -0.8, beard: I }); lady(p, 88, 74, 1.15, R, { look: -0.8 }); lady(p, 8, 74, 1.15, J, { look: 0.8 });
    for (const [x, y, s, ink] of [[14, 93, 1, R], [26, 90, 0.9, A], [37, 94, 0.85, V], [48, 91, 0.95, Y], [59, 94, 0.8, J], [70, 91, 0.95, Q], [82, 94, 0.9, P]]) { person(p, x, y, s, ink, { hat: INK.hair, skin: F, robe: false, legs: C, back: x % 2 === 0, look: 0 }); for (const d of [-2.4, 2.4]) p.paint(ellipse(x + d * s, y - 26 * s, 1.4 * s, 1.3 * s), INK.hair, { tone: 0.6 }); } return p;
  },
  // 새 무덤 앞에 닿은 안서의 사신들. 낙타와 편지, 구자의 구리돈
  gzWest() {
    const p = dusk(); sun(p, 18, 34, 7); ridge(p, INK.far, 42, 12, 9, -0.1); field(p, 48, INK.grass, -0.5); mound(p, 62, 66, 26, 28, L, true); slab(p, 62, 74, 13, 20); for (const [x, y, s] of [[90, 62, 0.9], [36, 58, 0.7]]) pine(p, x, y, s);
    const c = at(22, 84, 1.1); for (const d of [-7, -3, 5, 8]) p.paint(limb(...c(d, -8), 1.5, ...c(d, 0), 1.2), INK.ginger, { tone: 0 }); p.paint(ellipse(...c(0, -11), 11, 5.4), INK.ginger, { tone: 0.5 }).paint(ellipse(...c(-4, -16), 3.6, 4), INK.ginger, { tone: 0.6 }).paint(ellipse(...c(4, -16), 3.6, 4), INK.ginger, { tone: 0.4 }).paint(limb(...c(-9, -12), 2.4, ...c(-13, -22), 1.8), INK.ginger, { tone: 0.6 }).paint(ellipse(...c(-15.4, -23), 3.6, 2.2), INK.ginger, { tone: 0.8 }).paint(flat(...c(-2, -17), 5, 9), R, { tone: 0.6 });
    person(p, 43, 94, 1.65, D, { hat: E, skin: INK.umber, robe: true, look: 0.8, right: [7, -13] }); chinBeard(p, 43, 94, 1.65, E, 3); p.paint(limb(...at(43, 94, 1.65)(-3.8, -23), 0.9, ...at(43, 94, 1.65)(3.8, -23), 0.9), D, { tone: 1 }); scrollText(p, 54, 68, 9, 8, 3); tang(p, 77, 95, 1.6, { arms: null, metal: S, plume: P, beard: E, look: -0.8, left: [-6, -13] }); for (const [x, y] of [[59, 92], [63, 95], [56, 95]]) p.paint(ellipse(x, y, 2, 1.4), G, { tone: 1.1 }).paint(ellipse(x, y, 0.6, 0.5), B, { tone: 0 }); return p;
  },
};
