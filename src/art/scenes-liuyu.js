import { at, beads, chinBeard, commoner, earth, lampTree, room, rushes, trimmed } from './scenes-guanyiwu.js';
import { INK } from './palette.js';
import { fallen, gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, flakes, glitter, ridge, starry, waves } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { field, sun, woods } from './scenes-hellas.js';
import { arrowAt, bowAt, day, hallRoom, house, hu, lances, tile, woman } from './scenes-huoqubing.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar, junk, lattice, pot, straw, wagon } from './scenes-qijiguang.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { paper, smoke, stones, tears } from './scenes-timur.js';
import { bareTree, bench, boat, bowl, desk, elder, lantern, moon, mound, slab, taper, tentAt } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 유유 편의 배경. 젖을 나눈 이모, 말뚝에 묶인 짚신 장수, 병풍 뒤의 격문, 달아나며 쓴 일기, 하늘을 가리킨 손, 다락 수레의 장강, 휘장 뒤의 정오, 봉한 편지,
// 떠내려간 배, 붉은 종이, 침상 앞에서 밥 짓는 공제, 칡 등롱은 『송서』와 『자치통감』에 나온 장면이고, 약 찧는 아이들은 『남사』의 전설이다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 사람을 죽인 자리는 그 순간을 그리지 않고, 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, Q = INK.bamboo;
const M = INK.beifu, Z = INK.wudou, H = INK.huanchu, O = INK.tuoba, X = INK.yan;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const planks = (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : (cloud(x * 0.3, y * 2, 6, 3) - 0.5) * 0.8);
const brick = (x, y) => (Math.floor(y) % 4 === 0 || Math.floor(x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? -1 : 0.2);

// ---- 사람

// 유유. 가난할 때는 삼베옷에 상투, 장수일 때는 깃 단 쇠투구, 늙어서는 검은 관
const yu = (p, x, y, s, { look = 0.8, poor = false, helm = false, old = false, crown = false, ink = poor ? D : crown ? R : M, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s), hair = old ? E : INK.hair;
  person(p, x, y, s, ink, { hat: hair, skin: T, robe: !poor && !helm, legs: poor ? C : L, tone: 0.5, look, ...more, wear: () => {
    if (more.back) return;
    if (helm) { p.paint(flat(...a(-3.2, -15.6), 6.4 * s, 7 * s), I, { tone: 0.7, detail: (u, v) => (Math.floor((v - yy) / s * 1.2 + 60) % 2 === 0 ? -0.8 : 0.5) }); for (const d of [-2.4, 2.4]) p.paint(limb(...a(d, -17), 0.6 * s, ...a(d, -15), 0.6 * s), L, { tone: 0.8 }); }
    else trimmed(p, x, yy, s, poor ? L : crown ? B : W)();
    p.paint(limb(...a(-3.6, -9), 0.7 * s, ...a(3.6, -9), 0.7 * s), poor ? L : B, { tone: 0.6 });
  } });
  if (!more.back && !more.young) chinBeard(p, x, yy, s, hair, old ? 2.4 : 0.8);
  if (helm) p.paint(curve([a(0, -28), a(-3, -32), a(-8, -32), a(-11, -27), a(-6, -28.6)]), R, { tone: 0.9 }).paint(curve([a(-4.2, -20), a(-4, -25), a(0, -28.4), a(4, -25), a(4.2, -20), a(3, -22.6), a(0, -23.4), a(-3, -22.6)]), I, { tone: 0.9 }).paint(limb(...a(-3.8, -23), 0.5 * s, ...a(3.8, -23), 0.5 * s), G, { tone: 1 });
  else if (crown) { p.paint(flat(...a(-3.4, -29), 6.8 * s, 5.6 * s), B, { tone: 1 }); beads(p, x, yy, s, B, Y); }
  else if (poor) p.paint(ellipse(...a(0, -26.8), 1.6 * s, 1.5 * s), hair, { tone: 0.6 }).paint(limb(...a(-3.6, -23.4), 0.6 * s, ...a(3.6, -23.4), 0.6 * s), D, { tone: 0.8 });
  else p.paint(curve([a(-4, -23), a(-3.4, -28), a(-1, -30), a(3, -29.4), a(4, -23), a(0, -24)]), B, { tone: 1.1 });
};
// 북부군 군사. 가죽끈으로 앞뒤 판을 이은 갑옷과 쇠모자
export const bei = (p, x, y, s, { ink = M, arms = 'spear', plume = null, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: INK.hair, skin: T, robe: false, legs: C, spear: arms === 'spear', ...more, wear: () => { if (!more.back) p.paint(flat(...a(-3, -15.4), 6 * s, 5.8 * s), L, { tone: 0.7, detail: (u, v) => (Math.floor((v - yy) / s + 60) % 2 === 0 ? -0.8 : 0.4) }).paint(limb(...a(-3.4, -8.8), 0.6 * s, ...a(3.4, -8.8), 0.6 * s), B, { tone: 0.8 }); } });
  p.paint(curve([a(-4.2, -20.6), a(-4, -24.8), a(0, -28), a(4, -24.8), a(4.2, -20.6), a(0, -23.2)]), I, { tone: 0.8 }).paint(ellipse(...a(0, -28.4), 0.9 * s, 1.1 * s), plume ?? ink, { tone: 1.2 });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
const ranks = (p, xs, y, s, more = {}) => xs.forEach((x, i) => bei(p, x, y + (i % 2) * 1.4 * s, s, more));
// 검은 옻칠 갓을 쓰고 소매가 넓은 옷을 입은 이름난 집안 사람
const lord = (p, x, y, s, ink, { beard = INK.hair, long = 1.8, hatless = false, trim = W, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin: F, robe: true, tone: 0.5, ...more, wear: () => { if (more.back) return; trimmed(p, x, yy, s, trim)(); p.paint(limb(...a(-3.6, -10), 0.8 * s, ...a(3.6, -10), 0.8 * s), trim, { tone: 0.5 }).paint(limb(...a(0.4, -9.6), 0.6 * s, ...a(0.8, -4), 0.8 * s), trim, { tone: 0.6 }); } });
  if (!more.back && !more.sit) for (const side of [-1, 1]) p.paint(curve([a(side * 3.6, -12), a(side * 6.4, -9), a(side * 6.8, -3.6), a(side * 4.4, -4.4), a(side * 3.4, -8)]), ink, { tone: side < 0 ? 0.6 : 0 });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  if (!hatless) p.paint(curve([a(-4, -22.8), a(-3.6, -28.4), a(3.4, -29.2), a(4, -22.8), a(0, -24)]), B, { tone: 1.2, detail: (u) => (Math.floor((u - x) / s * 2 + 80) % 3 === 0 ? -0.6 : 0.3) });
  else p.paint(ellipse(...a(0, -27), 1.7 * s, 1.5 * s), beard ?? INK.hair, { tone: 0.6 });
};
// 살굿빛 두건을 맨 오두미도 신도
const dao = (p, x, y, s, { arms = 'sword', ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); commoner(p, x, y, s, Z, { legs: L, ...more });
  p.paint(curve([a(-4, -22.6), a(-3.4, -26.6), a(0, -28), a(3.4, -26.6), a(4, -22.6), a(0, -23.8)]), Z, { tone: 0.9 }).paint(curve([a(-3.4, -23), a(-7, -21), a(-8, -17), a(-5, -19)]), Z, { tone: 0.5 });
  if (arms === 'sword') saber(p, ...a(5, -9), ...a(9, -25), s); if (arms === 'spear') lances(p, [x + 6 * s], y, 32 * s, s);
};
const lady = (p, x, y, s, ink, more = {}) => woman(p, x, y, s, ink, more);

// ---- 물건

const sandals = (p, x, y, s) => { for (const d of [-1.6, 1.6]) p.paint(ellipse(x + d * s, y, 1.2 * s, 2.4 * s), D, { tone: 0.8, detail: (u, v) => (Math.floor(v * 2) % 2 ? -0.6 : 0.4) }).line(L, 2, x + (d - 0.8) * s, y - 0.4 * s, x + (d + 0.8) * s, y - 0.4 * s, 0.5 * s); };
const boughs = (p, y, n, seed) => { for (let i = 0; i < n; i += 1) rushes(p, noise(i, seed, 2) * 96, y + noise(i, seed, 5) * 8, 4, Q, 1.1); };
// 물가에 줄지어 박은 말뚝
const stakes = (p, y, n = 14, h = 15) => { for (let i = 0; i < n; i += 1) { const x = 2 + i * (92 / (n - 1)); const top = y - h - noise(i, 3, 9) * 3; p.paint(shape([[x - 1.8, y], [x - 1.8, top + 3], [x, top], [x + 1.8, top + 3], [x + 1.8, y]], { round: 0.1 }), L, { tone: 0.5, detail: planks }); } p.paint(limb(0, y - h * 0.6, 0.8, 96, y - h * 0.55, 0.8), L, { tone: 0.9 }); };
// 여러 층 다락이 있는 큰 싸움배
export const tower = (p, x, y, s, ink = Z, tone = 0) => {
  const a = at(x, y, s);
  p.paint(curve([a(-22, -8), a(-17, 3), a(17, 3), a(23, -9), a(14, -5), a(-14, -4)]), L, { tone: tone + 0.3, detail: planks });
  for (const [w, top, h] of [[14, -15, 10], [11, -23, 8], [7.6, -30, 7]]) { p.paint(flat(...a(-w, top), w * 2 * s, h * s), L, { tone: tone + 0.7, detail: (u) => (Math.floor((u - x) / s + 80) % 5 === 0 ? -1.4 : 0.1) }).paint(limb(...a(-w - 1.4, top), 0.8 * s, ...a(w + 1.4, top), 0.8 * s), ink, { tone: tone + 0.8 }); }
  flagAt(p, ...a(0, -46), 16 * s, ink, null, s * 0.7); for (let i = -3; i <= 3; i += 1) p.paint(limb(...a(i * 5, 1), 0.4 * s, ...a(i * 5 - 4, 8), 0.5 * s), L, { tone: 0.8 });
};
const wall = (p, y, h, { tone = 0, from = 0, to = SIZE } = {}) => { p.paint(flat(from, y, to - from, h), INK.adobe, { tone: tone + 0.2, detail: (u, v) => (Math.floor(v) % 6 === 0 ? -0.8 : 0) + (cloud(u, v, 8, 4) - 0.5) }); for (let x = from; x < to - 3; x += 8) p.paint(flat(x, y - 4, 5, 5), INK.adobe, { tone: tone + 0.5 }); };
const curtain = (p, x, y, w, h, ink = R, tone = 0) => p.paint(shape([[x, y], [x + w, y], [x + w + 1, y + h], [x - 1, y + h]], { round: 0 }), ink, { tone: tone + 0.3, detail: (u) => Math.sin(u * 1.3) * 0.9 });
const bed = (p, x, y, w) => { p.paint(flat(x, y, w, 5), L, { tone: 0.7 }); for (const d of [1, w - 4]) p.paint(flat(x + d, y + 5, 3, 7), L, { tone: 0 }); p.paint(flat(x + 1, y - 3, w - 2, 3.4), C, { tone: 0.5 }); };
export const board = (p, x, y, s) => { p.paint(shape([[x - 9 * s, y], [x - 6 * s, y - 6 * s], [x + 9 * s, y - 6 * s], [x + 7 * s, y]], { round: 0 }), L, { tone: 0.8 }); for (const [dx, dy, ink] of [[-3, -3, B], [0, -4, W], [3, -2.4, B], [5, -4, B]]) p.paint(ellipse(x + dx * s, y + dy * s, 1 * s, 0.7 * s), ink, { tone: 0.8 }); };
const seal = (p, x, y, s) => p.paint(flat(x - 3 * s, y - 3 * s, 6 * s, 3 * s), INK.jade ?? V, { tone: 1.2 }).paint(ellipse(x, y - 4 * s, 2 * s, 1.6 * s), INK.jade ?? V, { tone: 1.6 }).paint(limb(x + 2 * s, y - 3 * s, 0.6 * s, x + 7 * s, y + 1 * s, 0.6 * s), R, { tone: 0.8 });
const feathers = (p, x, y, h) => { p.paint(limb(x, y, 0.8, x, y - h, 0.8), L, { tone: 0.8 }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(x, y - h + i * 3.4, 3.2 - i * 0.2, 2.2), W, { tone: 1.2 - i * 0.2 }); };

export const LIUYU = {
  // 363년 봄밤, 경구의 오두막. 아이를 내려놓은 아버지와 젖먹이를 안고 달려온 이모
  lyBirth() {
    const p = room(28, 42, L, 60); lattice(p, 62, 14, 20, 22, N); moon(p, 74, 22, 3.6); p.paint(flat(4, 12, 34, 2), L, { tone: 0.6 }); for (const x of [8, 15, 22]) sandals(p, x, 18, 1);
    bed(p, 4, 66, 30); p.paint(curve([[7, 63], [9, 58], [18, 57], [30, 60], [32, 64]]), C, { tone: 0.7 }); taper(p, 42, 62, 1); bench(p, 42, 62, 6);
    lord(p, 40, 92, 1.55, D, { hatless: true, look: 0.8, right: [6.4, -12] }); lady(p, 70, 91, 1.7, INK.jujube, { look: -0.8, reach: null });
    const a = at(70, 91, 1.7); p.paint(curve([a(-6, -13), a(-2, -16), a(4, -14.4), a(5, -11), a(-1, -9)]), C, { tone: 0.9 }).paint(ellipse(...a(-4.4, -14), 1.7 * 1.5, 1.7 * 1.5), F, { tone: 0.8 }).paint(ellipse(...a(-4.8, -15.4), 2, 1.2), INK.hair, { tone: 0.4 });
    basket(p, 54, 92, 1.1); p.paint(ellipse(54, 86, 4.6, 2.6), C, { tone: 1 }).paint(ellipse(52, 84.4, 2, 1.8), F, { tone: 0.9 }); p.paint(curve([[88, 0], [96, 0], [96, 60], [88, 60]]), N, { tone: 0.4 }); return p;
  },
  // 말뚝에 묶인 짚신 장수와 돈 꾸러미를 내미는 왕밀
  lyDebt() {
    const p = day(); ridge(p, INK.far, 40, 8, 9, 0.3); house(p, 22, 58, 1.05, { roof: I }); house(p, 78, 56, 0.9, { roof: L }); earth(p, 58, D, -0.1); willow(p, 52, 60, 0.7);
    p.paint(limb(28, 94, 2.2, 28, 42, 2), L, { tone: 0.6, detail: planks }); yu(p, 32, 91, 1.65, { poor: true, look: 0.8, left: [-3, -11], right: [-2, -9] });
    for (const y of [68, 73, 78]) p.paint(limb(26, y, 0.9, 39, y + 1.4, 0.9), D, { tone: 1.2 }); lord(p, 64, 92, 1.65, INK.sui, { look: -0.8, left: [-7, -13], pose: 'open' });
    for (let i = 0; i < 6; i += 1) p.paint(ellipse(50 + i * 0.7, 72 + i * 1.7, 1.7, 1.2), G, { tone: i % 2 ? 1.2 : 0.4 }); bei(p, 86, 90, 1.35, { ink: INK.jujube, look: -0.8 }); commoner(p, 9, 88, 1.15, V, { look: 0.8, pose: 'point' }); sandals(p, 46, 92, 1.3); sandals(p, 14, 94, 1.1); return p;
  },
  // 새섬의 갈대밭. 절구에 약을 찧는 푸른 옷의 아이들과 물속으로 사라지는 큰 뱀
  lySnake() {
    const p = dusk(); sun(p, 76, 24, 6); ridge(p, INK.far, 44, 6, 3, -0.4); waves(p, A, 44, -0.1); glitter(p, 76, 46); earth(p, 60, V, -0.5);
    const pts = [[4, 58], [14, 50], [24, 56], [34, 49], [44, 54], [54, 47], [62, 50]]; pts.slice(1).forEach((q, i) => p.paint(limb(...pts[i], 3.6 - i * 0.1, ...q, 3.5 - i * 0.1), Q, { tone: 0.6, detail: (u, v) => (Math.floor(u + v) % 4 === 0 ? -1 : 0.3) })); p.paint(ellipse(66, 48, 4.6, 3.2), Q, { tone: 0.9 }).paint(ellipse(67.6, 47, 0.8, 0.8), B, { tone: 0 }).line(R, 2, 70, 49, 75, 50, 0.8); arrowAt(p, 20, 44, 27, 52, 1.1);
    boughs(p, 62, 9, 4); for (const [x, y, s, look] of [[58, 88, 1.1, -0.8], [38, 90, 1.15, 0.8], [76, 91, 1.05, -0.8]]) { commoner(p, x, y, s, A, { skin: F, legs: A, look, ...(x === 38 ? { right: [5, -14] } : x === 58 ? { left: [-5, -15] } : { pose: 'open' }) }); for (const d of [-2.6, 2.6]) p.paint(ellipse(x + d * s, y - 26 * s, 1.4 * s, 1.3 * s), INK.hair, { tone: 0.6 }); }
    p.paint(curve([[42, 80], [54, 80], [52, 90], [44, 90]]), K, { tone: 0.7 }).paint(ellipse(48, 80, 6, 1.8), V, { tone: 0.4 }).paint(limb(48, 60, 1.2, 48, 80, 1.8), L, { tone: 0.8 }); yu(p, 13, 93, 1.5, { poor: true, look: 0.8 }); bowAt(p, 23, 74, 1.4); boughs(p, 97, 5, 7); return p;
  },
  // 약탈당한 마을 길. 다른 군대는 솥과 닭을 지고 가고, 유유는 바가지의 물을 받는다
  lyPlunder() {
    const p = gloom(); ridge(p, INK.far, 38, 9, 6, -0.4); house(p, 74, 54, 1, { roof: L, tone: -0.4 }); smoke(p, 84, 34, 1.1); fire(p, 88, 52, 0.6); house(p, 18, 55, 0.9, { roof: L }); earth(p, 56, L, 0);
    ranks(p, [58, 68, 80], 66, 0.75, { ink: INK.jujube, back: true }); pot(p, 62, 56, 0.5); basket(p, 75, 58, 0.8); lady(p, 28, 92, 1.6, INK.jujube, { look: 0.8 }); elder(p, 11, 90, 1.4, D, { look: 0.8, pose: 'fold' });
    yu(p, 58, 92, 1.75, { helm: true, look: -0.8, left: [-7, -13] }); p.paint(curve([[38, 68], [49, 67], [47, 74], [40, 74]]), L, { tone: 0.9 }).paint(ellipse(43.6, 68, 5.4, 1.6), A, { tone: 1.4 });
    bei(p, 84, 92, 1.5, { look: -0.8, arms: null, pose: 'open' }); p.paint(ellipse(74, 76, 4, 3), W, { tone: 0.8 }).paint(ellipse(70.6, 73, 1.6, 1.8), W, { tone: 1 }).paint(ellipse(70.4, 71, 1, 0.8), R, { tone: 1 }).line(Y, 3, 68, 73, 69.4, 73.4, 0.8); return p;
  },
  // 402년, 유뢰지의 군막. 항복 문서를 앞에 두고 앉은 늙은 장수와 돌아서는 젊은 두 사람
  lyLaozhi() {
    const p = room(26, 40, INK.jujube, 60); curtain(p, 0, 0, 22, 60, M, -0.4); curtain(p, 74, 0, 22, 60, M, -0.4); lances(p, [30, 35, 62, 67], 60, 38, 1); banner(p, M, 48, 6, 40);
    desk(p, 34, 74, 18); scrollText(p, 24, 66, 16, 9, 3); seal(p, 45, 74, 0.9); bei(p, 33, 78, 1.6, { sit: true, arms: null, plume: R, pose: 'hip', look: -0.6 }); chinBeard(p, 33, 88, 1.6, E, 2); desk(p, 34, 78, 18); scrollText(p, 24, 74, 14, 7, 3);
    yu(p, 66, 92, 1.75, { helm: true, look: 0.8 }); bei(p, 84, 93, 1.55, { arms: 'sword', look: -0.8 }); taper(p, 49, 78, 1); return p;
  },
  // 환현의 잔치. 그림과 글씨가 걸린 방, 잔을 든 환현, 발 뒤에서 살펴보는 부인
  lyTiger() {
    const p = hallRoom(48, 34, H, 60); for (const [x, w] of [[14, 13], [30, 13]]) { p.paint(flat(x, 10, w, 28), C, { tone: 0.6 }); for (const [dx, w, h, t] of [[8, 4.6, 9, 0.7], [4, 3.6, 14, -0.1]]) p.paint(shape([[x + dx - w, 34], [x + dx - w * 0.4, 34 - h * 0.7], [x + dx, 34 - h], [x + dx + w * 0.5, 34 - h * 0.6], [x + dx + w, 34]], { round: 0.4 }), INK.far, { tone: t }); p.line(V, 1, x + 1.4, 35, x + 11.6, 35, 1); } scrollText(p, 47, 10, 14, 28, 5);
    p.paint(flat(68, 8, 22, 50), INK.dawn, { tone: 1 }); lady(p, 79, 62, 1.35, R, { look: -0.8 }); p.paint(flat(68, 8, 22, 50), Q, { tone: 0.7, detail: () => 0, clip: (u, v) => Math.floor(v) % 3 === 0 });
    lampTree(p, 62, 62, 22); lord(p, 30, 86, 1.75, H, { sit: true, trim: Y, look: 0.8, right: [6.4, -13], left: [-4, -9] }); desk(p, 34, 88, 17); bowl(p, 26, 87, 1.2, G); jar(p, 44, 88, 0.6, V); yu(p, 72, 88, 1.7, { sit: true, look: -0.8, left: [-5, -12] }); bowl(p, 63, 80, 1, G); return p;
  },
  // 경구로 돌아가는 배. 물에 비친 달, 노 젓는 단빙지와 마주 앉은 두 사람
  lyBoat() {
    const p = starry(); moon(p, 70, 18, 5.4); ridge(p, N, 42, 11, 8, 0.6); waves(p, A, 42, -0.9); glitter(p, 70, 44); for (const [x, s] of [[12, 0.4], [28, 0.3]]) junk(p, x, 48, s, { ink: C });
    p.paint(curve([[4, 74], [14, 88], [78, 88], [94, 70], [80, 77], [18, 79]]), L, { tone: 0.5, detail: planks }); p.paint(curve([[36, 62], [44, 48], [64, 48], [72, 62], [72, 76], [36, 76]]), Q, { tone: 0, detail: (u, v) => (Math.floor(u + v) % 5 === 0 ? -0.9 : 0.1) }).paint(curve([[41, 64], [47, 54], [61, 54], [67, 64], [67, 76], [41, 76]]), B, { tone: 0.4 }); lantern(p, 54, 58, 0.8);
    yu(p, 47, 78, 1.25, { sit: true, look: 0.8, ink: D }); lord(p, 62, 78, 1.2, M, { sit: true, look: -0.8, hatless: true, beard: null }); commoner(p, 84, 78, 1.4, V, { look: -0.8, left: [-6, -11], right: [-2, -9] }); p.paint(limb(72, 56, 0.9, 90, 94, 0.9), L, { tone: 0.9 }).paint(ellipse(91, 95, 2.4, 4), L, { tone: 0.7 }); waves(p, A, 90, -0.6); return p;
  },
  // 병풍 뒤에서 격문을 쓰는 하무기와 등잔대에 올라선 어머니
  lyScreen() {
    const p = room(56, 38, N, 60); for (let i = 0; i < 4; i += 1) { const x = 30 + i * 16; p.paint(flat(x, 28 + (i % 2) * 2, 15, 38), D, { tone: 0.5 - (i % 2) * 0.4 }).paint(flat(x, 28 + (i % 2) * 2, 15, 38), L, { tone: 0.6, detail: () => 0, clip: (u, v) => u < x + 1.2 || u > x + 13.8 || v < 30 + (i % 2) * 2 || v > 64 }); }
    for (const [x, y] of [[36, 48], [54, 42], [70, 50], [84, 40]]) p.paint(limb(x - 3, y + 10, 0.5, x + 2, y, 0.4), V, { tone: 0.2 }).paint(ellipse(x + 2, y, 2, 1.4), INK.jujube, { tone: 0.6 });
    p.paint(flat(6, 76, 18, 3), L, { tone: 0.8 }).paint(flat(8, 79, 3, 12), L, { tone: 0.2 }).paint(flat(19, 79, 3, 12), L, { tone: 0.2 }); lady(p, 15, 77, 1.6, INK.jujube, { hair: E, look: 0.8 }); tears(p, 15, 77, 1.6); taper(p, 28, 90, 1.1);
    bed(p, 40, 84, 50); lord(p, 66, 80, 1.65, M, { sit: true, beard: null, hatless: true, look: -0.2, right: [3, -9], left: [-3, -8.6] }); desk(p, 62, 80, 17); scrollText(p, 50, 73, 18, 8, 5); taper(p, 77, 80, 1); p.line(B, 1, 68, 68, 65, 76, 1); return p;
  },
  // 죽리의 아침. 천칠백 명 앞에서 격문을 든 유유와 갑옷을 나누는 맹창
  lyOath() {
    const p = dusk(); sun(p, 50, 30, 8); ridge(p, INK.far, 42, 12, 4, -0.2); field(p, 48, V, -0.4); for (let i = 0; i < 9; i += 1) { p.paint(limb(i * 12 + 2, 50, 0.8, i * 12 + 4, 10, 0.6), Q, { tone: 0.3 }); for (let k = 0; k < 4; k += 1) p.paint(ellipse(i * 12 + 5 + (k % 2) * 4 - 2, 12 + k * 7, 3.6, 1.2), V, { tone: 0.3 }); }
    ranks(p, [6, 15, 24, 33, 63, 72, 81, 90], 60, 0.62); ranks(p, [10, 21, 32, 64, 76, 88], 71, 0.78); flagAt(p, 40, 20, 46, M, W, 1.1);
    yu(p, 48, 93, 1.85, { helm: true, look: 0, right: [6.4, -21] }); scrollText(p, 52, 44, 15, 11, 4); lord(p, 78, 93, 1.45, D, { look: -0.8, beard: null }); p.paint(flat(62, 86, 11, 7), L, { tone: 0.6 }).paint(ellipse(67, 85, 5, 2.4), I, { tone: 0.9 }); bei(p, 18, 94, 1.5, { look: 0.8 }); return p;
  },
  // 달아나는 배에서 붓을 놓지 않는 환현. 뒤로 불타는 서울
  lyFlight() {
    const p = gloom(); wall(p, 34, 12, { tone: -0.8 }); for (const [x, s] of [[14, 0.7], [42, 0.9], [76, 0.7]]) { fire(p, x, 34, s); smoke(p, x + 3, 28, s * 1.1); } waves(p, A, 46, -0.6); for (const [x, y] of [[16, 56], [82, 54]]) tower(p, x, y, 0.34, H);
    p.paint(curve([[0, 74], [10, 90], [84, 90], [96, 72], [84, 79], [14, 80]]), L, { tone: 0.5, detail: planks }); p.paint(flat(20, 40, 52, 2.6), H, { tone: 0.8 }); for (const x of [22, 70]) p.paint(limb(x, 80, 1, x, 41, 1), L, { tone: 0.7 }); curtain(p, 21, 42, 8, 34, H); curtain(p, 63, 42, 8, 34, H);
    lord(p, 46, 74, 1.7, H, { sit: true, trim: Y, look: -0.3, right: [3, -8.6] }); desk(p, 46, 78, 17); scrollText(p, 34, 71, 20, 8, 6); paper(p, 61, 76, 8, 6); p.line(B, 1, 51, 66, 48, 74, 1); bei(p, 84, 81, 1.2, { ink: H, look: -0.8, arms: null, pose: 'point' }); bei(p, 10, 82, 1.1, { ink: H, look: 0.8 }); waves(p, A, 91, -0.4); return p;
  },
  // 조회의 마당. 옥새 끈을 묻는 유의, 떠는 왕밀, 그 앞을 막아선 유유
  lyRepaid() {
    const p = hallRoom(48, 30, INK.jujube, 56); p.paint(flat(38, 12, 20, 34), Y, { tone: 0.4 }); lampTree(p, 22, 58, 26); lampTree(p, 76, 58, 26);
    for (const [x, ink] of [[8, INK.sui], [18, V], [80, INK.sui], [90, V]]) lord(p, x, 70, 0.95, ink, { look: x < 48 ? 0.8 : -0.8 }); lord(p, 20, 92, 1.65, R, { look: 0.8, right: [8.6, -14.4], beard: INK.hair, long: 0.6 }); yu(p, 50, 93, 1.8, { look: -0.8, pose: 'open' }); lord(p, 78, 91, 1.55, INK.sui, { look: -0.8, pose: 'fold' }); seal(p, 32, 93, 0.9); return p;
  },
  // 대현 고개를 넘어 하늘을 가리키는 유유. 아래는 익은 보리밭
  lyDaxian() {
    const p = day(1.6); for (const [x, y] of [[20, 16], [66, 12]]) p.paint(ellipse(x, y, 11, 3.4), W, { tone: 1.2 }).paint(ellipse(x + 6, y - 2, 6, 3), W, { tone: 1.6 }); ridge(p, INK.far, 44, 8, 11, 0.4); field(p, 46, Y, -0.3); for (let i = 0; i < 40; i += 1) p.line(Y, 3, noise(i, 1, 3) * 96, 58 + noise(i, 2, 3) * 8, noise(i, 1, 3) * 96 + 0.4, 54 + noise(i, 2, 3) * 8, 0.8);
    p.paint(shape([[0, 24], [14, 34], [24, 58], [30, 96], [0, 96]], { round: 0.2 }), K, { tone: -0.2, detail: (u, v) => (cloud(u, v, 6, 8) - 0.5) * 2.4 }).paint(shape([[96, 30], [84, 42], [78, 66], [76, 96], [96, 96]], { round: 0.2 }), K, { tone: -0.4, detail: (u, v) => (cloud(u, v, 6, 5) - 0.5) * 2.4 }); earth(p, 78, D, -0.1);
    ranks(p, [34, 40, 46], 72, 0.55, { back: true }); wagon(p, 66, 74, 0.5); yu(p, 46, 93, 1.85, { helm: true, look: 0.2, right: [4.6, -30], stride: 1.2 }); lord(p, 72, 93, 1.45, V, { look: -0.8, left: [-3, -11] }); return p;
  },
  // 후진의 사신에게 소리치는 유유와 밥그릇을 든 채 달려온 유목지
  lyEnvoy() {
    const p = room(50, 38, L, 58); p.paint(shape([[0, 0], [96, 0], [96, 16], [48, 6], [0, 16]], { round: 0 }), M, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0.1) }); lances(p, [10, 15, 82, 87], 58, 34, 1); p.paint(flat(36, 16, 26, 26), C, { tone: 0.6 }); p.line(A, 1, 38, 24, 60, 34, 1.4).line(L, 1, 40, 36, 58, 20, 1); p.paint(flat(44, 26, 5, 5), R, { tone: 0.8 });
    yu(p, 40, 90, 1.8, { helm: true, look: -0.8, left: [-8.8, -15] }); lord(p, 14, 92, 1.5, INK.jujube, { look: 0.8, pose: 'fold' }); scrollText(p, 12, 74, 9, 6, 2); lord(p, 76, 92, 1.6, V, { look: -0.8, left: [-6, -13], stride: 1.3 }); bowl(p, 65, 71, 1.4, C); p.line(L, 3, 64, 68, 70, 60, 0.8).line(L, 3, 65.6, 68, 72, 61, 0.8); return p;
  },
  // 광고성 아래. 다락 수레 위에서 외치는 장강과 성 위의 사람들
  lyTower() {
    const p = gloom(); ridge(p, INK.far, 32, 16, 13, -0.4); wall(p, 34, 28, { tone: 0.1, from: 40 }); for (const x of [50, 62, 74, 86]) { hu(p, x, 36, 0.62, { ink: X, look: -0.8 }); } flagAt(p, 92, 8, 26, X, null, 0.9); p.paint(shape([[64, 62], [64, 48], [70, 43], [76, 48], [76, 62]], { round: 0.3 }), B, { tone: 0.6 });
    earth(p, 60, D, -0.3); for (const [x1, x2] of [[12, 18], [36, 30]]) p.paint(limb(x1, 86, 1.4, x2, 32, 1.2), L, { tone: 0.7 }); for (const y of [44, 56, 68, 80]) p.line(L, 3, 15, y, 33, y + 4, 1.4).line(L, 3, 33, y, 15, y + 4, 1.4); p.paint(flat(12, 28, 24, 4), L, { tone: 0.9 }); lord(p, 24, 29, 0.88, X, { look: 0.8, pose: 'raise', beard: null, right: [6, -19] }); p.paint(flat(8, 84, 32, 4), L, { tone: 0.5 }); for (const x of [12, 36]) p.paint(ellipse(x, 90, 5, 5), L, { tone: 0.2 }).paint(ellipse(x, 90, 2, 2), G, { tone: 0.8 });
    yu(p, 60, 93, 1.6, { helm: true, back: false, look: -0.8 }); ranks(p, [76, 88], 92, 1.3, { look: -0.8 }); return p;
  },
  // 무너진 광고성. 줄지어 가는 노비들과 손을 모은 한범. 죽은 이들은 비탈의 흙무덤으로
  lyGuanggu() {
    const p = gloom(); ridge(p, INK.far, 36, 12, 13, -0.5); wall(p, 38, 16, { tone: -0.3, from: 0, to: 34 }); wall(p, 42, 12, { tone: -0.5, from: 58, to: 96 }); stones(p, 46, 55, 13, 9, 4, INK.adobe); smoke(p, 48, 40, 1.3); earth(p, 54, L, 0); for (const [x, y, w] of [[10, 66, 9], [26, 64, 8], [40, 67, 8]]) mound(p, x, y, w, 6, D);
    for (const [i, x] of [56, 65, 74, 83, 92].entries()) { (i % 2 ? commoner : (q, a, b, c, d, e) => gown(q, a, b, c, d, INK.hair, e))(p, x, 72 + (i % 2), 0.85, [X, D, INK.sui, L, X][i], { look: 0.8 }); } p.paint(limb(54, 62, 0.4, 94, 63, 0.4), D, { tone: 1 });
    lord(p, 30, 92, 1.7, X, { look: 0.8, pose: 'fold', long: 2.4 }); yu(p, 64, 93, 1.75, { helm: true, look: -0.6 }); saber(p, 80, 92, 90, 90, 1.2); p.paint(ellipse(84, 93, 4, 1.4), I, { tone: 0.6 }); return p;
  },
  // 바람 부는 강가. 배에 뛰어오르는 유유
  lyWind() {
    const p = gloom(); for (let i = 0; i < 6; i += 1) p.paint(curve([[i * 18 - 6, 14 + (i % 3) * 5], [i * 18 + 6, 9 + (i % 3) * 5], [i * 18 + 18, 13 + (i % 3) * 5], [i * 18 + 6, 16 + (i % 3) * 5]]), W, { tone: -0.6 }); ridge(p, INK.far, 38, 7, 5, -0.5); waves(p, A, 40, -0.5); for (let i = 0; i < 12; i += 1) p.paint(curve([[noise(i, 1, 6) * 90, 46 + noise(i, 2, 6) * 30], [noise(i, 1, 6) * 90 + 5, 43 + noise(i, 2, 6) * 30], [noise(i, 1, 6) * 90 + 10, 47 + noise(i, 2, 6) * 30]]), W, { tone: 0.8 });
    p.paint(shape([[0, 70], [30, 74], [38, 96], [0, 96]], { round: 0.2 }), D, { tone: -0.2 }); p.paint(curve([[36, 74], [44, 88], [84, 88], [95, 71], [84, 78], [46, 79]]), L, { tone: 0.5, detail: planks }); p.paint(limb(66, 80, 1.1, 64, 26, 0.9), L, { tone: 0.7 }).paint(curve([[64, 28], [84, 34], [88, 52], [80, 66], [65, 68]]), C, { tone: 0.3, detail: (u, v) => (Math.floor(v) % 6 === 0 ? -0.9 : 0.1) });
    yu(p, 48, 80, 1.65, { helm: true, look: 0.8, right: [8.8, -15], stride: 1.5 }); bei(p, 82, 79, 1.15, { arms: null, look: -0.8 }); bei(p, 22, 92, 1.4, { look: 0.8, arms: null, pose: 'open' }); bei(p, 8, 90, 1.3, { look: 0.8 }); return p;
  },
  // 서울의 밤. 맹창이 놓고 간 글과 잔, 창밖에는 백 리에 이어진 배의 불빛
  lyMengchang() {
    const p = room(40, 40, N, 60); p.paint(flat(36, 8, 52, 40), N, { tone: 0.2 }); p.paint(flat(36, 30, 52, 18), A, { tone: -0.8, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.3)) % 3 === 0 ? 0.6 : 0) }); for (let i = 0; i < 9; i += 1) { p.paint(shape([[39 + i * 5.6, 32], [43 + i * 5.6, 32], [42.4 + i * 5.6, 29], [39.6 + i * 5.6, 29]], { round: 0 }), L, { tone: 0.4 }).paint(ellipse(41 + i * 5.6, 28, 1, 1.4), INK.dawn, { tone: 2.6 }).line(INK.dawn, 3, 41 + i * 5.6, 34, 41 + i * 5.6, 40, 0.6); }
    p.paint(flat(34, 6, 56, 2.4), L, { tone: 0.8 }).paint(flat(34, 47, 56, 2.4), L, { tone: 0.8 }).paint(flat(61, 8, 1.8, 40), L, { tone: 0.6 }); desk(p, 28, 72, 18); scrollText(p, 15, 66, 16, 8, 4); bowl(p, 38, 72, 1.3, G); p.paint(flat(6, 74, 9, 3), K, { tone: 0.6 });
    p.paint(curve([[20, 92], [22, 86], [36, 86], [38, 92]]), D, { tone: 0.6 }).paint(curve([[25, 86], [26, 81], [33, 81], [34, 86]]), B, { tone: 1.1 }); yu(p, 58, 92, 1.8, { helm: true, look: -0.6, right: [3.4, -9.6] }); lord(p, 82, 92, 1.6, V, { look: -0.8, pose: 'fold' }); return p;
  },
  // 안개 낀 바닷가에서 스스로 배를 태우는 손처의 군사들
  lySeaRoute() {
    const p = gloom(); waves(p, A, 36, -0.3); for (const [x, y, s] of [[20, 50, 0.8], [52, 46, 0.65], [80, 52, 0.75]]) { junk(p, x, y, s, { ink: L }); fire(p, x + 2, y - 8, s * 0.9); smoke(p, x + 4, y - 20, s * 1.1); } earth(p, 58, D, 0);
    for (const y of [30, 40, 56]) p.paint(curve([[-4, y], [20, y - 4], [50, y], [80, y - 3], [100, y + 1], [80, y + 4], [40, y + 3], [10, y + 5]]), W, { tone: 0.2, edge: false, detail: (u, v) => (cloud(u, v, 6, 9) - 0.5) }); ranks(p, [10, 24, 76, 90], 74, 0.9, { back: true });
    bei(p, 36, 92, 1.7, { look: 0.8, arms: 'sword', plume: R }); bei(p, 64, 93, 1.6, { look: -0.8, arms: null, right: [6, -20] }); p.paint(limb(70, 78, 0.9, 75, 56, 0.9), L, { tone: 0.8 }); fire(p, 75.6, 58, 0.55); return p;
  },
  // 눈 오는 밤 우목사의 문. 등을 든 스님과 말 없이 선 유의
  lyMonk() {
    const p = starry(); ridge(p, N, 40, 10, 9, 0.5); woods(p, [[8, 66, 1.3], [90, 50, 1.1]], 1); p.paint(flat(26, 34, 70, 34), INK.adobe, { tone: -0.5 }).paint(curve([[20, 36], [28, 26], [90, 26], [99, 36], [60, 32]]), I, { tone: 0.2, detail: tile }).paint(flat(48, 40, 28, 28), L, { tone: 0.3, detail: planks }).paint(flat(62, 40, 14, 28), INK.dawn, { tone: 0.6 }); p.paint(flat(52, 29, 20, 7), B, { tone: 0.8 }); for (const x of [56, 62, 68]) p.line(Y, 3, x - 1.4, 31, x + 1.4, 34, 0.8).line(Y, 3, x + 1.4, 31, x - 1.4, 34, 0.8);
    field(p, 66, W, -0.4); stones(p, 62, 72, 16, 3, 2); person(p, 70, 90, 1.65, INK.jujube, { hat: T, skin: T, robe: true, look: -0.8, left: [-7, -14], wear: () => p.paint(limb(66, 63, 1.4, 75, 74, 1.4), D, { tone: 0.8 }) }); lantern(p, 57, 71, 1);
    lord(p, 28, 92, 1.7, R, { look: 0.8, hatless: true, pose: 'down' }); saber(p, 40, 91, 50, 93, 1); flakes(p, 60, 5); return p;
  },
  // 휘장 앞에서 웃으며 마주 앉은 두 사람, 휘장 뒤에 선 정오
  lyCurtain() {
    const p = room(44, 40, L, 58); lampTree(p, 12, 62, 28); curtain(p, 58, 0, 38, 66, R, 0.2); bei(p, 82, 68, 1.55, { ink: N, arms: null, look: -0.8, right: [3, -10] }); p.paint(shape([[58, 0], [83, 0], [80, 66], [56, 66]], { round: 0 }), R, { tone: 0.5, detail: (u) => Math.sin(u * 1.3) * 0.9 }).paint(shape([[90, 0], [96, 0], [96, 66], [89, 66]], { round: 0 }), R, { tone: 0.1, detail: (u) => Math.sin(u * 1.3) * 0.9 });
    p.paint(flat(6, 78, 78, 3), L, { tone: 0.8 }); lord(p, 24, 86, 1.7, INK.sui, { sit: true, look: 0.8, right: [6, -13] }); yu(p, 62, 86, 1.75, { sit: true, look: -0.8 }); desk(p, 43, 84, 13); jar(p, 43, 84, 0.6, V); bowl(p, 36, 83, 1, G); bowl(p, 50, 83, 1, G); return p;
  },
  // 강가의 배웅. 봉한 편지를 받는 주령석
  lyLetter() {
    const p = day(1); ridge(p, INK.far, 40, 20, 7, 0.1); waves(p, A, 42, 0); for (const [x, y, s] of [[18, 54, 0.45], [44, 51, 0.38], [74, 55, 0.5]]) tower(p, x, y, s, M); earth(p, 62, D, 0.1); willow(p, 6, 70, 0.9);
    yu(p, 32, 92, 1.75, { helm: true, look: 0.8, right: [8.4, -13] }); bei(p, 66, 92, 1.7, { arms: null, look: -0.8, left: [-7.4, -12.6], plume: R }); p.paint(shape([[42, 66], [56, 65], [56, 73], [42, 74]], { round: 0 }), C, { tone: 1 }).paint(flat(47.6, 65.4, 2.6, 8.4), R, { tone: 0.8 }).paint(ellipse(49, 69.6, 2, 2), R, { tone: 1.3 }); ranks(p, [84, 93], 90, 1.2, { look: -0.8 }); return p;
  },
  // 장량의 사당. 무너진 서까래와 바랜 그림 앞에 선 유유
  lyShrine() {
    const p = room(48, 30, INK.adobe, 60); p.paint(shape([[56, 0], [82, 0], [76, 14], [66, 9], [60, 15]], { round: 0.1 }), A, { tone: 1.4 }); p.line(L, 3, 50, 0, 72, 22, 2).line(L, 3, 84, 0, 62, 18, 2); p.paint(shape([[60, 14], [74, 12], [88, 60], [58, 60]], { round: 0 }), INK.dawn, { tone: 1.6, edge: false, clip: (u, v) => (Math.floor(u) + Math.floor(v)) % 2 === 0 });
    p.paint(flat(24, 12, 26, 38), C, { tone: -0.2 }); person(p, 37, 47, 1.15, INK.jujube, { hat: B, skin: F, robe: true, tone: -0.4 }); for (const [x, y] of [[27, 18], [44, 40], [30, 42]]) p.paint(ellipse(x, y, 3, 2), INK.adobe, { tone: 0.3, edge: false }); p.paint(flat(18, 60, 38, 4), K, { tone: 0.6 }).paint(flat(21, 64, 32, 8), K, { tone: 0 }); bowl(p, 30, 60, 1.2, G); basket(p, 42, 61, 0.8);
    for (const [x, y] of [[8, 88], [86, 70]]) stones(p, x, y, 8, 5, x); yu(p, 46, 94, 1.75, { back: true }); lord(p, 72, 93, 1.6, A, { look: -0.8, pose: 'fold' }); return p;
  },
  // 황하 북쪽 언덕. 작은 배에서 내린 호번과 달아나는 기병
  lyHufan() {
    const p = day(1); ridge(p, INK.far, 34, 5, 6, 0.3); field(p, 36, Q, -0.2); for (const [x, y, s] of [[60, 48, 0.42], [74, 46, 0.4], [88, 50, 0.45], [48, 45, 0.34]]) rider(p, x, y, s, O, INK.ginger, { hat: L }); rider(p, 76, 62, 0.75, O, INK.horse, { hat: L }); arrowAt(p, 48, 60, 62, 54, 1); fallen(p, 56, 60, 0.7, O, { hat: L });
    waves(p, L, 72, 0.9); p.paint(shape([[0, 60], [70, 64], [60, 76], [0, 78]], { round: 0.1 }), D, { tone: 0.2 }); boat(p, 74, 88, 1.1); for (const x of [64, 74, 84]) bei(p, x, 84, 0.8, { arms: null, look: -0.8 });
    bei(p, 28, 92, 1.85, { arms: null, plume: R, look: 0.8, right: [8.4, -14], left: [2, -13] }); bowAt(p, 46, 67, 1.8); arrowAt(p, 30, 68, 50, 67, 1.1); pot(p, 8, 92, 1); pot(p, 14, 94, 0.8); return p;
  },
  // 위수의 새벽. 배가 떠내려간 물가에서 칼을 든 왕진악과 장안의 북문
  lyWeishui() {
    const p = dusk(); sun(p, 16, 30, 6); gate(p, 62, 44, 0.9); wall(p, 34, 12, { from: 0, to: 38 }); wall(p, 34, 12, { from: 86, to: 96 }); earth(p, 46, D, -0.2); ranks(p, [44, 54, 64, 74, 84], 54, 0.45, { ink: INK.jujube });
    p.paint(shape([[0, 58], [96, 66], [96, 82], [0, 76]], { round: 0 }), A, { tone: 0.1, detail: (x, y) => (Math.floor(y * 1.4 + Math.sin(x * 0.2)) % 4 === 0 ? 0.9 : 0) }); for (const [x, y, s] of [[76, 74, 0.5], [90, 77, 0.45], [60, 71, 0.4]]) { p.paint(curve([[x - 14 * s, y - 6 * s], [x - 10 * s, y + 3 * s], [x + 12 * s, y + 3 * s], [x + 16 * s, y - 7 * s], [x, y - 11 * s]]), L, { tone: 0.6, detail: planks }); }
    earth(p, 82, D, 0.1); bei(p, 34, 92, 1.85, { arms: null, plume: R, look: 0.8, right: [6.4, -21] }); saber(p, 46, 53, 54, 34, 1.4); ranks(p, [8, 18], 93, 1.35, { look: 0.8 }); bei(p, 62, 95, 1.4, { arms: 'sword', look: -0.8 }); pot(p, 84, 95, 0.8); return p;
  },
  // 미앙궁의 빈터. 옷자락을 붙잡고 우는 노인과 어린 의진
  lyWeiyang() {
    const p = dusk(); ridge(p, INK.far, 36, 8, 10, -0.1); for (const [x, w, h] of [[16, 13, 12], [42, 10, 8], [78, 15, 13]]) mound(p, x, 46, w, h, V); field(p, 44, Q, -0.5); for (const [x, h] of [[24, 16], [38, 9], [62, 13], [88, 18]]) p.paint(limb(x, 60, 2.6, x, 60 - h, 2.4), K, { tone: 0.3 }).paint(ellipse(x, 61, 4.4, 1.6), K, { tone: 0.6 }); stones(p, 50, 66, 12, 3, 6);
    elder(p, 28, 86, 1.6, D, { look: 0.8, right: [6.6, -10] }); tears(p, 28, 86, 1.6); elder(p, 9, 90, 1.35, L, { look: 0.8, pose: 'fold' }); kneeler(p, 34, 95, 1.2, INK.jujube, { hat: E, skin: T }); yu(p, 54, 92, 1.8, { look: -0.6 });
    commoner(p, 78, 93, 1.25, R, { skin: F, legs: R, look: -0.8 }); for (const d of [-3, 3]) p.paint(ellipse(78 + d, 93 - 26 * 1.25, 1.7, 1.6), INK.hair, { tone: 0.6 }); bei(p, 91, 92, 1.35, { look: -0.8 }); return p;
  },
  // 팽성의 성루. 북쪽을 바라보는 뒷모습과 돌아오지 않는 길
  lyNorthGaze() {
    const p = gloom(); ridge(p, INK.far, 42, 12, 15, -0.3); ridge(p, INK.far, 50, 6, 4, -0.8); field(p, 48, Q, -0.9); p.paint(curve([[50, 50], [54, 50], [44, 60], [60, 72], [46, 72], [36, 60]]), D, { tone: -0.2 }); for (const [x, y] of [[20, 14], [26, 11], [32, 14], [38, 18], [14, 18]]) p.line(B, 1, x - 2.4, y - 1, x, y, 0.8).line(B, 1, x, y, x + 2.4, y - 1, 0.8);
    p.paint(flat(0, 70, SIZE, 26), K, { tone: 0.1, detail: brick }); for (let x = -2; x < 96; x += 15) p.paint(flat(x, 62, 9, 9), K, { tone: 0.4, detail: brick }); flagAt(p, 88, 14, 56, M, W, 1.1); yu(p, 44, 93, 1.95, { back: true, old: true }); lord(p, 72, 93, 1.6, A, { look: -0.8, pose: 'fold' }); return p;
  },
  // 붉은 종이에 자리를 물려준다는 글을 쓰는 공제와 곁에 선 부량
  lyRedPaper() {
    const p = hallRoom(48, 30, Y, 58); curtain(p, 10, 0, 10, 58, R); curtain(p, 76, 0, 10, 58, R); p.paint(flat(32, 10, 32, 38), INK.jujube, { tone: 0.4 }).paint(ellipse(48, 21, 6, 6), Y, { tone: 1.4 }); for (const [cx, cy] of [[38, 30], [54, 33], [44, 38]]) p.paint(ellipse(cx, cy, 5, 1.8), Y, { tone: 0.4 }).paint(ellipse(cx + 3, cy - 1.8, 3, 1.6), Y, { tone: 0.8 });
    lampTree(p, 26, 60, 26); lord(p, 46, 84, 1.8, B, { sit: true, trim: R, beard: null, look: 0.1, right: [3.4, -8.6], left: [-4, -8.4] }); beads(p, 46, 84 + 6.4 * 1.8, 1.8, B, W); desk(p, 46, 86, 21); p.paint(shape([[32, 78], [58, 77], [60, 85], [31, 86]], { round: 0 }), R, { tone: 1.1 }); for (let i = 0; i < 5; i += 1) p.line(B, 1, 36 + i * 4.4, 79.4, 36 + i * 4.6, 84, 0.8);
    lord(p, 80, 92, 1.65, INK.sui, { look: -0.8, pose: 'fold' }); seal(p, 25, 93, 1.2); lord(p, 10, 92, 1.4, V, { look: 0.8, pose: 'fold' }); return p;
  },
  // 말릉의 작은 방. 침상 앞에서 손수 밥을 짓는 공제와 아내, 담 너머의 그림자
  lyQuilt() {
    const p = room(30, 52, L, 58); lattice(p, 60, 10, 28, 30, N); for (const x of [66, 74, 82]) p.paint(curve([[x - 3, 40], [x - 2.6, 32], [x, 29], [x + 2.6, 32], [x + 3, 40]]), B, { tone: 0.2 }).line(S, 3, x + 3, 39, x + 3.4, 22, 0.9); bed(p, 4, 58, 40); p.paint(curve([[8, 55], [9, 47], [24, 46], [40, 50], [42, 57]]), INK.jujube, { tone: 0.6, detail: (u, v) => (Math.floor(u) % 7 === 0 || Math.floor(v) % 6 === 0 ? -0.7 : 0.3) });
    lord(p, 28, 84, 1.65, C, { sit: true, hatless: true, beard: null, look: 0.8, right: [6.6, -10] }); pot(p, 50, 88, 1.1); fire(p, 50, 95, 0.5); smoke(p, 50, 76, 0.5, 0.6); lady(p, 74, 92, 1.65, INK.sui, { look: -0.8 }); bowl(p, 62, 90, 1.2, C); jar(p, 90, 94, 0.9, L); return p;
  },
  // 호박 베개를 절구에 빻게 하는 황제. 나막신을 신고 칼 맞은 장수들에게 나누어 준다
  lyAmber() {
    const p = hallRoom(40, 34, L, 58); p.paint(flat(58, 14, 24, 26), INK.dawn, { tone: 0.8 }); lattice(p, 58, 14, 24, 26); yu(p, 32, 90, 1.75, { old: true, look: 0.8, right: [7.4, -11.6] }); p.paint(flat(26, 90, 6, 3), L, { tone: 0.8 }).paint(flat(33, 90, 6, 3), L, { tone: 0.8 }); for (const x of [27, 30, 34, 37]) p.paint(flat(x, 92.6, 1.2, 2.4), L, { tone: 0.2 });
    p.paint(curve([[48, 80], [62, 80], [60, 92], [50, 92]]), K, { tone: 0.6 }).paint(ellipse(55, 80, 7, 2.2), INK.ginger, { tone: 1.8 }).paint(limb(57, 80, 2, 62, 60, 1.4), L, { tone: 0.8 }); for (const [x, y] of [[44, 91], [47, 94], [64, 93], [67, 90]]) p.paint(ellipse(x, y, 1.8, 1.2), INK.ginger, { tone: 1.8 });
    p.paint(curve([[10, 72], [12, 67], [24, 67], [26, 72], [18, 74]]), INK.ginger, { tone: 1.6 }).paint(flat(8, 74, 20, 3), L, { tone: 0.7 }); bei(p, 78, 92, 1.55, { arms: null, look: -0.8, left: [-6.4, -12.4] }); p.paint(limb(72, 71, 1.4, 84, 73, 1.4), C, { tone: 0.9 }).paint(ellipse(82, 73, 1.6, 1.4), R, { tone: 0.8 }); bei(p, 92, 90, 1.35, { look: -0.8 }); return p;
  },
  // 헐리기 전의 방. 흙벽에 걸린 칡 등롱과 삼 먼지떨이, 들여다보는 손자
  lyLantern() {
    const p = room(26, 40, INK.adobe, 62); p.paint(flat(0, 0, 60, 62), INK.adobe, { tone: 0.1, detail: (u, v) => (cloud(u, v, 5, 7) - 0.5) * 1.6 }); bed(p, 6, 66, 44); p.paint(limb(22, 14, 0.7, 22, 24, 0.7), L, { tone: 0.8 }).paint(ellipse(22, 34, 8, 10), Q, { tone: 0.6, detail: (u, v) => (Math.floor(u + v) % 4 === 0 || Math.floor(u - v + 90) % 4 === 0 ? -1.2 : 0.5) }).paint(ellipse(22, 34, 3, 4.6), INK.dawn, { tone: 2 }).paint(limb(16, 44, 0.8, 28, 44, 0.8), L, { tone: 0.8 });
    p.paint(limb(42, 14, 0.8, 42, 30, 0.8), L, { tone: 0.8 }); for (let i = -3; i <= 3; i += 1) p.line(D, 3, 42, 30, 42 + i * 1.7, 46, 0.9); p.paint(flat(10, 90, 7, 2.6), L, { tone: 0.9 }).paint(flat(20, 90, 7, 2.6), L, { tone: 0.9 }); for (const x of [11, 15, 21, 25]) p.paint(flat(x, 92, 1.2, 2.6), L, { tone: 0.2 });
    p.paint(flat(60, 0, 36, 66), INK.dawn, { tone: 1.4 }).paint(flat(58, 0, 3, 66), L, { tone: 0.6 }); lord(p, 72, 92, 1.75, Y, { look: -0.8, trim: R, long: 0.6, pose: 'hip' }); lord(p, 90, 90, 1.45, INK.sui, { look: -0.8, left: [-7, -14], long: 1.6 }); return p;
  },
};
