import { INK } from './palette.js';
import { Pixels, SIZE, curve, ellipse, limb, noise, shape } from './pixels.js';
import { flat } from './terrain.js';

// 장수 초상화. 생김새는 게임용 각색이며, 참고한 기록은 DEVELOPMENT_PLAN.md에 적는다.

const scales = (x, y) => {
  const row = Math.floor(y / 7);
  if (y % 7 < 1) return -1.4;
  return (x + (row % 2) * 4) % 8 < 1 ? -1 : 0.25;
};
const strands = (x, y) => (Math.floor(x + y * 0.25) % 4 === 0 ? -1 : 0.2);

// 털과 가죽
const tuft = (x, y) => noise(Math.floor(x / 2), Math.floor(y / 2), 5) < 0.3;

function background(p, team) {
  p.paint(shape([[0, 0], [SIZE, 0], [SIZE, SIZE], [0, SIZE]], { round: 0 }), team, {
    tone: -1.9,
    detail: (x, y) => 1.7 - Math.hypot(x - 40, y - 36) / 28,
  });
}

function robe(p, team) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), team, {
    detail: (x) => (Math.floor(x) % 13 === 0 ? -0.8 : 0),
  });
  p.paint(shape([[38, 70], [48, 92], [44, 100], [28, 76]], { round: 0.3 }), INK.cream);
  p.paint(shape([[58, 70], [44, 100], [54, 100], [68, 76]], { round: 0.3 }), INK.cream, { tone: -0.4 });
}

function armor(p, team, metal) {
  p.paint(curve([[10, 104], [14, 82], [36, 73], [60, 73], [82, 82], [86, 104]]), metal, { detail: scales });
  p.paint(ellipse(13, 90, 15, 13), metal, { tone: 0.2, detail: scales });
  p.paint(ellipse(83, 90, 15, 13), metal, { tone: -0.2, detail: scales });
  p.paint(limb(30, 77, 5.5, 66, 77, 5.5), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
}

// 얼굴. wide는 볼 너비, chin은 턱 끝 높이, jaw는 턱 너비다.
function head(p, ink, { wide = 21, chin = 73, jaw = 10 } = {}) {
  p.paint(limb(48, 62, 9.5, 48, 76, 10.5), ink, { tone: -0.9 });
  p.paint(ellipse(48 - wide, 49, 4, 7), ink).paint(ellipse(48 + wide, 49, 4, 7), ink, { tone: -0.5 });
  p.paint(curve([
    [48, 19], [48 - wide + 4, 26], [48 - wide, 44], [48 - wide + 3, 58], [48 - jaw, chin - 3],
    [48, chin], [48 + jaw, chin - 3], [48 + wide - 3, 58], [48 + wide, 44], [48 + wide - 4, 26],
  ]), ink, { tone: 0.55, contrast: 2.5 });
}

// brow: 눈썹 바깥쪽이 올라간 정도, open: 눈 높이, thick: 눈썹 굵기
function features(p, ink, { brow = 1, open = 4, thick = 2, mouth = 'calm', nose = 11, lash = false } = {}) {
  for (const side of [-1, 1]) {
    const x = 48 + side * 10;
    p.dot(INK.cream, 4, x - 4, 46, 8, open).dot(INK.cream, 2, x - 4, 46, 8, 1);
    p.dot(INK.hair, -1, x - 2, 46, 4, open).dot(INK.leather, 2, x - 1, 47, 2, Math.max(1, open - 2));
    p.dot(INK.cream, 4, x - 1, 46, 1, 1);
    p.line(INK.hair, -1, x - 5, 45, x + 4, 45);
    if (lash) p.dot(INK.hair, -1, x + (side > 0 ? 4 : -6), 44, 2, 1);
    p.line(ink, 1, x - 3, 47 + open, x + 3, 47 + open);
    p.line(INK.hair, 0, x - side * 6, 41, x + side * 6, 41 - brow * 2, thick);
  }
  // 코
  p.line(ink, 1, 50, 45, 51, 45 + nose - 3).dot(ink, 4, 47, 44, 2, nose - 2);
  p.dot(ink, 0, 45, 44 + nose, 2, 1).dot(ink, 0, 50, 44 + nose, 3, 1).dot(ink, 4, 47, 42 + nose, 2, 2);
  const y = 61;
  if (mouth === 'shout') p.dot(ink, -1, 42, y - 1, 12, 5).dot(INK.cream, 4, 43, y - 1, 10, 2);
  else {
    p.line(ink, -1, 43, y, 53, y);
    p.dot(ink, 1, 45, y + 2, 6, 1);
    if (mouth === 'smile') p.dot(ink, -1, 41, y - 1, 2, 1).dot(ink, -1, 54, y - 1, 2, 1);
    if (mouth === 'frown') p.dot(ink, -1, 41, y + 1, 2, 1).dot(ink, -1, 54, y + 1, 2, 1);
  }
}

function moustache(p, drop = 4, hair = INK.hair) {
  p.paint(curve([[47, 57], [40, 57], [35, 60 + drop], [38, 60 + drop], [43, 60], [47, 60]]), hair, { tone: 0.5 });
  p.paint(curve([[49, 57], [56, 57], [61, 60 + drop], [58, 60 + drop], [53, 60], [49, 60]]), hair, { tone: 0.2 });
}

function hairline(p, y = 34, hair = INK.hair) {
  p.paint(curve([[25, 46], [25, 28], [34, 16], [48, 12], [62, 16], [71, 28], [71, 46], [67, 40], [62, y - 2], [48, y - 5], [34, y - 2], [29, 40]]), hair, {
    tone: 0.5, detail: strands,
  });
}

function warHelmet(p, team, metal) {
  p.paint(curve([[23, 40], [20, 56], [24, 68], [32, 66], [29, 52], [31, 40]]), metal, { detail: scales });
  p.paint(curve([[73, 40], [76, 56], [72, 68], [64, 66], [67, 52], [65, 40]]), metal, { tone: -0.4, detail: scales });
  p.paint(ellipse(48, 34, 27, 25), metal, { clip: (x, y) => y < 36, detail: (x) => (Math.floor(x - 48) % 11 === 0 ? -1.2 : 0) });
  p.paint(limb(22, 36, 3.6, 74, 36, 3.6), INK.bronze, { tone: 0.2 });
}

const DRAW = {
  // 높은 코와 멋진 수염, 대나무 껍질로 만든 관
  liubang(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 72 });
    p.paint(curve([[29, 56], [33, 66], [36, 82], [44, 93], [48, 97], [52, 93], [60, 82], [63, 66], [67, 56], [59, 64], [48, 65], [37, 64]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { nose: 13, mouth: 'smile', brow: 1.2 });
    moustache(p, 6);
    hairline(p, 35);
    p.paint(shape([[33, 24], [34, 3], [62, 3], [63, 24]], { round: 0.6 }), INK.bamboo, { detail: (x) => (Math.floor(x) % 5 === 0 ? -1.3 : 0.2) });
    p.paint(limb(30, 25, 3, 66, 25, 3), INK.bronze, { tone: 0.3 });
    p.paint(limb(24, 14, 1.6, 72, 14, 1.6), INK.bronze, { tone: 0.6 });
  },
  // 곤두선 머리카락과 부릅뜬 눈
  fankuai(p, team) {
    armor(p, team, INK.leather);
    p.paint(curve([[21, 48], [16, 34], [22, 32], [17, 18], [28, 20], [27, 6], [39, 13], [46, 1], [54, 12], [67, 4], [67, 18], [79, 17], [74, 31], [81, 34], [75, 48]]), INK.hair, { tone: 0.5, detail: strands });
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 14 });
    p.paint(curve([[24, 50], [25, 66], [33, 80], [41, 84], [48, 88], [55, 84], [63, 80], [71, 66], [72, 50], [65, 58], [58, 57], [48, 56], [38, 57], [31, 58]]), INK.hair, { tone: 0.5, detail: strands });
    features(p, INK.tan, { brow: 3, open: 6, thick: 4, mouth: 'shout', nose: 10 });
    p.paint(curve([[24, 33], [27, 20], [38, 14], [48, 12], [58, 14], [69, 20], [72, 33], [48, 30]]), INK.hair, { tone: 0.5, detail: strands, edge: false });
    p.paint(limb(24, 31, 4.4, 72, 31, 4.4), team, { tone: 0.5 });
  },
  xiahouying(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 73 });
    p.paint(curve([[41, 66], [48, 65], [55, 66], [53, 76], [48, 80], [43, 76]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 0.5, thick: 3 });
    moustache(p, 2);
    p.paint(curve([[44, 12], [36, 2], [48, -4], [60, 2], [52, 12]]), team, { tone: 0.3, detail: strands });
    warHelmet(p, team, INK.iron);
    p.paint(ellipse(48, 27, 5, 6), INK.bronze, { tone: 0.6 });
  },
  // 곱상한 얼굴의 책사
  zhangliang(p, team) {
    robe(p, INK.cream);
    p.paint(shape([[40, 70], [48, 86], [56, 70], [62, 72], [50, 100], [46, 100], [34, 72]], { round: 0.4 }), team);
    p.paint(curve([[27, 34], [22, 54], [24, 76], [32, 80], [33, 60], [31, 44]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [74, 54], [72, 76], [64, 80], [63, 60], [65, 44]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 18, chin: 71, jaw: 7 });
    features(p, INK.pale, { brow: 0.4, thick: 1, mouth: 'smile', nose: 10, lash: true });
    hairline(p, 33);
    p.paint(curve([[32, 24], [35, 6], [48, 1], [61, 6], [64, 24], [48, 21]]), INK.black, { tone: 0.7 });
    p.paint(limb(31, 24, 2.6, 65, 24, 2.6), team, { tone: 0.6 });
    p.paint(ellipse(48, 22, 3.6, 4), INK.chu, { tone: 1 });
  },
  // 큰 체격의 맹장
  xiangyu(p, team) {
    p.paint(curve([[4, 100], [8, 66], [20, 58], [76, 58], [88, 66], [92, 100]]), team, { tone: -0.8, detail: strands });
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 14 });
    p.paint(curve([[27, 54], [29, 66], [37, 76], [48, 80], [59, 76], [67, 66], [69, 54], [62, 64], [48, 66], [34, 64]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 3, open: 4, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 1);
    p.paint(curve([[41, 14], [22, 4], [6, 12], [2, 34], [10, 26], [20, 22], [32, 22]]), team, { tone: 0.3, detail: strands });
    p.paint(curve([[55, 14], [74, 4], [90, 12], [94, 34], [86, 26], [76, 22], [64, 22]]), team, { detail: strands });
    warHelmet(p, team, INK.black);
    p.paint(shape([[48, 6], [57, 24], [52, 34], [44, 34], [39, 24]], { round: 0.8 }), INK.bronze, { tone: 0.7 });
  },
  zhoubo(p, team) {
    p.paint(limb(80, 28, 3, 66, 98, 3), INK.bronze).line(INK.cream, 4, 86, 30, 74, 96);
    armor(p, team, INK.leather);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 13 });
    p.paint(curve([[29, 56], [32, 68], [40, 77], [48, 80], [56, 77], [64, 68], [67, 56], [60, 65], [48, 67], [36, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 0.8, thick: 3, mouth: 'frown' });
    p.paint(ellipse(48, 9, 8, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 4.6, 69, 30, 4.6), team, { tone: 0.4 });
    p.paint(ellipse(48, 30, 4.5, 4.5), INK.bronze, { tone: 0.6 });
  },
  qinCaptain(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: -0.6, thick: 3, mouth: 'smile', nose: 10 });
    moustache(p, 5);
    p.paint(curve([[30, 24], [28, 6], [40, 10], [48, 2], [56, 10], [68, 6], [66, 24]]), team, { tone: 0.6, detail: strands });
    hairline(p, 34);
    p.paint(limb(28, 25, 3.4, 68, 25, 3.4), INK.bronze, { tone: 0.3 });
  },
  hanxin(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 19, chin: 73, jaw: 9 });
    p.paint(curve([[43, 66], [48, 65], [53, 66], [52, 80], [48, 87], [44, 80]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 1.8, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 3);
    p.paint(curve([[43, 8], [30, -2], [48, -6], [66, -2], [53, 8]]), team, { tone: 0.5, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(shape([[48, 12], [55, 26], [48, 34], [41, 26]], { round: 0.6 }), team, { tone: 0.8 });
  },
  guanying(p, team) {
    p.paint(limb(12, 20, 2.6, 26, 100, 3), INK.leather, { tone: 0.6 });
    p.paint(shape([[8, 2], [17, 18], [11, 24], [4, 18]], { round: 0.6 }), INK.steel);
    armor(p, team, INK.leather);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.tan, { brow: 2, thick: 3, mouth: 'calm' });
    p.paint(ellipse(48, 10, 7, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(curve([[69, 28], [82, 30], [90, 44], [82, 42], [76, 36], [68, 34]]), team, { tone: 0.2 });
    p.paint(limb(27, 30, 3.8, 69, 30, 3.8), team, { tone: 0.6 });
  },
  // 온몸에 상처를 입으며 싸운 장수
  caocan(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[28, 54], [31, 67], [40, 78], [48, 82], [56, 78], [65, 67], [68, 54], [60, 64], [48, 66], [36, 64]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.tan, { brow: 1.4, thick: 3, mouth: 'calm', nose: 11 });
    moustache(p, 3);
    p.line(INK.tan, 0, 62, 50, 67, 58).line(INK.tan, 4, 63, 50, 68, 58);
    p.paint(ellipse(48, 6, 6, 9), team, { tone: 0.4, detail: strands });
    warHelmet(p, team, INK.leather);
    p.paint(limb(37, 24, 2.2, 59, 24, 2.2), INK.bronze, { tone: 0.5 });
  },
  // 키가 크고 잘생긴 책사
  chenping(p, team) {
    robe(p, INK.far);
    p.paint(shape([[38, 71], [47, 90], [44, 100], [30, 76]], { round: 0.3 }), team, { tone: 0.3 });
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 8 });
    p.paint(curve([[45, 67], [48, 66], [51, 67], [50, 78], [48, 84], [46, 78]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.pale, { brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 1);
    hairline(p, 34);
    p.paint(shape([[32, 25], [30, 7], [66, 7], [64, 25]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(flat(28, 5, 40, 4), INK.black, { tone: 1.2 });
    p.paint(limb(32, 25, 2.4, 64, 25, 2.4), team, { tone: 0.6 });
  },
  // 유방과 한날에 태어난 고향 친구
  luwan(p, team) {
    p.paint(curve([[4, 102], [8, 74], [24, 64], [72, 64], [88, 74], [92, 102]]), team, { tone: -0.6, detail: strands });
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 22, chin: 74, jaw: 14 });
    p.paint(curve([[30, 58], [34, 70], [42, 77], [48, 79], [54, 77], [62, 70], [66, 58], [58, 65], [48, 66], [38, 65]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: -0.5, open: 4, thick: 2, mouth: 'smile', nose: 10 });
    moustache(p, 1);
    p.paint(ellipse(48, 9, 9, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(39, 12, 2.4, 57, 12, 2.4), team, { tone: 0.6 });
    p.paint(limb(29, 6, 1.4, 67, 10, 1.4), INK.bamboo, { tone: 0.6 });
  },
  // 가장 먼저 성에 오른 장수
  lishang(p, team) {
    p.paint(limb(84, 14, 2.4, 74, 100, 2.8), INK.leather, { tone: 0.5 });
    p.paint(curve([[82, 14], [70, 10], [60, 18], [70, 20], [82, 24]]), team, { tone: 0.5, detail: strands });
    armor(p, team, INK.steel);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 12 });
    p.paint(curve([[36, 66], [48, 68], [60, 66], [57, 75], [48, 79], [39, 75]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.2, open: 4, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 5);
    p.paint(limb(48, 14, 3, 48, 0, 1.6), INK.bronze, { tone: 0.6 });
    p.paint(ellipse(48, 1, 7, 4), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(limb(30, 27, 1.8, 66, 27, 1.8), team, { tone: 0.8 });
  },
  // 유방의 옷을 입고 나선 장수
  jixin(p, team) {
    robe(p, INK.bronze);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.skin, { brow: 1.4, thick: 3, mouth: 'calm', nose: 12 });
    p.paint(curve([[37, 65], [48, 64], [59, 65], [55, 77], [48, 84], [41, 77]]), INK.hair, { tone: 0.6, detail: strands });
    p.line(INK.skin, -1, 43, 61, 53, 61);
    moustache(p, 3);
    hairline(p, 35);
    p.paint(shape([[35, 24], [36, 11], [60, 11], [61, 24]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(shape([[24, 11], [30, 6], [66, 6], [72, 11]], { round: 0.2 }), INK.black, { tone: 1 });
    for (const x of [26, 32, 64, 70]) p.line(INK.cream, 3, x, 12, x, 22).dot(team, 3, x - 1, 15, 3, 2).dot(team, 3, x - 1, 20, 3, 2);
    p.paint(limb(32, 25, 2.4, 64, 25, 2.4), INK.bronze, { tone: 0.6 });
  },
  // 고을 관리 출신의 재상
  xiaohe(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    p.paint(curve([[34, 62], [38, 74], [44, 90], [48, 94], [52, 90], [58, 74], [62, 62], [56, 66], [48, 67], [40, 66]]), INK.iron, { tone: -0.3, detail: strands });
    features(p, INK.skin, { brow: -0.4, open: 3, thick: 2, mouth: 'calm', nose: 11 });
    moustache(p, 6, INK.iron);
    hairline(p, 34);
    p.paint(shape([[33, 25], [37, 6], [59, 6], [63, 25]], { round: 0.6 }), INK.black, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? 0.8 : 0) });
    p.paint(limb(31, 25, 2.6, 65, 25, 2.6), INK.black, { tone: 1 });
    // 귀에 꽂은 붓
    p.paint(limb(70, 24, 1.5, 78, 50, 1.5), INK.bamboo).paint(ellipse(69, 21, 2, 4, -15), INK.hair, { tone: 0.6 });
  },
  lvhou(p, team) {
    robe(p, team);
    p.paint(curve([[27, 34], [23, 54], [27, 70], [34, 68], [32, 50], [32, 40]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [73, 54], [69, 70], [62, 68], [64, 50], [64, 40]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 18, chin: 71, jaw: 8 });
    features(p, INK.pale, { brow: 1.6, open: 4, thick: 1, mouth: 'calm', nose: 10, lash: true });
    p.dot(INK.han, 2, 44, 60, 8, 3).dot(INK.han, 0, 44, 61, 8, 1);
    p.paint(curve([[30, 22], [22, 8], [36, -2], [48, 4], [60, -2], [74, 8], [66, 22], [48, 18]]), INK.hair, { tone: 0.6, detail: strands });
    hairline(p, 33);
    p.paint(limb(18, 12, 1.4, 78, 12, 1.4), INK.bronze, { tone: 0.8 });
    for (const x of [19, 77]) p.line(INK.bronze, 4, x, 14, x, 26).paint(ellipse(x, 28, 2.4, 3), INK.chu, { tone: 1 });
    p.paint(ellipse(48, 14, 7, 6), INK.bronze, { tone: 0.6 }).paint(ellipse(48, 14, 2.6, 2.6), team, { tone: 1 });
  },
  // 예순이 넘은 유학자
  liyiji(p, team) {
    robe(p, INK.leather);
    head(p, INK.tan, { wide: 19, chin: 73, jaw: 11 });
    p.paint(curve([[28, 56], [30, 70], [38, 84], [48, 92], [58, 84], [66, 70], [68, 56], [59, 64], [48, 65], [37, 64]]), INK.silver, { tone: -0.3, detail: strands });
    features(p, INK.tan, { brow: 2, open: 5, thick: 2, mouth: 'shout', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 2, x, x < 48 ? 38 : 41, x + 11, x < 48 ? 41 : 37, 3);
    moustache(p, 3, INK.silver);
    hairline(p, 33, INK.silver);
    p.paint(curve([[29, 24], [31, 8], [40, 3], [56, 3], [65, 8], [67, 24], [48, 20]]), INK.black, { tone: 0.9 });
    p.paint(limb(28, 24, 3, 68, 24, 3), team, { tone: 0.2 });
  },
  liujing(p, team) {
    // 양가죽 옷
    robe(p, INK.cream);
    p.paint(curve([[20, 78], [36, 70], [46, 92], [40, 100], [26, 98]]), INK.sand, { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(curve([[76, 78], [60, 70], [50, 92], [56, 100], [70, 98]]), INK.sand, { detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    head(p, INK.tan, { wide: 19, chin: 71, jaw: 10 });
    features(p, INK.tan, { brow: 0.2, open: 5, thick: 2, mouth: 'frown', nose: 10 });
    p.paint(curve([[43, 65], [48, 64], [53, 65], [51, 73], [48, 76], [45, 73]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(ellipse(48, 9, 7, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(28, 30, 3, 68, 30, 3), team, { tone: 0.4 });
  },
  // 사수를 맡은 진나라 관리
  sishuiPing(p, team) {
    armor(p, team, INK.black);
    head(p, INK.pale, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.pale, { brow: 1, open: 3, thick: 2, mouth: 'frown', nose: 11 });
    moustache(p, 7);
    hairline(p, 35);
    p.paint(shape([[32, 26], [28, 6], [68, 10], [64, 26]], { round: 0.6 }), INK.black, { tone: 0.9 });
    p.paint(limb(30, 26, 2.8, 66, 26, 2.8), team, { tone: 0.8 });
    for (const x of [27, 69]) p.line(team, 3, x, 28, x === 27 ? 36 : 60, 72);
  },
  // 진나라의 마지막 명장
  zhanghan(p, team) {
    p.paint(curve([[6, 100], [10, 68], [22, 60], [74, 60], [86, 68], [90, 100]]), INK.black, { tone: -0.4, detail: strands });
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[30, 58], [33, 70], [42, 84], [48, 89], [54, 84], [63, 70], [66, 58], [58, 65], [48, 66], [38, 65]]), INK.iron, { tone: -0.2, detail: strands });
    features(p, INK.tan, { brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 5, INK.iron);
    p.paint(curve([[40, 12], [28, 2], [40, 0], [48, -6], [56, 0], [68, 2], [56, 12]]), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.iron);
    p.paint(shape([[40, 18], [56, 18], [53, 32], [43, 32]], { round: 0.6 }), INK.bronze, { tone: 0.5 });
  },
  // 털모자를 쓴 흉노의 선우
  modu(p, team) {
    p.paint(curve([[2, 104], [6, 78], [24, 68], [72, 68], [90, 78], [94, 104]]), INK.leather, { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(shape([[34, 72], [62, 72], [54, 100], [42, 100]], { round: 0.4 }), team, { tone: 0.2 });
    for (const x of [26, 70]) p.paint(curve([[x - 4, 50], [x + 4, 50], [x + 3, 82], [x, 90], [x - 3, 82]]), INK.hair, { tone: 0.6, detail: (px, y) => (Math.floor(y) % 7 < 1 ? -1.3 : 0.2) });
    head(p, INK.tan, { wide: 22, chin: 73, jaw: 13 });
    features(p, INK.tan, { brow: 2.6, open: 3, thick: 3, mouth: 'smile', nose: 11 });
    p.paint(curve([[43, 66], [48, 65], [53, 66], [51, 76], [48, 81], [45, 76]]), INK.hair, { tone: 0.6, detail: strands });
    moustache(p, 6);
    p.paint(curve([[28, 26], [32, 8], [48, 0], [64, 8], [68, 26]]), team, { tone: 0.2, detail: (x) => (Math.floor(x - 48) % 10 === 0 ? -1.1 : 0) });
    p.paint(curve([[20, 36], [22, 24], [48, 18], [74, 24], [76, 36], [48, 32]]), INK.cream, { tone: -0.6, detail: (x, y) => (tuft(x, y) ? -1 : 0.3) });
    p.paint(ellipse(48, 13, 5, 6), INK.bronze, { tone: 0.8 });
  },
  // 얼굴에 먹물로 새기는 형벌을 받았던 장수
  yingbu(p, team) {
    armor(p, team, INK.black);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 15 });
    p.paint(curve([[25, 54], [28, 68], [38, 79], [48, 82], [58, 79], [68, 68], [71, 54], [62, 65], [48, 67], [34, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.4, thick: 4, mouth: 'shout', nose: 11 });
    p.line(INK.night, 2, 60, 53, 67, 53, 2).line(INK.night, 2, 63, 50, 63, 57, 2).line(INK.night, 2, 30, 53, 36, 53, 2).line(INK.night, 2, 31, 56, 35, 56);
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(26, 29, 4.6, 70, 29, 4.6), INK.bronze, { tone: 0.2 });
    p.paint(shape([[48, 16], [55, 30], [41, 30]], { round: 0.6 }), team, { tone: 0.7 });
  },
  // 의심받으면서도 끝까지 싸운 장수
  zhonglimo(p, team) {
    p.paint(limb(82, 18, 2.6, 88, 50, 2.6), INK.bamboo).paint(limb(88, 50, 2.6, 80, 92, 2.6), INK.bamboo).line(INK.cream, 4, 81, 18, 79, 92);
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 19, chin: 74, jaw: 9 });
    p.paint(curve([[40, 65], [48, 66], [56, 65], [53, 80], [48, 90], [43, 80]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 6);
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 3.8, 69, 30, 3.8), INK.black, { tone: 0.8 });
    p.paint(ellipse(48, 30, 5, 4), team, { tone: 1 });
  },
  // 약속을 어기지 않기로 이름난 장수
  jibu(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.skin, { wide: 22, chin: 75, jaw: 14 });
    p.paint(curve([[30, 57], [33, 70], [42, 78], [48, 80], [54, 78], [63, 70], [66, 57], [58, 65], [48, 67], [38, 65]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: 0.9, open: 4, thick: 4, mouth: 'calm', nose: 12 });
    moustache(p, 2);
    p.paint(curve([[42, 14], [44, -2], [52, -2], [54, 14]]), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.steel);
    p.paint(shape([[38, 20], [58, 20], [48, 34]], { round: 0.5 }), team, { tone: 0.7 });
  },
  // 앞장서 달리는 맹장
  longju(p, team) {
    p.paint(limb(10, 10, 2.6, 20, 100, 3), INK.leather, { tone: 0.6 });
    p.paint(shape([[2, 6], [12, -4], [20, 8], [12, 24]], { round: 0.6 }), INK.steel);
    armor(p, team, INK.black);
    head(p, INK.tan, { wide: 22, chin: 73, jaw: 13 });
    p.paint(curve([[34, 64], [48, 67], [62, 64], [60, 73], [48, 79], [36, 73]]), INK.hair, { tone: 0.5, detail: strands });
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 4, mouth: 'smile', nose: 10 });
    moustache(p, 0);
    p.paint(curve([[30, 22], [14, 12], [8, -2], [24, 2], [38, 14]]), INK.cream, { tone: 0.2 });
    p.paint(curve([[66, 22], [82, 12], [88, -2], [72, 2], [58, 14]]), INK.cream);
    warHelmet(p, team, INK.iron);
    p.paint(ellipse(48, 25, 6, 7), team, { tone: 0.8 });
  },
  // 못 가운데 숨어 지내던 호걸
  huanchu(p, team) {
    armor(p, team, INK.leather);
    p.paint(curve([[25, 40], [16, 52], [20, 74], [30, 78], [30, 56]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[71, 40], [80, 52], [76, 74], [66, 78], [66, 56]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.tan, { wide: 23, chin: 76, jaw: 15 });
    p.paint(curve([[25, 52], [27, 68], [36, 82], [48, 88], [60, 82], [69, 68], [71, 52], [62, 64], [48, 66], [34, 64]]), INK.leather, { tone: -0.6, detail: strands });
    features(p, INK.tan, { brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 10 });
    hairline(p, 35);
    p.paint(limb(26, 30, 4, 70, 30, 4), team, { tone: 0.6 });
    p.paint(curve([[70, 28], [84, 36], [86, 52], [79, 44], [70, 36]]), team, { tone: 0.1 });
    p.line(INK.tan, -1, 34, 49, 38, 58).line(INK.tan, 4, 35, 49, 39, 58);
  },
  // 이름이 전하지 않는 장군
  pujiangjun(p, team) {
    for (const [x, y] of [[8, 34], [15, 30], [22, 28]]) {
      p.line(INK.leather, 3, x, y, x + 8, y + 40, 2);
      p.paint(ellipse(x, y, 3, 7, -14), INK.cream);
    }
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 12 });
    p.paint(curve([[44, 66], [48, 65], [52, 66], [51, 82], [48, 90], [45, 82]]), INK.iron, { tone: -0.2, detail: strands });
    features(p, INK.skin, { brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 11 });
    moustache(p, 7, INK.iron);
    warHelmet(p, team, INK.leather);
    p.paint(curve([[34, 14], [48, 2], [62, 14], [58, 20], [38, 20]]), INK.bronze, { tone: 0.5 });
  },
  dinggong(p, team) {
    p.paint(curve([[6, 100], [10, 70], [24, 62], [72, 62], [86, 70], [90, 100]]), INK.leather, { tone: -0.3, detail: strands });
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.skin, { brow: -0.6, open: 4, thick: 2, mouth: 'frown', nose: 11 });
    moustache(p, 3);
    p.paint(ellipse(48, 8, 8, 9), INK.hair, { tone: 0.5 });
    hairline(p, 35);
    p.paint(limb(28, 29, 2.8, 68, 29, 2.8), INK.bronze, { tone: 0.6 });
    p.paint(shape([[40, 6], [56, 6], [54, 15], [42, 15]], { round: 0.5 }), team, { tone: 0.8 });
  },
  // 항우를 기른 작은아버지
  xiangliang(p, team) {
    armor(p, team, INK.bronze);
    p.paint(curve([[34, 74], [48, 82], [62, 74], [66, 84], [48, 94], [30, 84]]), INK.cream, { tone: -0.2 });
    head(p, INK.tan, { wide: 21, chin: 75, jaw: 12 });
    p.paint(curve([[29, 56], [32, 70], [41, 86], [48, 91], [55, 86], [64, 70], [67, 56], [59, 65], [48, 66], [37, 65]]), INK.iron, { tone: -0.1, detail: strands });
    features(p, INK.tan, { brow: 2, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 6, INK.iron);
    hairline(p, 34, INK.iron);
    p.paint(shape([[33, 25], [36, 4], [60, 4], [63, 25]], { round: 0.6 }), team, { tone: 0.5 });
    p.paint(limb(30, 25, 2.8, 66, 25, 2.8), INK.bronze, { tone: 0.6 });
  },
  songyi(p, team) {
    robe(p, INK.far);
    head(p, INK.pale, { wide: 21, chin: 72, jaw: 13 });
    features(p, INK.pale, { brow: 0.2, open: 2, thick: 2, mouth: 'smile', nose: 10 });
    p.paint(curve([[45, 67], [48, 66], [51, 67], [48, 80]]), INK.hair, { tone: 0.6 });
    moustache(p, 5);
    hairline(p, 33);
    p.paint(shape([[30, 25], [34, 2], [62, 2], [66, 25]], { round: 0.6 }), INK.black, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? 0.9 : 0) });
    p.paint(limb(28, 25, 3, 68, 25, 3), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(48, 17, 4, 5), team, { tone: 1 });
  },
  yuji(p, team) {
    robe(p, team);
    p.paint(curve([[27, 34], [21, 56], [22, 84], [32, 86], [33, 60], [31, 42]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [75, 56], [74, 84], [64, 86], [63, 60], [65, 42]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 17, chin: 70, jaw: 6 });
    features(p, INK.pale, { brow: 0.2, open: 4, thick: 1, mouth: 'calm', nose: 9, lash: true });
    p.dot(INK.han, 3, 45, 60, 6, 2).dot(INK.han, 1, 45, 62, 6, 1);
    hairline(p, 33);
    p.paint(ellipse(35, 11, 9, 9), INK.hair, { tone: 0.6 }).paint(ellipse(61, 11, 9, 9), INK.hair, { tone: 0.4 });
    p.paint(limb(33, 20, 1.8, 63, 20, 1.8), INK.bronze, { tone: 0.8 });
    for (const [x, y] of [[72, 14], [77, 18], [70, 20]]) p.paint(ellipse(x, y, 3.6, 3.6), INK.han, { tone: 1.2 });
    p.paint(ellipse(73, 17, 2, 2), INK.bronze, { tone: 1 });
  },
  // 진나라 승상 이사의 아들
  liyou(p, team) {
    armor(p, team, INK.black);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 10 });
    p.paint(curve([[42, 66], [48, 65], [54, 66], [52, 76], [48, 81], [44, 76]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.pale, { brow: 1.8, open: 3, thick: 2, mouth: 'calm', nose: 12 });
    moustache(p, 4);
    warHelmet(p, team, INK.iron);
    p.paint(shape([[42, 16], [44, 0], [52, 0], [54, 16]], { round: 0.6 }), team, { tone: 0.9 });
    p.paint(limb(36, 17, 2, 60, 17, 2), INK.bronze, { tone: 0.6 });
  },
  // 명장 왕전의 손자
  wangli(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[31, 60], [36, 72], [48, 78], [60, 72], [65, 60], [57, 66], [48, 67], [39, 66]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 2.2, open: 4, thick: 3, mouth: 'frown', nose: 12 });
    moustache(p, 2);
    p.paint(curve([[44, 12], [26, -2], [20, 14], [30, 12], [42, 20]]), team, { tone: 0.6, detail: strands });
    p.paint(curve([[52, 12], [70, -2], [76, 14], [66, 12], [54, 20]]), team, { tone: 0.4, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(ellipse(48, 24, 5, 8), INK.steel, { tone: 0.8 });
  },
  // 스스로 왕이 된 제나라 사람
  tianrong(p, team) {
    robe(p, team);
    p.paint(curve([[12, 80], [30, 70], [40, 96], [20, 100]]), INK.cream, { tone: -0.4, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(curve([[84, 80], [66, 70], [56, 96], [76, 100]]), INK.cream, { tone: -0.6, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    p.paint(curve([[28, 55], [31, 70], [40, 82], [48, 86], [56, 82], [65, 70], [68, 55], [60, 65], [48, 67], [36, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.4, open: 4, thick: 3, mouth: 'shout', nose: 11 });
    hairline(p, 34);
    p.paint(shape([[34, 24], [30, 6], [48, 0], [66, 6], [62, 24]], { round: 0.6 }), INK.bronze, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0) });
    p.paint(ellipse(48, 14, 4, 5), team, { tone: 1 });
  },
  // 성을 지키다 끝내 항복하지 않은 관리
  zhouke(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 12 });
    p.paint(curve([[33, 62], [37, 74], [44, 86], [48, 89], [52, 86], [59, 74], [63, 62], [56, 66], [48, 67], [40, 66]]), INK.silver, { tone: -0.7, detail: strands });
    features(p, INK.skin, { brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 12 });
    moustache(p, 4, INK.silver);
    hairline(p, 34);
    p.paint(shape([[32, 25], [34, 8], [62, 8], [64, 25]], { round: 0.6 }), INK.black, { tone: 0.8 });
    p.paint(limb(30, 25, 2.8, 66, 25, 2.8), team, { tone: 0.8 });
    p.paint(limb(62, 8, 1.6, 78, 2, 1.6), INK.bronze, { tone: 0.8 });
  },
  // 일흔 살의 책사
  fanzeng(p, team) {
    robe(p, team);
    head(p, INK.pale, { wide: 18, chin: 72, jaw: 8 });
    p.paint(curve([[31, 56], [33, 68], [37, 86], [48, 99], [59, 86], [63, 68], [65, 56], [58, 65], [48, 66], [38, 65]]), INK.silver, { detail: strands });
    features(p, INK.pale, { brow: 2, open: 3, thick: 2, mouth: 'frown', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, x < 48 ? 39 : 41, x + 11, x < 48 ? 42 : 38, 2);
    for (const x of [36, 55]) p.line(INK.pale, 1, x, 52, x + 6, 53);
    moustache(p, 8, INK.silver);
    hairline(p, 33, INK.silver);
    p.paint(curve([[33, 24], [36, 8], [48, 5], [60, 8], [63, 24], [48, 21]]), INK.black, { tone: 0.6 });
    p.paint(limb(32, 24, 2.4, 64, 24, 2.4), INK.bronze);
  },
  xiangzhuang(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 19, chin: 71, jaw: 8 });
    features(p, INK.skin, { brow: 2.6, thick: 2, mouth: 'frown' });
    p.paint(curve([[54, 10], [70, 8], [82, 20], [84, 40], [77, 34], [70, 22], [56, 18]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(ellipse(49, 11, 8, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 3.6, 69, 30, 3.6), team, { tone: 0.6 });
    p.paint(limb(12, 34, 2.8, 24, 98, 3.4), INK.steel).paint(limb(14, 74, 2.6, 27, 71, 2.6), INK.bronze);
  },
  xiangbo(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 72 });
    p.paint(curve([[40, 65], [48, 64], [56, 65], [54, 80], [48, 86], [42, 80]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: -1, thick: 2, mouth: 'calm' });
    moustache(p, 4);
    hairline(p, 34);
    p.paint(shape([[34, 24], [38, 8], [58, 8], [62, 24]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(limb(32, 24, 2.6, 64, 24, 2.6), team, { tone: 0.7 });
  },
  soldierCavalry(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 19, chin: 71 });
    features(p, INK.tan, { brow: 1, thick: 2 });
    p.paint(curve([[46, 12], [34, 0], [20, 2], [12, 14], [22, 12], [36, 18]]), team, { tone: 0.3, detail: strands });
    warHelmet(p, team, INK.iron);
  },
  soldierInfantry(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 19, chin: 71 });
    features(p, INK.skin, { brow: 0, thick: 2 });
    p.paint(ellipse(48, 7, 7, 6), team, { tone: 0.3 });
    warHelmet(p, team, INK.iron);
  },
  soldierArcher(p, team) {
    for (const [x, y] of [[76, 40], [83, 44], [89, 50]]) {
      p.line(INK.leather, 3, x, y, x - 8, y + 34, 2);
      p.paint(ellipse(x, y, 3, 7, 14), INK.cream);
    }
    armor(p, team, INK.leather);
    head(p, INK.skin, { wide: 19, chin: 71, jaw: 9 });
    features(p, INK.skin, { brow: 0.6, thick: 2 });
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 31, 4, 69, 31, 4), team, { tone: 0.5 });
  },
};

export const PORTRAITS = Object.keys(DRAW);

export function drawPortrait(officer, side) {
  const p = new Pixels({ mirror: side !== 'han' });
  const bust = new Pixels({ mirror: side !== 'han' });
  background(p, INK[side]);
  DRAW[officer](bust, INK[side]);
  return p.over(bust.finish(1));
}
