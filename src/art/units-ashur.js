import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { camel } from './beasts.js';
import { chariot as nileChariot } from './units-nile.js';
import { arm, drawnBow, face, horse, legs, scales } from './unit-parts.js';

// 아슈르바니팔 편의 군사들. 뾰족한 쇠투구와 술 달린 옷, 곱슬곱슬한 긴 수염, 엘람 활잡이의 머리띠, 낙타를 탄 아랍 사람과
// 화살을 맞은 사자는 니네베 궁전의 돋을새김에서 떠올렸다. 진영의 빛깔은 게임용 각색이다.
export const ASHURIC = new Set([INK.ashur, INK.kush, INK.mannai, INK.elam, INK.arab]);
export const sunned = (team) => (ink) => (ink === INK.skin ? (team === INK.kush ? INK.mahogany : INK.tan) : ink);

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
export const ringlets = (x, y) => (mod(y, 5) === 0 ? -1.4 : mod(x + (mod(y / 5, 2) ? 2 : 0), 4) === 0 ? -0.8 : 0.4);
export const tassels = (x, y) => (mod(x, 3) === 0 ? -1.5 : 0.5);
const strips = (x, y) => (mod(y, 6) < 1 ? -1.3 : 0.2);
const rosettes = (x, y) => (Math.hypot(mod(x, 10) - 5, mod(y, 10) - 5) < 2.4 ? 2 : 0);
const barbs = (x, y) => (mod(x + y, 4) === 0 ? -0.9 : 0.3);
const bushy = (x, y) => (Math.sin(x * 0.9 + y * 0.5) > 0.3 ? -0.9 : 0.4);

// 어깨에서 말아 올린 뒷머리와 네모지게 다듬은 수염
export function tresses(p, long = 58) {
  p.paint(curve([[30, 24], [22, 34], [19, long - 6], [24, long], [34, long - 1], [39, 46], [38, 30]]), INK.hair, { tone: 0.5, detail: ringlets });
}
export function squareBeard(p, long = 60) {
  p.paint(curve([[42, 43], [48, 46], [58, 46], [66, 40], [66, 50], [64, long], [54, long + 2], [45, long - 1], [42, 52]]), INK.hair, { tone: 0.6, detail: ringlets });
}
// 아시리아: 고깔처럼 솟은 투구. 장수는 이마에 금띠를 두르고 병사는 뺨 가리개를 내린다.
function assyrian(p, team, general) {
  tresses(p);
  squareBeard(p, general ? 61 : 55);
  p.paint(curve([[27, 29], [28, 17], [35, 9], [43, 2], [48, -4], [51, -4], [55, 2], [63, 9], [68, 17], [69, 27], [54, 25], [40, 28]]), general ? INK.bronze : INK.steel, { tone: general ? 0.5 : -0.2, detail: (x, y) => (mod(y, 9) === 0 ? -0.8 : 0.1) });
  p.paint(limb(27, 28, 2.8, 69, 25, 2.8), general ? team : INK.bronze, { tone: 0.8 });
  p.paint(curve([[29, 28], [40, 27], [40, 38], [36, 46], [30, 42]]), general ? INK.bronze : INK.steel, { tone: 0.1, detail: scales });
  if (general) for (const x of [38, 48, 58]) p.paint(ellipse(x, 27.4 - (x - 27) * 0.06, 2.2, 2.4), INK.bronze, { tone: 1.5 });
}
// 쿠시: 짧게 깎은 머리에 꼭 맞는 모자를 쓰고 뒤로 띠를 늘인다. 장수는 숫양 머리 장식과 깃을 단다.
function kushite(p, team, general) {
  if (general) for (const [x, turn] of [[42, -16], [52, 6]]) p.paint(ellipse(x, 1, 3.6, 11, turn), INK.snow, { tone: 0.8, detail: barbs });
  p.paint(curve([[27, 26], [18, 32], [11, 46], [16, 47], [24, 38], [32, 33]]), team, { tone: 0.5 });
  p.paint(curve([[27, 32], [27, 16], [37, 7], [55, 7], [66, 15], [68, 26], [52, 24], [38, 28]]), general ? INK.bronze : INK.hair, { tone: 0.5, detail: general ? rosettes : (x, y) => (mod(x, 3) + mod(y, 3) === 0 ? 0.9 : -0.3) });
  p.paint(limb(27, 27, 3, 68, 24, 3), team, { tone: 0.8 });
  if (!general) p.paint(ellipse(35, 5, 3.4, 10, -24), INK.snow, { tone: 0.7, detail: barbs });
  p.paint(ellipse(35, 44, 3, 3.4), INK.bronze, { tone: 1.2 });
}
// 만나이: 털 달린 짐승 가죽을 어깨에 두르고, 반달 볏을 세운 투구를 쓴다.
function mannaean(p, team, general) {
  tresses(p, 52);
  p.paint(curve([[44, 45], [54, 47], [64, 42], [63, 52], [56, 58], [48, 54]]), INK.hair, { tone: 0.4, detail: bushy });
  p.paint(curve([[26, 12], [30, -4], [46, -12], [62, -6], [70, 8], [62, 2], [48, -1], [34, 4]]), general ? INK.snow : team, { tone: 0.6, detail: barbs });
  p.paint(curve([[27, 29], [27, 15], [38, 5], [54, 4], [66, 13], [69, 27], [54, 25], [40, 28]]), INK.bronze, { tone: 0.2, detail: strips });
  p.paint(limb(27, 27, 2.8, 69, 25, 2.8), team, { tone: 0.9 });
}
// 엘람: 뒤로 묶어 늘어뜨린 머리띠와 어깨까지 내려온 머리. 장수는 둥글고 높은 모자를 쓴다.
function elamite(p, team, general) {
  tresses(p, 54);
  p.paint(curve([[45, 45], [54, 47], [63, 42], [62, 50], [55, 56], [48, 52]]), INK.hair, { tone: 0.5, detail: bushy });
  p.paint(curve([[29, 25], [20, 30], [10, 30], [6, 36], [17, 37], [30, 32]]), general ? INK.bronze : team, { tone: 0.6 });
  if (general) {
    p.paint(curve([[27, 28], [27, 11], [32, 0], [48, -3], [62, 0], [67, 11], [69, 26], [54, 24], [40, 27]]), team, { tone: 0.5, detail: rosettes });
    p.paint(curve([[33, 2], [24, 2], [15, 11], [20, 15], [29, 9]]), INK.snow, { tone: 0.7, detail: barbs });
  } else p.paint(curve([[26, 32], [26, 16], [36, 7], [54, 6], [66, 14], [69, 26], [54, 24], [39, 28]]), INK.hair, { tone: 0.6, detail: bushy });
  p.paint(limb(27, 27, 3, 69, 24.5, 3), general ? INK.bronze : team, { tone: 0.9 });
}
// 아랍: 띠 하나로 묶은 긴 머리와 짧은 수염. 장수는 머리에 천을 두른다.
function arabian(p, team, general) {
  if (general) {
    p.paint(curve([[29, 22], [18, 32], [15, 50], [18, 62], [28, 60], [34, 46], [37, 30]]), INK.cream, { tone: 0.1, detail: (x) => (mod(x, 6) === 0 ? -1.2 : 0.2) });
    p.paint(curve([[26, 31], [26, 14], [37, 5], [55, 5], [67, 14], [70, 27], [54, 24], [39, 28]]), INK.cream, { tone: 0.5, detail: (x) => (mod(x, 8) === 0 ? -1 : 0.2) });
  } else {
    p.paint(curve([[30, 24], [20, 36], [18, 56], [24, 64], [32, 60], [38, 46], [38, 30]]), INK.hair, { tone: 0.4, detail: bushy });
    p.paint(curve([[26, 32], [26, 16], [36, 7], [54, 6], [66, 14], [69, 26], [54, 24], [39, 28]]), INK.hair, { tone: 0.6, detail: bushy });
  }
  p.paint(limb(27, 26, 2.8, 69, 24, 2.8), team, { tone: 0.9, detail: tassels });
  p.paint(curve([[45, 45], [54, 47], [64, 42], [62, 53], [55, 58], [48, 52]]), INK.hair, { tone: 0.4, detail: bushy });
}
const HATS = new Map([[INK.ashur, assyrian], [INK.kush, kushite], [INK.mannai, mannaean], [INK.elam, elamite], [INK.arab, arabian]]);
export const ashuricHat = (p, team, general) => (HATS.get(team) ?? assyrian)(p, team, general);

// 무릎까지 오는 옷. 아랫단에 술을 단다. 아랍 사람은 허리에만 천을 두른다.
function coat(p, team, general) {
  if (team === INK.arab) {
    p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), general ? INK.cream : INK.skin, { tone: 0.2, detail: general ? strips : undefined });
    p.paint(curve([[33, 64], [63, 64], [67, 78], [48, 80], [29, 78]]), team, { tone: 0.3, detail: (x) => (mod(x, 6) === 0 ? -1.1 : 0.2) });
    p.paint(limb(37, 49, 2, 61, 64, 2), INK.leather, { tone: 0.8 });
  } else {
    const mail = general || team === INK.ashur || team === INK.mannai;
    const kilt = team === INK.kush ? INK.cream : team;
    p.paint(curve([[33, 63], [63, 63], [69, 77], [58, 79], [48, 77], [38, 79], [27, 77]]), kilt, { tone: 0.3, detail: general ? rosettes : (x) => (mod(x, 7) === 0 ? -1 : 0.1) });
    p.paint(limb(28, 77, 2.8, 68, 77, 2.8), general ? INK.bronze : INK.cream, { tone: 0.6, detail: tassels });
    p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), mail ? (general ? INK.bronze : INK.iron) : team === INK.kush ? INK.skin : INK.cream, { tone: mail ? 0.2 : 0.4, detail: mail ? scales : undefined });
    if (!mail) p.paint(limb(37, 49, 2.6, 61, 64, 2.6), team, { tone: 0.7 }).paint(limb(60, 49, 2.6, 36, 64, 2.6), team, { tone: 0.5 });
  }
  p.paint(limb(33, 66, 3, 63, 66, 3), team === INK.arab ? INK.leather : team, { tone: 0.7 }).paint(ellipse(48, 66, 3.2, 3), INK.bronze, { tone: 0.9 });
}
function mantle(p, team) {
  if (team === INK.mannai) { p.paint(curve([[40, 46], [26, 50], [15, 66], [12, 80], [20, 78], [24, 83], [32, 78], [40, 80], [46, 60]]), INK.horse, { tone: 0.2, detail: bushy }); return; }
  p.paint(curve([[38, 47], [26, 54], [16, 72], [14, 82], [28, 81], [40, 78], [46, 60]]), team, { tone: -0.5, detail: (x) => (mod(x + 2, 8) < 2 ? -0.9 : 0) });
}
const sleeve = (team) => ([INK.ashur, INK.elam, INK.mannai].includes(team) ? team : INK.skin);
// 발목까지 끈으로 묶은 장화
function boots(p, team) {
  legs(p);
  if (team === INK.ashur) for (const x of [40, 57]) for (const y of [74, 77.5, 81]) p.line(INK.cream, 3, x - 4, y, x + 4, y - 1, 1);
}
// 고리버들을 엮은 둥근 방패. 쿠시와 엘람은 쇠가죽 방패를 든다.
function buckler(p, team, x, y, r = 14, general = false) {
  const face_ = team === INK.kush || team === INK.arab ? INK.leather : team;
  p.paint(ellipse(x, y, r, r * 1.08), general ? INK.bronze : INK.bamboo, { tone: 0.4 }).paint(ellipse(x, y, r - 3, r * 1.08 - 3), face_, { tone: 0.3, detail: (a, b) => (mod(Math.hypot(a - x, b - y), 4) === 0 ? -1.3 : 0.2) });
  p.paint(ellipse(x, y, r * 0.32, r * 0.34), INK.bronze, { tone: 1.1 });
}
// 사람 키만 한 고리버들 방패. 위가 뒤로 휘었다.
function tower(p, team, x) {
  p.paint(curve([[x - 12, 34], [x - 8, 27], [x + 6, 27], [x + 13, 34], [x + 13, 82], [x - 12, 82]], { round: 0.6 }), INK.bamboo, { tone: 0.2, detail: (a, b) => (mod(a, 5) === 0 ? -1.2 : mod(b, 12) < 2 ? 0.9 : 0) });
  for (const y of [44, 72]) p.paint(limb(x - 11, y, 2, x + 12, y, 2), team, { tone: 0.8 });
  p.paint(ellipse(x, 58, 4.6, 5), INK.bronze, { tone: 1 });
}

function infantry(p, team, general) {
  if (general) mantle(p, team);
  boots(p, team);
  coat(p, team, general);
  if (team === INK.ashur || team === INK.elam) {
    // 곧은 쇠칼
    p.paint(limb(76, 66, 2.6, 77, 54, 2.4), INK.leather, { tone: 0.6 }).paint(shape([[74, 54], [80, 54], [82, 24], [79, 14], [75, 24]], { round: 0.4 }), INK.steel, { tone: 0.8 }).paint(limb(71, 54, 2, 83, 54, 2), INK.bronze, { tone: 0.9 });
  } else p.paint(limb(77, 18, 1.8, 77, 84, 1.8), INK.leather, { tone: 0.8 }).paint(shape([[77, 0], [83, 12], [79, 20], [75, 20], [71, 12]], { round: 0.9 }), team === INK.kush ? INK.bronze : INK.steel, { tone: 0.7 });
  face(p);
  ashuricHat(p, team, general);
  arm(p, sleeve(team), [62, 53], [76, 60]);
  if (team === INK.ashur && !general) tower(p, team, 26); else buckler(p, team, 29, 62, 15, general);
}
function spear(p, team, general) {
  if (general) mantle(p, team);
  boots(p, team);
  coat(p, team, general);
  face(p);
  ashuricHat(p, team, general);
  p.paint(limb(3, 74, 1.9, 88, 25, 1.7), INK.leather, { tone: 0.9 }).paint(shape([[98, 18], [92, 29], [83, 32], [84, 22]], { round: 0.8 }), INK.steel, { tone: 0.8 }).paint(ellipse(80, 29.6, 3, 3), team, { tone: 0.7 });
  buckler(p, team, 35, 62, 13.5, general);
  arm(p, sleeve(team), [61, 53], [68, 38]);
}
function quiver(p, team) {
  p.paint(limb(24, 47, 6.4, 34, 68, 5), team, { tone: 0.2, detail: strips }).paint(limb(19, 46, 1.8, 30, 42, 1.8), INK.bronze, { tone: 0.9 });
  for (const [x, y] of [[16, 34], [21, 32], [26, 33]]) p.line(INK.bamboo, 3, x, y, x + 3, y + 11, 1).paint(ellipse(x, y, 2.4, 4), INK.snow);
}
function archer(p, team, general) {
  if (general) mantle(p, team);
  quiver(p, team);
  boots(p, team);
  coat(p, team, general);
  face(p);
  ashuricHat(p, team, general);
  // 엘람과 쿠시의 활은 사람 키에 가깝게 길다.
  const [x, y] = drawnBow(p, 82, 51, 0, { size: team === INK.elam || team === INK.kush ? 1.3 : 1.08, wood: INK.leather, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), sleeve(team), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, sleeve(team), [62, 53], [81, 52]);
}

// 낙타를 탄 사람은 말보다 높이 앉는다.
function mount(p, team, general, archerSeat) {
  if (team === INK.arab) {
    camel(p, 42, 86, 1.95, { load: null, coat: general ? INK.cream : INK.sand, tone: general ? 0 : -0.2 });
    p.paint(curve([[27, 49], [36, 42], [49, 42], [57, 49], [56, 61], [29, 61]]), team, { tone: 0.3, detail: (x) => (mod(x, 6) < 2 ? 1.6 : -0.2) });
    p.paint(limb(29, 61, 2, 56, 61, 2), INK.rome, { tone: 0.6, detail: tassels });
    return [0.6, 14, -2];
  }
  horse(p, team, general ? INK.black : archerSeat ? INK.ginger : INK.horse, { mane: INK.black, cloth: team });
  for (const [x, y] of [[69, 14], [74, 10], [79, 14]]) p.paint(ellipse(x, y + 4, 2.8, 8, (x - 74) * 5), general ? INK.snow : team, { tone: 0.8 });
  p.paint(ellipse(66, 57, 3, 4.6), INK.bronze, { tone: 0.8 });
  return [0.74, 5, 0];
}
function rider(p, team, general, archerSeat) {
  const seat = mount(p, team, general, archerSeat);
  const [s, dx, dy] = seat;
  const at = (x, y) => [x * s + dx, y * s + dy];
  p.place(...seat);
  if (general) mantle(p, team);
  coat(p, team, general);
  p.place();
  const [hx, hy] = at(52, 74);
  p.paint(limb(hx, hy, 5, hx + 6, hy + 10, 4), team === INK.arab ? INK.skin : INK.leather, { tone: 0.2 }).paint(ellipse(hx + 8, hy + 14, 5.4, 3.3), INK.leather, { tone: 0.6 });
  p.place(...seat);
  face(p);
  ashuricHat(p, team, general);
  p.place();
  return at;
}
function cavalry(p, team, general) {
  const at = rider(p, team, general, false);
  const high = team === INK.arab ? -4 : 0;
  p.paint(limb(26, 58 + high, 1.7, 86, 20 + high, 1.7), INK.leather, { tone: 0.9 }).paint(ellipse(83, 22 + high, 3.4, 3.4), team, { tone: 0.7 }).paint(shape([[96, 12 + high], [90, 23 + high], [84, 21 + high], [87, 14 + high]], { round: 0.8 }), INK.steel, { tone: 0.7 });
  const [ax, ay] = at(60, 53);
  p.paint(limb(ax, ay, 4.2, ax + 9, ay + 3, 3.4), sleeve(team), { tone: 0.2 }).paint(ellipse(ax + 11, ay + 2, 3.3, 3.2), INK.skin, { tone: 0.5 });
}
function horsearcher(p, team, general) {
  const at = rider(p, team, general, true);
  const high = team === INK.arab ? -4 : 0;
  const [x, y] = drawnBow(p, 79, 32 + high, -10, { size: 0.9, wood: INK.leather, tips: INK.bronze });
  const [bx, by] = at(37, 54);
  const [ax, ay] = at(61, 53);
  p.paint(limb(bx, by, 4.2, x, y, 3.4), sleeve(team), { tone: -0.2 }).paint(ellipse(x, y, 3.2, 3.1), INK.skin, { tone: 0.4 });
  p.paint(limb(ax, ay, 4, 75, 34 + high, 3.2), sleeve(team), { tone: 0.2 }).paint(ellipse(78, 33 + high, 3.3, 3.2), INK.skin, { tone: 0.5 });
}

// 살이 여덟인 큰 바퀴의 무거운 수레. 고삐 잡는 이와 활잡이가 함께 탄다.
export function crew(p, team, general, archerOf) {
  p.place(0.5, 9, 9.5);
  coat(p, team, false);
  face(p);
  ashuricHat(p, team, false);
  arm(p, sleeve(team), [62, 53], [80, 58]);
  p.place(0.58, -10, 5);
  if (archerOf) archerOf(p);
  else {
    coat(p, team, general);
    face(p);
    ashuricHat(p, team, general);
    const [x, y] = drawnBow(p, 82, 51, -6, { size: 0.95, wood: INK.leather, tips: INK.bronze });
    p.paint(limb(37, 54, 5.4, x, y + 1, 4.2), sleeve(team), { tone: -0.2 }).paint(ellipse(x, y, 4, 4), INK.skin, { tone: 0.4 });
    arm(p, sleeve(team), [62, 53], [81, 51]);
  }
  p.place();
}
function chariot(p, team, general) {
  nileChariot(p, team, general, { body: team === INK.ashur ? INK.horse : INK.leather, trim: INK.bronze, wear: general ? INK.snow : team, riders: () => crew(p, team, general) });
}

const robe = (p, ink, trim) => {
  p.paint(ellipse(41, 83, 7, 3.4), INK.leather).paint(ellipse(56, 83, 7, 3.4), INK.leather, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [67, 62], [71, 80], [58, 82], [48, 80], [38, 82], [25, 80], [30, 62]]), ink, { tone: 0.3, detail: (x) => (mod(x, 8) === 0 ? -1 : 0.2) });
  p.paint(curve([[36, 48], [44, 47], [60, 62], [68, 74], [66, 79], [54, 70], [40, 58]]), trim, { tone: 0.5, detail: tassels });
  p.paint(limb(26, 79, 2.4, 70, 79, 2.4), trim, { tone: 0.7, detail: tassels }).paint(limb(32, 65, 3, 64, 65, 3), trim, { tone: 0.6 });
};
// 점토판과 첨필을 든 학자
function strategist(p, team, general) {
  robe(p, general ? team : INK.cream, general ? INK.bronze : team);
  p.paint(limb(37, 54, 5, 62, 64, 4), general ? team : INK.cream, { tone: -0.2 });
  face(p);
  tresses(p, 52);
  squareBeard(p, 58);
  p.paint(curve([[27, 30], [26, 14], [34, 4], [50, 1], [63, 6], [68, 16], [69, 27], [54, 24], [40, 27]]), general ? team : INK.hair, { tone: 0.5, detail: general ? strips : ringlets });
  p.paint(limb(27, 27, 2.8, 69, 24.5, 2.8), general ? INK.bronze : team, { tone: 0.9 });
  p.paint(shape([[66, 44], [89, 40], [92, 66], [69, 70]], { round: 0.5 }), INK.adobe, { tone: 0.6, detail: (x, y) => (mod(y + x * 0.17, 5) < 2 && mod(x * 1.3 + Math.floor(y / 5) * 3, 5) < 3 ? -2.4 : 0.3) });
  p.paint(ellipse(66, 66, 4, 3.8), INK.skin, { tone: 0.4 });
  p.paint(limb(84, 30, 1.6, 79, 46, 1), INK.bamboo, { tone: 1.2 });
  p.paint(limb(62, 53, 5.4, 78, 40, 4), general ? team : INK.cream, { tone: 0.3 }).paint(ellipse(82, 36, 4, 3.8), INK.skin, { tone: 0.6 });
}
// 대야와 솔방울을 든 의원. 날개 달린 정령이 솔방울을 든 돋을새김을 떠올렸다.
function healer(p, team, general) {
  robe(p, INK.snow, team);
  face(p);
  tresses(p, 54);
  p.paint(curve([[26, 31], [26, 15], [36, 5], [54, 4], [66, 13], [69, 27], [54, 24], [39, 28]]), INK.snow, { tone: 0.4, detail: strips });
  p.paint(limb(27, 27, 3, 69, 24.5, 3), general ? INK.bronze : team, { tone: 0.9 });
  squareBeard(p, 55);
  p.line(INK.bronze, 3, 24, 58, 28, 48, 2).line(INK.bronze, 3, 36, 58, 31, 48, 2);
  p.paint(shape([[21, 58], [39, 58], [36, 74], [24, 74]], { round: 0.3 }), INK.bronze, { tone: 0.6, detail: strips }).paint(ellipse(30, 58, 9, 2.6), INK.water, { tone: 0.8 });
  p.paint(limb(36, 53, 5, 30, 48, 4), INK.snow, { tone: 0 }).paint(ellipse(30, 47, 4, 3.8), INK.skin, { tone: 0.4 });
  p.paint(ellipse(82, 38, 5.6, 9, 14), INK.leaf, { tone: 0.5, detail: (x, y) => (mod(x + y, 4) === 0 || mod(x - y + 100, 4) === 0 ? -1.2 : 0.6) });
  arm(p, INK.snow, [62, 53], [79, 50]);
}

// 갈대밭의 사자. general이면 갈기가 검고 크다. 암사자는 갈기 없이 몸을 낮춘다.
export function lion(p, team, general, mane = true) {
  const dy = mane ? 0 : 5;
  const at = (x, y) => [x, y + dy];
  const fur = (x, y) => (mod(x * 0.5 + y, 7) === 0 ? -0.5 : 0.1);
  const leg = (x1, y1, x2, y2, x3, tone) => {
    p.paint(limb(...at(x1, y1), 7, ...at(x2, y2), 4.6), team, { tone }).paint(limb(...at(x2, y2), 4.6, x3, 81, 3.8), team, { tone }).paint(ellipse(x3 + 3, 83, 6.4, 3.4), team, { tone: tone + 0.3 });
    for (const d of [1, 4, 7]) p.line(INK.leather, 0, x3 + d, 82, x3 + d, 85, 1);
  };
  p.paint(limb(...at(14, 50), 3, 4, 40 + dy, 2.6), team, { tone: -0.3 }).paint(limb(4, 40 + dy, 2.6, 8, 28 + dy, 2.4), team, { tone: 0 }).paint(ellipse(9, 25 + dy, 4, 5.4, 20), general ? INK.black : INK.leather, { tone: 0.5 });
  leg(26, 60, 32, 72, 28, -1);
  leg(58, 60, 66, 70, 68, -1);
  p.paint(curve([at(8, 52), at(14, 43), at(34, 42), at(56, 40), at(70, 46), at(68, 64), at(50, 68), at(30, 65), at(14, 66)]), team, { tone: 0.2, detail: fur });
  p.paint(curve([at(28, 63), at(48, 66), at(62, 64), at(50, 70), at(34, 68)]), INK.cream, { tone: 0.2 });
  leg(18, 58, 12, 72, 14, 0.2);
  leg(60, 60, 58, 72, 52, 0.4);
  if (mane) {
    const shag = (x, y) => (Math.sin(x * 1.1) + Math.cos(y * 0.8 + x * 0.4) > 0.5 ? -1.1 : 0.4);
    p.paint(curve([[52, 38], [54, 20], [66, 10], [80, 12], [88, 24], [86, 44], [80, 60], [66, 70], [54, 60]]), general ? INK.black : INK.horse, { tone: general ? 1 : 0.4, detail: shag });
  }
  // 으르렁거리는 얼굴
  for (const [x, y] of mane ? [[66, 18], [82, 17]] : [[66, 22], [80, 21]]) p.paint(ellipse(x, y + dy, 4.4, 4.6), team, { tone: 0.1 }).paint(ellipse(x + 0.4, y + 1 + dy, 2.2, 2.6), INK.leather, { tone: 0.5 });
  p.paint(ellipse(75, 31 + dy, 13, 13), team, { tone: 0.6 });
  p.paint(curve([at(74, 32), at(84, 29), at(92, 34), at(91, 42), at(80, 45), at(72, 41)]), INK.cream, { tone: 0.5 });
  p.paint(curve([at(77, 41), at(90, 40), at(88, 50), at(80, 52), at(75, 47)]), INK.rome, { tone: -0.7 });
  for (const x of [79, 88]) p.paint(shape([at(x - 1.8, 40), at(x + 1.8, 40), at(x, 46)], { round: 0.1 }), INK.snow, { tone: 1.4 });
  p.paint(curve([at(77, 50), at(88, 49), at(85, 55), at(79, 55)]), INK.cream, { tone: 0.2 });
  p.paint(ellipse(90, 33 + dy, 3.4, 2.6), INK.black, { tone: 0.6 });
  for (const x of [72, 81]) p.paint(ellipse(x, 28 + dy, 2.8, 2.2, 14), INK.yellow, { tone: 1.2 }).dot(INK.black, -1, x, 27 + dy, 2, 3).line(INK.leather, 0, x - 3, 24 + dy, x + 3, 26 + dy, 2);
}
export const lioness = (p, team, general) => {
  lion(p, team, false, false);
  // 흉터
  if (general) for (const [x, y] of [[36, 50], [41, 51], [46, 50]]) p.line(INK.jujube, 2, x, y, x - 3, y + 10, 2);
};
export const lions = { cavalry: lion, infantry: lioness };
export const ashuric = { infantry, spear, archer, cavalry, horsearcher, chariot, strategist, healer };
