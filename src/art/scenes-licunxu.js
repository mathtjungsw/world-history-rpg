import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, waves } from './scene-parts.js';
import { hall } from './scenes-goryeo.js';
import { altar, at, chinBeard, commoner, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { bed, crowd, door, helmet, lord, plateOf, tang } from './scenes-guoziyi.js';
import { field, sun, woods } from './scenes-hellas.js';
import { arrowAt, bowAt, day, house, lances, yurt } from './scenes-huoqubing.js';
import { basket, flagAt, scrollText } from './scenes-nurhaci.js';
import { jar, junk, lattice, pot } from './scenes-qijiguang.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { dust, goblet, smoke, tears } from './scenes-timur.js';
import { armorStand, bench, bowl, desk, lantern, moon, slab, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';

// 이존욱 편의 배경. 삼수강의 술자리, 베에 쓴 승전보, 나귀에 태운 짚 인형, 돈 창고의 술상, 네모반듯한 짚, 뺨을 때린 배우, 화장 그릇을 내놓은 황후, 악기를 태운 처마는 『구오대사』와 『신오대사』, 『자치통감』에 나온다.
// 얼굴과 옷, 방의 꾸밈은 게임용 각색이다. 사람이 죽은 자리는 남은 물건으로만 그린다.

const M = INK.hedong, Q = INK.houliang, X = INK.dayan, Z = INK.khitan, T = INK.tan, F = INK.pale, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, H = INK.hide, S = INK.steel, J = INK.jujube, P = INK.sui, TC = INK.terracotta;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);

// ---- 사람

// 이존욱. child 상투 튼 아이, 갑옷(plate)이면 흰 깃을 세운 검은 투구, robe는 옷 빛깔, bare는 투구를 벗은 모습
const xu = (p, x, y, s, { child = false, plate = false, bare = !plate, ink = plate ? B : M, crown = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (plate) p.paint(curve([a(-3.6, -16.6), a(-6.4, -11), a(-7, -3), a(7, -3), a(6.4, -11), a(3.6, -16.6)]), M, { tone: -0.2 });
  person(p, x, y, s, ink, { hat: INK.hair, skin: T, robe: !plate, legs: L, boots: B, tone: 0.5, ...more, wear: () => { if (more.back) return; if (plate) plateOf(p, x, yy, s, I, G); else p.paint(curve([a(-3, -17), a(0, -15.2), a(3, -17), a(2.4, -15), a(0, -13.6), a(-2.4, -15)]), C, { tone: 0.7 }); p.paint(limb(...a(2.6, -16.4), 0.8 * s, ...a(-3, -9), 0.8 * s), R, { tone: 0.9 }); } });
  if (!child && !more.back) chinBeard(p, x, yy, s, INK.hair, 0.6);
  if (bare) { p.paint(ellipse(...a(0, -26.8), 1.8 * s, 1.6 * s), INK.hair, { tone: 0.7 }).paint(limb(...a(-1.6, -25.6), 0.5 * s, ...a(1.6, -25.6), 0.5 * s), child ? R : G, { tone: 1.1 }); if (crown) p.paint(curve([a(-3.4, -24), a(-2.6, -28.4), a(0, -30), a(2.6, -28.4), a(3.4, -24)]), G, { tone: 1.1 }).paint(ellipse(...a(0, -27), 0.9 * s, 1.1 * s), R, { tone: 1.3 }); return; }
  p.paint(curve([a(0.6, -27), a(2.6, -33), a(6, -35.4), a(5, -31), a(2, -26.4)]), W, { tone: 1.1 });
  p.paint(curve([a(-4.2, -21.4), a(-4, -25.6), a(0, -28.6), a(4, -25.6), a(4.2, -21.4), a(0, -23)]), B, { tone: 1.2 }).paint(limb(...a(-4, -22.4), 0.5 * s, ...a(4, -22.4), 0.5 * s), G, { tone: 1.2 }).paint(ellipse(...a(0, -25.4), 0.9 * s, 1 * s), G, { tone: 1.3 });
};
// 박판 치는 아록. 붉은 머리끈과 흙빛 옷
const clappers = (p, x, y, s) => { for (let k = 0; k < 4; k += 1) p.paint(shape([[x + (k - 2) * 1.5 * s, y - 6 * s], [x + (k - 1.1) * 1.5 * s, y - 6 * s], [x + (k - 1.4) * 1.1 * s, y], [x + (k - 2) * 1.1 * s, y]], { round: 0 }), k % 2 ? L : TC, { tone: 0.9 }); p.line(R, 1, x - 3 * s, y - 5 * s, x + 3 * s, y - 5 * s, 0.7); };
const ah = (p, x, y, s, more = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, TC, { hat: INK.hair, skin: F, robe: true, tone: 0.6, ...more }); p.paint(limb(...a(-3.7, -23.4), 0.7 * s, ...a(3.7, -23.4), 0.7 * s), R, { tone: 1 }).paint(ellipse(...a(1.4, -26.4), 1.5 * s, 1.4 * s), INK.hair, { tone: 0.8 }); if (!more.back && !more.free) clappers(p, ...a((more.look ?? 0.6) > 0 ? 6 : -6, -9), s * 0.62); };
// 진나라 군사와 장수
const jin = (p, x, y, s, more = {}) => tang(p, x, y, s, { ink: M, metal: I, plume: M, disc: G, ...more });
const zhou = (p, x, y, s, more = {}) => tang(p, x, y, s, { ink: D, metal: S, plume: W, disc: D, beard: E, arms: null, ...more });
const siyuan = (p, x, y, s, more = {}) => tang(p, x, y, s, { ink: H, metal: I, plume: C, disc: S, beard: INK.hair, arms: null, ...more });
const cunshen = (p, x, y, s, more = {}) => tang(p, x, y, s, { ink: V, metal: S, plume: V, disc: V, beard: I, arms: null, ...more });
const jianji = (p, x, y, s, more = {}) => tang(p, x, y, s, { ink: W, metal: E, plume: W, disc: W, beard: INK.hair, arms: null, ...more });
const keeper = (p, x, y, s, more = {}) => lord(p, x, y, s, J, { beard: null, ...more });
const guo = (p, x, y, s, more = {}) => lord(p, x, y, s, V, { long: 1.2, ...more });
const mother = (p, x, y, s, more = {}) => { const a = at(x, y, s); gown(p, x, y, s, P, I, more); p.paint(ellipse(...a(0, -26.6), 2.2 * s, 2 * s), I, { tone: 0.7 }).paint(limb(...a(-3.4, -27), 0.4 * s, ...a(3.4, -26), 0.4 * s), G, { tone: 1.3 }); };
const oneEye = (p, x, y, s, more = {}) => { const a = at(x, y + sat(more, s), s); lord(p, x, y, s, N, { beard: I, long: 1.6, hatless: true, skin: T, ...more }); p.paint(curve([a(-4.6, -16.8), a(0, -14.6), a(4.6, -16.8), a(5, -13), a(0, -11.4), a(-5, -13)]), H, { tone: 0.8, detail: (u, v) => (noise(Math.floor(u * 2), Math.floor(v * 2), 7) - 0.5) * 2 }); };
// 분을 바른 배우. 물들인 복두에 꽃을 꽂았다
const actor = (p, x, y, s, ink = R, more = {}) => { const a = at(x, y + sat(more, s), s); lord(p, x, y, s, ink, { cloth: ink, beard: null, ...more }); p.paint(ellipse(...a(3, -26), 1.5 * s, 1.5 * s), C, { tone: 1.2 }).paint(ellipse(...a(3, -26), 0.6 * s, 0.6 * s), Y, { tone: 1.2 }); if (!more.back) for (const d of [-1.8, 1.8]) p.paint(ellipse(...a(d + (more.look ?? 0) * 0.6, -19.4), 0.8 * s, 0.6 * s), R, { tone: 1.5 }); };
const lady = (p, x, y, s, ink, more = {}) => { const a = at(x, y, s); gown(p, x, y, s, ink, INK.hair, more); for (const d of [-1.4, 1.4]) p.paint(ellipse(...a(d, -26.8), 1.7 * s, 1.9 * s), INK.hair, { tone: 0.7 }); p.paint(limb(...a(-3.2, -26.4), 0.4 * s, ...a(3.2, -26.4), 0.4 * s), G, { tone: 1.3 }); };
const hansam = (p, x, y, s, more = {}) => { const a = at(x, y + sat(more, s), s); commoner(p, x, y, s, A, { skin: INK.umber, ...more }); p.paint(curve([a(-6.4, -22), a(0, -29), a(6.4, -22), a(0, -23.4)]), INK.bamboo, { tone: 1, detail: (u) => (Math.floor(u) % 3 === 0 ? -0.9 : 0.2) }); };
const bald = (p, x, y, s, more = {}) => { const a = at(x, y, s); person(p, x, y, s, L, { hat: T, skin: T, robe: true, tone: 0.6, ...more }); p.paint(limb(...a(-3.6, -16), 1 * s, ...a(3.4, -7), 1.2 * s), TC, { tone: 0.8 }); };

// ---- 물건과 자리

const palace = (gx = 48, gy = 30, back = N) => { const p = room(gx, gy, back, 60); for (const x of [7, 89]) p.paint(limb(x, 0, 3.4, x, 62, 3.4), R, { tone: 0.4 }).paint(flat(x - 5, 60, 10, 4), K, { tone: 0.4 }); return p; };
const curtain = (p, x, y, w, h, ink = R, tone = 0) => p.paint(shape([[x, y], [x + w, y], [x + w + 1, y + h], [x - 1, y + h]], { round: 0 }), ink, { tone: tone + 0.3, detail: (u) => Math.sin(u * 1.3) * 0.9 });
const lute = (p, x, y, s, side = 1, ink = TC) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; p.paint(curve([a(-5, 4), a(-5, -1), a(-1, -4), a(4, -4), a(5, 1), a(1, 5)]), ink, { tone: 0.9 }).paint(limb(...a(2, -2), 0.9 * s, ...a(12, -11), 0.8 * s), L, { tone: 0.8 }).paint(ellipse(...a(0, 0.6), 1.2 * s, 1.2 * s), B, { tone: 0.2 }); for (const d of [-0.5, 0.5]) p.line(C, 2, ...a(-2 + d, 3), ...a(11 + d, -10), 0.4); };
const drumAt = (p, x, y, s) => p.paint(ellipse(x, y, 7 * s, 5 * s), R, { tone: 0.5 }).paint(ellipse(x, y - 2.4 * s, 7 * s, 2.8 * s), C, { tone: 1 }).paint(ellipse(x, y - 2.4 * s, 2 * s, 0.9 * s), G, { tone: 1 });
const coinHeap = (p, x, y, w, h, seed = 1) => { p.paint(curve([[x - w, y], [x - w * 0.5, y - h * 0.8], [x, y - h], [x + w * 0.6, y - h * 0.7], [x + w, y]]), G, { tone: 0.2 }); for (let i = 0; i < w * 2.4; i += 1) { const u = (noise(i, seed, 2) - 0.5) * 2, v = noise(i, seed, 9) * (1 - Math.abs(u)); p.paint(ellipse(x + u * w * 0.94, y - 1 - v * h * 0.9, 1.7, 1.1), G, { tone: 0.9 + noise(i, 4, seed) * 0.8 }); } };
const reeds = (p, x, y, s) => { for (let k = 0; k < 7; k += 1) p.line(INK.bamboo, 1, x + k * 1.2 * s, y, x + (k * 1.6 - 1.4) * s, y - 15 * s, 1).paint(ellipse(x + (k * 1.6 - 1.4) * s, y - 16 * s, 0.8 * s, 2 * s), D, { tone: 1 }); };
const strawMan = (p, x, y, s, ink = Q) => { standing(p, x, y, s, I); p.paint(limb(x - 1 * s, y - 15 * s, 0.7 * s, x - 1 * s, y - 34 * s, 0.7 * s), L, { tone: 0.8 }).paint(curve([[x - 4.4 * s, y - 14 * s], [x - 3.4 * s, y - 25 * s], [x + 1.4 * s, y - 25 * s], [x + 2.4 * s, y - 14 * s]]), Y, { tone: 0.7, detail: (u) => (Math.floor(u * 1.4) % 3 === 0 ? -1.2 : 0.3) }).paint(ellipse(x - 1 * s, y - 28 * s, 2.8 * s, 2.8 * s), Y, { tone: 0.9 }).paint(limb(x - 7 * s, y - 21 * s, 1 * s, x + 5 * s, y - 22 * s, 1 * s), Y, { tone: 0.8 }); flagAt(p, x + 5 * s, y - 40 * s, 22 * s, ink, W, 0.7 * s); };
const wallAt = (p, y, h, { from = 0, to = SIZE, tone = 0, ink = K } = {}) => { p.paint(flat(from, y, to - from, h), ink, { tone: tone + 0.2, detail: (u, v) => (Math.floor(v) % 5 === 0 || Math.floor(u + (Math.floor(v / 5) % 2) * 4) % 9 === 0 ? -0.8 : 0) + (cloud(u, v, 8, 4) - 0.5) }); for (let x = from; x < to - 3; x += 8) p.paint(flat(x, y - 4, 5, 5), ink, { tone: tone + 0.5 }); };
const snowy = (p, top, tone = 0.7) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone, detail: (x, y) => (cloud(x, y * 2, 12, 6) - 0.5) * 1.2 });
const barley = (p, x, y, h, n, gap = 2.4) => { for (let i = 0; i < n; i += 1) { const u = x + i * gap, t = y - h + noise(i, 3, x) * 3; p.line(V, 1, u, y, u + 0.6, t, 0.7); for (let k = 0; k < 3; k += 1) p.paint(ellipse(u + 0.6 + (k % 2 ? 0.8 : -0.8), t + k * 1.7, 0.8, 1.2), INK.grass, { tone: 1.1 }); } };
const steps = (p, y, from, to, n = 3) => { for (let k = 0; k < n; k += 1) p.paint(flat(from + k * 3, y + k * 4, to - from - k * 6, 5), K, { tone: 0.9 - k * 0.3 }); };
const quiver = (p, x, y, s, n = 3) => { for (let k = 0; k < n; k += 1) arrowAt(p, x + (k - 1) * 2 * s, y - 20 * s, x + (k - 1) * 1.2 * s, y - 6 * s, 0.9 * s); p.paint(shape([[x - 3.6 * s, y - 11 * s], [x + 3.6 * s, y - 11 * s], [x + 2.8 * s, y], [x - 2.8 * s, y]], { round: 0.1 }), L, { tone: 0.8 }).paint(flat(x - 3.8 * s, y - 11 * s, 7.6 * s, 1.6 * s), G, { tone: 1.1 }); };
const strawSquare = (p, x, y, w, h, tilt) => p.paint(shape([[x, y], [x + w, y], [x + w + tilt, y + h], [x + tilt, y + h]], { round: 0 }), Y, { tone: 0.4, detail: (u, v) => (Math.floor(u * 1.6 + Math.sin(v * 3)) % 3 === 0 ? -1.2 : 0.3) });

export const LICUNXU = {
  // 889년 삼수강의 술자리. 비파를 타는 악사, 수염을 만지며 아이를 가리키는 아버지
  lxSong() {
    const p = dusk(); sun(p, 76, 24, 7); ridge(p, INK.far, 46, 18, 4, 0); hall(p, 80, 50, 0.7, -0.2); field(p, 52, INK.grass, -0.3); willow(p, 10, 58, 0.9);
    person(p, 72, 70, 1.05, A, { hat: INK.hair, skin: F, robe: true, sit: true, look: -0.8, right: [3, -11] }); lute(p, 72, 66, 0.75, -1); person(p, 86, 71, 1.05, V, { hat: INK.hair, skin: F, robe: true, sit: true, look: -0.8, pose: 'fold' }); drumAt(p, 88, 75, 0.75);
    p.paint(ellipse(42, 88, 40, 7), R, { tone: 0.4 }); oneEye(p, 24, 84, 1.75, { sit: true, look: 0.8, right: [8, -14] }); goblet(p, 40, 86, 0.9); jar(p, 9, 90, 0.8, L);
    xu(p, 50, 92, 1.15, { child: true, look: 0.8, pose: 'open' }); ah(p, 68, 93, 1.2, { look: -0.8 }); return p;
  },
  // 895년 황제의 거처. 비췻빛 쟁반과 물새 무늬 잔을 받는 아이
  lxCup() {
    const p = palace(30, 32, INK.sui); lattice(p, 56, 10, 26, 28, INK.dawn); curtain(p, 14, 6, 9, 50, Y, 0.3); throne(p, 30, 84, 1.25); lord(p, 30, 84, 1.7, Y, { sit: true, look: 0.8, right: [8, -11], beard: INK.hair, long: 1 });
    keeper(p, 86, 80, 1.35, { look: -0.8, pose: 'fold' }); xu(p, 62, 93, 1.4, { child: true, look: -0.8, left: [-6, -13], right: [-3, -11] });
    p.paint(ellipse(48, 74, 7.4, 2.4), V, { tone: 1.2 }); goblet(p, 48, 73, 0.95); lampTree(p, 76, 70, 32); return p;
  },
  // 908년 정월. 병상 곁의 화살 세 대
  lxArrows() {
    const p = room(76, 36, B, 60); lattice(p, 10, 10, 22, 24, N); flakes(p, 0, 5); lampTree(p, 88, 76, 38); bed(p, 6, 72, 58, D); sleeper(p, 14, 65, 5, { skin: T, hat: I, side: 1, beard: I }); p.paint(curve([[20, 72], [24, 64], [44, 62], [62, 68], [62, 73]]), R, { tone: 0.5 });
    p.paint(limb(28, 65, 2, 40, 56, 1.7), T, { tone: 0.6 }); for (const d of [-3, 0, 3]) arrowAt(p, 30 + d, 48 + d * 0.8, 54 + d, 57 + d * 0.8, 1.1);
    xu(p, 72, 94, 1.75, { ink: C, look: -0.8, left: [-8, -15], right: [-4, -11] }); tears(p, 72, 94, 1.75); ah(p, 90, 94, 1.2, { look: -0.8 }); return p;
  },
  // 숙부가 절하던 문간. 문 뒤에 그림자들
  lxUncle() {
    const p = palace(48, 30, L); door(p, 48, 62, 13, 42, R); p.paint(flat(39, 20, 18, 42), B, { tone: 0.2 }); for (const x of [43, 53]) p.paint(curve([[x - 3, 62], [x - 3, 44], [x, 38], [x + 3, 44], [x + 3, 62]]), N, { tone: 0.6 }); lances(p, [41, 55], 60, 32, 0.8);
    xu(p, 26, 93, 1.75, { ink: C, look: 0.8, right: [6, -13] }); kneeler(p, 58, 93, 1.6, K, { side: -1, hat: I, skin: T }); keeper(p, 83, 92, 1.6, { look: -0.8, pose: 'point', beard: null }); return p;
  },
  // 진양의 길. 말을 세우고 굶주린 이를 살피는 왕, 노래하는 군사들
  lxHome() {
    const p = day(); ridge(p, INK.far, 40, 12, 5, 0.3); wallAt(p, 36, 18, { from: 0, to: 40, tone: -0.1 }); house(p, 78, 56, 1, { roof: I }); field(p, 54, D, 0.1); for (let i = 0; i < 5; i += 1) jin(p, 44 + i * 9, 62 + (i % 2) * 1.6, 0.85, { look: 0.8, pose: i % 2 ? 'raise' : undefined });
    standing(p, 22, 82, 1.35, INK.black, { saddle: M }); xu(p, 48, 92, 1.7, { look: 0.8, right: [8, -11] }); commoner(p, 70, 95, 1.25, K, { sit: true, look: -0.8, left: [-6, -11] }); bowl(p, 61, 80, 1.1, TC); ah(p, 88, 93, 1.4, { look: -0.8 }); return p;
  },
  // 조왕의 사신과 불난 옆집 이야기
  lxPlea() {
    const p = palace(28, 28, M); p.paint(flat(38, 10, 40, 28), C, { tone: 0.7 }); p.line(A, 1, 38, 28, 52, 22, 1).line(A, 1, 52, 22, 78, 27, 1); for (const [x, y, i] of [[48, 16, R], [60, 18, R], [69, 32, B]]) p.paint(ellipse(x, y, 2, 2), i, { tone: 1 });
    throne(p, 22, 82, 1.1); xu(p, 22, 82, 1.7, { sit: true, look: 0.8, right: [8, -14] }); kneeler(p, 50, 93, 1.6, A, { side: -1, hat: INK.hair, skin: F }); scrollText(p, 36, 78, 9, 7, 3); keeper(p, 71, 92, 1.6, { look: -0.8, pose: 'fold' }); zhou(p, 88, 93, 1.45, { look: -0.8 }); return p;
  },
  // 복사꽃 물이 가득한 봄 황하
  lxPeach() {
    const p = day(1.3); ridge(p, INK.far, 40, 10, 4, 0.5); waves(p, D, 42, 0.5); glitter(p, 60, 48); for (const [x, y, s] of [[60, 56, 0.42], [80, 52, 0.36], [44, 50, 0.32]]) junk(p, x, y, s, { ink: Q });
    p.paint(curve([[0, 70], [40, 72], [96, 82], [96, 96], [0, 96]]), INK.grass, { tone: 0.3 }); p.paint(limb(8, 84, 2.4, 14, 40, 1.8), L, { tone: 0.4 }).paint(limb(13, 50, 1.4, 32, 34, 1), L, { tone: 0.4 }); for (let i = 0; i < 26; i += 1) p.paint(ellipse(2 + noise(i, 1, 4) * 38, 22 + noise(i, 2, 4) * 24, 2.2, 1.9), INK.helian, { tone: 2.2 }); for (let i = 0; i < 12; i += 1) p.dot(INK.helian, 4, Math.floor(20 + noise(i, 5, 4) * 60), Math.floor(50 + noise(i, 6, 4) * 26), 1, 1);
    xu(p, 44, 92, 1.75, { plate: true, bare: true, look: 0.8, pose: 'hip' }); hansam(p, 74, 94, 1.55, { look: -0.8, right: [6, -16] }); p.paint(limb(83, 94, 0.9, 84, 52, 0.9), INK.bamboo, { tone: 1 }); return p;
  },
  // 유주의 새 황제. 의식 책을 땅에 던진다
  lxYan() {
    const p = palace(50, 26, X); curtain(p, 16, 4, 12, 40, Y, 0.3); curtain(p, 68, 4, 12, 40, Y, 0.1); steps(p, 68, 22, 74, 3); throne(p, 48, 70, 1.2); const [x, y, s] = [48, 71, 1.75]; lord(p, x, y, s, Y, { sit: true, cloth: Y, look: 0.6, pose: 'raise', skin: T, long: 1 });
    scrollText(p, 66, 78, 13, 8, 4); for (const [u, d] of [[14, 1], [30, 1]]) kneeler(p, u, 93, 1.3, d ? K : A, { side: 1, hat: INK.hair, skin: F }); lord(p, 86, 92, 1.4, A, { look: -0.8, pose: 'fold' }); return p;
  },
  // 의지현의 장막. 코를 골며 자는 손님
  lxSnore() {
    const p = room(20, 40, H, 62); for (const x of [0, 32, 64, 96]) p.line(L, 0, x, 0, 48, -30, 1); curtain(p, 0, 0, 16, 60, M, -0.2); curtain(p, 80, 0, 16, 60, M, -0.3); moon(p, 48, 14, 5);
    lampTree(p, 88, 74, 30); p.paint(flat(14, 78, 58, 6), L, { tone: 0.6 }).paint(flat(15, 75, 56, 4), INK.bamboo, { tone: 0.8 }); sleeper(p, 23, 70, 5.4, { skin: T, hat: INK.hair, side: 1, beard: INK.hair }); p.paint(curve([[29, 76], [33, 65], [54, 64], [70, 70], [72, 76]]), A, { tone: 0.5 });
    for (const [x, y, r] of [[30, 56, 1.6], [35, 50, 2.2], [42, 43, 3]]) p.paint(ellipse(x, y, r, r), W, { tone: 1.2 }); for (const x of [16, 22]) p.paint(ellipse(x, 90, 3, 1.6), B, { tone: 0.8 }); jar(p, 66, 92, 0.8, TC); xu(p, 80, 93, 1.65, { look: -0.8, pose: 'fold' }); return p;
  },
  // 진흙에 끌리는 긴 베 승전보
  lxCloth() {
    const p = day(); ridge(p, INK.far, 38, 12, 8, 0.3); wallAt(p, 34, 20, { from: 56, to: 96 }); gate(p, 80, 56, 0.55); field(p, 54, L, 0.6); jin(p, 12, 62, 0.95, { look: 0.8 }); jin(p, 26, 61, 0.95, { look: 0.8 });
    p.paint(shape([[4, 74], [92, 66], [92, 80], [4, 89]], { round: 0 }), C, { tone: 0.8, detail: (x, y) => (Math.floor(x) % 17 === 0 ? -0.8 : 0) + (y > 82 - x * 0.08 ? -1.8 : 0) }); for (let i = 0; i < 6; i += 1) { const x = 14 + i * 13, y = 78 - i * 1.2; p.line(B, 0, x - 3, y - 2, x + 3, y - 2.6, 1).line(B, 0, x, y - 4, x, y + 4, 1).line(B, 0, x - 3, y + 2, x + 3, y + 1.4, 1); }
    for (const [x, y] of [[20, 87], [50, 85], [66, 82]]) p.paint(ellipse(x, y, 5, 2), L, { tone: -0.2 }); commoner(p, 90, 84, 1.25, K, { look: 0.8, right: [5, -9] }); xu(p, 12, 95, 1.35, { look: 0.8, pose: 'hip' }); ah(p, 31, 95, 1.2, { look: 0.8 }); return p;
  },
  // 창 오백 자루 사이로 가벼운 옷을 입고 가는 왕
  lxSilver() {
    const p = day(1.4); ridge(p, INK.far, 42, 8, 6, 0.4); wallAt(p, 40, 14, { from: 0, to: 96, tone: 0.1 }); field(p, 54, D, 0.2); lances(p, [4, 11, 18, 25, 32, 64, 71, 78, 85, 92], 74, 60, 1);
    for (const [x, y] of [[8, 70], [22, 71], [74, 71], [88, 70]]) tang(p, x, y, 1.1, { ink: W, metal: E, plume: W, disc: W, look: x < 48 ? 0.8 : -0.8, arms: null });
    rider(p, 48, 82, 1.5, M, INK.black, { hat: INK.hair, skin: T, run: false }); tang(p, 12, 95, 1.6, { ink: W, metal: E, plume: W, disc: W, look: 0.8 }); tang(p, 86, 95, 1.6, { ink: W, metal: E, plume: W, disc: W, look: -0.8 }); return p;
  },
  // 나귀에 묶은 짚 인형이 도는 빈 성
  lxDonkey() {
    const p = gloom(); ridge(p, INK.far, 36, 16, 5, 0.2); wallAt(p, 44, 18, { from: 0, to: 96, tone: -0.2, ink: INK.adobe }); for (const x of [20, 34]) p.paint(ellipse(x, 38, 2.4, 1.6), B, { tone: 0.8 }).paint(ellipse(x + 2, 36.6, 1.1, 1.1), B, { tone: 1 });
    field(p, 62, L, 0.3); strawMan(p, 24, 82, 1.15); strawMan(p, 58, 78, 0.95); xu(p, 80, 93, 1.65, { plate: true, look: -0.8, pose: 'hip' }); hansam(p, 44, 95, 1.2, { look: 0.8, pose: 'open' }); rain(p, 6); return p;
  },
  // 진양의 어머니 방
  lxMother() {
    const p = room(66, 34, P, 60); lattice(p, 10, 10, 24, 28, INK.dawn); p.paint(flat(52, 10, 30, 22), C, { tone: 0.8 }); p.line(V, 1, 60, 30, 66, 16, 1).line(V, 1, 66, 30, 72, 18, 1); for (const q of [[66, 15], [72, 17], [61, 21]]) p.paint(ellipse(...q, 2.4, 2.4), R, { tone: 1 });
    desk(p, 48, 80, 13); bowl(p, 42, 80, 1.1, TC); bowl(p, 54, 80, 1.1, TC); taper(p, 48, 80, 0.7); mother(p, 72, 92, 1.75, { look: -0.8, reach: [-7, -13] }); xu(p, 24, 93, 1.75, { plate: true, bare: true, look: 0.8, pose: 'fold' }); helmet(p, 40, 95, 0.9); return p;
  },
  // 지도를 앞에 둔 세 장수
  lxThree() {
    const p = room(48, 24, H, 62); lances(p, [6, 90], 62, 50, 1); p.paint(flat(22, 8, 52, 26), C, { tone: 0.8 }); p.line(A, 1, 24, 28, 42, 22, 1.2).line(A, 1, 42, 22, 72, 26, 1.2); for (const [x, y] of [[36, 13], [44, 11], [54, 14]]) p.paint(shape([[x - 4, y + 4], [x, y - 3], [x + 4, y + 4]], { round: 0.2 }), K, { tone: 0.6 }); p.paint(ellipse(65, 13, 2, 2), R, { tone: 1.2 });
    siyuan(p, 16, 90, 1.6, { look: 0.8, right: [6, -12] }); cunshen(p, 37, 88, 1.5, { look: 0.6, pose: 'fold' }); tang(p, 57, 88, 1.5, { ink: Q, metal: I, plume: L, disc: Q, beard: INK.hair, arms: null, look: 0.6, pose: 'hip' }); xu(p, 82, 93, 1.7, { look: -0.8, pose: 'point' }); return p;
  },
  // 돈이 쌓인 창고의 술상
  lxMoney() {
    const p = room(44, 34, L, 62); for (const x of [8, 24, 72, 88]) p.paint(limb(x, 0, 2.2, x, 62, 2.2), L, { tone: 0.2 }); coinHeap(p, 20, 64, 18, 22, 2); coinHeap(p, 78, 65, 20, 26, 5); lantern(p, 48, 16, 1.1);
    desk(p, 48, 84, 15); goblet(p, 42, 83, 0.8); goblet(p, 54, 83, 0.8); jar(p, 48, 83, 0.6, V); xu(p, 24, 88, 1.6, { sit: true, look: 0.8, right: [8, -14] }); keeper(p, 74, 88, 1.6, { sit: true, look: -0.8, pose: 'fold' }); p.paint(limb(68, 87, 0.7, 65, 95, 0.7), G, { tone: 1.2 }).paint(limb(70, 87, 0.7, 70, 96, 0.7), G, { tone: 1.2 });
    xu(p, 91, 95, 1, { child: true, look: -0.8, pose: 'open' }); return p;
  },
  // 말고삐를 붙든 이존심
  lxReins() {
    const p = day(1.3); sun(p, 16, 14, 5); ridge(p, INK.far, 44, 8, 4, 0.4); field(p, 50, INK.grass, 0.1); for (let i = 0; i < 6; i += 1) flagAt(p, 54 + i * 7, 38 + (i % 2) * 2, 12, Q, W, 0.4); p.paint(flat(50, 50, 46, 3), L, { tone: 0.3 });
    rider(p, 36, 82, 1.75, M, INK.black, { hat: INK.hair, skin: T, run: false }); cunshen(p, 70, 93, 1.75, { look: -0.8, left: [-7, -16], right: [-3, -12] }); p.line(L, 2, 58, 65, 52, 60, 1.2); tears(p, 70, 93, 1.75); jianji(p, 90, 94, 1.4, { look: -0.8 }); return p;
  },
  // 호류피의 아침. 군영을 지키자는 노장과 갑옷을 입은 왕
  lxWing() {
    const p = gloom(); p.paint(ellipse(70, 30, 26, 10), INK.dawn, { tone: 0.6, edge: false }); ridge(p, INK.far, 42, 10, 7, 0); snowy(p, 46, 0); dust(p, [[68, 46, 14], [84, 45, 10]], 0.4); tentAt(p, 14, 60, 0.9, M); tentAt(p, 34, 56, 0.7, M, -0.2); flagAt(p, 50, 26, 30, M, W, 0.9);
    zhou(p, 30, 92, 1.8, { look: 0.8, right: [8, -12], left: [-6, -12] }); pot(p, 50, 92, 0.7); smoke(p, 50, 82, 0.4, 0.6); xu(p, 70, 92, 1.8, { plate: true, look: 0.8, pose: 'point' }); return p;
  },
  // 저녁 진영에 남은 빈자리. 밥그릇 하나와 투구
  lxNight() {
    const p = gloom(); moon(p, 78, 14, 4); ridge(p, INK.far, 44, 8, 3, -0.3); field(p, 50, D, -0.7); tentAt(p, 20, 58, 1, M, -0.3); fire(p, 48, 84, 0.7);
    xu(p, 24, 88, 1.65, { plate: true, bare: true, sit: true, look: 0.8, pose: 'fold' }); tears(p, 24, 94, 1.5); p.paint(ellipse(74, 90, 12, 4), L, { tone: 0.5 }); helmet(p, 74, 87, 1.2); bowl(p, 62, 92, 1.2, TC); ah(p, 90, 92, 1.45, { free: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 붓을 든 채 멈춘 풍도와 긴 밥상
  lxDinner() {
    const p = room(60, 28, H, 60); lantern(p, 30, 14, 1); lantern(p, 66, 14, 1); desk(p, 30, 70, 26); for (let i = 0; i < 6; i += 1) bowl(p, 9 + i * 8.4, 70, 0.9, i % 2 ? TC : B); for (const x of [10, 24, 38]) jin(p, x, 66, 0.95, { arms: null, look: 0.8 });
    xu(p, 28, 94, 1.65, { look: 0.8, pose: 'point' }); desk(p, 66, 84, 13); p.paint(flat(57, 81, 15, 3), C, { tone: 1 }); lord(p, 70, 82, 1.5, K, { sit: true, look: -0.8, left: [-4, -15], beard: INK.hair, long: 0.6 }); p.paint(limb(63, 74, 0.6, 61, 62, 0.6), INK.bamboo, { tone: 1 }).paint(ellipse(63.4, 75, 1, 1.8), B, { tone: 0.8 }); guo(p, 89, 93, 1.5, { look: -0.8, pose: 'fold' }); return p;
  },
  // 닦아서 돌려준 흰 창
  lxSpear() {
    const p = palace(48, 26, M); lances(p, [18, 25, 32, 64, 71, 78], 60, 46, 1); p.paint(flat(14, 46, 68, 2.4), L, { tone: 0.7 });
    jianji(p, 30, 93, 1.75, { look: 0.8, right: [6, -13], left: [3, -12] }); p.paint(limb(24, 74, 1.1, 66, 68, 1.1), L, { tone: 0.8 }).paint(shape([[66, 66], [76, 66.6], [66, 70]], { round: 0.2 }), E, { tone: 1.4 }).paint(limb(63, 65, 1, 64, 72, 1), W, { tone: 1 });
    xu(p, 82, 92, 1.7, { look: 0.8, pose: 'fold' }); keeper(p, 60, 90, 1.25, { look: 0.8, pose: 'fold' }); return p;
  },
  // 승려가 내놓은 옥새와 등을 돌린 늙은 감군
  lxJade() {
    const p = palace(48, 34, M); throne(p, 48, 66, 1); desk(p, 48, 76, 14, R); p.paint(flat(43, 69, 10, 7), V, { tone: 1.4 }).paint(curve([[44, 69], [45, 65], [48, 63], [51, 65], [52, 69]]), V, { tone: 1.1 });
    bald(p, 20, 90, 1.5, { look: 0.8, pose: 'fold' }); xu(p, 66, 90, 1.65, { look: -0.8, left: [-7, -13] }); keeper(p, 88, 95, 1.7, { look: 0.8, pose: 'fold' }); tears(p, 88, 95, 1.7); return p;
  },
  // 던진 술잔과 멈춘 음악
  lxWine() {
    const p = palace(30, 30, J); lampTree(p, 16, 72, 36); lampTree(p, 82, 72, 36); person(p, 62, 64, 1, A, { hat: INK.hair, skin: F, robe: true, look: -0.8, pose: 'fold' }); lute(p, 73, 63, 0.7); xu(p, 28, 92, 1.8, { look: 0.8, right: [9, -16] }); tears(p, 28, 92, 1.8);
    goblet(p, 54, 84, 1); for (const [x, y] of [[58, 87], [62, 90], [51, 90]]) p.paint(ellipse(x, y, 3, 1.1), J, { tone: 1.4 }); kneeler(p, 78, 94, 1.65, S, { side: -1, hat: INK.hair, skin: F }); return p;
  },
  // 눈밭에 네모반듯하게 남은 짚자리
  lxStraw() {
    const p = gloom(); ridge(p, W, 40, 14, 5, -0.4); snowy(p, 42, 0.6); for (let r = 0; r < 3; r += 1) for (let c = 0; c < 5 - r; c += 1) strawSquare(p, 6 + c * (18 + r * 4) + r * 2, 48 + r * 10, 12 + r * 4, 5 + r * 2.4, -1.4);
    for (let i = 0; i < 6; i += 1) p.paint(ellipse(66 - i * 3, 44 - i * 0.8, 1, 0.6), A, { tone: 0.4 }); xu(p, 34, 93, 1.75, { plate: true, look: 0.8, pose: 'fold' }); standing(p, 70, 90, 1.1, INK.black, { saddle: M }); hansam(p, 90, 94, 1.3, { look: -0.8, pose: 'open' }); flakes(p, 30, 8); return p;
  },
  // 진양의 빈 창고방. 열쇠와 장부, 채우지 않은 잔 넷
  lxEmpty() {
    const p = room(28, 36, L, 60); lattice(p, 58, 10, 24, 26, A); flakes(p, 0, 9); desk(p, 46, 76, 24); for (let k = 0; k < 4; k += 1) goblet(p, 30 + k * 7, 75, 0.75); scrollText(p, 57, 70, 12, 6, 3); p.paint(ellipse(66, 81, 2.6, 2.6), G, { tone: 1 }).paint(limb(66, 83, 0.8, 66, 90, 0.8), G, { tone: 1.2 }); taper(p, 24, 76, 0.8);
    p.paint(flat(6, 48, 12, 22), J, { tone: 0.3 }); mother(p, 80, 93, 1.7, { look: -0.8, reach: [-7, -12] }); xu(p, 20, 94, 1.7, { ink: C, look: 0.8, pose: 'fold' }); return p;
  },
  // 비 내리는 제단
  lxAltar() {
    const p = gloom(); ridge(p, INK.far, 42, 8, 3, 0.2); field(p, 50, INK.grass, 0); altar(p, 48, 74, 44, 3, 6); for (const x of [10, 22, 74, 86]) flagAt(p, x, 18, 44, x < 48 ? Y : R, M, 1); smoke(p, 48, 48, 0.8, 0.3); p.paint(flat(42, 50, 12, 4), G, { tone: 0.8 });
    xu(p, 48, 72, 1.45, { ink: Y, crown: true, back: true }); siyuan(p, 14, 94, 1.5, { look: 0.8, pose: 'fold' }); guo(p, 32, 95, 1.4, { look: 0.8, pose: 'fold' }); ah(p, 76, 95, 1.5, { look: -0.8 }); crowd(p, [90], 94, 1.2); rain(p, 3); return p;
  },
  // 황하 가의 이별. 아들과 유씨, 돌아선 황제
  lxFarewell() {
    const p = dusk(); sun(p, 24, 32, 7); ridge(p, INK.far, 44, 8, 6, 0); waves(p, A, 48, -0.3); glitter(p, 24, 50); junk(p, 82, 62, 0.5, { ink: M }); p.paint(curve([[0, 74], [50, 72], [96, 78], [96, 96], [0, 96]]), D, { tone: -0.1 }); rushes(p, 2, 80, 7, INK.bamboo, 0.8);
    lady(p, 80, 91, 1.6, J, { look: -0.8 }); xu(p, 62, 93, 1.25, { child: true, look: -0.8, left: [-5, -12] }); xu(p, 38, 92, 1.8, { plate: true, look: 0.8, right: [7, -10] }); standing(p, 14, 90, 1.1, INK.black, { saddle: M }); return p;
  },
  // 갇힌 노장과 두 자루의 쇠창
  lxTiger() {
    const p = room(28, 40, H, 62); lances(p, [90], 62, 50, 1); lampTree(p, 12, 70, 34); for (const y of [80, 85]) p.paint(limb(6, y, 1.6, 62, y - 2, 1.6), I, { tone: 1 }).paint(shape([[62, y - 5], [73, y - 2.4], [62, y + 1]], { round: 0.2 }), S, { tone: 1.4 });
    const [x, y, s] = [66, 74, 1.65]; person(p, x, y, s, C, { hat: I, skin: INK.jujube, robe: true, sit: true, look: -0.8, pose: 'fold' }); chinBeard(p, x, y + 6.4 * s, s, I, 2.4); p.paint(ellipse(...at(x, y + 6.4 * s, s)(0, -26.6), 1.8 * s, 1.6 * s), I, { tone: 0.8 }).paint(limb(...at(x, y + 6.4 * s, s)(-3, -15), 0.9 * s, ...at(x, y + 6.4 * s, s)(2, -10), 0.9 * s), W, { tone: 1.1 });
    xu(p, 30, 94, 1.7, { plate: true, bare: true, look: 0.8, right: [6, -11] }); siyuan(p, 88, 94, 1.45, { look: -0.8 }); return p;
  },
  // 대량의 열린 문. 말 앞에 엎드린 악사
  lxGate() {
    const p = day(); gate(p, 50, 56, 1.35); p.paint(flat(40, 36, 20, 20), INK.dawn, { tone: 0.8 }); field(p, 56, D, 0.2); for (const x of [6, 90]) flagAt(p, x, 22, 38, M, W, 0.9); for (const x of [16, 28, 72, 82]) jin(p, x, 66, 0.95, { look: x < 48 ? 0.8 : -0.8 });
    rider(p, 28, 84, 1.55, Y, INK.black, { hat: INK.hair, skin: T, run: false }); kneeler(p, 62, 94, 1.55, A, { side: -1, hat: V, skin: T }); lute(p, 76, 91, 0.75); guo(p, 88, 94, 1.55, { look: -0.8, pose: 'fold' }); return p;
  },
  // 궁의 무대. 배우가 황제의 뺨을 때린다
  lxSlap() {
    const p = palace(50, 40, R); curtain(p, 14, 2, 12, 56, Y, 0.2); curtain(p, 70, 2, 12, 56, Y, 0); for (const x of [32, 48, 64]) lantern(p, x, 12, 0.9); p.paint(flat(8, 74, 80, 22), R, { tone: 0.6, detail: (x, y) => ((Math.floor(x / 5) + Math.floor(y / 4)) % 2 ? -0.5 : 0.3) });
    person(p, 24, 68, 1, V, { hat: INK.hair, skin: F, robe: true, look: 0.8, pose: 'raise' }); actor(p, 76, 68, 1, X, { look: -0.8, pose: 'raise' }); drumAt(p, 88, 80, 0.8);
    actor(p, 63, 92, 1.75, R, { look: -0.8, left: [-9, -19] }); xu(p, 36, 92, 1.75, { ink: Y, look: -0.8, pose: 'open' }); const a = at(36, 92, 1.75); p.paint(ellipse(...a(2.4, -19.4), 1.1 * 1.75, 0.9 * 1.75), R, { tone: 1.6 }); for (const [dx, dy, ex, ey] of [[7, -24, 9.6, -27], [4.6, -27.6, 5.4, -31], [8, -21.4, 11.4, -23]]) p.line(Y, 4, ...a(dx, dy), ...a(ex, ey), 1); return p;
  },
  // 밟힌 보리밭
  lxField() {
    const p = day(1.3); sun(p, 80, 12, 5); ridge(p, INK.far, 40, 8, 5, 0.4); woods(p, [[10, 46, 0.5], [20, 45, 0.4]]); field(p, 46, INK.grass, 0); barley(p, 2, 62, 11, 38); barley(p, 0, 74, 12, 16); barley(p, 66, 74, 12, 13); for (const [x, y] of [[44, 74], [50, 78], [56, 72]]) p.line(V, 1, x, y, x + 6, y - 1.4, 1).paint(ellipse(x + 7, y - 1.6, 1.6, 0.9), INK.grass, { tone: 1 });
    rider(p, 24, 84, 1.5, Y, INK.black, { hat: INK.hair, skin: T, run: false }); lord(p, 58, 93, 1.6, V, { look: -0.8, pose: 'open', long: 1 }); actor(p, 82, 94, 1.65, R, { look: -0.8, pose: 'point' }); return p;
  },
  // 언 낙양. 빈 솥, 화장 그릇과 은 대야 셋
  lxCold() {
    const p = gloom(); hall(p, 70, 48, 0.9, -0.2); snowy(p, 50, 0.4); flakes(p, 36, 4); steps(p, 52, 50, 92, 2); for (const [x, y, w] of [[62, 68, 6], [73, 69, 6], [84, 68, 6]]) p.paint(curve([[x - w, y - 3], [x + w, y - 3], [x + w * 0.6, y + 2], [x - w * 0.6, y + 2]]), E, { tone: 1 }).paint(ellipse(x, y - 3, w, 1.6), E, { tone: 1.4 }); p.paint(flat(50, 62, 6, 5), R, { tone: 0.8 });
    pot(p, 24, 74, 0.9); jin(p, 10, 82, 1.3, { arms: null, look: 0.8, pose: 'fold' }); jin(p, 40, 80, 1.2, { arms: null, sit: true, look: -0.8, pose: 'fold' }); person(p, 28, 95, 1.5, C, { hat: I, skin: T, robe: true, look: 0.8, pose: 'open' }); basket(p, 90, 92, 0.9); ah(p, 54, 95, 1.5, { look: -0.8 }); return p;
  },
  // 봉인이 붙은 두 집의 문
  lxHouses() {
    const p = gloom(); wallAt(p, 24, 40, { from: 0, to: 96, tone: -0.4 }); for (const x of [26, 70]) { p.paint(flat(x - 11, 28, 22, 36), R, { tone: -0.1 }).paint(flat(x - 0.6, 28, 1.2, 36), B, { tone: 0.3 }).paint(shape([[x - 15, 28], [x - 12, 22], [x + 12, 22], [x + 15, 28]], { round: 0.1 }), I, { tone: 0.4 }); for (const d of [-1, 1]) p.paint(shape([[x + d * 8 - 1.4, 34 + d * 2], [x + d * 8 + 1.4, 34 + d * 2], [x - d * 8 + 1.4, 56], [x - d * 8 - 1.4, 56]], { round: 0 }), C, { tone: 1 }); }
    p.paint(flat(0, 64, 96, 32), K, { tone: -0.5, detail: (x, y) => (Math.floor(y / 6) + Math.floor(x / 11)) % 2 ? -0.2 : 0.2 }); actor(p, 48, 93, 1.7, R, { pose: 'fold', look: 0 }); tears(p, 48, 93, 1.7); p.paint(flat(76, 84, 14, 8), I, { tone: 0.8 }); for (const y of [86, 88.6]) p.line(G, 3, 78, y, 88, y, 0.8); rain(p, 9); return p;
  },
  // 돌다리 앞에 말을 세우고 우는 황제, 흩어진 투구
  lxBridge() {
    const p = dusk(); ridge(p, INK.far, 40, 12, 4, -0.2); field(p, 46, D, -0.4); waves(p, A, 60, -0.5); p.paint(flat(0, 76, 96, 20), D, { tone: -0.5 });
    p.paint(curve([[10, 64], [30, 52], [50, 48], [70, 52], [90, 64], [90, 70], [70, 60], [50, 57], [30, 60], [10, 70]]), K, { tone: 0.8, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0.2) }); for (let x = 18; x < 84; x += 8) p.paint(flat(x, 47 + Math.abs(x - 50) * 0.32, 2, 5), K, { tone: 1 }); for (const x of [40, 52, 64]) jin(p, x, 52, 0.4, { back: true });
    helmet(p, 82, 92, 0.8); helmet(p, 90, 86, 0.6); xu(p, 34, 94, 1.75, { plate: true, bare: true, look: 0.8, pose: 'fold' }); tears(p, 34, 94, 1.75); goblet(p, 54, 92, 1); ah(p, 66, 94, 1.4, { look: -0.8 }); standing(p, 12, 88, 0.9, INK.black, { saddle: Y }); return p;
  },
  // 처마 밑에 쌓은 악기와 불, 남긴 박판 한 짝
  lxBurn() {
    const p = gloom(); hall(p, 48, 46, 1.25, -0.4); field(p, 58, K, -0.4); p.paint(ellipse(42, 72, 34, 14), INK.dawn, { tone: 0.8, edge: false }); lute(p, 30, 78, 1.05, 1, L); lute(p, 50, 80, 1, -1, TC); drumAt(p, 42, 74, 1.05); p.paint(limb(20, 82, 1, 60, 74, 1), INK.bamboo, { tone: 0.8 }); for (const [x, y, s] of [[30, 74, 0.8], [42, 68, 1.2], [54, 75, 0.8]]) flame(p, x, y, s); smoke(p, 44, 40, 0.7, -0.4);
    commoner(p, 14, 95, 1.55, K, { look: 0.8, right: [6, -16] }); ah(p, 78, 94, 1.7, { free: true, look: -0.8, left: [-3, -12], right: [2, -12] }); p.paint(shape([[74, 71], [77, 71], [77, 80], [74.6, 80]], { round: 0 }), TC, { tone: 1.2 }); p.line(R, 1, 75.6, 80, 75, 85, 0.7); return p;
  },
};
