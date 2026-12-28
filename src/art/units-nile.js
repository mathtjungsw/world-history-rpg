import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { ANATOLIA } from './units-suppiluliuma.js';
import { arm, drawnBow, face, horse, legs, scales } from './unit-parts.js';

// 기원전 15세기 이집트와 서아시아의 부대. 신전의 돋을새김과 무덤 벽화를 따르고, 자세한 차림은 게임용 각색이다.
// 이집트 군사는 짧은 가발과 흰 아마 치마, 위가 둥근 쇠가죽 방패를 갖추고, 미탄니 군사는 청동 비늘 투구를 쓴다.
export const NILE = new Set([INK.kemet, INK.kadesh, INK.canaan, INK.mitanni, INK.shasu, ...ANATOLIA.map(([ink]) => ink)]);

const plume = (x, y) => (Math.floor(x * 0.8 + y) % 5 === 0 ? -1 : 0.3);
const curls = (x, y) => (Math.floor(y) % 4 === 0 ? -1.1 : Math.floor(x + (Math.floor(y / 4) % 2) * 2) % 4 === 0 ? -0.7 : 0.3);
const stripes = (x, y) => (Math.floor(y + x * 0.2) % 6 < 2 ? -1.6 : 0.4);
const hidePatch = (x, y) => (Math.sin(x * 0.5 + 1) * Math.cos(y * 0.42) > 0.35 ? -2.4 : 0.3);
const straw = (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1);

const HEADS = {
  // 목덜미를 덮는 짧은 가발. 장수는 금띠를 두르고 타조 깃을 꽂는다.
  kemet(p, team, general) {
    if (general) for (const [x, turn] of [[31, -20], [39, -8]]) p.paint(ellipse(x, 0, 4, 12, turn), INK.snow, { tone: 0.8, detail: plume });
    p.paint(curve([[29, 24], [22, 36], [21, 54], [33, 57], [39, 46], [38, 30]]), INK.hair, { tone: 0.4, detail: curls });
    if (general) for (const y of [50, 54]) p.paint(limb(22, y, 1.2, 35, y + 1, 1.2), INK.bronze, { tone: 1 });
    p.paint(curve([[25, 32], [26, 16], [37, 7], [55, 7], [66, 15], [68, 28], [52, 26], [38, 30]]), INK.hair, { tone: 0.7, detail: curls });
    p.paint(limb(27, 28, general ? 3.2 : 2.6, 67, 25, general ? 3.2 : 2.6), general ? INK.bronze : team, { tone: 0.8 });
    if (general) for (const x of [36, 48, 60]) p.paint(ellipse(x, 28.6 - (x - 27) * 0.075, 1.9, 2.2), x === 48 ? INK.rome : INK.kemet, { tone: 1 });
  },
  // 어깨까지 기른 머리에 띠를 두르고 턱수염이 뾰족하다. 장수는 청동 고깔 투구를 쓴다.
  levant(p, team, general) {
    p.paint(curve([[29, 24], [21, 36], [20, 54], [31, 59], [39, 48], [38, 30]]), INK.hair, { tone: 0.4, detail: curls });
    p.paint(curve([[44, 45], [54, 47], [64, 42], [63, 53], [57, 63], [49, 55]]), INK.hair, { tone: 0.4, detail: straw });
    if (general) {
      p.paint(curve([[46, 2], [36, -8], [22, -6], [13, 8], [12, 24], [19, 12], [30, 4], [42, 8]]), team, { tone: 0.6, detail: plume });
      p.paint(shape([[27, 27], [33, 13], [46, -4], [50, -4], [62, 13], [68, 25], [48, 23]], { round: 0.8 }), INK.bronze, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
    } else p.paint(curve([[25, 30], [27, 15], [38, 7], [55, 7], [66, 15], [68, 27], [52, 24], [38, 28]]), INK.hair, { tone: 0.5, detail: curls });
    p.paint(limb(27, 27, 2.8, 68, 24, 2.8), team, { tone: 0.8 });
  },
  // 목까지 내려오는 청동 비늘 투구와 말총 술
  mitanni(p, team, general) {
    p.paint(curve([[29, 25], [21, 38], [21, 55], [33, 59], [41, 49], [40, 28]]), INK.bronze, { tone: -0.2, detail: scales });
    p.paint(curve([[48, -4], [38, -13], [25, -10], [15, 2], [11, 20], [19, 10], [29, 0], [45, 4]]), general ? INK.snow : team, { tone: 0.6, detail: plume });
    p.paint(curve([[27, 27], [30, 12], [41, 1], [48, -5], [55, 1], [65, 12], [69, 26], [48, 24]]), INK.bronze, { tone: 0.5, detail: scales });
    p.paint(limb(27, 27, 2.8, 69, 25, 2.8), team, { tone: 0.8 });
    p.paint(curve([[46, 45], [55, 47], [64, 43], [61, 54], [54, 58], [48, 53]]), INK.hair, { tone: 0.3, detail: straw });
  },
  // 사막의 샤수. 머리를 천으로 감아 뒤로 늘어뜨린다.
  shasu(p, team, general) {
    p.paint(curve([[30, 24], [19, 30], [13, 46], [15, 62], [23, 60], [27, 44], [35, 32]]), general ? INK.cream : team, { tone: 0.1, detail: stripes });
    p.paint(curve([[24, 29], [25, 15], [36, 6], [55, 6], [68, 14], [70, 26], [54, 24], [38, 28]]), general ? INK.cream : team, { tone: 0.4, detail: stripes });
    p.paint(limb(26, 27, 2.6, 69, 25, 2.6), general ? team : INK.cream, { tone: 0.7 });
    p.paint(curve([[43, 45], [54, 47], [65, 42], [64, 52], [56, 60], [47, 54]]), INK.hair, { tone: 0.4, detail: straw });
  },
};
const STYLE = new Map([[INK.kemet, HEADS.kemet], [INK.kadesh, HEADS.levant], [INK.canaan, HEADS.levant], [INK.mitanni, HEADS.mitanni], [INK.shasu, HEADS.shasu], ...ANATOLIA]);
export const crown = (p, team, general) => STYLE.get(team)(p, team, general);

// 흰 아마 치마와 가슴의 띠. 장수는 청동 비늘을 단 갑옷을 입는다.
function torso(p, team, general) {
  const cloth = team === INK.kemet ? INK.cream : team;
  p.paint(curve([[33, 63], [63, 63], [68, 78], [58, 80], [48, 77], [38, 80], [28, 78]]), cloth, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.1) });
  if (team === INK.kemet) p.paint(shape([[45, 64], [53, 64], [55, 79], [43, 79]], { round: 0.3 }), team, { tone: 0.5 });
  const mail = general || team === INK.mitanni;
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 67], [34, 67], [32, 57]]), mail ? INK.bronze : team === INK.kemet ? INK.skin : INK.cream, { tone: mail ? 0 : 0.3, detail: mail ? scales : undefined });
  if (!mail) p.paint(limb(37, 49, 2.2, 61, 64, 2.2), team === INK.kemet ? INK.leather : team, { tone: 0.6 });
  p.paint(limb(33, 66, 2.6, 63, 66, 2.6), team, { tone: 0.6 }).paint(ellipse(48, 66, 3, 2.8), INK.bronze, { tone: 0.6 });
  // 구슬을 꿴 넓은 목걸이
  p.paint(curve([[35, 48], [48, 45], [61, 48], [57, 54], [48, 56], [39, 54]]), general ? INK.bronze : team, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) });
}
const sleeve = (team) => (team === INK.kemet ? INK.skin : team);

function mantle(p, team) {
  p.paint(curve([[38, 47], [27, 54], [18, 70], [15, 82], [28, 81], [40, 78], [46, 60]]), team, { tone: -0.5, detail: (x) => (Math.floor(x + 2) % 7 < 2 ? -0.9 : 0) });
}

// 쇠가죽을 씌운 방패. 이집트 것은 위가 둥글고, 서아시아 것은 네모나다.
function shield(p, team, x, y, size = 1) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const edge = team === INK.kemet
    ? [at(-13, 20), at(-13, -6), at(-9, -17), at(0, -21), at(9, -17), at(13, -6), at(13, 20)]
    : [at(-12, 19), at(-13, -17), at(0, -19), at(13, -17), at(12, 19)];
  p.paint(shape(edge, { round: 0.6 }), team, { tone: 0.3 });
  p.paint(shape(edge.map(([a, b]) => [x + (a - x) * 0.78, y + (b - y) * 0.82]), { round: 0.6 }), team === INK.kemet ? INK.cream : INK.leather, { tone: 0.4, detail: team === INK.kemet ? hidePatch : straw });
  p.paint(ellipse(...at(0, -2), 4 * size, 4 * size), INK.bronze, { tone: 0.8 });
}

// 낫처럼 휜 청동 칼(코페시)
export function khopesh(p, x, y, size = 1) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(limb(...at(0, 6), 2.2 * size, ...at(0, -10), 2 * size), INK.leather, { tone: 0.6 });
  p.paint(curve([at(-2.4, -9), at(-1, -20), at(6, -27), at(14, -34), at(13, -44), at(5, -47), at(12, -49), at(20, -42), at(20, -31), at(11, -22), at(3, -9)]), INK.bronze, { tone: 1.1 });
  p.paint(limb(...at(-4, -9), 1.7 * size, ...at(5, -9), 1.7 * size), INK.bronze, { tone: 0.6 });
}

export function infantry(p, team, general) {
  if (general) mantle(p, team);
  legs(p);
  torso(p, team, general);
  if (team === INK.shasu || team === INK.canaan) {
    p.paint(limb(77, 20, 1.7, 77, 84, 1.7), INK.leather, { tone: 0.8 }).paint(shape([[77, 3], [82, 13], [79, 20], [75, 20], [72, 13]], { round: 0.9 }), INK.bronze, { tone: 1 });
  } else khopesh(p, 76, 60);
  face(p);
  crown(p, team, general);
  arm(p, sleeve(team), [62, 53], [76, 60]);
  shield(p, team, 29, 61);
}

export function spear(p, team, general) {
  if (general) mantle(p, team);
  legs(p);
  torso(p, team, general);
  face(p);
  crown(p, team, general);
  p.paint(limb(3, 74, 1.9, 88, 25, 1.7), INK.leather, { tone: 0.9 }).paint(shape([[96, 20], [90, 29], [82, 32], [84, 23]], { round: 0.8 }), INK.bronze, { tone: 1.1 }).paint(ellipse(80, 29.5, 3, 3), team, { tone: 0.6 });
  shield(p, team, 34, 62, 0.86);
  arm(p, sleeve(team), [61, 53], [68, 38]);
}

export function archer(p, team, general) {
  if (general) mantle(p, team);
  p.paint(limb(25, 47, 6, 34, 67, 5), team, { tone: 0.2 }).paint(limb(20, 46, 1.6, 30, 43, 1.6), INK.bronze, { tone: 0.8 });
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) p.line(INK.bamboo, 3, x, y, x + 3, y + 10, 1).paint(ellipse(x, y, 2.4, 4), INK.cream);
  legs(p);
  torso(p, team, general);
  face(p);
  crown(p, team, general);
  const [x, y] = drawnBow(p, 82, 51, 0, { size: 1.05, wood: INK.leather, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), sleeve(team), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, sleeve(team), [62, 53], [81, 52]);
}

const robe = (p, ink, trim) => {
  p.paint(ellipse(41, 83, 7, 3.4), INK.leather).paint(ellipse(56, 83, 7, 3.4), INK.leather, { tone: 0.4 });
  p.paint(curve([[37, 47], [59, 47], [65, 62], [69, 80], [58, 82], [48, 80], [38, 82], [27, 80], [31, 62]]), ink, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.1) });
  p.paint(curve([[35, 48], [48, 45], [61, 48], [58, 55], [48, 58], [38, 55]]), trim, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) });
  p.paint(limb(33, 65, 2.8, 63, 65, 2.8), trim, { tone: 0.5 });
};

// 갈대 붓과 파피루스를 든 서기
export function strategist(p, team, general) {
  robe(p, INK.cream, team);
  p.paint(limb(36, 54, 5, 29, 65, 4.4), INK.skin, { tone: -0.1 });
  face(p);
  crown(p, team, false);
  if (general) p.paint(limb(27, 28, 2.8, 67, 25, 2.8), INK.bronze, { tone: 1 });
  // 어깨에 멘 필갑
  p.paint(shape([[13, 54], [21, 51], [30, 72], [22, 76]], { round: 0.4 }), INK.leather, { tone: 0.6 }).paint(ellipse(19, 57, 2, 2), INK.rome, { tone: 1 }).paint(ellipse(21.4, 62.4, 2, 2), INK.black, { tone: 0.6 });
  p.paint(shape([[69, 34], [92, 30], [94, 57], [71, 61]], { round: 0.2 }), INK.bamboo, { tone: 1, detail: (x, y) => (Math.floor(y + x * 0.17) % 5 === 0 && Math.floor(x) % 7 > 1 ? -2.4 : 0.2) });
  p.paint(limb(68, 34, 2.4, 71, 62, 2.4), INK.bamboo, { tone: 0.4 }).paint(limb(93, 29, 2.4, 95, 57, 2.4), INK.bamboo, { tone: 0.2 });
  arm(p, INK.skin, [61, 54], [74, 58]);
}

// 약그릇과 연꽃 지팡이를 든 의원
export function healer(p, team, general) {
  p.paint(shape([[13, 45], [33, 43], [34, 68], [14, 70]], { round: 0.4 }), INK.bamboo, { tone: 0.3, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  robe(p, INK.snow, general ? INK.bronze : team);
  face(p);
  if (team === INK.kemet) p.paint(ellipse(46, 24, 19, 15.5), INK.skin, { tone: 0.5, clip: (x, y) => y < 27 - (x - 46) * 0.1 || x < 33 }).paint(limb(28, 27, 2.4, 66, 25, 2.4), general ? INK.bronze : team, { tone: 0.8 });
  else crown(p, team, false);
  p.paint(limb(77, 26, 1.8, 77, 84, 1.8), INK.leather, { tone: 0.8 });
  for (const [dx, dy, turn] of [[-7, 2, -42], [7, 2, 42], [-3.4, -3, -18], [3.4, -3, 18], [0, -4, 0]]) p.paint(ellipse(77 + dx, 17 + dy, 3.6, 9, turn), INK.water, { tone: 0.8 });
  p.paint(ellipse(77, 27, 4.4, 3.4), INK.leaf, { tone: 0.8 });
  p.paint(curve([[21, 60], [39, 60], [36, 69], [24, 69]]), INK.kemet, { tone: 0.8 }).paint(ellipse(30, 60, 9, 2.4), INK.leaf, { tone: 0.4 });
  p.paint(limb(36, 54, 5, 33, 63, 4), INK.skin, { tone: 0 });
  arm(p, INK.skin, [62, 53], [76, 60]);
}

// 바퀴살이 여섯인 가벼운 수레. body는 수레의 재료
export function car(p, team, body = INK.leather, trim = INK.bronze) {
  p.paint(limb(24, 68, 1.6, 62, 60, 1.6), INK.leather, { tone: 0.7 });
  p.paint(curve([[4, 50], [10, 47], [32, 47], [37, 53], [36, 68], [6, 70], [3, 62]]), body, { tone: 0.4, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 8 === 0 ? -0.9 : 0.1) });
  p.paint(limb(4, 50, 1.6, 36, 49, 1.6), trim, { tone: 1 }).paint(limb(5, 69, 1.6, 36, 67, 1.6), trim, { tone: 0.8 });
  p.paint(shape([[10, 53], [30, 52], [31, 65], [9, 66]], { round: 0.2 }), team, { tone: 0.4 });
  // 옆에 건 활집
  p.paint(shape([[24, 44], [31, 42], [23, 66], [16, 65]], { round: 0.6 }), INK.leather, { tone: 0.8 }).paint(limb(25, 45, 1.2, 31, 43, 1.2), trim, { tone: 1 });
}
export function wheel(p, x, y, r, rim = INK.leather, spoke = INK.bronze) {
  const ring = { box: [x - r - 1, y - r - 1, x + r + 1, y + r + 1], at: (px, py) => { const d = Math.hypot(px - x, py - y); return d <= r && d >= r - 3 ? [(px - x) / r * 0.6, (py - y) / r * 0.6, 0.7] : null; } };
  for (let i = 0; i < 6; i += 1) p.paint(limb(x, y, 1, x + Math.cos(i * Math.PI / 3 + 0.26) * (r - 2), y + Math.sin(i * Math.PI / 3 + 0.26) * (r - 2), 1), spoke, { tone: 0.8 });
  p.paint(ring, rim, { tone: 0.8 }).paint(ellipse(x, y, 2.6, 2.6), spoke, { tone: 1 });
}

// 두 마리 말이 끄는 전차. 마부가 고삐를 잡고 활잡이가 쏜다. riders를 주면 탄 사람을 바꿔 그린다.
export function chariot(p, team, general, { coat = general ? INK.horse : INK.ginger, body, trim, riders, wear } = {}) {
  p.place(0.66, 35.5, 26);
  horse(p, team, INK.leather, { mane: INK.black, cloth: team });
  p.place(0.68, 31, 29);
  horse(p, team, coat, { mane: INK.black, cloth: team });
  if (general || wear) for (const [x, y] of [[70, 12], [75, 8], [80, 12]]) p.paint(ellipse(x, y, 3, 9, (x - 75) * 5), wear ?? team, { tone: 0.8 });
  p.place();
  if (riders) riders(p, team);
  else {
    // 마부
    p.place(0.5, 9, 9.5);
    torso(p, team, false);
    face(p);
    crownOf(p, team, false);
    arm(p, sleeveOf(team), [62, 53], [80, 58]);
    p.place(0.58, -10, 6);
    torso(p, team, general);
    face(p);
    crownOf(p, team, general);
    const [x, y] = drawnBow(p, 82, 51, -6, { size: 0.95, wood: INK.leather, tips: INK.bronze });
    p.paint(limb(37, 54, 5.4, x, y + 1, 4.2), sleeveOf(team), { tone: -0.2 }).paint(ellipse(x, y, 4, 4), INK.skin, { tone: 0.4 });
    arm(p, sleeveOf(team), [62, 53], [81, 51]);
    p.place();
  }
  p.line(INK.leather, 3, 50, 39, 76, 57, 1);
  car(p, team, body, trim);
  wheel(p, 19, 73, 12, trim ? INK.bronze : INK.leather, INK.bronze);
}
// 다른 진영이 전차를 탈 때(시험과 뒷날의 열전)에는 가나안 사람의 머리 모양을 쓴다.
const crownOf = (p, team, general) => (STYLE.get(team) ?? HEADS.levant)(p, team, general);
const sleeveOf = (team) => sleeve(team);

// 이 땅의 사람들은 햇볕에 그을렸다.
export const tanned = (ink) => (ink === INK.skin ? INK.tan : ink);
export const nile = { infantry, spear, archer, strategist, healer, chariot };

// 사람을 태우지 않은 들코끼리. 우두머리는 엄니가 길다.
export function wild(p, team, general) {
  const wrinkle = (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 7 === 0 ? -0.8 : 0.1);
  const leg = (x, tone) => {
    p.paint(limb(x, 60, 9, x + 1, 80, 7), team, { tone, detail: wrinkle });
    for (const dx of [-4, 1, 6]) p.dot(INK.cream, 3, x + dx - 1, 82, 3, 3);
  };
  p.paint(curve([[12, 36], [5, 44], [4, 58], [7, 66], [10, 64], [9, 52], [16, 42]]), team, { tone: -0.5 });
  leg(30, -1.2);
  leg(66, -1.2);
  p.paint(ellipse(42, 45, 36, general ? 27 : 23), team, { detail: wrinkle });
  leg(18, -0.1);
  leg(54, -0.1);
  // 치켜든 코
  p.paint(limb(80, 38, 8, 90, 34, 5), team, { detail: wrinkle }).paint(limb(90, 34, 5, 90, 16, 3.6), team, { tone: 0.3, detail: wrinkle }).paint(limb(90, 16, 3.6, 82, 9, 3), team, { tone: 0.5 });
  p.paint(ellipse(72, 34, 17, 18), team, { tone: 0.3, detail: wrinkle });
  p.paint(limb(80, 47, 3.6, 91, 53, 2.6), INK.cream, { tone: 0.8 }).paint(limb(91, 53, 2.4, general ? 95 : 94, general ? 44 : 49, 1.4), INK.cream, { tone: 1.2 });
  p.paint(curve([[74, 48], [82, 48], [80, 56], [73, 55]]), INK.rome, { tone: -0.4 });
  p.dot(INK.hair, -1, 79, 31, 4, 4).dot(INK.cream, 4, 81, 31).line(team, 0, 77, 28, 84, 29, 1);
  p.paint(ellipse(60, 38, 13, 17, 14), team, { tone: 0.6, detail: wrinkle }).paint(ellipse(61, 39, 9, 13, 14), INK.skin, { tone: -1.4, edge: false });
  if (general) for (const [x, y] of [[26, 26], [44, 21]]) p.line(INK.leather, 3, x, y, x - 7, y - 14, 1).paint(ellipse(x - 7, y - 15, 2, 3.6), INK.cream, { tone: 0.6 });
}
