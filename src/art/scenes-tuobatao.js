import { camel, deer, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, glitter, ridge, waves } from './scene-parts.js';
import { at, chinBeard, commoner, lampTree, room, trimmed } from './scenes-guanyiwu.js';
import { hall } from './scenes-goryeo.js';
import { field, sun, woods } from './scenes-hellas.js';
import { arrowAt, bowAt, day, lances, yurt } from './scenes-huoqubing.js';
import { board } from './scenes-liuyu.js';
import { basket, flagAt, scrollText } from './scenes-nurhaci.js';
import { lattice, pot } from './scenes-qijiguang.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { dust, paper, smoke } from './scenes-timur.js';
import { bench, bowl, desk, lantern, moon, slab, taper } from './scenes-zhuyuanzhang.js';

// 탁발도 편의 배경. 언 황하, 쪄서 쌓은 통만성, 창에 묶은 치마, 과보산의 털 천막, 숲에 지은 제비 둥지는 『위서』와 『자치통감』에 나온다.
// 얼굴과 옷, 방의 꾸밈은 게임용 각색이다. 사람이 많이 죽은 곳은 빈집과 남은 물건으로만 그린다.

const O = INK.tuoba, X = INK.rouran, Z = INK.helian, M = INK.beifu, H = INK.hide, T = INK.tan, F = INK.pale, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, AD = INK.adobe;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const fur = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;

// ---- 사람

// 어깨로 천이 내려오는 바람막이 모자를 쓴 북위 사람
const wei = (p, x, y, s, ink = O, { hat = L, band = L, beard = INK.hair, long = 1, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (!more.back) p.paint(curve([a(-4, -23), a(-5.8, -17), a(-6, -11), a(6, -11), a(5.8, -17), a(4, -23)]), hat, { tone: -0.1 });
  person(p, x, y, s, ink, { hat: INK.hair, skin: T, robe: false, legs: D, boots: B, ...more, wear: () => { if (!more.back) p.paint(limb(...a(-3.4, -9.2), 0.6 * s, ...a(3.4, -9.2), 0.6 * s), L, { tone: 0.8 }).paint(ellipse(...a(0, -9.2), 0.9 * s, 0.8 * s), G, { tone: 1.2 }); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  p.paint(curve([a(-4.4, -21.4), a(-4.2, -25.4), a(-2, -28), a(0, -28.8), a(2, -28), a(4.2, -25.4), a(4.4, -21.4), a(0, -22.8)]), hat, { tone: 0.7 }).paint(limb(...a(-4.2, -22), 0.9 * s, ...a(4.2, -22), 0.9 * s), band, { tone: 0.9 });
  if (more.back) p.paint(curve([a(-4.2, -23), a(-5, -13), a(5, -13), a(4.2, -23)]), hat, { tone: 0.3 });
};
// 탁발도. 풀빛 모자와 흰 털테, 붉은 구슬. young이면 수염이 없다
const tao = (p, x, y, s, { young = false, hurt = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  p.paint(curve([a(-4, -16.6), a(-7, -9), a(-7.6, -2), a(7.6, -2), a(7, -9), a(4, -16.6)]), O, { tone: -0.3 });
  wei(p, x, y, s, O, { hat: O, band: H, beard: young ? null : INK.hair, long: 0.6, ...more });
  if (!more.back) p.paint(curve([a(-4, -16.6), a(0, -14.8), a(4, -16.6), a(4.4, -14), a(0, -12), a(-4.4, -14)]), H, { tone: 0.8, detail: fur }).paint(ellipse(...a(0, -25.4), 1 * s, 1.1 * s), R, { tone: 1.3 });
  if (hurt && more.right) p.paint(ellipse(...a(...more.right), 1.5 * s, 1.4 * s), W, { tone: 1 });
};
// 옻칠한 비단 관을 쓴 문신. hatless면 상투
const lord = (p, x, y, s, ink, { beard = INK.hair, long = 1.8, trim = W, hatless = false, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: beard ?? INK.hair, skin: F, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back) trimmed(p, x, yy, s, trim)(); } });
  if (beard && !more.back) chinBeard(p, x, yy, s, beard, long);
  if (hatless) return p.paint(ellipse(...a(0, -26.6), 1.7 * s, 1.6 * s), beard ?? INK.hair, { tone: 0.6 });
  p.paint(curve([a(-4, -22.4), a(-3.8, -27), a(-2.6, -29.4), a(2.6, -29.4), a(3.8, -27), a(4, -22.4)]), B, { tone: 0.8, detail: (u, v) => ((Math.floor(u) + Math.floor(v)) % 2 ? 0.6 : -0.2) }).paint(limb(...a(-4.2, -22.6), 0.5 * s, ...a(4.2, -22.6), 0.5 * s), B, { tone: 1.4 });
};
const cui = (p, x, y, s, more = {}) => lord(p, x, y, s, N, { long: 2, ...more });
// 글자를 옮겨 적는 하로. 나이를 먹으면 수염이 난다
const haro = (p, x, y, s, { old = false, ...more } = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, K, { hat: old ? E : INK.hair, skin: F, robe: true, tone: 0.5, ...more }); if (old && !more.back) chinBeard(p, x, y + sat(more, s), s, E, 0.6); p.paint(curve([a(-4, -22.6), a(-3.4, -26.6), a(0, -28), a(3.4, -26.6), a(4, -22.6)]), K, { tone: 0.9 }); };
const lady = (p, x, y, s, ink, { hair = INK.hair, cloth = C, ...more } = {}) => { const a = at(x, y, s); gown(p, x, y, s, ink, hair, more); p.paint(ellipse(...a(0, -26.4), 2 * s, 1.8 * s), hair, { tone: 0.6 }).paint(limb(...a(-3.6, -23.6), 0.7 * s, ...a(3.6, -23.6), 0.7 * s), cloth, { tone: 0.8 }).paint(limb(...a(-3, -27.6), 0.35 * s, ...a(3, -26), 0.35 * s), G, { tone: 1.2 }); };
// 초원의 약손 사란. 양쪽으로 땋은 머리와 흰 털테 모자
const saran = (p, x, y, s, more = {}) => { const a = at(x, y, s); gown(p, x, y, s, X, INK.hair, { skin: INK.umber, ...more }); for (const d of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(...a(d * 4, -18 + k * 2), 0.9 * s, 1.1 * s), INK.hair, { tone: 0.6 - (k % 2) * 0.4 }); p.paint(curve([a(-4, -22), a(-3, -27), a(0, -28.4), a(3, -27), a(4, -22)]), X, { tone: 0.8 }).paint(limb(...a(-4, -22.4), 0.9 * s, ...a(4, -22.4), 0.9 * s), C, { tone: 0.9 }); };
// 말먹이꾼 아수
const asu = (p, x, y, s, more = {}) => commoner(p, x, y, s, V, { skin: T, legs: L, ...more });
const child = (p, x, y, s, ink = A, more = {}) => { wei(p, x, y, s, ink, { hat: Y, band: H, beard: null, skin: F, ...more }); };
const monk = (p, x, y, s, more = {}) => { const a = at(x, y, s); person(p, x, y, s, L, { hat: T, skin: T, robe: true, tone: 0.6, ...more }); if (!more.back) p.paint(limb(...a(-3.6, -16), 1 * s, ...a(3.4, -7), 1.2 * s), INK.terracotta, { tone: 0.8 }); };

// ---- 물건과 자리

const planks = (x, y) => (Math.floor(x) % 9 === 0 ? -0.9 : (cloud(x * 0.4, y, 6, 3) - 0.5) * 0.8);
// 글자책. blank면 가운데 한 칸이 비었다
const glyphs = (p, x, y, w, h, cols, rows, { blank = null, tone = 1.1 } = {}) => {
  p.paint(shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { round: 0 }), C, { tone }); const cw = w / cols, ch = h / rows;
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
    const u = x + (c + 0.5) * cw, v = y + (r + 0.5) * ch, k = Math.min(cw, ch) * 0.3, n = (r * 5 + c * 3) % 4;
    if (blank && blank[0] === c && blank[1] === r) { p.paint(shape([[u - k * 1.4, v - k * 1.4], [u + k * 1.4, v - k * 1.4], [u + k * 1.4, v + k * 1.4], [u - k * 1.4, v + k * 1.4]], { round: 0 }), R, { tone: 0.6 }).paint(shape([[u - k, v - k], [u + k, v - k], [u + k, v + k], [u - k, v + k]], { round: 0 }), W, { tone: 1.4 }); continue; }
    p.line(B, 0, u - k, v - k * 0.6, u + k, v - k * 0.8, 0.6).line(B, 0, u, v - k * 1.2, u + (n - 1.5) * 0.5, v + k, 0.6);
    if (n % 2) p.line(B, 0, u - k, v + k, u + k, v + k * 0.5, 0.6); else p.line(B, 0, u - k * 0.8, v + k * 0.2, u + k * 0.8, v + k * 0.2, 0.6);
  }
};
const quill = (p, x, y, s, side = 1) => p.paint(limb(x, y, 0.5 * s, x + side * 4 * s, y - 10 * s, 0.5 * s), INK.bamboo, { tone: 0.8 }).paint(ellipse(x, y + 0.6 * s, 0.9 * s, 1.6 * s), B, { tone: 0.6 });
// 흙을 쪄서 쌓은 흰 성벽
const white = (p, y, h, { from = 0, to = SIZE, tone = 0 } = {}) => p.paint(flat(from, y, to - from, h), AD, { tone: tone + 1.1, detail: (u, v) => (Math.floor(v - y) % 7 === 0 ? -0.8 : 0) + (Math.floor(u - from) % 23 < 1 ? -0.9 : 0) + (cloud(u, v, 7, 4) - 0.5) * 0.6 });
const teeth = (p, y, from, to, tone = 0) => { for (let x = from; x < to - 3; x += 8) p.paint(flat(x, y - 4, 5, 5), AD, { tone: tone + 1.4 }); };
const snowy = (p, top, tone = 0.7) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone, detail: (x, y) => (cloud(x, y * 2, 12, 6) - 0.5) * 1.2 });
const court = (gx = 48, gy = 30, back = O) => { const p = room(gx, gy, back, 60); for (const x of [7, 89]) p.paint(limb(x, 0, 3.4, x, 62, 3.4), R, { tone: 0.3 }).paint(flat(x - 5, 60, 10, 4), K, { tone: 0.4 }); return p; };
const wheat = (p, x, y, h, n, gap = 2.6) => { for (let i = 0; i < n; i += 1) { const u = x + i * gap, t = y - h + noise(i, 3, x) * 4; p.line(Y, 1, u, y, u + 1, t, 0.7); for (let k = 0; k < 3; k += 1) p.paint(ellipse(u + 1 + (k % 2 ? 0.8 : -0.8), t + k * 1.8, 0.9, 1.3), Y, { tone: 1 }); } };
const cane = (p, x, y, h, tilt = 0) => { p.paint(limb(x, y, 1.1, x + tilt, y - h, 1), V, { tone: 0.8 }); for (let k = 1; k < 5; k += 1) p.line(L, 1, x + tilt * k / 5 - 1.2, y - h * k / 5, x + tilt * k / 5 + 1.2, y - h * k / 5, 0.7); for (const d of [-5, 0, 5]) p.paint(limb(x + tilt, y - h, 0.6, x + tilt + d, y - h - 5 + Math.abs(d) * 0.4, 0.5), V, { tone: 1.2 }); };
const swallow = (p, x, y, s, side = 1) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; p.paint(curve([a(-7, -4), a(-1, -1), a(3, -1.4), a(5, 0), a(2, 1.6), a(-3, 1), a(-8, 4), a(-4, 0.6)]), N, { tone: 0.8 }).paint(curve([a(0, -0.6), a(-3, -6), a(-2, -7), a(3, -1)]), N, { tone: 1.1 }).paint(ellipse(...a(3.4, 0.6), 1.1 * s, 0.8 * s), R, { tone: 0.8 }); };
const bronzeBell = (p, x, y, s) => { const a = at(x, y, s); p.paint(curve([a(-6, 0), a(-5.4, -10), a(-3, -15), a(3, -15), a(5.4, -10), a(6, 0)]), G, { tone: 0.7, detail: (u, v) => (Math.floor((v - y) / s + 40) % 5 === 0 ? -1 : Math.floor((u - x) / s + 40) % 4 === 0 ? -0.5 : 0.2) }).paint(limb(...a(-6.4, 0), 0.9 * s, ...a(6.4, 0), 0.9 * s), G, { tone: 1.1 }).paint(ellipse(...a(0, -16.4), 1.6 * s, 1.8 * s), G, { tone: 0.8 }); };

export const TUOBATAO = {
  // 423년 겨울 평성의 궁. 보모 두씨가 새 황제의 짧은 소매를 늘인다
  twNurse() {
    const p = room(56, 34, O, 60); lattice(p, 10, 12, 20, 24, N); moon(p, 24, 20, 3.4); flakes(p, 0, 1);
    p.paint(flat(40, 10, 44, 3), L, { tone: 0.7 }); for (const [x, ink] of [[46, O], [60, H], [74, R]]) p.paint(shape([[x, 13], [x + 9, 13], [x + 10, 34], [x - 1, 34]], { round: 0.1 }), ink, { tone: 0.5, detail: ink === H ? fur : undefined });
    lampTree(p, 88, 74, 34); basket(p, 14, 86, 1); p.paint(ellipse(12, 79, 3, 2.6), R, { tone: 0.9 }).paint(ellipse(17, 79.4, 2.6, 2.4), Y, { tone: 0.9 });
    tao(p, 40, 91, 1.75, { young: true, look: 0.8, right: [7.4, -13.4] }); lady(p, 65, 91, 1.65, L, { hair: E, cloth: O, look: -0.8, reach: [-6.4, -13] });
    p.line(R, 3, 54, 68, 61, 71, 0.8); return p;
  },
  // 425년 봄. 새 글자 천여 자를 적은 책과 빈칸 하나, 하로와 최호
  twGlyphs() {
    const p = court(48, 22, N); glyphs(p, 22, 8, 52, 38, 9, 6, { blank: [4, 3] }); for (const y of [7, 47]) p.paint(limb(20, y, 1.6, 76, y, 1.6), L, { tone: 0.9 });
    haro(p, 26, 92, 1.7, { look: 0.8, right: [6, -19] }); quill(p, 37, 60, 0.9); tao(p, 50, 92, 1.55, { young: true, look: -0.6, pose: 'fold' }); cui(p, 74, 92, 1.65, { look: -0.8, right: [2, -11], left: [-6.6, -12] });
    p.paint(flat(86, 74, 9, 3), L, { tone: 0.8 }); taper(p, 90, 74, 1); return p;
  },
  // 426년 겨울. 며칠 만에 언 황하를 말을 끌고 건넌다
  twIce() {
    const p = gloom(); ridge(p, INK.far, 42, 14, 5, 0.4); snowy(p, 40, 0.2);
    p.paint(curve([[-2, 48], [40, 45], [98, 50], [98, 92], [60, 88], [-2, 94]]), A, { tone: 1.7, detail: (x, y) => (cloud(x * 0.6, y * 2, 9, 5) - 0.5) * 1.2 }); for (const q of [[8, 60, 26, 66], [26, 66, 34, 60], [26, 66, 40, 76], [60, 58, 76, 64], [76, 64, 90, 60], [76, 64, 80, 78], [44, 86, 60, 80]]) p.line(W, 4, ...q, 0.9);
    for (const [x, y, s] of [[16, 54, 0.62], [30, 52, 0.58], [78, 53, 0.6], [90, 55, 0.62]]) { standing(p, x, y, s, INK.horse); wei(p, x - 7, y + 1, s * 0.85, O); }
    standing(p, 62, 86, 1.5, INK.horse, { saddle: O }); asu(p, 85, 89, 1.45, { look: -0.8, left: [-5.4, -15] }); p.line(L, 2, 77, 67, 80, 62, 1); wei(p, 24, 91, 1.7, L, { look: 0.8, right: [8, -16] }); bowAt(p, 12, 74, 1, -1); flakes(p, 40, 6); return p;
  },
  // 427년. 송곳이 들어가지 않는 흰 흙벽 통만성
  twWall() {
    const p = day(1.4); sun(p, 82, 12, 5); ridge(p, INK.sand, 44, 6, 3, 0.4); white(p, 22, 44); teeth(p, 22, 0, 96); white(p, 10, 58, { from: 4, to: 24, tone: 0.2 }); teeth(p, 10, 4, 24); white(p, 10, 58, { from: 66, to: 88, tone: 0.2 }); teeth(p, 10, 66, 88);
    field(p, 66, D, 0.3); p.paint(limb(48, 47, 0.8, 58, 50, 0.7), I, { tone: 1 }).paint(ellipse(59, 50.4, 1.8, 1.4), L, { tone: 0.7 }); p.line(L, 0, 45, 45, 48, 47, 0.6).line(L, 0, 45, 48, 48, 47, 0.6);
    tao(p, 66, 92, 1.7, { look: -0.8, left: [-6.8, -17.4] }); wei(p, 34, 92, 1.65, V, { hat: V, beard: E, look: 0.4, pose: 'hip' }); lances(p, [88, 93], 90, 34); return p;
  },
  // 통만성의 궁. 창에 치마를 묶어 줄로 삼고 담을 넘는다
  twSkirt() {
    const p = gloom(); moon(p, 78, 12, 4); hall(p, 24, 33, 0.8, -0.3); white(p, 34, 40, { tone: -0.7 }); teeth(p, 34, 0, 96, -0.7); field(p, 74, D, -0.5);
    p.paint(limb(42, 32, 1, 70, 28, 1), L, { tone: 0.8 }).paint(shape([[70, 25.6], [77, 27], [71, 30.4]], { round: 0.3 }), INK.steel, { tone: 1.3 });
    for (const [y, ink] of [[32, R], [42, Z], [52, Y], [62, R]]) p.paint(curve([[61, y], [65, y], [67, y + 5], [64.6, y + 11], [61.4, y + 11], [59.4, y + 5]]), ink, { tone: 0.8, detail: (u) => Math.sin(u * 2.2) * 0.8 });
    tao(p, 53, 68, 1.15, { young: true, back: true, left: [6.6, -17], right: [7.4, -22] }); wei(p, 22, 93, 1.6, O, { look: 0.8, right: [6, -20] }); wei(p, 84, 93, 1.55, L, { look: -0.8, spear: true }); return p;
  },
  // 골짜기로 사슴을 쫓아 들어간 두 사람. 앞선 이는 등을 보이고 있다
  twHunt() {
    const p = dusk(); for (const [q, tone] of [[[[0, 0], [30, 0], [22, 26], [32, 46], [20, 74], [0, 80]], -0.4], [[[96, 0], [64, 0], [74, 22], [66, 44], [80, 74], [96, 80]], -0.2]]) p.paint(shape(q, { round: 0.3 }), K, { tone, detail: (x, y) => (cloud(x * 1.4, y, 9, 6) - 0.5) * 2 });
    field(p, 62, INK.grass, -0.2); deer(p, 49, 60, 0.62, INK.ginger, { run: true }); woods(p, [[12, 64, 0.5], [86, 62, 0.5]]); for (const [x, y] of [[48, 66], [51, 71], [47, 76], [51, 82]]) p.paint(ellipse(x, y, 1.2, 0.8), L, { tone: -0.5 });
    tao(p, 40, 84, 1.35, { back: true, right: [5.6, -11] }); bowAt(p, 49, 70, 0.8); const [x, y, s] = [70, 93, 1.7]; person(p, x, y, s, Z, { hat: INK.hair, skin: F, robe: true, look: -0.8, left: [-6.4, -13.4] }); chinBeard(p, x, y, s, INK.hair, 1); p.paint(limb(x - 6, y - 38, 0.8, x + 6, y - 38, 0.8), G, { tone: 1.1 }); bowAt(p, 58, 71, 1.1, -1); arrowAt(p, 78, 60, 86, 50, 0.9); arrowAt(p, 80, 62, 89, 53, 0.9); return p;
  },
  // 429년 4월. 별을 읽는 이들과 다투는 최호, 우물의 수를 묻는 보태후
  twStars() {
    const p = court(48, 24, N); p.paint(flat(20, 6, 56, 36), N, { tone: 0.6 }); const pts = [[26, 14], [33, 11], [40, 17], [48, 12], [56, 20], [64, 14], [70, 24], [60, 32], [48, 28], [36, 34], [28, 26]]; pts.slice(1).forEach((q, i) => p.line(E, 1, ...pts[i], ...q, 0.7)); for (const q of pts) p.paint(ellipse(...q, 1.6, 1.6), Y, { tone: 1.5 });
    p.paint(limb(18, 5, 1.6, 78, 5, 1.6), L, { tone: 0.9 }).paint(limb(18, 43, 1.6, 78, 43, 1.6), L, { tone: 0.9 });
    lord(p, 19, 90, 1.55, E, { beard: E, long: 2.6, look: 0.8, right: [6.6, -16] }); cui(p, 42, 92, 1.65, { look: -0.8, left: [-7.4, -15] }); lady(p, 64, 91, 1.55, INK.jujube, { hair: E, cloth: G, look: 0.6 }); tao(p, 83, 92, 1.55, { look: -0.8, pose: 'fold' }); return p;
  },
  // 불탄 천막 자리와 아직 따뜻한 솥
  twAshes() {
    const p = dusk(); ridge(p, INK.far, 44, 12, 8, 0); field(p, 44, D, -0.2); smoke(p, 72, 46, 0.9, -0.4); smoke(p, 20, 44, 0.7, -0.6);
    for (const [x, y, s] of [[20, 52, 0.9], [72, 54, 1.1]]) { p.paint(ellipse(x, y, 15 * s, 4 * s), B, { tone: 0.2 }); for (const d of [-10, -4, 3, 9]) p.paint(limb(x + d * s, y, 0.8, x + d * 0.4 * s, y - (13 - Math.abs(d) * 0.4) * s, 0.6), L, { tone: -0.6 }); }
    p.paint(ellipse(50, 84, 12, 3.4), B, { tone: 0.4 }); for (const x of [44, 50, 56]) p.paint(ellipse(x, 84, 2, 1.2), INK.dawn, { tone: 1 }); pot(p, 50, 84, 1.05); smoke(p, 50, 72, 0.4, 0.8);
    saran(p, 27, 92, 1.65, { look: 0.8, reach: [6.8, -11] }); haro(p, 76, 92, 1.55, { look: -0.8, left: [-3, -11], right: [2, -11] }); paper(p, 75, 74, 8, 6); return p;
  },
  // 남쪽과 서쪽을 함께 놓고 헤아리는 지도, 묶인 닭
  twMap() {
    const p = court(50, 42, O); lattice(p, 34, 10, 28, 20, INK.dawn); desk(p, 48, 66, 28); p.paint(shape([[24, 60], [72, 60], [76, 67], [20, 67]], { round: 0.05 }), C, { tone: 1.2 }); p.line(A, 3, 28, 64, 40, 61.6, 1.2).line(A, 3, 40, 61.6, 48, 65, 1.2).line(A, 3, 48, 65, 70, 63, 1.2); for (const [x, y, ink] of [[34, 63.6, Z], [58, 62, O], [62, 65.6, M]]) p.paint(ellipse(x, y, 1.5, 1.1), ink, { tone: 1.1 });
    cui(p, 18, 91, 1.65, { look: 0.8, right: [6.8, -13.4] }); wei(p, 78, 91, 1.6, O, { look: -0.8, left: [-6.6, -14], hat: O });
    for (const [x, d, ink] of [[42, -1, W], [53, 1, INK.ginger]]) { p.paint(curve([[x - d * 5, 85], [x - d * 7, 79], [x - d * 3, 82], [x + d * 3, 80], [x + d * 5, 85], [x, 90]]), ink, { tone: 0.8 }).paint(ellipse(x + d * 4.4, 78.6, 2, 2.2), ink, { tone: 1 }).paint(ellipse(x + d * 4.4, 76, 1.4, 1), R, { tone: 1 }).paint(limb(x + d * 6, 79, 0.6, x + d * 8, 79.6, 0.3), Y, { tone: 1 }); p.line(Y, 1, x - 1, 90, x - 1, 93, 0.8).line(Y, 1, x + 1, 90, x + 1, 93, 0.8); } p.line(L, 2, 42, 92, 54, 92, 1.2); return p;
  },
  // 431년 정월. 무릎으로 걸어 나와 두대전에게 술을 따르는 늙은 해근
  twWine() {
    const p = court(48, 36, R); lampTree(p, 16, 62, 34); lampTree(p, 80, 62, 34); tao(p, 48, 70, 1.35, { sit: true, look: 0 }); p.paint(flat(30, 66, 36, 3), O, { tone: 0.4 });
    kneeler(p, 28, 92, 1.75, L, { hat: E, skin: INK.skin }); kneeler(p, 70, 92, 1.75, O, { side: -1, hat: L, skin: INK.umber }); p.paint(curve([[42, 75], [54, 75], [51, 80], [45, 80]]), G, { tone: 1 }).paint(ellipse(48, 75, 6, 1.4), R, { tone: 0.6 }); flakes(p, 0, 1); return p;
  },
  // 431년. 평성에 모인 선비들. 손이 곱아 붓이 도망간다
  twScholars() {
    const p = room(50, 40, L, 58); lattice(p, 8, 10, 22, 22, E); flakes(p, 0, 3); lattice(p, 66, 10, 22, 22, E);
    for (const [x, ink, b] of [[20, M, INK.hair], [48, INK.jujube, E], [76, V, INK.hair]]) { lord(p, x, 60, 1.15, ink, { sit: true, beard: b, look: x < 48 ? 0.6 : -0.6 }); desk(p, x, 58, 10); paper(p, x, 56.4, 10, 3); }
    p.paint(ellipse(48, 78, 9, 3), I, { tone: 0.6 }); for (const x of [44, 48, 52]) p.paint(ellipse(x, 77, 2, 1.4), INK.dawn, { tone: 1.2 });
    person(p, 22, 92, 1.6, V, { hat: INK.hair, skin: T, robe: true, look: 0.8, right: [5.4, -14], left: [3, -13] }); quill(p, 34, 66, 0.8, -1); haro(p, 74, 92, 1.6, { look: -0.8, right: [1, -11], left: [-3, -11] }); glyphs(p, 66, 69, 13, 9, 4, 3, { blank: [2, 1] }); return p;
  },
  // 434년. 주인 없이 혼자 문 앞에 돌아온 말
  twRival() {
    const p = dusk(); ridge(p, INK.far, 40, 10, 4, 0); p.paint(flat(0, 18, 34, 56), L, { tone: 0.1, detail: planks }).paint(flat(6, 28, 24, 46), B, { tone: 0.2 }).paint(shape([[-2, 20], [40, 20], [34, 11], [-2, 9]], { round: 0 }), I, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }); field(p, 72, D, -0.1); lantern(p, 38, 30, 0.8);
    standing(p, 62, 90, 1.7, W, { saddle: Z, mane: E }); p.line(L, 2, 84, 66, 80, 84, 1).line(L, 2, 80, 84, 88, 88, 1); asu(p, 24, 92, 1.65, { look: 0.8, pose: 'down' }); for (let k = 0; k < 6; k += 1) p.paint(ellipse(92 - k * 5, 72 - k * 0.3, 1.3, 0.7), L, { tone: -0.5 }); return p;
  },
  // 산 아래 천막. 진건의 앞쪽 상처를 꿰매는 사란
  twScars() {
    const p = room(50, 44, L, 60); p.paint(shape([[-4, -4], [48, 2], [20, 62], [-4, 70]], { round: 0 }), H, { tone: -0.3, detail: fur }).paint(shape([[100, -4], [48, 2], [76, 62], [100, 70]], { round: 0 }), H, { tone: -0.1, detail: fur }); lantern(p, 48, 14, 0.9);
    const [x, y, s] = [40, 84, 1.8]; person(p, x, y, s, T, { hat: INK.hair, skin: T, robe: false, legs: L, sit: true, look: 0.8, left: [-5, -4], right: [4.6, -4] }); chinBeard(p, x, y + 6.4 * s, s, INK.hair, 1.4); for (const [a, b] of [[36, 74], [43, 72], [40, 80], [34, 82], [45, 80]]) p.line(R, 1, a - 2, b, a + 2, b + 1, 0.9).line(B, 1, a - 1, b - 1.4, a - 0.6, b + 1.6, 0.5).line(B, 1, a + 1, b - 1, a + 1.4, b + 2, 0.5);
    saran(p, 66, 92, 1.65, { look: -0.8, reach: [-6.6, -10] }); p.line(E, 3, 49, 76, 56, 72, 0.7); bowl(p, 84, 90, 1.1); p.paint(ellipse(15, 88, 7, 3), W, { tone: 0.9 }); lances(p, [90], 72, 46); return p;
  },
  // 439년. 고장성에 풀이 있느냐를 놓고 갈린 자리와 소 한 마리 생각
  twGrass() {
    const p = court(48, 28, O); p.paint(flat(24, 8, 48, 32), C, { tone: 0.8 }).paint(limb(22, 7, 1.6, 74, 7, 1.6), L, { tone: 0.9 }).paint(limb(22, 41, 1.6, 74, 41, 1.6), L, { tone: 0.9 }); p.paint(curve([[26, 26], [36, 20], [46, 25], [58, 18], [70, 26], [70, 38], [26, 38]]), INK.bamboo, { tone: 0.3 }); ox(p, 47, 37, 0.72, INK.leather);
    for (let k = 0; k < 9; k += 1) p.line(V, 3, 28 + k * 5, 38, 29 + k * 5, 34.6, 0.8);
    wei(p, 17, 91, 1.55, O, { look: 0.8, right: [6.4, -16], hat: O }); cui(p, 40, 92, 1.6, { look: -0.8, pose: 'fold' }); { const [x, y, s] = [65, 92, 1.8]; wei(p, x, y, s, L, { look: -0.4, right: [6.6, -9.4], left: [-6.6, -9.4] }); } wei(p, 86, 91, 1.45, INK.jujube, { beard: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 고장성 서쪽 문밖의 샘과 풀에 고개를 묻은 말
  twSpring() {
    const p = day(1.3); ridge(p, W, 40, 20, 9, 0.7); ridge(p, INK.far, 44, 8, 2, 0.4); p.paint(flat(54, 26, 42, 20), AD, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0) }); teeth(p, 26, 54, 96, -0.6); p.paint(flat(70, 34, 9, 12), B, { tone: 0.2 }); field(p, 44, INK.grass, 0.4);
    p.paint(curve([[62, 47], [70, 47], [60, 58], [66, 68], [50, 80], [56, 96], [20, 96], [30, 78], [48, 66], [48, 56]]), A, { tone: 1, detail: (x, y) => (Math.sin(y * 0.9 + x * 0.2) > 0.7 ? 1.2 : 0) });
    for (let i = 0; i < 26; i += 1) { const x = (i * 37) % 96, y = 54 + ((i * 23) % 40); p.line(V, 3, x, y, x + 1, y - 4, 0.8); }
    standing(p, 22, 74, 1, INK.horse); standing(p, 78, 72, 0.95, W); asu(p, 76, 92, 1.65, { look: -0.8, left: [-6, -18] }); for (const d of [-2, 0, 2]) p.line(V, 4, 66, 63, 65 + d, 55, 0.9); tao(p, 24, 93, 1.6, { look: 0.6, pose: 'hip' }); return p;
  },
  // 443년 녹혼곡. 먼지가 이는 골짜기와 다른 말을 하는 세 사람
  twDust() {
    const p = dusk(); ridge(p, INK.sand, 46, 16, 6, 0); field(p, 46, D, 0); dust(p, [[20, 48, 12], [38, 46, 14], [58, 47, 16], [78, 49, 12], [48, 40, 10]], 0.7); for (const [x, y] of [[26, 50], [44, 49], [62, 50], [74, 51]]) yurt(p, x, y, 0.36, { ink: C, trim: X });
    wei(p, 22, 92, 1.65, A, { hat: A, band: H, beard: null, look: 0.8, right: [8.4, -16] }); tao(p, 48, 92, 1.7, { look: -0.6, pose: 'fold' }); lord(p, 76, 92, 1.65, INK.sui, { look: -0.8, left: [-5, -14], right: [5, -14] }); return p;
  },
  // 444년. 바둑판을 밀치고 밭의 글을 내미는 고필
  twBrush() {
    const p = court(52, 34, O); lattice(p, 36, 8, 24, 22, E); wei(p, 55, 80, 1.15, INK.jujube, { look: -0.8, pose: 'open' }); tao(p, 80, 84, 1.6, { sit: true, look: -0.8 }); board(p, 56, 86, 1.25); bench(p, 56, 86, 10);
    const [x, y, s] = [26, 92, 1.75], a = at(x, y, s); person(p, x, y, s, O, { hat: INK.hair, skin: T, robe: true, look: 0.8, right: [8, -16], left: [-5, -12] }); chinBeard(p, x, y, s, INK.hair, 1.4); p.paint(curve([a(-4, -22), a(-3, -27), a(0, -34), a(3, -27), a(4, -22)]), O, { tone: 0.9 }).paint(limb(...a(-4, -22.4), 0.7 * s, ...a(4, -22.4), 0.7 * s), H, { tone: 0.9 }); scrollText(p, 39, 55, 11, 13, 4);
    for (const [u, v, ink] of [[48, 93, B], [62, 94, W], [70, 91, B], [43, 90, W]]) p.paint(ellipse(u, v, 1.3, 0.9), ink, { tone: 1 }); return p;
  },
  // 446년. 보리밭 옆 울리지 않은 종과 먼저 떠난 발자국
  twBell() {
    const p = gloom(); moon(p, 16, 14, 4); ridge(p, INK.far, 48, 10, 7, -0.4); field(p, 50, D, -0.4); wheat(p, 2, 74, 24, 13);
    for (const x of [44, 78]) p.paint(limb(x, 24, 2, x, 74, 2), R, { tone: 0 }); p.paint(shape([[36, 25], [86, 25], [78, 15], [44, 15]], { round: 0 }), I, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }).paint(limb(42, 29, 1.4, 80, 29, 1.4), L, { tone: 0.5 }); bronzeBell(p, 61, 58, 1.5);
    monk(p, 40, 92, 1.65, { look: 0.8, left: [-3, -12], right: [6, -13] }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(58 + k * 4.4, 90 - k * 1.7 + (k % 2) * 2.6, 1.6 - k * 0.08, 0.8), L, { tone: -0.9 }); for (const [x, y] of [[88, 70], [93, 68]]) person(p, x, y, 0.6, L, { hat: T, robe: true, back: true }); return p;
  },
  // 450년. 큰길가에 늘어선 역사 비석과 주인 잃은 붓
  twStone() {
    const p = dusk(); ridge(p, INK.far, 40, 9, 3, 0); field(p, 46, D, -0.1); p.paint(shape([[30, 96], [70, 96], [58, 46], [50, 46]], { round: 0 }), AD, { tone: 0.5 }); for (const [x, y, w, h] of [[42, 54, 7, 15], [66, 54, 7, 15], [32, 62, 10, 22], [76, 62, 10, 22]]) slab(p, x, y, w, h); slab(p, 14, 78, 18, 42);
    lord(p, 34, 93, 1.65, V, { look: 0.8, pose: 'fold', trim: C }); haro(p, 74, 93, 1.65, { old: true, look: -0.8, left: [-2.6, -11.4], right: [3, -11.4] }); quill(p, 68, 76, 1.1); woods(p, [[90, 60, 0.5]]); return p;
  },
  // 450년 겨울 팽성 문 앞. 사탕수수와 낙타를 주고받은 자리
  twCane() {
    const p = day(1); p.paint(flat(0, 14, 96, 44), K, { tone: 0.1, detail: (x, y) => ((Math.floor(y) % 6 === 0 || (Math.floor(x) + Math.floor(y / 6) * 5) % 11 === 0) ? -0.9 : 0.1) }); teeth(p, 14, 0, 96, -1.4); p.paint(shape([[34, 58], [34, 34], [48, 26], [62, 34], [62, 58]], { round: 0.4 }), B, { tone: 0.2 }).paint(flat(36, 36, 11, 22), L, { tone: 0.2, detail: planks }); flagAt(p, 84, 2, 14, M); field(p, 58, D, 0);
    camel(p, 17, 74, 0.86, { load: O }); lord(p, 34, 92, 1.65, A, { look: 0.8, right: [6.4, -14] }); lord(p, 70, 92, 1.65, M, { look: -0.8, left: [-6.4, -13] }); for (const [d, t] of [[0, -4], [2.6, -1], [5, 2], [7.4, 5]]) cane(p, 49 + d, 92, 30 - Math.abs(t), t); p.line(L, 2, 47, 80, 60, 80, 1.6); for (const x of [84, 92]) p.paint(ellipse(x, 88, 4, 5), L, { tone: 0.7 }).paint(limb(x - 2, 83, 1, x + 2, 83, 1), R, { tone: 0.9 }); return p;
  },
  // 과보산 꼭대기의 털 천막과 얼지 않는 장강
  twRiverTop() {
    const p = dusk(); ridge(p, INK.far, 34, 7, 11, 0.2); waves(p, A, 32, 0.4); glitter(p, 60, 36); for (const [x, y] of [[14, 38], [30, 36], [44, 40], [70, 37], [86, 41], [58, 35]]) p.paint(curve([[x - 4, y], [x + 4, y], [x + 3, y + 1.6], [x - 3, y + 1.6]]), L, { tone: 0.4 }).paint(shape([[x, y - 6], [x + 3.4, y - 1], [x, y - 1]], { round: 0 }), C, { tone: 0.8 });
    p.paint(curve([[-4, 98], [-4, 66], [20, 57], [52, 60], [80, 55], [100, 64], [100, 98]]), INK.grass, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 5) - 0.5) * 1.6 }).paint(curve([[52, 98], [66, 88], [52, 80], [66, 72], [58, 64], [63, 63], [73, 73], [60, 81], [74, 89], [66, 98]]), D, { tone: 0.6 });
    yurt(p, 84, 70, 1.05, { ink: C, trim: O }); tao(p, 22, 91, 1.65, { back: true }); { const [x, y, s] = [44, 92, 1.6], a = at(x, y, s); person(p, x, y, s, L, { hat: E, skin: INK.umber, look: 0.8, right: [2.4, -23] }); chinBeard(p, x, y, s, E, 1); p.paint(limb(...a(-4, -23), 1 * s, ...a(4, -23), 1 * s), H, { tone: 0.8 }); } camel(p, 84, 91, 0.7, { load: A }); return p;
  },
  // 451년 봄. 사람 없는 마을. 제비가 처마 대신 숲에 둥지를 지었다
  twSwallow() {
    const p = gloom(); ridge(p, INK.far, 46, 8, 5, -0.2); field(p, 48, INK.grass, -0.3); woods(p, [[74, 72, 1.5], [92, 66, 1.1]]);
    p.paint(flat(4, 40, 30, 26), AD, { tone: -0.3, detail: (x, y) => (cloud(x, y, 6, 5) - 0.6) * 1.8 }).paint(flat(14, 48, 9, 18), B, { tone: 0.1 }).paint(shape([[-2, 40], [12, 24], [22, 34], [16, 42]], { round: 0 }), L, { tone: -0.3 }); for (const [a, b, c, d] of [[34, 64, 44, 36], [24, 40, 40, 30], [8, 42, 28, 22]]) p.paint(limb(a, b, 1.2, c, d, 1), L, { tone: -0.5 });
    p.paint(curve([[60, 46], [72, 46], [70, 52], [62, 52]]), L, { tone: 0.5, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -1 : 0.3) }); for (const x of [63, 66, 69]) p.paint(ellipse(x, 45, 1.4, 1.5), N, { tone: 0.6 }).paint(ellipse(x, 44.6, 0.7, 0.5), Y, { tone: 1.2 }); swallow(p, 50, 40, 1.2); swallow(p, 40, 16, 1, -1); swallow(p, 64, 22, 0.9);
    saran(p, 26, 93, 1.55, { look: 0.8 }); basket(p, 12, 92, 0.8); haro(p, 52, 93, 1.55, { old: true, look: 0.6, right: [2, -11], left: [-2.6, -11] }); glyphs(p, 46, 71, 13, 8, 4, 3, { blank: [1, 1] }); return p;
  },
  // 451년 여름. 태자의 빈 책상 앞에 선 황제와 어린 황손
  twDoor() {
    const p = room(52, 44, A, 60); p.paint(flat(8, 8, 26, 52), N, { tone: 0.6 }).paint(flat(6, 6, 3, 55), L, { tone: 0.6 }).paint(flat(33, 6, 3, 55), L, { tone: 0.6 }); moon(p, 22, 18, 3.6); desk(p, 66, 68, 22); taper(p, 84, 68, 1.1);
    for (const [x, y] of [[50, 65], [58, 64], [66, 65.6], [74, 64], [62, 61.6], [70, 61]]) { paper(p, x, y, 9, 5); p.line(B, 1, x - 2.6, y - 0.6, x + 2.6, y - 1, 0.6).line(B, 1, x - 2.4, y + 1, x + 1.6, y + 0.8, 0.6); } for (const [x, y] of [[50, 90], [88, 88]]) { paper(p, x, y, 8, 4); p.paint(ellipse(x, y, 1.6, 1), N, { tone: 0.4 }); }
    tao(p, 26, 93, 1.75, { look: 0.8, pose: 'down' }); child(p, 66, 93, 1.15, A, { look: -0.8, right: [5, -16], left: [-4, -9] }); return p;
  },
  // 452년. 빈칸이 남은 글자책과 처음 붓을 잡은 소년
  twEmpty() {
    const p = court(48, 34, O); lampTree(p, 14, 62, 38); lampTree(p, 82, 62, 38); glyphs(p, 25, 10, 46, 34, 7, 5, { blank: [3, 2], tone: 1.3 }); p.paint(limb(23, 9, 1.6, 73, 9, 1.6), L, { tone: 0.9 }).paint(limb(23, 45, 1.6, 73, 45, 1.6), L, { tone: 0.9 });
    child(p, 42, 92, 1.4, O, { back: true, right: [4.4, -24] }); p.paint(limb(48, 60, 0.9, 49, 32, 0.8), INK.bamboo, { tone: 1 }).paint(ellipse(49, 30.4, 1.4, 2.4), B, { tone: 0.6 }); haro(p, 70, 92, 1.65, { old: true, look: -0.8, left: [-6, -13] }); return p;
  },
};
