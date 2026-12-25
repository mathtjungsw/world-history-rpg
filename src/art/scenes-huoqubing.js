import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, person } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, ridge, sky } from './scene-parts.js';
import { altar, at, beads, cart, chinBeard, commoner, crown, earth, lampTree, room, trimmed } from './scenes-guanyiwu.js';
import { pine } from './scenes-goryeo.js';
import { field, sun, woods } from './scenes-hellas.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { willow } from './scenes-tang.js';
import { carpet, smoke, snowPeaks, steppe, stones, tears } from './scenes-timur.js';
import { bowl, desk, moon, taper, tentAt } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 곽거병 편의 배경. 금인을 실은 행렬, 객사에서 아버지에게 절한 일, 새로 지은 큰 집, 낭거서산의 제사, 버려진 고기 수레, 비어 가는 위청의 문,
// 검은 갑옷의 행렬과 기련산을 닮은 무덤은 『사기』와 『한서』에 나온 장면이다. 무덤 앞의 말은 지금도 무릉에 남은 돌조각에서 떠올렸다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 이감이 죽은 사냥터는 그 순간을 그리지 않고, 빈 말과 떨어진 활로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, H = INK.hide, N = INK.night, E = INK.silver, X = INK.hunnu;
export const day = (tone = 1.2) => sky(A, (y) => tone + y / 34);
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const pelt = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;

// ---- 사람

// 곽거병. 검은 갑옷과 두 갈래 붉은 깃, 붉은 목도리. robe면 붉은 옷에 상투, helm이 false면 맨머리
const huo = (p, x, y, s, { robe = false, helm = !robe, ink = R, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (!robe) p.paint(curve([a(-3.4, -16.4), a(-8, -13.4), a(-12, -14.4), a(-10, -10.4), a(-6, -10), a(-3, -13)]), R, { tone: 0.5 });
  person(p, x, y, s, robe ? ink : B, { hat: INK.hair, skin: F, robe, legs: R, tone: robe ? 0.4 : 1, ...more, wear: () => {
    if (more.back) return;
    if (robe) return trimmed(p, x, yy, s, B)();
    for (const dy of [-13, -11, -9]) p.line(B, 4, ...a(-3.4, dy), ...a(3.4, dy), 0.35 * s);
    p.paint(curve([a(-4, -16.8), a(0, -15.6), a(4, -16.8), a(4, -14.6), a(0, -13.2), a(-4, -14.6)]), R, { tone: 0.9 });
  } });
  if (helm) {
    for (const [dy, tone] of [[0, 0.4], [-2.4, 1.1]]) p.paint(curve([a(0, -28), a(-4, -31 + dy), a(-9, -30 + dy), a(-12, -26 + dy), a(-8, -27.4 + dy), a(-4, -28 + dy * 0.6)]), R, { tone });
    p.paint(curve([a(-4, -22), a(-3.6, -26), a(0, -28.4), a(3.6, -26), a(4, -22), a(0, -23.4)]), B, { tone: 1.4 }).paint(limb(...a(-4, -22.6), 0.5 * s, ...a(4, -22.6), 0.5 * s), G, { tone: 1 });
    if (!more.back) p.paint(shape([a(-0.9, -23), a(0, -26), a(0.9, -23)], { round: 0.4 }), G, { tone: 1.4 });
  } else p.paint(ellipse(...a(0, -26.8), 1.9 * s, 1.8 * s), INK.hair, { tone: 0.6 }).paint(limb(...a(-1.6, -25.4), 0.4 * s, ...a(1.6, -25.4), 0.4 * s), R, { tone: 1 });
};
// 높은 관을 쓴 사람
const noble = (p, x, y, s, ink, { trim = C, cap = B, beard = INK.hair, long = 2.4, skin = F, ...more } = {}) => {
  const yy = y + sat(more, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, trim)(); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  if (cap) crown(p, x, yy, s, cap, trim); else p.paint(ellipse(x, yy - 26.6 * s, 1.7 * s, 1.6 * s), beard ?? INK.hair, { tone: 0.6 });
};
const emperor = (p, x, y, s, more = {}) => {
  const yy = y + sat(more, s);
  person(p, x, y, s, B, { hat: INK.hair, skin: F, robe: true, tone: 0.8, ...more, wear: () => trimmed(p, x, yy, s, R)() });
  chinBeard(p, x, yy, s, INK.hair, 2); beads(p, x, yy, s, B, R);
};
// 쇠 투구에 붉은 술을 단 한나라 군사. dark면 검은 갑옷, bare면 투구가 없다
const hanMan = (p, x, y, s, { arms = false, dark = false, bare = false, plume = R, beard = null, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  if (arms) p.paint(limb(...a(5.2, -38), 0.45 * s, ...a(5.2, 0), 0.45 * s), L, { tone: 0.6 }).paint(shape([a(5.2, -42), a(6.2, -38.6), a(5.2, -36.8), a(4.2, -38.6)], { round: 0.6 }), S, { tone: 1.2 }).paint(curve([a(5.6, -36.6), a(2, -36), a(1, -34), a(5.4, -34.8)]), S, { tone: 0.9 });
  person(p, x, y, s, dark ? B : bare ? R : I, { hat: INK.hair, skin: T, robe: false, legs: dark ? B : R, tone: dark ? 0.8 : 0.3, ...(arms ? { right: [5, -11.4] } : {}), ...more, wear: () => { if (!more.back && !bare) p.paint(limb(...a(-3, -16.2), 0.7 * s, ...a(3, -16.2), 0.7 * s), R, { tone: 0.7 }); } });
  if (beard && !more.back) chinBeard(p, x, y + sat(more, s), s, beard, 1);
  if (bare) p.paint(ellipse(...a(0, -26.6), 1.6 * s, 1.5 * s), INK.hair, { tone: 0.6 });
  else p.paint(curve([a(-4, -21.6), a(-3.4, -25.6), a(0, -27.6), a(3.4, -25.6), a(4, -21.6), a(0, -23.4)]), dark ? B : I, { tone: dark ? 1.3 : 0.7 }).paint(curve([a(0, -27), a(-1.4, -30), a(0, -31.4), a(1.4, -30)]), plume, { tone: 0.9 });
};
// 털을 두른 펠트 고깔을 쓴 흉노 사람. gold면 매가 앉은 금관
export const hu = (p, x, y, s, { ink = X, felt = ink, gold = false, bare = false, beard = null, hair = INK.hair, long = 1.4, arms = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: hair, skin: T, robe: true, legs: L, spear: arms, ...more, wear: more.back ? undefined : () => p.paint(curve([a(-3.8, -16.8), a(0, -15.2), a(3.8, -16.8), a(4, -14.6), a(0, -12.8), a(-4, -14.6)]), H, { tone: 0.7, detail: pelt }) });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  if (!more.back) for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -22), a(side * 4.8, -18), a(side * 4.6, -11.6), a(side * 3.8, -16)]), hair, { tone: 0.6 });
  if (bare) { p.paint(limb(...a(-3.8, -23), 0.45 * s, ...a(3.8, -23), 0.45 * s), G, { tone: 0.9 }); return; }
  if (gold) {
    p.paint(curve([a(-3.8, -23), a(-3, -26.6), a(0, -28), a(3, -26.6), a(3.8, -23)]), felt, { tone: 0.7 }).paint(limb(...a(-4, -23.4), 0.9 * s, ...a(4, -23.4), 0.9 * s), G, { tone: 1 });
    for (const side of [-1, 1]) p.paint(curve([a(0, -27), a(side * 2.4, -30.4), a(side * 5, -30.6), a(side * 3.6, -28)]), G, { tone: side < 0 ? 0.6 : 1.2 });
    p.paint(ellipse(...a(0, -28.6), 1.1 * s, 1.6 * s), G, { tone: 1.1 }).paint(ellipse(...a(0.2, -30.6), 0.9 * s, 0.9 * s), INK.sea, { tone: 1.2 });
    return;
  }
  p.paint(curve([a(-3.6, -23.6), a(-1.4, -29), a(0, -31.4), a(1.4, -29), a(3.6, -23.6)]), felt, { tone: 0.7 }).paint(limb(...a(-4.2, -23.2), 1.1 * s, ...a(4.2, -23.2), 1.1 * s), H, { tone: 0.7, detail: pelt });
};
export const woman = (p, x, y, s, ink, { hair = INK.hair, pin = G, ...more } = {}) => { gown(p, x, y, s, ink, hair, more); const a = at(x, y, s); p.paint(ellipse(...a(0, -27), 2.2 * s, 1.7 * s), hair, { tone: 0.6 }).paint(limb(...a(-3, -27.4), 0.35 * s, ...a(3.4, -28), 0.35 * s), pin, { tone: 1.1 }); };

// ---- 물건

export const tile = (x, y) => (Math.floor(x) % 4 === 0 ? -0.9 : Math.floor(y) % 3 === 0 ? -0.5 : 0.3);
// 기와집
export const house = (p, x, y, s, { roof = I, tone = 0, wall = C, wide = 1 } = {}) => {
  const a = at(x, y, s), w = 18 * wide;
  p.paint(flat(x - w * s, y - 13 * s, w * 2 * s, 13 * s), wall, { tone: tone + 0.1 });
  for (let k = -w; k <= w; k += w / 3) p.paint(limb(...a(k, 0), 0.8 * s, ...a(k, -13), 0.8 * s), R, { tone: tone + 0.2 });
  p.paint(flat(x - w * 0.3 * s, y - 10 * s, w * 0.6 * s, 10 * s), L, { tone: tone - 0.6 });
  p.paint(curve([a(-w - 7, -11), a(-w + 2, -17), a(-w + 6, -22), a(w - 6, -22), a(w - 2, -17), a(w + 7, -11), a(0, -13)]), roof, { tone: tone + 0.4, detail: tile }).paint(limb(...a(-w + 5, -22), 0.9 * s, ...a(w - 5, -22), 0.9 * s), roof, { tone: tone + 1 });
};
// 둥근 펠트 천막
export const yurt = (p, x, y, s, { ink = C, trim = R, tone = 0 } = {}) => {
  const a = at(x, y, s);
  p.paint(curve([a(-12, 0), a(-12.4, -7), a(-8, -11.4), a(0, -14.4), a(8, -11.4), a(12.4, -7), a(12, 0)]), ink, { tone: tone + 0.4, detail: (px) => (Math.floor((px - x) / s + 60) % 5 === 0 ? -0.8 : 0.1) });
  p.paint(limb(...a(-12, -7), 0.6 * s, ...a(12, -7), 0.6 * s), trim, { tone: tone + 0.7 }).paint(flat(x - 2.4 * s, y - 6.4 * s, 4.8 * s, 6.4 * s), trim, { tone: tone - 0.1 }).paint(ellipse(...a(0, -14.2), 2.6 * s, 0.9 * s), L, { tone: tone + 0.6 });
};
const slip = (p, x, y, w, h) => { for (let k = 0; k < w; k += 1.7) p.paint(flat(x + k, y, 1.4, h), INK.bamboo, { tone: 0.9, detail: (px, py) => (Math.floor(py * 1.3) % 3 === 0 ? -1.5 : 0.1) }); p.line(R, 3, x, y + h * 0.3, x + w, y + h * 0.3, 0.5).line(R, 3, x, y + h * 0.72, x + w, y + h * 0.72, 0.5); };
const rolled = (p, x, y, s) => { for (let k = 0; k < 3; k += 1) p.paint(limb(x - 5 * s + (k % 2) * s, y - k * 2.6 * s, 1.4 * s, x + 5 * s + (k % 2) * s, y - k * 2.6 * s, 1.4 * s), INK.bamboo, { tone: 0.5 + k * 0.2 }); };
// 하늘에 제사하는 금인. 두 손을 모으고 앉아 있다
const idol = (p, x, y, s) => { const a = at(x, y, s); p.paint(ellipse(...a(0, -1.6), 9 * s, 2.6 * s), G, { tone: 0.4 }).paint(curve([a(-7.6, -2), a(-5.4, -7), a(-5, -14), a(0, -16.4), a(5, -14), a(5.4, -7), a(7.6, -2)]), G, { tone: 0.9 }).paint(limb(...a(-4.6, -12), 1.4 * s, ...a(-0.6, -8), 1.2 * s), G, { tone: 1.3 }).paint(limb(...a(4.6, -12), 1.4 * s, ...a(0.6, -8), 1.2 * s), G, { tone: 0.6 }).paint(ellipse(...a(0, -19.6), 3.6 * s, 4.2 * s), G, { tone: 1.2 }).paint(ellipse(...a(0, -24.4), 2 * s, 1.8 * s), G, { tone: 0.7 }); for (const d of [-1.3, 1.3]) p.line(B, 1, ...a(d - 0.7, -19.8), ...a(d + 0.7, -19.8), 0.4 * s); p.line(B, 1, ...a(-0.8, -17.6), ...a(0.8, -17.6), 0.4 * s); };
export const bowAt = (p, x, y, s, side = 1) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; const pts = [a(-1, -9), a(2, -5), a(3, 0), a(2, 5), a(-1, 9)]; pts.slice(1).forEach((to, i) => p.paint(limb(...pts[i], 0.6 * s, ...to, 0.6 * s), L, { tone: 0.9, edge: false })); p.line(C, 4, ...a(-1, -9), ...a(-1, 9), 0.4 * s); };
export const arrowAt = (p, x1, y1, x2, y2, s = 1) => p.paint(limb(x1, y1, 0.5 * s, x2, y2, 0.5 * s), L, { tone: 1 }).paint(ellipse(x1, y1, 1.2 * s, 1.2 * s), W, { tone: 0.8 });
const bullseye = (p, x, y, s, hits = 0) => { p.paint(limb(x - 5 * s, y, 0.8 * s, x - 3 * s, y - 14 * s, 0.8 * s), L, { tone: 0.5 }).paint(limb(x + 5 * s, y, 0.8 * s, x + 3 * s, y - 14 * s, 0.8 * s), L, { tone: 0.3 }).paint(ellipse(x, y - 13 * s, 7.4 * s, 7.8 * s), C, { tone: 0.6 }).paint(ellipse(x, y - 13 * s, 4.6 * s, 5 * s), R, { tone: 0.6 }).paint(ellipse(x, y - 13 * s, 1.9 * s, 2 * s), C, { tone: 0.9 }); for (let k = 0; k < hits; k += 1) arrowAt(p, x - 7 * s + k * 1.4 * s, y - 17 * s + k * 2 * s, x - 0.8 * s + k * 0.7 * s, y - 13.6 * s + k * 0.6 * s, s); };
export const lances = (p, list, y, h, s = 1) => { for (const x of list) p.paint(limb(x, y, 0.6 * s, x, y - h, 0.6 * s), L, { tone: 0.6 }).paint(shape([[x - 1.3 * s, y - h], [x, y - h - 4.6 * s], [x + 1.3 * s, y - h]], { round: 0.5 }), S, { tone: 1.2 }); };
export const hallRoom = (x, y, back = R, floor = 58) => { const p = room(x, y, back, floor); for (const c of [6, 90]) p.paint(limb(c, 0, 3, c, floor, 3), R, { tone: 0.5 }).paint(flat(c - 4, floor - 2, 8, 3), K, { tone: 0.5 }); return p; };

export const HUOQUBING = {
  // 평양후 집의 뒤뜰. 빨래를 너는 어머니와 담 너머 말을 보는 아이
  hqHouse() {
    const p = dusk(); sun(p, 76, 22, 6); ridge(p, INK.far, 40, 16, 5, 0); field(p, 42, INK.bamboo, -0.1); house(p, 62, 50, 1.05, { wide: 1.4 }); willow(p, 12, 56, 1);
    p.paint(flat(0, 52, SIZE, 9), D, { tone: 0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) }).paint(flat(0, 50, SIZE, 3), I, { tone: 0.6, detail: tile }); earth(p, 61, D, 0.1);
    for (const x of [44, 92]) p.paint(limb(x, 78, 1, x, 46, 1), L, { tone: 0.6 }); p.line(L, 3, 44, 48, 92, 48, 1);
    for (const [x, ink, h] of [[48, C, 18], [61, A, 15], [73, C, 17]]) p.paint(curve([[x, 48], [x + 10, 48], [x + 11, 48 + h], [x + 5, 47 + h], [x - 1, 49 + h]]), ink, { tone: 0.6, detail: (a) => (Math.floor(a) % 5 === 0 ? -0.8 : 0.1) });
    standing(p, 26, 82, 1.25, INK.horse, { saddle: L }); woman(p, 76, 92, 1.75, V, { look: -0.8, reach: [-8, -15], pin: R });
    commoner(p, 48, 93, 1.1, R, { skin: F, look: -0.8, right: [5, -13] }); p.paint(curve([[84, 92], [96, 92], [94, 98], [86, 98]]), INK.bamboo, { tone: 0.3, detail: (a, b) => ((Math.floor(a) + Math.floor(b)) % 3 === 0 ? -1 : 0.2) }); return p;
  },
  // 궁궐의 활터. 과녁 한가운데 꽂힌 화살과 활을 내리는 열여덟 살, 돌아보는 황제
  hqArchery() {
    const p = day(); ridge(p, V, 42, 16, 5, -0.2); house(p, 70, 48, 1.1, { wide: 1.3 }); house(p, 20, 46, 0.7, { tone: -0.1 }); field(p, 48, INK.grass, -0.1);
    bullseye(p, 12, 72, 1.1, 5); bullseye(p, 34, 66, 0.8, 4); p.paint(curve([[20, 74], [40, 68], [60, 96], [26, 96]]), D, { tone: 0.3 });
    hanMan(p, 58, 64, 0.65, { arms: true }); hanMan(p, 92, 66, 0.7, { arms: true });
    huo(p, 46, 91, 1.75, { robe: true, look: -0.8, left: [-6.4, -9], right: [5, -8] }); bowAt(p, 34, 76, 1.5, -1); p.paint(limb(56, 62, 1.6, 53, 78, 1.8), L, { tone: 0.5 }); for (const x of [54, 56, 58]) p.paint(ellipse(x, 60, 1, 1.8), W, { tone: 0.8 });
    emperor(p, 78, 91, 1.8, { look: -0.8, left: [-6.6, -14] }); return p;
  },
  // 위청의 군막. 돌아온 소건과 말없이 물주머니를 든 젊은이
  hqCouncil() {
    const p = room(48, 40, L, 58); p.paint(shape([[-4, 0], [100, 0], [100, 14], [48, 4], [-4, 14]], { round: 0 }), R, { tone: -0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) }); lampTree(p, 10, 62, 34); lampTree(p, 88, 62, 34);
    p.paint(flat(32, 16, 34, 26), C, { tone: 0.4 }).line(L, 2, 34, 36, 46, 24, 1.4).line(L, 2, 46, 24, 64, 30, 1.4).line(A, 2, 34, 22, 64, 20, 1.2);
    noble(p, 48, 70, 1.6, R, { trim: B, sit: true, long: 2, pose: 'fold' }); desk(p, 48, 74, 20); slip(p, 38, 69, 12, 6); bowl(p, 60, 74, 0.8, G);
    noble(p, 20, 84, 1.5, N, { trim: R, right: [8.4, -14], look: 0.8, skin: T });
    const a = at(66, 84, 1.6); hanMan(p, 66, 84, 1.6, { bare: true, sit: true, beard: INK.hair, look: -0.8, skin: J }); tears(p, 66, 94, 1.6); p.line(R, 2, ...a(-3, -9), ...a(2, -5), 1.6);
    huo(p, 86, 90, 1.65, { helm: false, look: -0.8, left: [-7, -11] }); p.paint(ellipse(73, 73, 3, 4), L, { tone: 0.8 }).paint(limb(73, 70, 1, 74, 66, 1), L, { tone: 1 }); return p;
  },
  // 병법의 죽간을 가운데 둔 황제와 젊은이
  hqBooks() {
    const p = hallRoom(48, 34, L, 56); for (let r = 0; r < 3; r += 1) { p.paint(flat(18, 18 + r * 13, 60, 2), L, { tone: 0.9 }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(22 + k * 6.4, 14.6 + r * 13, 2.8, 2.8), INK.bamboo, { tone: 0.3 + ((k + r) % 3) * 0.3 }).paint(ellipse(22 + k * 6.4, 14.6 + r * 13, 1.1, 1.1), L, { tone: 0 }); }
    carpet(p, 70, 42, R); emperor(p, 30, 76, 1.7, { sit: true, look: 0.8, right: [6.6, -12] }); desk(p, 48, 80, 17); slip(p, 38, 74, 20, 7); rolled(p, 62, 79, 0.7);
    huo(p, 76, 90, 1.8, { robe: true, look: -0.8, pose: 'fold' }); taper(p, 34, 80, 0.8); return p;
  },
  // 금인을 실은 수레. 말을 멈추고 뒤를 돌아보는 귀순한 흉노 사람
  hqIdol() {
    const p = day(1); snowPeaks(p, 44, 4); steppe(p, 44, 0); for (const [x, y, s] of [[12, 52, 0.6], [30, 50, 0.5], [80, 51, 0.6]]) yurt(p, x, y, s); smoke(p, 80, 40, 0.5);
    p.paint(curve([[0, 74], [96, 62], [96, 96], [0, 96]]), D, { tone: 0.1 }); hanMan(p, 8, 72, 0.8, { arms: true }); hanMan(p, 88, 70, 0.75, { arms: true });
    cart(p, 38, 82, 1.35, { paint: L }); idol(p, 38, 68, 1.5); ox(p, 72, 82, 1.05, L);
    huo(p, 88, 92, 1.55, { look: -0.8, left: [-5.6, -9] }); hu(p, 14, 92, 1.55, { ink: L, bare: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 모래바람 속의 두 갈래 길. 별이 없는 저녁에 지도를 든 공손오
  hqLost() {
    const p = gloom(); ridge(p, D, 46, 18, 5, -0.2); ridge(p, D, 54, 14, 9, 0.2); earth(p, 54, D, 0.1); for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, 4) * 96, y = 8 + noise(i, 2, 4) * 60; p.line(D, 4, x, y, x + 9, y - 1, 0.7); }
    for (const pts of [[[38, 98], [62, 98], [52, 76], [24, 60], [14, 57], [40, 78]], [[50, 84], [60, 90], [70, 74], [92, 60], [84, 58], [60, 72]]]) p.paint(curve(pts), D, { tone: 0.9, edge: false });
    for (const [x, y, s] of [[16, 60, 0.4], [24, 62, 0.45], [32, 65, 0.5]]) hanMan(p, x, y, s, { back: true, arms: true }); standing(p, 76, 76, 1.1, INK.ginger, { saddle: R });
    hanMan(p, 30, 92, 1.75, { beard: INK.hair, look: 0.8, right: [5.6, -12.6], left: [-1.6, -10.6] }); p.paint(shape([[27, 68], [44, 65], [46, 77], [29, 79]], { round: 0.1 }), C, { tone: 0.8 }).line(A, 2, 30, 74, 43, 69, 1).line(R, 3, 32, 70, 40, 74, 1);
    huo(p, 66, 92, 1.7, { look: -0.8, right: [7, -14] }); return p;
  },
  // 산을 떠나는 사람들. 연지꽃 곁에서 노래하는 여인
  hqSong() {
    const p = dusk(); snowPeaks(p, 48, 4); steppe(p, 48, -0.2); for (const [x, y, s] of [[80, 54, 0.4], [72, 55, 0.45], [64, 57, 0.5], [55, 59, 0.55], [45, 62, 0.6]]) hu(p, x, y, s, { back: true, ink: [X, L, H][Math.floor(x) % 3] }); ox(p, 30, 65, 0.6, L); cart(p, 16, 66, 0.6, { canopy: X });
    for (let i = 0; i < 44; i += 1) { const x = noise(i, 1, 8) * 96, y = 72 + noise(i, 2, 8) * 23; p.paint(limb(x, y, 0.5, x, y + 3, 0.5), V, { tone: 0.3 }).paint(ellipse(x, y, 1.6, 1.3), i % 4 ? R : INK.dawn, { tone: 1 }); }
    woman(p, 34, 92, 1.85, X, { look: 0.8, reach: [8, -16], hair: INK.hair, skin: T, pin: INK.sea }); tears(p, 34, 92, 1.85); hu(p, 14, 92, 0.95, { ink: L, bare: true, look: 0.8 });
    huo(p, 84, 93, 1.5, { back: true }); hu(p, 66, 91, 1.35, { ink: L, felt: L, look: 0.8, pose: 'fold' }); return p;
  },
  // 밤의 천막. 마주 앉은 두 왕과 꺼져 가는 화톳불
  hqFear() {
    const p = room(48, 62, L, 54); for (let k = 0; k < 9; k += 1) p.line(L, 4, 48, -6, -8 + k * 14, 54, 1.2).line(L, 1, -10 + k * 14, 54, 20 + k * 14, 16, 0.8); p.paint(flat(0, 34, SIZE, 5), R, { tone: 0.2, detail: (x) => (Math.floor(x) % 12 < 6 ? 0.8 : -0.4) }); carpet(p, 70, 44, X);
    p.paint(ellipse(48, 74, 11, 4), L, { tone: -0.6 }); fire(p, 48, 76, 0.7); for (const [x, y] of [[40, 77], [48, 79], [56, 77]]) p.paint(ellipse(x, y, 2.4, 1.6), K, { tone: 0.4 });
    hu(p, 22, 80, 1.8, { sit: true, gold: true, ink: R, beard: INK.hair, look: 0.8, right: [6, -13] }); hu(p, 74, 80, 1.8, { sit: true, gold: true, ink: W, felt: W, beard: INK.hair, look: -0.8, skin: J });
    hu(p, 90, 62, 0.8, { arms: true, bare: true, ink: L, look: -0.8 }); return p;
  },
  // 장안의 저잣거리. 묶인 장사꾼들과 소매를 걷은 급암
  hqMarket() {
    const p = day(1.1); house(p, 20, 46, 0.9, { wide: 1.2 }); house(p, 76, 46, 0.9, { wide: 1.2, roof: K }); earth(p, 46, D, 0.2);
    for (const [x, ink] of [[12, R], [78, A]]) { p.paint(shape([[x - 10, 42], [x + 14, 40], [x + 18, 49], [x - 13, 50]], { round: 0.1 }), ink, { tone: 0.5, detail: (a) => (Math.floor(a) % 6 < 3 ? 0.9 : -0.2) }); for (const dx of [-10, 15]) p.paint(limb(x + dx, 48, 0.7, x + dx, 64, 0.7), L); p.paint(flat(x - 9, 58, 22, 3), L, { tone: 0.6 }); for (let k = 0; k < 4; k += 1) p.paint(ellipse(x - 5 + k * 5, 56.6, 2, 1.8), k % 2 ? G : V, { tone: 0.7 }); }
    for (const [x, y, ink] of [[36, 66, V], [48, 64, L], [60, 66, K]]) commoner(p, x, y, 0.95, ink, { pose: 'fold' }); p.line(C, 3, 34, 57, 62, 57, 1.4); hu(p, 70, 64, 0.8, { ink: X, look: -0.8 });
    noble(p, 34, 92, 1.8, K, { trim: W, beard: I, long: 4, skin: J, look: -0.6, left: [-7.4, -16], right: [6, -13] }); huo(p, 74, 92, 1.65, { robe: true, look: -0.8 }); return p;
  },
  // 황문의 마구간. 말의 앞발을 살피는 열네 살 소년
  hqStable() {
    const p = room(70, 26, L, 60); p.paint(flat(60, 8, 26, 24), INK.far, { tone: 1.8 }).paint(flat(72, 8, 2, 24), L, { tone: 0.3 }); for (const x of [4, 34, 56, 92]) p.paint(limb(x, 0, 2, x, 62, 2), L, { tone: 0.7 }); p.paint(flat(0, 44, 56, 4), L, { tone: 0.9 }); earth(p, 60, INK.bamboo, 0);
    for (let i = 0; i < 40; i += 1) { const x = noise(i, 1, 6) * 96, y = 64 + noise(i, 2, 6) * 30; p.line(D, 4, x, y, x + 5, y - 1.4, 0.8); }
    standing(p, 14, 60, 0.9, W, {}); standing(p, 44, 60, 0.9, INK.horse, {}); standing(p, 42, 86, 1.75, INK.terracotta, { saddle: B });
    hu(p, 66, 82, 1.3, { sit: true, bare: true, ink: C, look: -0.8, left: [-7, -7] }); huo(p, 86, 91, 1.65, { robe: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 다 지은 큰 집 앞. 두 팔을 벌린 황제와 북쪽을 보는 장군
  hqMansion() {
    const p = day(); ridge(p, INK.far, 36, 14, 6, 0.2); house(p, 48, 60, 1.75, { wide: 1.35, roof: INK.sea }); house(p, 10, 52, 0.8, { roof: INK.sea }); house(p, 88, 52, 0.8, { roof: INK.sea }); earth(p, 60, K, 0.4);
    p.paint(flat(34, 60, 28, 4), K, { tone: 0.9 }).paint(flat(30, 64, 36, 4), K, { tone: 0.6 }); for (const x of [22, 74]) p.paint(curve([[x - 4, 72], [x - 3, 62], [x, 58], [x + 4, 62], [x + 4, 72]]), K, { tone: 0.6 }).paint(ellipse(x, 59, 3, 3), K, { tone: 0.9 });
    standing(p, 88, 78, 0.95, INK.terracotta, { saddle: B }); emperor(p, 32, 92, 1.75, { look: 0.8, left: [-8, -14], right: [8, -14] }); huo(p, 68, 92, 1.7, { look: 0.8, pose: 'fold' }); return p;
  },
  // 평양의 객사. 마주 무릎을 꿇은 아버지와 아들, 문가의 아이
  hqInn() {
    const p = hallRoom(48, 30, L, 58); p.paint(flat(38, 12, 22, 46), INK.dawn, { tone: 1.2 }).paint(flat(48, 12, 1.6, 46), L, { tone: 0.4 }); willow(p, 44, 56, 0.6); p.paint(flat(36, 10, 26, 3), L, { tone: 0.9 }); for (const x of [36, 60]) p.paint(flat(x, 10, 3, 48), L, { tone: 0.7 });
    commoner(p, 56, 66, 1, A, { skin: F, look: -0.8, right: [3, -13] }); hanMan(p, 14, 66, 1, { arms: true }); hanMan(p, 84, 66, 1, { arms: true }); p.paint(flat(6, 74, 84, 18), D, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.5 : 0.2) });
    noble(p, 28, 82, 1.7, C, { trim: L, cap: L, beard: E, long: 4, sit: true, look: 0.8, skin: T, right: [6.6, -10] }); tears(p, 28, 93, 1.7);
    huo(p, 66, 82, 1.75, { sit: true, helm: false, look: -0.8, left: [-6.4, -9.6] }); p.paint(curve([[84, 88], [84, 80], [89, 77], [94, 80], [94, 88]]), B, { tone: 1 }).paint(curve([[88, 78], [84, 73], [78, 74], [84, 77]]), R, { tone: 0.8 }); return p;
  },
  // 새벽의 북문. 끝이 보이지 않는 말 떼와 손을 잡은 외삼촌과 조카
  hqHorses() {
    const p = dusk(); sun(p, 48, 34, 8); ridge(p, INK.far, 42, 12, 3, 0); steppe(p, 42, 0);
    for (let r = 0; r < 4; r += 1) for (let k = 0; k < 11 - r * 2; k += 1) standing(p, 4 + k * (9 + r * 3) + (r % 2) * 5, 48 + r * 6, 0.32 + r * 0.12, [INK.horse, INK.ginger, B, W, L][(k * 3 + r) % 5]);
    lances(p, [2, 8, 88, 94], 74, 40, 0.9); for (const x of [6, 90]) banner(p, R, x, 26, 40);
    noble(p, 34, 92, 1.8, G, { trim: R, look: 0.8, right: [7.4, -11.4], long: 2 }); huo(p, 64, 92, 1.75, { look: -0.8, left: [-7.4, -11] }); return p;
  },
  // 낭거서산의 꼭대기. 돌과 흙으로 쌓은 제단과 끝없는 북쪽
  hqSummit() {
    const p = day(1.4); p.paint(flat(0, 34, SIZE, 16), INK.far, { tone: 1.2, detail: (x, y) => (Math.floor(y) % 3 === 0 ? 0.8 : -0.1) }); ridge(p, INK.far, 38, 9, 5, 0.1); field(p, 48, INK.bamboo, 0.2); ridge(p, K, 64, 14, 8, 0.2); stones(p, 14, 74, 16, 12, 4); stones(p, 84, 72, 14, 10, 6);
    p.paint(curve([[0, 74], [30, 66], [66, 66], [96, 74], [96, 96], [0, 96]]), K, { tone: -0.1, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.6 }); altar(p, 48, 78, 22, 3, 4); fire(p, 48, 66, 0.6); smoke(p, 50, 52, 0.7, 0.6);
    banner(p, R, 80, 22, 54); hanMan(p, 90, 80, 0.9, { arms: true }); hu(p, 18, 91, 1.55, { ink: D, felt: D, beard: E, look: 0.8, right: [6, -19], skin: U }); huo(p, 66, 94, 1.75, { back: true }); return p;
  },
  // 버려진 고기 수레와 땅바닥에 앉은 굶주린 군사들, 저편의 공놀이
  hqMeat() {
    const p = gloom(); ridge(p, D, 46, 16, 6, 0); earth(p, 46, D, 0); tentAt(p, 80, 56, 1, R, 0.2); tentAt(p, 94, 58, 0.8, R, 0);
    for (const [x, y] of [[12, 58], [24, 56], [34, 59]]) hanMan(p, x, y, 0.6, { bare: true, stride: 1.8 }); p.paint(ellipse(28, 62, 1.8, 1.8), L, { tone: 0.8 }).line(C, 3, 4, 64, 44, 62, 0.8);
    cart(p, 72, 80, 1.3, { paint: L }); for (const [x, y, t] of [[62, 62, -20], [71, 60, 10], [80, 62, 30], [66, 57, 0], [76, 56, -10]]) p.paint(ellipse(x, y, 5.4, 3.6, t), INK.terracotta, { tone: -0.3, detail: (a, b) => (cloud(a, b, 3, 5) > 0.6 ? -1.2 : 0.2) }).paint(limb(x + 4, y - 1, 0.9, x + 8, y - 3, 0.8), C, { tone: 0.7 }); for (const [x, y] of [[60, 50], [70, 47], [78, 50], [85, 52], [66, 52]]) p.paint(ellipse(x, y, 0.7, 0.5), B, { tone: 0.2, edge: false });
    hanMan(p, 16, 84, 1.5, { bare: true, sit: true, beard: INK.hair, skin: U, look: 0.8, right: [3, -9] }); bowl(p, 24, 86, 1.3, INK.terracotta); hanMan(p, 38, 88, 1.35, { bare: true, sit: true, look: -0.8, skin: J }); huo(p, 58, 94, 1.55, { helm: false, look: -0.8, right: [6, -14] }); return p;
  },
  // 비어 있는 군막. 걸린 활과 흰 띠, 북을 안은 아들
  hqLiguang() {
    const p = gloom(); ridge(p, INK.far, 44, 14, 6, -0.4); field(p, 46, INK.bamboo, -0.4); for (const [x, y, s] of [[12, 56, 0.8], [88, 55, 0.7]]) tentAt(p, x, y, s, R, -0.1);
    p.paint(shape([[24, 72], [28, 24], [72, 24], [76, 72]], { round: 0 }), L, { tone: -0.7 }).paint(shape([[18, 26], [50, 8], [82, 26]], { round: 0.1 }), C, { tone: 0.1, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0) }); for (const x of [24, 76]) p.paint(limb(x, 74, 1.4, x, 24, 1.4), L, { tone: 0.8 });
    p.paint(limb(32, 32, 0.8, 68, 32, 0.8), L, { tone: 0.8 }); bowAt(p, 50, 45, 1.4); p.paint(curve([[36, 33], [41, 33], [42, 56], [38, 52], [35, 57]]), W, { tone: 0.6 }).paint(curve([[60, 33], [64, 33], [65, 54], [62, 58], [59, 53]]), W, { tone: 0.5 }); taper(p, 50, 70, 1);
    for (const [x, y] of [[10, 74], [90, 76]]) { hanMan(p, x, y, 1, { plume: W, pose: 'fold' }); tears(p, x, y, 1); }
    hanMan(p, 34, 92, 1.75, { plume: W, look: 0.8, left: [-4, -10], right: [4.6, -10] }); p.paint(ellipse(34, 76, 9, 8), R, { tone: 0.4 }).paint(ellipse(34, 75, 7.4, 6), C, { tone: 0.7 }); tears(p, 34, 92, 1.75); huo(p, 74, 92, 1.65, { helm: false, look: -0.8 }); return p;
  },
  // 위청의 조용한 문 앞. 참새가 내려앉은 마당과 마주 앉은 두 사람
  hqGate() {
    const p = day(); house(p, 76, 40, 0.8, { wide: 1.3, roof: INK.sea }); for (const [x, y] of [[58, 48], [68, 47], [78, 48], [88, 47]]) cart(p, x, y, 0.4, { canopy: R }); p.paint(flat(0, 50, SIZE, 12), D, { tone: 0.2 }).paint(flat(0, 48, SIZE, 3), I, { tone: 0.6, detail: tile }); house(p, 24, 62, 1.2, { roof: L });
    earth(p, 62, D, 0.2); willow(p, 90, 74, 0.9); for (const [x, y] of [[40, 76], [47, 80], [53, 74], [60, 79], [44, 86], [56, 87], [34, 82]]) p.paint(ellipse(x, y, 1.9, 1.4), L, { tone: 0.5 }).paint(ellipse(x + 1.6, y - 1.2, 1, 0.9), L, { tone: 0.8 }).line(L, 1, x - 1.6, y, x - 3.4, y - 0.8, 0.7).line(G, 3, x + 2.4, y - 1.2, x + 3.2, y - 1, 0.5);
    p.paint(flat(6, 80, 28, 3), L, { tone: 0.8 }); noble(p, 20, 80, 1.75, K, { trim: R, sit: true, look: 0.8, long: 3, beard: I }); noble(p, 76, 82, 1.7, L, { trim: C, sit: true, look: -0.8, cap: L, left: [-6.4, -9] }); return p;
  },
  // 감천궁의 사냥터. 주인 없는 말과 떨어진 활, 사슴이 없는 숲
  hqDeer() {
    const p = dusk(); ridge(p, INK.far, 42, 18, 5, -0.2); house(p, 78, 44, 0.7, { roof: INK.sea, tone: -0.2 }); field(p, 44, INK.bamboo, -0.4); woods(p, [[8, 58, 1.2], [24, 54, 0.9], [90, 60, 1.1]], -0.5);
    standing(p, 26, 82, 1.5, INK.ginger, { saddle: L }); p.line(L, 4, 42, 60, 48, 84, 1.2); bowAt(p, 56, 86, 1.1); for (const [x, y, d] of [[60, 92, 9], [66, 88, 8]]) arrowAt(p, x, y, x + d, y - 2, 1); p.paint(curve([[44, 90], [50, 87], [56, 91], [50, 94]]), W, { tone: 0.6 });
    for (const [x, y] of [[62, 64], [72, 63]]) hanMan(p, x, y, 0.75, { back: true }); huo(p, 84, 92, 1.65, { robe: true, back: true, ink: B }); return p;
  },
  // 촛불 아래에서 글을 고쳐 쓰는 아우와 창가에 선 형
  hqMemorial() {
    const p = hallRoom(34, 62, L, 58); p.paint(flat(58, 10, 28, 30), N, { tone: 0.6 }); moon(p, 76, 20, 4.6); for (const x of [64, 72, 80]) p.paint(flat(x, 10, 1.4, 30), L, { tone: 0.6 }); p.paint(flat(56, 38, 32, 3), L, { tone: 0.9 }); p.paint(flat(14, 14, 32, 28), C, { tone: 0.2 }); for (const [x, y, w] of [[23, 25, 8], [37, 27, 8], [30, 19, 10]]) p.paint(shape([[x - w, 39], [x, y], [x + w, 39]], { round: 0.2 }), I, { tone: 0.6 }).paint(shape([[x - 2.6, y + 5], [x, y], [x + 2.6, y + 5], [x, y + 3.6]], { round: 0.1 }), W, { tone: 0.8 });
    huo(p, 76, 86, 1.75, { robe: true, look: -0.8, pose: 'fold' }); noble(p, 34, 78, 1.45, A, { trim: C, beard: null, sit: true, look: -0.4, right: [4, -9] }); desk(p, 36, 82, 24); slip(p, 24, 76, 20, 7); taper(p, 54, 82, 1.1); p.paint(limb(43, 72, 0.6, 39, 79, 0.5), L, { tone: 0.8 }); rolled(p, 16, 81, 0.6); return p;
  },
  // 무릉의 가을. 기련산을 닮은 돌무덤과 검은 갑옷의 긴 줄, 돌말을 새기는 석공
  hqTomb() {
    const p = sky(I, (y) => 1.2 + y / 40); ridge(p, INK.far, 50, 8, 5, 0); field(p, 50, INK.bamboo, -0.3);
    p.paint(shape([[20, 62], [32, 36], [38, 42], [48, 16], [58, 32], [64, 24], [78, 46], [88, 62]], { round: 0.1 }), K, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 }); for (const [x, y] of [[48, 18], [64, 26], [32, 38]]) p.paint(shape([[x, y - 3], [x + 5, y + 6], [x + 1, y + 4], [x - 2, y + 8], [x - 5, y + 6]], { round: 0.2 }), W, { tone: 0.7 }); stones(p, 30, 62, 10, 8, 4); stones(p, 70, 63, 12, 9, 8); for (const [x, y, s] of [[40, 50, 0.4], [54, 48, 0.4], [68, 52, 0.45]]) pine(p, x, y, s);
    for (let k = 0; k < 12; k += 1) hanMan(p, 2 + k * 8.4, 68 + Math.abs(k - 6) * 0.3, 0.55, { dark: true, arms: true, plume: W });
    // 흉노 군사를 밟고 선 돌말
    const a = at(40, 90, 1.5); standing(p, 40, 88, 1.55, K, { mane: K, tone: 0.5 }); p.paint(curve([a(-9, 1), a(-8, -4), a(-2, -5.4), a(4, -4), a(9, -2), a(9, 1)]), K, { tone: 0.1, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 1.6 }).paint(ellipse(...a(9, -3), 2.6 * 1.5, 2.2 * 1.5), K, { tone: 0.5 }); p.paint(flat(22, 90, 42, 5), K, { tone: 0.2 });
    noble(p, 80, 92, 1.55, D, { trim: L, cap: null, beard: I, long: 3, look: -0.8, left: [-8, -14], skin: J }); p.paint(limb(66, 70, 0.8, 71, 76, 0.8), S, { tone: 1.2 }).paint(limb(88, 72, 0.8, 93, 64, 0.8), L, { tone: 0.8 }).paint(flat(90, 60, 6, 4), I, { tone: 0.7 }); return p;
  },
};
