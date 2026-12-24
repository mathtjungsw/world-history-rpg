import { INK } from './palette.js';
import { sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, glitter, hut, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { lamp, line, rain, table } from './scenes-tang.js';
import { flat } from './terrain.js';

// 제갈량 편의 배경. 융중의 밭, 가정의 산, 진창 길의 비, 오장원은 『삼국지』와 그 주를 따랐고, 칠성단과 독샘, 빈 성의 거문고, 칠성등은
// 『삼국지연의』의 장면이다. 모습은 모두 게임용 각색이며, 대화창에 가리지 않게 중요한 것은 위쪽에 둔다.

// 푸른 윤건에 흰 학창의, 깃털 부채를 든 제갈량
function ming(p, x, y, size, { fan = 1, seated = false, tone = 0.4, ...more } = {}) {
  person(p, x, y, size, INK.snow, {
    hat: INK.water,
    tone,
    robe: true,
    ...(fan ? { [fan > 0 ? 'right' : 'left']: [fan * 5.6, -8.4], [fan > 0 ? 'left' : 'right']: [-fan * 1.6, -10] } : {}),
    // 학창의의 검은 깃
    wear: () => { for (const s of [-1, 1]) p.paint(limb(x + s * 1.6 * size, y - 16.6 * size, 0.7 * size, x + s * 2.4 * size, y - 1.6 * size, 0.7 * size), INK.black, { tone: 0.8 }); },
    ...more,
  });
  if (seated) p.paint(ellipse(x, y - 2 * size, 9 * size, 4 * size), INK.snow, { tone: 0 });
  if (fan) p.paint(ellipse(x + fan * 8 * size, y - 14 * size, 3.4 * size, 4.6 * size, fan * 25), INK.cream, { tone: 1, detail: (px) => (Math.floor(px) % 3 === 0 ? -1 : 0.2) }).paint(limb(x + fan * 6.4 * size, y - 10 * size, 0.7 * size, x + fan * 5.4 * size, y - 7 * size, 0.7 * size), INK.leather);
}
// 어두운 방 하나. 등불이 비추는 곳만 밝다
function chamber(glowX, glowY, ink = INK.leather) {
  const p = sky(INK.night, () => 0);
  p.paint(flat(0, 0, SIZE, 62), ink, { tone: -0.9, detail: (x, y) => 1.4 - Math.hypot(x - glowX, y - glowY) / 22 + (Math.floor(x) % 24 < 2 ? -1 : 0) });
  p.paint(flat(0, 62, SIZE, 34), ink, { tone: -0.6, detail: (x, y) => 1.2 - Math.hypot(x - glowX, (y - glowY) * 0.8) / 26 + (Math.floor(y) % 7 === 0 ? -0.8 : 0) });
  return p;
}
const flame = (p, x, y, size = 1) => p.paint(ellipse(x, y - 3 * size, 2 * size, 3.6 * size), INK.dawn, { tone: 2.6 }).paint(ellipse(x, y + 1 * size, 3.2 * size, 1.4 * size), INK.bronze, { tone: 0.6 });
const scrolls = (p, x, y, count) => { for (let i = 0; i < count; i += 1) p.paint(limb(x - 5 + (i % 2), y - i * 3, 1.6, x + 5 + (i % 2), y - i * 3, 1.6), i % 3 ? INK.bamboo : INK.cream, { tone: 0.6 - (i % 2) * 0.4 }); };
const letter = (p, x, y, w, h, lines = 5) => { p.paint(flat(x, y, w, h), INK.cream, { tone: 0.7 }); for (let i = 0; i < lines; i += 1) for (let j = 0; j < h / 4 - 1; j += 1) if (noise(i, j, 7) > 0.15) p.dot(INK.black, 1, Math.round(x + w - 4 - i * ((w - 6) / lines)), Math.round(y + 2 + j * 4), 2, 2); };
const reeds = (p, x, y, count, ink = INK.leaf) => { for (let i = 0; i < count; i += 1) p.paint(limb(x + i * 3, y, 0.8, x + i * 3 + (noise(i, 2, 4) - 0.5) * 7, y - 9 - noise(i, 3, 4) * 8, 0.6), ink, { tone: 0.4 }); };
// 짚단을 세운 배
function strawBoat(p, x, y, size, tone = 0) {
  p.paint(curve([[x - 20 * size, y - 6 * size], [x - 15 * size, y + 2 * size], [x + 15 * size, y + 2 * size], [x + 21 * size, y - 7 * size], [x + 12 * size, y - 4 * size], [x - 12 * size, y - 4 * size]]), INK.leather, { tone: tone + 0.2 });
  for (let i = 0; i < 6; i += 1) {
    const bx = x + (-12 + i * 4.8) * size;
    p.paint(curve([[bx - 2.4 * size, y - 4 * size], [bx - 2 * size, y - 13 * size], [bx, y - 16 * size], [bx + 2 * size, y - 13 * size], [bx + 2.4 * size, y - 4 * size]]), INK.bamboo, { tone: tone + 0.4, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.1) });
    for (let j = 0; j < 2; j += 1) p.paint(limb(bx + (0.5 + j) * size, y - (8 + j * 4) * size, 0.5 * size, bx + (6 + j) * size, y - (11 + j * 4) * size, 0.4 * size), INK.black, { tone: tone + 0.8 });
  }
}
// 나무 소. 네모난 배에 굽은 머리
function ox(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-8, -4, 5, 9]) p.paint(limb(...at(dx, -8), 1.3 * size, ...at(dx + 0.6, 0), 1.1 * size), INK.leather, { tone: dx % 2 ? 0.2 : -0.4 });
  p.paint(shape([at(-11, -18), at(10, -18), at(11, -7), at(-10, -7)], { round: 0.3 }), INK.leather, { tone: 0.6, detail: (px, py) => (Math.floor(py) % 4 === 0 ? -0.8 : 0.1) });
  p.paint(shape([at(10, -19), at(18, -20), at(19, -13), at(11, -12)], { round: 0.4 }), INK.leather, { tone: 0.9 }).paint(curve([at(12, -19), at(9, -25), at(13, -23), at(14, -19)]), INK.cream, { tone: 0.6 }).paint(curve([at(15, -20), at(18, -26), at(18, -22), at(17, -19)]), INK.cream, { tone: 0.6 }).dot(INK.black, 0, Math.round(x + 15 * size), Math.round(y - 17 * size), 2, 2).paint(limb(...at(18, -14), 0.8 * size, ...at(21, -12), 0.7 * size), INK.rome, { tone: 0.8 });
  for (const dx of [-7, 0, 6]) p.paint(ellipse(...at(dx, -21), 4 * size, 3.4 * size), INK.sand, { tone: 0.7 });
}
// 꾸밈없는 수레에 앉은 제갈량. 나무로 깎은 모습이면 온통 나뭇결이다
function cart(p, x, y, size, wooden = false) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-11, -14), at(11, -14), at(10, -5), at(-10, -5)], { round: 0.3 }), INK.leather, { tone: 0.3 });
  for (const side of [-1, 1]) p.paint(limb(...at(side * 11, -7), 1.2 * size, ...at(side * 11, -30), 1 * size), INK.leather, { tone: 0.4 });
  p.paint(curve([at(-16, -29), at(-8, -36), at(8, -36), at(16, -29), at(0, -31)]), INK.water, { tone: 0.3 });
  if (wooden) {
    person(p, ...at(0, -8), size * 0.9, INK.tan, { hat: INK.tan, skin: INK.tan, tone: 0.5 });
    for (let i = 0; i < 4; i += 1) p.line(INK.leather, 0, x - (4 - i * 2.4) * size, y - 20 * size, x - (5 - i * 3) * size, y - 9 * size, 1);
    p.paint(ellipse(...at(7, -20), 3 * size, 4 * size, 25), INK.cream, { tone: 0.8 });
  } else ming(p, ...at(0, -8), size * 0.9);
  for (const side of [-1, 1]) { const [wx, wy] = at(side * 12, -4); p.paint(ellipse(wx, wy, 6 * size, 6 * size), INK.leather, { tone: 0.2 }).paint(ellipse(wx, wy, 4 * size, 4 * size), INK.black, { tone: -0.6, edge: false }); for (let i = 0; i < 3; i += 1) { const t = (i * Math.PI) / 3; p.paint(limb(wx - Math.cos(t) * 4.4 * size, wy - Math.sin(t) * 4.4 * size, 0.6 * size, wx + Math.cos(t) * 4.4 * size, wy + Math.sin(t) * 4.4 * size, 0.6 * size), INK.leather, { tone: 0.8 }); } }
}
// 기둥 위의 남중 집
function stilt(p, x, y, size) {
  for (const dx of [-11, -4, 4, 11]) p.paint(limb(x + dx * size, y - 10 * size, 1 * size, x + dx * size, y, 1 * size), INK.leather, { tone: -0.2 });
  p.paint(flat(x - 13 * size, y - 20 * size, 26 * size, 10 * size), INK.bamboo, { tone: -0.4, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.9 : 0.1) }).paint(flat(x - 3 * size, y - 18 * size, 6 * size, 8 * size), INK.black, { tone: 0.2 });
  p.paint(shape([[x - 18 * size, y - 19 * size], [x - 9 * size, y - 33 * size], [x + 9 * size, y - 33 * size], [x + 18 * size, y - 19 * size]], { round: 0.4 }), INK.sand, { tone: 0.2, detail: (px, py) => (Math.floor(px + py * 0.4) % 4 === 0 ? -0.9 : 0.1) });
}
const southerner = (p, x, y, size, ink = INK.nanzhong, spear = false) => { person(p, x, y, size, ink, { skin: INK.tan, spear }); p.paint(curve([[x - 1 * size, y - 25 * size], [x - 4 * size, y - 33 * size], [x + 1 * size, y - 27 * size]]), INK.rome, { tone: 0.8 }).paint(curve([[x + 0.6 * size, y - 25 * size], [x + 4 * size, y - 33 * size], [x + 2.4 * size, y - 26 * size]]), INK.cream, { tone: 0.8 }); };
const jungle = (p, list) => { for (const [x, y, s] of list) { p.paint(limb(x, y, 1.8 * s, x + 2 * s, y - 20 * s, 1.2 * s), INK.leather); for (const a of [-70, -40, 0, 40, 70]) p.paint(ellipse(x + 2 * s + Math.sin((a * Math.PI) / 180) * 8 * s, y - 21 * s - Math.cos((a * Math.PI) / 180) * 5 * s, 3 * s, 9 * s, a), INK.leaf, { tone: a / 90 }); } };

export const ZHUGELIANG = {
  // 융중의 밭과 초가
  longzhongFarm() {
    const p = sky(INK.water, (y) => 1.6 + y / 30);
    ridge(p, INK.far, 42, 20, 5, 0.6);
    ridge(p, INK.grass, 50, 12, 3, -0.2);
    field(p, 46, INK.sand, -0.2);
    for (let i = 0; i < 7; i += 1) for (let j = 0; j < 14; j += 1) p.paint(ellipse(3 + j * 7 + (i % 2) * 3, 53 + i * 6.4, 2.4, 1.7), INK.leaf, { tone: 0.4 + (j % 3) * 0.3 });
    hut(p, 24, 46, 1.05); woods(p, [[6, 48, 0.7], [88, 46, 0.9]]);
    ming(p, 62, 62, 1.15, { fan: 0 });
    p.paint(limb(71, 62, 1, 76, 34, 1), INK.leather, { tone: 0.6 }).paint(shape([[74, 35], [84, 33], [84, 37], [75, 39]], { round: 0.3 }), INK.iron, { tone: 0.6 });
    return p;
  },
  // 황승언의 마당. 바퀴 하나짜리 수레
  huangYard() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 26);
    ridge(p, INK.far, 40, 12, 8, 0.5);
    hall(p, 50, 50, 0.9); paving(p, 50, INK.sand, 0);
    p.paint(ellipse(16, 56, 8, 8), INK.leather, { tone: 0.3 }).paint(ellipse(16, 56, 5, 5), INK.black, { tone: -0.4, edge: false }).paint(limb(10, 56, 0.8, 22, 56, 0.8), INK.leather, { tone: 0.8 }).paint(limb(16, 50, 0.8, 16, 62, 0.8), INK.leather, { tone: 0.8 });
    p.paint(limb(16, 50, 1.2, 38, 44, 1.2), INK.leather, { tone: 0.6 }).paint(flat(18, 39, 16, 7), INK.bamboo, { tone: 0.4 });
    ming(p, 68, 66, 1.05); person(p, 48, 66, 1, INK.leaf, { hat: INK.ginger, skin: INK.tan }); person(p, 86, 64, 0.95, INK.dawn, { hat: INK.leather });
    return p;
  },
  // 사다리를 치운 다락
  ladderLoft() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 24);
    ridge(p, INK.far, 58, 10, 2, 0.2);
    field(p, 64, INK.grass, -0.8);
    for (const x of [24, 40, 56, 72]) p.paint(limb(x, 44, 1.8, x, 84, 1.8), INK.leather, { tone: -0.2 });
    p.paint(flat(16, 42, 64, 5), INK.leather, { tone: 0.6 });
    p.paint(flat(20, 14, 56, 28), INK.leather, { tone: -1.1 });
    ming(p, 38, 42, 0.95, { seated: true }); person(p, 60, 42, 0.92, INK.wu, { hat: INK.black });
    for (const x of [19, 77]) p.paint(limb(x, 12, 1.6, x, 43, 1.6), INK.rome, { tone: 0.2 });
    for (let i = 0; i < 9; i += 1) p.dot(INK.rome, 3, 20 + i * 7, 36, 2, 6); p.paint(limb(18, 36, 0.8, 78, 36, 0.8), INK.rome, { tone: 0.6 });
    p.paint(curve([[8, 16], [24, 6], [48, 0], [72, 6], [88, 16], [48, 13]]), INK.stone, { tone: 0, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.1) });
    for (const dx of [0, 6]) p.paint(limb(80 + dx, 62 + dx * 0.4, 1, 93 + dx, 40, 1), INK.bamboo, { tone: 0.6 });
    for (let i = 0; i < 4; i += 1) p.paint(limb(82 + i * 3, 59 - i * 5, 0.8, 89 + i * 3, 60 - i * 5, 0.8), INK.bamboo, { tone: 0.8 });
    person(p, 90, 72, 0.9, INK.sand);
    return p;
  },
  // 시상의 손권
  chaisangHall() {
    const p = court(INK.wu, { rug: INK.rome });
    line(p, 8, 30, 66, 0.85, INK.wu, { hat: INK.black }); line(p, 68, 92, 66, 0.85, INK.wu, { hat: INK.black });
    person(p, 48, 56, 1.05, INK.bronze, { hat: INK.black }); ming(p, 36, 78, 1.25);
    return p;
  },
  // 안개 속의 짚배
  strawFog() {
    const p = sky(INK.far, (y) => 1.6 + y / 60);
    waves(p, INK.far, 38, 0.6);
    strawBoat(p, 22, 38, 0.6, 0.5); strawBoat(p, 74, 42, 0.75, 0.4); strawBoat(p, 44, 60, 1.3);
    for (let i = 0; i < 5; i += 1) p.paint(ellipse(10 + i * 21, 27 + (i % 2) * 24, 17, 2.6), INK.snow, { tone: 0.2, edge: false });
    return p;
  },
  // 남병산의 칠성단
  windAltar() {
    const p = starry();
    waves(p, INK.night, 52, 0.6); glitter(p, 82, 52);
    for (const [y, half, tone] of [[72, 40, -0.6], [60, 30, -0.2], [49, 20, 0.2]]) p.paint(shape([[48 - half, y - 11], [48 + half, y - 11], [48 + half + 4, y + 2], [48 - half - 4, y + 2]], { round: 0.1 }), INK.sand, { tone, detail: (x, py) => (Math.floor(py) % 5 === 0 ? -0.8 : 0) });
    [INK.water, INK.black, INK.snow, INK.rome].forEach((ink, i) => { const x = 14 + i * 21; const y = 27 + (i === 1 || i === 2 ? -10 : 0); p.paint(limb(x, y, 1, x, y + 28, 1), INK.leather, { tone: 0.6 }).paint(curve([[x - 1, y + 1], [x - 8, y + 3], [x - 16, y], [x - 14, y + 6], [x - 17, y + 11], [x - 8, y + 10], [x - 1, y + 9]]), ink, { tone: 0.6 }); });
    person(p, 48, 39, 1.15, INK.snow, { hat: INK.hair, tone: 0.8 });
    for (const side of [-1, 1]) flame(p, 48 + side * 13, 37, 0.8);
    return p;
  },
  // 성도의 관청
  chengduOffice() {
    const p = court(INK.shu, { throne: false });
    table(p, 56, 18); scrolls(p, 36, 53, 4); scrolls(p, 60, 53, 5);
    ming(p, 48, 55, 1.15, { fan: 0 });
    table(p, 56, 18); scrolls(p, 36, 54, 4); scrolls(p, 60, 54, 5);
    person(p, 16, 72, 1.1, INK.leaf, { hat: INK.black }); person(p, 82, 72, 1.1, INK.rome, { hat: INK.black });
    return p;
  },
  // 영안궁의 등불
  baidiLamp() {
    const p = chamber(66, 26);
    p.paint(flat(10, 42, 52, 14), INK.leather, { tone: 0.2 }).paint(curve([[14, 42], [20, 34], [52, 35], [60, 43], [58, 50], [14, 50]]), INK.yellow, { tone: 0.1 });
    p.paint(flat(9, 38, 13, 5), INK.cream, { tone: 0.6 }); sleeper(p, 17, 35, 5.2, { hat: INK.iron, beard: INK.iron });
    ming(p, 72, 66, 1.3, { fan: 0 }); person(p, 34, 70, 0.9, INK.bronze, { hat: INK.black });
    lamp(p, 88, 24);
    return p;
  },
  // 남쪽으로 가는 길
  southRoad() {
    const p = sky(INK.water, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 40, 22, 9, 0.5); ridge(p, INK.leaf, 48, 14, 4, -0.4);
    field(p, 48, INK.grass, -0.3);
    p.paint(curve([[30, 96], [38, 66], [52, 50], [60, 50], [58, 66], [74, 96]]), INK.sand, { tone: 0.1 });
    jungle(p, [[8, 56, 1], [90, 58, 1.1]]);
    line(p, 50, 66, 50, 0.42, INK.shu, { spear: true });
    ming(p, 38, 70, 1.2); person(p, 60, 70, 1.15, INK.leaf, { hat: INK.black }); banner(p, INK.shu, 20, 28, 34);
    return p;
  },
  // 남중의 마을
  nanzhongVillage() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 28);
    ridge(p, INK.far, 40, 20, 3, 0.4); ridge(p, INK.leaf, 50, 14, 7, -0.5); field(p, 50, INK.grass, -0.4);
    stilt(p, 24, 56, 0.95); stilt(p, 72, 54, 0.85); jungle(p, [[4, 58, 1], [48, 48, 0.8], [93, 60, 1.1]]);
    ming(p, 42, 70, 1.05); person(p, 57, 70, 1, INK.leather, { hat: INK.shu, skin: INK.tan }); southerner(p, 76, 70, 1);
    return p;
  },
  // 맹획에게 진영을 보여 주다
  campShow() {
    const p = sky(INK.water, (y) => 1.7 + y / 36);
    ridge(p, INK.leaf, 44, 18, 6, -0.3); field(p, 44, INK.grass, -0.2);
    for (const [x, s] of [[14, 0.8], [36, 0.7], [62, 0.7], [84, 0.8]]) p.paint(shape([[x, 44 - 16 * s], [x + 15 * s, 48], [x - 15 * s, 48]], { round: 0.3 }), INK.cream, { tone: 0.1, detail: (px) => (Math.floor(px) % 6 === 0 ? -0.8 : 0) });
    for (const x of [6, 26, 48, 70, 90]) banner(p, INK.shu, x, 16, 30);
    line(p, 6, 30, 58, 0.7, INK.shu, { spear: true, hat: INK.iron }); line(p, 66, 92, 58, 0.7, INK.shu, { spear: true, hat: INK.iron });
    ming(p, 40, 72, 1.2, { fan: -1 }); southerner(p, 58, 72, 1.25, INK.rome);
    return p;
  },
  // 네 개의 독샘
  poisonSpring() {
    const p = sky(INK.night, (y) => 1 + y / 24);
    ridge(p, INK.rock, 44, 34, 5, -0.2); field(p, 46, INK.grass, -1);
    jungle(p, [[6, 54, 1.1], [90, 52, 1.2]]);
    for (const [x, y, ink, r] of [[26, 56, INK.carthage, 11], [48, 47, INK.leaf, 11], [71, 56, INK.black, 11]]) { p.paint(ellipse(x, y, r + 2, r * 0.42 + 1.4), INK.stone, { tone: -0.2 }).paint(ellipse(x, y, r, r * 0.42), ink, { tone: 0.6 }); for (let i = 0; i < 3; i += 1) p.paint(ellipse(x + Math.sin(i * 2) * 4, y - 8 - i * 7, 3 - i * 0.5, 3), ink, { tone: 1 - i * 0.2, edge: false }); }
    person(p, 40, 74, 1.1, INK.cream, { hat: INK.snow, skin: INK.tan }); p.paint(ellipse(50, 60, 2, 4, 30), INK.leaf, { tone: 1 }).paint(ellipse(53, 57, 2, 4, 50), INK.leaf, { tone: 1 });
    ming(p, 64, 74, 1.1, { fan: 0 });
    return p;
  },
  // 떠나지 않는 맹획
  heavenCamp() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 22); sun(p, 48, 20, 9);
    ridge(p, INK.far, 46, 18, 3, 0.3); ridge(p, INK.leaf, 54, 10, 8, -0.5); field(p, 54, INK.grass, -0.4);
    banner(p, INK.shu, 14, 20, 38); banner(p, INK.shu, 78, 20, 38);
    ming(p, 34, 68, 1.3); southerner(p, 58, 72, 1.1, INK.rome); p.paint(ellipse(58, 70, 9, 4), INK.rome, { tone: 0 });
    southerner(p, 72, 70, 0.9); southerner(p, 82, 68, 0.85, INK.water); southerner(p, 91, 68, 0.8, INK.leaf);
    return p;
  },
  // 노수에 띄운 등불
  luLanterns() {
    const p = starry(); ridge(p, INK.night, 38, 18, 4, 0.8); waves(p, INK.night, 38, 0.9);
    for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, 21) * 94; const y = 42 + noise(i, 2, 21) * 22; p.paint(ellipse(x, y, 1.5, 1.9), INK.dawn, { tone: 2.4 }).dot(INK.dawn, 3, Math.round(x) - 1, Math.round(y) + 3, 3, 1); }
    field(p, 66, INK.sand, -1.2);
    ming(p, 34, 62, 1.15, { fan: 0 }); southerner(p, 72, 66, 1.05, INK.stone);
    table(p, 62, 11); for (const x of [41, 48, 55]) p.paint(ellipse(x, 59, 3.4, 3), INK.snow, { tone: 0.7 }).dot(INK.snow, 0, x, 57, 1, 2);
    return p;
  },
  // 글을 올리는 책상
  memorialDesk() {
    const p = chamber(48, 30);
    p.paint(flat(20, 10, 56, 36), INK.leather, { tone: 0.2 }); letter(p, 23, 13, 50, 30, 11);
    lamp(p, 12, 30); lamp(p, 84, 30);
    p.paint(limb(66, 52, 1.2, 80, 36, 1), INK.leather, { tone: 0.8 }).paint(curve([[66, 52], [62, 57], [67, 55]]), INK.black, { tone: 0.6 });
    ming(p, 48, 74, 1.25, { fan: 0 });
    return p;
  },
  // 자오곡의 봉우리
  ziwuPeaks() {
    const p = sky(INK.water, (y) => 1.4 + y / 30);
    ridge(p, INK.far, 40, 30, 11, 0.5);
    for (const [x, h, w, tone] of [[8, 54, 26, -0.2], [88, 58, 28, -0.4], [30, 38, 18, 0.1], [68, 42, 18, 0]]) p.paint(shape([[x - w, 74], [x - w * 0.3, 74 - h * 0.8], [x, 74 - h], [x + w * 0.35, 74 - h * 0.7], [x + w, 74]], { round: 0.2 }), INK.rock, { tone, detail: (px, py) => (cloud(px, py * 0.4, 6, 3) - 0.5) * 2 });
    p.paint(curve([[44, 74], [49, 58], [46, 46], [50, 34], [52, 46], [55, 58], [54, 74]]), INK.sand, { tone: 0.4 });
    for (let i = 0; i < 5; i += 1) p.dot(INK.rome, 4, 48 + (i % 2) * 2, 40 + i * 6, 2, 2);
    field(p, 72, INK.grass, -0.8);
    ming(p, 30, 76, 1.1); person(p, 66, 76, 1.15, INK.rome, { hat: INK.iron, spear: true });
    return p;
  },
  // 당귀와 원지, 어머니의 편지
  angelicaLetter() {
    const p = chamber(48, 30);
    p.paint(flat(12, 50, 72, 6), INK.leather, { tone: 0.8 }); letter(p, 32, 18, 26, 32, 4);
    for (const [x, ink] of [[18, INK.cream], [72, INK.water]]) { p.paint(limb(x, 48, 1.2, x + 1, 28, 1), INK.leaf, { tone: 0.2 }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(x + (i % 2 ? 5 : -4), 42 - i * 4, 4, 2, i % 2 ? -30 : 30), INK.leaf, { tone: 0.6 }); for (let i = 0; i < 7; i += 1) p.paint(ellipse(x - 6 + i * 2, 25 - Math.sin((i / 6) * Math.PI) * 5, 1.8, 1.8), ink, { tone: 0.9 }); }
    lamp(p, 90, 30); person(p, 26, 76, 1.1, INK.shu, { hat: INK.steel }); ming(p, 66, 76, 1.1);
    return p;
  },
  // 물을 버리고 오른 산
  jietingHill() {
    const p = sky(INK.sand, (y) => 1.6 + y / 34);
    ridge(p, INK.far, 46, 12, 5, 0.4); field(p, 58, INK.sand, -0.2);
    p.paint(shape([[14, 66], [32, 30], [42, 20], [58, 20], [68, 32], [84, 66]], { round: 0.3 }), INK.rock, { tone: 0, detail: (x, y) => (cloud(x, y * 0.6, 7, 4) - 0.5) * 1.8 });
    for (const x of [38, 49, 60]) banner(p, INK.shu, x, 2, 19); line(p, 36, 64, 24, 0.4, INK.shu, { spear: true });
    p.paint(curve([[0, 74], [26, 70], [60, 75], [96, 70], [96, 78], [60, 82], [26, 77], [0, 81]]), INK.water, { tone: 0.6 });
    line(p, 4, 26, 68, 0.62, INK.wei, { spear: true, hat: INK.iron }); line(p, 70, 94, 68, 0.62, INK.wei, { spear: true, hat: INK.iron });
    for (const x of [30, 66]) banner(p, INK.wei, x, 46, 20);
    return p;
  },
  // 빈 성의 거문고
  emptyCity() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 26); ridge(p, INK.far, 40, 14, 6, 0.4);
    wall(p, 38, 36, INK.stone, { towers: [8, 88] });
    p.paint(flat(37, 50, 22, 24), INK.black, { tone: -0.4 }).paint(shape([[37, 50], [30, 54], [30, 78], [37, 74]], { round: 0 }), INK.leather, { tone: 0.4 }).paint(shape([[59, 50], [66, 54], [66, 78], [59, 74]], { round: 0 }), INK.leather, { tone: 0.2 });
    ming(p, 48, 36, 1.05, { fan: 0, seated: true });
    p.paint(limb(37, 31, 1.8, 59, 30, 1.8), INK.leather, { tone: 0.9 }).line(INK.cream, 3, 38, 30, 58, 29, 1);
    person(p, 28, 37, 0.7, INK.leaf); person(p, 68, 37, 0.7, INK.leaf); p.paint(limb(24, 34, 0.7, 23, 18, 0.7), INK.steel, { tone: 1 }).paint(limb(73, 32, 0.6, 75, 20, 0.6), INK.leather).paint(ellipse(76, 17, 1.6, 4, 15), INK.snow, { tone: 0.8 });
    p.paint(ellipse(48, 41, 2.6, 1.8), INK.bronze, { tone: 0.8 });
    for (let i = 0; i < 4; i += 1) p.paint(ellipse(61 + Math.sin(i * 1.5) * 1.6, 25 - i * 5, 1, 1.8), INK.snow, { tone: 0.7 - i * 0.2, edge: false });
    paving(p, 74, INK.sand, -0.1); person(p, 22, 84, 0.9, INK.sand); person(p, 76, 84, 0.9, INK.leather);
    return p;
  },
  // 새벽의 옥
  prisonDawn() {
    const p = chamber(48, 22, INK.stone);
    p.paint(flat(36, 8, 24, 20), INK.dawn, { tone: 1.6 }); for (const x of [40, 46, 52, 58]) p.paint(limb(x, 7, 1, x, 29, 1), INK.black, { tone: 0.8 });
    p.paint(shape([[37, 29], [59, 29], [74, 68], [26, 68]], { round: 0 }), INK.stone, { tone: 0.8, edge: false });
    person(p, 40, 64, 1.2, INK.cream); letter(p, 50, 44, 14, 16, 3);
    ming(p, 82, 76, 1.25, { fan: 0 });
    for (const x of [68, 74]) p.paint(limb(x, 0, 1.4, x, 80, 1.4), INK.leather, { tone: 0.2 });
    return p;
  },
  // 겨울옷이 된 비단
  winterSilk() {
    const p = sky(INK.far, (y) => 1.4 + y / 40); ridge(p, INK.snow, 44, 18, 6, -0.4); field(p, 48, INK.snow, -0.2);
    hall(p, 26, 50, 0.7, -0.2);
    [INK.rome, INK.leaf, INK.water, INK.yellow, INK.cream].forEach((ink, i) => p.paint(limb(58 + (i % 3) * 11, 52 - Math.floor(i / 3) * 7, 3.6, 66 + (i % 3) * 11, 52 - Math.floor(i / 3) * 7, 3.6), ink, { tone: 0.4 }));
    person(p, 32, 72, 1.25, INK.steel, { hat: INK.steel, spear: true }); ming(p, 54, 72, 1.15); line(p, 72, 92, 70, 0.95, INK.shu, { hat: INK.leather });
    flakes(p, 46, 5);
    return p;
  },
  // 비에 끊긴 잔도
  rainPlanks() {
    const p = sky(INK.far, (y) => 0.2 + y / 60);
    p.paint(shape([[0, 0], [38, 0], [32, 30], [36, 60], [28, 96], [0, 96]], { round: 0.1 }), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y * 0.4, 6, 3) - 0.5) * 2 });
    p.paint(shape([[96, 0], [70, 0], [74, 34], [68, 66], [76, 96], [96, 96]], { round: 0.1 }), INK.rock, { tone: -0.7, detail: (x, y) => (cloud(x, y * 0.4, 6, 9) - 0.5) * 2 });
    for (let i = 0; i < 5; i += 1) { p.paint(limb(28, 40 + i * 0.6, 1.2, 34, 40, 1.2), INK.leather); }
    p.paint(shape([[4, 44], [46, 42], [47, 46], [4, 49]], { round: 0 }), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0) }).paint(shape([[64, 45], [92, 44], [92, 49], [66, 49]], { round: 0 }), INK.leather, { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0) }).paint(limb(47, 45, 1.2, 53, 56, 1), INK.leather, { tone: 0.4 }).paint(limb(65, 47, 1.2, 60, 58, 1), INK.leather, { tone: 0.3 });
    waves(p, INK.far, 74, 0.4);
    person(p, 16, 44, 0.9, INK.shu, { hat: INK.bamboo, spear: true }); person(p, 30, 43, 0.9, INK.shu, { hat: INK.bamboo }); person(p, 80, 45, 0.85, INK.wei, { hat: INK.iron, spear: true });
    rain(p, 4); rain(p, 11);
    return p;
  },
  // 돌아갈 차례
  shiftRoad() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26); sun(p, 22, 20);
    ridge(p, INK.far, 44, 18, 9, 0.4); ridge(p, INK.rock, 52, 10, 4, -0.4); field(p, 52, INK.sand, -0.3);
    banner(p, INK.shu, 74, 18, 38);
    for (const [x, s] of [[14, 1], [28, 1], [42, 1.05]]) { person(p, x, 68, s, INK.shu, { hat: INK.leather }); p.paint(ellipse(x + 7 * s, 68 - 15 * s, 4 * s, 5 * s), INK.sand, { tone: 0.6 }).line(INK.leather, 0, x + 4 * s, 68 - 15 * s, x + 11 * s, 68 - 15 * s, 1); }
    ming(p, 66, 70, 1.25, { fan: -1 }); person(p, 86, 68, 1.05, INK.leather, { hat: INK.black });
    return p;
  },
  // 편지와 장부가 쌓인 방
  ledgerRoom() {
    const p = chamber(48, 28);
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 9; i += 1) p.paint(ellipse(8 + i * 10, 9 + r * 8, 3, 2.6), i % 3 ? INK.bamboo : INK.cream, { tone: 0 }).dot(INK.leather, 0, 7 + i * 10, 8 + r * 8, 2, 2);
    for (let r = 0; r < 4; r += 1) p.paint(flat(0, 12 + r * 8, SIZE, 1.6), INK.leather, { tone: 0.2 });
    ming(p, 48, 60, 1.3, { fan: 0 });
    p.paint(flat(20, 52, 56, 6), INK.leather, { tone: 0.9 }); letter(p, 41, 49, 14, 7, 3); scrolls(p, 28, 50, 5); scrolls(p, 67, 50, 6); flame(p, 36, 49, 0.9);
    person(p, 14, 76, 1.15, INK.stone, { hat: INK.water });
    return p;
  },
  // 군량을 나르는 나무 소
  woodenOx() {
    const p = sky(INK.water, (y) => 1.6 + y / 34);
    ridge(p, INK.far, 40, 24, 7, 0.4); ridge(p, INK.rock, 52, 16, 3, -0.2); field(p, 50, INK.sand, -0.2);
    pine(p, 90, 52, 0.9);
    ox(p, 20, 48, 0.6); ox(p, 38, 68, 1.35);
    ming(p, 80, 72, 1.15);
    return p;
  },
  // 위수 가의 밭
  weiFields() {
    const p = sky(INK.water, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 38, 14, 5, 0.5);
    p.paint(curve([[0, 40], [30, 38], [64, 42], [96, 38], [96, 46], [62, 49], [30, 45], [0, 48]]), INK.water, { tone: 0.8 });
    field(p, 48, INK.grass, 0); for (let i = 0; i < 6; i += 1) p.paint(limb(0, 52 + i * 7, 1, 96, 50 + i * 7, 1), INK.leaf, { tone: 0, detail: (x) => (Math.floor(x) % 6 < 3 ? 0.8 : -0.4) });
    banner(p, INK.shu, 6, 22, 24); hut(p, 84, 46, 0.7);
    person(p, 20, 60, 0.85, INK.shu); p.paint(limb(27, 60, 0.8, 32, 42, 0.8), INK.leather, { tone: 0.6 }); person(p, 74, 60, 0.85, INK.shu);
    person(p, 40, 74, 1.1, INK.leather, { hat: INK.bamboo }); ming(p, 58, 74, 1.1, { fan: 0 });
    return p;
  },
  // 여인의 두건이 든 상자
  giftBox() {
    const p = tent(INK.wei);
    p.paint(shape([[26, 40], [70, 40], [66, 60], [30, 60]], { round: 0.1 }), INK.rome, { tone: 0.3 }).paint(limb(26, 40, 1.6, 70, 40, 1.6), INK.bronze, { tone: 0.8 });
    p.paint(curve([[32, 40], [34, 27], [46, 21], [58, 27], [62, 40]]), INK.xia, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }).paint(limb(40, 30, 1.2, 58, 24, 1.2), INK.bronze, { tone: 1 }).paint(ellipse(59, 24, 3, 3), INK.leaf, { tone: 1 });
    person(p, 16, 74, 1.2, INK.wei, { hat: INK.black }); person(p, 82, 74, 1.1, INK.shu, { hat: INK.black });
    return p;
  },
  // 칠성등
  sevenLamps() {
    const p = chamber(48, 34, INK.night);
    p.paint(ellipse(48, 48, 44, 18), INK.leather, { tone: 0.3, detail: (x, y) => 1 - Math.hypot(x - 48, (y - 48) * 2) / 40 });
    for (let i = 0; i < 24; i += 1) { const t = (i / 24) * Math.PI * 2; const [x, y] = [Math.round(48 + Math.cos(t) * 38), Math.round(48 + Math.sin(t) * 13)]; p.dot(INK.bronze, 3, x - 1, y, 4, 1).dot(INK.dawn, 4, x, y - 3, 2, 3); }
    ming(p, 56, 41, 1.15, { fan: 0 }); p.paint(limb(64, 27, 1, 70, 14, 1), INK.steel, { tone: 0.8 });
    const dipper = [[14, 45], [24, 42], [33, 44], [41, 48], [58, 47], [63, 56], [43, 57]];
    dipper.forEach(([x, y], i) => { if (i) p.line(INK.yellow, 1, ...dipper[i - 1], x, y, 1); }); for (const [x, y] of dipper) flame(p, x, y, 1.1);
    return p;
  },
  // 가을바람 부는 오장원
  autumnPlain() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 24);
    ridge(p, INK.far, 48, 14, 6, 0.2); field(p, 48, INK.sand, -0.4);
    for (const [x, y, s] of [[10, 52, 0.7], [84, 50, 0.6]]) p.paint(shape([[x, y - 16 * s], [x + 16 * s, y + 6 * s], [x - 16 * s, y + 6 * s]], { round: 0.3 }), INK.shu, { tone: -0.4 });
    for (const x of [24, 72]) banner(p, INK.shu, x, 20, 34);
    p.paint(limb(66, 0, 0.8, 80, 15, 1.4), INK.rome, { tone: 1.6 }).paint(ellipse(81, 16, 2.4, 2.4), INK.rome, { tone: 2 });
    cart(p, 48, 68, 1.25);
    for (let i = 0; i < 16; i += 1) p.paint(ellipse(noise(i, 1, 8) * 94, 12 + noise(i, 2, 8) * 56, 1.6, 0.9, noise(i, 3, 8) * 90), i % 2 ? INK.dawn : INK.leather, { tone: 0.8 });
    reeds(p, 2, 78, 7, INK.sand); reeds(p, 78, 78, 6, INK.sand);
    return p;
  },
  // 나무로 깎은 제갈량
  woodenKongming() {
    const p = sky(INK.far, (y) => 1.2 + y / 36);
    ridge(p, INK.far, 44, 18, 9, 0.2); ridge(p, INK.rock, 52, 10, 3, -0.3); field(p, 52, INK.sand, -0.4);
    for (const x of [6, 74]) banner(p, INK.shu, x, 14, 40); line(p, 6, 14, 60, 0.75, INK.shu, { spear: true });
    cart(p, 36, 66, 1.3, true);
    rider(p, 82, 72, 0.95, INK.wei, INK.black); rider(p, 68, 56, 0.6, INK.wei);
    return p;
  },
  // 뽕나무 팔백 그루
  mulberryYard() {
    const p = sky(INK.water, (y) => 1.8 + y / 36);
    ridge(p, INK.far, 40, 12, 5, 0.6); field(p, 46, INK.grass, 0);
    woods(p, [[8, 48, 0.6], [22, 46, 0.6], [36, 47, 0.6], [62, 46, 0.6], [76, 47, 0.6], [90, 48, 0.6]]);
    hut(p, 50, 50, 0.7); woods(p, [[14, 66, 1.3], [84, 66, 1.35]]);
    for (const [x, y] of [[8, 40], [20, 44], [16, 34], [78, 40], [90, 42], [84, 34]]) p.paint(ellipse(x, y, 1.2, 1.5), INK.carthage, { tone: 0.6 });
    person(p, 42, 72, 1.1, INK.leaf, { hat: INK.ginger, skin: INK.tan }); person(p, 57, 72, 0.75, INK.water);
    return p;
  },
};
