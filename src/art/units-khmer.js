import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, cape, drawnBow, face, horse } from './unit-parts.js';

// 자야바르만 7세 편의 군사들. 짧은 머리와 늘어진 귓불, 몸에 엇갈려 감은 밧줄, 자루가 휜 도끼창, 꽃을 엎어 놓은 듯한 참파의 투구는
// 바이욘과 반테아이 츠마르의 돋을새김에서 떠올렸다. 진영의 빛깔은 게임용 각색이다.
export const BAYON = new Set([INK.khmer, INK.cham]);
export const bronzed = (ink) => (ink === INK.skin ? INK.tan : ink);

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
export const flowered = (x, y) => { const row = Math.floor(y / 7); const d = Math.hypot(mod(x + (mod(row, 2) ? 4 : 0), 8) - 4, mod(y, 7) - 3.4); return d < 1.3 ? 2 : d < 2.6 ? -1 : 0.1; };
export const cropped = (x, y) => (mod(x, 3) + mod(y, 3) === 0 ? 1.2 : -0.2);
const roped = (x, y) => (mod(x + y, 4) === 0 ? -1.4 : 0.4);
const folds = (x) => (mod(x, 6) === 0 ? -1.2 : 0.2);
const petals = (x, y) => (mod(x - y * 0.2, 7) < 1.2 ? -1.5 : 0.4);
const woven = (x, y) => (mod(x, 4) === 0 || mod(y, 4) === 0 ? -0.9 : 0.4);

// 늘어진 귓불과 귀걸이
export const lobe = (p, ink = INK.bronze) => p.paint(ellipse(34, 38, 3, 5), INK.skin, { tone: 0.3 }).paint(ellipse(34, 45, 2.8, 3.8), ink, { tone: 1.2 });

// 크메르: 병사는 짧게 깎은 머리에 띠를 매고, 장수는 층층이 솟은 금관을 쓴다.
export function khmerHat(p, team, general) {
  p.paint(curve([[27, 32], [26, 18], [35, 9], [53, 7], [66, 14], [69, 26], [54, 23], [40, 27]]), INK.hair, { tone: 0.5, detail: cropped });
  if (general) {
    p.paint(shape([[37, 14], [40, 6], [56, 5], [60, 12]], { round: 0.4 }), INK.bronze, { tone: 0.5 }).paint(shape([[41, 7], [44, 0], [53, 0], [55, 6]], { round: 0.4 }), INK.bronze, { tone: 0.8 }).paint(shape([[45, 1], [48, -8], [52, 1]], { round: 0.5 }), INK.bronze, { tone: 1.1 });
    p.paint(curve([[27, 28], [28, 20], [33, 15], [37, 19], [43, 13], [49, 17], [55, 11], [59, 16], [65, 13], [69, 25], [52, 24], [40, 28]]), INK.bronze, { tone: 1, detail: (x) => (mod(x, 6) === 0 ? -1.4 : 0.3) });
    for (const [x, y] of [[39, 22], [51, 19.6], [62, 20]]) p.paint(ellipse(x, y, 2, 2.4), INK.rome, { tone: 1 });
  } else {
    p.paint(limb(27, 26, 2.6, 69, 23.5, 2.6), team, { tone: 0.9 });
    p.paint(curve([[29, 25], [20, 26], [13, 33], [18, 35], [24, 31], [31, 30]]), team, { tone: 0.5 });
  }
  lobe(p);
}
// 참파: 꽃잎이 위로 벌어진 투구에 목덜미를 덮는 자락을 드리운다. 장수의 투구는 금빛이고 꽃잎이 두 겹이다.
export function chamHat(p, team, general) {
  const metal = general ? INK.bronze : team;
  p.paint(curve([[28, 25], [22, 36], [21, 50], [29, 54], [37, 46], [39, 28]]), general ? team : INK.cream, { tone: 0.2, detail: woven });
  if (general) for (const [x, y, turn] of [[29, 5, -34], [40, -2, -14], [55, -3, 10], [66, 3, 32]]) p.paint(ellipse(x, y, 4.6, 11, turn), team, { tone: 0.7, detail: petals });
  for (const [x, y, turn] of [[25, 14, -40], [35, 6, -20], [48, 3, 0], [61, 6, 20], [70, 13, 38]]) p.paint(ellipse(x, y, 5.8, 11, turn), metal, { tone: general ? 1 : 0.6, detail: petals });
  p.paint(curve([[26, 29], [27, 18], [37, 12], [57, 11], [68, 17], [70, 26], [54, 24], [39, 28]]), metal, { tone: 0.3, detail: (x) => (mod(x, 9) === 0 ? -1.1 : 0.2) });
  p.paint(limb(26, 28, 2.8, 70, 25.5, 2.8), general ? INK.bronze : INK.cream, { tone: 1.1 });
  if (general) p.paint(ellipse(50, 18, 3.4, 4), INK.rome, { tone: 1 });
  lobe(p, INK.cream);
}
export const bayonHat = (p, team, general) => (team === INK.cham ? chamHat : khmerHat)(p, team, general);

// 맨발과 맨다리
export function bare(p) {
  p.paint(limb(40, 72, 5.4, 39, 80, 4.2), INK.skin, { tone: -0.6 }).paint(limb(56, 72, 5.4, 57, 80, 4.2), INK.skin, { tone: 0 });
  p.paint(ellipse(41, 83.4, 7, 3.2), INK.skin, { tone: -0.3 }).paint(ellipse(59, 83.4, 7, 3.2), INK.skin, { tone: 0.3 });
  p.paint(limb(36, 79, 1.5, 43, 79, 1.5), INK.bronze, { tone: 0.9 }).paint(limb(54, 79, 1.5, 61, 79, 1.5), INK.bronze, { tone: 1.1 });
}
// 크메르는 맨몸에 밧줄을 엇갈려 감고 허리 천을 뒤로 길게 늘인다. 참파는 꽃무늬 짧은 저고리에 무릎까지 오는 치마를 두른다.
export function torso(p, team, general) {
  if (team === INK.cham) {
    p.paint(curve([[33, 64], [63, 64], [69, 78], [57, 80], [48, 77], [38, 80], [27, 78]]), INK.cream, { tone: 0.2, detail: (x, y) => (mod(y, 5) === 0 ? -1.6 : folds(x)) });
    p.paint(curve([[35, 47], [61, 47], [65, 57], [63, 68], [33, 68], [31, 57]]), team, { tone: 0.3, detail: flowered });
    p.paint(shape([[43, 47], [49, 57], [55, 47]], { round: 0.3 }), INK.skin, { tone: 0.3 });
  } else {
    p.paint(curve([[33, 66], [23, 68], [13, 77], [10, 84], [18, 82], [30, 76]]), team, { tone: 0.2, detail: folds });
    p.paint(curve([[34, 63], [62, 63], [66, 74], [55, 77], [48, 74], [40, 77], [30, 74]]), team, { tone: 0.3, detail: flowered });
    p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 66], [34, 66], [32, 57]]), general ? team : INK.skin, { tone: 0.3, detail: general ? flowered : undefined });
    if (!general) for (const [a, b] of [[[36, 50], [61, 63]], [[60, 50], [35, 63]], [[33, 57], [63, 57]]]) p.paint(limb(...a, 2, ...b, 2), INK.sand, { tone: 0.8, detail: roped });
    p.paint(shape([[44, 65], [53, 65], [55, 81], [48, 84], [42, 80]], { round: 0.3 }), general ? INK.cream : team, { tone: 0.7, detail: folds });
  }
  p.paint(limb(33, 66, 2.6, 63, 66, 2.6), general ? INK.bronze : INK.leather, { tone: 0.9 }).paint(ellipse(48, 66, 3, 2.8), INK.bronze, { tone: 1.2 });
  if (general) p.paint(curve([[37, 47], [48, 45], [59, 47], [56, 54], [48, 57], [40, 54]]), INK.bronze, { tone: 1, detail: (x) => (mod(x, 4) === 0 ? -1.3 : 0.3) });
}
const sleeve = (team, general) => (general || team === INK.cham ? team : INK.skin);

// 크메르는 둥근 방패, 참파는 위가 뾰족하고 아래가 둥근 긴 방패를 든다.
export function shield(p, team, x, y, s = 1) {
  if (team === INK.cham) {
    const at = (r) => curve([[x, y - 23 * r * s], [x + 9 * r * s, y - 12 * r * s], [x + 11 * r * s, y + 6 * r * s], [x + 6 * r * s, y + 18 * r * s], [x - 6 * r * s, y + 18 * r * s], [x - 11 * r * s, y + 6 * r * s], [x - 9 * r * s, y - 12 * r * s]]);
    p.paint(at(1), INK.cream, { tone: 0.6 }).paint(at(0.76), team, { tone: 0.4 });
    p.paint(ellipse(x, y - 1, 4.6 * s, 6 * s), INK.cream, { tone: 0.8 }).paint(ellipse(x, y - 1, 2.2 * s, 3 * s), INK.rome, { tone: 0.8 });
  } else {
    p.paint(ellipse(x, y, 14 * s, 15 * s), INK.bronze, { tone: 0.4 }).paint(ellipse(x, y, 11 * s, 12 * s), team, { tone: 0.4 });
    for (let k = 0; k < 8; k += 1) p.paint(ellipse(x + Math.cos(k * 0.785) * 6.6 * s, y + Math.sin(k * 0.785) * 7 * s, 2.3 * s, 2.3 * s), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(x, y, 3.8 * s, 4 * s), INK.bronze, { tone: 1.2 });
  }
}
// 자루 끝이 뒤로 휘고 그 사이에 도끼날을 끼운 크메르의 무기
export function phkak(p, x, y, size = 1, turn = 0) {
  const c = Math.cos(turn); const s = Math.sin(turn);
  const at = ([a, b]) => [x + (a * c - b * s) * size, y + (a * s + b * c) * size];
  const shaft = [[0, 24], [0, 0], [-1, -18], [-7, -30], [-17, -34]].map(at);
  shaft.slice(1).forEach((to, k) => p.paint(limb(...shaft[k], 2.2 * size, ...to, 2.2 * size), INK.horse, { tone: 0.9, edge: k !== 1 }));
  p.paint(shape([[-3, -20], [10, -30], [19, -24], [17, -10], [1, -10]].map(at), { round: 0.5 }), INK.steel, { tone: 0.8 });
  for (const b of [-21, -10]) p.paint(ellipse(...at([-1, b]), 2.6 * size, 2 * size), INK.bronze, { tone: 1 });
}
// 층층이 달린 양산. 지체 높은 사람 뒤에 세운다.
export function parasol(p, x, y, height, ink, size = 1) {
  p.paint(limb(x, y, 1.3, x, y + height, 1.5), INK.bamboo, { tone: 0.6 });
  for (const [dy, half] of [[8, 13], [0, 9]]) {
    p.paint(curve([[x - half * size, y + dy * size + 5 * size], [x - half * 0.6 * size, y + dy * size - 1 * size], [x, y + dy * size - 3 * size], [x + half * 0.6 * size, y + dy * size - 1 * size], [x + half * size, y + dy * size + 5 * size], [x, y + dy * size + 3.6 * size]]), ink, { tone: dy ? 0.3 : 0.7, detail: (a) => (mod(a - x + 40, 5) === 0 ? -1.1 : 0.3) });
    p.paint(limb(x - half * size, y + (dy + 5.4) * size, 1.1, x + half * size, y + (dy + 5.4) * size, 1.1), INK.bronze, { tone: 1 });
  }
  p.paint(ellipse(x, y - 4 * size, 1.6, 2.8), INK.bronze, { tone: 1.2 });
}

function infantry(p, team, general) {
  if (general) cape(p, team);
  bare(p);
  torso(p, team, general);
  if (team === INK.khmer) phkak(p, 78, 50, 1, 0.06);
  else {
    // 참파의 짧고 넓은 칼
    p.paint(limb(76, 66, 2.3, 77, 53, 2.3), INK.leather, { tone: 0.6 }).paint(limb(71, 53, 2, 83, 52, 2), INK.bronze, { tone: 1 });
    p.paint(curve([[74, 51], [71, 32], [73, 14], [81, 7], [86, 20], [84, 38], [80, 51]]), INK.steel, { tone: 0.6 }).line(INK.steel, 1, 78, 14, 77, 48, 1);
  }
  face(p);
  bayonHat(p, team, general);
  arm(p, sleeve(team, general), [62, 53], [77, 60]);
  shield(p, team, 28, 62);
}
function spear(p, team, general) {
  if (general) cape(p, team);
  bare(p);
  torso(p, team, general);
  face(p);
  bayonHat(p, team, general);
  p.paint(limb(3, 74, 1.9, 87, 25, 1.7), INK.horse, { tone: 0.8 }).paint(shape([[98, 18], [92, 29], [84, 32], [83, 24]], { round: 0.8 }), INK.steel, { tone: 0.8 }).paint(ellipse(80, 29.6, 3.2, 3.2), team, { tone: 0.9 });
  shield(p, team, 34, 63, 0.94);
  arm(p, sleeve(team, general), [61, 53], [68, 38]);
}
function archer(p, team, general) {
  if (general) cape(p, team);
  p.paint(limb(25, 47, 6, 34, 67, 5), INK.bamboo, { tone: 0.3 });
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) p.line(INK.bamboo, 3, x, y, x + 3, y + 10, 1).paint(ellipse(x, y, 2.4, 4), team, { tone: 0.8 });
  bare(p);
  torso(p, team, general);
  face(p);
  bayonHat(p, team, general);
  const [x, y] = drawnBow(p, 82, 50, -3, { size: 1.1, wood: INK.horse, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), sleeve(team, general), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, sleeve(team, general), [62, 53], [81, 51]);
}
const mounted = (p, team, general) => {
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  torso(p, team, general);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.skin).paint(ellipse(51, 68, 5.4, 3), INK.skin, { tone: 0.4 });
  p.place(0.74, 5, 0);
  face(p);
  bayonHat(p, team, general);
  p.place();
};
function cavalry(p, team, general) {
  horse(p, team, general ? INK.black : INK.ginger, { mane: INK.hair, cloth: general ? INK.bronze : team });
  mounted(p, team, general);
  p.paint(limb(28, 58, 1.7, 84, 21, 1.7), INK.horse, { tone: 0.8 }).paint(shape([[96, 12], [92, 23], [83, 25], [84, 15]], { round: 0.8 }), INK.steel, { tone: 0.8 }).paint(ellipse(81, 23, 3.4, 3.4), team, { tone: 0.8 });
  arm(p.place(0.74, 5, 0), sleeve(team, general), [58, 53], [66, 60]);
  p.place();
}
function horsearcher(p, team, general) {
  horse(p, team, general ? INK.snow : INK.horse, { mane: general ? INK.silver : INK.hair });
  p.paint(limb(27, 42, 4.6, 33, 58, 4), INK.bamboo, { tone: 0.5 });
  for (const [x, y] of [[21, 31], [25, 29], [29, 30]]) p.line(INK.bamboo, 3, x, y, x + 2, y + 10, 1).paint(ellipse(x, y, 2, 3.4), team, { tone: 0.8 });
  mounted(p, team, general);
  const [x, y] = drawnBow(p, 79, 32, -12, { size: 0.9, wood: INK.horse, tips: INK.bronze });
  p.paint(limb(37, 42, 4.4, x, y, 3.6), sleeve(team, general), { tone: -0.2 }).paint(ellipse(x, y, 3.2, 3.1), INK.skin, { tone: 0.4 });
  p.paint(limb(52, 43, 4.2, 75, 34, 3.4), sleeve(team, general), { tone: 0.2 }).paint(ellipse(78, 33, 3.3, 3.2), INK.skin, { tone: 0.5 });
}

// 끝이 말려 올라간 가마를 얹은 싸움 코끼리. riders에 등에 탄 사람을 그린다.
const hideLine = (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 7 === 0 ? -0.8 : 0.1);
export function tusker(p, team, { cloth = team, trunk = 'down', crown = false, riders } = {}) {
  const leg = (x, tone) => { p.paint(limb(x, 60, 9, x + 1, 80, 7), INK.hide, { tone, detail: hideLine }); for (const dx of [-4, 1, 6]) p.dot(INK.cream, 3, x + dx - 1, 82, 3, 3); };
  p.paint(curve([[12, 42], [5, 50], [4, 63], [7, 71], [10, 69], [9, 57], [16, 47]]), INK.hide, { tone: -0.5 });
  leg(30, -1.2); leg(66, -1.2);
  p.paint(ellipse(42, 52, 34, 20), INK.hide, { detail: hideLine });
  leg(18, -0.1); leg(54, -0.1);
  if (trunk === 'up') p.paint(limb(80, 48, 8, 91, 55, 5.4), INK.hide, { tone: 0.2, detail: hideLine }).paint(limb(91, 55, 5.2, 94, 41, 3.8), INK.hide, { tone: 0.3, detail: hideLine }).paint(limb(94, 41, 3.6, 88, 34, 3), INK.hide, { tone: 0.5 });
  else p.paint(limb(80, 48, 8, 88, 61, 5.6), INK.hide, { detail: hideLine }).paint(limb(88, 61, 5.6, 85, 74, 4), INK.hide, { tone: -0.2, detail: hideLine }).paint(limb(85, 74, 4, 90, 80, 3.2), INK.hide, { tone: 0.2 });
  p.paint(ellipse(73, 41, 16, 16), INK.hide, { tone: 0.3 });
  p.paint(curve([[77, 53], [84, 60], [93, 62], [95, 58], [86, 55], [81, 50]]), INK.cream, { tone: 0.8 }).paint(limb(81, 56, 1.8, 84, 60, 1.8), INK.bronze, { tone: 1.2 });
  p.dot(INK.hair, -1, 80, 39, 4, 4).dot(INK.cream, 4, 82, 39).line(INK.hide, 0, 78, 36, 84, 37, 1);
  // 이마의 금장식
  p.paint(curve([[72, 26], [80, 25], [87, 31], [83, 36], [75, 32]]), crown ? INK.bronze : cloth, { tone: 0.8 }).paint(ellipse(80, 30, 2.4, 2.4), INK.rome, { tone: 1 });
  if (crown) for (const [x, y, s] of [[70, 24, 5], [75, 21, 7], [81, 22, 6]]) p.paint(shape([[x - 3, y + 3], [x, y - s], [x + 3, y + 3]], { round: 0.5 }), INK.bronze, { tone: 1.1 });
  p.paint(curve([[18, 34], [40, 30], [58, 34], [60, 50], [55, 63], [38, 66], [20, 63], [14, 50]]), cloth, { tone: 0.2, detail: flowered });
  p.line(INK.bronze, 4, 17, 60, 38, 64, 2).line(INK.bronze, 4, 38, 64, 57, 60, 2);
  for (const [x, y] of [[20, 63], [29, 65], [38, 67], [47, 65], [56, 62]]) p.paint(ellipse(x, y + 1, 2, 2.4), INK.bronze, { tone: 0.8 });
  p.paint(ellipse(62, 44, 11, 15, 12), INK.hide, { tone: 0.5, detail: hideLine }).paint(ellipse(63, 45, 7, 11, 12), INK.skin, { tone: -1.2, edge: false });
  riders?.();
  // 등 가마
  p.paint(curve([[8, 20], [13, 30], [24, 34], [44, 34], [54, 30], [58, 20], [56, 33], [48, 40], [20, 40], [10, 33]]), INK.leather, { tone: 0.6, detail: woven });
  p.paint(limb(14, 33, 1.6, 53, 33, 1.6), INK.bronze, { tone: 1.1 });
}
function elephant(p, team, general) {
  if (general) parasol(p, 12, 6, 28, team, 0.9);
  tusker(p, team, {
    crown: general, cloth: team,
    riders() {
      p.place(0.46, 14, 3);
      torso(p, team, general);
      face(p);
      bayonHat(p, team, general);
      p.paint(limb(66, 78, 2.6, 96, 4, 2.4), INK.horse, { tone: 0.8 }).paint(shape([[103, -14], [104, 2], [96, 8], [93, -2]], { round: 0.8 }), INK.steel, { tone: 0.8 });
      arm(p, sleeve(team, general), [62, 53], [80, 46]);
      p.place();
    },
  });
}

// 야자 잎에 쓴 글을 든 브라만과 스승. 머리를 틀어 올리고 흰 천을 두른다.
const robe = (p, ink, trim) => {
  p.paint(ellipse(41, 83.4, 7, 3.2), INK.skin, { tone: -0.2 }).paint(ellipse(57, 83.4, 7, 3.2), INK.skin, { tone: 0.3 });
  p.paint(curve([[36, 60], [60, 60], [66, 72], [68, 81], [57, 82], [48, 80], [38, 82], [27, 80], [31, 70]]), ink, { tone: 0.3, detail: folds });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 66], [34, 66], [32, 57]]), INK.skin, { tone: 0.3 });
  p.paint(curve([[34, 48], [44, 46], [60, 60], [65, 68], [56, 69], [44, 60], [34, 56]]), ink, { tone: 0.6, detail: folds });
  p.paint(limb(33, 67, 2.8, 63, 67, 2.8), trim, { tone: 0.8 }).paint(shape([[45, 67], [52, 67], [53, 81], [44, 81]], { round: 0.3 }), trim, { tone: 0.5, detail: folds });
};
const topknot = (p, team, general) => {
  p.paint(ellipse(42, 4, 8, 7), INK.hair, { tone: 0.7, detail: cropped }).paint(limb(36, 9, 2, 50, 8, 2), general ? INK.bronze : team, { tone: 1 });
  p.paint(curve([[27, 32], [26, 18], [35, 9], [53, 7], [66, 14], [69, 25], [54, 22], [40, 26]]), INK.hair, { tone: 0.4, detail: (x, y) => (mod(x - y * 0.4, 5) === 0 ? -1 : 0.3) });
  lobe(p);
  for (const y of [26.5, 23]) p.line(INK.snow, 4, 46, y - 0.6, 62, y - 1.6, 1);
};
function strategist(p, team, general) {
  parasol(p, 16, 16, 64, team, 0.9);
  robe(p, INK.snow, team);
  face(p);
  topknot(p, team, general);
  // 두 손에 펼친 야자 잎 책
  for (let k = 0; k < 4; k += 1) p.paint(limb(66, 56 + k * 4.4, 2, 91, 50 + k * 4.4, 2), INK.bamboo, { tone: 0.9 - k * 0.15, detail: (x) => (mod(x, 4) === 0 ? -1.8 : 0.2) });
  p.line(INK.rome, 4, 73, 53, 74, 69, 1).line(INK.rome, 4, 84, 51, 85, 67, 1);
  arm(p, INK.skin, [61, 54], [70, 62]);
}
function healer(p, team, general) {
  robe(p, INK.dawn, team);
  face(p);
  p.paint(ellipse(48, 23, 18.4, 14), INK.skin, { tone: 0.8, clip: (x, y) => y < 25 });
  if (general) p.paint(limb(28, 25, 2.2, 68, 22.5, 2.2), team, { tone: 1 });
  lobe(p, INK.skin);
  // 약초 다발을 맨 지팡이와 꿀 항아리
  p.paint(limb(78, 28, 1.9, 78, 84, 1.9), INK.bamboo, { tone: 0.7 });
  for (const [dx, dy, turn] of [[-7, 2, -46], [7, 2, 46], [0, -5, 0], [-4, -3, -20], [4, -3, 20]]) p.paint(ellipse(78 + dx, 20 + dy, 3.4, 9, turn), INK.leaf, { tone: 0.8 });
  p.paint(ellipse(28, 66, 9.6, 9), INK.terracotta, { tone: 0.6 }).paint(ellipse(28, 57, 5.6, 2.6), INK.yellow, { tone: 0.9 }).paint(limb(20, 66, 1.4, 36, 66, 1.4), INK.cream, { tone: 0.8 });
  p.paint(limb(36, 54, 5, 35, 63, 4), INK.skin, { tone: 0 }).paint(ellipse(35, 65, 4, 3.8), INK.skin, { tone: 0.4 });
  arm(p, INK.skin, [62, 53], [77, 60]);
}
export const bayon = { infantry, spear, archer, cavalry, horsearcher, elephant, strategist, healer };

// 바이욘에 새겨진 긴 싸움배. 뱃머리에 새나 뱀의 머리를 세우고, 뱃전에 나란히 앉은 노잡이 위로 창 든 군사가 선다.
export function canoe(p, team, general, warriors) {
  const khmer = team === INK.khmer;
  for (let x = 6; x < 90; x += 7) p.paint(ellipse(x, 84 + (x % 3), 5, 2.4), INK.snow, { tone: 0.2, edge: false });
  // 뒤로 말려 올라간 뱃꼬리
  p.paint(curve([[2, 38], [8, 36], [12, 46], [16, 60], [24, 68], [14, 74], [6, 64], [3, 52]]), INK.leather, { tone: 0.3, detail: woven }).paint(curve([[2, 38], [6, 28], [13, 27], [11, 34], [9, 42]]), INK.bronze, { tone: 0.8 });
  warriors();
  // 노잡이의 머리와 어깨
  for (let k = 0; k < 6; k += 1) {
    const x = 20 + k * 10;
    p.paint(ellipse(x, 65, 4.6, 4.4), khmer ? INK.skin : team, { tone: 0.1 }).paint(ellipse(x + 0.6, 58, 4, 4.2), INK.skin, { tone: 0.6 });
    if (khmer) p.paint(ellipse(x, 55.4, 4.6, 3), INK.hair, { tone: 0.8 });
    else { p.paint(ellipse(x, 55.6, 4.8, 2.6), team, { tone: 0.6 }); for (const dx of [-4, 0, 4]) p.paint(ellipse(x + dx, 52.4, 1.6, 3, dx * 7), team, { tone: 1 }); }
    p.dot(INK.hair, -1, x + 2, 58, 1, 2);
  }
  p.paint(curve([[10, 62], [22, 67], [70, 67], [86, 56], [90, 62], [82, 74], [70, 82], [24, 82], [13, 75]], { round: 0.6 }), INK.leather, { tone: 0.3, detail: (x, y) => (mod(y, 6) === 0 ? -1.2 : 0.1) });
  p.paint(curve([[13, 65], [24, 70], [70, 70], [85, 60], [84, 66], [71, 75], [24, 75], [14, 70]], { round: 0.6 }), team, { tone: 0.5, detail: flowered });
  p.paint(limb(22, 68.6, 1.5, 70, 68.6, 1.5), INK.bronze, { tone: 1 });
  for (let x = 24; x < 74; x += 10) p.paint(limb(x + 2, 68, 1.2, x - 5, 82, 1.2), INK.bamboo, { tone: 0.6 }).paint(ellipse(x - 5.6, 83.6, 2.4, 3.6, 24), INK.bamboo, { tone: 1 });
  if (khmer) {
    // 가루다의 얼굴과 펼친 날개
    p.paint(curve([[70, 64], [66, 52], [76, 56], [86, 60], [80, 68]]), team, { tone: 0.8, detail: petals });
    p.paint(limb(86, 60, 5, 87, 46, 4.6), INK.bronze, { tone: 0.6 }).paint(ellipse(86.5, 42, 6.4, 6.4), INK.bronze, { tone: 0.8 }).paint(shape([[91, 38], [97, 43], [92, 47]], { round: 0.4 }), INK.yellow, { tone: 1 });
    for (const [x, y, r] of [[82, 33, -20], [87, 30, 0], [92, 34, 20]]) p.paint(ellipse(x, y, 2, 5, r), INK.rome, { tone: 0.8 });
    p.dot(INK.black, -1, 88, 40, 2, 3).dot(INK.cream, 4, 89, 40);
  } else {
    // 입을 벌린 물뱀 마카라
    p.paint(limb(85, 60, 5, 88, 46, 4.6), INK.cream, { tone: 0.4 }).paint(curve([[80, 40], [86, 33], [96, 36], [97, 41], [89, 42], [96, 47], [90, 50], [82, 49]]), INK.cream, { tone: 0.8 });
    for (const [x, y, r] of [[80, 34, -36], [85, 30, -10]]) p.paint(ellipse(x, y, 2.2, 5, r), team, { tone: 0.8 });
    p.dot(INK.black, -1, 86, 37, 3, 3).dot(INK.rome, 3, 90, 43, 4, 2);
  }
  if (general) parasol(p, 13, 8, 54, team, 0.9);
}
// 배 위에 선 군사들
export function boarders(p, team, general, mark) {
  // 이야기 배경에서는 배 전체를 줄여 그리므로, 이미 놓인 자리 안에서 다시 줄인다.
  const { scale, dx, dy } = p;
  const stand = (x, y, s, boss) => {
    Object.assign(p, { scale: scale * s, dx: dx + x * scale, dy: dy + y * scale });
    torso(p, team, boss);
    face(p);
    bayonHat(p, team, boss);
    p.paint(limb(76, 88, 2.6, 88, 0, 2.4), INK.horse, { tone: 0.8 }).paint(shape([[90, -18], [95, -4], [89, 3], [83, -5]], { round: 0.8 }), INK.steel, { tone: 0.8 });
    arm(p, boss || team === INK.cham ? team : INK.skin, [62, 53], [80, 60]);
    shield(p, team, 34, 64, 0.8);
    Object.assign(p, { scale, dx, dy });
  };
  if (mark) {
    p.paint(limb(28, 8, 1.4, 28, 60, 1.6), INK.bamboo, { tone: 0.8 }).paint(shape([[29, 9], [56, 9], [56, 42], [42, 36], [29, 42]], { round: 0.1 }), INK.cream, { tone: 0.6 }).paint(limb(29, 10, 1.6, 56, 10, 1.6), team, { tone: 0.8 });
    mark(p, 43, 24);
  } else stand(14, 21, 0.42, false);
  stand(mark ? 48 : 38, general ? 11 : 20, general ? 0.52 : 0.42, general);
}
