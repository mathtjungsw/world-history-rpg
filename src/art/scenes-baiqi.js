import { INK } from './palette.js';
import { gown, kneeler, person } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, flame, hut, ridge, sky, starry, waves } from './scene-parts.js';
import { altar, at, beads, cart, chinBeard, commoner, crown, ding, earth, guard, horses, lampTree, room, rushes, trimmed } from './scenes-guanyiwu.js';
import { field, sun, woods } from './scenes-hellas.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { willow } from './scenes-tang.js';
import { smoke, tears } from './scenes-timur.js';
import { bareTree, bowl, desk, moon, mound, taper, tentAt } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 백기 편의 배경. 두우의 칼, 장평의 두 보루 사이를 흐르는 시내, 천금, 백 걸음 밖의 버들잎은 『사기』에, 냄새나는 못은 『수경주』에 나온 장면이다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 장평에서 항복한 군사를 죽인 일은 그 순간을 그리지 않고, 쌓인 무기와 굶은 사람들로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone;
const QIN = INK.qinguo, HAN = INK.hanguo, WEI = INK.weiguo, CHU = INK.chuguo, ZHAO = INK.zhaoguo;

// ---- 사람

const sat = (more, s) => (more.sit ? 6.4 * s : 0);
// 진나라 장군의 관. 두 갈래가 뒤로 말리고, 붉은 끈을 턱 밑에서 묶는다
const curled = (p, x, y, s, back = false, cloth = B) => {
  const a = at(x, y, s);
  for (const side of [-1, 1]) p.paint(curve([a(side * 0.6, -26), a(side * 1, -30), a(side * 3, -31.6), a(side * 5.4, -31), a(side * 5.6, -29), a(side * 4, -28.6), a(side * 3.4, -29.6), a(side * 3, -26)]), cloth, { tone: side < 0 ? 1.2 : 0.7 });
  p.paint(shape([a(-3.8, -23.8), a(-3.2, -27), a(3.2, -27), a(3.8, -23.8)], { round: 0.2 }), cloth, { tone: 1.1 }).paint(limb(...a(-4, -23.8), 0.45 * s, ...a(4, -23.8), 0.45 * s), R, { tone: 1 });
  if (!back) p.line(R, 3, ...a(-3.6, -23.6), ...a(-0.6, -16.6), 0.4 * s).line(R, 3, ...a(3.6, -23.6), ...a(0.6, -16.6), 0.4 * s);
};
// 백기. 두 갈래로 말린 관과 붉은 끈, 검은 비늘 갑옷. plain이면 관도 갑옷도 없이 삼베옷 한 벌
const bai = (p, x, y, s, { young = false, plain = false, robe = false, hair = I, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s), h = young ? INK.hair : hair;
  if (!plain && !robe && !more.sit) p.paint(curve([a(-3.6, -16.6), a(-7, -8), a(-7.4, -1), a(7.4, -1), a(7, -8), a(3.6, -16.6)]), B, { tone: 0.9 });
  person(p, x, y, s, plain ? D : robe ? QIN : I, { hat: h, skin: F, robe: plain || robe, legs: R, tone: 0.4, ...more, wear: () => {
    if (more.back) return;
    if (plain) return trimmed(p, x, yy, s, L)();
    if (robe) return trimmed(p, x, yy, s, R)();
    for (const dx of [-2.2, 2.2]) p.paint(ellipse(...a(dx - 0.7, -14.4), 0.8 * s, 0.55 * s), R, { tone: 1 }).paint(ellipse(...a(dx + 0.7, -14.4), 0.8 * s, 0.55 * s), R, { tone: 0.7 }).paint(limb(...a(dx, -14.2), 0.3 * s, ...a(dx, -12.2), 0.3 * s), R, { tone: 0.8 });
  } });
  if (!more.back && !young) chinBeard(p, x, yy, s, h, 1.8);
  if (plain || young) p.paint(ellipse(...a(young ? 1.4 : 0, -27), 2 * s, 1.9 * s), h, { tone: 0.6 });
  else {
    curled(p, x, yy, s, more.back);
  }
};
// 높은 관을 쓴 벼슬아치
const noble = (p, x, y, s, ink, { trim = C, cap = B, beard = INK.hair, long = 2.4, skin = F, ...more } = {}) => {
  const yy = y + sat(more, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, trim)(); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  crown(p, x, yy, s, cap, trim);
};
const ruler = (p, x, y, s, ink, bead, more = {}) => {
  const yy = y + sat(more, s);
  person(p, x, y, s, ink, { hat: INK.hair, skin: F, robe: true, tone: 0.4, ...more, wear: () => trimmed(p, x, yy, s, bead)() });
  chinBeard(p, x, yy, s, INK.hair, 2); beads(p, x, yy, s, B, bead);
};
// 옆으로 틀어 올린 상투의 진나라 군사
const qinMan = (p, x, y, s, { ink = QIN, arms = false, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  if (arms) p.paint(limb(...a(5.2, -38), 0.45 * s, ...a(5.2, 0), 0.45 * s), L, { tone: 0.6 }).paint(shape([a(5.2, -42), a(6.2, -38.6), a(5.2, -36.8), a(4.2, -38.6)], { round: 0.6 }), G, { tone: 1.2 }).paint(curve([a(5.6, -36.4), a(1.6, -35.6), a(0, -33.8), a(5.4, -34.4)]), G, { tone: 1 });
  person(p, x, y, s, I, { hat: INK.hair, skin: T, robe: false, legs: ink, ...(arms ? { right: [5, -11.4] } : {}), ...more, wear: () => { if (!more.back) p.paint(limb(...a(-3, -16.2), 0.7 * s, ...a(3, -16.2), 0.7 * s), R, { tone: 0.7 }); } });
  p.paint(ellipse(...a(1.6, -26.8), 1.7 * s, 1.9 * s), INK.hair, { tone: 0.7 }).paint(limb(...a(0, -25.6), 0.35 * s, ...a(3.2, -25.2), 0.35 * s), R, { tone: 1 });
};
// 털로 두른 뾰족한 모자의 조나라 군사. bare면 모자를 잃었다
const zhaoMan = (p, x, y, s, { bare = false, arms = false, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  if (arms) p.paint(limb(...a(5.2, -38), 0.45 * s, ...a(5.2, 0), 0.45 * s), L, { tone: 0.6 }).paint(shape([a(5.2, -42), a(6.2, -38.6), a(5.2, -36.8), a(4.2, -38.6)], { round: 0.6 }), G, { tone: 1.2 });
  person(p, x, y, s, bare ? L : ZHAO, { hat: INK.hair, skin: bare ? F : T, robe: false, legs: L, tone: bare ? -0.1 : 0.2, ...(arms ? { right: [5, -11.4] } : {}), ...more });
  if (bare) p.paint(ellipse(...a(0, -26.6), 1.6 * s, 1.5 * s), INK.hair, { tone: 0.5 });
  else p.paint(curve([a(-3.6, -23.4), a(-1, -30.4), a(1, -30.4), a(3.6, -23.4), a(0, -24.4)]), ZHAO, { tone: 0.7 }).paint(limb(...a(-3.8, -23.6), 0.8 * s, ...a(3.8, -23.6), 0.8 * s), INK.hide, { tone: 0.6 });
};
// 매미 장식과 담비 꼬리를 단 조나라의 장수. 흰 수염이면 염파
const zhaoLord = (p, x, y, s, { beard = INK.hair, long = 2.4, robe = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, robe ? ZHAO : G, { hat: beard, skin: T, robe, legs: ZHAO, tone: 0.3, ...more, wear: () => trimmed(p, x, yy, s, ZHAO)() });
  chinBeard(p, x, yy, s, beard, long);
  for (const side of [-1, 1]) p.paint(limb(...a(side * 3, -26.4), 0.6 * s, ...a(side * 7, -28.4), 1.1 * s), INK.hide, { tone: 0.8 });
  p.paint(curve([a(-3.8, -23.4), a(-3.2, -28.4), a(0, -29.6), a(3.2, -28.4), a(3.8, -23.4), a(0, -24.4)]), B, { tone: 1 }).paint(ellipse(...a(0, -26.8), 1 * s, 1.3 * s), G, { tone: 1.2 });
};
const oldWoman = (p, x, y, s, ink, more = {}) => { person(p, x, y, s, ink, { hat: INK.silver, skin: T, robe: true, ...more }); p.paint(ellipse(x, y + sat(more, s) - 26.6 * s, 1.9 * s, 1.7 * s), INK.silver, { tone: 0.6 }); };
// 봇짐을 진 사람
const bundled = (p, x, y, s, ink, more = {}) => { commoner(p, x, y, s, ink, more); p.paint(ellipse(x - 4.6 * s, y - 14 * s, 3.4 * s, 4 * s), C, { tone: 0.2, detail: (a, b) => (Math.floor(a + b) % 5 === 0 ? -0.9 : 0.1) }).line(L, 3, x - 3.4 * s, y - 17 * s, x + 2.4 * s, y - 11 * s, 0.6 * s); };

// ---- 물건

const tile = (x, y) => (Math.floor(x) % 4 === 0 ? -0.9 : Math.floor(y) % 3 === 0 ? -0.5 : 0.3);
// 다진 흙으로 쌓은 성문과 누각
const eastGate = (p, x, y, s, ink = D, roof = I, tone = 0) => {
  const a = at(x, y, s);
  p.paint(shape([a(-26, 0), a(-24, -20), a(24, -20), a(26, 0)], { round: 0 }), ink, { tone, detail: (px, py) => (Math.floor(py) % 4 === 0 ? -0.6 : (cloud(px, py, 5, 3) - 0.5)) });
  p.paint(flat(x - 15 * s, y - 29 * s, 30 * s, 9 * s), L, { tone: 0.2 + tone, detail: (px) => (Math.floor((px - x) / s + 60) % 6 < 1 ? 1 : -0.4) });
  p.paint(curve([a(-22, -28), a(-14, -34), a(-8, -37), a(8, -37), a(14, -34), a(22, -28), a(0, -30)]), roof, { tone: 0.4 + tone, detail: tile });
  p.paint(curve([a(-6, 0), a(-6, -10), a(0, -14.6), a(6, -10), a(6, 0)]), B, { tone: -0.4 });
};
const rampart = (p, y, h, ink = D, tone = 0, from = 0, to = SIZE) => { p.paint(flat(from, y, to - from, h), ink, { tone, detail: (px, py) => (Math.floor(py - y) % 4 === 0 ? -0.7 : (cloud(px, py, 6, 5) - 0.5) * 0.9) }); for (let x = from; x < to; x += 7) p.paint(flat(x, y - 2.6, 4, 3), ink, { tone: tone + 0.3 }); };
const spears = (p, x, y, s, seed) => { for (let i = 0; i < 16; i += 1) { const dx = (noise(i, 1, seed) - 0.5) * 30 * s, t = (noise(i, 2, seed) - 0.5) * 22 * s, h = (8 + noise(i, 3, seed) * 16) * s; p.paint(limb(x + dx, y - 1, 0.6 * s, x + dx + t, y - h, 0.6 * s), L, { tone: 0.3 + (i % 3) * 0.3 }).paint(shape([[x + dx + t - 1.2 * s, y - h], [x + dx + t * 1.12, y - h - 4.4 * s], [x + dx + t + 1.2 * s, y - h]], { round: 0.4 }), i % 3 ? G : S, { tone: 1.1 }); } };
const shield = (p, x, y, r, ink) => p.paint(ellipse(x, y, r, r * 1.1), L, { tone: 0.4 }).paint(ellipse(x, y, r * 0.78, r * 0.86), ink, { tone: 0.4 }).paint(ellipse(x, y, r * 0.26, r * 0.28), G, { tone: 1 });
const slip = (p, x, y, w, h) => { for (let k = 0; k < w; k += 1.7) p.paint(flat(x + k, y, 1.4, h), INK.bamboo, { tone: 0.9, detail: (px, py) => (Math.floor(py * 1.3) % 3 === 0 ? -1.5 : 0.1) }); p.line(R, 3, x, y + h * 0.3, x + w, y + h * 0.3, 0.5).line(R, 3, x, y + h * 0.72, x + w, y + h * 0.72, 0.5); };
const gold = (p, x, y, count, seed) => { for (let i = 0; i < count; i += 1) { const row = Math.floor(i / 8); p.paint(ellipse(x + (i % 8) * 4.2 - row * -2 + (noise(i, 1, seed) - 0.5) * 2, y - row * 2.4, 3, 1.8), INK.yellow, { tone: 1 + (i % 3) * 0.3 }); } };
const pot = (p, x, y, s, ink = L) => p.paint(curve([[x - 3 * s, y - 6 * s], [x + 3 * s, y - 6 * s], [x + 4 * s, y - 3 * s], [x + 2.4 * s, y], [x - 2.4 * s, y], [x - 4 * s, y - 3 * s]]), ink, { tone: 0.5 }).paint(ellipse(x, y - 6 * s, 3 * s, 0.9 * s), B, { tone: 0.6 });
const persimmonTree = (p, x, y, s) => { p.paint(limb(x, y, 2.4 * s, x + 2 * s, y - 24 * s, 1.6 * s), L, { tone: 0.2 }); for (const [a, b, c, d] of [[1, -14, -12, -28], [2, -18, 14, -30], [2, -22, 0, -38], [-6, -21, -16, -22], [9, -25, 18, -23]]) p.paint(limb(x + a * s, y + b * s, 0.9 * s, x + c * s, y + d * s, 0.4 * s), L, { tone: 0.4 }); for (let i = 0; i < 22; i += 1) p.paint(ellipse(x + 2 * s + (noise(i, 1, 3) - 0.5) * 31 * s, y - (18 + noise(i, 2, 3) * 22) * s, 2.2 * s, 2 * s), i % 4 ? ZHAO : V, { tone: 0.8 }); };
const fields = (p, y) => { for (let i = 0; i < 6; i += 1) p.paint(shape([[i * 18 - 14, y + 34], [i * 14 + 6, y], [i * 14 + 15, y], [i * 18 + 2, y + 34]], { round: 0 }), i % 2 ? INK.bamboo : V, { tone: 0.2, detail: (a, b) => (Math.floor(b) % 3 === 0 ? -0.7 : 0.2) }); };
// 임금의 자리. 병풍과 붉은 깔개
const court = (ink, trim = G) => { const p = room(48, 30, ink, 56); p.paint(flat(22, 14, 52, 38), C, { tone: 0, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 32) / 26 }).paint(curve([[30, 44], [36, 26], [46, 34], [56, 20], [68, 26], [60, 32], [54, 42], [42, 40]]), ink, { tone: 0.8 }); for (const x of [22, 74]) p.paint(limb(x, 12, 1.4, x, 54, 1.4), trim, { tone: 0.8 }); p.paint(limb(21, 13, 1.4, 75, 13, 1.4), trim, { tone: 1 }); for (const x of [7, 89]) p.paint(limb(x, 0, 4, x, 58, 4), R, { tone: 0 }).paint(flat(x - 6, 56, 12, 4), K, { tone: 0.4 }); p.paint(shape([[32, 56], [64, 56], [78, 96], [18, 96]], { round: 0 }), R, { tone: -0.1, detail: (x, y) => (Math.floor(y) % 11 === 0 ? 0.8 : 0) }); return p; };

export const BAIQI = {
  // 위수 남쪽의 누런 들. 땅바닥에 줄을 긋는 아이와 마을 어른, 창을 메고 떠나는 다섯 사람
  bqMei() {
    const p = dusk(); sun(p, 70, 30, 7); ridge(p, INK.far, 44, 18, 5, 0); field(p, 46, INK.bamboo, -0.1); fields(p, 47);
    hut(p, 14, 56, 0.9); hut(p, 34, 52, 0.6); bareTree(p, 86, 62, 0.9);
    p.paint(curve([[52, 50], [60, 50], [52, 66], [74, 96], [34, 96], [42, 68]]), D, { tone: 0.5 });
    for (const [x, y] of [[53, 55], [57, 57], [52, 60], [59, 62], [54, 65]]) qinMan(p, x, y, 0.42, { arms: true, back: true });
    person(p, 24, 86, 1.6, K, { hat: INK.silver, skin: U, robe: true, right: [5.4, -10] }); chinBeard(p, 24, 86, 1.6, INK.silver, 4); p.paint(limb(33, 56, 1, 32, 88, 1), L, { tone: 0.7 });
    bai(p, 66, 88, 1.25, { young: true, plain: true, right: [7, -5] });
    p.paint(limb(75, 82, 0.7, 80, 92, 0.6), L, { tone: 0.8 }); for (const [x, y] of [[78, 92], [84, 90], [81, 87], [87, 93], [90, 88]]) p.paint(ellipse(x, y, 1.7, 1), L, { tone: -0.6 });
    return p;
  },
  // 재상 위염이 죽간을 펴 놓고 젊은 장수를 살핀다
  bqPick() {
    const p = room(50, 40, L, 58); lampTree(p, 12, 66, 40); lampTree(p, 86, 62, 34);
    p.paint(flat(30, 12, 38, 30), C, { tone: 0.4, detail: (x, y) => (cloud(x, y, 9, 4) > 0.62 ? -0.9 : 0.1) }).line(A, 2, 34, 36, 48, 26, 1.4).line(A, 2, 48, 26, 64, 30, 1.4).line(R, 3, 40, 18, 52, 22, 1); for (const [x, y] of [[42, 20], [56, 24], [50, 34]]) p.paint(ellipse(x, y, 1.6, 1.6), R, { tone: 1 });
    noble(p, 32, 72, 1.7, INK.byzantium, { trim: G, beard: I, long: 4, sit: true, left: [-3, -10], right: [6.4, -12] });
    bai(p, 72, 86, 1.75, { young: false, hair: INK.hair, look: -0.8, left: [-0.9, -10.6], right: [1.1, -10.2] });
    desk(p, 32, 80, 21); slip(p, 20, 75, 14, 6); slip(p, 38, 76, 9, 5); bowl(p, 50, 80, 0.8, G); return p;
  },
  // 이궐의 밤. 등불 아래 쌓인 죽간, 붓을 멈춘 서기와 등을 돌린 장군
  bqCount() {
    const p = starry(); ridge(p, INK.night, 56, 30, 9, 0.3); ridge(p, INK.night, 58, 38, 2, -0.6); mud(p, 56, -0.7);
    for (const [x, y, s] of [[12, 60, 0.8], [30, 57, 0.6], [86, 60, 0.8]]) tentAt(p, x, y, s, QIN, 0.2); for (const x of [22, 66]) flame(p, x, 62, 0.5);
    p.paint(ellipse(34, 82, 34, 12), INK.dawn, { tone: -0.4, edge: false, detail: (x, y) => 0.8 - Math.hypot(x - 34, (y - 82) * 2.4) / 20 });
    bai(p, 76, 88, 1.8, { back: true }); person(p, 28, 74, 1.4, K, { hat: B, skin: F, robe: true, sit: true, right: [5.4, -9.4], left: [-3, -8] });
    desk(p, 30, 78, 22); slip(p, 12, 73, 12, 6); slip(p, 28, 74, 10, 5); taper(p, 46, 78, 1.1); p.line(L, 3, 35, 72, 38, 63, 1);
    for (let i = 0; i < 4; i += 1) slip(p, 4 + i * 3, 92 - i * 2, 14, 4); for (let i = 0; i < 3; i += 1) slip(p, 42 + i * 2, 93 - i * 2, 13, 4); return p;
  },
  // 감나무 아래 솥을 든 할머니와 장군. 봇짐 진 사람들이 성문으로 나간다
  bqEmpty() {
    const p = sky(A, (y) => 1.6 + y / 34); ridge(p, INK.far, 40, 12, 3, 0.6); rampart(p, 34, 18, D, 0.1); eastGate(p, 22, 54, 0.8, D, I); earth(p, 52, D, 0.1);
    for (const [x, y, ink] of [[22, 58, WEI], [30, 60, L], [39, 62, WEI], [14, 61, K], [48, 60, C]]) bundled(p, x, y, 0.6, ink);
    persimmonTree(p, 80, 82, 1.15);
    bai(p, 62, 88, 1.55, { left: [-5.6, -9.4], look: -0.7 }); oldWoman(p, 34, 89, 1.45, WEI, { right: [5.4, -9.6], look: 0.8 }); pot(p, 47, 83, 1.5, I);
    for (const [x, y] of [[72, 91], [82, 93], [90, 90]]) p.paint(ellipse(x, y, 2, 1.7), ZHAO, { tone: 1 }); return p;
  },
  // 백 걸음 밖의 버들잎. 활을 쥔 사람과 곁에서 손을 드는 유세가
  bqWillow() {
    const p = sky(A, (y) => 1.8 + y / 30); ridge(p, INK.far, 40, 14, 7, 0.5); field(p, 46, V, 0.1); p.paint(curve([[0, 60], [30, 54], [66, 58], [96, 52], [96, 60], [64, 65], [28, 61], [0, 67]]), A, { tone: 0.8 });
    willow(p, 82, 60, 0.95); for (const [x, y] of [[72, 40], [78, 44], [88, 42]]) p.paint(ellipse(x, y, 0.8, 2), R, { tone: 1.2 });
    for (const [x, ink] of [[8, C], [16, CHU], [92, K]]) commoner(p, x, 62, 0.55, ink);
    bai(p, 24, 90, 1.7, { look: 0.8, robe: true }); noble(p, 60, 88, 1.65, V, { trim: C, cap: V, long: 2, left: [-6.2, -13], right: [5, -8], look: -0.8 });
    p.paint(curve([[75, 60], [82, 68], [80, 78], [82, 88], [74, 95], [78, 86], [77, 77], [78, 68]]), L, { tone: 0.6 }).line(C, 4, 75, 60, 74, 95, 0.7); return p;
  },
  // 산골짜기에서 백 리 밖 성으로 이어지는 물길. 삽을 든 농부와 장군
  bqCanal() {
    const p = sky(A, (y) => 1.4 + y / 32); ridge(p, INK.far, 36, 20, 8, 0.4); ridge(p, INK.leaf, 44, 18, 3, -0.4); field(p, 42, INK.grass, 0); rampart(p, 34, 9, D, 0.2, 60, 90); eastGate(p, 75, 44, 0.36, D, CHU);
    p.paint(curve([[69, 46], [74, 46], [70, 56], [54, 64], [52, 76], [64, 96], [26, 96], [34, 76], [40, 62], [62, 54]]), L, { tone: 0 }).paint(curve([[70, 47], [72, 47], [68, 56], [50, 65], [47, 76], [56, 96], [34, 96], [38, 77], [44, 64], [63, 55]]), A, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.2) % 5 === 0 ? 1 : 0) });
    for (const [x, y] of [[56, 58], [62, 62], [32, 66], [28, 72], [66, 70]]) { commoner(p, x, y, 0.55, x % 4 ? L : K, { right: [5, -8] }); p.line(L, 4, x + 3, y - 4, x + 6, y + 1, 1); }
    commoner(p, 18, 90, 1.55, L, { skin: U, right: [5.6, -10], look: 0.8 }); p.paint(limb(28, 54, 0.9, 26, 92, 0.9), L, { tone: 0.8 }).paint(shape([[23, 44], [33, 45], [31, 56], [28, 59], [24, 55]], { round: 0.4 }), I, { tone: 0.9 });
    p.paint(curve([[9, 53], [18, 45], [27, 53], [18, 55]]), D, { tone: 0.8 }); bai(p, 80, 91, 1.7, { left: [-6, -12], look: -0.8 }); return p;
  },
  // 물이 빠진 성의 동쪽. 무너진 흙벽과 고인 못, 신 한 짝을 든 어머니. 흰 천으로 덮은 자리들
  bqPond() {
    const p = gloom(); ridge(p, INK.far, 38, 10, 6, -0.4); rampart(p, 32, 22, D, -0.5, 0, 38); rampart(p, 34, 20, D, -0.6, 70, 96); p.paint(curve([[34, 54], [38, 40], [46, 50], [58, 48], [68, 42], [74, 54]]), L, { tone: -0.3, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 2 });
    mud(p, 52, -0.5); p.paint(curve([[0, 60], [30, 56], [70, 58], [96, 55], [96, 74], [66, 78], [24, 74], [0, 78]]), A, { tone: -1.1, detail: (x, y) => (Math.floor(y * 1.3 + x * 0.1) % 6 === 0 ? 0.8 : 0) });
    for (const [x, y] of [[14, 64], [82, 62]]) p.paint(shape([[x - 7, y + 2], [x, y - 7], [x + 8, y + 1]], { round: 0.1 }), INK.bamboo, { tone: -0.2 }); for (const [x, y] of [[40, 64], [58, 62]]) p.paint(limb(x - 6, y, 0.9, x + 6, y - 1.4, 0.9), L, { tone: 0.2 });
    for (const [x, y] of [[70, 84], [84, 80], [90, 89]]) p.paint(curve([[x - 9, y + 2], [x - 6, y - 2.6], [x + 4, y - 3], [x + 9, y + 2]]), C, { tone: 0.1, detail: (a) => (Math.floor(a) % 5 === 0 ? -0.8 : 0) });
    kneeler(p, 22, 92, 1.5, CHU, { hat: INK.hair, skin: T }); p.paint(curve([[31, 80], [33, 76], [37, 76], [39, 79], [44, 80], [43, 83], [32, 83]]), D, { tone: 1 });
    bai(p, 62, 92, 1.5, { look: -0.7 }); for (let i = 0; i < 5; i += 1) p.line(I, 1, 8 + i * 17, 16 + (i % 2) * 5, 11 + i * 17, 14 + (i % 2) * 5, 1).line(I, 1, 11 + i * 17, 14 + (i % 2) * 5, 14 + i * 17, 16 + (i % 2) * 5, 1); return p;
  },
  // 강을 따라 동쪽으로 가는 사람들과, 돌아보는 시인
  bqExile() {
    const p = dusk(); ridge(p, INK.far, 42, 12, 4, 0.2); rampart(p, 34, 9, D, -0.3, 0, 60); smoke(p, 10, 32, 0.7); smoke(p, 56, 32, 0.6); eastGate(p, 44, 44, 0.45, D, CHU);
    waves(p, A, 44, -0.2); for (const [x, y, s] of [[60, 54, 0.6], [84, 50, 0.45]]) { p.paint(curve([[x - 15 * s, y - 6 * s], [x - 11 * s, y + 2 * s], [x + 11 * s, y + 2 * s], [x + 16 * s, y - 7 * s], [x + 8 * s, y - 3 * s], [x - 9 * s, y - 3 * s]]), L, { tone: 0.2 }); for (const dx of [-7, 0, 7]) commoner(p, x + dx * s, y, s * 0.6, dx ? CHU : C); }
    p.paint(curve([[0, 62], [30, 58], [70, 64], [96, 60], [96, 96], [0, 96]]), D, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 });
    bundled(p, 62, 74, 0.85, CHU); bundled(p, 74, 78, 0.95, L); commoner(p, 86, 80, 0.7, C); woods(p, [[7, 70, 0.7]]);
    noble(p, 28, 91, 1.75, W, { trim: V, beard: I, long: 4, left: [-0.6, -12], right: [5.4, -8], look: -0.8 }); gown(p, 56, 92, 1.4, CHU, INK.hair, { skin: T, look: -0.5 }); rushes(p, 78, 95, 7); return p;
  },
  // 함양의 궁전. 왕이 새 도장을 내리고, 무안군이 무릎을 꿇는다
  bqWuan() {
    const p = court(QIN, G); altar(p, 48, 66, 26, 2, 4); ruler(p, 48, 57, 1.5, B, R, { left: [-4.6, -9], right: [4.6, -9] });
    for (const [x, y] of [[13, 72], [83, 72]]) qinMan(p, x, y, 1.05, { arms: true }); noble(p, 22, 84, 1.35, INK.byzantium, { trim: G, beard: I, long: 4, look: 0.8 });
    bai(p, 58, 94, 1.45, { back: true }); p.paint(flat(70, 80, 16, 8), L, { tone: 0.7 }).paint(flat(72, 76, 12, 5), R, { tone: 0.6 }).paint(flat(75.6, 71, 5, 5), G, { tone: 1.2 }).paint(ellipse(78, 70, 1.8, 1.6), G, { tone: 1.4 }); ding(p, 9, 93, 0.8); return p;
  },
  // 편지 한 장. 초나라 사신이 펼친 비단 글과, 실은 군량을 두고 듣는 장군
  bqLetter() {
    const p = court(I, G); ruler(p, 48, 60, 1.4, B, R, { sit: false }); p.paint(flat(30, 60, 36, 4), L, { tone: 0.7 });
    noble(p, 24, 86, 1.7, CHU, { trim: INK.yellow, cap: CHU, long: 2, left: [2.4, -13], right: [7, -13], look: 0.8 });
    p.paint(shape([[26, 58], [46, 56], [47, 78], [28, 80]], { round: 0.1 }), W, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7) % 3 === 0 && Math.floor(y * 1.6) % 4 !== 0 ? -2 : 0) }).paint(limb(25, 57, 1, 47, 55.4, 1), L, { tone: 0.6 });
    bai(p, 74, 90, 1.7, { robe: true, look: -0.8 }); for (const [x, y] of [[90, 90], [92, 82]]) p.paint(ellipse(x, y, 7, 5), D, { tone: 0.5, detail: (a, b) => (Math.floor(a + b) % 4 === 0 ? -0.8 : 0.1) }); return p;
  },
  // 관문을 나서는 짐수레의 긴 줄과 늙은 재상
  bqLeave() {
    const p = dusk(); ridge(p, INK.far, 48, 30, 9, -0.2); ridge(p, L, 50, 34, 2, -0.8); rampart(p, 34, 18, D, -0.2, 54, 96); eastGate(p, 74, 54, 0.9, D, I, -0.1); earth(p, 52, D, -0.1);
    for (const [x, y, s] of [[66, 60, 0.36], [50, 62, 0.42], [30, 65, 0.5]]) cart(p, x, y, s, { side: -1, paint: L }, () => { for (const dx of [-7, 0, 7]) p.paint(ellipse(x + dx * s, y - 20 * s, 5 * s, 5 * s), dx ? R : INK.byzantium, { tone: 0.6 }); });
    horses(p, 10, 66, 0.55, [INK.horse]);
    noble(p, 32, 92, 1.75, INK.byzantium, { trim: G, beard: I, long: 4.6, right: [6, -11], look: 0.8 }); bai(p, 66, 92, 1.75, { look: -0.8, left: [-0.9, -10.6], right: [1.1, -10.2] }); return p;
  },
  // 열일곱 성의 지도. 받자는 왕과 말리는 신하, 문서를 바친 태수
  bqSeventeen() {
    const p = court(ZHAO, G); ruler(p, 48, 58, 1.4, ZHAO, INK.yellow, { right: [6, -13] });
    p.paint(shape([[26, 62], [72, 62], [78, 78], [20, 78]], { round: 0.05 }), C, { tone: 0.7 }).line(A, 2, 24, 72, 44, 66, 1.6).line(A, 2, 44, 66, 74, 71, 1.6).line(L, 1, 48, 63, 42, 77, 0.8); for (let i = 0; i < 17; i += 1) p.paint(ellipse(28 + (i % 9) * 5.4, 66 + Math.floor(i / 9) * 7 + (i % 2) * 2, 1.4, 1.2), R, { tone: 1 });
    noble(p, 17, 90, 1.55, HAN, { trim: G, cap: HAN, beard: I, long: 3, left: [-0.9, -10.6], right: [1.1, -10.2], look: 0.8 }); zhaoLord(p, 80, 91, 1.55, { robe: true, beard: I, long: 3.4, left: [-6.4, -13], look: -0.8 }); return p;
  },
  // 민지의 모임. 춤추는 사람 너머로 이쪽을 바라보는, 깜박이지 않는 눈
  bqEyes() {
    const p = room(48, 34, R, 60); for (const x of [10, 86]) lampTree(p, x, 62, 38);
    for (const x of [18, 78]) p.paint(flat(x - 9, 4, 18, 36), x < 48 ? QIN : ZHAO, { tone: 0.2, detail: (a, b) => (Math.floor(b) % 9 === 0 ? 1 : 0) });
    bai(p, 48, 72, 1.8, { sit: true, look: 0 }); for (const dx of [-1.35, 1.35]) p.paint(ellipse(48 + dx * 1.8, 72 + 6.4 * 1.8 - 20.3 * 1.8, 1.5, 1.1), W, { tone: 1.6, edge: false }).paint(ellipse(48 + dx * 1.8, 72 + 6.4 * 1.8 - 20.25 * 1.8, 0.7, 1), B, { tone: -2, edge: false });
    desk(p, 48, 80, 17); bowl(p, 40, 79, 0.9, G); bowl(p, 55, 79, 0.9);
    gown(p, 20, 80, 1.3, INK.persia, INK.hair, { reach: [9, -19], look: 0.8 }); gown(p, 78, 80, 1.3, V, INK.hair, { reach: [-9, -19], look: -0.8 });
    zhaoLord(p, 14, 95, 1.2, { robe: true, back: false, look: 0.8 }); person(p, 84, 96, 1.2, ZHAO, { back: true, robe: true, sit: true }); return p;
  },
  // 굳게 닫은 조나라의 벽 위에서 밥그릇을 든 염파, 아래에서 소리치는 진나라 장수
  bqLianpo() {
    const p = sky(A, (y) => 1 + y / 36); ridge(p, INK.far, 40, 26, 5, 0.2); field(p, 58, INK.grass, -0.3); rampart(p, 36, 34, D, 0.1, 22, 96); for (const x of [34, 56, 78]) p.paint(limb(x, 40, 1.2, x + 2, 68, 1.2), L, { tone: 0.4 });
    for (const x of [30, 46, 78, 90]) zhaoMan(p, x, 38, 0.75, { arms: true }); banner(p, ZHAO, 84, 6, 30);
    zhaoLord(p, 62, 39, 1.25, { beard: W, long: 5, left: [-3, -11], right: [3, -11] }); bowl(p, 62, 27, 1.2, L); rampart(p, 37, 7, D, 0.5, 50, 75);
    for (const [x, y] of [[10, 72], [24, 76], [88, 78]]) qinMan(p, x, y, 0.8, { arms: true, back: true }); banner(p, QIN, 3, 40, 40);
    person(p, 44, 93, 1.6, I, { hat: B, skin: J, robe: false, legs: R, left: [-6.4, -21], right: [6.4, -21], back: true }); curled(p, 44, 93, 1.6, true, L); return p;
  },
  // 어두운 방의 금 천 근. 소문을 흥정하는 재상과 떠나는 심부름꾼들
  bqGold() {
    const p = room(46, 50, INK.night, 60); taper(p, 12, 74, 1.4); p.paint(flat(66, 14, 22, 46), INK.night, { tone: 0.9 }).paint(ellipse(78, 24, 4, 4), C, { tone: 2.2 });
    for (const [x, y] of [[70, 62], [80, 65], [88, 61]]) person(p, x, y, 0.85, B, { hat: B, robe: true, back: true });
    noble(p, 30, 76, 1.7, INK.night, { trim: QIN, cap: QIN, long: 3, sit: true, right: [6.6, -10], look: 0.8 }); desk(p, 40, 82, 30); gold(p, 26, 82, 24, 3); person(p, 80, 92, 1.4, K, { hat: B, robe: true, left: [-6, -10], look: -0.8 }); p.paint(ellipse(70, 79, 4, 3.6), L, { tone: 0.6 }); gold(p, 66, 77, 2, 5); return p;
  },
  // 아들을 보내지 말라는 어머니. 병법책을 낀 조괄은 창가에 서 있다
  bqMother() {
    const p = court(ZHAO, G); ruler(p, 48, 58, 1.35, ZHAO, INK.yellow, {}); p.paint(flat(30, 58, 36, 4), L, { tone: 0.6 });
    kneeler(p, 40, 90, 1.7, INK.byzantium, { hat: INK.silver, skin: F }); zhaoLord(p, 80, 84, 1.45, { beard: INK.hair, long: 0.4, look: 0.8 }); slip(p, 71, 60, 9, 7); guard(p, 13, 74, 1.1, ZHAO); p.paint(shape([[58, 86], [70, 84], [71, 91], [59, 93]], { round: 0.1 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(x) % 3 === 0 && Math.floor(y) % 2 ? -1.6 : 0) }); return p;
  },
  // 밤의 막사. 밥을 먹는 백기와 골짜기 지도, 입에 손을 댄 왕흘
  bqSecret() {
    const p = room(46, 48, L, 60); p.paint(shape([[0, 0], [48, 0], [0, 26]], { round: 0 }), QIN, { tone: -0.2 }).paint(shape([[96, 0], [48, 0], [96, 26]], { round: 0 }), QIN, { tone: -0.4 }).paint(limb(48, 0, 1.4, 48, 58, 1.6), L, { tone: 0.6 });
    qinMan(p, 10, 72, 1.05, { arms: true }); person(p, 78, 90, 1.7, I, { hat: B, skin: J, robe: false, legs: R, left: [-0.6, -17.4], look: -0.8 }); chinBeard(p, 78, 90, 1.7, INK.hair, 3); curled(p, 78, 90, 1.7, false, L);
    bai(p, 34, 74, 1.7, { sit: true, left: [-2.6, -12.4], right: [6, -9] }); p.paint(shape([[12, 80], [60, 79], [66, 94], [8, 95]], { round: 0.05 }), C, { tone: 0.6 }).line(A, 2, 34, 80, 38, 94, 1.8); for (const x of [18, 26, 48, 56]) for (const y of [84, 89]) p.paint(ellipse(x, y, 2.4, 1.6), x < 36 ? QIN : ZHAO, { tone: 0.8 }); bowl(p, 29, 65, 1, L); taper(p, 62, 80, 1.1); return p;
  },
  // 두 보루 사이의 시내. 해 질 녘, 물통을 든 두 나라 군사와 밥 덩이를 내미는 손
  bqStream() {
    const p = dusk(); ridge(p, INK.far, 44, 26, 4, -0.1); field(p, 50, INK.grass, -0.5); rampart(p, 42, 9, D, -0.3, 0, 32); rampart(p, 42, 9, D, -0.3, 64, 96); banner(p, QIN, 10, 24, 20); banner(p, ZHAO, 74, 24, 20);
    p.paint(curve([[44, 51], [52, 51], [55, 61], [50, 71], [57, 82], [66, 97], [40, 97], [33, 84], [38, 71], [45, 61]]), A, { tone: 0.5, detail: (x, y) => (Math.floor(y * 1.2) % 6 === 0 ? 1.2 : 0) });
    qinMan(p, 26, 64, 0.65, {}); zhaoMan(p, 66, 64, 0.65, { bare: true }); pot(p, 32, 65, 0.7); pot(p, 60, 65, 0.7);
    qinMan(p, 20, 90, 1.5, { right: [8, -11], look: 0.8 }); zhaoMan(p, 76, 91, 1.2, { bare: true, left: [-7.6, -11], look: -0.8 }); p.paint(ellipse(34, 72.4, 2.6, 2.3), W, { tone: 1.2 }); pot(p, 88, 93, 1.2); pot(p, 8, 93, 1.2); return p;
  },
  // 언덕이 된 창과 방패, 그 옆에 주저앉은 사람들. 멀리 선 백기
  bqSurrender() {
    const p = gloom(); ridge(p, INK.far, 46, 34, 7, -0.3); mud(p, 46, -0.4); for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, 5) * 60 + 34, y = 50 + noise(i, 2, 5) * 10; p.paint(ellipse(x, y, 1.6, 1.4), INK.hair, { tone: 0.4 }).paint(ellipse(x, y + 3, 2.2, 2.2), i % 3 ? ZHAO : L, { tone: -0.3 }); }
    p.paint(curve([[-2, 78], [8, 60], [22, 54], [36, 62], [46, 78]]), L, { tone: -0.2, detail: (x, y) => (Math.floor(x * 1.4 + y) % 4 === 0 ? -1 : 0.2) }); spears(p, 22, 72, 1.1, 4); for (const [x, y, ink] of [[12, 72, ZHAO], [26, 74, HAN], [36, 74, ZHAO], [20, 65, R]]) shield(p, x, y, 5, ink);
    bai(p, 60, 66, 1, { look: -0.7 }); qinMan(p, 72, 66, 0.9, { arms: true });
    for (const [x, y, s] of [[64, 82, 1.2], [84, 84, 1.25], [48, 90, 1.25], [72, 94, 1.25]]) zhaoMan(p, x, y, s, { bare: x !== 84, sit: true }); pot(p, 92, 70, 1.4, I); return p;
  },
  // 빈 길을 걸어 돌아가는 아이들, 성문 앞에 가득한 사람들
  bqBoys() {
    const p = gloom(); ridge(p, INK.far, 40, 10, 5, -0.2); rampart(p, 30, 18, D, -0.3); eastGate(p, 48, 50, 0.95, D, ZHAO, -0.2); earth(p, 48, D, -0.5);
    for (const [x, ink] of [[8, C], [16, ZHAO], [25, L], [33, C], [63, ZHAO], [71, C], [80, L], [89, K]]) commoner(p, x, 56, 0.6, ink); p.paint(curve([[42, 50], [54, 50], [62, 72], [80, 96], [16, 96], [34, 72]]), D, { tone: 0 });
    for (const [x, y, s] of [[48, 62, 0.45], [44, 67, 0.52], [53, 69, 0.55]]) zhaoMan(p, x, y, s, { bare: true, back: true });
    for (const [x, y, s] of [[36, 82, 0.95], [60, 84, 0.95], [46, 94, 1.1]]) { zhaoMan(p, x, y, s, { bare: true, back: true }); } oldWoman(p, 84, 88, 1.35, ZHAO, { left: [-7.4, -13], right: [-3, -13], look: -0.8 }); tears(p, 84, 88, 1.35); return p;
  },
  // 재상의 귀에 속삭이는 유세가. 탁자 위의 예물
  bqSudai() {
    const p = room(50, 42, INK.byzantium, 60); lampTree(p, 88, 62, 38); p.paint(flat(14, 8, 48, 36), C, { tone: -0.2, detail: (x, y) => (Math.floor(x - 14) % 12 === 0 ? -1.4 : cloud(x, y, 8, 3) > 0.62 ? -0.8 : 0) });
    noble(p, 34, 76, 1.75, INK.night, { trim: QIN, cap: QIN, long: 3, sit: true, left: [-4, -9.4], right: [3, -9.6], look: 0.4 }); noble(p, 60, 82, 1.7, INK.yellow, { trim: B, long: 3, skin: T, left: [-5.8, -17], look: -1 });
    desk(p, 40, 84, 26); gold(p, 20, 84, 14, 7); p.paint(ellipse(50, 81, 4, 3.6), V, { tone: 1 }).paint(ellipse(50, 81, 1.2, 1.1), B, { tone: 0.4 }); person(p, 84, 92, 1.2, K, { hat: B, robe: true, back: true }); return p;
  },
  // 왕 앞에서 고개를 젓는 백기. 멀리 창밖으로 한단까지의 산과 강
  bqRefuse() {
    const p = court(QIN, G); ruler(p, 30, 62, 1.6, B, R, { right: [7, -16], look: 0.8 }); p.paint(flat(52, 16, 22, 26), A, { tone: 0.8 }); p.paint(curve([[52, 42], [56, 30], [62, 34], [68, 26], [74, 34], [74, 42]]), INK.far, { tone: 0.3 }).paint(limb(52, 16, 0.8, 74, 16, 0.8), L).paint(limb(63, 16, 0.6, 63, 42, 0.6), L, { tone: 0.6 });
    bai(p, 66, 90, 1.85, { robe: true, hair: INK.silver, left: [-6, -9.6], right: [6, -9.6], look: -0.8 }); for (const x of [11, 88]) qinMan(p, x, 80, 1, { arms: true }); p.paint(flat(12, 86, 26, 9), D, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0) }); return p;
  },
  // 병상에 누운 장군과 곁에 선 왕. 벽에 걸린 갑옷
  bqBed() {
    const p = room(42, 46, L, 60); taper(p, 14, 66, 1.3); p.paint(limb(42, 10, 1, 64, 10, 1), L, { tone: 0.7 }).paint(curve([[45, 13], [61, 13], [63, 22], [60, 36], [46, 36], [43, 22]]), I, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 || Math.floor(x + (Math.floor(y / 4) % 2) * 2) % 5 === 0 ? -1 : 0.3) }); for (const x of [49, 57]) p.paint(ellipse(x, 19, 2.4, 1.4), R, { tone: 1 });
    p.paint(flat(6, 74, 56, 6), L, { tone: 0.7 }).paint(flat(8, 80, 4, 12), L, { tone: 0 }).paint(flat(55, 80, 4, 12), L, { tone: 0 });
    bai(p, 24, 72, 1.5, { plain: true, hair: INK.silver, sit: true, look: 0.8 }); p.paint(curve([[16, 76], [22, 70], [44, 69], [62, 73], [62, 79], [16, 80]]), R, { tone: 0, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? 0.8 : -0.1) });
    ruler(p, 76, 90, 1.75, B, R, { left: [-7, -12], look: -0.8 }); bowl(p, 48, 92, 1, G); return p;
  },
  // 짐 하나를 멘 노인과, 말을 끌고 배웅하는 젊은 장수
  bqPlain() {
    const p = gloom(); ridge(p, INK.far, 40, 12, 5, 0); rampart(p, 34, 16, D, -0.2); eastGate(p, 24, 52, 0.85, D, I, -0.2); earth(p, 50, D, -0.3); bareTree(p, 88, 66, 0.9); p.paint(curve([[20, 52], [30, 52], [48, 70], [88, 96], [30, 96], [30, 70]]), D, { tone: 0.2 });
    for (const x of [8, 42]) qinMan(p, x, 58, 0.7, { arms: true }); horses(p, 82, 80, 0.95, [INK.horse]); flakes(p, 40, 6);
    bai(p, 40, 91, 1.65, { plain: true, hair: INK.silver, look: 0.8 }); p.paint(ellipse(31, 68, 5, 6), L, { tone: 0.4 }).line(L, 4, 32, 62, 45, 73, 1);
    qinMan(p, 68, 91, 1.5, { left: [-6, -10], look: -0.8 }); return p;
  },
  // 두우의 저녁. 눈밭에 놓인 칼 한 자루와 무릎 꿇은 사람. 사자는 등을 돌렸다
  bqDuyou() {
    const p = dusk(); sun(p, 24, 40, 6); ridge(p, INK.far, 48, 12, 6, -0.3); p.paint(flat(0, 48, SIZE, 48), W, { tone: -0.3, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 11, 4) - 0.5) * 1.6 }); hut(p, 78, 56, 1); bareTree(p, 12, 66, 1); bareTree(p, 94, 72, 0.8);
    p.paint(curve([[30, 48], [38, 48], [34, 60], [52, 76], [60, 96], [24, 96], [28, 76], [22, 62]]), D, { tone: 0.1 });
    noble(p, 80, 82, 1.2, QIN, { trim: R, back: true }); qinMan(p, 92, 84, 1.1, { arms: true, back: true }); qinMan(p, 14, 88, 1.3, { look: 0.8, pose: 'fold' });
    kneeler(p, 46, 88, 1.8, D, { hat: INK.silver, skin: F }); p.paint(flat(58, 88, 24, 3), R, { tone: 0.2 }).paint(limb(60, 88.6, 1.1, 76, 87.4, 1.1), S, { tone: 1.4 }).paint(limb(76.4, 85, 0.9, 77, 90, 0.9), G, { tone: 1.2 }).paint(limb(77, 87.4, 1.1, 82, 87, 1.1), B, { tone: 0.8 }); flakes(p, 46, 9); return p;
  },
  // 고을의 제사. 다섯 그릇이 놓인 상과 향, 맨 끝의 빈 그릇 하나
  bqRite() {
    const p = dusk(); moon(p, 74, 18, 5); ridge(p, INK.far, 44, 16, 5, -0.2); field(p, 46, INK.bamboo, -0.5); hut(p, 14, 54, 0.8); hut(p, 84, 54, 0.7); mound(p, 48, 60, 20, 16, L, true); p.paint(shape([[43, 48], [43, 34], [48, 30], [53, 34], [53, 48]], { round: 0.1 }), K, { tone: 0.7 }).line(K, 1, 48, 36, 48, 45, 1.2);
    p.paint(flat(22, 68, 52, 5), L, { tone: 0.8 }).paint(flat(25, 73, 4, 12), L, { tone: 0 }).paint(flat(67, 73, 4, 12), L, { tone: 0 }); for (let i = 0; i < 6; i += 1) { bowl(p, 28 + i * 8, 67, 1, i === 5 ? I : L); if (i < 5) p.paint(ellipse(28 + i * 8, 64.4, 2.4, 1.4), W, { tone: 1.3 }); }
    for (const x of [45, 48, 51]) p.paint(limb(x, 62, 0.4, x, 54, 0.4), L, { tone: 0.8 }).dot(R, 4, x, 53, 1, 1); smoke(p, 48, 52, 0.45);
    person(p, 16, 88, 1.45, K, { hat: INK.silver, skin: U, robe: true, pose: 'fold', look: 0.8 }); chinBeard(p, 16, 88, 1.45, INK.silver, 4); kneeler(p, 40, 95, 1.3, D, { hat: INK.hair, skin: T }); kneeler(p, 62, 95, 1.3, QIN, { hat: INK.hair, skin: T }); oldWoman(p, 84, 89, 1.4, WEI, { pose: 'fold', look: -0.8 }); return p;
  },
};
