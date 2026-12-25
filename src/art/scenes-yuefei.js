import { standing } from './beasts.js';
import { INK } from './palette.js';
import { fallen, gown, kneeler, person, rider } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { banner, fire, flakes, flame, glitter, hut, ridge, ship, starry } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { field, sun, wall } from './scenes-hellas.js';
import { bristle, dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { cart, paper, smoke, stones, tears } from './scenes-timur.js';
import { armorStand, bareTree, boat, bowl, captain, desk, elder, lantern, mound, palace, redFlag, room, scholar, slab, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';

// 악비 편의 배경. 물에 뜬 항아리, 무덤 앞의 활, 누워 움직이지 않은 밤, 말 이야기, 열두 개의 금패, 향을 인 백성, 등의 네 글자는
// 『송사』와 『악비 행실편년』에 적힌 장면이고, 자처럼 긴 날개관은 송나라 초상화에서 떠올렸다. 나머지 모습은 게임용 각색이다.

const Y = INK.yuejia, J = INK.jin, T = INK.tan, F = INK.pale, L = INK.leather, G = INK.bronze, B = INK.black, S = INK.steel, W = INK.snow, C = INK.cream, R = INK.rome, V = INK.leaf, N = INK.night, D = INK.dongting, A = INK.water;
const day = () => new Pixels().paint(FULL, A, { tone: 0.6, detail: (x, y) => y / 30 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.2 });
const thatch = (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.2);

// ---- 사람

// 악비. 흰 술을 단 은빛 투구, 흰 망토, 둥근 얼굴. plain이면 평상복, boy면 소년
function yue(p, x, y, s, { plain = false, boy = false, ink = N, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0; const at = (a, b) => [x + a * s, y + dy + b * s];
  if (boy || plain) {
    person(p, x, y, s, boy ? INK.sand : ink, { skin: F, hat: INK.hair, robe: !boy, legs: INK.stone, ...more });
    p.paint(ellipse(...at(0, -27.4), 1.7 * s, 1.6 * s), INK.hair, { tone: 0.7 }).paint(limb(...at(-1.4, -26), 0.35 * s, ...at(1.4, -26), 0.35 * s), Y, { tone: 1 });
    if (!boy && !more.back) bristle(p, x, y + dy, s, INK.hair, 0.1);
    return;
  }
  if (!more.sit && !more.back) p.paint(curve([at(-3.4, -17), at(-7.4, -10), at(-8.6, -1.6), at(-3, -2.6), at(3, -2.4), at(8.6, -1.4), at(7.4, -10), at(3.4, -17)]), W, { tone: -0.5, detail: (a) => (Math.floor((a - x) / s + 40) % 3 === 0 ? -0.7 : 0.1) });
  captain(p, x, y, s, Y, { metal: S, plume: W, cape: false, long: 0.1, skin: F, ...more });
  for (const side of [-1, 1]) p.paint(curve([at(side * 3.4, -22.6), at(side * 7, -26), at(side * 6.8, -29.6), at(side * 5, -27.4), at(side * 3.4, -25.4)]), G, { tone: 1 });
}
// 자처럼 길고 곧은 날개관의 벼슬아치
const official = (p, x, y, s, ink = V, { beard = INK.hair, long = 0.6, ...more } = {}) => {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { hat: B, robe: true, ...more });
  for (const side of [-1, 1]) p.paint(limb(x + side * 3 * s, y + dy - 24 * s, 0.6 * s, x + side * 13 * s, y + dy - 24.4 * s, 0.45 * s), B, { tone: 1.2 });
  p.paint(curve([[x - 3 * s, y + dy - 24 * s], [x - 2.8 * s, y + dy - 28.4 * s], [x + 2.8 * s, y + dy - 28.4 * s], [x + 3 * s, y + dy - 24 * s]]), B, { tone: 0.9 });
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, long);
};
// 악가군의 군사. 챙이 둥근 전립에 붉은 술
const trooper = (p, x, y, s, ink = Y, more = {}) => {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, S, { hat: L, skin: T, robe: false, legs: ink, ...more });
  p.paint(ellipse(x, y + dy - 23 * s, 5.8 * s, 1.5 * s), L, { tone: 1 }).paint(curve([[x - 2.8 * s, y + dy - 23.6 * s], [x - 2 * s, y + dy - 27 * s], [x + 2 * s, y + dy - 27 * s], [x + 2.8 * s, y + dy - 23.6 * s]]), L, { tone: 0.6 }).paint(ellipse(x, y + dy - 27.4 * s, 1.4 * s, 1.2 * s), ink, { tone: 1.1 });
};
// 금나라 사람. 털을 두른 투구와 여우 꼬리
const jurchen = (p, x, y, s, { ink = J, beard = INK.hair, tall = false, ...more } = {}) => {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { hat: INK.iron, skin: T, robe: true, ...more });
  p.paint(curve([[x - 3.6 * s, y + dy - 23 * s], [x - 2.6 * s, y + dy - 27.4 * s], [x, y + dy - 29 * s], [x + 2.6 * s, y + dy - 27.4 * s], [x + 3.6 * s, y + dy - 23 * s]]), tall ? G : INK.iron, { tone: 0.6 }).paint(limb(x - 3.8 * s, y + dy - 22.8 * s, 1.1 * s, x + 3.8 * s, y + dy - 22.8 * s, 1.1 * s), INK.hide, { tone: 0.8 });
  for (const side of [-1, 1]) p.paint(curve([[x + side * 3.6 * s, y + dy - 23.6 * s], [x + side * 6 * s, y + dy - 21 * s], [x + side * 5.6 * s, y + dy - 14 * s], [x + side * 4 * s, y + dy - 19 * s]]), INK.hide, { tone: 0.4 });
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, 0.4);
};
const mother = (p, x, y, s, { old = true, ink = V, ...more } = {}) => gown(p, x, y, s, ink, old ? INK.silver : INK.hair, { skin: F, ...more });
const farmer = (p, x, y, s, ink = INK.stone, more = {}) => person(p, x, y, s, ink, { skin: T, hat: INK.hair, robe: false, legs: INK.sand, ...more });

// ---- 물건

// ‘악’ 자 깃발
const yueFlag = (p, x, y, h, s = 1, ink = Y) => {
  p.paint(limb(x, y, 0.8 * s, x, y + h, 0.8 * s), L, { tone: 0.6 }).paint(ellipse(x, y - 1.4 * s, 1.3 * s, 1.8 * s), S, { tone: 1.2 }).paint(shape([[x + 0.8 * s, y + s], [x + 15 * s, y + s], [x + 15 * s, y + 18 * s], [x + 0.8 * s, y + 18 * s]], { round: 0.06 }), ink, { tone: 0.6 });
  const at = (a, b, c, d) => p.paint(limb(x + (2.2 + a) * s, y + (3 + b) * s, 0.5 * s, x + (2.2 + c) * s, y + (3 + d) * s, 0.5 * s), W, { tone: 1.6, edge: false });
  at(3, 1, 8, 0); at(3, 1, 3, 6.6); at(3, 3.4, 9, 3.4); at(7, 3.4, 7, 6.6); at(0.6, 6.8, 11, 6.8); at(5.8, 8.6, 5.8, 13); at(1.8, 10, 1.8, 13); at(9.8, 10, 9.8, 13); at(1.8, 13, 9.8, 13);
};
const incense = (p, x, y, s = 1) => { p.paint(curve([[x - 4 * s, y - 4 * s], [x + 4 * s, y - 4 * s], [x + 3 * s, y], [x - 3 * s, y]]), G, { tone: 0.8 }); for (const dx of [-1.8, 0, 1.8]) p.paint(limb(x + dx * s, y - 4 * s, 0.3 * s, x + dx * s, y - 9 * s, 0.3 * s), L, { tone: 0.8 }).paint(ellipse(x + dx * s, y - 9.4 * s, 0.5 * s, 0.5 * s), R, { tone: 1.8 }); p.line(W, 3, x, y - 11 * s, x + 2 * s, y - 15 * s, 0.6).line(W, 4, x + 2 * s, y - 15 * s, x - 1 * s, y - 20 * s, 0.5); };
const plum = (p, x, y, s) => { bareTree(p, x, y, s); for (let i = 0; i < 26; i += 1) p.paint(ellipse(x + (noise(i, 1, 5) - 0.5) * 30 * s, y - (18 + noise(i, 2, 5) * 15) * s, 1.1 * s, 1.1 * s), W, { tone: 1.2, edge: false }); };
// 점으로 찍은 글자. unit은 점 하나의 크기
const glyph = (p, x, y, rows, unit = 1, ink = N) => rows.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') p.paint(flat(x + i * unit, y + j * unit, unit * 1.05, unit * 1.05), ink, { tone: 0.3, edge: false }); }));
const LOYAL = ['.....#.....', '.#########.', '.#...#...#.', '.#########.', '.....#.....', '.....#.....', '..#...#..#.', '#.#..#....#', '#.#.....#.#', '..#.....#..', '...#####...'];
// 투구를 쓰고 말에 앉은 악비
const mounted = (p, x, y, s, options = {}) => {
  p.paint(curve([[x - s, y - 18 * s], [x - 8 * s, y - 15 * s], [x - 12 * s, y - 7 * s], [x - 5 * s, y - 8 * s], [x + s, y - 11 * s]]), W, { tone: -0.3 });
  rider(p, x, y, s, W, W, { hat: S, skin: F, saddle: Y, run: false, ...options });
  p.paint(curve([[x + 2 * s, y - 28 * s], [x - 2 * s, y - 31 * s], [x - 7 * s, y - 28 * s], [x - 8 * s, y - 23 * s], [x - 4 * s, y - 25 * s], [x, y - 26 * s]]), W, { tone: 0.9 }).paint(limb(x - 2.4 * s, y - 24.6 * s, 0.6 * s, x + 5.4 * s, y - 24.6 * s, 0.6 * s), G, { tone: 1 }).paint(curve([[x - 0.6 * s, y - 24 * s], [x - 3 * s, y - 28 * s], [x - 2.4 * s, y - 31 * s], [x - 0.4 * s, y - 29 * s], [x + 1.4 * s, y - 25.4 * s]]), G, { tone: 1.1 });
};
const longSpear = (p, x, y, x2, y2) => { p.paint(limb(x, y, 0.8, x2, y2, 0.8), INK.iron, { tone: 0.9 }).paint(ellipse(x2, y2 - 2, 1.5, 3.4), S, { tone: 1.4 }).paint(ellipse(x2, y2 + 3, 2, 1.8), W, { tone: 1 }); };
const bowOf = (p, x, y, s) => p.paint(curve([[x, y - 11 * s], [x + 4 * s, y - 6 * s], [x + 3 * s, y], [x + 4 * s, y + 6 * s], [x, y + 11 * s], [x + 2.4 * s, y + 5 * s], [x + 1.4 * s, y], [x + 2.4 * s, y - 5 * s]]), L, { tone: 0.8 }).line(C, 3, x, y - 11 * s, x, y + 11 * s, 0.6);
const snowField = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone: -0.4, detail: (x, y) => (cloud(x * 0.6, y * 1.6, 12, 4) - 0.5) * 1.6 });
const river = (p, top, h, tone = 0) => p.paint(flat(0, top, SIZE, h), A, { tone, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.2) * 1.4) % 4 === 0 ? 0.9 : -0.1) });
const mat = (p, y, half, mid = 48) => p.paint(shape([[mid - half + 6, y], [mid + half - 6, y], [mid + half, y + 12], [mid - half, y + 12]], { round: 0 }), INK.bamboo, { tone: 0.3, detail: thatch });

export const YUEFEI = {
  // 큰물에 떠내려가는 항아리 속의 어머니와 아기
  yfJar() {
    const p = gloom(); ridge(p, INK.far, 34, 12, 4, -0.2); river(p, 32, 64, -0.2);
    for (const [x, y, s] of [[14, 42, 0.8], [80, 40, 0.7]]) p.paint(shape([[x - 15 * s, y], [x - 9 * s, y - 11 * s], [x + 9 * s, y - 11 * s], [x + 15 * s, y]], { round: 0.1 }), INK.bamboo, { tone: -0.1, detail: thatch });
    for (let i = 0; i < 9; i += 1) { const [x, y] = [noise(i, 3, 8) * 96, 46 + i * 5.6]; p.paint(curve([[x - 12, y], [x - 5, y - 3], [x + 3, y - 1], [x + 11, y - 3], [x + 14, y], [x + 2, y + 2]]), W, { tone: -0.1, edge: false }); }
    p.paint(limb(8, 66, 2, 34, 60, 1.6), L, { tone: 0.2 }).paint(limb(22, 63, 1, 18, 54, 0.7), L, { tone: 0.2 }).paint(limb(74, 86, 1.8, 95, 80, 1.6), L, { tone: 0.1 });
    p.paint(ellipse(48, 53, 19, 6), L, { tone: -1.2 });
    mother(p, 46, 66, 1.65, { old: false, ink: INK.sand, look: 0.8 }); p.paint(ellipse(55, 51, 6.4, 4.6), W, { tone: 0.7 }).paint(ellipse(59, 47, 3.2, 3.1), F, { tone: 1 }).paint(ellipse(59.6, 44.8, 2.6, 1.3), INK.hair, { tone: 0.4 }).paint(limb(57.6, 47.4, 0.35, 58.6, 47.4, 0.35), B, { edge: false }).paint(limb(60, 47.2, 0.35, 61, 47.2, 0.35), B, { edge: false }); p.paint(limb(38, 45, 2, 50, 53, 1.8), INK.sand, { tone: 0.8 }).paint(ellipse(52, 53, 1.7, 1.5), F, { tone: 0.6 });
    p.paint(curve([[28, 56], [68, 56], [72, 68], [68, 82], [60, 90], [36, 90], [28, 82], [24, 68]]), INK.horse, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0.1) }).paint(curve([[27, 53], [31, 57], [48, 60], [65, 57], [69, 53], [69, 58], [48, 64], [27, 58]]), INK.horse, { tone: 1.1 }).paint(ellipse(36, 72, 2.4, 7), INK.horse, { tone: 1.5, edge: false });
    p.paint(curve([[14, 86], [30, 81], [46, 86], [62, 81], [82, 87], [66, 92], [48, 90], [28, 93]]), W, { tone: 0.6, edge: false }); rain(p, 5);
    return p;
  },
  // 스승의 무덤 앞에서 하늘로 활을 쏘는 소년과 뒤에서 지켜보는 아버지
  yfTomb() {
    const p = dusk(); sun(p, 20, 26, 6); ridge(p, INK.far, 44, 18, 6, 0.2); field(p, 46, INK.grass, -0.5); pine(p, 84, 60, 1);
    mound(p, 66, 70, 15, 13, L, true); slab(p, 66, 74, 9, 13); for (const [x, y] of [[58, 78], [66, 80], [74, 78]]) bowl(p, x, y, 1, W); incense(p, 66, 86, 0.8);
    yue(p, 34, 92, 2, { boy: true, look: 0.8, left: [6.6, -20], right: [1, -17] }); bowOf(p, 47, 52, 1.1); p.paint(limb(36, 58, 0.5, 58, 44, 0.5), L, { tone: 1 }).paint(ellipse(59, 43.4, 1.2, 1), S, { tone: 1.4 });
    p.paint(shape([[8, 88], [21, 86], [24, 93], [10, 95]], { round: 0.3 }), N, { tone: 0.6, detail: thatch });
    farmer(p, 11, 74, 1.15, INK.stone, { look: 0.8, pose: 'fold' }); bristle(p, 11, 74, 1.15, INK.hair, 0.5);
    return p;
  },
  // 도적의 진영 한가운데서 잔을 받는 악비, 달려들다 넘어진 사람
  yfCamp() {
    const p = starry(); ridge(p, INK.far, 46, 20, 5, -0.6); field(p, 48, INK.grass, -1.1); for (const [x, s] of [[14, 1], [84, 1.1], [50, 0.8]]) tentAt(p, x, 56, s, L, -0.3);
    fire(p, 48, 80, 0.6);
    farmer(p, 20, 78, 1.35, L, { pose: 'raise', look: 0.8 }); farmer(p, 78, 77, 1.3, INK.stone, { pose: 'open', look: -0.8 }); farmer(p, 92, 84, 1.4, L, { pose: 'fold', look: -0.8 });
    fallen(p, 80, 93, 1.4, INK.stone, { side: -1 });
    yue(p, 34, 94, 1.9, { look: 0.8, right: [5.8, -14], pose: 'down' }); bowl(p, 46, 66, 1.4, W);
    farmer(p, 60, 93, 1.75, INK.bandit, { look: -0.8, left: [-6, -13], right: [4, -8] }); p.paint(limb(53.6, 53, 1, 66.4, 53, 1), R, { tone: 0.9 }); bristle(p, 60, 93, 1.75, INK.hair, 0.4); return p;
  },
  // 늙은 장군이 펼친 진법 그림을 접는 젊은 장수
  yfMap() {
    const p = room(48, 44); armorStand(p, 86, 66, 1.1); taper(p, 16, 60, 1.2);
    captain(p, 24, 88, 1.8, R, { metal: G, plume: W, beard: INK.silver, long: 1, look: 0.8, right: [6, -12] });
    yue(p, 72, 90, 1.85, { look: -0.8, left: [-6, -12], right: [3, -10] });
    desk(p, 48, 72, 22); p.paint(shape([[30, 66], [66, 66], [70, 73], [26, 73]], { round: 0 }), C, { tone: 0.8 }); for (let i = 0; i < 9; i += 1) p.paint(flat(33 + (i % 3) * 8 + Math.floor(i / 3) * 2, 67 + Math.floor(i / 3) * 2, 4, 1), i % 2 ? R : B, { tone: 0.6, edge: false }); p.paint(shape([[62, 60], [73, 63], [70, 73], [62, 72]], { round: 0.1 }), C, { tone: 1.3 }); return p;
  },
  // 벼슬을 빼앗긴 글과, 벌떡 일어나 맞이하는 장소
  yfLetter() {
    const p = room(46, 40, { ink: L, floor: INK.stone }); p.paint(flat(40, 12, 16, 30), C, { tone: 0.3 }); for (const [y, w] of [[16, 9], [21, 6], [26, 10], [31, 7], [36, 9]]) p.paint(flat(48 - w / 2, y, w, 2), B, { tone: 0.4, edge: false });
    official(p, 30, 88, 1.8, R, { look: 0.8, right: [6.8, -13], left: [-5, -12], long: 0.7 }); yue(p, 70, 91, 1.8, { plain: true, look: -0.8, left: [-4, -13], right: [-1, -12] });
    desk(p, 10, 72, 14); paper(p, 12, 70, 12, 5); taper(p, 4, 72, 1); for (const [x, y] of [[84, 88], [89, 91], [80, 93]]) paper(p, x, y, 8, 5); return p;
  },
  // 석문산 밑, 모두 술렁이는데 홀로 누운 대장
  yfStoneGate() {
    const p = starry(); p.paint(shape([[0, 6], [24, 2], [32, 24], [30, 50], [0, 54]], { round: 0.15 }), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y * 0.5, 6, 3) - 0.5) * 2 }).paint(shape([[96, 0], [70, 4], [64, 26], [68, 50], [96, 54]], { round: 0.15 }), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x, y * 0.5, 6, 7) - 0.5) * 2 }); ridge(p, INK.far, 50, 10, 3, -0.6); mud(p, 50, -0.9);
    for (const [x, y, s, l] of [[14, 72, 1.15, 0.8], [32, 68, 1.05, 0.8], [66, 69, 1.1, -0.8], [84, 74, 1.2, -0.8]]) trooper(p, x, y, s, Y, { look: l, pose: x === 32 ? 'raise' : x === 66 ? 'point' : 'open' });
    fire(p, 49, 72, 0.42); mat(p, 80, 32, 46);
    p.paint(curve([[24, 88], [30, 80], [46, 78], [64, 80], [76, 85], [76, 91], [50, 93], [28, 92]]), N, { tone: 0.5, detail: thatch }).paint(ellipse(24, 85, 7, 6), F, { tone: 0.6 }).paint(curve([[16, 84], [18, 77], [26, 76], [31, 80], [26, 81], [22, 82]]), INK.hair, { tone: 0.4 }); p.paint(limb(21, 86, 0.4, 24, 86.4, 0.4), B, { edge: false }).paint(limb(26, 85, 0.4, 28, 85, 0.4), B, { edge: false }).paint(ellipse(24.6, 89, 1.2, 0.5), R, { tone: 0, edge: false });
    p.paint(limb(40, 82, 2.4, 52, 83, 2), S, { tone: 0.5 }).paint(ellipse(54, 83, 2.2, 2), F, { tone: 0.6 }); for (const x of [60, 65]) p.paint(flat(x, 82, 2, 5), W, { tone: 0.8 }).paint(ellipse(x + 1, 84, 0.8, 1), R, { tone: 0.6, edge: false }); return p;
  },
  // 숨을 거두며 북쪽을 가리키는 종택
  yfZongze() {
    const p = room(36, 42, { ink: INK.rock }); p.paint(flat(62, 10, 28, 36), N, { tone: 0.4, detail: (x, y) => (Math.floor(x + y * 3) % 17 === 0 ? 1.6 : 0) }).paint(limb(61, 9, 1.4, 91, 9, 1.4), L, { tone: 0.6 }).paint(limb(61, 47, 1.4, 91, 47, 1.4), L, { tone: 0.6 }); for (let i = 0; i < 16; i += 1) { const [x, y] = [64 + noise(i, 1, 9) * 23, 12 + noise(i, 2, 9) * 28]; p.line(W, 1, x + 1.4, y, x, y + 5, 0.7); }
    p.paint(flat(8, 68, 62, 14), L, { tone: 0.2 }).paint(flat(6, 82, 5, 8), L, { tone: 0 }).paint(flat(66, 82, 5, 8), L, { tone: 0 });
    p.paint(ellipse(17, 64, 9, 5), C, { tone: 0.6 }).paint(curve([[20, 70], [28, 60], [46, 60], [68, 64], [70, 72], [40, 74]]), INK.byzantium, { tone: 0.3, detail: thatch });
    p.paint(ellipse(21, 56, 6.4, 7), F, { tone: 0.5 }).paint(curve([[14, 53], [16, 47], [23, 45], [28, 49], [24, 51], [19, 52]]), INK.silver, { tone: 0.8 }).paint(curve([[18, 60], [26, 58], [30, 66], [25, 71], [19, 66]]), INK.silver, { tone: 1 }); p.paint(ellipse(22.6, 55, 0.8, 0.8), B, { edge: false }).paint(ellipse(26, 54.6, 0.7, 0.8), B, { edge: false });
    p.paint(limb(30, 63, 2.6, 46, 52, 2), W, { tone: 0.6 }).paint(limb(46, 52, 1.6, 53, 47, 1.2), F, { tone: 0.5 }).paint(limb(53, 47, 0.7, 57, 44.6, 0.6), F, { tone: 0.7 });
    yue(p, 78, 92, 1.75, { look: -0.8, pose: 'fold' }); tears(p, 78, 92, 1.75); kneeler(p, 48, 93, 1.4, Y, { side: -1, hat: S }); return p;
  },
  // 떠나는 군대와 남훈문의 저녁 해
  yfKaifeng() {
    const p = dusk(); sun(p, 60, 24, 7); wall(p, 36, 18, INK.stone, { towers: [8, 88], tone: 0.1 }); gate(p, 48, 56, 0.95, 0.2); field(p, 54, INK.sand, -0.3); p.paint(shape([[42, 55], [55, 55], [80, 96], [12, 96]], { round: 0 }), INK.sand, { tone: 0.4 });
    for (const [x, y, s] of [[38, 65, 0.7], [56, 66, 0.72], [32, 72, 0.85]]) trooper(p, x, y, s, Y, { back: true }); cart(p, 72, 74, 0.7);
    official(p, 22, 92, 1.6, INK.byzantium, { look: -0.8, pose: 'open' }); yue(p, 60, 93, 1.95, { back: true, left: [-5, -7.4], right: [5.8, -20] }); return p;
  },
  // 굶주린 진영. 물 같은 죽과 멀리 밥 짓는 연기
  yfHungry() {
    const p = gloom(); ridge(p, INK.far, 42, 14, 6, 0); field(p, 44, INK.sand, -0.5); hut(p, 76, 52, 0.9); smoke(p, 80, 38, 0.6, 0.6); bareTree(p, 12, 60, 1.2); flakes(p, 24, 3);
    for (const [x, y, s, l] of [[24, 72, 1.1, 0.8], [58, 70, 1.05, 0.8], [90, 78, 1.1, -0.8]]) trooper(p, x, y, s, Y, { sit: true, look: l });
    p.paint(limb(48, 76, 0.7, 40, 92, 0.7), L).paint(limb(48, 76, 0.7, 56, 92, 0.7), L).paint(ellipse(48, 85, 7, 5), B, { tone: 0.6 }).paint(ellipse(48, 81.4, 6, 1.6), A, { tone: 1.2 }); flame(p, 48, 93, 0.3);
    yue(p, 22, 84, 1.7, { sit: true, look: 0.8, right: [6, -11] }); bowl(p, 33, 78, 1.4, W); captain(p, 74, 84, 1.7, Y, { sit: true, cape: false, look: -0.8, left: [-5, -11], beard: null }); bowl(p, 64, 78, 1.4, W); return p;
  },
  // 사당에 걸린 악비의 그림과 절하는 사람들
  yfShrine() {
    const p = room(48, 34, { ink: R, floor: INK.stone, window: false }); p.paint(flat(32, 8, 32, 44), C, { tone: 0.6 }).paint(flat(30, 6, 36, 3), L, { tone: 0.9 }).paint(flat(30, 51, 36, 3), L, { tone: 0.9 }); yue(p, 48, 49, 1.25, { look: 0 }); longSpear(p, 57, 48, 58, 14);
    desk(p, 48, 60, 20); incense(p, 48, 60, 1); taper(p, 32, 60, 1); taper(p, 64, 60, 1); for (const x of [38, 58]) p.paint(ellipse(x, 58, 2.6, 2.4), R, { tone: 1 });
    kneeler(p, 26, 82, 1.35, INK.sand, { side: 1, hat: INK.silver, skin: T }); kneeler(p, 44, 92, 1.5, V, { side: 1, skin: T }); mother(p, 12, 92, 1.3, { old: false, ink: A });
    yue(p, 78, 93, 1.85, { plain: true, look: -0.8, right: [2, -21], left: [-5, -8] }); return p;
  },
  // 어머니에게 약사발을 올리는 악비
  yfMother() {
    const p = room(44, 46); p.paint(flat(4, 66, 48, 12), L, { tone: 0.3 }).paint(flat(4, 78, 4, 10), L).paint(flat(48, 78, 4, 10), L); p.paint(curve([[4, 66], [6, 58], [30, 60], [50, 62], [52, 68]]), INK.byzantium, { tone: 0.3, detail: thatch });
    mother(p, 24, 74, 1.7, { look: 0.8 }); p.paint(curve([[8, 72], [12, 62], [28, 60], [44, 64], [50, 72], [30, 76]]), INK.byzantium, { tone: 0.5, detail: thatch });
    yue(p, 66, 93, 1.95, { plain: true, look: -0.8, left: [-6, -13], right: [-4.4, -12.4] }); bowl(p, 54, 68, 1.7, W); p.line(W, 4, 54, 62, 56, 56, 0.6).line(W, 4, 56, 56, 53, 50, 0.6);
    p.paint(ellipse(87, 82, 6, 5), INK.horse, { tone: 0.5 }).paint(limb(81, 79, 1, 77, 76, 1), INK.horse, { tone: 0.6 }).paint(limb(87, 77, 0.8, 87, 73, 1.2), INK.horse, { tone: 0.8 }); flame(p, 87, 93, 0.3); armorStand(p, 88, 62, 0.9); return p;
  },
  // 모래섬의 불빛과 배, 언 벼루에 글을 쓰는 악비
  yfIsland() {
    const p = starry(); river(p, 38, 26, -0.7); p.paint(curve([[20, 46], [40, 40], [72, 40], [94, 46], [70, 50], [34, 50]]), INK.sand, { tone: -0.5 }); for (const [x, y] of [[36, 45], [48, 43], [60, 45], [72, 43], [82, 46]]) { p.paint(shape([[x - 4, y + 1], [x, y - 4], [x + 4, y + 1]], { round: 0.1 }), L, { tone: 0 }).paint(ellipse(x, y + 1, 1, 1.2), INK.dawn, { tone: 2.6 }).line(INK.dawn, 3, x, 51, x, 56, 0.6); } boat(p, 16, 56, 0.6, { sail: null }); snowField(p, 62); flakes(p, 34, 7);
    desk(p, 48, 78, 17); p.paint(shape([[38, 74], [58, 74], [61, 79], [35, 79]], { round: 0 }), C, { tone: 0.9 }); lantern(p, 84, 70, 1.1); p.paint(limb(84, 60, 0.7, 84, 46, 0.7), L);
    yue(p, 26, 90, 1.75, { look: 0.8, right: [6, -12] }); p.paint(limb(36.6, 68, 0.6, 39, 75, 0.5), L).paint(ellipse(39.2, 76, 0.7, 1.2), B); trooper(p, 74, 92, 1.7, Y, { look: -0.8, left: [-3, -17], right: [-0.6, -16.6] }); return p;
  },
  // 장용과 일장청이 고향에서 온 편지를 펼치다
  yfLetterHome() {
    const p = day(); ridge(p, INK.far, 44, 20, 5, 0.3); field(p, 46, INK.grass, -0.3); for (const x of [14, 82]) tentAt(p, x, 58, 1, INK.stone, 0.2); redFlag(p, 48, 26, 32, 1, INK.bandit);
    for (const [x, s] of [[26, 0.8], [68, 0.8]]) farmer(p, x, 66, s, L, { pose: 'open' });
    captain(p, 36, 92, 2, INK.bandit, { metal: INK.iron, plume: L, look: 0.6, left: [-3, -13], right: [5.4, -13] }); paper(p, 44, 66, 12, 9); for (let i = 0; i < 4; i += 1) p.line(B, 1, 40 + i * 2.6, 63, 40 + i * 2.6, 69, 0.7);
    gown(p, 68, 93, 1.95, R, INK.hair, { skin: F, look: -0.8 }); p.paint(limb(82, 94, 0.9, 88, 54, 0.9), S, { tone: 1.1 }).paint(limb(84, 80, 1, 78, 79, 1), G, { tone: 1 }); trooper(p, 10, 93, 1.5, Y, { look: 0.8, pose: 'fold' }); return p;
  },
  // 고갯길을 메운 깃발과 달아나는 도적
  yfMarch() {
    const p = day(); ridge(p, INK.far, 40, 30, 7, 0.1); ridge(p, INK.pine ?? V, 54, 22, 4, -0.5); field(p, 54, INK.grass, -0.4); p.paint(curve([[60, 52], [72, 58], [52, 68], [80, 82], [70, 96], [18, 96], [34, 80], [30, 66]]), INK.sand, { tone: 0.4 });
    yueFlag(p, 10, 14, 50, 1.15); yueFlag(p, 32, 26, 34, 0.75); yueFlag(p, 70, 30, 24, 0.55);
    for (const [x, y, s] of [[62, 62, 0.6], [55, 66, 0.7], [47, 70, 0.8], [58, 74, 0.9]]) trooper(p, x, y, s, Y, { look: -0.6 });
    yue(p, 32, 93, 1.9, { look: 0.8, right: [6.6, -13] }); captain(p, 72, 94, 1.8, Y, { metal: G, plume: R, look: -0.8, pose: 'fold' }); return p;
  },
  // 묶인 양재흥 앞에서 밧줄을 끊는 악비
  yfPardon() {
    const p = dusk(); ridge(p, INK.rock, 46, 26, 5, -0.4); mud(p, 48, -0.3); for (const x of [10, 88]) tentAt(p, x, 60, 0.9, Y, -0.2); yueFlag(p, 80, 16, 40, 0.8);
    trooper(p, 24, 74, 1.2, Y, { look: 0.8, pose: 'point' }); captain(p, 86, 84, 1.45, Y, { metal: G, plume: R, look: -0.8, pose: 'fold' });
    kneeler(p, 60, 91, 2, A, { side: -1, skin: F }); for (const y of [66, 71, 76]) p.paint(limb(50, y, 0.9, 68, y + 1, 0.9), INK.sand, { tone: 0.9 });
    yue(p, 32, 94, 1.95, { look: 0.8, right: [7, -12] }); p.paint(limb(45, 71, 1.1, 56, 62, 0.8), S, { tone: 1.4 }).paint(limb(44, 69, 1, 47, 73.6, 1), G, { tone: 1 }); p.paint(curve([[56, 74], [50, 80], [54, 86], [48, 90]]), INK.sand, { tone: 1 }); return p;
  },
  // 등불 밑에서 네 번째 상소를 쓰다
  yfPlea() {
    const p = room(46, 50, { glow: 20 }); p.paint(flat(12, 14, 18, 22), N, { tone: 0.3 }).paint(ellipse(22, 22, 3, 3), C, { tone: 2 }); wall(p, 32, 4, B, { towers: [21], from: 13, to: 30 });
    desk(p, 48, 72, 26); paper(p, 48, 71, 18, 6); taper(p, 70, 72, 1.5); for (const [x, y] of [[14, 88], [22, 92], [8, 94]]) paper(p, x, y, 8, 6); p.paint(ellipse(30, 71, 4, 1.8), B, { tone: 0.8 });
    yue(p, 48, 80, 1.8, { plain: true, look: 0.2, right: [3, -8], left: [-4, -7] }); p.paint(flat(22, 72, 52, 4, -0.3), L, { tone: 0.7 }).paint(shape([[38, 67], [58, 67], [60, 72], [36, 72]], { round: 0 }), C, { tone: 1 }); for (let i = 0; i < 5; i += 1) p.line(B, 1, 41 + i * 3, 68, 41 + i * 3, 71, 0.6); p.paint(limb(54, 60, 0.6, 51, 68, 0.6), L, { tone: 1 });
    p.paint(flat(24, 76, 3, 14), L, { tone: -0.4 }).paint(flat(69, 76, 3, 14), L, { tone: -0.4 }); scholar(p, 82, 92, 1.7, INK.byzantium, { look: -0.8, left: [-6, -13], right: [-4, -12] }); return p;
  },
  // 황제가 내리는 ‘정충악비’ 깃발
  yfBanner() {
    const p = palace(); throne(p, 26, 72, 1.1); official(p, 26, 76, 1.55, R, { look: 0.8, long: 0.1, right: [7, -13] }); p.paint(limb(48, 22, 0.9, 48, 62, 0.9), L).paint(limb(38, 22, 0.8, 62, 22, 0.8), L);
    p.paint(shape([[40, 24], [60, 24], [60, 60], [40, 60]], { round: 0.03 }), Y, { tone: 0.5 }).paint(shape([[42, 26], [58, 26], [58, 58], [42, 58]], { round: 0.03 }), C, { tone: 0.8 }); glyph(p, 45.6, 27, ['..#....#...', '#.#.#######', '.###...#...', '..#..#####.', '#####..#...', '..#..######', '.###.#...#.', '#.#..#####.', '..#..#...#.', '..#..#####.', '..#..#...##'], 0.72, B); glyph(p, 45.6, 35, LOYAL, 0.72, B); glyph(p, 45.6, 43, ['.......##..', '..#####....', '..#........', '..########.', '..#....#...', '..#....#...', '###########', '.....#.....', '.#...#...#.', '.#...#...#.', '.#########.'], 0.72, B); glyph(p, 45.6, 51, ['######.#...', '....##.....', '.....#.##..', '..##.##....', '##.#..#..#.', '...#...###.', '######.....', '.#.#.###...', '.#.#...##..', '#..#....#.#', '#..#.....##'], 0.72, B);
    yue(p, 74, 92, 1.9, { look: -0.8, left: [-6.4, -14], right: [-5, -12] }); p.paint(limb(58, 60, 0.6, 62, 66, 0.6), Y); bowl(p, 14, 90, 1.6, W); return p;
  },
  // 강 한가운데 멈춘 배
  yfRiverPlan() {
    const p = day(); ridge(p, INK.far, 38, 18, 8, 0.4); river(p, 38, 58, 0.2); wall(p, 34, 6, INK.stone, { towers: [70, 86], from: 62, to: 96 }); for (const [x, y, s] of [[12, 52, 0.6], [80, 56, 0.7]]) boat(p, x, y, s); glitter(p, 28, 46);
    p.paint(limb(18, 30, 1, 18, 84, 1.2), L, { tone: 0.5 }).paint(shape([[19, 32], [46, 28], [48, 60], [20, 64]], { round: 0.1 }), C, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -1 : 0.1) });
    yue(p, 56, 85, 1.85, { look: 0.8, right: [8.6, -15] }); captain(p, 34, 86, 1.6, Y, { metal: S, look: 0.8, pose: 'fold' }); trooper(p, 82, 84, 1.45, Y, { look: -0.4 }); p.paint(limb(88, 70, 0.9, 94, 95, 1.2), L, { tone: 0.8 });
    p.paint(curve([[2, 78], [12, 82], [48, 85], [86, 82], [96, 76], [92, 92], [80, 96], [14, 96], [6, 92]]), L, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) }).paint(limb(3, 79, 1.2, 95, 77, 1.2), Y, { tone: 0.6 }); return p;
  },
  // 약을 바르는 악운과 문틈의 아버지
  yfYueyun() {
    const p = room(34, 50, { glow: 22 }); p.paint(flat(70, 12, 20, 52), N, { tone: 0.2 }).paint(limb(69, 11, 1.4, 69, 64, 1.4), L, { tone: 0.6 }); yue(p, 78, 66, 1.5, { plain: true, look: -0.8 }); p.paint(flat(84, 12, 11, 52), L, { tone: 0.1, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) }).paint(ellipse(86.6, 40, 1.1, 1.1), G, { tone: 1.2 });
    mat(p, 78, 30, 36); person(p, 34, 84, 2, F, { sit: true, skin: F, hat: INK.hair, robe: false, legs: Y, look: -0.6, left: [-4, -13], right: [5, -9] }); p.paint(limb(31, 44.6, 0.8, 37, 44.6, 0.8), R, { tone: 0.9 }).paint(ellipse(34, 42, 3.4, 3.2), INK.hair, { tone: 0.7 }); for (const [a, b, c, d] of [[28, 64, 34, 68], [38, 62, 34, 66]]) p.paint(limb(a, b, 0.8, c, d, 0.8), R, { tone: 0.4, edge: false });
    for (const x of [62, 74]) p.paint(limb(x, 92, 1.2, x + 4, 78, 1.2), L, { tone: 0.7 }).paint(ellipse(x + 5, 75, 5.4, 5.4), S, { tone: 0.5, detail: (a, b) => (Math.hypot((a % 4) - 2, (b % 4) - 2) < 0.9 ? 1.3 : -0.1) }); taper(p, 8, 74, 1.3); bowl(p, 14, 90, 1.5, W); paper(p, 22, 94, 8, 5); return p;
  },
  // 동정호 앞에서 소매 속 그림을 꺼내다
  yfLake() {
    const p = day(); ridge(p, INK.far, 36, 14, 9, 0.5); river(p, 36, 28, 0.4); for (const [x, y, s] of [[18, 52, 0.36], [48, 48, 0.28], [80, 54, 0.4]]) ship(p, 'nuseon', D, x, y, s); field(p, 62, INK.grass, -0.3); willow(p, 8, 72, 0.9);
    official(p, 30, 92, 1.75, INK.byzantium, { look: 0.8, pose: 'open', long: 0.7 }); yue(p, 64, 93, 1.9, { look: -0.8, left: [-6.4, -14], right: [-5, -9] }); paper(p, 50, 66, 11, 8); p.paint(curve([[46, 67], [49, 64], [54, 66], [51, 69]]), A, { tone: 0.8, edge: false }).paint(ellipse(50, 66, 0.9, 0.7), R, { edge: false }); farmer(p, 86, 90, 1.5, D, { look: -0.8, pose: 'fold' }); return p;
  },
  // 바퀴가 풀에 엉겨 멈춘 수레배와 뭍으로 돌아오는 사람들
  yfEightDays() {
    const p = dusk(); sun(p, 76, 20, 6); river(p, 34, 34, 0.1); ship(p, 'nuseon', D, 32, 60, 0.62); p.paint(ellipse(32, 58, 8, 8), L, { tone: 0.3, detail: (x, y) => (Math.abs(Math.sin(Math.atan2(y - 58, x - 32) * 4)) < 0.3 ? 1 : -0.6) }); for (let i = 0; i < 16; i += 1) p.paint(limb(12 + i * 3, 62 + (i % 3), 0.8, 15 + i * 3, 58 - (i % 4), 0.6), V, { tone: i % 2 ? 0.6 : 0 });
    p.paint(limb(58, 60, 2, 94, 57, 2), L, { tone: 0.5 }).paint(limb(60, 63, 2, 95, 60, 2), L, { tone: 0.2 }); field(p, 66, INK.grass, -0.3);
    farmer(p, 14, 84, 1.3, D, { look: 0.8, pose: 'fold' }); gown(p, 28, 86, 1.25, INK.sand, INK.hair, { skin: T }); farmer(p, 38, 88, 0.95, V, { look: 0.8 });
    yue(p, 58, 93, 1.85, { look: -0.8, left: [-6, -13] }); captain(p, 82, 94, 1.85, Y, { metal: INK.iron, plume: B, skin: INK.umber, look: -0.8, pose: 'hip', long: 0.6 }); for (const [x, y] of [[76, 58], [88, 60]]) p.paint(ellipse(x, y + 8, 0.8, 1.6), A, { tone: 1.4 }); return p;
  },
  // 관을 따라 맨발로 걷는 악비, 매화
  yfCoffin() {
    const p = gloom(); ridge(p, INK.far, 42, 26, 6, 0.1); snowField(p, 48); plum(p, 82, 62, 1.2); flakes(p, 36, 4);
    p.paint(flat(36, 52, 44, 13), B, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.6 : 0.1) }).paint(flat(35, 49, 46, 4), B, { tone: 1.3 }).paint(shape([[52, 49], [64, 49], [64, 65], [52, 65]], { round: 0 }), W, { tone: 0.6 }); p.paint(limb(24, 59, 1.2, 94, 58, 1.2), L, { tone: 0.8 });
    trooper(p, 30, 80, 1.2, Y, { look: 0.6, right: [2, -19] }); trooper(p, 88, 82, 1.3, Y, { look: 0.6, left: [-2, -19] });
    yue(p, 16, 93, 1.8, { plain: true, ink: W, look: 0.8, pose: 'fold', boots: F }); tears(p, 16, 93, 1.8); p.paint(limb(8.4, 55, 1.2, 23.6, 55, 1.2), W, { tone: 1.2 }); person(p, 46, 94, 1.3, W, { skin: F, hat: INK.hair, robe: true, look: -0.8 }); return p;
  },
  // 두 마리 말을 그리며 이야기하다
  yfHorses() {
    const p = palace({ screen: false }); p.paint(flat(22, 14, 52, 34), C, { tone: 0.5 }).paint(flat(20, 12, 56, 3), L, { tone: 0.8 }).paint(flat(20, 47, 56, 3), L, { tone: 0.8 }); standing(p, 36, 44, 0.78, INK.horse, { mane: B }); standing(p, 60, 44, 0.62, INK.ginger, { mane: L });
    official(p, 18, 92, 1.65, R, { look: 0.8, long: 0.1, pose: 'fold' }); yue(p, 79, 92, 1.85, { look: -0.8, left: [-7, -19], right: [4, -8] }); return p;
  },
  // 첩자의 다리에 밀랍 편지를 숨기다
  yfWax() {
    const p = room(44, 48, { ink: INK.stone, floor: L, window: false, glow: 22 }); for (const side of [-1, 1]) p.paint(shape([[48 + side * 48, 0], [48 + side * 18, 0], [48 + side * 40, 40], [48 + side * 48, 70]], { round: 0.1 }), Y, { tone: -0.2, detail: thatch }); taper(p, 78, 62, 1.4); desk(p, 80, 64, 12);
    yue(p, 24, 92, 1.95, { look: 0.8, right: [7, -13] }); p.paint(ellipse(39.6, 65, 3.2, 2.2), INK.dawn, { tone: 1.6 }).paint(ellipse(39, 64.4, 1.2, 0.7), W, { tone: 1.6, edge: false });
    person(p, 60, 87, 1.8, L, { sit: true, skin: T, hat: INK.hair, robe: false, legs: INK.sand, look: -0.8, left: [-5, -12], right: [4, -6] }); p.paint(limb(50, 89, 1.6, 57, 88, 1.6), W, { tone: 0.9 }).paint(ellipse(53, 88.6, 1, 0.8), R, { tone: 0.6, edge: false }); for (const x of [54, 66]) p.paint(ellipse(x, 62, 0.8, 1.4), A, { tone: 1.6 }); trooper(p, 90, 92, 1.45, Y, { look: -0.8, pose: 'fold' }); return p;
  },
  // 화친을 두고 마주 선 악비와 진회
  yfPeace() {
    const p = palace(); throne(p, 48, 62, 1); official(p, 48, 66, 1.3, R, { look: 0, long: 0.1, pose: 'fold' });
    official(p, 25, 92, 1.8, INK.byzantium, { look: 0.8, pose: 'fold', long: 0.4 }); p.paint(shape([[22, 62], [26, 61], [27, 74], [23, 75]], { round: 0.1 }), C, { tone: 0.9 }); yue(p, 74, 93, 1.95, { look: -0.8, left: [-6.8, -13], right: [5, -8] }); p.paint(shape([[40, 82], [54, 80], [57, 86], [42, 88]], { round: 0 }), R, { tone: 1 }).paint(shape([[43, 83], [52, 81.6], [54, 85], [45, 86.4]], { round: 0 }), C, { tone: 0.9 }); return p;
  },
  // 태항산 위에서 깃발을 펴는 의병
  yfNorthMap() {
    const p = starry(); ridge(p, INK.far, 40, 28, 7, 0.1); river(p, 42, 12, -0.3); p.paint(shape([[0, 54], [30, 48], [64, 52], [96, 46], [96, 96], [0, 96]], { round: 0.1 }), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.8 }); for (const [x, y] of [[14, 38], [48, 36], [82, 34]]) flame(p, x, y, 0.32); pine(p, 88, 62, 0.9);
    yueFlag(p, 58, 24, 50, 1.2); gown(p, 82, 86, 1.35, INK.sand, INK.silver, { skin: T, look: -0.8 }); p.paint(shape([[70, 74], [86, 72], [88, 82], [72, 84]], { round: 0.1 }), Y, { tone: 0.6 }).line(W, 3, 74, 78, 82, 77, 1);
    farmer(p, 48, 93, 1.85, V, { look: -0.8, right: [5, -14] }); p.paint(limb(41.4, 51, 1, 54.6, 51, 1), R, { tone: 1 }); bristle(p, 48, 93, 1.85, INK.hair, 0.2); farmer(p, 26, 84, 1.3, L, { look: 0.8, spear: true }); farmer(p, 10, 92, 1.45, INK.stone, { look: 0.8, spear: true }); return p;
  },
  // 비 내리는 소상교, 홀로 말을 달리는 양재흥
  yfBridge() {
    const p = gloom(); ridge(p, INK.far, 38, 10, 4, 0); field(p, 40, INK.grass, -0.9); for (let i = 0; i < 9; i += 1) jurchen(p, 60 + (i % 5) * 9, 48 + Math.floor(i / 5) * 6, 0.55, { beard: null, ink: i % 2 ? J : L }); river(p, 66, 30, -0.4);
    p.paint(curve([[0, 78], [18, 66], [48, 60], [78, 66], [96, 78], [96, 86], [78, 76], [48, 71], [18, 76], [0, 86]]), INK.stone, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }); for (const x of [24, 48, 72]) p.paint(limb(x, 66 + Math.abs(x - 48) * 0.14, 1.2, x, 57 + Math.abs(x - 48) * 0.14, 1.2), INK.stone, { tone: 0.8 });
    for (const x of [22, 74]) p.paint(shape([[x - 4, 74], [x + 4, 74], [x + 5.4, 96], [x - 5.4, 96]], { round: 0.1 }), INK.stone, { tone: 0.1, detail: (a, b) => (Math.floor(b) % 6 === 0 ? -0.9 : 0.1) }).paint(ellipse(x, 95, 9, 2), W, { tone: 0.6, edge: false });
    rider(p, 42, 67, 1.75, S, W, { hat: S, skin: F, hand: [7, -16], saddle: A }); longSpear(p, 40, 46, 80, 22); for (const [x, y, a, b] of [[36, 36, 27, 29], [33, 42, 23, 38], [44, 33, 41, 23], [34, 54, 24, 52]]) p.paint(limb(x, y, 0.5, a, b, 0.5), L, { tone: 1 }).paint(ellipse(a, b, 1.5, 1.1), W, { tone: 0.8 }); rain(p, 6); return p;
  },
  // 붉게 젖은 갑옷의 악운과 투구를 벗겨 주는 아버지
  yfRedArmor() {
    const p = dusk(); wall(p, 34, 20, INK.stone, { towers: [10, 40, 86], tone: -0.1 }); mud(p, 54, -0.2); redFlag(p, 66, 12, 22, 0.9, Y); standing(p, 84, 80, 1.2, INK.horse, { saddle: Y, mane: B }); captain(p, 16, 84, 1.5, Y, { metal: S, look: 0.8, pose: 'fold' });
    p.paint(shape([[52, 86], [76, 86], [74, 94], [54, 94]], { round: 0.2 }), INK.stone, { tone: 0.4 }); person(p, 64, 86, 1.9, S, { sit: true, skin: F, hat: INK.hair, robe: false, legs: Y, look: -0.8, left: [-6, -6], right: [6, -6] }); for (let i = 0; i < 26; i += 1) { const r = 0.8 + noise(i, 3, 4) * 1.5; p.paint(ellipse(64 + (noise(i, 1, 4) - 0.5) * 11, 67 + noise(i, 2, 4) * 17, r, r * 0.8), R, { tone: -1, edge: false, contrast: 0.2 }); } p.paint(limb(57, 60, 0.7, 71, 57, 0.7), R, { tone: 0.8 });
    for (const [x, y] of [[50, 91], [80, 91]]) p.paint(ellipse(x, y, 4.6, 4.6), S, { tone: 0.4 }).paint(limb(x, y - 4, 1, x + (x < 60 ? 2 : -3), y - 14, 1), L, { tone: 0.8 });
    yue(p, 36, 93, 1.9, { look: 0.8, right: [8.6, -16] }); return p;
  },
  // 붉은 패 열두 개와 동쪽을 보며 엎드린 악비
  yfTablets() {
    const p = dusk(); ridge(p, INK.far, 42, 12, 4, 0.2); wall(p, 38, 6, INK.stone, { towers: [22], from: 12, to: 34 }); field(p, 46, INK.sand, -0.4); yueFlag(p, 6, 20, 44, 0.9); for (const [x, s] of [[24, 0.9], [86, 1]]) tentAt(p, x, 60, s, Y, -0.1);
    rider(p, 54, 62, 0.95, Y, INK.ginger, { hat: L });
    for (let i = 0; i < 12; i += 1) { const [x, y] = [32 + (i % 6) * 8.4, 76 + Math.floor(i / 6) * 13]; p.paint(shape([[x - 2.6, y - 11], [x + 2.6, y - 11], [x + 2.6, y], [x - 2.6, y]], { round: 0.12 }), R, { tone: 0.7 }).paint(flat(x - 1, y - 9.4, 2, 7), INK.yellow, { tone: 1.4, detail: (a, b) => (Math.floor(b) % 3 === 0 ? -1.6 : 0.2) }); }
    kneeler(p, 16, 94, 1.7, W, { side: 1, hat: S, skin: F }); captain(p, 87, 93, 1.45, Y, { metal: INK.iron, plume: W, look: -0.8, pose: 'open', beard: INK.iron, long: 0.4 }); return p;
  },
  // 말 앞을 막은 백성과 향 연기
  yfIncense() {
    const p = gloom(); ridge(p, INK.far, 38, 10, 5, 0.3); field(p, 42, INK.sand, -0.3); for (const [x, y] of [[8, 54], [22, 52], [36, 54], [90, 54]]) { farmer(p, x, y, 0.65, x % 4 ? INK.stone : L); incense(p, x, y - 17, 0.6); } cart(p, 74, 58, 0.6);
    mounted(p, 56, 86, 1.55);
    elder(p, 14, 92, 1.65, INK.stone, { look: 0.8, right: [7, -14], left: [5, -11] }); kneeler(p, 34, 95, 1.5, V, { side: 1, skin: T, hat: INK.silver }); tears(p, 14, 92, 1.65); gown(p, 87, 94, 1.3, INK.byzantium, INK.hair, { skin: F, look: -0.8 }); incense(p, 87, 60, 1); return p;
  },
  // 올출의 말고삐를 잡은 서생
  yfScholar() {
    const p = dusk(); wall(p, 30, 20, INK.stone, { towers: [8, 88], tone: -0.2 }); gate(p, 30, 52, 0.7, 0); field(p, 50, INK.sand, -0.4); for (const [x, y] of [[80, 62], [90, 66]]) { jurchen(p, x, y, 0.95, { look: -0.8 }); } banner(p, J, 78, 24, 38);
    rider(p, 36, 89, 1.75, G, INK.ginger, { hat: G, skin: T, saddle: J, run: false }); p.paint(limb(32, 46, 1.7, 45.6, 46, 1.7), INK.hide, { tone: 0.8 }).paint(curve([[33, 46], [29, 50], [27, 62], [32, 58], [35, 50]]), INK.hide, { tone: 0.4 });
    scholar(p, 82, 94, 1.75, INK.stone, { look: -0.8, left: [-7, -15], right: [-3, -11], long: 0.4 }); p.line(L, 2, 70, 68, 62, 62, 1.2); return p;
  },
  // 군대를 내준 세 장군
  yfThree() {
    const p = palace({ rug: true }); for (const [x, ink] of [[22, V], [48, B], [76, Y]]) { p.paint(limb(x, 18, 0.8, x, 56, 0.8), L, { tone: 0.7 }); p.paint(curve([[x + 1, 40], [x + 5, 44], [x + 4, 54], [x + 1, 56], [x - 4, 52], [x - 3, 44]]), ink, { tone: 0.6, detail: thatch }); }
    captain(p, 22, 92, 1.75, V, { metal: G, plume: V, skin: INK.jujube, beard: INK.iron, long: 0.5, look: 0.8, right: [5, -13] }); captain(p, 50, 88, 1.6, INK.byzantium, { metal: INK.iron, plume: B, look: -0.8, pose: 'fold' }); yue(p, 78, 93, 1.85, { look: -0.8, pose: 'open' }); desk(p, 50, 88, 14); for (const x of [42, 50, 58]) p.paint(flat(x - 2.4, 84, 5, 4), G, { tone: 1 }).paint(ellipse(x, 83, 1.4, 1.2), G, { tone: 1.3 }); return p;
  },
  // 등을 보인 악비와 놀란 하주. 살에 새긴 盡忠報國
  yfBack() {
    const p = room(48, 50, { ink: INK.rock, floor: INK.stone, window: false }); official(p, 14, 88, 1.5, V, { look: 0.8, beard: INK.iron, pose: 'open' }); trooper(p, 88, 84, 1.3, N, { look: -0.8 }); taper(p, 74, 58, 1.3); desk(p, 80, 60, 12);
    p.paint(curve([[20, 96], [22, 70], [34, 57], [48, 54], [62, 57], [74, 70], [76, 96]]), F, { tone: 0.4 }).paint(limb(48, 58, 0.5, 48, 94, 0.5), F, { tone: -0.5, edge: false }).paint(shape([[16, 96], [20, 74], [27, 66], [25, 96]], { round: 0.2 }), W, { tone: 0.4, detail: thatch }).paint(shape([[80, 96], [76, 74], [69, 66], [71, 96]], { round: 0.2 }), W, { tone: 0.1, detail: thatch });
    p.paint(limb(48, 54, 6, 48, 47, 6), F, { tone: 0.2 }).paint(ellipse(48, 34, 13, 15), INK.hair, { tone: 0.4, detail: thatch }).paint(ellipse(48, 17, 6, 5.4), INK.hair, { tone: 0.7 }).paint(limb(43, 21, 1.4, 53, 21, 1.4), Y, { tone: 1 }); for (const side of [-1, 1]) p.paint(ellipse(48 + side * 13, 37, 2.4, 4), F, { tone: 0.2 });
    // 위에서 아래로, 오른쪽 줄부터 盡忠 報國
    glyph(p, 51, 62, ['.....#.....', '.#########.', '.....#...#.', '###########', '.....#...#.', '.#########.', '..#..#..#..', '.#########.', '.#.#.#.#.#.', '.#########.', '..#.#.#.#..', '###########']);
    glyph(p, 51, 77, LOYAL);
    glyph(p, 35, 62, ['..#..#####.', '#####.#...#', '..#...#..#.', '.###..#....', '..#...####.', '#####.#...#', '.#.#..##..#', '#####.#.##.', '..#...#.#..', '#####.#.##.', '..#...##..#', '..#...#...#']);
    glyph(p, 35, 77, ['###########', '#......#..#', '#.#######.#', '#......#..#', '#.###..#..#', '#.#.#.##..#', '#.###.#.#.#', '#.....#...#', '#.###..#.##', '#.....#.###', '###########']);
    return p;
  },
  // 옥문 앞의 외순과 작은 종이
  yfPrison() {
    const p = room(30, 56, { ink: INK.rock, floor: INK.stone, window: false, glow: 20 }); p.paint(flat(50, 8, 40, 58), B, { tone: 0.2 }); yue(p, 70, 66, 1.65, { plain: true, ink: W, sit: true, look: -0.6 }); for (let x = 50; x <= 90; x += 6.6) p.paint(limb(x, 8, 1.4, x, 66, 1.4), L, { tone: 0.5 }); for (const y of [9, 36, 65]) p.paint(limb(49, y, 1.4, 91, y, 1.4), L, { tone: 0.8 });
    p.paint(flat(10, 12, 14, 12), N, { tone: 0.4 }); for (const x of [13, 17, 21]) p.paint(limb(x, 12, 0.7, x, 24, 0.7), INK.iron, { tone: 0.6 }); for (const [x, y] of [[15, 16], [19, 20], [14, 22]]) p.dot(W, 4, x, y, 1, 1);
    farmer(p, 28, 93, 1.95, INK.stone, { look: 0.8, left: [-5.6, -13], right: [5, -8] }); p.paint(limb(20.4, 48.6, 1.3, 35.6, 48.6, 1.3), B, { tone: 1 }); tears(p, 28, 93, 1.95); lantern(p, 15, 74, 1.1); p.paint(ellipse(40, 82, 3, 3), INK.iron, { tone: 0.9 }).paint(ellipse(40, 82, 1.8, 1.8), L, { tone: -0.4 }).paint(limb(40, 85, 0.6, 38, 91, 0.6), INK.iron, { tone: 1.2 }).paint(limb(41, 85, 0.6, 43, 91, 0.6), INK.iron, { tone: 1.2 }); paper(p, 60, 86, 8, 6); p.line(B, 0, 58, 86, 62, 85.6, 0.8); return p;
  },
  // 이름을 숨긴 무덤과 두 그루 나무
  yfGrave() {
    const p = dusk(); sun(p, 18, 20, 5); ridge(p, INK.far, 40, 22, 9, 0.4); river(p, 40, 8, 0.4); field(p, 48, INK.grass, -0.3); pine(p, 24, 66, 1.25); pine(p, 76, 66, 1.25); mound(p, 50, 72, 20, 17, L, true); slab(p, 50, 78, 11, 17); for (const x of [40, 60]) bowl(p, x, 84, 1.2, W); incense(p, 50, 90, 0.9);
    person(p, 80, 93, 1.7, C, { skin: F, hat: INK.hair, robe: true, look: -0.8, left: [-6, -14], right: [-4, -12] }); bowl(p, 68, 68, 1.3, W); farmer(p, 18, 92, 1.6, INK.stone, { look: 0.8, pose: 'fold' }); bristle(p, 18, 92, 1.6, INK.silver, 0.8); stones(p, 92, 80, 5, 5, 3); return p;
  },
};
