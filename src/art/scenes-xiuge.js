import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, rider } from './people.js';
import { cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, hut, ridge, sky, starry } from './scene-parts.js';
import { drift, drumAt, parasol, pot, river, snow } from './scenes-aguda.js';
import { pine } from './scenes-goryeo.js';
import { at, commoner, earth, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { lord, scrolls } from './scenes-guoziyi.js';
import { field, sun } from './scenes-hellas.js';
import { bowAt, day, hallRoom, house, woman } from './scenes-huoqubing.js';
import { books, clerk, curtain, liao, queen, rug, sheep, song, wallOf } from './scenes-liyuanhao.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar, lattice } from './scenes-qijiguang.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { rooster } from './scenes-suvorov.js';
import { willow } from './scenes-tang.js';
import { cart, dust, goblet, smoke, stones } from './scenes-timur.js';
import { bareTree, bowl, desk, elder, moon, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';

// 야율휴가 편의 배경. 묽은 술, 횃불 두 개, 가벼운 수레, 나귀 수레, 버려진 북, 금 사발, 비단 열 필, 진흙을 거른 물, 언 활, 호상, 붉은 구슬 끈, 떨어뜨린 숟가락, 돌려보낸 소, 비가 얼어붙은 나무는
// 『요사』와 『송사』, 『속자치통감장편』, 『거란국지』에 나온 물건이다. 사람과 집, 옷의 모습은 게임용 각색이다. 죽이거나 다치게 한 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, J = INK.jujube, Q = INK.bamboo;
const M = INK.khitan, O = INK.dasong;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const furs = (x, y) => (noise(Math.floor(x * 1.6), Math.floor(y * 1.6), 5) - 0.5) * 1.8;

// ---- 사람

// 휴가. boy 어린아이, old 희끗한 수염, bare 모자를 벗은 모습, plain 갑옷 대신 털옷. 그 밖에는 검은 갑옷과 흰 털을 두른 검은 모자
const hu = (p, x, y, s, { boy = false, old = false, bare = false, plain = false, ink = plain ? N : B, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s);
  liao(p, x, y, s, { ink, armor: boy || plain ? null : I, beard: boy ? null : old ? I : INK.hair, long: old ? 2.4 : 1.6, crown: boy || bare ? null : B, ...more });
  if (!boy && !bare) p.paint(curve([a(-4.9, -21.6), a(-4.7, -24.6), a(0, -25.7), a(4.7, -24.6), a(4.9, -21.6), a(0, -22.9)]), W, { tone: 1, detail: furs });
  if (!more.back && !boy && !plain) p.paint(curve([a(-4, -16.6), a(0, -14.2), a(4, -16.6), a(3.4, -13.4), a(0, -12), a(-3.4, -13.4)]), W, { tone: 0.9, detail: furs });
};
const jingzong = (p, x, y, s, more = {}) => liao(p, x, y, s, { ink: Y, crown: Y, long: 0.8, skin: F, ...more });
const taizong = (p, x, y, s, more = {}) => lord(p, x, y, s, O, { long: 2.4, ...more });
const taihou = (p, x, y, s, more = {}) => queen(p, x, y, s, R, more);
const ride = (p, x, y, s, { lead = false, ink = M, coat = INK.horse, ...more } = {}) => rider(p, x, y, s, lead ? B : ink, lead ? W : coat, { hat: lead ? B : H, saddle: lead ? B : L, ...more });
const band = (p, xs, y, s, more = {}) => xs.forEach((x, i) => liao(p, x, y + (i % 2) * 1.4 * s, s, { armor: i % 3 ? I : S, arms: 'spear', beard: i % 2 ? null : INK.hair, ...more }));
const camp = (p, xs, y, s, more = {}) => xs.forEach((x, i) => song(p, x, y + (i % 2) * 1.4 * s, s, more));
const bend = (p, x, y, s, ink, side, more = {}) => { kneeler(p, x, y, s, ink, { side, skin: F, ...more }); };
const driver = (p, x, y, s, more = {}) => { commoner(p, x, y, s, M, { skin: U, ...more }); const a = at(x, y + sat(more, s), s); p.paint(limb(...a(-3.8, -23), 0.8 * s, ...a(3.8, -23), 0.8 * s), D, { tone: 0.8 }); };
const healer = (p, x, y, s, more = {}) => { woman(p, x, y, s, C, { hair: I, ...more }); const a = at(x, y, s); p.paint(curve([a(-4, -21.6), a(-4.2, -25.4), a(-3.2, -28.6), a(0, -29.4), a(3.8, -28.8), a(4.2, -25.4), a(4, -21.6), a(0, -24)]), A, { tone: 0.8 }); };
const granny = (p, x, y, s) => { woman(p, x, y, s, M, { hair: E, look: -0.8, reach: [-7, -15] }); const a = at(x, y, s); p.paint(curve([a(-4, -21.6), a(-4.2, -25.4), a(-3.2, -28.6), a(0, -29.4), a(3.8, -28.8), a(4.2, -25.4), a(4, -21.6), a(0, -24)]), D, { tone: 0.7 }); };

// ---- 물건

const torchAt = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.8 * s, x, y - h, 0.9 * s), L, { tone: 0.7 }); fire(p, x, y - h, 0.34 * s); };
// 밤길에 두 줄로 늘어선 불빛
const sparks = (p, list) => { for (const [x, y, r] of list) p.paint(ellipse(x, y, r * 1.5, r * 1.9), INK.dawn, { tone: 0.4, edge: false }).paint(ellipse(x, y, r, r * 1.5), Y, { tone: 2.2, edge: false }); };
const wool = (p, x, y, w, h) => p.paint(curve([[x - w, y], [x - w * 0.9, y - h * 0.7], [x - w * 0.4, y - h], [x + w * 0.4, y - h * 0.96], [x + w * 0.9, y - h * 0.7], [x + w, y]]), C, { tone: 0.9, detail: (u, v) => (noise(Math.floor(u), Math.floor(v), 2) - 0.5) * 2 });
const bolt = (p, x, y, s, ink) => p.paint(limb(x - 5 * s, y, 2.4 * s, x + 5 * s, y - 0.6 * s, 2.4 * s), ink, { tone: 1, detail: (u, v) => (Math.floor(u * 0.8 + v) % 4 === 0 ? 0.9 : 0) }).paint(ellipse(x + 5 * s, y - 0.6 * s, 1.4 * s, 2.3 * s), C, { tone: 0.8 }).paint(ellipse(x + 5 * s, y - 0.6 * s, 0.6 * s, 1 * s), L, { tone: 0.4 });
const turnip = (p, x, y, s) => p.paint(limb(x, y - 2 * s, 0.7 * s, x - 2 * s, y - 6 * s, 0.9 * s), V, { tone: 1.1 }).paint(limb(x, y - 2 * s, 0.7 * s, x + 2.4 * s, y - 5.6 * s, 0.9 * s), V, { tone: 1.3 }).paint(curve([[x - 2.6 * s, y - 2 * s], [x + 2.6 * s, y - 2 * s], [x + 1.8 * s, y + 1.4 * s], [x, y + 3 * s], [x - 1.8 * s, y + 1.4 * s]]), W, { tone: 1 });
// 긴 귀의 나귀
const donkey = (p, x, y, s) => { standing(p, x, y, s, K, {}); for (const [a, b] of [[10.6, -1.6], [12.6, 1.6]]) p.paint(ellipse(x + a * s, y - 25 * s, 1.1 * s, 3.8 * s, b * 6), K, { tone: 0.8 }); };
const cage = (p, x, y, w, h) => { for (let i = 0; i <= 6; i += 1) p.paint(limb(x + (w / 6) * i, y, 0.8, x + (w / 6) * i, y - h, 0.7), L, { tone: 0.6 }); for (const k of [0.3, 0.8]) p.paint(limb(x, y - h * k, 0.8, x + w, y - h * k, 0.8), L, { tone: 0.9 }); };
const folding = (p, x, y, s) => { for (const d of [-1, 1]) p.paint(limb(x - d * 6 * s, y, 0.9 * s, x + d * 6 * s, y - 9 * s, 0.9 * s), J, { tone: 0.6 }); p.paint(limb(x - 7 * s, y - 9 * s, 1.3 * s, x + 7 * s, y - 9 * s, 1.3 * s), R, { tone: 0.8 }); };
const box = (p, x, y, w, h, ink = J) => p.paint(flat(x - w / 2, y - h, w, h), ink, { tone: 0.4 }).paint(flat(x - w / 2 - 1, y - h - 3, w + 2, 4), ink, { tone: 1 }).paint(flat(x - 2, y - h - 1, 4, 5), G, { tone: 1.2 });
const hoe = (p, x, y, h) => p.paint(limb(x, y, 0.8, x + 2, y - h, 0.7), L, { tone: 0.8 }).paint(shape([[x + 1, y - h - 1], [x + 7, y - h + 1], [x + 6.4, y - h + 4], [x + 1.6, y - h + 1.6]], { round: 0.1 }), I, { tone: 0.9 });
const mulberry = (p, x, y, s) => { p.paint(limb(x, y, 1.8 * s, x + s, y - 11 * s, 1.3 * s), L, { tone: 0.5 }).paint(limb(x + s, y - 9 * s, 1 * s, x - 5 * s, y - 15 * s, 0.8 * s), L, { tone: 0.4 }).paint(limb(x + s, y - 10 * s, 1 * s, x + 6 * s, y - 16 * s, 0.8 * s), L, { tone: 0.6 }); for (const [a, b, w] of [[-6, -17, 5], [6, -18, 5.4], [0, -21, 6]]) p.paint(ellipse(x + a * s, y + b * s, w * s, w * 0.72 * s), V, { tone: 0.9, detail: (u, v) => (cloud(u, v, 3, 4) - 0.5) * 3 }); };
// 사슴 가죽으로 덮은 둥근 천막 안
const ger = (ink = H, floor = 60) => { const p = room(48, 34, ink, floor); for (let i = -4; i <= 4; i += 1) p.paint(limb(48 + i * 3, -2, 0.8, 48 + i * 14, 24, 0.8), L, { tone: 0.6 }); p.paint(limb(-2, 25, 1, 98, 25, 1), J, { tone: 0.7 }); for (let x = -10; x < 100; x += 8) p.paint(limb(x, 26, 0.5, x + 14, floor, 0.5), L, { tone: 0.2 }).paint(limb(x + 14, 26, 0.5, x, floor, 0.5), L, { tone: 0.4 }); return p; };
// 가지마다 얼음을 입은 나무
const iceTree = (p, x, y, s) => { bareTree(p, x, y, s, I); bareTree(p, x + 0.8 * s, y - 0.6 * s, s, E); for (const [a, b] of [[-7, -24], [-3, -28], [3, -27], [8, -22], [-9, -18], [9, -27], [0, -20]]) p.paint(curve([[x + a * s - 0.7 * s, y + b * s], [x + a * s + 0.7 * s, y + b * s], [x + a * s, y + (b + 4) * s]]), W, { tone: 1.6 }); };
const spoonAt = (p, x, y, s) => p.paint(limb(x, y, 0.6 * s, x + 7 * s, y - 2.4 * s, 0.6 * s), G, { tone: 1.1 }).paint(ellipse(x - 1.6 * s, y + 0.6 * s, 2.2 * s, 1.4 * s, -16), G, { tone: 1.4 });
const wounded = (p, a, b, ink = C) => p.paint(limb(...a, 1.6, ...b, 1.6), ink, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.9 : 0.2) });

export const XIUGE = {
  // 상경의 초원. 울타리를 열어 양을 풀어 준 아이와 통을 든 양 치는 할머니
  xgBoy() {
    const p = day(1.7); sun(p, 80, 14, 6); ridge(p, INK.far, 36, 16, 5, 0.4); field(p, 46, INK.grass, 0.1); for (const [x, y, s, ink] of [[14, 56, 0.95, W], [36, 53, 0.7, M]]) tentAt(p, x, y, s, ink, 0.6); smoke(p, 15, 40, 0.5, 0.4); for (const [x, y, s] of [[60, 54, 0.4], [72, 56, 0.45], [86, 55, 0.4]]) sheep(p, x, y, s);
    cage(p, -2, 80, 44, 13); sheep(p, 14, 79, 0.9); sheep(p, 30, 80, 0.8, D); for (const [x, y, s] of [[72, 74, 0.8], [90, 78, 0.9]]) sheep(p, x, y, s);
    hu(p, 51, 93, 1.55, { boy: true, ink: A, look: 0.8, right: [7, -16], left: [-5, -11] }); p.paint(limb(43, 92, 0.9, 42, 72, 0.9), L, { tone: 0.9 }); granny(p, 78, 95, 1.75); basket(p, 60, 95, 0.9); return p;
  },
  // 궁중의 밤. 취한 목종이 소간의 손을 잡고 술잔을 내리고, 세 사람은 묽은 술을 들고 고개를 숙였다
  xgCup() {
    const p = hallRoom(48, 34, N, 58); curtain(p, 8, 0, 14, 50, R, -0.2); curtain(p, 74, 0, 14, 50, R, -0.2); for (const x of [26, 70]) lampTree(p, x, 58, 28); throne(p, 48, 60, 1); rug(p, 62, J); for (const x of [6, 17, 88]) liao(p, x, 72 + (x % 2), 1.1, { ink: [K, D, L][x % 3], crown: M, beard: null, pose: 'fold', look: 0 }); for (const x of [6, 17, 88]) bowl(p, x, 60, 0.7, C);
    liao(p, 47, 80, 1.8, { ink: Y, crown: Y, skin: F, look: -0.8, left: [-8, -14], right: [7, -12], beard: null }); liao(p, 27, 94, 1.8, { ink: N, crown: N, beard: I, long: 2.6, look: 0.8, right: [6, -20], left: [-5, -10] }); goblet(p, 40, 60, 1.5); hu(p, 74, 95, 1.75, { plain: true, ink: A, look: -0.8, left: [-6, -13], right: [5, -10], beard: null }); bowl(p, 64, 74, 1.1, G); for (const [x, y] of [[54, 93], [45, 95]]) jar(p, x, y, 0.7, G); return p;
  },
  // 사냥터의 큰 천막. 지도를 두고 산을 가리키는 신하들과 서산을 짚는 휴가
  xgCouncil() {
    const p = ger(H, 60); p.paint(limb(6, 30, 1, 30, 30, 1), L, { tone: 0.8 }); for (const x of [12, 22]) p.paint(curve([[x - 4, 30], [x + 4, 30], [x + 5, 44], [x, 50], [x - 5, 44]]), INK.ginger, { tone: 0.5, detail: furs }); bowAt(p, 80, 44, 1); rug(p, 64, N); liao(p, 14, 74, 1.35, { ink: K, crown: M, beard: E, long: 2.4, look: 0.8, right: [6, -20] }); liao(p, 84, 74, 1.35, { ink: D, crown: M, beard: I, look: -0.8, left: [-6, -21] });
    jingzong(p, 48, 72, 1.65, { sit: true, look: 0.8, left: [-6, -8], right: [6, -8] }); desk(p, 48, 85, 29, L); p.paint(shape([[26, 80], [70, 79], [74, 86], [22, 87]], { round: 0.03 }), C, { tone: 0.9 }); for (const [x, h] of [[32, 4], [37, 5], [42, 3.4]]) p.paint(shape([[x - 3, 84], [x, 84 - h], [x + 3, 84]], { round: 0.2 }), V, { tone: 0.6 }); p.line(A, 3, 50, 86, 66, 80, 0.8).paint(flat(54, 80.6, 4, 3), R, { tone: 0.8 });
    hu(p, 22, 95, 1.8, { look: 0.8, right: [8, -10], left: [-5, -9] }); lord(p, 78, 95, 1.75, A, { look: -0.8, pose: 'fold' }); return p;
  },
  // 에워싸인 남경의 밤 성벽. 사다리를 밀어낸 자리와 죽 그릇을 든 약손, 불빛 가득한 들
  xgClimb() {
    const p = starry(); ridge(p, INK.far, 30, 8, 4, -0.4); field(p, 34, INK.grass, -1.4); sparks(p, Array.from({ length: 26 }, (_, i) => [noise(i, 1, 4) * 96, 37 + noise(i, 2, 4) * 13, 0.7])); for (const [x, y] of [[14, 46], [34, 42], [58, 45], [80, 41]]) tentAt(p, x, y, 0.32, O, -0.6);
    wallOf(p, 60, 36, { ink: K, tone: -0.4 }); p.paint(flat(0, 76, 96, 20), K, { tone: -0.1, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + Math.floor(y / 7) * 5) % 13 === 0 ? -0.9 : 0.1) }); for (const d of [0, 7]) p.paint(limb(76 + d, 60, 0.9, 84 + d, 30, 0.9), L, { tone: 0.8 }); for (const k of [0.2, 0.45, 0.7]) p.paint(limb(76 + k * 8, 60 - k * 30, 0.7, 83 + k * 8, 60 - k * 30, 0.7), L, { tone: 1 });
    torchAt(p, 8, 76, 24); torchAt(p, 60, 72, 20); lord(p, 32, 93, 1.85, N, { long: 1.2, look: 0.8, right: [6, -13], left: [-5, -9] }); healer(p, 58, 94, 1.75, { look: -0.8, reach: [-6, -13] }); bowl(p, 46, 72, 1.4, C); smoke(p, 46, 68, 0.4, 0.8); liao(p, 82, 93, 1.6, { armor: I, look: -0.8, left: [-6, -12], arms: 'spear' }); drumAt(p, 12, 95, 1); return p;
  },
  // 서산을 낀 밤길. 저마다 횃불을 두 개씩 든 군사들과 불 하나를 입에 문 수레꾼
  xgTorches() {
    const p = starry(); moon(p, 12, 12, 4); ridge(p, INK.far, 40, 30, 5, -0.6); ridge(p, V, 48, 14, 8, -1.8); field(p, 50, INK.grass, -1.5); for (let i = 0; i < 13; i += 1) { const x = 92 - i * 7, y = 46 + Math.sin(i * 0.7) * 5; sparks(p, [[x, y, 0.9], [x + 2.6, y - 0.6, 0.9]]); }
    for (const [x, y, s] of [[16, 70, 0.72], [44, 67, 0.68], [72, 70, 0.72]]) { ride(p, x, y, s, { hand: [6.4, -19], run: true }); torchAt(p, x + 6.4 * s, y - 17 * s, 9 * s, 0.8); torchAt(p, x - 5 * s, y - 17 * s, 9 * s, 0.8); }
    ride(p, 30, 94, 1.55, { lead: true, hand: [8, -21], run: true }); torchAt(p, 42.4, 66, 14, 1.4); torchAt(p, 20, 70, 15, 1.4); p.paint(limb(28, 67, 2, 21, 65, 1.6), B, { tone: 0.7 }).paint(ellipse(20, 65, 1.8, 1.8), T, { tone: 0.6 }); driver(p, 78, 95, 1.75, { look: 0, left: [-8, -17], right: [8, -17] }); torchAt(p, 64, 72, 14, 1.4); torchAt(p, 92, 72, 14, 1.4); return p;
  },
  // 새벽. 양털을 깐 가벼운 수레에 기댄 휴가와 끈을 매는 약손, 고삐를 쥔 수레꾼
  xgCart() {
    const p = sky(INK.dawn, (y) => 0.9 + y / 36); ridge(p, INK.far, 38, 10, 5, 0.1); field(p, 48, INK.grass, -0.2); for (const [x, y] of [[12, 54], [84, 52]]) { smoke(p, x, y, 0.8, -0.2); } for (const [x, y] of [[22, 58], [70, 57]]) flagAt(p, x, 40, 18, O, null, 0.7); standing(p, 72, 76, 1.15, INK.horse, { saddle: null }); cart(p, 34, 84, 1.35); p.paint(limb(52, 73, 0.8, 74, 66, 0.8), L, { tone: 0.9 });
    wool(p, 32, 74, 19, 10); hu(p, 30, 70, 1.6, { sit: true, look: 0.8, left: [-6, -8], right: [6, -9] }); wounded(p, [19.6, 57.6], [20, 63]); p.paint(limb(33, 75, 3, 48, 74, 2.4), M, { tone: 0.5 }).paint(ellipse(50, 73, 2.6, 2), L, { tone: 0.8 }); wounded(p, [40, 74], [44, 74]);
    healer(p, 12, 95, 1.65, { look: 0.8, reach: [6, -16] }); driver(p, 80, 95, 1.7, { look: -0.8, left: [-6, -17], right: [5, -9] }); for (const [x, ink] of [[52, V], [60, A]]) jar(p, x, 95, 0.6, ink); return p;
  },
  // 순무를 실은 나귀 수레. 다리에 천을 감은 송 태종과 고삐를 쥔 주인
  xgDonkey() {
    const p = dusk(); sun(p, 14, 26, 6); ridge(p, INK.far, 38, 8, 7, 0); field(p, 46, D, -0.2); for (const x of [6, 90]) willow(p, x, 56, 0.6); dust(p, [[16, 52, 9], [30, 50, 6]], 0.9); earth(p, 70, D, -0.1); for (const y of [76, 84]) p.line(L, 1, 0, y + 6, 40, y, 1);
    donkey(p, 60, 84, 0.98); cart(p, 26, 86, 1.2); p.paint(limb(42, 77, 0.8, 66, 72, 0.8), L, { tone: 0.8 }); for (const [x, y] of [[12, 74], [17, 72], [39, 74], [42, 75]]) turnip(p, x, y, 1.1); taizong(p, 27, 70, 1.65, { sit: true, look: 0.8, left: [-5, -7], right: [6, -8] }); p.paint(limb(28, 76, 2.8, 41, 78, 2.2), O, { tone: 0.3 }); wounded(p, [33, 76.6], [37, 77.4]); p.paint(ellipse(43, 78, 2.6, 1.7), B, { tone: 0.8 });
    commoner(p, 88, 95, 1.6, D, { look: -0.8, left: [-6, -16], right: [4, -10] }); { const a = at(88, 95, 1.6); p.paint(curve([a(-7, -22), a(-3.4, -25.6), a(0, -28.4), a(3.4, -25.6), a(7, -22), a(0, -21.4)]), Q, { tone: 0.8, detail: (u, v) => (Math.floor(v) % 2 ? -0.6 : 0.3) }); } turnip(p, 16, 92, 1.2); return p;
  },
  // 만성의 진중. 흰 기를 두고 엎드린 사신과 웃는 한광사, 팔짱을 낀 휴가
  xgFalse() {
    const p = day(1.3); ridge(p, INK.far, 34, 18, 6, 0.3); field(p, 44, INK.grass, -0.1); camp(p, [54, 62, 70, 78, 86], 52, 0.42); for (const x of [58, 74]) flagAt(p, x, 34, 18, O, G, 0.6); for (const [x, y, s] of [[10, 58, 1], [32, 56, 0.8]]) tentAt(p, x, y, s, M, 0.2); earth(p, 64, D, 0); band(p, [6, 90], 76, 1.15);
    lord(p, 36, 90, 1.8, N, { beard: I, long: 3, look: 0.8, right: [7, -14], left: [-6, -9] }); bend(p, 64, 92, 1.45, O, -1); p.paint(limb(76, 94, 0.8, 80, 54, 0.7), L, { tone: 0.8 }).paint(curve([[80, 54], [66, 57], [70, 63], [64, 70], [79, 68]]), W, { tone: 1.2, detail: (x) => Math.sin(x * 0.9) * 0.8 }); hu(p, 14, 96, 1.8, { look: 0.8, pose: 'fold' }); return p;
  },
  // 궁정. 다섯 손가락을 편 경종과 소매를 붙든 황후, 무릎 꿇은 한광사와 주워 온 북
  xgCrimes() {
    const p = hallRoom(60, 34, M, 58); curtain(p, 40, 0, 10, 48, R, 0); curtain(p, 82, 0, 10, 48, R, 0); throne(p, 66, 58, 1); lampTree(p, 34, 58, 26); rug(p, 62, N); jingzong(p, 62, 78, 1.75, { look: -0.8, left: [-9, -19], right: [5, -10] }); { const a = at(62, 78, 1.75); for (let k = -2; k <= 2; k += 1) p.paint(limb(...a(-9, -19.4), 0.7, ...a(-10.4 - Math.abs(k) * -0.3, -21 + k * 0.9), 0.6), F, { tone: 1 }); }
    queen(p, 80, 80, 1.6, V, { look: -0.8, reach: [-5, -12] }); bend(p, 40, 94, 1.6, N, 1, { hat: B }); hu(p, 13, 92, 1.7, { look: 0.8, right: [6, -10] }); drumAt(p, 22, 95, 0.85); p.paint(limb(2, 95, 0.8, 32, 93, 0.8), L, { tone: 0.8 }); band(p, [92], 92, 1.45, { look: -0.8 }); return p;
  },
  // 와교관에서 돌아온 군대. 흰 말 앞에서 금 사발을 건네는 경종
  xgGold() {
    const p = day(1.7); sun(p, 18, 14, 6); ridge(p, INK.far, 34, 10, 8, 0.4); river(p, 42, 8, 0.6); wallOf(p, 34, 12, { from: 60, ink: K, tone: 0 }); field(p, 50, INK.grass, 0); band(p, [46, 54, 62, 70, 78, 86], 60, 0.72); for (const x of [50, 74]) flagAt(p, x, 26, 34, B, W, 0.9); earth(p, 66, D, 0.2); standing(p, 18, 84, 1.25, W, { saddle: B });
    parasol(p, 82, 24, 16, 58, Y); jingzong(p, 74, 93, 1.85, { look: -0.8, left: [-7, -14], right: [5, -10] }); hu(p, 47, 95, 1.85, { look: 0.8, right: [6, -13], left: [-5, -10] }); bowl(p, 60, 72, 2, G); saber(p, 10, 94, 26, 92, 1); return p;
  },
  // 흰 휘장 앞의 태후와 어린 황제. 무릎 꿇은 사진과 한덕양, 곁에 선 휴가
  xgWidow() {
    const p = room(48, 36, N, 60); for (const x of [0, 20, 64, 84]) curtain(p, x, 0, 12, 54, W, -0.2); throne(p, 48, 58, 1.05); for (const x of [32, 64]) taper(p, x, 60, 1.1); rug(p, 64, M); taihou(p, 40, 78, 1.75, { look: 0, reach: [5, -11] }); liao(p, 56, 78, 1.3, { ink: Y, crown: Y, beard: null, skin: F, look: 0, pose: 'fold' });
    bend(p, 74, 93, 1.5, R, -1, { hat: B }); bend(p, 90, 91, 1.4, N, -1, { hat: B }); hu(p, 16, 95, 1.85, { plain: true, ink: B, look: 0.8, right: [5, -13], left: [-5, -10] }); box(p, 40, 95, 11, 7); return p;
  },
  // 연경의 들. 뽕잎을 따는 사람과 밭 가는 소, 나무 그늘에서 번갈아 쉬는 군사들
  xgFarm() {
    const p = day(1.8); sun(p, 14, 14, 6); ridge(p, INK.far, 34, 18, 9, 0.4); wallOf(p, 38, 10, { from: 50, ink: K, tone: 0.1 }); field(p, 46, INK.grass, 0.2); for (let y = 52; y < 72; y += 4) p.paint(limb(28, y, 0.9, 96, y - 1, 0.9), L, { tone: 0.6 }); ox(p, 71, 57, 0.5, INK.umber); commoner(p, 60, 58, 0.62, D, { right: [6, -9] }); p.paint(limb(63, 53, 0.6, 68, 53, 0.6), L, { tone: 0.9 });
    mulberry(p, 13, 76, 1.5); mulberry(p, 88, 70, 1.1); woman(p, 78, 74, 1, V, { look: 0.8, reach: [5, -17] }); basket(p, 70, 76, 0.7); liao(p, 14, 82, 1.2, { ink: M, sit: true, beard: null, look: 0.8 }); liao(p, 30, 80, 1.15, { ink: K, sit: true, look: -0.8 }); p.paint(limb(22, 92, 0.7, 38, 88, 0.7), L, { tone: 0.8 });
    hu(p, 50, 95, 1.85, { plain: true, ink: N, look: 0.8, right: [7, -13], left: [-5, -9] }); commoner(p, 77, 95, 1.65, V, { look: -0.8, left: [-5, -12], right: [5, -10] }); p.paint(limb(86, 94, 0.8, 91, 66, 0.8), L, { tone: 0.9 }).paint(shape([[88, 64], [95, 66], [94, 72], [90, 71]], { round: 0.1 }), I, { tone: 1 }); return p;
  },
  // 변경. 세 갈래 화살을 그은 지도 앞의 송 태종과 글을 올리는 하령도, 두 손을 모은 조빈
  xgPlan() {
    const p = hallRoom(48, 32, O, 58); p.paint(flat(22, 6, 52, 36), L, { tone: 0.5 }).paint(flat(24, 8, 48, 32), C, { tone: 0.8 }); p.paint(limb(26, 18, 1.6, 40, 13, 1.2), V, { tone: 0.7 }).paint(limb(40, 13, 1.2, 70, 16, 1.6), V, { tone: 0.7 }); p.line(A, 3, 26, 34, 48, 30, 1).line(A, 3, 48, 30, 70, 33, 1); for (const [x, u] of [[34, 32], [47, 47], [61, 62]]) p.paint(limb(x, 37, 0.8, u, 23, 0.8), R, { tone: 1 }).paint(shape([[u - 2.4, 24], [u, 19], [u + 2.4, 24]], { round: 0 }), R, { tone: 1.2 });
    for (const x of [14, 82]) lampTree(p, x, 58, 28); rug(p, 62, G); taizong(p, 48, 78, 1.8, { look: -0.8, left: [-6, -20], right: [5, -10] }); clerk(p, 21, 94, 1.75, R, { look: 0.8, right: [6, -13] }); scrollText(p, 28, 64, 12, 9, 4); lord(p, 77, 95, 1.85, N, { beard: I, long: 3, look: -0.8, pose: 'fold' }); return p;
  },
  // 탁주 밖 송나라 진영의 저녁. 거란의 사신과 턱을 괸 미신, 저쪽 진영을 가리키는 유개
  xgLiukai() {
    const p = dusk(); ridge(p, INK.far, 36, 8, 5, 0); field(p, 46, INK.grass, -0.7); for (const [x, s] of [[66, 0.44], [78, 0.5], [90, 0.44]]) tentAt(p, x, 52, s, M, 0); sparks(p, [[70, 54, 0.8], [84, 55, 0.8]]); cart(p, 84, 60, 0.36); for (const [x, y, s] of [[10, 62, 1.05], [30, 60, 0.8]]) tentAt(p, x, y, s, O, 0); flagAt(p, 40, 30, 34, O, G, 1); fire(p, 38, 90, 0.6);
    song(p, 22, 93, 1.85, { arms: null, metal: G, beard: INK.hair, long: 3, look: 0.8, right: [2, -15], left: [-5, -10], plume: R }); lord(p, 54, 95, 1.8, V, { look: 0.8, right: [9, -18], left: [-5, -9] }); liao(p, 82, 94, 1.6, { ink: M, crown: M, look: -0.8, pose: 'fold' }); p.paint(limb(6, 95, 1.4, 14, 92, 1.4), L, { tone: 0.8 }); return p;
  },
  // 편지를 내던지며 일어선 송 태종과 엎드린 전령
  xgLetterSong() {
    const p = hallRoom(60, 30, N, 58); lattice(p, 6, 8, 24, 30); throne(p, 66, 58, 1.05); lampTree(p, 38, 58, 28); lampTree(p, 90, 58, 26); rug(p, 62, R); taizong(p, 64, 84, 1.95, { look: -0.8, left: [-9, -17], right: [6, -10] }); desk(p, 72, 84, 20, J); scrolls(p, 74, 82, 2); for (const [x, y, w] of [[40, 48, 9], [32, 62, 8], [46, 66, 7]]) scrollText(p, x, y, w, 6, 3);
    bend(p, 24, 94, 1.7, O, 1, { hat: I }); clerk(p, 90, 95, 1.5, R, { look: -0.8, pose: 'fold' }); p.paint(ellipse(48, 94, 3, 1.4), B, { tone: 0.6 }); return p;
  },
  // 흙으로 덮은 우물 옆. 천으로 진흙물을 거르는 어린 군사에게 물주머니를 내미는 휴가
  xgMud() {
    const p = day(1.5); sun(p, 76, 12, 8); ridge(p, INK.far, 34, 8, 4, 0.3); earth(p, 42, D, 0.3); for (const y of [46, 50]) p.paint(limb(0, y, 1.2, 96, y - 2, 1.2), L, { tone: -0.2 }); camp(p, [44, 52, 60, 68, 76, 84, 92], 46, 0.44); dust(p, [[56, 48, 7], [80, 48, 6]], 1); stones(p, 78, 72, 11, 9, 3); p.paint(curve([[68, 65], [72, 58], [80, 56], [88, 62], [89, 66]]), L, { tone: 0.5, detail: (x, y) => (cloud(x, y, 3, 2) - 0.5) * 2 }); p.paint(limb(80, 58, 0.8, 90, 50, 0.8), L, { tone: 0.8 });
    hu(p, 26, 94, 1.9, { look: 0.8, right: [8, -12], left: [-5, -9] }); p.paint(curve([[40, 66], [46, 66], [48, 75], [43, 78], [38, 74]]), L, { tone: 0.9 }).paint(limb(42, 66, 1, 43, 63, 0.9), C, { tone: 0.8 }); bend(p, 64, 94, 1.6, O, -1, { skin: T }); p.paint(curve([[48, 84], [58, 82], [56, 88], [50, 89]]), C, { tone: 0.8 }); for (const y of [89.6, 91.4]) p.paint(ellipse(53, y, 0.7, 1), A, { tone: 1.6 }); bowl(p, 53, 96, 1.4, L); p.paint(ellipse(86, 92, 9, 3), L, { tone: -0.2 }); return p;
  },
  // 안개 낀 거마하의 새벽. 진흙에 선 말 한 필과 떠내려온 장부, 모자를 벗은 휴가
  xgRiver() {
    const p = sky(INK.far, (y) => 1 + y / 30); ridge(p, INK.far, 36, 8, 6, 0.6); river(p, 40, 40, 0.1); for (const [x, y, w] of [[20, 44, 20], [70, 50, 24], [36, 60, 18]]) p.paint(ellipse(x, y, w, 2.4), W, { tone: 0.8, edge: false }); rushes(p, 6, 64, 9, Q, 0.9); rushes(p, 86, 58, 8, Q, 0.8); standing(p, 50, 72, 1.1, INK.horse, { saddle: O }); p.paint(ellipse(51, 71, 17, 5), L, { tone: 0.3, detail: (x, y) => (cloud(x, y, 5, 2) - 0.5) * 1.6 });
    mud(p, 78, 0); p.paint(shape([[56, 86], [66, 85], [67, 91], [57, 92]], { round: 0.04 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 2 ? -0.7 : 0.2) }); hu(p, 26, 95, 1.85, { bare: true, look: 0.8, pose: 'fold' }); p.paint(ellipse(26, 78, 4.4, 2.6), W, { tone: 0.8, detail: furs }).paint(ellipse(26, 76.6, 3.2, 2), B, { tone: 0.8 }); driver(p, 78, 95, 1.7, { look: -0.8, left: [-6, -9], right: [4, -9] }); return p;
  },
  // 해 질 녘의 높은 흙무덤과 까마귀. 꽃 한 줌을 든 약손과 돌아보지 못하는 휴가
  xgMound() {
    const p = dusk(); sun(p, 18, 30, 7); ridge(p, INK.far, 40, 8, 3, -0.2); field(p, 48, INK.grass, -0.9); p.paint(curve([[20, 66], [28, 44], [42, 25], [56, 20], [70, 27], [84, 46], [92, 66]]), L, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 - (Math.floor(y + Math.sin(x * 0.2) * 2) % 9 === 0 ? 0.6 : 0) }); for (const [x, y] of [[40, 40], [62, 34], [74, 48]]) { p.paint(limb(x, y, 0.7, x + 2, y - 12, 0.6), L, { tone: 0.6 }); }
    for (const [x, y, s] of [[34, 16, 1], [52, 10, 0.8], [80, 18, 1.1]]) p.paint(curve([[x - 5 * s, y - 2 * s], [x - 1.4 * s, y - 0.4 * s], [x, y - s], [x + 1.4 * s, y - 0.4 * s], [x + 5 * s, y - 2.4 * s], [x, y + 1.4 * s]]), B, { tone: 1 }); earth(p, 72, L, -0.2); hu(p, 32, 95, 1.9, { look: 0, pose: 'fold' }); healer(p, 66, 95, 1.75, { look: -0.8, reach: [-5, -11] }); for (const [x, y] of [[54, 76], [57, 74], [55, 72]]) p.paint(ellipse(x, y, 1.2, 1.1), W, { tone: 1.6 }); box(p, 10, 95, 12, 8); return p;
  },
  // 연경의 방. 강을 그린 지도 위에 손을 얹은 두 사람과 돌아온 글
  xgBorder() {
    const p = room(28, 34, J, 60); lattice(p, 10, 8, 30, 30); p.paint(flat(54, 8, 36, 30), L, { tone: 0.5 }); books(p, 58, 34, 4); books(p, 72, 34, 3); p.paint(limb(54, 23, 0.8, 90, 23, 0.8), L, { tone: 0.9 }); scrolls(p, 60, 21, 3); lampTree(p, 48, 60, 28); rug(p, 64, V); hu(p, 24, 82, 1.8, { plain: true, ink: B, look: 0.8, right: [7, -10], left: [-5, -9] }); lord(p, 74, 82, 1.8, N, { look: -0.8, left: [-7, -10], right: [5, -9] });
    desk(p, 49, 78, 40, L); p.paint(shape([[16, 76], [82, 75], [86, 83], [12, 84]], { round: 0.02 }), C, { tone: 0.9 }); p.line(Y, 2, 14, 82, 34, 80, 1.6).line(Y, 2, 34, 80, 50, 83, 1.6).line(Y, 2, 50, 83, 84, 79, 1.6); p.line(A, 3, 20, 77.4, 78, 76.6, 0.8); for (const x of [30, 48, 64]) p.paint(flat(x, 77.6, 3, 2), R, { tone: 0.8 }); scrollText(p, 40, 88, 16, 6, 5); return p;
  },
  // 뚜껑을 덮은 칠 상자 앞에서 모자를 벗은 군사들
  xgYangye() {
    const p = gloom(); ridge(p, INK.far, 36, 20, 4, 0); field(p, 46, INK.grass, -0.6); for (const [x, y, s] of [[8, 60, 0.9], [90, 60, 0.9]]) tentAt(p, x, y, s, M, -0.1); for (const [i, x] of [20, 32, 44, 56, 68, 80].entries()) liao(p, x, 66 + (i % 2) * 2, 0.95, { ink: i % 2 ? M : K, beard: i % 2 ? null : INK.hair, pose: 'fold', look: 0 }); flagAt(p, 50, 14, 40, B, W, 1.1); earth(p, 72, D, -0.3);
    p.paint(flat(37, 82, 24, 3), L, { tone: 0.8 }); for (const x of [39, 57]) p.paint(flat(x, 85, 3, 9), L, { tone: 0.3 }); box(p, 49, 82, 17, 11); taper(p, 34, 94, 1.1); taper(p, 65, 94, 1.1); hu(p, 18, 95, 1.85, { bare: true, look: 0.8, pose: 'fold' }); liao(p, 82, 95, 1.7, { armor: I, look: -0.8, pose: 'fold', beard: null }); return p;
  },
  // 천막 안에 쌓인 비단 열 필. 한 필을 펼쳐 든 고십과 웃는 약손
  xgBolts() {
    const p = ger(M, 60); p.paint(flat(30, 24, 26, 36), N, { tone: 0.4 }); bowAt(p, 84, 46, 0.9); lampTree(p, 12, 60, 24); rug(p, 64, J); hu(p, 48, 74, 1.7, { plain: true, ink: B, sit: true, look: 0.8, right: [6, -9], left: [-5, -8] }); desk(p, 48, 83, 24, L); [R, V, N, J].forEach((ink, i) => bolt(p, 30 + i * 12, 81, 1.05, ink)); [G, A, R].forEach((ink, i) => bolt(p, 36 + i * 12, 76.6, 1.05, ink)); [V, J].forEach((ink, i) => bolt(p, 42 + i * 12, 72.2, 1.05, ink));
    liao(p, 16, 95, 1.7, { ink: M, beard: null, look: 0.8, right: [8, -18], left: [-6, -13] }); p.paint(shape([[5, 68], [30, 63], [32, 84], [7, 88]], { round: 0.08 }), R, { tone: 0.8, detail: (x, y) => (Math.floor(Math.hypot(x - 18, y - 75)) % 5 === 0 ? 1.4 : Math.sin(x * 0.6) * 0.5) }); healer(p, 82, 95, 1.75, { look: -0.8, reach: [-4, -15] }); return p;
  },
  // 군자관의 눈보라. 눈을 뒤집어쓰고 언 활을 녹이는 군사들과 북쪽을 보는 유정양
  xgFrozen() {
    const p = gloom(); ridge(p, INK.far, 38, 12, 4, 0.3); snow(p, 46, -0.4); camp(p, [8, 20, 78, 90], 58, 0.8); drift(p, 48, 62, 30, 8, 0.2); flagAt(p, 40, 18, 42, O, W, 1); earth(p, 96, W, 0); fire(p, 28, 76, 0.5); for (const [x, d, y] of [[14, 1, 80], [42, -1, 80], [27, 1, 90]]) bend(p, x, y, 1.1, O, d, { hat: I }); bowAt(p, 12, 92, 1); bowAt(p, 42, 94, 0.9);
    song(p, 64, 94, 1.9, { arms: null, metal: G, beard: E, long: 3.4, look: 0.8, right: [4, -13], left: [-5, -11] }); song(p, 86, 95, 1.75, { arms: 'spear', metal: S, beard: INK.hair, long: 2.4, look: -0.8 }); for (const x of [57, 71]) p.paint(ellipse(x, 63.6, 3.4, 1.4), W, { tone: 1.2 }); p.paint(ellipse(64, 40.6, 7, 1.8), W, { tone: 1.2 }); for (let i = 0; i < 60; i += 1) p.paint(ellipse(noise(i, 1, 6) * 96, noise(i, 2, 6) * 92, 0.8, 0.8), W, { tone: 1.8, edge: false }); return p;
  },
  // 눈밭의 호상에 걸터앉은 휴가. 묶인 하령도 앞에 놓인 비단 한 필
  xgStool() {
    const p = day(1.2); ridge(p, INK.far, 34, 12, 8, 0.4); snow(p, 42, 0); for (const [x, y, s] of [[6, 52, 0.7], [92, 50, 0.7]]) pine(p, x, y, s); band(p, [12, 24, 36, 66, 78, 90], 62, 1, {}); for (const x of [18, 84]) flagAt(p, x, 18, 42, B, W, 1.1); drift(p, 50, 68, 40, 4, 0.3); folding(p, 30, 93, 1.7); hu(p, 30, 82, 1.95, { sit: true, look: 0.8, right: [8, -10], left: [-6, -8] }); for (const [d, k] of [[-1, 24], [1, 38]]) p.paint(limb(30 + d * 4, 80, 3, k, 87, 2.6), B, { tone: 0.6 }).paint(limb(k, 87, 2.4, k + d, 94, 2.2), L, { tone: 0.6 }).paint(ellipse(k + d * 2.4, 95, 3.6, 1.6), L, { tone: 0.9 });
    clerk(p, 72, 95, 1.8, R, { look: -0.8, left: [-2, -10], right: [2, -10] }); for (const y of [-14.6, -12.4]) { const a = at(72, 95, 1.8); p.paint(limb(...a(-5, y), 0.9, ...a(5, y + 0.4), 0.9), D, { tone: 0.8 }); } bolt(p, 52, 92, 1.4, G); return p;
  },
  // 불탄 마을. 문짝을 함께 드는 농부와 휴가, 그 밑의 솥, 남은 소 한 마리
  xgEmpty() {
    const p = gloom(); ridge(p, INK.far, 36, 8, 5, 0); field(p, 44, D, -0.7); for (const [x, s] of [[20, 0.9], [52, 0.8], [80, 1]]) { for (const d of [-10, 0, 10]) p.paint(limb(x + d * s, 58, 1.2 * s, x + d * s * 0.9, 58 - (16 + (d % 3) * 3) * s, 1 * s), B, { tone: 0.6 }); p.paint(limb(x - 11 * s, 44, 1 * s, x + 8 * s, 40, 1 * s), B, { tone: 0.8 }); stones(p, x, 60, 12 * s, 4, 3, K); smoke(p, x + 2, 42, 0.8 * s, -0.2); } snow(p, 88, -0.4); earth(p, 64, D, -0.5);
    ox(p, 50, 63, 0.62, INK.ginger); stones(p, 50, 92, 13, 6, 6, K); pot(p, 50, 94, 1); p.paint(shape([[37, 70], [64, 66], [66, 74], [39, 79]], { round: 0.02 }), L, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.2 + y) % 4 === 0 ? -1.1 : 0.2) }); hu(p, 26, 95, 1.8, { plain: true, ink: B, look: 0.8, right: [7, -13], left: [3, -11] }); elder(p, 76, 95, 1.7, K, { look: -0.8, left: [-7, -15], right: [-3, -11] }); return p;
  },
  // 휴가의 집 마당. 금 사발의 모이를 쪼는 닭과 무릎을 치며 웃는 젊은 황제
  xgVisit() {
    const p = day(1.8); ridge(p, INK.far, 34, 14, 7, 0.4); house(p, 30, 58, 1.2, { roof: I, wide: 1.2 }); hut(p, 82, 58, 0.9); wallOf(p, 50, 12, { from: 54, to: 70 }); earth(p, 60, D, 0.3); willow(p, 60, 62, 0.8); standing(p, 78, 74, 0.85, INK.horse, { saddle: Y }); for (const [x, y, s, d] of [[38, 90, 0.8, 1], [58, 92, 0.75, -1], [44, 78, 0.55, 1]]) rooster(p, x, y, s, d); bowl(p, 48, 93, 1.9, G); for (const [x, y] of [[44, 95], [53, 95.4], [50, 88]]) p.paint(ellipse(x, y, 0.7, 0.5), Y, { tone: 1.6, edge: false });
    liao(p, 76, 95, 1.8, { ink: Y, crown: Y, skin: F, beard: null, look: -0.8, left: [-7, -16], right: [3, -9] }); p.paint(limb(90, 94, 0.9, 91, 60, 0.8), L, { tone: 0.9 }).paint(curve([[91, 60], [90, 55], [85, 54], [86, 57], [89, 59]]), L, { tone: 1.1 }); hu(p, 18, 95, 1.85, { plain: true, ink: N, look: 0.8, right: [6, -10], left: [-5, -9] }); return p;
  },
  // 재생례의 장막. 갈라진 가지 밑을 맨발로 기는 휴가와 북을 든 무당, 붉은 구슬 끈을 쥔 태후
  xgRebirth() {
    const p = ger(R, 60); lampTree(p, 88, 60, 26); rug(p, 62, W); for (const [x, y, s] of [[73, 78, 1], [58, 83, 1.3], [40, 94, 1.9]]) { p.paint(limb(x - 9 * s, y, 1 * s, x, y - 21 * s, 0.9 * s), L, { tone: 0.8 }).paint(limb(x + 9 * s, y, 1 * s, x, y - 21 * s, 0.9 * s), L, { tone: 0.5 }).paint(limb(x, y - 20 * s, 0.9 * s, x, y - 27 * s, 0.7 * s), L, { tone: 0.8 }); for (const [d, ink] of [[-3, R], [3, W]]) p.paint(curve([[x + d * s, y - 18 * s], [x + d * 1.8 * s, y - 12 * s], [x + d * 1.2 * s, y - 8 * s], [x + d * 0.6 * s, y - 14 * s]]), ink, { tone: 1 }); }
    kneeler(p, 40, 92, 1.45, B, { side: 1, hat: INK.hair, skin: T }); liao(p, 82, 95, 1.75, { ink: W, beard: E, long: 4, look: -0.8, left: [-7, -14], right: [5, -11], skin: U }); p.paint(ellipse(68, 73, 4.6, 5), C, { tone: 0.9 }).paint(ellipse(68, 73, 5.2, 5.6), L, { clip: (x, y) => Math.hypot(x - 68, y - 73) > 4, tone: 0.8 }); taihou(p, 14, 76, 1.45, { look: 0.8, reach: [6, -11] }); for (let k = 0; k < 7; k += 1) p.paint(ellipse(23 + Math.sin(k * 0.6) * 1.4, 60 + k * 1.9, 0.9, 0.9), R, { tone: 1.7 }); return p;
  },
  // 서하 북쪽의 아침. 팔을 감은 휴가와 두 아들, 땅에 떨어진 숟가락과 엎어진 죽 그릇
  xgSpoon() {
    const p = sky(INK.dawn, (y) => 1 + y / 34); ridge(p, INK.far, 34, 10, 6, 0.2); river(p, 42, 9, 0.4); dust(p, [[70, 41, 9], [86, 40, 7]], 0.6); field(p, 50, INK.grass, -0.2); for (const [x, y] of [[14, 60], [84, 62]]) standing(p, x, y, 0.62, x < 50 ? W : INK.horse, { saddle: B }); earth(p, 68, D, 0); hu(p, 46, 84, 1.85, { sit: true, look: 0, left: [-5, -8], right: [6, -8] }); wounded(p, [53, 66], [58, 76], C); p.paint(limb(40, 83, 2.6, 34, 89, 2.2), B, { tone: 0.6 }).paint(limb(52, 83, 2.6, 58, 89, 2.2), B, { tone: 0.6 });
    healer(p, 72, 94, 1.65, { look: -0.8, reach: [-6, -12] }); liao(p, 18, 95, 1.65, { armor: I, look: 0.8, right: [6, -10], beard: null }); liao(p, 91, 94, 1.45, { armor: I, look: -0.8, beard: null }); p.paint(ellipse(41, 93, 7, 1.6), C, { tone: 0.9 }).paint(ellipse(34, 91.4, 3, 2.6, 60), L, { tone: 0.6 }); spoonAt(p, 50, 93, 1.4); return p;
  },
  // 송나라 마을의 우물가. 흰 말의 고삐를 쥔 아이와 달래던 어머니, 평복을 입은 휴가
  xgCrying() {
    const p = day(1.8); sun(p, 14, 13, 6); ridge(p, INK.far, 34, 12, 4, 0.4); house(p, 20, 56, 1, { roof: D }); house(p, 84, 54, 0.9, { roof: I }); field(p, 50, INK.grass, 0.2); willow(p, 50, 58, 0.9); earth(p, 66, D, 0.3); stones(p, 14, 88, 10, 8, 4); p.paint(ellipse(14, 81, 9, 2.6), B, { tone: 0.6 }); for (const x of [6, 22]) p.paint(limb(x, 80, 0.9, x, 64, 0.9), L, { tone: 0.8 }); p.paint(limb(4, 64, 1.1, 24, 64, 1.1), L, { tone: 1 }).line(C, 2, 14, 64, 14, 78, 0.6);
    standing(p, 38, 88, 1.3, W, { saddle: M }); p.paint(limb(57, 66, 0.6, 57.4, 80, 0.6), L, { tone: 0.9 }); woman(p, 77, 94, 1.65, A, { look: -0.8, reach: [-4, -11] }); hu(p, 91, 95, 1.65, { plain: true, bare: true, old: true, ink: K, look: -0.8, left: [-4, -10] }); commoner(p, 64, 95, 1.1, R, { look: -0.8, left: [-6, -13], right: [3, -10], skin: F }); return p;
  },
  // 경계의 강가. 방울을 단 누렁이를 돌려주는 휴가와 허리를 숙이는 농부
  xgCattle() {
    const p = day(1.9); sun(p, 80, 14, 7); ridge(p, INK.far, 34, 10, 9, 0.5); field(p, 42, INK.grass, 0.4); river(p, 46, 12, 0.7); for (const [x, y] of [[8, 62], [90, 60]]) rushes(p, x, y, 7, Q, 0.7); field(p, 58, INK.grass, 0.1); p.paint(shape([[8, 72], [9, 56], [14, 53], [19, 56], [20, 72]], { round: 0.1 }), K, { tone: 0.6 }); for (const y of [59, 63, 67]) p.line(B, 0, 13, y, 16, y, 0.7); for (const x of [28, 36, 84, 92]) liao(p, x, 72, 0.95, { armor: I, arms: 'spear', beard: null, look: 0 });
    ox(p, 52, 90, 1.25, INK.ginger); p.paint(curve([[65, 80], [67, 79], [69, 80], [69.8, 84], [64.2, 84]]), G, { tone: 1.4 }).paint(ellipse(67, 84.6, 0.8, 0.8), I, { tone: 0.8 }); hu(p, 24, 95, 1.85, { plain: true, old: true, ink: N, look: 0.8, right: [6, -15], left: [-5, -9] }); elder(p, 84, 95, 1.7, K, { look: -0.8, left: [-6, -13], right: [4, -12] }); hoe(p, 94, 95, 26); return p;
  },
  // 비가 얼어붙은 저녁. 양털을 새로 깐 빈 수레와 나무를 올려다보는 두 사람
  xgIce() {
    const p = dusk(); ridge(p, INK.far, 38, 10, 5, 0.2); snow(p, 48, -0.3); house(p, 74, 58, 1, { roof: I }); p.paint(flat(70, 46, 7, 12), INK.dawn, { tone: 1.8 }); for (const [x, y, s] of [[12, 62, 1.3], [38, 58, 1], [56, 56, 0.8], [92, 64, 1.2]]) iceTree(p, x, y, s); drift(p, 20, 70, 26, 4, 0.2); cart(p, 32, 88, 1.25); wool(p, 32, 79, 17, 9); driver(p, 66, 95, 1.8, { look: -0.8, left: [-4, -10], right: [4, -10], pose: 'fold' }); healer(p, 88, 94, 1.65, { look: -0.8, reach: [-3, -12] });
    for (let i = 0; i < 26; i += 1) p.line(A, 4, noise(i, 1, 8) * 96, noise(i, 2, 8) * 60, noise(i, 1, 8) * 96 - 1, noise(i, 2, 8) * 60 + 4, 0.5); return p;
  },
  // 남경의 사당. 위패 앞의 손자 마가와 양털 자루를 멘 아이, 상 위에 놓인 나무 소
  xgShrine() {
    const p = hallRoom(48, 34, V, 58); p.paint(flat(26, 6, 44, 40), N, { tone: 0.6 }).paint(curve([[22, 8], [30, 1], [66, 1], [74, 8], [48, 5]]), G, { tone: 0.9 }); p.paint(shape([[41, 40], [41, 14], [48, 10], [55, 14], [55, 40]], { round: 0.1 }), J, { tone: 0.8 }).paint(flat(44.6, 16, 7, 20), G, { tone: 1.1 }); for (const y of [19, 24, 29]) p.line(B, 1, 46, y, 50, y, 0.9).line(B, 1, 48, y - 1.6, 48, y + 2, 0.8); p.paint(flat(20, 46, 56, 6), L, { tone: 0.8 }).paint(flat(22, 52, 52, 10), L, { tone: 0.2 }); for (const x of [27, 69]) taper(p, x, 46, 1.2);
    ox(p, 58, 46, 0.4, L); pot(p, 38, 46, 0.6); smoke(p, 38, 42, 0.4, 0.6); rug(p, 66, N); hu(p, 32, 95, 1.9, { plain: true, ink: B, look: 0.8, right: [5, -13], left: [-5, -11] }); scrollText(p, 40, 68, 11, 7, 3); commoner(p, 72, 95, 1.35, M, { look: -0.8, left: [-6, -17], right: [5, -11] }); wool(p, 80, 82, 9, 13); torchAt(p, 92, 62, 14, 0.8); return p;
  },
};
