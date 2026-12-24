import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, cape, face, legs } from './unit-parts.js';

// 파차쿠티 편의 군사들. 바둑판무늬 웃옷과 이마에 두른 끈, 별 모양 돌을 끼운 몽둥이, 네모난 방패와 돌팔매는
// 과만 포마의 그림과 박물관에 남은 옷을 떠올려 그렸고, 진영의 구별은 게임용 각색이다. 안데스에는 말이 없어 기병 자리는 따로 그리지 않는다.
export const ANDEAN = new Set([INK.inca, INK.chanca, INK.panaka, INK.sinchi, INK.soras, INK.colla]);
export const weathered = (ink) => (ink === INK.skin ? INK.tan : ink);

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const twist = (x, y) => (mod(y + x * 0.4 + 40, 5) < 1.3 ? -1.3 : 0.3);
const barbs = (x, y) => (mod(x + y, 4) === 0 ? -0.9 : 0.3);
// 네모 칸에 무늬를 넣은 잉카의 옷감
export const tocapu = (x, y) => {
  const [cx, cy] = [mod(x, 14), mod(y, 14)];
  if (cx < 1 || cy < 1 || cx === 7 || cy === 7) return -1.4;
  const which = (Math.floor(x / 7) + Math.floor(y / 7) * 2 + 40) % 3;
  if (which === 0) return 2;
  return which === 1 ? (mod(x + y, 4) < 2 ? 1.4 : -0.6) : -0.3;
};
const rows = (x, y) => (mod(y, 7) < 2 ? 1.9 : mod(y, 7) === 4 ? -1.2 : 0);
const plume = (p, x, y, turn, ink, long = 11) => p.paint(ellipse(x, y, 3.2, long, turn), ink, { tone: 0.8, detail: barbs });

// 귀밑에서 가지런히 자른 머리와 큰 귀걸이
function bob(p, long = false) {
  p.paint(curve([[28, 34], [25, 20], [34, 10], [50, 7], [64, 13], [70, 26], [54, 25], [40, 28], [38, 40], [36, long ? 60 : 45], [27, long ? 58 : 43]]), INK.hair, { tone: 0.5, detail: (x) => (mod(x + 40, 5) === 0 ? 0.9 : 0) });
}
const earring = (p) => p.paint(ellipse(34, 43, 4, 4.4), INK.bronze, { tone: 1.3 }).paint(ellipse(34, 43, 1.8, 2), INK.bronze, { tone: -0.4 });
// 쿠스코: 이마에 감은 끈. 장수는 금판과 두 깃을 달고, 병사는 엮은 투구를 쓴다.
function cusco(p, team, general) {
  if (general) for (const [x, turn, ink] of [[40, -22, INK.snow], [49, -4, INK.black], [58, 14, INK.snow]]) plume(p, x, 0, turn, ink, 12);
  bob(p);
  if (general) {
    for (const y of [27, 22]) p.paint(limb(28, y + 1, 2.7, 70, y - 2, 2.7), y === 27 ? team : INK.yellow, { tone: 0.8, detail: twist });
    p.paint(shape([[45, 6], [58, 5], [60, 21], [46, 22]], { round: 0.3 }), INK.bronze, { tone: 1.2 }).paint(ellipse(52, 14, 3.4, 3.8), INK.bronze, { tone: -0.4 });
    earring(p);
    return;
  }
  p.paint(curve([[25, 28], [26, 14], [37, 5], [56, 5], [68, 14], [71, 26], [52, 23], [38, 27]]), INK.bamboo, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.7 : 0.4) });
  p.paint(limb(27, 27, 2.6, 70, 24.5, 2.6), team, { tone: 0.9 });
  p.paint(curve([[36, 7], [42, -4], [52, -6], [60, 0], [58, 8], [48, 5]]), team, { tone: 0.6, detail: barbs });
}
// 찬카: 가늘게 땋아 늘인 긴 머리와 얼굴에 칠한 붉은 줄
function chanka(p, team, general) {
  for (const [x, long] of [[24, 66], [29, 72], [34, 68]]) p.paint(limb(x + 5, 26, 3, x, long, 2.4), INK.hair, { tone: 0.8, detail: (a, b) => (mod(b, 5) < 1.4 ? -1.4 : 0.4) }).paint(ellipse(x, long, 2.8, 2.6), team, { tone: 0.8 });
  p.paint(curve([[26, 32], [25, 17], [36, 8], [54, 7], [66, 14], [70, 26], [54, 24], [40, 28]]), INK.hair, { tone: 0.5, detail: (x, y) => (mod(x + y * 0.3, 6) === 0 ? -1.2 : 0.3) });
  p.paint(limb(27, 26, 2.6, 70, 23, 2.6), team, { tone: 0.9, detail: twist });
  if (general) { for (const [x, turn] of [[34, -34], [43, -14], [53, 6], [62, 26]]) plume(p, x, 2, turn, x === 43 || x === 62 ? team : INK.snow, 10); p.paint(ellipse(53, 20, 4, 4), INK.silver, { tone: 1.2 }); }
  for (const y of [38, 41.5]) p.line(INK.rome, 3, 45, y + 1, 64, y - 0.6, 1.4);
}
// 우르코의 사람들: 쿠스코 사람의 머리띠에 넓게 편 앵무새 깃
function estate(p, team, general) {
  for (const [x, turn] of general ? [[32, -44], [39, -24], [47, -6], [55, 12], [62, 32]] : [[42, -14], [52, 8]]) plume(p, x, 4, turn, mod(x, 2) ? INK.leaf : INK.yellow, general ? 12 : 9);
  bob(p);
  p.paint(limb(27, 27, 3, 70, 24, 3), team, { tone: 0.8, detail: twist });
  if (general) { p.paint(ellipse(52, 21, 4.4, 4.4), INK.bronze, { tone: 1.3 }); earring(p); }
}
// 고을의 신치들: 머리에 감은 돌팔매 끈과 깃 하나
function valley(p, team, general) {
  if (general) for (const [x, turn] of [[38, -20], [48, 0]]) plume(p, x, 2, turn, x === 38 ? INK.rome : INK.snow, 10);
  bob(p, true);
  p.paint(limb(27, 27, 2.2, 70, 23, 2.2), INK.cream, { tone: 0.6, detail: twist }).paint(limb(27, 21, 2.2, 69, 18, 2.2), team, { tone: 0.8, detail: twist });
  p.line(INK.cream, 3, 28, 27, 21, 44, 2).line(INK.cream, 3, 28, 24, 17, 38, 2);
  if (general) p.paint(ellipse(54, 21, 4, 4), INK.bronze, { tone: 1.2 });
}
// 소라스: 술을 단 털실 모자
function woollen(p, team, general) {
  bob(p);
  p.paint(curve([[26, 32], [26, 16], [36, 6], [52, 3], [66, 12], [71, 27], [54, 24], [40, 28], [37, 46], [30, 44]]), team, { tone: 0.4, detail: rows });
  p.paint(ellipse(50, 2, 5, 4.6), general ? INK.bronze : INK.snow, { tone: 0.9 });
  if (general) for (const [x, turn] of [[34, -30], [62, 26]]) plume(p, x, 3, turn, INK.snow, 10);
  p.line(team, 3, 33, 45, 33, 58, 2).paint(ellipse(33, 59, 3, 3.4), INK.snow, { tone: 0.6 });
}
// 코야: 위로 갈수록 좁아지는 높은 모자
function peaked(p, team, general) {
  bob(p, true);
  p.paint(shape([[26, 29], [33, -5], [59, -8], [71, 26], [52, 23], [38, 27]], { round: 0.8 }), team, { tone: 0.4, detail: rows });
  p.paint(limb(27, 28, 2.6, 71, 25, 2.6), INK.cream, { tone: 0.5, detail: twist });
  if (general) p.paint(curve([[42, 10], [50, 6], [58, 9], [56, 18], [50, 21], [44, 18]]), INK.silver, { tone: 1.2 }).paint(limb(33, -5, 2, 59, -8, 2), INK.silver, { tone: 1 });
}
const HATS = new Map([[INK.inca, cusco], [INK.chanca, chanka], [INK.panaka, estate], [INK.sinchi, valley], [INK.soras, woollen], [INK.colla, peaked]]);
const hatOf = (p, team, general) => HATS.get(team)(p, team, general);

// 무릎까지 오는 소매 없는 웃옷(운쿠). 잉카 장수의 옷은 바둑판무늬다.
export function uncu(p, team, general) {
  const cloth = team === INK.inca || team === INK.panaka ? tocapu : rows;
  p.paint(curve([[35, 48], [61, 48], [66, 62], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78], [31, 62]]), team, { tone: 0.2, detail: general ? cloth : (x, y) => (mod(x, 9) === 0 ? -0.9 : 0.1) });
  p.paint(shape([[41, 47], [56, 47], [49, 60]], { round: 0.2 }), general ? INK.bronze : INK.cream, { tone: 0.6 });
  p.paint(limb(31, 66, 2.8, 65, 66, 2.8), INK.cream, { tone: 0.6, detail: (x) => (mod(x, 6) < 3 ? -1.8 : 0.4) });
  if (general) p.paint(ellipse(49, 57, 5, 5), INK.bronze, { tone: 1.3 }).paint(ellipse(49, 57, 2.4, 2.4), INK.bronze, { tone: -0.2 });
}
// 무릎 아래에 술을 두른 다리
function shins(p) {
  legs(p);
  for (const x of [41, 57]) p.paint(limb(x - 4, 80, 2, x + 4, 80, 2), INK.rome, { tone: 0.8, detail: (a) => (mod(a, 3) === 0 ? -1 : 0.2) });
}
// 아래에 천을 늘어뜨린 네모 방패
function shield(p, team, x, y, s = 1) {
  p.paint(shape([[x - 10 * s, y + 9 * s], [x + 10 * s, y + 9 * s], [x + 9 * s, y + 21 * s], [x + 3 * s, y + 18 * s], [x - 3 * s, y + 21 * s], [x - 9 * s, y + 18 * s]], { round: 0.2 }), INK.cream, { tone: 0.2, detail: (a) => (mod(a, 5) === 0 ? -1.2 : 0.2) });
  p.paint(shape([[x - 12 * s, y - 13 * s], [x + 12 * s, y - 13 * s], [x + 12 * s, y + 11 * s], [x - 12 * s, y + 11 * s]], { round: 0.35 }), team, { tone: 0.5 });
  p.paint(shape([[x - 8 * s, y - 9 * s], [x + 8 * s, y - 9 * s], [x + 8 * s, y + 7 * s], [x - 8 * s, y + 7 * s]], { round: 0 }), INK.cream, { tone: 0.3, detail: (a, b) => ((Math.floor((a - x) / (4 * s) + 40) + Math.floor((b - y) / (4 * s) + 40)) % 2 ? -2.6 : 0.5) });
}
const bare = INK.skin;

// 구멍 뚫은 별 모양 돌이나 구리를 끼운 몽둥이
export function starMace(p, x1, y1, x2, y2, ink = INK.bronze, size = 1) {
  p.paint(limb(x1, y1, 2.2, x2, y2, 2.2), INK.horse, { tone: 0.8 });
  for (let k = 0; k < 6; k += 1) {
    const a = (k / 6) * Math.PI * 2 + 0.3;
    const at = (r, turn) => [x2 + Math.cos(a + turn) * r * size, y2 + Math.sin(a + turn) * r * size];
    p.paint(shape([at(4, -0.6), at(12, 0), at(4, 0.6)], { round: 0.5 }), ink, { tone: 0.8 });
  }
  p.paint(ellipse(x2, y2, 6 * size, 6 * size), ink, { tone: 0.7 }).paint(ellipse(x2, y2, 2.4 * size, 2.4 * size), INK.horse, { tone: 0.6 });
}

function infantry(p, team, general) {
  if (general) cape(p, team);
  shins(p);
  uncu(p, team, general);
  starMace(p, 72, 72, 82, 26, general ? INK.bronze : INK.stone, general ? 1.1 : 0.95);
  face(p);
  hatOf(p, team, general);
  arm(p, bare, [62, 53], [76, 58]);
  shield(p, team, 28, 60);
}
function spear(p, team, general) {
  if (general) cape(p, team);
  shins(p);
  uncu(p, team, general);
  face(p);
  hatOf(p, team, general);
  p.paint(limb(2, 74, 1.9, 87, 25, 1.7), INK.horse, { tone: 0.8 }).paint(shape([[98, 18], [93, 29], [84, 32], [83, 23]], { round: 0.8 }), general ? INK.bronze : INK.stone, { tone: 0.8 });
  for (const [x, y] of [[80, 29], [75, 32], [70, 35]]) p.paint(ellipse(x, y + 2, 2.4, 4, 20), x === 75 ? INK.yellow : team, { tone: 0.9 });
  shield(p, team, 33, 62, 0.92);
  arm(p, bare, [61, 53], [68, 38]);
}
// 돌팔매를 머리 위로 휘두르는 사람
function archer(p, team, general) {
  if (general) cape(p, team);
  shins(p);
  uncu(p, team, general);
  // 돌을 담은 주머니
  p.line(INK.cream, 2, 38, 48, 66, 68, 2).paint(curve([[60, 64], [74, 64], [76, 76], [67, 80], [59, 76]]), INK.leather, { tone: 0.8, detail: rows });
  for (const [x, y] of [[64, 63], [69, 61.5]]) p.paint(ellipse(x, y, 3.2, 2.8), INK.stone, { tone: 0.8 });
  face(p);
  hatOf(p, team, general);
  p.paint(limb(37, 53, 5.6, 27, 62, 4.4), bare, { tone: -0.2 }).paint(ellipse(26, 63, 4.2, 4), INK.skin, { tone: 0.4 });
  p.paint(limb(62, 53, 5.8, 76, 42, 4.8), bare).paint(limb(76, 42, 4.8, 79, 25, 4), bare, { tone: 0.3 }).paint(ellipse(79, 22, 4.4, 4.4), INK.skin, { tone: 0.6 });
  // 가운데에 돌을 물린 털실 끈
  p.line(INK.cream, 4, 79, 21, 92, 5, 2).line(INK.cream, 2, 80, 23, 95, 11, 2);
  p.paint(ellipse(94, 7, 6, 5, -40), team, { tone: 0.9 }).paint(ellipse(94, 6, 3.6, 3.4), INK.stone, { tone: 1.2 });
}
const gown = (p, ink, trim) => {
  p.paint(ellipse(41, 83, 7, 3.4), INK.leather).paint(ellipse(56, 83, 7, 3.4), INK.leather, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [68, 62], [71, 80], [58, 82], [48, 80], [38, 82], [25, 80], [29, 62]]), ink, { tone: 0.3, detail: (x) => (mod(x, 8) === 0 ? -1 : 0.2) });
  p.paint(limb(29, 66, 4, 67, 66, 4), trim, { tone: 0.5, detail: tocapu }).paint(limb(26, 78, 2, 70, 78, 2), trim, { tone: 0.8 });
};
// 매듭 끈 키푸를 펼쳐 든 사람
function strategist(p, team, general) {
  gown(p, general ? team : INK.cream, general ? INK.yellow : team);
  if (general) p.paint(ellipse(49, 56, 7, 7), INK.bronze, { tone: 1.3 }).paint(ellipse(49, 56, 3.4, 3.4), INK.bronze, { tone: -0.3 });
  face(p);
  hatOf(p, team, general);
  p.paint(limb(36, 53, 5, 41, 62, 4.2), general ? team : INK.cream, { tone: -0.2 });
  p.paint(limb(46, 61, 2, 90, 50, 2), INK.cream, { tone: 0.9, detail: twist });
  for (let k = 0; k < 7; k += 1) {
    const x = 53 + k * 5.6;
    const top = 59.6 - k * 1.4;
    const ink = [INK.rome, INK.yellow, INK.snow, INK.leaf, team][k % 5];
    const end = 80 - ((k * 5) % 9);
    p.paint(limb(x, top, 1.3, x + 1, end, 1.3), ink, { tone: 0.8 });
    for (const y of [68, 74]) p.paint(ellipse(x + 0.8, y - ((k * 3) % 5), 2.2, 1.8), ink, { tone: 1.2 });
  }
  p.paint(ellipse(45, 62, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, general ? team : INK.cream, [62, 50], [87, 49]);
}
// 약초를 담은 그릇과 어깨에 두른 천
function healer(p, team, general) {
  gown(p, INK.snow, team);
  p.paint(curve([[33, 49], [48, 45], [64, 49], [66, 60], [48, 66], [30, 60]]), team, { tone: 0.5, detail: rows });
  p.line(INK.silver, 4, 44, 52, 55, 60, 2).paint(ellipse(43, 51, 3, 3), INK.silver, { tone: 1.2 });
  for (const side of [30, 65]) p.paint(limb(side, 28, 4.4, side - (side < 48 ? 4 : -3), 56, 3), INK.hair, { tone: 0.4, detail: (x, y) => (mod(y, 5) < 1.4 ? -1.2 : 0.4) });
  face(p);
  p.paint(curve([[27, 34], [26, 18], [38, 8], [56, 8], [67, 16], [70, 30], [60, 22], [48, 20], [36, 25]]), INK.hair, { tone: 0.5 });
  p.paint(curve([[27, 20], [36, 6], [56, 4], [70, 14], [70, 19], [52, 12], [36, 16]]), general ? INK.bronze : team, { tone: 0.6, detail: rows });
  p.paint(curve([[62, 58], [88, 58], [84, 72], [75, 75], [66, 72]]), INK.ginger, { tone: 0.6, detail: (x, y) => (mod(y, 8) < 2 ? -1.6 : 0.2) });
  for (const [x, y, turn] of [[67, 52, -24], [74, 49, 0], [82, 52, 24]]) p.paint(ellipse(x, y, 3.6, 8, turn), INK.leaf, { tone: 0.8 });
  p.paint(limb(37, 54, 5, 62, 66, 4), INK.snow, { tone: 0 }).paint(ellipse(64, 67, 4, 3.8), INK.skin, { tone: 0.4 });
  arm(p, INK.snow, [62, 53], [84, 66]);
}
export const andean = { infantry, spear, archer, strategist, healer };
export const andeanHat = hatOf;
