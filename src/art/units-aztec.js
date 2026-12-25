import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, cape, face } from './unit-parts.js';

// 이츠코아틀 편의 군사들. 흑요석 날을 박은 나무칼, 누빈 무명 갑옷, 깃을 드리운 둥근 방패, 독수리와 재규어의 투구, 등에 지는 깃 장식은
// 사아군의 책에 적힌 차림을 따랐고, 진영마다 다른 쓰개는 게임용 각색이다. 이 땅에는 말이 없어 기병 자리는 따로 그리지 않는다.
const MEXICAN = new Set([INK.mexica, INK.tepanec, INK.acolhua, INK.xochimilca, INK.cuitlahuaca, INK.tlalhuica, INK.chalca]);
export const isAztec = (team) => MEXICAN.has(team);

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
export const quilt = (x, y) => (mod(x + y, 7) === 0 || mod(x - y, 7) === 0 ? -1 : 0.3);
export const barbs = (x, y) => (mod(x + y, 4) === 0 ? -0.9 : 0.3);
const downy = (x, y) => (mod(y + Math.abs(mod(x, 8) - 4), 6) < 1.4 ? -1.2 : 0.4);
const spots = (x, y) => (Math.hypot(mod(x + mod(y / 7, 2) * 4, 8) - 3.5, mod(y, 7) - 3) < 1.9 ? -2.6 : 0.3);
export const plume = (p, x, y, turn, ink, long = 11, wide = 3.2) => p.paint(ellipse(x, y, wide, long, turn), ink, { tone: 0.8, detail: barbs });
const S = INK.skin;

// 정수리에 묶어 세운 머리
function topknot(p, tie) {
  p.paint(curve([[27, 32], [26, 18], [35, 9], [50, 7], [64, 12], [70, 25], [54, 24], [40, 28], [37, 44], [29, 42]]), INK.hair, { tone: 0.5, detail: (x) => (mod(x + 40, 5) === 0 ? 0.9 : 0) });
  p.paint(curve([[36, 11], [34, 3], [42, 0], [52, 1], [56, 8], [46, 11]]), INK.hair, { tone: 0.8 }).paint(limb(37, 10, 2.2, 55, 8.6, 2.2), tie, { tone: 0.9 });
}
export const earspool = (p, ink = INK.bronze) => p.paint(ellipse(34, 42, 4, 4.4), ink, { tone: 1.2 }).paint(ellipse(34, 42, 1.7, 2), INK.black, { tone: 0.4 });

// 멕시카: 병사는 묶어 세운 머리, 장수는 부리를 벌린 독수리의 투구
function mexica(p, team, general) {
  if (!general) { topknot(p, INK.rome); p.paint(limb(28, 27, 2.4, 70, 24, 2.4), team, { tone: 0.9 }); earspool(p, INK.snow); return; }
  for (const [x, y, turn, ink] of [[25, 20, -62, INK.leaf], [28, 12, -44, team], [35, 7, -26, INK.leaf]]) plume(p, x, y, turn, ink, 11);
  p.paint(curve([[28, 38], [25, 22], [32, 10], [46, 4], [60, 6], [70, 14], [70, 22], [54, 22], [41, 27], [37, 42], [31, 46]]), INK.snow, { tone: 0.6, detail: downy });
  // 부리와 눈
  p.paint(curve([[62, 9], [74, 9], [85, 16], [87, 27], [80, 22], [70, 21], [60, 20]]), INK.yellow, { tone: 0.9 }).line(INK.leather, 1, 66, 16, 80, 18, 1.4);
  p.paint(ellipse(60, 12, 3.2, 3), INK.yellow, { tone: 1.4 }).paint(ellipse(60.6, 12, 1.4, 1.6), INK.black, { tone: -0.6 });
  p.paint(curve([[42, 44], [50, 49], [64, 47], [72, 42], [66, 53], [52, 55], [42, 51]]), INK.yellow, { tone: 0.4 });
  earspool(p);
}
// 테파넥: 이마에 흰 끈, 얼굴에 붉은 줄. 장수는 금빛 고깔에 붉은 깃
function tepanec(p, team, general) {
  topknot(p, team);
  p.paint(limb(28, 27, 2.6, 70, 24, 2.6), INK.cream, { tone: 0.8, detail: (x) => (mod(x, 6) < 2 ? -1.4 : 0.3) });
  if (general) {
    for (const [x, turn] of [[34, -34], [41, -14], [61, 26]]) plume(p, x, 9, turn, team, 9);
    p.paint(shape([[32, 25], [47, -1], [55, -1], [68, 22], [50, 21]], { round: 0.5 }), INK.bronze, { tone: 0.8, detail: (x, y) => (mod(y, 7) < 1.6 ? -1.3 : 0.3) }).paint(limb(31, 26, 2.8, 70, 23, 2.8), team, { tone: 1 });
    p.paint(ellipse(52, 23, 4, 4), INK.mexica, { tone: 1 });
  }
  for (const y of [38, 41.5]) p.line(team, 3, 46, y + 0.6, 64, y - 0.8, 1.4);
  earspool(p, INK.bronze);
}
// 아콜우아: 땋아 감은 머리에 노란 끈. 장수는 재규어의 투구
function acolhua(p, team, general) {
  if (!general) { topknot(p, INK.yellow); for (const y of [27, 22]) p.paint(limb(28, y, 1.9, 70, y - 3, 1.9), y === 27 ? team : INK.yellow, { tone: 0.8 }); earspool(p, team); return; }
  for (const [x, turn] of [[28, -46], [36, -22]]) plume(p, x, 10, turn, INK.leaf, 10);
  for (const [x, y] of [[36, 6], [59, 4]]) p.paint(ellipse(x, y, 5.4, 5.6), INK.bamboo, { tone: 0.4 }).paint(ellipse(x + 0.4, y + 1, 2.6, 3), INK.jujube, { tone: 0.3 });
  p.paint(curve([[28, 40], [25, 22], [33, 9], [48, 5], [64, 8], [76, 15], [76, 21], [58, 22], [42, 26], [37, 42], [31, 46]]), INK.bamboo, { tone: 0.6, detail: spots });
  p.paint(curve([[62, 11], [74, 12], [80, 17], [77, 22], [64, 21]]), INK.cream, { tone: 0.6 }).paint(ellipse(78, 15, 3, 2.4), INK.black, { tone: 0.4 }).paint(ellipse(61, 11, 3.2, 2.6), INK.leaf, { tone: 1.3 }).paint(ellipse(61.6, 11, 1.2, 2.2), INK.black, { tone: -0.6 });
  for (const x of [65, 73]) p.paint(shape([[x - 2, 21], [x + 2, 21], [x, 27]], { round: 0.2 }), INK.snow, { tone: 1.2 });
}
export const blossom = (p, x, y, r, ink) => { for (let k = 0; k < 5; k += 1) { const a = (k / 5) * Math.PI * 2 - 1.5; p.paint(ellipse(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.62, r * 0.62), ink, { tone: 0.9 }); } p.paint(ellipse(x, y, r * 0.5, r * 0.5), INK.yellow, { tone: 1.3 }); };
// 소치밀코: 꽃을 꿴 머리띠. 장수는 부채꼴 깃을 더한다
function xochimilca(p, team, general) {
  if (general) for (const [x, y, turn] of [[24, 18, -66], [28, 10, -44], [37, 5, -22], [48, 4, 0], [59, 5, 22]]) plume(p, x, y + 2, turn, mod(x, 2) ? INK.leaf : team, 9, 3.6);
  topknot(p, INK.leaf);
  p.paint(limb(28, 27, 2.2, 70, 24, 2.2), INK.leaf, { tone: 0.7 });
  for (const [x, y] of general ? [[31, 26], [41, 24], [52, 22], [63, 23]] : [[36, 25], [57, 23]]) blossom(p, x, y, general ? 5.4 : 4.6, mod(x, 2) ? team : INK.snow);
  earspool(p, INK.leaf);
}
// 쿠이틀라우악: 갈대를 엮은 챙 모자. 장수는 왜가리의 흰 깃
function cuitlahuaca(p, team, general) {
  topknot(p, team);
  if (general) for (const [x, y, turn] of [[27, 12, -50], [35, 7, -28], [44, 5, -8]]) plume(p, x, y, turn, INK.snow, 10, 2.8);
  p.paint(curve([[30, 24], [36, 11], [50, 7], [62, 11], [68, 22], [50, 21]]), INK.bamboo, { tone: 0.5, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.8 : 0.4) });
  p.paint(curve([[18, 29], [30, 23], [50, 20], [70, 20], [82, 25], [66, 27], [48, 27], [32, 31]]), INK.bamboo, { tone: 0.7, detail: (x) => (mod(x, 5) === 0 ? -1.1 : 0.2) }).paint(limb(32, 24, 2, 68, 20.6, 2), team, { tone: 0.9 });
  earspool(p, INK.snow);
}
// 틀랄우이카: 흰 무명으로 만든 높은 고깔과 앵무새의 깃
function tlalhuica(p, team, general) {
  if (general) for (const [x, y, turn, ink] of [[28, 13, -48, INK.leaf], [35, 8, -28, INK.yellow], [64, 9, 30, INK.leaf]]) plume(p, x, y, turn, ink, 10);
  topknot(p, team);
  p.paint(shape([[29, 27], [38, 5], [58, 2], [70, 24], [50, 22]], { round: 0.7 }), INK.snow, { tone: 0.6, detail: (x, y) => (mod(y + x * 0.2, 6) < 1.4 ? -1 : 0.2) }).paint(limb(29, 27, 2.6, 71, 23.6, 2.6), team, { tone: 0.9, detail: (x) => (mod(x, 5) < 2 ? -1 : 0.3) });
  if (general) p.paint(ellipse(52, 13, 5, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(52, 13, 2.2, 2.2), team, { tone: 0.9 });
  earspool(p);
}
const HATS = new Map([[INK.mexica, mexica], [INK.tepanec, tepanec], [INK.acolhua, acolhua], [INK.xochimilca, xochimilca], [INK.cuitlahuaca, cuitlahuaca], [INK.tlalhuica, tlalhuica], [INK.chalca, tepanec]]);
export const aztecHat = (p, team, general) => HATS.get(team)(p, team, general);

export function shanks(p) {
  for (const [x, tone] of [[40, -0.5], [56, 0]]) {
    p.paint(limb(x, 70, 5.4, x + (x > 48 ? 1 : -1), 80, 4.2), S, { tone });
    p.paint(ellipse(x + 2, 84, 7.4, 2.8), INK.leather, { tone: tone + 0.4 }).paint(limb(x - 3, 80, 1.4, x + 5, 80, 1.4), INK.rome, { tone: 0.8 });
  }
}
// 누빈 무명 갑옷에 허리천. 장수는 깃을 촘촘히 꿰맨 웃옷과 깃 치마
export function vest(p, team, general) {
  if (general) {
    p.paint(curve([[33, 64], [63, 64], [69, 78], [59, 81], [48, 79], [37, 81], [27, 78]]), INK.yellow, { tone: 0.5, detail: downy });
    p.paint(curve([[36, 47], [60, 47], [65, 58], [66, 69], [48, 72], [30, 69], [32, 57]]), team, { tone: 0.4, detail: downy });
    p.paint(curve([[36, 47], [60, 47], [57, 53], [48, 57], [40, 53]]), INK.mexica, { tone: 0.8, detail: (x, y) => (mod(x + y, 3) === 0 ? -1.2 : 0.4) });
    for (const x of [41, 48, 55]) p.paint(ellipse(x, 57 + (x === 48 ? 2 : 0), 2, 2.4), INK.bronze, { tone: 1.3 });
  } else {
    p.paint(curve([[36, 47], [60, 47], [65, 58], [67, 74], [48, 77], [29, 74], [32, 57]]), INK.cream, { tone: 0.5, detail: quilt });
    p.paint(limb(37, 48, 2.6, 59, 48, 2.6), team, { tone: 0.6 });
  }
  p.paint(limb(31, 67, 2.4, 65, 67, 2.4), general ? INK.bronze : team, { tone: 0.8 }).paint(curve([[43, 66], [53, 66], [54, 83], [48, 85], [42, 83]]), general ? INK.snow : team, { tone: 0.7, detail: (x, y) => (mod(y, 5) < 1.4 ? -1.2 : 0.2) });
}
// 깃을 드리운 둥근 방패. 층계 무늬는 진영의 빛깔로 물들였다.
export function chimalli(p, team, x, y, s = 1, mark = null) {
  for (let k = -3; k <= 3; k += 1) p.paint(ellipse(x + k * 3.5 * s, y + (15 - Math.abs(k) * 0.8) * s, 2 * s, 5.4 * s, -k * 3), k % 2 ? team : INK.cream, { tone: 0.6, detail: barbs });
  p.paint(ellipse(x, y, 13 * s, 13 * s), INK.bronze, { tone: 0.7 }).paint(ellipse(x, y, 11 * s, 11 * s), INK.cream, { tone: 0.6 });
  if (mark) { mark(p, x, y, s); return; }
  const at = (a, b) => [x + a * s, y + b * s];
  p.paint(shape([at(-9, 5), at(-9, 0), at(-4.6, 0), at(-4.6, -4.4), at(0, -4.4), at(0, -8.6), at(5, -8.6), at(8.8, -4), at(4.6, 0), at(4.6, 4.4), at(0, 4.4), at(0, 8.8), at(-5, 8.8)], { round: 0 }), team, { tone: 0.6 });
}
// 양 날에 흑요석 조각을 박은 나무칼(마쿠아우이틀)
export function macuahuitl(p, x1, y1, x2, y2, size = 1) {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  const at = (a, b) => [x1 + ux * a - uy * b, y1 + uy * a + ux * b];
  const [from, half] = [long * 0.34, 4.6 * size];
  for (let a = from + 2.4; a < long - 1; a += 5.2 * size) for (const side of [-1, 1]) p.paint(shape([at(a - 2.2 * size, side * half * 0.7), at(a - 1.6 * size, side * half * 1.75), at(a + 1.6 * size, side * half * 1.75), at(a + 2.2 * size, side * half * 0.7)], { round: 0 }), INK.night, { tone: 1.4 });
  p.paint(limb(x1, y1, 2.2 * size, ...at(from, 0), 2.4 * size), INK.leather, { tone: 0.6 });
  p.paint(shape([at(from - 1, -half * 0.8), at(long, -half), at(long + 2, 0), at(long, half), at(from - 1, half * 0.8)], { round: 0.2 }), INK.bamboo, { tone: 0.5, detail: (x, y) => (mod(x * 0.5 + y, 6) === 0 ? -0.8 : 0.2) });
}
const topil = (p, x1, y1, x2, y2, general) => {
  p.paint(limb(x1, y1, 1.9, x2, y2, 1.7), INK.horse, { tone: 0.8 });
  const turn = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  p.paint(ellipse(x2, y2, 12, 5.6, turn), INK.night, { tone: 1.3, detail: (x) => (mod(x, 4) === 0 ? 0.8 : -0.4) }).paint(ellipse(x2, y2, 8.6, 3, turn), general ? INK.bronze : INK.bamboo, { tone: 0.7 });
};
const backPlumes = (p, team) => { for (const [x, y, turn, ink] of [[17, 42, -52, team], [14, 52, -70, INK.leaf], [24, 34, -36, INK.leaf]]) plume(p, x, y, turn, ink, 14, 3.8); };

function infantry(p, team, general) {
  if (general) backPlumes(p, team);
  shanks(p);
  vest(p, team, general);
  macuahuitl(p, 73, 66, 85, 23, general ? 1.1 : 0.95);
  face(p);
  aztecHat(p, team, general);
  arm(p, S, [62, 53], [76, 58]);
  chimalli(p, team, 27, 61);
}
function spear(p, team, general) {
  if (general) backPlumes(p, team);
  shanks(p);
  vest(p, team, general);
  face(p);
  aztecHat(p, team, general);
  topil(p, 3, 76, 86, 27, general);
  chimalli(p, team, 32, 62, 0.92);
  arm(p, S, [61, 53], [69, 38]);
}
// 활에 화살을 메겨 겨눈 사람
function archer(p, team, general) {
  if (general) cape(p, team);
  p.paint(shape([[20, 44], [31, 41], [37, 66], [27, 70]], { round: 0.5 }), INK.leather, { tone: 0.6, detail: quilt });
  for (const [x, y] of [[20, 38], [25, 36], [30, 35]]) p.line(INK.bamboo, 3, x + 3, y + 12, x, y, 1.4).paint(ellipse(x, y, 1.8, 4, -12), x === 25 ? INK.snow : team, { tone: 0.9 });
  shanks(p);
  vest(p, team, general);
  face(p);
  aztecHat(p, team, general);
  p.line(INK.cream, 3, 76, 26, 60, 54, 1).line(INK.cream, 3, 60, 54, 82, 80, 1);
  p.paint(curve([[74, 25], [82, 30], [90, 42], [92, 55], [89, 68], [81, 81], [78, 80], [85, 67], [87, 55], [85, 43], [78, 32]]), general ? INK.bronze : INK.horse, { tone: 0.8 });
  p.line(INK.bamboo, 4, 58, 54, 95, 52, 1.6).paint(shape([[93, 47], [99, 52], [93, 57]], { round: 0.2 }), INK.night, { tone: 1.4 });
  p.paint(limb(37, 53, 5.6, 48, 60, 4.6), S, { tone: -0.2 }).paint(limb(48, 60, 4.6, 59, 55, 4), S, { tone: 0.3 }).paint(ellipse(60, 54, 4.2, 4), S, { tone: 0.6 });
  p.paint(limb(62, 52, 5.2, 85, 53, 4), S, { tone: 0.2 }).paint(ellipse(87, 53, 4.2, 4.2), S, { tone: 0.6 });
}
const gown = (p, ink, trim) => {
  p.paint(ellipse(41, 84, 7, 2.8), INK.leather).paint(ellipse(56, 84, 7, 2.8), INK.leather, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [68, 62], [71, 80], [58, 82], [48, 80], [38, 82], [25, 80], [29, 62]]), ink, { tone: 0.3, detail: (x) => (mod(x, 8) === 0 ? -1 : 0.2) });
  p.paint(limb(27, 77, 2.8, 70, 77, 2.8), trim, { tone: 0.7, detail: (x) => (mod(x, 6) < 3 ? -1.6 : 0.4) }).paint(curve([[36, 47], [60, 47], [54, 60], [40, 58]]), trim, { tone: 0.6 });
};
// 손잡이가 긴 향로에 송진을 태우는 사제. 얼굴에 검은 칠을 하고 머리를 길게 늘였다.
function strategist(p, team, general) {
  gown(p, INK.night, team);
  p.paint(curve([[29, 24], [22, 40], [21, 62], [30, 66], [37, 50], [38, 30]]), INK.hair, { tone: 0.4, detail: (x) => (mod(x, 4) === 0 ? 0.9 : 0) });
  face(p);
  p.paint(limb(46, 40, 2, 64, 38, 2), INK.black, { tone: 0.8, edge: false });
  aztecHat(p, team, general);
  p.paint(limb(60, 66, 2.2, 88, 54, 2), INK.terracotta, { tone: 0.8 }).paint(curve([[80, 50], [96, 45], [96, 53], [89, 59], [82, 57]]), INK.terracotta, { tone: 0.6 }).paint(curve([[84, 48], [87, 40], [91, 43], [94, 46]]), INK.dawn, { tone: 1.2 });
  for (const [x, y, r] of [[89, 34, 4.6], [84, 25, 5.4], [90, 16, 4.4]]) p.paint(ellipse(x, y, r, r * 0.8), INK.silver, { tone: 1, edge: false });
  arm(p, INK.night, [62, 52], [75, 60]);
  p.paint(limb(37, 53, 5, 33, 66, 4.2), INK.night, { tone: 0.2 }).paint(shape([[24, 65], [41, 65], [39, 77], [26, 77]], { round: 0.3 }), INK.cream, { tone: 0.6 }).paint(shape([[27, 68], [38, 68], [32.5, 74]], { round: 0 }), team, { tone: 0.8 });
}
// 넓적한 선인장 잎과 약초 그릇을 든 사람
function healer(p, team, general) {
  gown(p, INK.snow, team);
  for (const side of [30, 65]) p.paint(limb(side, 28, 4.4, side - (side < 48 ? 4 : -3), 56, 3), INK.hair, { tone: 0.4, detail: (x, y) => (mod(y, 5) < 1.4 ? -1.2 : 0.4) });
  face(p);
  p.paint(curve([[27, 34], [26, 18], [38, 8], [56, 8], [67, 16], [70, 30], [60, 22], [48, 20], [36, 25]]), INK.hair, { tone: 0.5 });
  for (const [x, y] of [[33, 12], [58, 9]]) p.paint(ellipse(x, y, 6.4, 4.6, x < 48 ? -30 : 24), INK.hair, { tone: 0.8 }).paint(limb(x - 4, y + 3, 1.6, x + 4, y + 2, 1.6), general ? INK.bronze : team, { tone: 0.9 });
  p.paint(curve([[62, 60], [90, 60], [86, 73], [76, 77], [66, 73]]), INK.terracotta, { tone: 0.6, detail: (x, y) => (mod(y, 7) < 2 ? -1.6 : 0.2) });
  for (const [x, y, w, h, turn] of [[76, 48, 7, 11, 4], [67, 53, 4.6, 7, -34], [86, 52, 4.6, 7.4, 30]]) { p.paint(ellipse(x, y, w, h, turn), INK.leaf, { tone: 0.8 }); for (const [a, b] of [[-2, -4], [2, 0], [-2, 4]]) p.dot(INK.cream, 4, x + a, y + b, 1, 1); }
  p.paint(ellipse(77, 36, 3, 3), INK.rome, { tone: 1 });
  p.paint(limb(37, 54, 5, 62, 67, 4), INK.snow, { tone: 0 }).paint(ellipse(64, 68, 4, 3.8), S, { tone: 0.4 });
  arm(p, INK.snow, [62, 53], [86, 67]);
}
export const aztec = { infantry, spear, archer, strategist, healer };

// 통나무를 파낸 바닥 넓적한 배. 삿대와 노로 젓는다.
export function dugout(p, team, warriors) {
  for (let x = 6; x < 92; x += 7) p.paint(ellipse(x, 84 + (x % 3), 5, 2.4), INK.snow, { tone: 0.2, edge: false });
  warriors();
  for (let k = 0; k < 4; k += 1) {
    const x = 16 + k * 19;
    p.paint(ellipse(x, 67, 5.4, 6), S, { tone: 0 }).paint(ellipse(x + 0.6, 58, 4.6, 4.8), S, { tone: 0.6 }).paint(ellipse(x, 55, 5, 3.4), INK.hair, { tone: 0.8 }).paint(ellipse(x - 1, 51, 2.4, 2.4), INK.hair, { tone: 0.8 }).paint(limb(x - 4, 56, 1, x + 5, 55, 1), team, { tone: 1 });
    p.dot(INK.hair, -1, x + 2, 58, 1, 2);
  }
  p.paint(shape([[1, 64], [12, 65], [84, 65], [97, 62], [94, 74], [86, 83], [14, 83], [5, 75]], { round: 0.6 }), INK.leather, { tone: 0.4, detail: (x, y) => (mod(y + Math.sin(x * 0.12) * 2, 6) === 0 ? -1.2 : 0.1) });
  p.paint(limb(3, 66, 1.8, 95, 65, 1.8), team, { tone: 0.8, detail: (x) => (mod(x, 8) < 3 ? 1.6 : 0) });
  for (let x = 14; x < 90; x += 12) p.paint(shape([[x - 3, 74], [x, 70], [x + 3, 74], [x, 78]], { round: 0 }), x % 24 === 14 ? team : INK.cream, { tone: 0.7 });
  for (let k = 0; k < 4; k += 1) p.paint(limb(24 + k * 19, 66, 1.3, 16 + k * 19, 81, 1.3), INK.bamboo, { tone: 0.8 }).paint(ellipse(15 + k * 19, 83, 2.6, 3.8, 24), INK.bamboo, { tone: 1 });
}
// 배 위에 선 사람들. mark를 주면 책략가와 치료사의 표시를 깃발에 그린다.
export function crewOf(p, team, general, mark) {
  const { scale, dx, dy } = p;
  const stand = (x, y, s, boss) => {
    Object.assign(p, { scale: scale * s, dx: dx + x * scale, dy: dy + y * scale });
    vest(p, team, boss);
    macuahuitl(p, 73, 66, 85, 23);
    face(p);
    aztecHat(p, team, boss);
    arm(p, S, [62, 53], [76, 58]);
    chimalli(p, team, 27, 61);
    Object.assign(p, { scale, dx, dy });
  };
  if (mark) {
    p.paint(limb(24, 6, 1.4, 24, 62, 1.6), INK.bamboo, { tone: 0.8 }).paint(shape([[25, 8], [52, 8], [52, 38], [25, 38]], { round: 0.1 }), INK.cream, { tone: 0.6 }).paint(limb(25, 9, 1.6, 52, 9, 1.6), team, { tone: 0.8 });
    mark(p, 38, 22);
  } else stand(6, 21, 0.44, false);
  stand(mark ? 48 : 38, general ? 10 : 19, general ? 0.55 : 0.46, general);
}
