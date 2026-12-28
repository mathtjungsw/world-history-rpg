import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, ridge, starry } from './scene-parts.js';
import { field, woods } from './scenes-hellas.js';
import { winter } from './scenes-napoleon.js';
import { ger } from './scenes-steppe.js';
import { cushion, daylight, divan, dusk, gloom, turban } from './scenes-suleiman.js';
import { lamp } from './scenes-tang.js';
import { adobe, blueDome, carpet, goblet, horseman, khatun, minaret, mudWall, nomad, paper, poplar, portal, samarkand, scholar, snowPeaks, soldier, steppe, tray, trellis, troop } from './scenes-timur.js';

// 이스마일 1세 편의 배경. 붉은 막대에 흰 천을 감은 두건과 광장의 황금 사과는 그때의 글과 그림을 따랐고 나머지는 게임용 각색이다.
// 사람이 많이 죽은 곳은 빈 자리만 그린다.

const S = INK.safavid;

// ---- 사람

// 두건 가운데로 솟은 붉은 막대
const rod = (p, x, y, s, lift = 0, tall = 1) => p.paint(shape([[x - 1.5 * s, y + (lift - 25) * s], [x - 1.1 * s, y + (lift - 28 - 7 * tall) * s], [x + 1.1 * s, y + (lift - 28 - 7 * tall) * s], [x + 1.5 * s, y + (lift - 25) * s]], { round: 0.4 }), INK.rome, { tone: 0.9 });
const red = (p, x, y, size, ink = S, { lift = 0, beard = INK.hair, ...more } = {}) => { rod(p, x, y, size, lift); turban(p, x, y, size, ink, { cap: INK.rome, beard, lift, ...more }); };
// 붉은 모자의 창병. 나란히 세울 때 쓴다.
const reds = (p, xs, y, size, more) => xs.forEach((x, i) => red(p, x, y + (i % 2) * size * 1.6, size, [S, INK.rome, INK.leaf, INK.sand][i % 4], more));
// 이스마일. age 0 숨어 지내던 아이, 1 열세 살, 2 왕
function hero(p, x, y, size, { age = 2, sit = false, ...more } = {}) {
  const lift = sit ? 6.4 : 0;
  if (age === 0) {
    nomad(p, x, y, size, S, { felt: INK.rome, fur: INK.rome, beard: null, sit, skin: INK.pale, ...more });
    return;
  }
  rod(p, x, y, size, lift, age > 1 ? 1.3 : 1);
  turban(p, x, y, size, S, { cap: INK.rome, skin: INK.pale, plume: age > 1 ? INK.snow : null, beard: null, lift, sit, ...more });
  if (age > 1 && !more.back) p.paint(limb(x - 1.9 * size, y + (lift - 18.6) * size, 0.42 * size, x + 1.9 * size, y + (lift - 18.6) * size, 0.42 * size), INK.ginger, { tone: 0.4 });
}
const white = (p, x, y, size, more = {}) => scholar(p, x, y, size, INK.night, more);

// ---- 물건

const hat = (p, x, y, s) => p.paint(shape([[x - 1.1 * s, y - 5 * s], [x - 0.8 * s, y - 13 * s], [x + 0.8 * s, y - 13 * s], [x + 1.1 * s, y - 5 * s]], { round: 0.4 }), INK.rome, { tone: 0.9 }).paint(curve([[x - 5 * s, y], [x - 4.6 * s, y - 4 * s], [x, y - 7 * s], [x + 4.6 * s, y - 4 * s], [x + 5 * s, y]]), INK.rome, { tone: 0.6, detail: (px) => (Math.floor(Math.abs(px - x) / s) % 2 ? -0.8 : 0.3) });
const bread = (p, x, y, s) => p.paint(ellipse(x, y, 5 * s, 2.3 * s), INK.sand, { tone: 0.3, detail: (px) => (Math.floor((px - x) / s + 20) % 3 === 0 ? -1.1 : 0.3) }).paint(ellipse(x, y - 0.6 * s, 3.4 * s, 1.1 * s), INK.cream, { tone: 0.3 });
const bowAt = (p, x, y, s, side = 1) => p.paint(curve([[x, y - 9 * s], [x + side * 3.4 * s, y - 5 * s], [x + side * 2 * s, y], [x + side * 3.4 * s, y + 5 * s], [x, y + 9 * s], [x + side * 2 * s, y + 5 * s], [x + side * 0.9 * s, y], [x + side * 2 * s, y - 5 * s]]), INK.leather, { tone: 0.8 });
const arrowAt = (p, x1, y1, x2, y2) => p.paint(limb(x1, y1, 0.4, x2, y2, 0.4), INK.sand, { tone: 1 }).paint(ellipse(x2, y2, 0.9, 0.9), INK.steel, { tone: 1.4 });
const snowGround = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), INK.snow, { tone: 0, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 });
const sands = (p, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), INK.sand, { tone, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 11, 6) - 0.5) * 1.8 });

export const ISMAIL = {
  // 큰 모자를 씌워 주는 형. 문밖에 말이 서 있다.
  isHat() {
    const p = dusk();
    ridge(p, INK.rock, 34, 14, 6, -0.4);
    blueDome(p, 22, 44, 0.8, { tone: -0.2, ink: INK.water }); adobe(p, 74, 45, 1.1, -0.2); adobe(p, 90, 46, 0.9, -0.3);
    sands(p, 44, -0.6);
    standing(p, 82, 60, 0.95, INK.horse, { saddle: INK.rome });
    soldier(p, 40, 61, 1.4, S, { plume: INK.rome, look: 0.8, right: [6, -13], left: [-3, -10] });
    hero(p, 56, 62, 0.92, { age: 0, look: -0.8, left: [-3, -19], right: [3, -19] });
    troop(p, [8, 17], 57, 0.8, S, { spear: true });
    return p;
  },
  // 금세공인의 가게. 숨은 아이와 소포로 온 빵
  isLahijan() {
    const p = divan({ night: true, tile: INK.leaf, seat: INK.leaf });
    for (const [x, y] of [[16, 26], [22, 30], [80, 26], [74, 30]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1.4 }).paint(ellipse(x, y, 1.4, 1.4), INK.leather, { tone: -0.6 });
    carpet(p, 52, 34, INK.water);
    scholar(p, 24, 56, 1.15, INK.water, { sit: true, lift: 6.4, beard: INK.iron, look: 0.8, right: [5, -9] });
    hero(p, 49, 57, 1, { age: 0, sit: true, look: -0.8, right: [3, -11] });
    white(p, 74, 56, 1.12, { sit: true, lift: 6.4, look: -0.8, left: [-3, -10] });
    paper(p, 70, 57, 9, 5);
    tray(p, 49, 63, 10); bread(p, 46, 61.6, 0.8); bread(p, 52, 62.4, 0.8);
    lamp(p, 36, 46);
    return p;
  },
  // 문이 셋인 눈 성. 눈 뭉치가 날아간다.
  isSnow() {
    const p = winter(40);
    woods(p, [[8, 42, 0.7], [90, 42, 0.7], [80, 40, 0.5]], 0);
    for (const [x, w, h] of [[48, 30, 13]]) p.paint(flat(x - w, 50 - h, w * 2, h), INK.snow, { tone: 0.2, detail: (px, py) => (Math.floor(py) % 4 === 0 || (Math.floor(px) + Math.floor(py / 4) * 3) % 8 === 0 ? -0.9 : 0.4) });
    for (let i = 0; i < 9; i += 1) p.paint(flat(19 + i * 6.7, 33.4, 4, 4), INK.snow, { tone: 0.7 });
    for (const x of [28, 48, 68]) p.paint(curve([[x - 4.4, 50], [x - 4.2, 43], [x, 40], [x + 4.2, 43], [x + 4.4, 50]]), INK.roof, { tone: -0.4 });
    for (const [x, ink] of [[36, INK.rome], [58, S]]) red(p, x, 38, 0.5, ink, { look: 0 });
    hero(p, 40, 62, 1.2, { age: 1, look: 0.8, right: [7, -18] });
    red(p, 72, 62, 1.15, INK.leaf, { look: -0.8, left: [-6, -17], beard: INK.iron });
    for (const [x, y, r] of [[54, 40, 1.8], [61, 43, 1.6], [50, 61, 2.2], [54, 62, 2]]) p.paint(ellipse(x, y, r, r), INK.snow, { tone: 1.2 });
    red(p, 14, 61, 0.95, INK.sand, { look: 0.8, right: [5, -16] });
    flakes(p, 22, 6);
    return p;
  },
  // 빈 진영에 남은 불빛. 말들이 어둠 속으로 떠난다.
  isCampfire() {
    const p = starry();
    ridge(p, INK.rock, 34, 14, 8, -0.8);
    p.paint(flat(0, 36, SIZE, 6), INK.water, { tone: -1.2, detail: (x, y) => (Math.sin(y * 1.8 + x * 0.3) > 0.7 ? 1 : 0) });
    field(p, 42, INK.grass, -1.6);
    for (const [x, y, s] of [[18, 48, 0.5], [34, 45, 0.36], [8, 58, 0.62]]) fire(p, x, y, s);
    for (const [x, y, s] of [[26, 54, 0.62], [44, 50, 0.5]]) { fire(p, x, y, s); p.paint(limb(x - 6 * s, y, 0.5, x, y - 16 * s, 0.5), INK.leather, { tone: 0.6 }).paint(limb(x + 6 * s, y, 0.5, x, y - 16 * s, 0.5), INK.leather, { tone: 0.4 }).paint(ellipse(x, y - 8 * s, 4 * s, 3 * s), INK.iron, { tone: -0.2 }); }
    for (const [x, y, s] of [[90, 47, 0.42], [80, 50, 0.52]]) horseman(p, x, y, s, S, { run: false });
    hero(p, 58, 63, 1.15, { age: 1, look: -0.8 });
    red(p, 74, 63, 1.2, INK.leaf, { beard: INK.silver, look: -0.8, left: [-6, -15] });
    return p;
  },
  // 동굴에서 나온 곰과 왼손의 활
  isBear() {
    const p = daylight();
    snowPeaks(p, 26, 6);
    steppe(p, 40, 0.1);
    p.paint(curve([[54, 52], [54, 30], [66, 16], [84, 14], [100, 22], [100, 52]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.4, y, 8, 4) - 0.5) * 2 });
    p.paint(curve([[68, 51], [68, 38], [77, 31], [87, 37], [88, 51]]), INK.black, { tone: -0.6 });
    // 곰
    p.paint(curve([[60, 60], [59, 48], [64, 42], [74, 41], [82, 45], [83, 60], [78, 60], [77, 54], [68, 54], [67, 60]]), INK.leather, { tone: -0.2, detail: (x, y) => (noise(Math.floor(x * 1.6), Math.floor(y * 1.6), 4) - 0.5) * 1.8 }).paint(ellipse(60, 43, 5.6, 5), INK.leather, { tone: 0.1 }).paint(ellipse(56, 45, 2.8, 2.2), INK.hide, { tone: 0.2 }).paint(ellipse(54.4, 44.4, 0.9, 0.8), INK.black, { tone: 0 });
    for (const x of [57.6, 63]) p.paint(ellipse(x, 38.4, 1.6, 1.6), INK.leather, { tone: -0.2 }); p.paint(ellipse(58.6, 42, 0.7, 0.7), INK.black, { tone: 0 });
    hero(p, 26, 62, 1.3, { age: 1, look: 0.8, right: [6, -16], left: [2, -16] });
    bowAt(p, 35, 41, 0.9); arrowAt(p, 30, 41, 47, 42);
    red(p, 9, 60, 1, INK.leaf, { look: 0.8 });
    return p;
  },
  // 새벽 천막. 꿈 이야기를 듣는 다섯 장수
  isDream() {
    const p = trellis({ night: true, felt: S, floor: INK.leaf });
    carpet(p, 54, 38, INK.rome);
    hero(p, 48, 52, 1.2, { sit: true, look: 0, pose: 'open' });
    [[16, S], [30, INK.leaf], [66, INK.sand], [80, INK.water]].forEach(([x, ink], i) => red(p, x, 60 + (i % 3 ? 2 : 0), 1.05, ink, { sit: true, lift: 6.4, look: x < 48 ? 0.8 : -0.8, beard: i === 0 ? INK.silver : INK.hair }));
    lamp(p, 38, 42); lamp(p, 58, 42);
    return p;
  },
  // 푸른 문 앞에 선 어린 왕. 사람들의 얼굴이 어둡다.
  isCrown() {
    const p = daylight();
    samarkand(p, 40, { tone: 0.1, blue: 2, walls: false });
    portal(p, 48, 48, 0.86, { tone: 0.1 });
    sands(p, 47, 0);
    carpet(p, 50, 14, INK.rome);
    hero(p, 48, 58, 1.35, { look: 0 });
    reds(p, [26, 34, 62, 70], 56, 0.85, { spear: true });
    white(p, 14, 62, 1.1, { look: 0.8, left: [3, -11], right: [4, -11] }); p.paint(shape([[15, 48], [22, 47], [22.6, 53], [15.4, 54]], { round: 0.1 }), INK.leaf, { tone: 0.4 });
    khatun(p, 82, 62, 1, INK.leather, { tall: false, veil: INK.sand, look: -0.8 }); nomad(p, 92, 61, 1, INK.sand, { look: -0.8 });
    return p;
  },
  // 날씨 이야기만 하는 술탄과 답을 기다리는 사절
  isEnvoy() {
    const p = divan({ tile: INK.steppe, seat: INK.steppe });
    carpet(p, 52, 36, INK.steppe);
    scholar(p, 70, 52, 1.25, INK.steppe, { sit: true, lift: 6.4, look: -0.8, cloth: INK.cream, beard: INK.hair, plume: INK.snow });
    red(p, 34, 62, 1.25, S, { look: 0.8, skin: INK.umber, beard: INK.iron, pose: 'open' });
    tray(p, 58, 62, 9); for (const x of [54, 58, 62]) p.paint(ellipse(x, 60.4, 2.2, 1.9), INK.jin, { tone: 0.8 });
    troop(p, [84, 92], 60, 0.95, INK.steppe, { spear: true }); goblet(p, 50, 63, 1);
    return p;
  },
  // 사람 없이 돌아온 말과 안장의 자루
  isEmptySaddle() {
    const p = gloom();
    ridge(p, INK.rock, 36, 20, 5, -0.2);
    steppe(p, 40, -0.8);
    ger(p, 14, 46, 0.7, S, -0.3); ger(p, 86, 45, 0.6, S, -0.4);
    standing(p, 54, 61, 1.35, INK.horse, { saddle: S });
    p.paint(curve([[52, 38], [59, 38], [61, 47], [56, 50], [51, 47]]), INK.sand, { tone: 0.2 }).paint(limb(53, 39, 0.6, 58.6, 39, 0.6), INK.leather, { tone: 0.2 });
    hero(p, 30, 62, 1.25, { look: 0.8, right: [6, -13] });
    red(p, 82, 62, 1.15, INK.rome, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 다른 데로 돌린 강. 바닥이 드러난 물길과 조용한 성
  isRiverTurned() {
    const p = dusk();
    ridge(p, INK.rock, 36, 24, 3, -0.4);
    mudWall(p, 38, 12, { tone: -0.3, from: 50, to: 96, towers: [56, 74, 92] });
    sands(p, 38, -0.7);
    p.paint(curve([[58, 40], [66, 40], [58, 50], [40, 58], [30, 72], [8, 72], [22, 56], [46, 48]]), INK.leather, { tone: -0.4, detail: (x, y) => ((Math.floor(x + y * 0.4) % 7 === 0 || Math.floor(y * 1.2 - x * 0.2) % 6 === 0) ? -1.3 : 0.2) });
    p.paint(ellipse(33, 60, 5, 1.6), INK.water, { tone: 0 });
    red(p, 62, 62, 1.25, INK.leaf, { beard: INK.silver, look: -0.8, pose: 'down' });
    p.paint(limb(70, 62, 0.8, 74, 38, 0.8), INK.leather, { tone: 0.4 }).paint(shape([[71, 38], [77, 38], [76, 32], [73, 32]], { round: 0.3 }), INK.iron, { tone: 0.4 });
    hero(p, 82, 62, 1.15, { look: -0.8 });
    return p;
  },
  // 문이 모두 열린 거리
  isDesertStreet() {
    const p = sands0();
    for (const [x, y, s] of [[12, 48, 1.5], [84, 48, 1.5], [32, 42, 0.95], [66, 42, 0.95], [48, 38, 0.6]]) { adobe(p, x, y, s, 0, s < 1.2); p.paint(flat(x + 1.6 * s, y - 5.4 * s, 1.4 * s, 5.4 * s, 0.4), INK.leather, { tone: 0.5 }); }
    p.paint(limb(70, 56, 0.8, 78, 60, 0.8), INK.leather, { tone: 0.2 }).paint(ellipse(24, 61, 4, 2.4), INK.adobe, { tone: 0.2 }).paint(ellipse(25.6, 60.4, 1.6, 1), INK.black, { tone: -0.4 });
    hero(p, 48, 62, 1.15, { look: 0.8, pose: 'down' });
    scholar(p, 70, 63, 1.05, INK.cream, { beard: INK.silver, look: -0.8, pose: 'fold' });
    return p;
  },
  // 카이세리의 시장. 저울과 짚단
  isMarket() {
    const p = daylight();
    snowPeaks(p, 24, 9);
    for (const [x, y, s] of [[14, 42, 1.1], [82, 42, 1.1]]) adobe(p, x, y, s, 0.1);
    minaret(p, 60, 42, 24, 1.8); blueDome(p, 46, 43, 0.62, { ink: INK.stone });
    sands(p, 42, 0.1);
    for (const x of [58, 90]) p.paint(limb(x, 58, 0.8, x, 32, 0.8), INK.leather, { tone: 0.4 });
    p.paint(shape([[54, 34], [59, 27], [89, 27], [94, 34]], { round: 0.1 }), INK.rome, { tone: 0.5, detail: (x) => (Math.floor(x / 4) % 2 ? 1.4 : -0.2) });
    turban(p, 72, 59, 1.12, INK.water, { cloth: INK.sand, beard: INK.iron, look: -0.8, left: [-6, -15] });
    p.paint(flat(56, 52, 36, 3), INK.leather, { tone: 0.5 }).paint(flat(56, 55, 36, 8), INK.leather, { tone: -0.2 });
    for (const [x, ink] of [[62, INK.jin], [69, INK.leaf], [78, INK.rome], [86, INK.sand]]) for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2]]) p.paint(ellipse(x + dx, 51 + dy, 2, 1.8), ink, { tone: 0.8 });
    hero(p, 32, 62, 1.25, { look: 0.8, right: [7, -13] }); p.paint(ellipse(42, 45.6, 1.3, 1.3), INK.bronze, { tone: 1.6 });
    p.paint(curve([[8, 63], [6, 54], [14, 50], [21, 55], [20, 63]]), INK.yellow, { tone: 0.2, detail: (x, y) => (Math.floor(x * 1.4 + y * 0.6) % 3 === 0 ? -1.1 : 0.4) });
    reds(p, [44, 51], 48, 0.6, { spear: true });
    return p;
  },
  // 장대 끝의 황금 사과를 달리며 쏘는 왕
  isApple() {
    const p = daylight();
    samarkand(p, 38, { tone: 0.1, blue: 2 });
    sands(p, 42, 0.2);
    for (let x = 3, i = 0; x < 96; x += 6.4, i += 1) red(p, x, 45 + (i % 2), 0.42, [S, INK.leaf, INK.sand, INK.water][i % 4], { look: 0 });
    p.paint(limb(70, 62, 1.1, 70, 14, 0.9), INK.leather, { tone: 0.5 }).paint(ellipse(70, 11, 3.6, 3.4), INK.bronze, { tone: 1.6 }).paint(limb(70, 8, 0.5, 71.4, 5.6, 0.5), INK.leaf, { tone: 0.8 });
    horseman(p, 32, 62, 1.1, S, { metal: INK.rome, plume: INK.snow, beard: null, skin: INK.pale, plain: S });
    bowAt(p, 45, 34, 0.8); arrowAt(p, 50, 28, 63, 15);
    red(p, 88, 63, 1.05, INK.leaf, { look: -0.8, beard: INK.iron, left: [-5, -17] });
    return p;
  },
  // 갈대숲의 사자와 혼자 들어간 왕
  isLion() {
    const p = dusk();
    p.paint(flat(0, 32, SIZE, 10), INK.water, { tone: 0.2, detail: (x, y) => (Math.sin(y * 1.7 + x * 0.3) > 0.7 ? 1.2 : 0) });
    field(p, 41, INK.bamboo, -0.5);
    for (let i = 0; i < 46; i += 1) { const x = i * 2.2; const h = 16 + noise(i, 3, 5) * 14; if (x > 34 && x < 56) continue; p.paint(limb(x, 52, 0.6, x + 2, 52 - h, 0.4), INK.bamboo, { tone: noise(i, 1, 2) * 1.4 - 0.6 }).paint(ellipse(x + 2, 51 - h, 0.9, 2.4), INK.leather, { tone: 0.5 }); }
    // 사자
    p.paint(curve([[64, 61], [63, 50], [70, 47], [84, 47], [89, 52], [89, 61], [85.6, 61], [84.6, 55], [71, 55], [68, 61]]), INK.sand, { tone: 0, detail: (x, y) => (cloud(x * 2, y * 2, 4, 3) - 0.5) }).paint(limb(88, 50, 0.8, 95, 45, 0.7), INK.sand, { tone: 0 }).paint(ellipse(95, 44, 1.6, 1.6), INK.leather, { tone: 0 });
    p.paint(ellipse(63, 47, 8, 8.4), INK.ginger, { tone: -0.2, detail: (x, y) => (Math.floor(Math.atan2(y - 47, x - 63) * 6) % 2 ? -0.8 : 0.4) }).paint(ellipse(61.4, 47.6, 4.6, 4.8), INK.sand, { tone: 0.6 }).paint(ellipse(58.4, 49, 1.8, 1.4), INK.cream, { tone: 0.4 }).paint(ellipse(57.4, 48, 0.8, 0.6), INK.black, { tone: 0 }).paint(ellipse(60.4, 46, 0.6, 0.6), INK.black, { tone: 0 });
    hero(p, 27, 63, 1.3, { look: 0.8, right: [6, -16], left: [2, -16] });
    bowAt(p, 36, 42, 0.9); arrowAt(p, 31, 42, 50, 45);
    return p;
  },
  // 산에서 내려오는 아버지의 가마
  isBier() {
    const p = winter(42);
    woods(p, [[12, 44, 0.9], [88, 44, 0.9]], 0);
    p.paint(limb(74, 60, 3.6, 72, 14, 2.6), INK.leather, { tone: 0.1, detail: (x, y) => (Math.floor(y + x * 0.5) % 5 === 0 ? -0.8 : 0.2) }).paint(limb(73, 22, 1.4, 88, 8, 0.8), INK.leather, { tone: 0.2 }).paint(limb(72, 18, 1.4, 58, 6, 0.8), INK.leather, { tone: 0 });
    p.paint(limb(70.6, 30, 0.6, 75.4, 28.6, 0.6), INK.cream, { tone: 1.2 });
    for (const x of [10, 44]) red(p, x, 56, 0.9, INK.night, { look: 0.8 });
    p.paint(limb(6, 47, 0.8, 50, 47, 0.8), INK.leather, { tone: 0.6 }).paint(curve([[14, 47], [15, 41], [27, 38.6], [39, 41], [40, 47]]), INK.leaf, { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? 1.3 : 0) });
    hat(p, 27, 40.6, 0.6);
    hero(p, 60, 62, 1.25, { look: 0.8, right: [6, -20] });
    red(p, 88, 62, 1.15, INK.leaf, { beard: INK.silver, look: -0.8 });
    flakes(p, 24, 7);
    return p;
  },
  // 왕 앞에 놓인 지팡이와 구걸 그릇, 답례로 보낼 물레
  isSpindle() {
    const p = divan({ tile: S, seat: INK.rome });
    carpet(p, 52, 38, S);
    hero(p, 30, 53, 1.25, { sit: true, look: 0.8, pose: 'open' });
    scholar(p, 80, 62, 1.15, INK.rome, { look: -0.8, plume: INK.snow });
    p.paint(limb(44, 63, 0.8, 60, 56, 0.8), INK.leather, { tone: 0.5 }).paint(curve([[43, 57], [44, 61], [48, 62], [52, 61], [53, 57], [48, 58.6]]), INK.leather, { tone: 0.8 });
    // 물레
    p.paint(ellipse(64, 51, 8, 8), INK.leather, { tone: 0.6, detail: (x, y) => { const d = Math.hypot(x - 64, y - 51); return d < 6.4 && d > 1.6 && Math.floor(Math.atan2(y - 51, x - 64) * 2.6 + 9) % 2 ? -1.7 : 0.4; } });
    p.paint(limb(64, 51, 0.8, 58, 62, 0.9), INK.leather, { tone: 0.3 }).paint(limb(64, 51, 0.8, 70, 62, 0.9), INK.leather, { tone: 0.3 }).paint(ellipse(54, 51, 1.6, 3), INK.cream, { tone: 0.9 }).paint(limb(54, 51, 0.3, 58, 46, 0.3), INK.cream, { tone: 1.2 });
    red(p, 8, 61, 1, INK.leaf, { look: 0.8 });
    return p;
  },
  // 서쪽으로 난 길, 말에 오르기 전의 한자다
  isLetter() {
    const p = winter(40);
    mudWall(p, 42, 10, { tone: 0, from: 0, to: 44, towers: [6, 24, 40] });
    camel(p, 84, 55, 0.9, { load: S });
    khatun(p, 62, 62, 1.25, INK.water, { tall: false, veil: INK.snow, look: -0.8 });
    hero(p, 34, 62, 1.3, { look: 0.8, pose: 'open' });
    reds(p, [10, 18], 58, 0.9, { spear: true });
    return p;
  },
  // 졌다는 말을 못 하고 서 있는 장수
  isMessenger() {
    const p = divan({ night: true, tile: S, seat: S });
    carpet(p, 52, 36, INK.night);
    hero(p, 68, 53, 1.2, { sit: true, look: -0.8, pose: 'fold' });
    red(p, 32, 63, 1.5, INK.leather, { look: 0.8, pose: 'down', beard: INK.black });
    p.paint(limb(20, 62, 0.8, 14, 40, 0.8), INK.leather, { tone: 0.4 }).paint(curve([[14, 40], [24, 42], [21, 46], [25, 50], [16, 49]]), S, { tone: 0 });
    lamp(p, 52, 44); cushion(p, 84, 62, 8, INK.rome);
    return p;
  },
  // 요람과 전쟁을 알리는 편지. 창밖 언덕에 불빛이 늘어섰다.
  isCradle() {
    const p = trellis({ night: true, felt: INK.rome, floor: S });
    p.paint(curve([[36, 46], [36, 30], [48, 22], [60, 30], [60, 46]]), INK.night, { tone: -0.2 });
    p.paint(curve([[36, 46], [36, 40], [44, 36], [54, 38], [60, 35], [60, 46]]), INK.rock, { tone: -1 });
    for (let i = 0; i < 16; i += 1) p.paint(ellipse(37.4 + noise(i, 1, 8) * 21, 40 + noise(i, 2, 8) * 5, 0.6, 0.6), INK.dawn, { tone: 2.4, edge: false });
    carpet(p, 53, 38, S);
    p.paint(curve([[40, 54], [42, 60], [48, 62], [55, 60], [57, 54]]), INK.leather, { tone: 0.6 }).paint(ellipse(48.4, 54, 7.6, 2.6), INK.snow, { tone: 0.6 }).paint(ellipse(44, 52.6, 2.2, 2), INK.pale, { tone: 0.5 }).paint(limb(40, 61, 0.7, 57, 61, 0.7), INK.leather, { tone: 0.3 });
    hero(p, 26, 62, 1.2, { look: 0.8, right: [5, -11] });
    soldier(p, 74, 62, 1.15, INK.rome, { look: -0.8, plume: INK.snow, left: [-5, -17] });
    red(p, 89, 62, 1.05, INK.leaf, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 아무도 앉지 않은 방석 셋
  isEmptySeats() {
    const p = divan({ night: true, tile: INK.night, seat: INK.night });
    carpet(p, 52, 40, INK.night);
    hero(p, 76, 53, 1.2, { sit: true, look: -0.8, pose: 'fold', plume: null }); p.paint(limb(70, 48, 0.8, 80, 43, 0.8), INK.snow, { tone: 0.8 });
    for (const [x, ink] of [[14, INK.leaf], [32, INK.rome], [50, INK.sand]]) { cushion(p, x, 60, 7.4, ink); hat(p, x, 56, 0.56); }
    p.paint(shape([[13, 62], [17, 62], [16.4, 65], [13.6, 65]], { round: 0.2 }), INK.cream, { tone: 0.9 });
    red(p, 91, 63, 1.02, S, { look: -0.8 });
    lamp(p, 40, 44);
    return p;
  },
  // 시를 읽는 아버지와 번진 먹에 다리를 그리는 아들
  isPoem() {
    const p = daylight();
    snowPeaks(p, 25, 4);
    field(p, 36, INK.grass, 0.1);
    for (const x of [6, 90, 82]) poplar(p, x, 42, 22, 0.1);
    p.paint(flat(0, 42, SIZE, 4), INK.water, { tone: 0.6, detail: (x, y) => (Math.sin(y * 1.6 + x) > 0.6 ? 1 : 0) });
    carpet(p, 50, 32, INK.rome);
    hero(p, 36, 55, 1.25, { sit: true, look: 0.8, right: [3, -9] });
    hero(p, 59, 57, 0.92, { age: 0, sit: true, look: -0.8, left: [-4, -8] });
    paper(p, 48, 57, 14, 7); p.paint(ellipse(50, 57, 1.8, 1.2), INK.black, { tone: 0 });
    white(p, 80, 61, 1.05, { look: -0.8, pose: 'fold', beard: INK.silver });
    return p;
  },
  // 물에 적신 빵과 머리맡의 낡은 모자
  isBreadAgain() {
    const p = divan({ night: true, tile: INK.leaf, seat: S });
    carpet(p, 52, 38, S);
    p.paint(curve([[14, 60], [16, 52], [30, 49], [56, 50], [62, 60]]), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 7 === 0 ? 0.9 : 0) }); cushion(p, 20, 55, 9, INK.cream);
    sleeper(p, 21, 47, 4.4, { skin: INK.pale, hat: INK.ginger, side: 1 });
    hero(p, 72, 62, 1, { age: 0, look: -0.8, left: [-3, -20], right: [3, -20] });
    tray(p, 50, 64, 9); bread(p, 47, 62.6, 0.8); goblet(p, 55, 64, 1);
    hat(p, 9, 48, 0.8); lamp(p, 36, 42);
    scholar(p, 89, 62, 1.02, INK.cream, { beard: INK.silver, look: -0.8, pose: 'fold' });
    return p;
  },
};
// 한낮의 사막 하늘과 모래
function sands0() { const p = daylight(); p.paint(ellipse(74, 12, 6, 6), INK.dawn, { tone: 3 }); ridge(p, INK.sand, 32, 8, 3, 0.4); sands(p, 34, 0.1); return p; }
