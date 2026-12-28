import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, starry, waves } from './scene-parts.js';
import { field, palm, paving, sun, woods } from './scenes-hellas.js';
import { cushion, daylight, divan, dusk, gloom, mud, turban } from './scenes-suleiman.js';
import { lamp } from './scenes-tang.js';
import { adobe, blueDome, carpet, cart, dust, goblet, horseman, khatun, kettledrum, mourner, mudWall, paper, pennant, portal, scholar, smoke, soldier, stones, tears, tray, trellis, troop, worker } from './scenes-timur.js';

// 셰르 샤 편의 배경. 빌린 산성의 가마, 강을 건넌 가죽 부대, 큰길의 나무와 숙소, 흙산 위의 화약은 압바스 칸과 무굴 쪽 글에 나온다.
// 사사람의 호수 무덤은 지금 남은 건물을 참고했고 얼굴과 옷은 게임용 각색이다. 사람이 많이 죽은 곳은 빈 자리만 그린다.

const S = INK.sur, B = INK.babur, R = INK.rajput, G = INK.india;

// ---- 사람

// 어깨로 늘어진 터번 끝자락
const tail = (p, x, y, s, ink = INK.snow, side = -1) => p.paint(curve([[x + side * 2.6 * s, y - 23 * s], [x + side * 5 * s, y - 20 * s], [x + side * 5.4 * s, y - 13 * s], [x + side * 3.8 * s, y - 13 * s], [x + side * 3.4 * s, y - 19 * s]]), ink, { tone: 0.2 });
// 수르 사람. 뾰족한 속모자에 감은 터번
function afghan(p, x, y, s, ink = S, { cloth = INK.snow, beard = INK.hair, lift = 0, ...more } = {}) {
  turban(p, x, y, s, ink, { cloth, cap: S, beard, lift, ...more });
  if (!more.back) tail(p, x, y + lift * s, s, cloth, (more.look ?? 0.8) > 0 ? -1 : 1);
}
const sat = (p, x, y, s, ink, more = {}) => afghan(p, x, y, s, ink, { sit: true, lift: 6.4, ...more });
// 셰르 샤. age 0 소년, 1 셰르 칸, 2 왕(검은 깃)
function hero(p, x, y, s, { age = 2, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0;
  afghan(p, x, y, s, S, { lift, plume: age > 1 ? INK.black : null, beard: age ? INK.hair : null, long: age ? 0.7 : 0, trim: age > 1 ? INK.bronze : INK.sand, ...more });
}
const folk = (p, x, y, s, ink = INK.cream, more = {}) => worker(p, x, y, s, ink, { skin: INK.umber, ...more });
const pagriMan = (p, x, y, s, ink, cloth, more = {}) => turban(p, x, y, s, ink, { cloth, cap: cloth, skin: INK.umber, beard: null, ...more });

// ---- 물건

const spade = (p, x, y, s) => p.paint(limb(x, y, 0.6 * s, x, y - 17 * s, 0.6 * s), INK.leather, { tone: 0.7 }).paint(limb(x - 1.8 * s, y - 17 * s, 0.6 * s, x + 1.8 * s, y - 17 * s, 0.6 * s), INK.leather, { tone: 0.8 }).paint(shape([[x - 2.6 * s, y - 2 * s], [x + 2.6 * s, y - 2 * s], [x + 2 * s, y + 3 * s], [x, y + 5 * s], [x - 2 * s, y + 3 * s]], { round: 0.2 }), INK.iron, { tone: 0.8 });
const millet = (p, x, y, s) => { for (let k = 0; k < 14; k += 1) p.paint(ellipse(x + (((k * 7) % 15) - 7) * s, y - ((k * 5) % 6) * 0.7 * s, 1.2 * s, 1.1 * s), INK.yellow, { tone: 0.8 + (k % 3) * 0.3 }); };
// 소매에서 뻗어 나와 오므린 큰 손
const palmUp = (p, x, y, s, skin, sleeve = INK.cream) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(shape([at(-34, 15), at(-26, 6), at(-17, 12), at(-24, 24)], { round: 0.2 }), sleeve, { tone: 0.4 });
  p.paint(curve([at(-27, 10), at(-14, 3), at(-8, 14), at(-20, 20)]), skin, { tone: 0.3 });
  for (let k = 3; k >= 0; k -= 1) p.paint(limb(...at(8 + k, 6 - k * 1.6), 2.6 * s, ...at(20 + k * 0.6, 0 - k * 2.6), 2.1 * s), skin, { tone: 0.7 - k * 0.15 });
  p.paint(curve([at(-17, 4), at(-10, -1), at(2, 1), at(13, 0), at(14, 8), at(7, 14), at(-6, 16), at(-15, 13)]), skin, { tone: 0.5 });
  p.paint(ellipse(...at(0, 3), 11 * s, 4 * s), skin, { tone: -0.2 });
  p.paint(limb(...at(-13, 1), 2.8 * s, ...at(-3, -6), 2.1 * s), skin, { tone: 0.8 });
};
const crag = (p, pts, tone = 0, ink = INK.rock) => p.paint(shape(pts, { round: 0.12 }), ink, { tone, detail: (x, y) => (cloud(x * 1.4, y * 0.7, 9, 5) - 0.5) * 2.4 });
const palanquin = (p, x, y, s, ink) => {
  p.paint(limb(x - 17 * s, y - 13 * s, 0.7 * s, x + 17 * s, y - 13 * s, 0.7 * s), INK.leather, { tone: 0.7 });
  p.paint(shape([[x - 9 * s, y - 14 * s], [x + 9 * s, y - 14 * s], [x + 8 * s, y - 3 * s], [x - 8 * s, y - 3 * s]], { round: 0.2 }), ink, { tone: 0.4, detail: (px) => (Math.floor((px - x) / s + 60) % 3 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[x - 10 * s, y - 13 * s], [x - 7 * s, y - 18 * s], [x, y - 20 * s], [x + 7 * s, y - 18 * s], [x + 10 * s, y - 13 * s]]), ink, { tone: 0.8 }).paint(limb(x - 9 * s, y - 13.6 * s, 0.7 * s, x + 9 * s, y - 13.6 * s, 0.7 * s), INK.bronze, { tone: 1 });
};
const chest = (p, x, y, s) => { p.paint(flat(x - 9 * s, y - 8 * s, 18 * s, 8 * s), INK.leather, { tone: 0.4, detail: (px) => (Math.floor((px - x) / s + 60) % 6 === 0 ? -1 : 0.2) }).paint(ellipse(x, y - 8.6 * s, 8 * s, 2.4 * s), INK.yellow, { tone: 0.9 }); for (let k = 0; k < 7; k += 1) p.paint(ellipse(x + (k * 5 % 15 - 7) * s, y - (9 + (k % 3)) * s, 1.6 * s, 1.1 * s), INK.bronze, { tone: 1.4 }); };
const well = (p, x, y, s) => {
  p.paint(ellipse(x, y - 6 * s, 9 * s, 3.4 * s), INK.stone, { tone: 0.8 }).paint(ellipse(x, y - 6 * s, 6.6 * s, 2.2 * s), INK.water, { tone: -0.8 });
  p.paint(shape([[x - 9 * s, y - 6 * s], [x + 9 * s, y - 6 * s], [x + 8.6 * s, y + 1.6 * s], [x, y + 3.4 * s], [x - 8.6 * s, y + 1.6 * s]], { round: 0.2 }), INK.stone, { tone: 0.2, detail: (px, py) => (Math.floor((py - y) / s + 60) % 3 === 0 ? -0.8 : 0.2) }).paint(ellipse(x, y - 6 * s, 6.6 * s, 2 * s), INK.water, { tone: -0.6 });
};
// 살이 달린 왕의 양산
const parasol = (p, x, y, s) => {
  p.paint(limb(x, y, 0.8 * s, x, y - 42 * s, 0.8 * s), INK.bronze, { tone: 0.8 });
  p.paint(curve([[x - 17 * s, y - 38 * s], [x - 13 * s, y - 46 * s], [x, y - 51 * s], [x + 13 * s, y - 46 * s], [x + 17 * s, y - 38 * s], [x + 8 * s, y - 40 * s], [x, y - 38.6 * s], [x - 8 * s, y - 40 * s]]), S, { tone: 0.5, detail: (px) => (Math.abs(((px - x) / s + 60) % 6) < 1 ? 1 : 0) });
  for (let k = -3; k <= 3; k += 1) p.paint(limb(x + k * 5.4 * s, y - 39 * s, 0.7 * s, x + k * 5.4 * s, y - 35.6 * s, 0.9 * s), INK.bronze, { tone: 1 });
  p.paint(ellipse(x, y - 52 * s, 1.6 * s, 2 * s), INK.yellow, { tone: 1 });
};
const sands = (p, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), INK.sand, { tone, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 11, 6) - 0.5) * 1.8 });
const river = (p, top, h, tone = 0) => p.paint(flat(0, top, SIZE, h), INK.water, { tone, detail: (x, y) => (Math.sin(y * 1.7 + x * 0.24) > 0.72 ? 0.9 : 0) });
const tents = (p, list, ink, tone = 0) => { for (const [x, y, s] of list) p.paint(shape([[x, y - 15 * s], [x + 11 * s, y - 6 * s], [x + 10 * s, y], [x - 10 * s, y], [x - 11 * s, y - 6 * s]], { round: 0.1 }), ink, { tone, detail: (px) => (Math.floor((px - x) / s + 80) % 4 === 0 ? -0.9 : 0.2) }).paint(shape([[x, y - 10 * s], [x + 2.6 * s, y], [x - 2.6 * s, y]], { round: 0.1 }), INK.leather, { tone: -0.6 }); };
const barley = (p, top, tone = 0.2) => p.paint(flat(0, top, SIZE, SIZE - top), INK.leaf, { tone, detail: (x, y) => ((Math.floor(x * 1.4 + noise(Math.floor(y), 2, 3) * 4) + Math.floor(y)) % 4 === 0 ? 1 : Math.floor(y) % 5 === 0 ? -0.8 : 0) });

export const SHERSHAH = {
  // 상에서 가장 먼 자리. 문가에 앉은 소년
  ssFarSeat() {
    const p = divan({ tile: INK.leaf, seat: INK.rome });
    carpet(p, 52, 34, INK.rome, 42);
    sat(p, 34, 52, 1.2, INK.rome, { beard: INK.silver, look: -0.6 });
    khatun(p, 17, 58, 1, INK.leaf, { tall: false, look: 0.6 });
    for (const [x, ink] of [[46, INK.leaf], [55, INK.sand]]) turban(p, x, 58, 0.72, ink, { cloth: ink, cap: ink, beard: null, sit: true, lift: 6.4, look: -0.8 });
    tray(p, 34, 62, 12); goblet(p, 28, 61, 0.7); for (const x of [34, 40]) p.paint(ellipse(x, 60.6, 3, 1.6), INK.sand, { tone: 0.6 });
    p.paint(flat(76, 16, 18, 36), INK.leather, { tone: -0.8 }).paint(flat(79, 19, 12, 33), INK.far, { tone: 1.4 });
    hero(p, 82, 63, 0.9, { age: 0, sit: true, look: -0.8 });
    return p;
  },
  // 이장이 편 손과 세금으로 내던 기장
  ssMillet() {
    const p = daylight();
    ridge(p, INK.leaf, 32, 8, 3, 0.2); field(p, 34, INK.bamboo, 0.1);
    adobe(p, 12, 42, 0.8, 0); adobe(p, 84, 41, 0.7, 0.1); woods(p, [[70, 38, 0.44]], 0);
    pagriMan(p, 24, 58, 1.2, INK.cream, INK.dawn, { look: 0.8, right: [7, -15] });
    hero(p, 76, 58, 1.2, { age: 0, look: -0.8 });
    p.paint(limb(62, 57, 0.7, 91, 58, 0.7), INK.sand, { tone: 0.8 }); for (const x of [68, 78, 86]) p.paint(ellipse(x, 57.4, 1.4, 1.4), INK.leather, { tone: 0.8 });
    palmUp(p, 49, 54, 0.8, INK.umber); millet(p, 50, 57, 0.86);
    return p;
  },
  // 사람이 사라진 마을. 신발 한 짝
  ssEmptyVillage() {
    const p = gloom();
    ridge(p, INK.leaf, 32, 10, 5, -0.8); mud(p, 38, -0.2);
    woods(p, [[8, 40, 0.6], [90, 41, 0.6]], 0.2);
    for (const [x, y, s] of [[26, 46, 0.95], [64, 45, 1.05]]) adobe(p, x, y, s, -0.5);
    p.paint(shape([[56, 34], [62, 28], [70, 33], [74, 28], [74, 36], [56, 36]], { round: 0.1 }), INK.black, { tone: -0.2 });
    smoke(p, 66, 31, 0.6);
    for (const [x, y] of [[14, 56], [40, 53], [80, 58], [88, 52]]) p.paint(ellipse(x, y, 3.6, 1.7), INK.leather, { tone: 0.8 }).paint(ellipse(x, y - 0.4, 2.2, 0.9), INK.sand, { tone: 0.6 });
    p.paint(curve([[44, 62], [44.6, 58], [48, 58.6], [51, 60], [56, 59.6], [57, 62.4], [50, 63.4]]), INK.rome, { tone: 0.4 }).paint(ellipse(46.6, 59, 1.7, 0.8), INK.black, { tone: 0 });
    return p;
  },
  // 갈대숲에서 뛰어나온 호랑이
  ssTiger() {
    const p = daylight();
    ridge(p, INK.leaf, 30, 12, 7, -0.2); woods(p, [[84, 38, 0.8], [94, 40, 0.7]], 0); field(p, 38, INK.grass, 0);
    const stripe = (x, y) => (Math.abs(((x + Math.sin(y * 0.5) * 1.6 + 80) % 6) - 3) < 0.9 ? -2.6 : 0.3);
    p.paint(limb(84, 47, 1.6, 93, 36, 1.2), INK.ginger, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -2.4 : 0.2) });
    for (const [x, x2] of [[63, 58], [68, 64], [80, 84], [85, 88]]) p.paint(limb(x, 52, 2.8, x2, 61, 2), INK.ginger, { tone: 0.3 });
    p.paint(curve([[58, 46], [64, 40], [76, 41], [86, 44], [89, 51], [82, 55], [66, 55], [58, 52]]), INK.ginger, { tone: 0.6, detail: stripe }).paint(curve([[63, 53], [74, 54], [82, 53], [78, 56], [68, 57]]), INK.cream, { tone: 0.6 });
    p.paint(ellipse(55, 42, 7.4, 6.8), INK.ginger, { tone: 0.7, detail: stripe }); for (const x of [50.4, 60]) p.paint(ellipse(x, 36.4, 2.1, 2.1), INK.ginger, { tone: 0.4 }).paint(ellipse(x, 36.6, 1, 1), INK.black, { tone: 0 });
    p.paint(ellipse(53, 45, 4.4, 3), INK.cream, { tone: 0.8 }).paint(ellipse(53, 46.6, 2.4, 1.6), INK.rome, { tone: -0.4 }).paint(ellipse(52.6, 43.2, 1.2, 0.8), INK.black, { tone: 0 }); for (const x of [51, 57]) p.paint(ellipse(x, 40.4, 1.1, 0.8), INK.yellow, { tone: 1.2 });
    hero(p, 28, 63, 1.35, { age: 1, look: 0.8, right: [7, -17] }); p.paint(limb(37, 40, 0.7, 47, 33, 0.4), INK.steel, { tone: 1.2 });
    soldier(p, 9, 58, 0.9, G, { look: 0.8 });
    for (let x = 60; x < 96; x += 4) p.paint(limb(x, 64, 0.7, x + 2, 52 + (x % 7), 0.4), INK.bamboo, { tone: 0.4 });
    return p;
  },
  // 황제의 잔치. 낯선 접시를 단검으로 자르는 손님
  ssFeast() {
    const p = trellis({ night: true, felt: B, floor: INK.rome });
    carpet(p, 52, 40, B);
    cushion(p, 24, 54, 9, INK.rome); turban(p, 24, 54, 1.2, B, { cap: B, plume: INK.snow, beard: INK.hair, sit: true, lift: 6.4, look: 0.8 });
    scholar(p, 42, 53, 1, INK.leaf, { sit: true, lift: 6.4, look: -0.8 });
    hero(p, 72, 55, 1.2, { age: 1, sit: true, look: -0.8, left: [-5, -9] });
    tray(p, 54, 63, 15); p.paint(curve([[48, 62], [49, 58], [54, 56.6], [59, 58], [60, 62]]), INK.sand, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -0.6 : 0.2) });
    p.paint(limb(64, 52, 0.8, 57, 58, 0.4), INK.steel, { tone: 1.4 }); goblet(p, 42, 64, 0.8); goblet(p, 66, 64, 0.8);
    lamp(p, 12, 42); lamp(p, 88, 42);
    return p;
  },
  // 강으로 튀어나온 바위 위의 추나르 성
  ssChunar() {
    const p = dusk();
    sun(p, 16, 22, 5); ridge(p, INK.rock, 36, 6, 4, -0.2);
    river(p, 40, 56, 0.1);
    crag(p, [[34, 50], [40, 30], [48, 24], [96, 22], [96, 54], [60, 56]], -0.1);
    mudWall(p, 26, 9, { from: 44, to: 96, towers: [48, 66, 84], ink: INK.sand, tone: 0.1 });
    blueDome(p, 74, 18, 0.45, { ink: INK.cream });
    p.paint(curve([[20, 60], [18, 55], [28, 57], [44, 57], [52, 54], [50, 60], [40, 63], [28, 63]]), INK.leather, { tone: 0.3 }).paint(limb(34, 57, 0.7, 34, 34, 0.7), INK.leather, { tone: 0.6 }).paint(curve([[35, 36], [48, 40], [46, 52], [35, 54]]), INK.cream, { tone: 0.4 });
    hero(p, 27, 60, 0.72, { age: 1, look: 0.8 });
    khatun(p, 80, 62, 1, INK.water, { tall: false, veil: INK.rome, look: -0.8 }); field(p, 64, INK.sand, -0.4);
    return p;
  },
  // 코끼리와 보물 앞에서 등을 돌린 사람들
  ssShares() {
    const p = daylight();
    ridge(p, INK.leaf, 34, 9, 6, 0); sands(p, 42, -0.1);
    elephant(p, 20, 55, 0.86, { cloth: G });
    hero(p, 52, 54, 1.1, { age: 1, look: 0.8, pose: 'open' }); chest(p, 42, 64, 0.8); chest(p, 60, 65, 0.7);
    for (const [x, y, ink, look] of [[74, 58, G, -0.8], [84, 61, INK.leaf, 0.8], [92, 57, INK.rome, 0.8]]) turban(p, x, y, 1.1, ink, { cloth: INK.cream, cap: ink, beard: INK.hair, look, pose: 'fold' });
    return p;
  },
  // 빈손으로 온 사람들이 말과 삽을 받는다.
  ssRecruits() {
    const p = daylight();
    ridge(p, INK.rock, 32, 8, 5, 0.2); mud(p, 40, 0.4);
    tents(p, [[12, 46, 0.8], [30, 44, 0.6]], INK.cream, 0.2);
    p.paint(curve([[52, 52], [60, 45], [76, 43], [96, 45], [96, 54]]), INK.leather, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 6, 3) - 0.5) * 2 });
        hero(p, 42, 60, 1.25, { age: 1, look: 0.8, right: [6, -14] }); spade(p, 52, 56, 1);
    for (const [x, y, ink] of [[62, 62, INK.sand], [72, 64, INK.leaf], [80, 61, INK.leather]]) afghan(p, x, y, 0.94, ink, { cloth: INK.cream, look: -0.8 });
    standing(p, 88, 66, 0.5, INK.horse, { saddle: S });
    scholar(p, 18, 62, 1, INK.night, { look: 0.8, right: [4, -11] }); paper(p, 24, 52, 6, 6);
    return p;
  },
  // 산더미 같은 금을 세다 지친 서기
  ssGold() {
    const p = trellis({ night: true, felt: INK.sand, floor: S });
    carpet(p, 52, 38, S);
    for (const [x, y, s] of [[60, 60, 1.1], [76, 62, 0.9], [68, 53, 0.8]]) chest(p, x, y, s);
    for (let k = 0; k < 26; k += 1) p.paint(ellipse(42 + (k * 11) % 40, 62 + (k * 5) % 5, 1.8, 0.9), INK.yellow, { tone: 0.8 + (k % 3) * 0.3 });
    pagriMan(p, 28, 57, 1.2, INK.snow, INK.snow, { sit: true, lift: 6.4, look: 0.8, right: [5, -9] }); paper(p, 38, 60, 9, 5);
    hero(p, 49, 48, 1, { age: 1, look: -0.6, pose: 'fold' }); lamp(p, 14, 44);
    return p;
  },
  // 산성으로 오르는 가마 줄
  ssRohtasRoad() {
    const p = dusk();
    crag(p, [[0, 62], [8, 40], [18, 22], [26, 17], [74, 15], [82, 24], [96, 34], [96, 64]], -0.1);
    mudWall(p, 18, 7, { from: 24, to: 76, towers: [30, 50, 70], ink: INK.sand, tone: -0.1 });
    for (const [a, b] of [[[96, 60], [52, 52]], [[52, 52], [66, 40]], [[66, 40], [44, 31]], [[44, 31], [50, 24]]]) p.paint(limb(...a, 3, ...b, 2.2), INK.sand, { tone: 0.5 });
    woods(p, [[10, 52, 0.6], [84, 42, 0.44], [26, 42, 0.44]], 0.1);
    palanquin(p, 58, 40, 0.42, INK.leaf); for (const x of [51.6, 64.4]) folk(p, x, 40, 0.4, INK.cream, { look: -0.8 }); palanquin(p, 56, 57, 0.66, INK.rome); for (const x of [46, 66]) folk(p, x, 57, 0.62, INK.cream, { look: -0.8 });
    palanquin(p, 78, 66, 0.9, S); for (const x of [65, 91]) folk(p, x, 66, 0.86, INK.sand, { look: -0.8 });
    hero(p, 28, 65, 1.2, { age: 1, look: 0.8 }); afghan(p, 13, 65, 1.05, S, { look: 0.8 });
    return p;
  },
  // 받아 둔 열쇠와 금. 비어 있는 주인의 자리
  ssKeys() {
    const p = divan({ night: true, tile: R, seat: R });
    carpet(p, 52, 36, R); cushion(p, 48, 48, 12, INK.yellow);
    // 바닥에 놓인 열쇠 꾸러미
    p.paint(ellipse(48, 58, 5.4, 3.4), INK.iron, { tone: 1 }).paint(ellipse(48, 58, 3.8, 2.1), R, { tone: 0.2 });
    for (const x of [44, 48, 52]) { const top = 60 + (x === 48 ? 1 : 0); p.paint(limb(x, top, 0.8, x + (x - 48) * 0.5, top + 9, 0.8), INK.bronze, { tone: 1 }); for (const k of [6, 8.4]) p.paint(limb(x + (x - 48) * 0.4, top + k, 0.7, x + (x - 48) * 0.4 + 3, top + k, 0.7), INK.bronze, { tone: 1 }); }
    hero(p, 22, 62, 1.25, { age: 1, look: 0.8 }); pagriMan(p, 78, 62, 1.15, INK.yellow, INK.cream, { look: -0.8, left: [-4, -11] }); chest(p, 65, 66, 0.6);
    lamp(p, 8, 42); lamp(p, 90, 42);
    return p;
  },
  // 종소리가 멎은 강가의 계단
  ssGhats() {
    const p = gloom();
    for (const [x, h, w] of [[12, 30, 9], [30, 24, 7], [54, 34, 10], [78, 26, 8]]) p.paint(curve([[x - w, 42], [x - w * 0.8, 42 - h * 0.6], [x, 40 - h], [x + w * 0.8, 42 - h * 0.6], [x + w, 42]]), INK.sand, { tone: -0.5, detail: (px, py) => (Math.floor(py) % 4 === 0 || Math.floor(px - x + 60) % 5 === 0 ? -0.8 : 0.2) }).paint(ellipse(x, 39.6 - h, 1.2, 1.8), INK.bronze, { tone: 0.6 });
    for (let k = 0; k < 6; k += 1) p.paint(flat(0, 42 + k * 3, SIZE, 3), INK.stone, { tone: 0.3 - (k % 2) * 0.7 });
    river(p, 59, 40, -0.4);
    for (const [x, y] of [[18, 55], [70, 52]]) p.paint(ellipse(x, y, 3, 3.2), INK.bronze, { tone: 0.5 }).paint(ellipse(x, y - 3, 1.6, 0.8), INK.black, { tone: 0 });
    for (const [x, y] of [[36, 64], [48, 67], [60, 63]]) p.paint(ellipse(x, y, 2.6, 1), INK.ginger, { tone: 0.8 }).paint(ellipse(x, y - 1.4, 0.7, 1.5), INK.dawn, { tone: 2 });
    mourner(p, 86, 58, 0.85, INK.night);
    return p;
  },
  // 뙤약볕에 삽을 든 장군과 땀을 닦는 사신
  ssSpade() {
    const p = daylight();
    sun(p, 80, 14, 6); ridge(p, INK.leaf, 32, 6, 8, 0.3); river(p, 34, 7, 0.4); mud(p, 41, 0.6);
    tents(p, [[72, 34, 0.4], [84, 34, 0.46], [60, 33.6, 0.34]], B, 0.3);
    p.paint(curve([[0, 56], [4, 47], [22, 45], [40, 47], [46, 57]]), INK.leather, { tone: 0.5, detail: (x, y) => (cloud(x, y * 2, 6, 3) - 0.5) * 2 }).paint(curve([[0, 66], [10, 59], [46, 58], [60, 66], [58, 72], [0, 72]]), INK.leather, { tone: -0.9 });
    for (const x of [10, 20]) folk(p, x, 60, 0.95, INK.sand, { look: 0.8 });
    hero(p, 38, 60, 1.3, { age: 1, look: 0.8, right: [7, -13] }); spade(p, 48, 58, 1.1);
    turban(p, 74, 62, 1.2, B, { cap: B, beard: INK.iron, look: -0.8, left: [-4, -21] }); standing(p, 90, 60, 0.6, INK.hide, { saddle: B });
    return p;
  },
  // 한밤의 등잔과 답을 고르는 노인
  ssCounsel() {
    const p = trellis({ night: true, felt: S, floor: INK.leather });
    carpet(p, 52, 32, S);
    hero(p, 32, 57, 1.3, { age: 1, sit: true, look: 0.8 });
    scholar(p, 66, 57, 1.25, INK.leaf, { cloth: INK.leaf, beard: INK.snow, long: 1.5, sit: true, lift: 6.4, look: -0.8 });
    lamp(p, 49, 46); goblet(p, 42, 63); goblet(p, 57, 63);
    return p;
  },
  // 가죽 부대를 안고 강을 건너는 황제. 강가에 남은 천막
  ssWaterSkin() {
    const p = dusk();
    ridge(p, INK.rock, 28, 5, 4, -0.4); field(p, 30, INK.bamboo, -0.5);
    tents(p, [[70, 37, 0.7], [86, 38, 0.8]], INK.rome, 0.2); khatun(p, 78, 41, 0.5, B, { tall: false }); soldier(p, 60, 41, 0.5, S, { spear: true });
    river(p, 41, 60, -0.1);
    turban(p, 52, 72, 1.2, B, { cap: B, plume: INK.snow, beard: INK.hair, look: -0.8, left: [-6, -13] });
    p.paint(curve([[22, 60], [26, 54], [38, 52], [48, 55], [50, 61], [40, 65], [28, 65]]), INK.leather, { tone: 0.8, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 5) - 0.5) }).paint(limb(23, 57, 1.4, 17, 52, 1.8), INK.leather, { tone: 0.5 });
    folk(p, 19, 74, 1.1, INK.cream, { look: 0.8, right: [6, -15] });
    for (const [x, y] of [[76, 73], [88, 75]]) turban(p, x, y, 0.8, INK.sand, { beard: null, look: 0.8 });
    p.paint(flat(0, 65, SIZE, 31), INK.water, { tone: 0.1, detail: (x, y) => (Math.sin(y * 1.7 + x * 0.24) > 0.6 ? 1 : 0) });
        return p;
  },
  // 머리 위에 펴진 왕의 양산
  ssUmbrella() {
    const p = daylight();
    ridge(p, INK.leaf, 32, 8, 4, 0.2); paving(p, 44, INK.sand, 0);
    for (const [x, ink] of [[8, S], [86, S]]) pennant(p, x, 46, 30, ink);
    parasol(p, 54, 56, 0.96); carpet(p, 52, 22, S);
    hero(p, 48, 59, 1.45, { look: 0, pose: 'fold' });
    for (const [x, y, ink] of [[14, 60, INK.leaf], [27, 63, INK.rome], [70, 63, INK.sand], [84, 60, INK.leather]]) afghan(p, x, y, 1.05, ink, { look: x < 48 ? 0.8 : -0.8, cloth: INK.cream });
    kettledrum(p, 90, 66, 0.8);
    return p;
  },
  // 편지를 든 채 멈춘 왕. 아들의 활이 놓여 있다.
  ssKalpi() {
    const p = trellis({ night: true, felt: S, floor: INK.night });
    carpet(p, 53, 32, S);
    hero(p, 46, 56, 1.35, { sit: true, look: 0.8, right: [4, -9] }); paper(p, 53, 57, 7, 6); tears(p, 46, 64.6, 1.35);
    soldier(p, 78, 60, 1.1, S, { look: -0.8, beard: INK.iron });
    p.paint(curve([[14, 50], [18, 54], [16, 59], [18, 64], [14, 69], [16, 64], [14.4, 59], [16, 54]]), INK.leather, { tone: 0.8 }).paint(limb(14, 50, 0.3, 14, 69, 0.3), INK.cream, { tone: 0.8 }); p.paint(limb(22, 66, 0.6, 32, 62, 0.5), INK.sand, { tone: 0.8 });
    lamp(p, 28, 40);
    return p;
  },
  // 멀리 라호르가 보이는 길. 답을 들고 선 사자
  ssLahore() {
    const p = dusk();
    mudWall(p, 34, 11, { from: 40, to: 96, towers: [44, 60, 76, 92], ink: INK.adobe, tone: -0.1 }); portal(p, 68, 35, 0.4, { tone: 0 }); blueDome(p, 84, 26, 0.4, { ink: INK.water });
    river(p, 38, 6, 0.1); sands(p, 44, -0.2); palm(p, 12, 46, 0.7);
    for (const [x, y] of [[78, 50], [88, 52]]) { ox(p, x, y, 0.5); } camel(p, 48, 50, 0.4, { load: B });
    hero(p, 34, 62, 1.3, { look: 0.8 }); turban(p, 60, 64, 1.15, B, { cap: B, beard: INK.hair, look: -0.8, left: [-5, -13] }); paper(p, 51, 51, 7, 6);
    return p;
  },
  // 가로수와 우물과 숙소가 이어진 큰길
  ssRoad() {
    const p = daylight();
    ridge(p, INK.far, 30, 6, 6, 0.4); field(p, 34, INK.grass, 0.4);
    p.paint(shape([[45, 34], [51, 34], [88, 96], [6, 96]], { round: 0 }), INK.sand, { tone: 0.5, detail: (x, y) => (cloud(x * 0.8, y * 1.4, 9, 5) - 0.5) * 1.6 });
    woods(p, [[38, 37, 0.3], [58, 37, 0.3], [30, 43, 0.5], [66, 43, 0.5], [16, 54, 0.8]], 0);
    mudWall(p, 48, 12, { from: 70, to: 96, towers: [73, 93], ink: INK.sand, tone: 0.2 }); portal(p, 83, 49, 0.4, { tone: 0.2 });
    well(p, 74, 62, 0.9); hero(p, 55, 61, 1.15, { look: 0.8 }); scholar(p, 28, 64, 1.1, INK.snow, { look: 0.8, right: [5, -11] }); paper(p, 34, 54, 6, 6);
    camel(p, 44, 45, 0.32, { load: INK.rome });
    return p;
  },
  // 여문 밭을 두른 기병
  ssField() {
    const p = daylight();
    ridge(p, INK.leaf, 30, 7, 9, 0.2); barley(p, 34, 0.6);
    for (const [x, y] of [[12, 40], [36, 38], [62, 38], [86, 40]]) horseman(p, x, y, 0.42, S, { run: false, lance: true });
    mud(p, 56, 0.8);
    hero(p, 36, 64, 1.2, { look: 0.8, right: [6, -12] }); pagriMan(p, 62, 64, 1.1, INK.cream, INK.dawn, { look: -0.8 });
    for (let x = 44; x < 56; x += 2.4) p.paint(limb(x, 57, 0.5, x + 1, 47, 0.4), INK.leaf, { tone: 0.8 }).paint(ellipse(x + 1.2, 46, 0.9, 2.2), INK.yellow, { tone: 0.8 });
    return p;
  },
  // 천막 앞의 맹세. 성에서 나온 식구들
  ssOath() {
    const p = dusk();
    crag(p, [[40, 40], [50, 22], [92, 18], [96, 42]], -0.2); mudWall(p, 21, 7, { from: 52, to: 96, towers: [58, 76, 92], ink: INK.sand, tone: -0.2 });
    sands(p, 40, -0.4); tents(p, [[18, 50, 1.4]], S, 0.2);
    afghan(p, 32, 62, 1.15, S, { look: 0.8, right: [5, -14], beard: null }); p.paint(shape([[37, 45], [44, 44], [44.6, 50], [37.6, 51]], { round: 0.1 }), INK.leaf, { tone: 0.6 });
    pagriMan(p, 56, 62, 1.2, R, INK.yellow, { look: -0.8, left: [-4, -12] });
    khatun(p, 74, 62, 1, INK.rome, { tall: false, veil: INK.yellow, look: -0.8 }); folk(p, 84, 63, 0.66, INK.leaf, { look: -0.8 }); khatun(p, 92, 61, 0.95, INK.leaf, { tall: false, look: -0.8 });
    return p;
  },
  // 모래밭에 떨어진 비단 주머니
  ssLetter() {
    const p = starry();
    ridge(p, INK.rock, 32, 6, 5, -0.9); sands(p, 36, -1);
    tents(p, [[62, 40, 0.5], [74, 41, 0.6], [88, 41, 0.7]], R, -0.2); for (const [x, y] of [[56, 43], [88, 45]]) fire(p, x, y, 0.26);
    p.paint(curve([[34, 64], [33, 56], [38, 52], [50, 51], [57, 55], [57, 64], [46, 67]]), INK.rome, { tone: 0.7, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 6 === 0 ? 1.4 : 0) }).paint(limb(37, 53, 1, 53, 52, 1), INK.bronze, { tone: 1 }); paper(p, 44, 49, 12, 7);
    p.paint(limb(40, 48, 0.3, 48, 47.4, 0.3), INK.black, { tone: 0.4 }).paint(limb(40, 50, 0.3, 47, 49.6, 0.3), INK.black, { tone: 0.4 });
    pagriMan(p, 74, 64, 1.1, R, INK.india, { look: -0.8, left: [-6, -12] }); afghan(p, 10, 58, 0.8, INK.night, { back: true });
    return p;
  },
  // 싸움이 끝난 모래땅과 기장 한 줌
  ssHandMillet() {
    const p = dusk();
    sun(p, 74, 26, 6); ridge(p, INK.rock, 32, 5, 3, -0.4); sands(p, 34, -0.2);
    for (const [x, y] of [[62, 40], [74, 38], [86, 41]]) standing(p, x, y, 0.36, INK.horse, { saddle: R });
    for (const [x, y, t] of [[12, 44, 5], [24, 42, -4], [90, 52, 6]]) p.paint(limb(x, y, 0.5, x + t, y - 9, 0.4), INK.leather, { tone: 0.5 }).paint(ellipse(x + t, y - 10, 0.9, 1.8), INK.steel, { tone: 0.8 });
    for (let x = 6; x < 30; x += 5) p.paint(ellipse(x, 53 - (x % 2), 3.6, 2.2), INK.sand, { tone: 0.6 });
    hero(p, 24, 64, 1.2, { look: 0.8, right: [6, -13] });
    palmUp(p, 66, 56, 0.95, INK.tan, S); millet(p, 67, 59, 1);
    return p;
  },
  // 성벽보다 높아진 흙산
  ssMound() {
    const p = daylight();
    crag(p, [[52, 58], [58, 36], [68, 30], [96, 28], [96, 60]], 0); mudWall(p, 32, 9, { from: 62, to: 96, towers: [66, 80, 94], ink: INK.stone, tone: 0.1 });
    mud(p, 54, 0.2);
    p.paint(curve([[0, 62], [4, 36], [16, 21], [34, 19], [44, 30], [56, 62]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.abs(((y + x * 0.4 + 90) % 8) - 4) < 0.7 ? -1.2 : (cloud(x, y * 2, 6, 3) - 0.5) * 1.8) });
    hero(p, 28, 27, 0.7, { look: 0.8, right: [5, -15] }); pennant(p, 38, 26, 15, S);
    for (const [x, y] of [[10, 44], [24, 50], [40, 46], [34, 60]]) { folk(p, x, y, 0.55, INK.sand, { look: 0.6 }); p.paint(ellipse(x + 0.6, y - 14.6, 3, 1.5), INK.leather, { tone: 0.8 }); }
    folk(p, 66, 65, 1.05, INK.leather, { look: -0.8 }); spade(p, 60, 62, 0.9); ox(p, 84, 64, 0.8);
    return p;
  },
  // 오후의 천막. 누운 왕과 멀리 오르는 연기
  ssTentNoon() {
    const p = trellis({ felt: S, floor: INK.sand });
    p.paint(flat(68, 18, 22, 30), INK.far, { tone: 1.2 }); crag(p, [[68, 48], [70, 36], [80, 31], [90, 32], [90, 48]], 0.2); smoke(p, 82, 34, 0.5);
    carpet(p, 52, 38, S);
    p.paint(curve([[16, 63], [16, 56], [24, 53], [62, 54], [66, 60], [64, 65], [20, 66]]), INK.cream, { tone: 0.5 }); sleeper(p, 25, 53, 5.6, { skin: INK.tan, hat: INK.snow, beard: INK.hair });
    p.paint(curve([[30, 60], [34, 54], [62, 54], [66, 62], [48, 64]]), S, { tone: 0.6, detail: (x, y) => ((Math.floor(x) + Math.floor(y) * 2) % 8 === 0 ? 1 : 0) });
    sat(p, 50, 50, 0.95, INK.rome, { look: -0.8, beard: INK.iron }); soldier(p, 80, 62, 1.1, S, { look: -0.8 });
    p.paint(ellipse(12, 65, 4, 1.8), INK.bronze, { tone: 0.8 }).paint(ellipse(12, 64.6, 2.8, 1), INK.water, { tone: 0.6 });
    return p;
  },
  // 호수 한가운데 선 무덤
  ssLakeTomb() {
    const p = dusk();
    sun(p, 18, 24, 5); woods(p, [[6, 42, 0.5], [90, 42, 0.5], [80, 41, 0.4]], 0.1);
    river(p, 41, 55, 0.1);
    p.paint(flat(24, 43, 50, 8), INK.stone, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.7 : 0.2) });
    p.paint(shape([[31, 43], [33, 31], [65, 31], [67, 43]], { round: 0.05 }), INK.sand, { tone: 0.2 }); for (const x of [38, 44, 50, 56, 62]) p.paint(curve([[x - 2, 43], [x - 2, 37], [x, 34.6], [x + 2, 37], [x + 2, 43]]), INK.leather, { tone: -0.7 });
    p.paint(shape([[37, 31], [39, 25], [59, 25], [61, 31]], { round: 0.05 }), INK.sand, { tone: 0.4 }).paint(curve([[39, 25], [40, 17], [49, 10], [58, 17], [59, 25]]), INK.stone, { tone: 0.6 }).paint(limb(49, 11, 0.8, 49, 6, 0.4), INK.bronze, { tone: 1 });
    for (const [x, y, s] of [[34, 31, 0.8], [64, 31, 0.8], [27, 43, 1], [71, 43, 1], [41, 25, 0.6], [57, 25, 0.6]]) p.paint(flat(x - 2 * s, y - 4 * s, 4 * s, 4 * s), INK.sand, { tone: -0.3 }).paint(ellipse(x, y - 4 * s, 3 * s, 2.6 * s), INK.stone, { tone: 0.6 });
    for (let k = 0; k < 8; k += 1) p.paint(flat(38 + (k % 3), 54 + k * 3, 22 - (k % 3) * 2, 1), INK.sand, { tone: 0.4 });
    mud(p, 65, 0.2); mourner(p, 20, 66, 0.9, S);
    return p;
  },
  // 우물가에 앉아 빵을 나누는 나그네
  ssBread() {
    const p = daylight();
    field(p, 36, INK.grass, 0.4); mudWall(p, 32, 12, { from: 0, to: 40, towers: [4, 36], ink: INK.sand, tone: 0.3 }); portal(p, 20, 33, 0.4, { tone: 0.2 });
    p.paint(shape([[60, 36], [68, 36], [96, 66], [96, 96], [10, 96], [30, 62]], { round: 0 }), INK.sand, { tone: 0.5, detail: (x, y) => (cloud(x * 0.8, y * 1.4, 9, 5) - 0.5) * 1.6 });
    woods(p, [[84, 48, 0.9], [54, 38, 0.34], [74, 38, 0.36]], 0);
    well(p, 48, 60, 1.1);
    turban(p, 26, 57, 1.2, INK.leaf, { cloth: INK.sand, cap: INK.leaf, beard: INK.hair, sit: true, lift: 6.4, look: 0.8, right: [6, -10] });
    folk(p, 71, 57, 1.15, INK.leather, { sit: true, look: -0.8, left: [-5, -10] }); spade(p, 84, 60, 1);
    for (const x of [35, 63]) p.paint(ellipse(x, 53, 3.6, 2.1), INK.sand, { tone: 0.8, detail: (a, b) => (Math.floor(a + b) % 4 === 0 ? -1 : 0.2) });
    cart(p, 60, 45, 0.3);
    return p;
  },
};
