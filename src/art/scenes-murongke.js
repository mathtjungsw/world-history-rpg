import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, person, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { at, chinBeard, earth, rushes } from './scenes-guanyiwu.js';
import { bed, crowd, helmet } from './scenes-guoziyi.js';
import { field, house, sun, wall } from './scenes-hellas.js';
import { arrowAt, bowAt, day, lances, yurt } from './scenes-huoqubing.js';
import { basket, flagAt, scrollText } from './scenes-nurhaci.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { carpet, trellis } from './scenes-timur.js';
import { bareTree, boat, bowl, desk, lantern, moon, mound, palace, room, slab, throne } from './scenes-zhuyuanzhang.js';

// 모용각 편의 배경. 걸으면 흔들리는 금잎 관은 『진서』 모용외 재기의 전승과 랴오닝의 선비 무덤에서 나온 금장식을, 구리 말과 붉은 말은 『진서』 모용준 재기를 따랐다.
// 모자 속의 금잎 하나는 지은 물건이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const O = INK.murong, H = INK.hide, T = INK.tan, F = INK.pale, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, HR = INK.hair, P = INK.jujube, S = INK.steel, J = INK.skin, Z = INK.houzhao, M = INK.ranwei, KO = INK.goguryeo, X = INK.yuwen;
const fur = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 물건

const leaf = (p, x, y, s = 1, tone = 1.3) => p.paint(curve([[x, y - 3 * s], [x - 2.2 * s, y + 0.4 * s], [x, y + 3.4 * s], [x + 2.2 * s, y + 0.4 * s]]), Y, { tone });
// 나뭇가지처럼 뻗은 금줄에 금잎이 달린 관
const crownTree = (p, x, y, s, { miss = false } = {}) => {
  const a = at(x, y, s); p.paint(limb(...a(-6, 0), 1.2 * s, ...a(6, 0), 1.2 * s), G, { tone: 1 }).paint(limb(...a(0, 0), 0.8 * s, ...a(0, -14), 0.6 * s), G, { tone: 0.8 });
  for (const [d, h, u, v] of [[-1, -3, 7, -9], [1, -3, 7, -9], [-1, -7, 5, -15], [1, -7, 5, -15]]) p.paint(limb(...a(0, h), 0.6 * s, ...a(d * u, v), 0.5 * s), G, { tone: 0.8 });
  for (const [i, [u, v]] of [[-7, -7], [7, -7], [-5, -13], [5, -13], [0, -15], [-3.6, -5], [3.6, -5]].entries()) if (!(miss && i === 1)) leaf(p, ...a(u, v + 2), 0.8 * s);
};
const glow = (p, x, y, r) => { for (const [k, t] of [[1, -1.6], [0.78, -1], [0.55, -0.3]]) p.paint(ellipse(x, y, r * k, r * 0.38 * k), INK.bamboo, { tone: t, edge: false, contrast: 0.4 }); };
const drift = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.6, 10, 4) - 0.5) * 1.6 });
const clouds = (p, list) => { for (const [x, y, w] of list) p.paint(ellipse(x, y, w, w * 0.32), W, { tone: 0.8, edge: false }); };
const horse = (p, x, y, s, coat = INK.horse, more = {}) => standing(p, x, y, s, coat, { mane: B, ...more });
const red = (p, x, y, s, more = {}) => horse(p, x, y, s, P, { mane: E, ...more });
const sack = (p, x, y, s, ink = D, fill = null) => { const a = at(x, y, s); p.paint(curve([a(-5, 0), a(-5.4, -6), a(-3, -9), a(3, -9), a(5.4, -6), a(5, 0)]), ink, { tone: 0.5, detail: (u, v) => (mod(u / s + v / s, 4) === 0 ? -0.8 : 0.2) }).paint(ellipse(...a(0, -9), 3.8 * s, 1.4 * s), fill ?? ink, { tone: fill ? 1 : 0.1 }); };
const cartAt = (p, x, y, s) => {
  const a = at(x, y, s); p.paint(flat(x - 14 * s, y - 8 * s, 28 * s, 3 * s), L, { tone: 0.6 }).paint(limb(...a(13, -6), 0.9 * s, ...a(26, -4), 0.8 * s), L, { tone: 0.8 });
  p.paint(ellipse(...a(-2, -3), 6.4 * s, 6.4 * s), L, { tone: 0.2 }).paint(ellipse(...a(-2, -3), 4.6 * s, 4.6 * s), D, { tone: -0.6 }); for (const k of [0, 1, 2]) { const r = k * 1.05; p.paint(limb(...a(-2 - Math.cos(r) * 5.6, -3 - Math.sin(r) * 5.6), 0.6 * s, ...a(-2 + Math.cos(r) * 5.6, -3 + Math.sin(r) * 5.6), 0.6 * s), L, { tone: 0.7 }); }
};
const chainOf = (p, x1, y1, x2, y2, n, dip = 5) => { for (let i = 0; i <= n; i += 1) { const t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * dip; p.paint(ellipse(x, y, i % 2 ? 0.8 : 1.7, i % 2 ? 1.5 : 1.1), S, { tone: i % 2 ? 0.4 : 1.2 }); } };
const radish = (p, x, y, s) => { const a = at(x, y, s); for (const d of [-2, 0, 2]) p.paint(limb(...a(0, -3), 0.6 * s, ...a(d, -8), 0.9 * s), V, { tone: 0.8 }); p.paint(ellipse(...a(0, -2), 2 * s, 2.4 * s), W, { tone: 0.8 }); };
const jade = (p, x, y, s) => { const a = at(x, y, s); p.paint(flat(x - 4 * s, y - 5 * s, 8 * s, 5 * s), V, { tone: 1.2 }).paint(ellipse(...a(0, -6.6), 2.6 * s, 2 * s), V, { tone: 1.5 }).paint(limb(...a(4, -2), 0.6 * s, ...a(9, 3), 0.6 * s), R, { tone: 1 }); };

// ---- 사람

// 모용각. 흰 털을 댄 검은 모자 옆으로 금잎 하나가 보인다. young이면 수염이 없다
const ke = (p, x, y, s, { young = false, bare = false, grey = false, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  person(p, x, y, s, O, { hat: HR, skin: F, robe: true, tone: 0.6, ...more });
  if (!young && !more.back) chinBeard(p, x, a(0, 0)[1], s, grey ? I : HR, 0.7);
  if (bare) { p.paint(ellipse(...a(0, -26.4), 1.8 * s, 1.6 * s), HR, { tone: 0.6 }); return; }
  p.paint(curve([a(-4.4, -23.4), a(-3.8, -27), a(0, -28.8), a(3.8, -27), a(4.4, -23.4)]), B, { tone: 1 }).paint(limb(...a(-4.4, -23.4), 1.1 * s, ...a(4.4, -23.4), 1.1 * s), W, { tone: 0.8, detail: fur });
  if (!more.back) leaf(p, ...a(-4.8, -20.4), 0.62 * s);
};
const man = (p, x, y, s, ink, { cap = B, trim = H, beard = HR, long = 0.8, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); person(p, x, y, s, ink, { hat: HR, skin: T, robe: true, tone: 0.4, ...more }); if (beard && !more.back) chinBeard(p, x, a(0, 0)[1], s, beard, long);
  if (cap) p.paint(curve([a(-4.2, -23.4), a(-3.6, -27), a(0, -28.4), a(3.6, -27), a(4.2, -23.4)]), cap, { tone: 0.8 }); if (cap && trim) p.paint(limb(...a(-4.2, -23.4), 1 * s, ...a(4.2, -23.4), 1 * s), trim, { tone: 0.8, detail: fur });
};
// 검은 비단 관을 쓴 벼슬아치
const clerk = (p, x, y, s, ink = N, { beard = HR, ...more } = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, ink, { hat: HR, skin: F, robe: true, tone: 0.4, ...more }); if (beard && !more.back) chinBeard(p, x, a(0, 0)[1], s, beard, 1.1); p.paint(curve([a(-3.8, -23.4), a(-4, -28), a(0, -29), a(4, -28), a(3.8, -23.4)]), B, { tone: 1.1 }); };
// 금잎 관을 쓴 임금
const king = (p, x, y, s, ink = P, { beard = HR, ...more } = {}) => { man(p, x, y, s, ink, { cap: null, beard, long: 1.2, skin: F, ...more }); if (more.back) return; crownTree(p, x, y + sat(more, s) - 23.6 * s, 0.52 * s); };
const chui = (p, x, y, s, more = {}) => man(p, x, y, s, A, { cap: S, trim: H, beard: null, skin: F, ...more });
const woman = (p, x, y, s, ink, { hair = HR, ...more } = {}) => { gown(p, x, y, s, ink, hair, { skin: F, ...more }); const a = at(x, y, s); p.paint(ellipse(...a(0, -26), 2.2 * s, 2 * s), hair, { tone: 0.6 }); };
const doc = (p, x, y, s, more = {}) => { woman(p, x, y, s, V, { skin: T, ...more }); const a = at(x, y, s); p.paint(limb(...a(-4, -23.6), 1 * s, ...a(4, -23.6), 1 * s), D, { tone: 0.8 }); };
const soldier = (p, x, y, s, ink = Z, more = {}) => { person(p, x, y, s, ink, { hat: S, skin: T, ...more }); };
const hay = (p, top, ink = Y) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone: 0.3, detail: (x, y) => (mod(x * 1.1 + Math.floor(y * 0.2) * 3, 4) === 0 ? -1.2 : (cloud(x, y * 1.4, 8, 3) - 0.5)) });
const stalks = (p, list, h = 14) => { for (const [x, y] of list) { p.paint(limb(x, y, 0.5, x + 1, y - h, 0.5), V, { tone: 0.8 }).paint(curve([[x + 1, y - h], [x + 4, y - h - 2], [x + 6, y - h + 2], [x + 5, y - h + 6], [x + 3, y - h + 2]]), Y, { tone: 1 }); } };

export const MURONGKE = {
  // 잎 하나가 빠진 금관과 아이의 손에 놓인 잎
  mkGoldLeaf() {
    const p = trellis({ felt: K, floor: L }); carpet(p, 68, 34, N); p.paint(flat(34, 72, 28, 5), L, { tone: 0.7 }); crownTree(p, 48, 72, 1.5, { miss: true });
    woman(p, 74, 92, 1.08, K, { reach: [-8, -9] }); ke(p, 24, 92, 0.8, { young: true, bare: true, look: 0.8, right: [7, -9] }); p.paint(ellipse(33, 84, 3, 1.4), F, { tone: 1 }); leaf(p, 33, 80.6, 1.1);
    return p;
  },
  // 문지방에 그은 키의 금
  mkFifteen() {
    const p = room(48, 40, { ink: P, floor: L }); p.paint(flat(14, 30, 5, 62), L, { tone: 0.9 }).paint(flat(38, 30, 5, 62), L, { tone: 0.6 }).paint(flat(19, 34, 19, 58), A, { tone: 1.2 }); for (const y of [78, 72, 65, 57]) p.paint(limb(37, y, 0.7, 43, y, 0.7), W, { tone: 1 });
    ke(p, 30, 93, 1.16, { young: true, bare: true, look: 0.8 }); king(p, 72, 92, 1.06, P, { look: -0.8, left: [-8, -13] });
    return p;
  },
  // 문 앞에서 등을 돌린 붉은 말
  mkRedHorse() {
    const p = gloom(); wall(p, 34, 32, INK.adobe, { towers: [8, 88] }); p.paint(flat(36, 44, 24, 24), B, { tone: 0.4 }).paint(limb(36, 44, 1.2, 60, 44, 1.2), L, { tone: 1 }); for (const x of [14, 26, 70, 82]) flagAt(p, x, 14, 20, O, B, 0.7);
    earth(p, 66, D, -0.2); red(p, 48, 88, 1.3, { saddle: O }); king(p, 82, 93, 1, P, { look: -0.8, left: [-7, -14] }); ke(p, 16, 93, 0.96, { young: true, look: 0.8, right: [8, -10] });
    return p;
  },
  // 바위에 앉아 일어나지 않는 장수
  mkSeated() {
    const p = gloom(); ridge(p, INK.far, 46, 18, 5, 0); drift(p, 54); mound(p, 50, 88, 13, 9, K); soldier(p, 50, 80, 1.2, N, { sit: true, hat: S, pose: 'fold', skin: J }); chinBeard(p, 50, 80 + 7.6, 1.2, HR, 1.6);
    for (const [x, y] of [[14, 84], [82, 84], [92, 90]]) soldier(p, x, y, 0.86, O, { look: x < 50 ? 0.8 : -0.8 }); lances(p, [9, 78, 88], 84, 30); ke(p, 26, 94, 1, { young: true, look: 0.8, right: [8, -10] }); p.paint(ellipse(36, 84, 4.6, 2), L, { tone: 0.8 }); flakes(p, 20, 4);
    return p;
  },
  // 백 걸음 밖에 세운 칼의 고리
  mkMadUncle() {
    const p = day(1.3); clouds(p, [[24, 28, 12], [74, 32, 14]]); ridge(p, INK.far, 48, 10, 6, 0.4); field(p, 54, INK.bamboo, 0.3);
    for (const [x, s] of [[70, 0.5], [82, 0.55], [92, 0.5]]) { horse(p, x, 66, s, INK.ginger); soldier(p, x, 62, s, X, { hat: HR }); }
    p.paint(limb(52, 74, 0.9, 52, 58, 0.9), S, { tone: 1.2 }).paint(ellipse(52, 56, 2.2, 2.2), G, { tone: 1.3 }).paint(ellipse(52, 56, 1, 1), B, { tone: 0.2 }); arrowAt(p, 34, 62, 50, 56, 0.9);
    man(p, 22, 92, 1.16, L, { beard: I, long: 1.6, cap: null, look: 0.8, right: [10, -17] }); bowAt(p, 34, 74, 1.2);
    return p;
  },
  // 관을 실은 수레와 뒤따르는 수레의 할머니
  mkCartMother() {
    const p = gloom(); ridge(p, INK.far, 50, 13, 3, -0.2); drift(p, 54); cartAt(p, 74, 68, 0.9); p.paint(shape([[62, 58], [86, 56], [88, 61], [63, 63]], { round: 0.05 }), L, { tone: 0.3 }).paint(limb(70, 57, 0.8, 71, 63, 0.8), W, { tone: 1 }).paint(limb(79, 56, 0.8, 80, 62, 0.8), W, { tone: 1 });
    cartAt(p, 42, 90, 1.3); woman(p, 42, 82, 1, W, { hair: E, reach: [7, -10] }); p.paint(limb(36, 91, 2, 43, 80, 1.6), O, { tone: 1 }); ke(p, 16, 93, 1.02, { young: true, look: 0.8, right: [8, -7] }); crowd(p, [80, 90], 90, 0.7, { skin: F }); flakes(p, 22, 9);
    return p;
  },
  // 마당 한 바퀴를 도는 발자국
  mkRideAgain() {
    const p = day(1.1); house(p, 20, 60, 1.1, 0.1); house(p, 76, 58, 0.9, 0); earth(p, 58, D, 0.3);
    for (let i = 0; i < 18; i += 1) { const a = i * 0.349; p.paint(ellipse(48 + Math.cos(a) * 34, 78 + Math.sin(a) * 12, 1.6, 0.9), D, { tone: -1.2, edge: false }); }
    red(p, 58, 84, 1, { mane: B, saddle: L }); man(p, 40, 88, 1.08, L, { cap: null, beard: I, long: 1.6, right: [9, -11], look: 0.8 }); ke(p, 84, 94, 0.98, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 강 건너의 흰 토끼와 붉은 옷의 노인
  mkWhiteHare() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 40); ridge(p, INK.far, 48, 12, 5, 0.3); field(p, 52, INK.bamboo, 0.2); waves(p, INK.sea, 62, 0.3); earth(p, 74, INK.grass, -0.2);
    horse(p, 74, 60, 0.6, W); man(p, 62, 62, 0.74, R, { cap: null, beard: E, long: 2.4, pose: 'raise' });
    p.paint(ellipse(22, 58, 4, 2.6), W, { tone: 1 }).paint(ellipse(26, 55.6, 2, 1.8), W, { tone: 1.2 }).paint(limb(26, 54, 0.8, 24.6, 49.6, 0.8), W, { tone: 1.2 }).paint(limb(27, 54, 0.8, 27.4, 49.4, 0.8), W, { tone: 1 });
    horse(p, 26, 91, 1.05, INK.horse, { saddle: O }); king(p, 54, 93, 1.04, P, { left: [-7, -12], look: -0.8 }); ke(p, 82, 93, 0.96, { look: -0.8 });
    return p;
  },
  // 도끼로 산길을 넓히는 사람들
  mkAxeRoad() {
    const p = day(1); p.paint(curve([[0, 20], [22, 30], [34, 52], [38, 96], [0, 96]]), INK.rock, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 3 }).paint(curve([[96, 24], [76, 36], [64, 54], [60, 96], [96, 96]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y, 6, 7) - 0.5) * 3 });
    p.paint(shape([[40, 48], [58, 48], [68, 98], [26, 98]], { round: 0 }), D, { tone: 0.8, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 1.6 }); for (const [x, y, s] of [[49, 60, 0.4], [47, 68, 0.5]]) horse(p, x, y, s, INK.horse, { saddle: O });
    man(p, 18, 90, 1.04, L, { robe: false, legs: K, cap: null, look: 0.8, right: [8, -20] }); p.paint(limb(24, 78, 0.9, 32, 62, 0.9), L, { tone: 1 }).paint(shape([[29, 60], [38, 62], [36, 68], [30, 66]], { round: 0.1 }), S, { tone: 1.2 });
    chui(p, 78, 93, 1.02, { look: -0.8, left: [-7, -14] }); ke(p, 56, 94, 1, { look: 0.8, back: false }); for (const [x, y] of [[36, 92], [40, 86], [30, 95]]) mound(p, x, y, 3, 2, K);
    return p;
  },
  // 이름을 적은 긴 두루마리와 앉은 포로들
  mkThousand() {
    const p = dusk(); wall(p, 38, 24, INK.adobe, { towers: [10, 50, 90] }); earth(p, 60, D, -0.1); for (const y of [66, 72, 78]) for (let x = 40 + (y % 4) * 2; x < 94; x += 10) { p.paint(ellipse(x, y + 2, 3.4, 3), Z, { tone: 0.2 }).paint(ellipse(x, y - 2, 2.1, 2.3), T, { tone: 0.6 }).paint(ellipse(x, y - 3.4, 2.2, 1.6), HR, { tone: 0.5 }); }
    ke(p, 20, 90, 1.08, { look: 0.8, right: [8, -10], left: [-2, -8] }); p.paint(curve([[26, 74], [36, 74], [37, 88], [44, 92], [70, 92], [70, 96], [40, 96], [28, 90]]), C, { tone: 0.8, detail: (x, y) => (mod(y, 3) === 0 && mod(x, 5) > 0 ? -1.4 : 0.2) }); chui(p, 84, 94, 1, { look: -0.8, pose: 'raise' });
    return p;
  },
  // 졸고 있는 소와 스쳐 가는 화살
  mkOldArcher() {
    const p = day(1.5); clouds(p, [[20, 28, 12], [66, 30, 15]]); ridge(p, INK.far, 50, 8, 7, 0.6); field(p, 54, INK.grass, 0.2); ox(p, 70, 72, 1.1, INK.ginger, { tone: 0.4 }); arrowAt(p, 58, 54, 78, 52, 0.9); for (const [x, y] of [[80, 50], [84, 53], [82, 47]]) p.dot(INK.ginger, 3, x, y, 1, 1);
    man(p, 24, 92, 1.12, D, { cap: null, beard: E, long: 2.2, look: 0.8, right: [10, -17] }); bowAt(p, 36, 74, 1.2); ke(p, 54, 94, 0.96, { look: 0.8 }); doc(p, 86, 93, 0.96, { look: -0.6, reach: [-5, -12] });
    return p;
  },
  // 쇠사슬에 묶인 채 서 있는 말들과 떨어진 붉은 고삐
  mkRedDragon() {
    const p = dusk(); sun(p, 76, 42, 6); ridge(p, INK.far, 54, 7, 4, 0); field(p, 54, INK.bamboo, -0.2); for (const [x, i] of [[14, 0], [36, 1], [58, 2], [80, 3]]) horse(p, x, 72 + (i % 2), 0.78, [INK.horse, B, INK.ginger, W][i], { saddle: O }); chainOf(p, 18, 64, 88, 64, 26, 3);
    for (let i = 0; i < 24; i += 1) { const a = i * 0.29; p.paint(ellipse(68 + Math.cos(a) * (9 - i * 0.12), 89 + Math.sin(a) * (3.6 - i * 0.05), 1.1, 0.9), R, { tone: 1 }); } p.paint(limb(76, 90, 0.9, 82, 95, 0.9), R, { tone: 0.8 }).paint(limb(80, 92, 1, 94, 84, 1), L, { tone: 0.9 }).paint(shape([[93, 80], [98, 80], [95, 88]], { round: 0 }), S, { tone: 1.2 });
    ke(p, 26, 93, 1.08, { look: 0.8, left: [-1, -8], right: [1, -8] }); doc(p, 46, 93, 0.96, { reach: [-5, -9] });
    return p;
  },
  // 풀이 마른 산에 내리는 첫눈
  mkDryGrass() {
    const p = gloom(); ridge(p, INK.rock, 52, 26, 3, 0.2); earth(p, 58, D, -0.5); for (const [x, y, s] of [[14, 62, 0.7], [30, 58, 0.5], [66, 58, 0.5], [84, 64, 0.8]]) bareTree(p, x, y, s, L); slab(p, 40, 66, 16, 12); p.paint(flat(38, 82, 20, 4), L, { tone: 0.7 }); bowl(p, 44, 81, 0.8, G); bowl(p, 52, 81, 0.8, G);
    king(p, 74, 93, 1.04, B, { look: -0.8, left: [-1, -9], right: [1, -9] }); ke(p, 20, 93, 1.02, { look: 0.8, pose: 'fold' }); flakes(p, 34, 5);
    return p;
  },
  // 베어 낸 조밭에 남은 두 고랑
  mkMilletField() {
    const p = day(1.4); ridge(p, INK.far, 46, 8, 5, 0.5); wall(p, 38, 14, INK.adobe, { towers: [22, 50, 78], tone: -0.2 }); earth(p, 52, D, 0.2); for (let i = 0; i < 40; i += 1) p.paint(limb((i * 23) % 96, 60 + (i * 13) % 34, 0.6, (i * 23) % 96, 57 + (i * 13) % 34, 0.5), Y, { tone: 0.2 });
    for (const y of [68, 76]) stalks(p, Array.from({ length: 11 }, (_, i) => [44 + i * 5, y])); ox(p, 14, 70, 0.8, L, {}); sack(p, 26, 72, 1, D, Y); man(p, 80, 94, 1, D, { cap: null, robe: false, legs: L, beard: I, pose: 'hip', look: -0.8 }); ke(p, 32, 94, 1.06, { look: 0.8, right: [8, -11] }); basket(p, 60, 93, 0.8);
    return p;
  },
  // 세 장의 종이에 적힌 세 이름
  mkThreeNames() {
    const p = trellis({ night: true, felt: O, floor: L }); carpet(p, 68, 34, N); lantern(p, 48, 46, 1); glow(p, 48, 82, 28); desk(p, 48, 80, 15); for (const [x, t] of [[36, -0.4], [48, 0.2], [60, 1]]) { p.paint(flat(x - 4.6, 70, 9.2, 10), C, { tone: t }); for (const [u, v, w] of [[-2, 73, 4], [-1, 75.4, 3], [-2, 77.6, 4]]) p.paint(limb(x + u, v, 0.6, x + u + w, v, 0.6), t < 1 ? I : B, { tone: 0.2 }); }
    p.paint(limb(32, 78, 0.7, 41, 72, 0.7), R, { tone: 1 }).paint(limb(44, 78, 0.7, 53, 72, 0.7), R, { tone: 1 }); chui(p, 82, 92, 1.06, { cap: null, look: -0.8, left: [-9, -11] }); ke(p, 16, 92, 1.06, { bare: true, look: 0.8, pose: 'fold' });
    return p;
  },
  // 아무도 막지 않는 강가의 빈 배들
  mkBoatsFirst() {
    const p = gloom(); ridge(p, INK.far, 44, 7, 6, 0); drift(p, 44); waves(p, INK.sea, 50, 0.2); for (const [x, y] of [[20, 56], [40, 54], [74, 56]]) p.paint(ellipse(x, y, 5, 1), W, { tone: 0.8, edge: false }); drift(p, 74); for (const [x, y, s] of [[70, 68, 0.6], [90, 66, 0.5]]) boat(p, x, y, s, { sail: null });
    for (const x of [50, 56, 61]) p.paint(ellipse(x, 48, 1.6, 0.9), W, { tone: 1.2 }).paint(limb(x + 1, 47.6, 0.4, x + 2.4, 46.4, 0.4), W, { tone: 1.2 });
    man(p, 50, 92, 1, K, { look: 0.8, right: [7, -16] }); ke(p, 26, 93, 1.1, { look: 0.8 }); clerk(p, 80, 94, 0.94, O, { beard: I, look: -0.8 });
    return p;
  },
  // 성 밖에 일군 무밭과 긴 울타리
  mkSlowWar() {
    const p = day(1.5); clouds(p, [[22, 26, 13]]); wall(p, 34, 18, INK.stone, { towers: [16, 48, 80] }); for (let x = 1; x < 96; x += 4) p.paint(limb(x, 60, 1.2, x, 52, 1), L, { tone: x % 8 ? 0.4 : 0.8 }); earth(p, 60, L, 0.4);
    for (const y of [68, 76, 84, 92]) { p.paint(limb(0, y + 1, 1, 96, y + 1, 1), L, { tone: -0.8, edge: false }); for (let x = 5 + (y % 3) * 2; x < 96; x += 9) radish(p, x, y, 0.8); }
    man(p, 74, 93, 1.08, V, { cap: S, look: -0.8, left: [-8, -14], beard: null }); radish(p, 64, 80, 1.5); ke(p, 32, 93, 1.08, { look: 0.8, right: [6, -11] });
    return p;
  },
  // 펼쳐진 책과 마른 쑥잎
  mkLateDoctor() {
    const p = room(30, 44, { ink: L, floor: L }); desk(p, 34, 82, 20); p.paint(shape([[20, 74], [33, 72], [33, 80], [20, 81]], { round: 0.05 }), C, { tone: 0.9 }).paint(shape([[34, 72], [48, 74], [48, 81], [34, 80]], { round: 0.05 }), C, { tone: 0.6 }); for (const y of [76, 78]) p.paint(limb(22, y, 0.4, 31, y - 0.6, 0.4), I).paint(limb(37, y - 0.8, 0.4, 46, y, 0.4), I);
    p.paint(curve([[33, 70], [30, 74], [34, 80], [37, 74]]), V, { tone: 0.9 }).paint(limb(34, 70, 0.4, 34, 82, 0.4), V, { tone: 0.2 }); p.paint(flat(26, 60, 14, 3), K, { tone: 0.6 }); ke(p, 60, 93, 1.08, { look: -0.8, left: [-8, -11] }); doc(p, 84, 93, 1, { reach: [-3, -8] }); basket(p, 72, 95, 0.7);
    return p;
  },
  // 구리로 뜬 말과 살아 있는 늙은 말
  mkBronzeHorse() {
    const p = day(1.3); clouds(p, [[70, 28, 14]]); wall(p, 40, 24, INK.stone, { towers: [10, 86] }); earth(p, 62, D, 0.3); p.paint(flat(48, 66, 40, 7), K, { tone: 0.8 }).paint(flat(52, 68.4, 30, 2.6), G, { tone: 0.6 }); standing(p, 68, 65, 1.15, G, { mane: G, tone: 0.9 });
    red(p, 28, 88, 1.1); ke(p, 52, 94, 1.02, { look: -0.8, left: [-8, -14] }); man(p, 86, 94, 0.98, L, { cap: null, robe: false, legs: K, look: -0.8, right: [5, -9] }); p.paint(limb(90, 90, 0.9, 92, 78, 0.9), L).paint(flat(88.6, 75, 7, 4), I, { tone: 0.8 });
    return p;
  },
  // 누운 형의 이불을 끌어 올리는 아우
  mkRegent() {
    const p = palace({ screen: true, rug: true }); bed(p, 38, 80, 52, B); sleeper(p, 21, 74, 7, { skin: F, hat: HR, beard: HR }); p.paint(curve([[27, 80], [30, 72], [44, 69], [62, 73], [66, 84], [28, 85]]), O, { tone: 0.6, detail: (x, y) => (mod(x + y, 9) === 0 ? -0.8 : 0.1) });
    ke(p, 70, 93, 1.12, { look: -0.8, left: [-11, -12] }); lantern(p, 88, 60, 1); person(p, 88, 93, 0.72, R, { hat: HR, skin: F, robe: true, look: -0.8 });
    return p;
  },
  // 겁에 질린 거리를 한 사람만 데리고 걷는 재상
  mkOneAttendant() {
    const p = gloom(); for (const [x, y, s] of [[14, 60, 0.9], [84, 60, 0.9], [34, 54, 0.6], [66, 54, 0.6]]) house(p, x, y, s, -0.1); p.paint(flat(0, 58, SIZE, 38), D, { tone: -0.4 }).paint(shape([[40, 54], [56, 54], [80, 98], [16, 98]], { round: 0 }), K, { tone: 0.6, detail: (x, y) => (mod(y, 6) === 0 || mod(x + (mod(y, 12) < 6 ? 0 : 5), 10) === 0 ? -0.8 : 0.1) });
    crowd(p, [6, 16, 82, 92], 82, 0.66, { skin: F, pose: 'fold' }); ke(p, 48, 90, 1.24, { left: [-4, -9], right: [4, -9] }); man(p, 68, 80, 0.82, D, { cap: null, beard: null, look: -0.6 }); clerk(p, 20, 95, 0.9, N, { look: 0.8, right: [6, -13] });
    return p;
  },
  // 창고 옆 방으로 옮겨진 벼슬아치와 자루 셋
  mkMoveOffice() {
    const p = room(20, 40, { ink: L, floor: D }); p.paint(flat(58, 32, 32, 30), L, { tone: 0.2 }).paint(flat(61, 36, 26, 26), B, { tone: 0.5 }); for (const [x, y] of [[66, 62], [76, 62], [84, 62], [71, 54], [80, 54]]) sack(p, x, y, 1, D, Y);
    desk(p, 32, 84, 13); scrollText(p, 24, 75, 13, 8, 4); clerk(p, 14, 90, 1.08, N, { look: 0.8, right: [7, -12] }); for (const x of [54, 65, 76]) { sack(p, x, 93, 1.3, C, Y); p.paint(flat(x - 2.4, 85, 4.8, 4.6), R, { tone: 0.8 }); } clerk(p, 90, 93, 0.98, O, { beard: I, look: -0.8, pose: 'fold' });
    return p;
  },
  // 꼿꼿이 앉은 포로와 마주 앉은 재상
  mkStillFace() {
    const p = trellis({ felt: N, floor: L }); carpet(p, 68, 36, O); helmet(p, 48, 90, 1.1); soldier(p, 24, 86, 1.12, INK.beifu, { sit: true, hat: HR, skin: F, look: 0.8, left: [-1, -9], right: [1, -9] }); p.paint(limb(19, 80, 0.9, 29, 80, 0.9), D, { tone: 1 }); ke(p, 72, 86, 1.12, { sit: true, look: -0.8 }); chui(p, 90, 92, 0.92, { look: -0.8, pose: 'fold' });
    p.paint(flat(44, 78, 9, 4), C, { tone: 0.8 }).paint(limb(46, 80, 0.5, 51, 80, 0.5), B);
    return p;
  },
  // 어린 황제가 두 손으로 든 무거운 도장
  mkReturnSeal() {
    const p = palace({ screen: true, rug: true }); throne(p, 48, 70, 1.1); person(p, 48, 82, 0.92, R, { hat: HR, skin: F, robe: true, left: [-3, -10], right: [3, -10] }); crownTree(p, 48, 61, 0.45); jade(p, 48, 77, 1.1);
    ke(p, 22, 93, 1.1, { grey: true, bare: true, look: 0.8, left: [-1, -9], right: [2, -9] }); clerk(p, 78, 93, 1.04, O, { beard: E, look: -0.8, pose: 'fold' });
    return p;
  },
  // 아우의 손으로 건너간 금잎
  mkLastAsk() {
    const p = trellis({ night: true, felt: K, floor: L }); lantern(p, 74, 44, 1.1); glow(p, 50, 82, 30); bed(p, 34, 82, 48, O); ke(p, 32, 74, 1.06, { sit: true, grey: true, bare: true, look: 0.8, right: [9, -11], skin: F }); p.paint(curve([[14, 82], [22, 75], [44, 75], [58, 80], [58, 86], [14, 86]]), C, { tone: 0.6 });
    chui(p, 72, 93, 1.1, { cap: null, look: -0.8, left: [-10, -15] }); leaf(p, 54, 71, 1.5, 1.6); p.paint(ellipse(54, 76, 3.4, 1.4), F, { tone: 1 }); p.paint(ellipse(16, 90, 4.6, 2.4), B, { tone: 0.8 }).paint(limb(12, 91.6, 1.2, 20, 91.6, 1.2), W, { tone: 0.8 });
    return p;
  },
  // 조용해진 거리에서 제사를 올리는 적국의 재상
  mkOldLove() {
    const p = dusk(); for (const [x, y, s] of [[14, 60, 0.8], [82, 60, 0.8]]) house(p, x, y, s, -0.2); earth(p, 60, K, 0); slab(p, 40, 68, 16, 18); p.paint(flat(34, 82, 28, 5), L, { tone: 0.7 }); for (const x of [40, 48, 56]) bowl(p, x, 81, 1, G); for (const x of [30, 66]) { p.paint(limb(x, 86, 1, x, 74, 1), G, { tone: 0.8 }); flame(p, x, 73, 0.34); }
    clerk(p, 74, 93, 1.1, INK.duankan, { look: -0.8, left: [-1, -10], right: [1, -10] }); clerk(p, 20, 93, 1, D, { beard: null, look: 0.8, left: [-1, -8], right: [1, -8] }); crowd(p, [6, 92], 78, 0.62, { skin: F });
    return p;
  },
  // 진열장 속의 금나무와 발을 구르는 아이
  mkTwoLeaves() {
    const p = room(-20, 40, { ink: N, floor: K, window: false }); p.paint(flat(24, 26, 48, 50), INK.sea, { tone: -0.6 }).paint(flat(27, 29, 42, 44), N, { tone: 0.6 }); glow(p, 48, 70, 20); p.paint(flat(38, 68, 20, 5), C, { tone: 0.6 }); crownTree(p, 48, 67, 1.9); p.paint(flat(22, 76, 52, 6), L, { tone: 0.5 });
    person(p, 32, 94, 0.72, A, { hat: HR, skin: J, pose: 'raise', back: true }); person(p, 68, 95, 1, R, { hat: HR, skin: J, back: true });
    return p;
  },
};
