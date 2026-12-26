import { SUVANNA, crew, hlaw } from './units-bayinnaung.js';
import { BAYON, boarders, canoe } from './units-khmer.js';
import { crewOf, dugout, isAztec } from './units-aztec.js';
import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { SENGOKU } from './headgear.js';
import { flat, roof } from './terrain.js';
import { towerShip } from './units-ming.js';

// 배. 오른쪽을 보도록 옆모습으로 그린다. 물에 잠기는 자리는 y=84 근처다.

const planks = (x, y) => (Math.floor(y) % 6 === 0 ? -1.1 : Math.floor(x + Math.floor(y / 6) * 13) % 23 === 0 ? -0.8 : 0);
const posts = (gap) => (x) => (Math.floor(x) % gap === 0 ? -1.2 : 0.1);

// 뱃전에 부딪히는 물거품
function foam(p, from, to) {
  for (let x = from; x < to; x += 7) p.paint(ellipse(x, 84 + (x % 3), 5, 2.4), INK.snow, { tone: 0.2, edge: false });
  p.paint(ellipse(to + 1, 82, 6, 3), INK.snow, { tone: 0.8, edge: false });
}

function oars(p, from, to, gap, y = 70) {
  for (let x = from; x <= to; x += gap) {
    p.paint(limb(x, y, 1.1, x - 6, y + 14, 1.1), INK.bamboo, { tone: 0.2 });
    p.paint(limb(x - 5, y + 11, 1.8, x - 7, y + 15, 1.6), INK.bamboo, { tone: 0.6 });
  }
}

function pennant(p, team, x, y, height, size = 1) {
  p.paint(limb(x, y, 1.3, x, y + height, 1.3), INK.leather, { tone: 0.7 });
  p.paint(curve([[x - 1, y + 1], [x - 9 * size, y], [x - 18 * size, y + 3], [x - 14 * size, y + 6 * size], [x - 18 * size, y + 11 * size], [x - 9 * size, y + 10 * size], [x - 1, y + 12 * size]], { round: 0.5 }), team, {
    detail: (px) => (Math.floor(px) % 7 < 1 ? -0.8 : 0.1),
  });
}

// 대나무 살을 댄 돛
function sail(p, x, y, w, h, team, mark) {
  p.paint(limb(x, y - 4, 1.6, x, y + h + 12, 1.8), INK.leather, { tone: 0.5 });
  p.paint(curve([[x - w / 2, y], [x + w / 2, y + 2], [x + w / 2 + 3, y + h / 2], [x + w / 2, y + h], [x - w / 2, y + h - 1], [x - w / 2 + 2, y + h / 2]], { round: 0.4 }), INK.cream, {
    tone: 0.1, detail: (px, py) => (Math.floor(py - y) % 7 === 0 ? -1.2 : 0.1),
  });
  mark?.(p, x + 1, y + h / 2 - 1);
  p.paint(limb(x - w / 2, y, 1.4, x + w / 2, y + 2, 1.4), team, { tone: 0.4 });
}

const disc = (team) => (p, x, y) => p.paint(ellipse(x, y, 6.5, 6.5), team, { tone: 0.5 });
// 책략가의 배는 불꽃, 치료사의 배는 약초를 돛에 그렸다.
const flame = (p, x, y) => p.paint(curve([[x - 6, y + 7], [x - 7, y], [x - 2, y - 3], [x + 1, y - 11], [x + 5, y - 2], [x + 7, y + 2], [x + 5, y + 7]]), INK.dawn, { tone: 0.6 });
const herb = (p, x, y) => {
  for (const [dx, dy, turn] of [[-5, 1, -50], [0, -5, 0], [5, 1, 50]]) p.paint(ellipse(x + dx, y + dy, 3.6, 7.5, turn), INK.leaf, { tone: 0.8 });
  p.paint(limb(x, y, 1.2, x, y + 9, 1.2), INK.leaf);
};

// 주인공이 탄 대장선. 지붕을 걷고 장대에 크게 올라서며, 제 깃발을 단다.
function flagship(p, hero, team, low = 0) {
  p.paint(limb(83, -2, 1.6, 83, 46, 1.8), INK.leather, { tone: 0.8 }).paint(ellipse(83, -1, 2.8, 2.8), INK.bronze, { tone: 1 });
  p.paint(flat(66, 2, 17, 25), hero.flag.ink, { tone: 0.5 }).paint(flat(66, 2, 17, 2.4), hero.flag.edge, { tone: 0.4 }).paint(flat(66, 24.6, 17, 2.4), hero.flag.edge, { tone: 0.2 });
  hero.flag.mark.forEach((row, y) => [...row].forEach((dot, x) => {
    if (dot === '#') p.dot(hero.flag.dots ?? INK.black, hero.flag.dots ? 4 : 0, 69 + x, 8 + y);
  }));
  p.place(0.6, 26, 9 + low);
  hero.bust(p, team);
  p.place();
  if (!low) p.paint(flat(37, 40, 32, 4), INK.rome, { tone: 0.4 });
}

// 바닥이 평평하고 갑판 위에 방패를 두른 판옥을 올린 배
function panok(p, team, general, hero, mark = disc(team)) {
  foam(p, 12, 84);
  sail(p, 27, 6, 25, 32, team, mark);
  if (general && !hero) pennant(p, team, 81, 4, 40, 1.05);
  if (hero) flagship(p, hero, team);
  // 장수가 올라서는 장대
  else if (general) {
    p.paint(flat(42, 28, 24, 18), INK.leather, { tone: -0.9 });
    for (const x of [43, 54, 65]) p.paint(limb(x, 27, 1.7, x, 44, 1.7), INK.rome, { tone: 0.1 });
    p.paint(flat(41, 38, 26, 3), INK.leaf, { tone: 0.6 });
    p.paint(ellipse(54, 33, 4, 4), INK.skin, { tone: 0.6 }).paint(ellipse(54, 30.5, 5, 3), INK.iron, { tone: 0.5 }).paint(limb(54, 28, 1, 54, 25, 0.8), team, { tone: 1 });
    roof(p, 54, 14, 7, 19, 12);
  } else {
    for (const x of [46, 56, 66]) p.paint(ellipse(x, 40, 3.6, 3.8), INK.skin, { tone: 0.6 }).paint(ellipse(x, 37, 5, 2.4), INK.black, { tone: 1 });
  }
  // 선체
  p.paint(curve([[5, 60], [90, 58], [89, 68], [80, 82], [70, 85], [20, 85], [11, 80]], { round: 0.6 }), INK.horse, { detail: planks });
  oars(p, 24, 74, 10);
  // 판옥과 방패
  p.paint(flat(6, 45, 82, 17), INK.leather, { tone: 0.5, detail: planks });
  for (let x = 8, i = 0; x < 86; x += 10, i += 1) {
    p.paint(flat(x, 42, 8.4, 10), i % 2 ? INK.cream : team, { tone: 0.2 });
    p.dot(INK.black, 0, Math.floor(x) + 3, 45, 2, 3);
  }
  p.paint(limb(5, 53, 1.6, 90, 53, 1.6), INK.leaf, { tone: 0.7 });
  // 총통
  for (const x of [18, 38, 58, 78]) p.paint(ellipse(x, 58, 3.4, 2.8), INK.iron, { tone: 0.6 }).dot(INK.black, -1, x - 1, 57, 3, 2);
  p.paint(limb(84, 57, 2.6, 94, 56, 2.2), INK.iron, { tone: 0.6 });
}

// 등에 쇠못을 꽂은 덮개를 씌우고 뱃머리에 용머리를 단 배
function turtle(p, team, general) {
  foam(p, 12, 82);
  pennant(p, team, 24, 6, 36, general ? 1.1 : 0.85);
  p.paint(curve([[8, 62], [84, 60], [84, 69], [74, 83], [66, 85], [22, 85], [13, 79]], { round: 0.6 }), INK.horse, { detail: planks });
  oars(p, 24, 70, 9);
  p.paint(flat(8, 53, 77, 12), INK.leather, { tone: 0.6, detail: posts(11) });
  for (const x of [18, 29, 40, 51, 62, 73]) p.paint(ellipse(x + 1, 59, 3.2, 2.8), INK.iron, { tone: 0.6 }).dot(INK.black, -1, x, 58, 3, 2);
  // 못은 덮개 뒤에서 솟아 나온 것처럼 먼저 그린다.
  for (let i = 0; i < 9; i += 1) {
    const x = 13 + i * 8;
    const y = 33 + ((i - 4) ** 2) * 0.85;
    p.paint(limb(x, y + 4, 1.5, x + (i - 4) * 0.6, y - 7, 0.6), INK.steel);
  }
  p.paint(curve([[5, 54], [10, 43], [22, 34], [46, 30], [68, 34], [80, 43], [87, 54]], { round: 0.8 }), INK.leaf, {
    tone: 0.2, detail: (x, y) => ((Math.floor(y / 6) % 2 ? x + 5 : x) % 10 < 1.2 || y % 6 < 1 ? -1.3 : 0.2),
  });
  for (const [x, y] of [[22, 42], [34, 38], [46, 40], [58, 38], [70, 43], [28, 48], [40, 47], [53, 47], [65, 49]]) p.paint(limb(x, y, 1.6, x, y - 6, 0.6), INK.steel, { tone: 0.6 });
  p.paint(limb(5, 54, 2, 87, 54, 2), team, { tone: 0.6 });
  // 용머리와 유황 연기
  p.paint(limb(82, 55, 5, 85, 42, 5), INK.bronze, { detail: (x, y) => (y % 5 < 1 ? -1 : 0) });
  p.paint(curve([[78, 34], [84, 30], [94, 35], [95, 41], [88, 42], [94, 45], [86, 48], [78, 44]]), INK.bronze, { tone: 0.6 });
  p.paint(limb(81, 32, 1.4, 76, 25, 0.8), INK.cream).paint(limb(85, 31, 1.4, 83, 24, 0.8), INK.cream);
  p.dot(INK.black, -1, 85, 35, 3, 3).dot(INK.cream, 4, 86, 35).line(INK.rome, 3, 88, 43, 93, 43, 1);
}

// 돛에 진영의 무늬를 그린 날렵한 왜선
function seki(p, team, general, hero, mark) {
  foam(p, 12, 80);
  p.paint(limb(44, 2, 1.7, 44, 58, 2), INK.leather, { tone: 0.5 });
  p.paint(curve([[25, 7], [44, 9], [63, 7], [66, 24], [62, 41], [44, 44], [26, 41], [23, 24]], { round: 0.6 }), INK.cream, { tone: 0.2, detail: (x) => (Math.floor(x - 25) % 13 < 1 ? -1.1 : 0.1) });
  p.paint(flat(26, 13, 37, 6), team, { tone: 0.3 });
  if (mark) mark(p, 44, 31);
  else p.paint(ellipse(44, 29, 7, 7), team, { tone: 0.4 }).paint(ellipse(44, 29, 3.4, 3.4), INK.cream, { tone: 0.6 });
  p.paint(limb(23, 7, 1.6, 65, 7, 1.6), INK.leather, { tone: 0.8 });
  if (general) pennant(p, team, 14, 16, 42, 0.8);
  for (const x of [24, 34, 56, 66]) p.paint(ellipse(x, 56, 3.4, 3.6), INK.skin, { tone: 0.5 }).paint(shape([[x, 47], [x + 6, 55], [x - 6, 55]], { round: 0.6 }), INK.black, { tone: 0.8 });
  p.paint(curve([[3, 58], [10, 64], [66, 66], [82, 60], [94, 43], [93, 56], [83, 74], [70, 83], [22, 84], [9, 76]], { round: 0.7 }), INK.leather, { tone: 0.3, detail: planks });
  p.paint(flat(12, 59, 62, 9), INK.stone, { tone: 0.4, detail: posts(8) });
  p.paint(limb(9, 69, 1.6, 78, 69, 1.6), team, { tone: 0.5 });
  oars(p, 20, 74, 7, 70);
}

// 갑판 위에 성처럼 누각을 올린 큰 왜선
function atake(p, team, general) {
  foam(p, 10, 86);
  for (const [x, y] of [[10, 18], [82, 18]]) {
    p.paint(limb(x, y, 1.3, x, y + 34, 1.3), INK.leather, { tone: 0.6 });
    p.paint(flat(x + 1, y + 1, 9, 21), team, { tone: 0.3, detail: (px, py) => (Math.floor(py - y) % 7 === 0 ? -0.9 : 0.1) }).paint(ellipse(x + 5.5, y + 8, 2.6, 2.6), INK.cream, { tone: 0.8 });
  }
  // 천수각
  p.paint(flat(34, 24, 28, 20), INK.cream, { tone: 0.2 });
  for (const x of [38, 46, 54]) p.dot(INK.black, 0, x, 30, 4, 6);
  roof(p, 48, 14, 10, 22, 11);
  if (general) {
    p.paint(flat(39, 6, 18, 9), INK.cream, { tone: 0.3 }).dot(INK.black, 0, 45, 9, 6, 4);
    roof(p, 48, -1, 5, 15, 8);
    for (const x of [41, 55]) p.paint(ellipse(x, -1, 2, 2.4), INK.bronze, { tone: 1 });
  }
  roof(p, 48, 35, 24, 38, 9);
  // 총구를 낸 벽
  p.paint(flat(12, 43, 72, 16), INK.stone, { tone: 0.5, detail: posts(12) });
  for (let x = 16; x < 82; x += 12) p.dot(INK.black, -1, x, 49, 5, 3).dot(INK.iron, 4, x + 4, 50, 4, 1);
  p.paint(flat(10, 57, 76, 6), team, { tone: 0.2, detail: (x) => (Math.floor(x) % 12 < 2 ? 1.6 : 0) });
  p.paint(curve([[4, 61], [88, 61], [94, 52], [94, 62], [86, 78], [76, 85], [18, 85], [8, 76]], { round: 0.7 }), INK.leather, { tone: 0.1, detail: planks });
  oars(p, 20, 78, 8, 71);
}

// 고물이 물고기 꼬리처럼 말려 올라간 지중해의 노선. 뱃머리에 눈을 그리고 청동 충각을 단다.
function galley(p, team, rows) {
  foam(p, 12, 84);
  p.paint(curve([[14, 62], [6, 54], [2, 40], [6, 26], [16, 20], [22, 26], [14, 32], [12, 44], [20, 54]]), INK.horse, { tone: 0.4, detail: planks });
  p.paint(curve([[8, 26], [18, 16], [26, 18], [18, 24]]), INK.bronze, { tone: 0.6 });
  p.paint(curve([[8, 58], [80, 58], [84, 46], [88, 47], [88, 66], [82, 78], [72, 84], [22, 84], [11, 76]], { round: 0.6 }), INK.horse, { detail: planks });
  for (let i = 0; i < rows; i += 1) oars(p, 22 + i * 3, 70, 8, 66 + i * 2);
  p.paint(limb(9, 60, 2.2, 84, 59, 2.2), team, { tone: 0.5 }).line(INK.bronze, 4, 12, 65, 82, 64, 1);
  // 눈과 충각
  p.paint(ellipse(81, 64, 4.6, 3.4), INK.cream, { tone: 1 }).paint(ellipse(82, 64, 2, 2), INK.black);
  p.paint(shape([[82, 72], [96, 76], [82, 81]], { round: 0.4 }), INK.bronze, { tone: 0.8 }).line(INK.bronze, 0, 83, 76, 92, 76, 1);
}

// 돛대에 가로로 단 네모돛
function squareSail(p, x, team, mark) {
  p.paint(limb(x, 2, 1.7, x, 58, 1.9), INK.leather, { tone: 0.5 }).paint(limb(x - 21, 6, 1.6, x + 21, 6, 1.6), INK.leather, { tone: 0.8 });
  p.paint(curve([[x - 20, 7], [x + 20, 7], [x + 23, 22], [x + 18, 37], [x, 40], [x - 18, 37], [x - 15, 22]], { round: 0.5 }), INK.cream, { tone: 0.2, detail: (px, py) => (Math.floor(px - x) % 10 === 0 || Math.floor(py) % 10 === 0 ? -0.8 : 0.1) });
  p.paint(limb(x - 19, 10, 2, x + 20, 10, 2), team, { tone: 0.5 });
  mark(p, x + 1, 24);
}

const star = (team) => (p, x, y) => {
  for (let i = 0; i < 4; i += 1) p.paint(ellipse(x, y, 1.8, 9, i * 45), team, { tone: 0.4, edge: false });
  p.paint(ellipse(x, y, 3.6, 3.6), INK.bronze, { tone: 0.9 });
};

function sailors(p, team, places) {
  for (const x of places) p.paint(ellipse(x, 54, 3.4, 3.6), INK.skin, { tone: 0.6 }).paint(ellipse(x, 51, 4, 3), INK.bronze, { tone: 0.6 }).paint(ellipse(x + 1, 59, 4.4, 4.4), team, { tone: 0.6 });
}

function trireme(p, team, general, hero) {
  if (hero) flagship(p, hero, team);
  else squareSail(p, 45, team, star(team));
  if (general && !hero) pennant(p, team, 80, 14, 40, 0.9);
  sailors(p, team, hero ? [22, 74] : [26, 58, 70]);
  galley(p, team, 2);
}

// 갑판에 나무 탑과 쇠뇌를 올린 큰 노선
function quinquereme(p, team, general, hero) {
  if (hero) flagship(p, hero, team);
  else {
    squareSail(p, 31, team, disc(team));
    p.paint(flat(56, 24, 20, 32), INK.leather, { tone: 0.5, detail: planks });
    for (const x of [55, 63, 71]) p.paint(flat(x, 18, 6, 8), INK.leather, { tone: 0.7 });
    p.paint(flat(56, 30, 20, 4), team, { tone: 0.5 }).dot(INK.black, 0, 63, 40, 5, 7);
    p.paint(limb(60, 17, 1.8, 82, 11, 1.4), INK.leather, { tone: 0.8 }).paint(limb(68, 7, 1.6, 73, 22, 1.6), INK.bronze, { tone: 0.6 });
  }
  if (general && !hero) pennant(p, team, 84, 20, 34, 0.9);
  sailors(p, team, hero ? [20, 74] : [22, 46]);
  galley(p, team, 3);
  for (let x = 16; x < 78; x += 10) p.paint(ellipse(x, 59, 4.6, 4.6), INK.bronze, { tone: 0.2 }).paint(ellipse(x, 59, 3, 3), team, { tone: 0.5 });
}

// 갑판 위에 난간을 두른 누각을 올린 고려의 큰 배. 『고려사』의 "누각을 올려 말을 달릴 만했다"는 배를 본떴다.
function nuseon(p, team, general, hero) {
  if (team === INK.chenhan && !hero) {
    towerShip(p, team, general, { foam, oars, pennant, flat, planks });
    return;
  }
  foam(p, 8, 88);
  if (hero) flagship(p, hero, team);
  else {
    sail(p, 20, 4, 24, 32, team);
    if (general) pennant(p, team, 88, 0, 44, 0.9);
    p.paint(flat(42, 22, 34, 24), INK.cream, { tone: 0.1, detail: posts(8) });
    for (const x of [46, 55, 64]) p.dot(INK.black, 0, x, 29, 5, 7);
    p.paint(flat(39, 39, 40, 3), INK.rome, { tone: 0.5 });
    roof(p, 59, 10, 14, 26, 12);
    if (general) for (const x of [46, 72]) p.paint(ellipse(x, 10, 2, 2.4), INK.bronze, { tone: 1 });
  }
  // 아래층의 활 쏘는 자리
  p.paint(flat(9, 46, 78, 15), INK.leather, { tone: 0.6, detail: posts(13) });
  for (let x = 12; x < 82; x += 13) p.dot(INK.black, 0, x + 2, 50, 7, 5).paint(ellipse(x + 5.5, 53, 2.8, 3), INK.skin, { tone: 0.6, clip: (px, py) => py < 55 });
  for (const y of [45, 60]) p.paint(limb(7, y, 1.8, 89, y, 1.8), y < 50 ? INK.rome : team, { tone: 0.6 });
  p.paint(curve([[2, 56], [9, 62], [86, 61], [95, 52], [93, 66], [84, 80], [74, 85], [20, 85], [9, 79]], { round: 0.6 }), INK.horse, { tone: 0.2, detail: planks });
  p.paint(ellipse(86, 66, 4, 3.4), INK.cream, { tone: 1 }).paint(ellipse(87, 66, 1.8, 2), INK.black);
  oars(p, 22, 72, 10, 71);
}

// 돛 하나를 달고 노를 저어 빠르게 다가가는 작은 배
function kwaeseon(p, team, general, hero) {
  foam(p, 16, 80);
  if (hero) {
    flagship(p, hero, team);
    p.paint(flat(36, 44, 34, 22), INK.leather, { tone: 0.5, detail: posts(8) }).paint(limb(35, 45, 1.8, 71, 45, 1.8), INK.rome, { tone: 0.6 });
  }
  else {
    p.paint(limb(42, 4, 1.6, 42, 62, 1.8), INK.leather, { tone: 0.5 });
    p.paint(curve([[43, 7], [58, 12], [70, 26], [74, 42], [58, 46], [43, 45]], { round: 0.4 }), team, { tone: 0.3, detail: (x, y) => (Math.floor(y + (x - 43) * 0.25) % 8 === 0 ? -1.1 : 0.1) });
    p.paint(curve([[41, 14], [30, 24], [24, 42], [41, 45]], { round: 0.4 }), INK.cream, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : 0.1) });
    if (general) pennant(p, INK.black, 16, 20, 38, 0.8);
  }
  for (const x of hero ? [20, 76] : [22, 34, 52, 66]) p.paint(ellipse(x, 57, 3.4, 3.6), INK.skin, { tone: 0.5 }).paint(ellipse(x, 54, 4.2, 2.6), INK.cream, { tone: 0.4 }).paint(limb(x + 6, 46, 0.9, x + 4, 64, 0.9), INK.leather, { tone: 0.8 });
  p.paint(curve([[2, 54], [12, 64], [74, 65], [94, 48], [90, 62], [78, 76], [64, 84], [26, 84], [12, 76]], { round: 0.7 }), INK.leather, { tone: 0.2, detail: planks });
  p.paint(limb(12, 67, 1.8, 80, 65, 1.8), team, { tone: 0.6 });
  oars(p, 24, 68, 8, 70);
}

// 누각과 뱃전을 쇠판으로 두르고 뱃머리에 대포를 낸 오다의 큰 배. 생김새는 기록이 짧아 게임용 각색이다.
function tekko(p, team, general, hero) {
  const plates = (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + (Math.floor(y / 8) % 2) * 7) % 14 === 0 ? -1.3 : Math.floor(x) % 7 === 3 && Math.floor(y) % 8 === 4 ? 1.6 : 0.1);
  foam(p, 6, 90);
  if (hero) flagship(p, hero, team);
  else {
    p.paint(flat(32, 22, 32, 22), INK.iron, { tone: 0.7, detail: plates });
    for (const x of [37, 46, 55]) p.dot(INK.black, -1, x, 29, 5, 6);
    roof(p, 48, 9, 13, 26, 12);
    if (general) for (const x of [34, 62]) p.paint(ellipse(x, 9, 2, 2.4), INK.bronze, { tone: 1 });
    for (const x of [12, 84]) p.paint(limb(x, 10, 1.3, x, 46, 1.3), INK.leather, { tone: 0.6 }).paint(flat(x - 9, 11, 9, 22), team, { tone: 0.4 }).paint(ellipse(x - 4.5, 18, 2.8, 2.8), INK.black, { tone: 0.8 });
  }
  p.paint(flat(8, 42, 80, 20), INK.iron, { tone: 0.4, detail: plates });
  for (let x = 14; x < 78; x += 13) p.dot(INK.black, -1, x, 48, 6, 4).dot(INK.steel, 4, x + 4, 49, 5, 1);
  p.paint(limb(6, 42, 1.8, 90, 42, 1.8), team, { tone: 0.7 });
  p.paint(curve([[2, 60], [88, 60], [95, 52], [94, 64], [86, 78], [76, 85], [18, 85], [7, 77]], { round: 0.7 }), INK.iron, { tone: -0.2, detail: plates });
  oars(p, 20, 74, 9, 70);
  for (const y of [53, 58]) p.paint(limb(78, y, 3, 94, y - 1, 2.6), INK.bronze, { tone: 0.5 }).dot(INK.black, -1, 93, y - 2, 2, 3);
}

// 18세기의 돛배. decks는 대포를 실은 층의 수, 돛대는 셋이고 가로돛을 층층이 단다.
function tallship(p, team, general, hero, { decks, mark }) {
  const top = decks > 1 ? 58 : 62;
  foam(p, 8, 88);
  // 뱃머리의 비낀 돛대와 세모돛
  p.paint(limb(82, top + 2, 2, 97, top - 13, 1.4), INK.leather, { tone: 0.7 });
  const canvas = (x, y, w, h, tone) => p.paint(curve([[x - w / 2, y], [x + w / 2, y], [x + w / 2 + 3, y + h * 0.55], [x + w / 2 - 1, y + h], [x, y + h - 2], [x - w / 2 + 1, y + h], [x - w / 2 + 2, y + h * 0.5]], { round: 0.35 }), INK.cream, { tone, detail: (px) => (Math.floor(px - x + 50) % 8 === 0 ? -0.7 : 0.1) });
  const masts = hero ? [[17, 17, 0.8]] : [[17, 17, 0.8], [42, 9, 1.05], [69, 14, 0.95]];
  if (!hero) p.paint(shape([[74, 16], [95, top - 12], [76, top - 8]], { round: 0.2 }), INK.cream, { tone: 0.6 });
  for (const [x, y, size] of masts) {
    const low = top - y - 27;
    p.paint(limb(x, y - 5, 1.5, x, top + 4, 2), INK.leather, { tone: 0.5 });
    canvas(x, y, 15 * size, 11, 0.6);
    canvas(x, y + 13, 21 * size, 12, 0.4);
    canvas(x, y + 27, 25 * size, low - 5, 0.2);
    // 큰 돛에 두른 진영의 색
    p.paint(limb(x - 9 * size, y + 17, 1.7, x + 9 * size, y + 17, 1.7), team, { tone: 0.6, edge: false });
    for (const [dy, w] of [[0, 9], [13, 12], [27, 14]]) p.line(INK.leather, 1, Math.round(x - w * size), Math.round(y + dy), Math.round(x + w * size), Math.round(y + dy), 1);
  }
  if (mark) mark(p, 43, 28);
  if (hero) {
    // 주인공이 올라선 뒷갑판
    p.paint(flat(37, 43, 32, 24), INK.horse, { tone: 0.6, detail: planks }).paint(limb(36, 52, 1.6, 70, 52, 1.6), INK.bronze, { tone: 0.8 });
    flagship(p, hero, team);
  } else {
    // 돛대 끝의 긴 깃발. 장수의 배는 셋을 다 올린다.
    for (const [x, y] of general ? [[17, 11], [42, 3], [69, 8]] : [[42, 3]]) p.paint(curve([[x, y - 1], [x - 9, y - 2], [x - 18, y + 1], [x - 10, y + 3], [x, y + 5]]), team, { tone: 0.8 });
  }
  p.paint(limb(6, top - 24, 1.3, 9, top + 2, 1.5), INK.leather, { tone: 0.7 }).paint(shape([[6, top - 25], [22, top - 23], [21, top - 11], [7, top - 12]], { round: 0.2 }), team, { tone: 0.8 });
  // 선체와 대포를 낸 노란 띠
  p.paint(curve([[2, top - 5], [12, top - 3], [30, top + 1], [70, top + 1], [88, top - 3], [90, top + 6], [82, 80], [74, 86], [16, 86], [8, 78]], { round: 0.5 }), INK.horse, { tone: 0.1, detail: planks });
  p.paint(curve([[4, top - 2], [14, top], [32, top + 3], [70, top + 3], [88, top]]), team, { tone: 0.7 }).paint(limb(14, top + 1, 1.8, 86, top + 1.4, 1.8), team, { tone: 0.8 });
  for (let row = 0; row < decks; row += 1) {
    const y = top + 7 + row * 9;
    p.paint(limb(6, y, 3, 84, y, 3), INK.bronze, { tone: 0.4, edge: false });
    for (let x = 12; x < 84; x += 9) p.dot(INK.black, -1, x, y - 2, 4, 4);
  }
  p.paint(limb(3, top - 4, 1.6, 13, top - 2, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(89, top, 3, 4), INK.bronze, { tone: 1 });
}
const frigate = (p, team, general, hero, mark) => tallship(p, team, general, hero, { decks: 1, mark });
const liner = (p, team, general, hero) => tallship(p, team, general, hero, { decks: 2 });
const COLONIAL = new Set([INK.continental, INK.crown, INK.hessian, INK.loyalist, INK.newfrance, INK.nations, INK.britain, INK.france, INK.spain, INK.denmark]);

// 노를 젓는 무장 보트. 뱃머리에 대포 한 문을 싣고, 낮은 돛대에 비스듬한 돛을 단다.
function gunboat(p, team, general, hero) {
  foam(p, 10, 86);
  if (hero) flagship(p, hero, team, 13);
  else {
    p.paint(limb(38, 8, 1.6, 40, 62, 1.9), INK.leather, { tone: 0.6 }).paint(limb(18, 24, 1.5, 62, 8, 1.3), INK.leather, { tone: 0.9 });
    p.paint(curve([[19, 25], [40, 17], [61, 10], [65, 30], [58, 46], [40, 49], [24, 46], [21, 36]], { round: 0.4 }), INK.cream, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(limb(22, 40, 2, 61, 38, 2), team, { tone: 0.6, edge: false });
    p.paint(curve([[38, 6], [28, 4], [general ? 14 : 20, 7], [28, 10], [38, 12]]), team, { tone: 0.8 });
    for (const x of general ? [16, 27, 52, 63] : [18, 52, 63]) {
      p.paint(ellipse(x, 61, 4.6, 4.6), team, { tone: 0.5 }).paint(ellipse(x, 54, 3.8, 4), INK.skin, { tone: 0.6 }).paint(ellipse(x, 51, 4.6, 2.8), INK.black, { tone: 1 });
    }
  }
  // 주인공이 타면 깃대가 뱃전까지 내려온다
  if (hero) p.paint(limb(83, 44, 1.8, 83, 62, 1.8), INK.leather, { tone: 0.8 });
  p.paint(limb(72, 60, 3.4, 90, 55, 2.8), INK.bronze, { tone: 0.7 }).dot(INK.black, -1, 90, 54, 2, 3);
  p.paint(curve([[3, 58], [12, 63], [72, 65], [93, 60], [91, 69], [80, 80], [66, 85], [24, 85], [10, 77]], { round: 0.7 }), INK.horse, { tone: 0.2, detail: planks });
  p.paint(limb(8, 65, 1.9, 86, 66, 1.9), team, { tone: 0.7 });
  oars(p, 24, 74, 10, 71);
}

// 크메르와 참파의 싸움배. 주인공이 타면 뱃전 가운데에 대장 자리를 놓는다.
const war = (p, team, general, hero, mark) => canoe(p, team, general && !hero, () => (hero ? flagship(p, hero, team, 5) : boarders(p, team, general, mark)));
// 버마와 시암의 긴 싸움배
const goldwar = (p, team, general, hero, mark) => hlaw(p, team, general && !hero, () => (hero ? flagship(p, hero, team, 5) : crew(p, team, general, mark)));
// 호수의 통나무배
const lakewar = (p, team, general, hero, mark) => dugout(p, team, () => (hero ? flagship(p, hero, team, 5) : crewOf(p, team, general, mark)));
const riverine = (usual) => (p, team, general, hero) => (BAYON.has(team) ? war : SUVANNA.has(team) ? goldwar : isAztec(team) ? lakewar : usual)(p, team, general, hero);

// 책략가와 치료사는 전국시대에는 세키부네, 18세기 아메리카에서는 프리깃, 바이욘의 두 나라는 긴 싸움배, 다른 곳에서는 판옥선을 탄다.
const marked = (mark) => (p, team, general, hero) => (BAYON.has(team) ? war : SUVANNA.has(team) ? goldwar : isAztec(team) ? lakewar : SENGOKU.has(team) ? seki : COLONIAL.has(team) ? frigate : panok)(p, team, general, hero, mark);

export const SHIPS = {
  frigate,
  liner,
  gunboat,
  tekko,
  nuseon,
  kwaeseon: riverine(kwaeseon),
  trireme,
  quinquereme,
  panok,
  turtle,
  seki,
  atake,
  strategist: marked(flame),
  healer: marked(herb),
};
