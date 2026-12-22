import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, features, hairline, head, moustache, robe, scales, strands, tuft } from './portrait-parts.js';

// 한니발 편의 인물. 생김새는 거의 모두 게임용 각색이다.

export const folds = (x, y) => (Math.floor(x - y * 0.6) % 11 === 0 ? -1 : 0);

// 가슴 근육을 본뜬 청동 갑옷과 한쪽 어깨에 두른 망토
export function cuirass(p, team, metal = INK.bronze) {
  p.paint(curve([[12, 104], [16, 84], [36, 73], [60, 73], [80, 84], [84, 104]]), metal);
  p.paint(ellipse(36, 97, 13, 11), metal, { tone: 0.5 }).paint(ellipse(60, 97, 13, 11), metal, { tone: 0.2 });
  p.paint(ellipse(82, 91, 13, 13), metal, { tone: -0.2, detail: scales });
  p.paint(curve([[4, 104], [6, 84], [20, 73], [40, 71], [66, 73], [58, 80], [40, 85], [30, 104]]), team, { tone: 0.2, detail: folds });
  p.paint(ellipse(60, 77, 5, 5), INK.bronze, { tone: 1 });
}

// 어깨에 걸친 토가
export function toga(p, team) {
  p.paint(curve([[2, 104], [6, 84], [24, 74], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), INK.cream, { detail: (x) => (Math.floor(x) % 12 === 0 ? -0.8 : 0) });
  p.paint(curve([[60, 71], [80, 74], [94, 86], [96, 104], [30, 104], [48, 90]]), INK.cream, { tone: 0.4, detail: folds });
  p.line(team, 3, 62, 72, 46, 92, 3).line(team, 3, 46, 92, 30, 103, 3);
}

// 곱슬머리
export function curls(p, hair = INK.hair, { top = 12, side = true } = {}) {
  hairline(p, 35, hair);
  for (const [x, y] of [[27, 31], [31, 22], [39, 16], [48, 14], [57, 16], [65, 22], [69, 31]]) p.paint(ellipse(x, y + top - 12, 6.5, 6), hair, { tone: 0.6 });
  for (const [x, y] of [[36, 28], [44, 25], [52, 25], [60, 28]]) p.paint(ellipse(x, y, 5, 4.6), hair, { tone: 0.7 });
  if (side) for (const [x, y] of [[25, 40], [71, 40], [25, 48], [71, 48]]) p.paint(ellipse(x, y, 4, 5), hair, { tone: 0.3 });
}

// 턱을 두른 수염. long은 턱 아래로 늘어진 길이다.
export function beard(p, hair = INK.hair, long = 6, curly = false) {
  p.paint(curve([[27, 53], [29, 66], [37, 76], [43, 76 + long], [48, 78 + long], [53, 76 + long], [59, 76], [67, 66], [69, 53], [61, 63], [48, 65], [35, 63]]), hair, {
    tone: 0.6, detail: curly ? (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.9 : 0.4) : strands,
  });
}

// 볼 가리개가 달린 둥근 투구
export function domeHelmet(p, metal, band) {
  p.paint(curve([[23, 38], [22, 54], [27, 68], [34, 66], [32, 52], [33, 40]]), metal, { tone: 0.1 });
  p.paint(curve([[73, 38], [74, 54], [69, 68], [62, 66], [64, 52], [63, 40]]), metal, { tone: -0.4 });
  p.paint(ellipse(48, 34, 27, 25), metal, { clip: (x, y) => y < 35 });
  p.paint(limb(21, 36, 3.4, 75, 36, 3.4), band, { tone: 0.4 });
}

export const crest = (p, ink, points, tone = 0.4) => p.paint(curve(points, { round: 0.6 }), ink, { tone, detail: (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -1 : 0.2) });

// 앞뒤로 긴 솔을 단 로마 장군의 투구
export function romanHelmet(p, team, metal = INK.bronze) {
  crest(p, team, [[36, 16], [38, 2], [48, -4], [58, 2], [60, 16]]);
  crest(p, team, [[62, 8], [80, 10], [90, 28], [88, 48], [80, 40], [74, 24], [62, 18]], 0.1);
  domeHelmet(p, metal, metal);
  p.paint(limb(27, 30, 1.6, 69, 30, 1.6), team, { tone: 0.6 });
}

// 깃을 양옆에 꽂은 투구
export function plumedHelmet(p, team, metal = INK.bronze) {
  domeHelmet(p, metal, metal);
  for (const [x, turn] of [[26, -18], [70, 18]]) p.paint(ellipse(x, 8, 5, 16, turn), team, { tone: 0.5, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -1 : 0.2) });
  p.paint(ellipse(48, 8, 5, 4), metal, { tone: 0.8 });
}

// 목에 두르는 갈리아 목걸이
export function torque(p) {
  p.paint(limb(32, 75, 3.4, 42, 83, 3.4), INK.bronze, { tone: 0.7, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0) });
  p.paint(limb(64, 75, 3.4, 54, 83, 3.4), INK.bronze, { tone: 0.5, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0) });
  p.paint(ellipse(42, 84, 4, 4), INK.bronze, { tone: 1 }).paint(ellipse(54, 84, 4, 4), INK.bronze, { tone: 0.8 });
}

// 체크무늬 망토
export function plaid(p, team) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), team, {
    detail: (x, y) => (Math.floor(x) % 12 < 3 ? -0.9 : 0) + (Math.floor(y) % 10 < 3 ? -0.7 : 0.2),
  });
}

export function longHair(p, hair) {
  p.paint(curve([[27, 30], [18, 50], [19, 78], [30, 84], [33, 60], [31, 40]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[69, 30], [78, 50], [77, 78], [66, 84], [63, 60], [65, 40]]), hair, { tone: 0.1, detail: strands });
}

export function wings(p) {
  p.paint(curve([[26, 26], [10, 20], [2, 2], [16, 6], [32, 14]]), INK.cream, { tone: 0.3, detail: strands });
  p.paint(curve([[70, 26], [86, 20], [94, 2], [80, 6], [64, 14]]), INK.cream, { detail: strands });
}

// 누미디아 기병의 땋은 머리
function braids(p, bead) {
  hairline(p, 34);
  for (const [x, long] of [[25, 24], [31, 14], [65, 14], [71, 24]]) {
    for (let y = 34; y < 40 + long; y += 6) p.paint(ellipse(x, y, 3.6, 4), INK.hair, { tone: 0.6 });
    p.paint(ellipse(x, 42 + long, 3, 3), bead, { tone: 0.8 });
  }
  for (const x of [35, 42, 48, 54, 61]) p.line(INK.hair, 0, x, 15, 48 + (x - 48) * 1.3, 29, 1);
}

export const WEST = {
  // 볏이 달린 투구와 짧은 수염. 리비우스는 날카로운 눈빛과 군사용 망토를 적었다.
  hannibal(p, team) {
    p.paint(curve([[2, 104], [6, 72], [20, 60], [76, 60], [90, 72], [94, 104]]), team, { tone: -0.9, detail: folds });
    cuirass(p, team);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 11 });
    beard(p, INK.hair, 3, true);
    features(p, INK.tan, { brow: 2, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 1);
    crest(p, team, [[40, 10], [22, 0], [6, 8], [0, 32], [8, 54], [12, 36], [22, 22], [38, 18]]);
    domeHelmet(p, INK.bronze, INK.bronze);
    p.paint(curve([[36, 14], [45, 0], [51, 0], [60, 14]], { round: 0.8 }), INK.bronze, { edge: false });
    p.paint(ellipse(48, 23, 6, 6), INK.cream, { tone: 0.8 }).paint(ellipse(50, 21, 5, 5), INK.bronze, { tone: 0.4, edge: false });
  },
  // 막내 동생. 형과 닮은 젊은 얼굴
  mago(p, team) {
    cuirass(p, team, INK.steel);
    head(p, INK.tan, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.tan, { brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 12 });
    curls(p);
    p.paint(limb(26, 32, 3, 70, 32, 3), team, { tone: 0.7 }).paint(ellipse(48, 32, 4, 4), INK.bronze, { tone: 1 });
  },
  // 언제나 앞서 달리는 기병대장
  maharbal(p, team) {
    p.paint(limb(12, 8, 2.6, 24, 100, 3), INK.leather, { tone: 0.6 }).paint(shape([[7, -2], [17, 12], [12, 22], [4, 12]], { round: 0.6 }), INK.steel);
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    beard(p, INK.hair, 0, true);
    features(p, INK.tan, { brow: 2.6, open: 4, thick: 4, mouth: 'shout', nose: 12 });
    crest(p, INK.cream, [[40, 12], [44, -6], [54, -6], [58, 12]]);
    domeHelmet(p, INK.iron, team);
    p.paint(curve([[20, 58], [28, 66], [22, 78], [12, 74]]), team, { tone: 0.3, detail: folds });
  },
  // 보밀카르의 아들
  hanno(p, team) {
    cuirass(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 12 });
    beard(p, INK.leather, 4, true);
    features(p, INK.skin, { brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 2, INK.leather);
    plumedHelmet(p, team, INK.bronze);
  },
  // 길을 닦고 보급을 맡은 공병대장
  hasdrubal(p, team) {
    robe(p, team);
    p.paint(limb(80, 40, 4, 86, 100, 4), INK.leather, { tone: 0.5 });
    p.paint(curve([[70, 38], [70, 26], [77, 20], [80, 4], [87, 18], [94, 28], [90, 40]]), INK.dawn, { tone: 1 }).paint(curve([[76, 38], [77, 28], [81, 18], [86, 30], [84, 38]]), INK.dawn, { tone: 2.8, edge: false });
    head(p, INK.skin, { wide: 19, chin: 73, jaw: 9 });
    beard(p, INK.hair, 9, true);
    features(p, INK.skin, { brow: 0.6, open: 4, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 4);
    curls(p, INK.hair, { side: false });
    p.paint(limb(27, 28, 2.6, 69, 28, 2.6), INK.bronze, { tone: 0.8 });
  },
  carthalo(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.skin, { brow: 1.4, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    p.paint(curve([[42, 66], [48, 65], [54, 66], [53, 78], [48, 84], [43, 78]]), INK.hair, { tone: 0.6, detail: strands });
    moustache(p, 0);
    crest(p, team, [[44, 10], [58, -4], [78, 0], [90, 18], [80, 18], [68, 14], [54, 18]]);
    domeHelmet(p, INK.steel, INK.bronze);
    for (const x of [26, 70]) p.paint(ellipse(x, 62, 2.6, 2.6), INK.bronze, { tone: 1 });
  },
  // 포강 유역에서 길잡이로 온 족장
  magilus(p, team) {
    plaid(p, team);
    torque(p);
    longHair(p, INK.ginger);
    head(p, INK.pale, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.pale, { brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 11 });
    moustache(p, 13, INK.ginger);
    hairline(p, 34, INK.ginger);
    p.paint(limb(26, 29, 3, 70, 29, 3), INK.bronze, { tone: 0.6 });
    p.paint(ellipse(48, 29, 5, 5), team, { tone: 0.8 });
  },
  // 인수브레스 부족의 기병
  ducarius(p, team) {
    armor(p, team, INK.leather);
    torque(p);
    longHair(p, INK.sand);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 11 });
    features(p, INK.pale, { brow: 2.8, open: 5, thick: 3, mouth: 'frown', nose: 11 });
    moustache(p, 9, INK.sand);
    for (const [x, y] of [[33, 52], [59, 52]]) p.line(INK.qi, 3, x, y, x + 5, y + 5, 2);
    wings(p);
    domeHelmet(p, INK.iron, INK.bronze);
  },
  // 발레아레스 투석병을 이끄는 부장
  himilco(p, team) {
    robe(p, INK.cream);
    p.paint(curve([[14, 104], [20, 80], [32, 75], [70, 98], [66, 104]]), team, { detail: folds });
    p.line(INK.leather, 4, 74, 18, 82, 60, 2).line(INK.leather, 4, 90, 18, 82, 60, 2).paint(ellipse(82, 62, 7, 5), INK.leather, { tone: 0.8 }).paint(ellipse(82, 60, 4.4, 4), INK.stone, { tone: 0.8 });
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.tan, { brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 11 });
    beard(p, INK.hair, -3);
    curls(p, INK.hair, { side: false });
    for (const y of [27, 32]) p.paint(limb(25, y, 1.8, 71, y, 1.8), INK.leather, { tone: 1 });
  },
  // 약초로 상처를 다스린 늙은 의사
  synhalus(p, team) {
    robe(p, INK.cream);
    p.paint(limb(28, 76, 4.4, 68, 76, 4.4), team, { tone: 0.4 });
    for (const [x, y, turn] of [[12, 60, -30], [20, 54, 10], [10, 72, -60]]) p.paint(ellipse(x, y, 5, 11, turn), INK.leaf, { tone: 0.9 });
    p.paint(limb(17, 64, 2, 20, 100, 2), INK.leather, { tone: 0.8 });
    head(p, INK.tan, { wide: 19, chin: 72, jaw: 8 });
    beard(p, INK.silver, 14);
    features(p, INK.tan, { brow: -1, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, 40, x + 10, 40, 2);
    moustache(p, 7, INK.silver);
    p.paint(ellipse(48, 25, 25, 18), INK.cream, { clip: (x, y) => y < 34, detail: (x, y) => (Math.floor(y + x * 0.3) % 6 === 0 ? -0.9 : 0.1) });
    p.paint(limb(24, 33, 3.4, 72, 33, 3.4), team, { tone: 0.6 });
  },
  // 엄니 하나가 부러졌으나 가장 용감했던 코끼리
  surus(p, team) {
    const wrinkle = (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 2) % 8 === 0 ? -0.9 : 0.1);
    p.paint(curve([[2, 104], [4, 70], [24, 54], [72, 54], [92, 70], [94, 104]]), INK.hide, { tone: -0.8, detail: wrinkle });
    p.paint(limb(14, 82, 5, 82, 82, 5), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0) });
    for (const side of [-1, 1]) {
      p.paint(curve([[48 + side * 18, 18], [48 + side * 38, 14], [48 + side * 47, 32], [48 + side * 42, 58], [48 + side * 30, 68], [48 + side * 20, 50]]), INK.hide, { tone: side < 0 ? 0.2 : -0.3, detail: wrinkle });
      p.paint(curve([[48 + side * 24, 24], [48 + side * 36, 21], [48 + side * 42, 34], [48 + side * 38, 52], [48 + side * 30, 58], [48 + side * 25, 44]]), INK.skin, { tone: -1.4, edge: false });
    }
    p.paint(ellipse(48, 34, 25, 28), INK.hide, { tone: 0.3, detail: wrinkle });
    p.paint(limb(48, 46, 12, 47, 72, 8.5), INK.hide, { tone: 0.4, detail: wrinkle }).paint(limb(47, 72, 8.5, 56, 92, 6.5), INK.hide, { tone: 0.2, detail: wrinkle });
    p.paint(limb(34, 58, 5, 26, 82, 3.4), INK.cream, { tone: 0.6 }).paint(limb(26, 82, 3.4, 34, 92, 1.6), INK.cream, { tone: 0.8 });
    p.paint(limb(62, 58, 5, 66, 68, 4.2), INK.cream, { tone: 0.3 }).paint(ellipse(66.5, 69, 4, 2.4, -20), INK.cream, { tone: -1 });
    for (const side of [-1, 1]) {
      const x = 48 + side * 15;
      p.paint(ellipse(x, 41, 5.4, 4.6), INK.hide, { tone: -0.8 }).dot(INK.hair, -1, x - 2, 39, 5, 5).dot(INK.cream, 4, x - 1, 39, 2, 2);
      p.line(INK.hide, 0, x - side * 6, 36, x + side * 5, 34, 2);
    }
    p.paint(curve([[30, 14], [48, 6], [66, 14], [64, 26], [48, 34], [32, 26]]), team, { tone: 0.4 });
    p.line(INK.bronze, 4, 33, 26, 48, 33, 2).line(INK.bronze, 4, 48, 33, 63, 26, 2).paint(ellipse(48, 19, 6, 6), INK.bronze, { tone: 0.8 });
  },
  // 누미디아의 족장. 가장 싸움에 능한 기병을 거느렸다고 한다.
  tychaeus(p, team) {
    robe(p, INK.cream);
    p.paint(curve([[8, 104], [12, 80], [30, 73], [48, 82], [66, 73], [84, 80], [88, 104]]), INK.sand, { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -1.4 : 0.3) });
    p.paint(limb(30, 78, 3, 66, 78, 3), team, { tone: 0.5 });
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 11 });
    beard(p, INK.hair, 8);
    features(p, INK.tan, { brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 5);
    braids(p, INK.bronze);
    p.paint(ellipse(66, 14, 4, 13, 24), INK.cream, { tone: 0.6 });
  },
  // 세 부족의 족장은 이름이 전하지 않는다.
  carpetaniChief(p, team) {
    armor(p, team, INK.leather);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    beard(p, INK.hair, 2);
    features(p, INK.tan, { brow: 2.4, open: 4, thick: 4, mouth: 'shout', nose: 11 });
    longHair(p, INK.hair);
    hairline(p, 34);
    p.paint(ellipse(48, 24, 25, 14), INK.leather, { clip: (x, y) => y < 30, tone: 0.4, detail: (x, y) => (tuft(x, y) ? -1 : 0.2) });
    p.paint(limb(24, 30, 3, 72, 30, 3), team, { tone: 0.6 });
    p.paint(curve([[44, 14], [40, -2], [48, 4], [56, -2], [52, 14]]), INK.hair, { tone: 0.6, detail: strands });
  },
  volcaeChief(p, team) {
    plaid(p, team);
    torque(p);
    longHair(p, INK.sand);
    head(p, INK.pale, { wide: 23, chin: 75, jaw: 15 });
    features(p, INK.pale, { brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 10 });
    moustache(p, 14, INK.sand);
    p.paint(curve([[24, 40], [20, 22], [28, 20], [28, 4], [40, 12], [48, -2], [56, 12], [68, 4], [68, 20], [76, 22], [72, 40], [62, 32], [48, 30], [34, 32]]), INK.sand, { tone: 0.5, detail: strands });
    for (const x of [30, 60]) p.line(INK.qi, 3, x, 54, x + 6, 54, 2).line(INK.qi, 3, x, 58, x + 6, 58, 2);
  },
  allobrogesChief(p, team) {
    p.paint(curve([[2, 104], [6, 76], [26, 66], [70, 66], [90, 76], [94, 104]]), INK.hide, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.4) });
    torque(p);
    longHair(p, INK.ginger);
    head(p, INK.skin, { wide: 22, chin: 74, jaw: 13 });
    beard(p, INK.ginger, 10);
    features(p, INK.skin, { brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 6, INK.ginger);
    p.paint(curve([[27, 22], [14, 14], [10, -4], [22, 2], [34, 12]]), INK.cream, { tone: 0.2 }).paint(curve([[69, 22], [82, 14], [86, -4], [74, 2], [62, 12]]), INK.cream);
    domeHelmet(p, INK.iron, team);
  },
  // 이름을 남기려고 서두른 집정관
  sempronius(p, team) {
    cuirass(p, team, INK.iron);
    head(p, INK.skin, { wide: 21, chin: 73, jaw: 13 });
    features(p, INK.skin, { brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 13 });
    for (const x of [38, 58]) p.line(INK.skin, 1, x - 2, 56, x + 2, 60);
    romanHelmet(p, team, INK.iron);
  },
  flaminius(p, team) {
    cuirass(p, team);
    head(p, INK.skin, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.skin, { brow: 3, open: 4, thick: 4, mouth: 'shout', nose: 12 });
    romanHelmet(p, team, INK.steel);
    p.paint(ellipse(48, 25, 6, 7), INK.bronze, { tone: 0.8 });
  },
  // 싸우지 않고 버틴 독재관
  fabius(p, team) {
    toga(p, team);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 11 });
    features(p, INK.pale, { brow: 0.4, open: 3, thick: 2, mouth: 'calm', nose: 13 });
    for (const x of [36, 54]) p.line(INK.pale, 1, x, 53, x + 7, 54);
    p.line(INK.pale, 1, 40, 37, 56, 37).line(INK.pale, 1, 37, 57, 40, 64).line(INK.pale, 1, 59, 57, 56, 64);
    hairline(p, 32, INK.silver);
    p.dot(INK.pale, 0, 57, 65, 3, 2);
  },
  // 칸나이에서 끝까지 싸운 집정관
  paullus(p, team) {
    cuirass(p, team);
    head(p, INK.skin, { wide: 19, chin: 74, jaw: 10 });
    features(p, INK.skin, { brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 13 });
    for (const x of [36, 54]) p.line(INK.skin, 1, x, 53, x + 6, 54);
    hairline(p, 33, INK.iron);
    for (const side of [-1, 1]) for (const [dx, y, turn] of [[22, 30, 40], [19, 22, 60], [12, 17, 75]]) p.paint(ellipse(48 + side * dx, y, 3, 7, side * turn), INK.leaf, { tone: 0.8 });
    p.paint(ellipse(48, 17, 3.6, 3.6), INK.bronze, { tone: 1 });
  },
  varro(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 23, chin: 73, jaw: 15 });
    features(p, INK.tan, { brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 10 });
    plumedHelmet(p, team, INK.bronze);
    p.paint(curve([[42, 6], [44, -6], [52, -6], [54, 6]]), team, { tone: 0.5, detail: strands });
  },
  // 자마에서 한니발을 이긴 젊은 장군
  scipio(p, team) {
    cuirass(p, team, INK.steel);
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 9 });
    features(p, INK.pale, { brow: 1, open: 4, thick: 2, mouth: 'smile', nose: 13 });
    hairline(p, 35, INK.leather);
    for (const [x, y] of [[32, 32], [40, 29], [48, 31], [56, 29], [64, 32]]) p.paint(ellipse(x, y, 5, 5), INK.leather, { tone: 0.6 });
    p.paint(limb(27, 25, 2.2, 69, 25, 2.2), INK.bronze, { tone: 0.8 });
  },
  laelius(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 12 });
    features(p, INK.skin, { brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 11 });
    crest(p, INK.cream, [[36, 16], [38, 0], [48, -5], [58, 0], [60, 16]]);
    domeHelmet(p, INK.bronze, team);
  },
  // 로마 편에 선 누미디아 왕
  masinissa(p, team) {
    robe(p, team);
    p.paint(curve([[8, 104], [14, 80], [32, 73], [44, 86], [36, 104]]), INK.sand, { tone: 0.4, detail: (x, y) => (tuft(x, y) ? -1.6 : 0.4) });
    head(p, INK.tan, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.tan, { brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 12 });
    beard(p, INK.hair, -2, true);
    braids(p, team);
    p.paint(limb(26, 28, 3.4, 70, 28, 3.4), INK.cream, { tone: 0.8 }).paint(ellipse(48, 28, 3.6, 3.6), INK.bronze, { tone: 1 });
  },
  // 한니발의 아버지
  hamilcar(p, team) {
    cuirass(p, team, INK.steel);
    head(p, INK.tan, { wide: 21, chin: 75, jaw: 13 });
    beard(p, INK.iron, 9, true);
    features(p, INK.tan, { brow: 2, open: 3, thick: 4, mouth: 'calm', nose: 13 });
    moustache(p, 4, INK.iron);
    for (const x of [36, 55]) p.line(INK.tan, 1, x, 53, x + 6, 54);
    curls(p, INK.iron);
    p.paint(limb(26, 30, 3, 70, 30, 3), INK.bronze, { tone: 0.8 });
  },
  // 갈리아를 지나 형에게 가던 동생
  hasdrubalBarca(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.tan, { wide: 20, chin: 73, jaw: 12 });
    beard(p, INK.hair, 0, true);
    features(p, INK.tan, { brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 13 });
    crest(p, team, [[36, 16], [34, -2], [48, -8], [62, -2], [60, 16]]);
    domeHelmet(p, INK.bronze, INK.bronze);
  },
  // 스키피오의 아버지
  scipioElder(p, team) {
    cuirass(p, team);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 11 });
    features(p, INK.skin, { brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 13 });
    for (const x of [36, 54]) p.line(INK.skin, 1, x, 53, x + 7, 54);
    hairline(p, 33, INK.iron);
    p.paint(limb(26, 27, 4, 70, 23, 4), INK.cream, { tone: 0.4 }).dot(INK.han, 3, 58, 22, 6, 4);
  },
  antiochus(p, team) {
    robe(p, INK.qi);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 11 });
    features(p, INK.skin, { brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13 });
    curls(p, INK.leather);
    p.paint(limb(25, 29, 2.8, 71, 29, 2.8), INK.cream, { tone: 0.8 });
    p.paint(curve([[70, 28], [84, 34], [86, 50], [80, 46], [70, 34]]), INK.cream, { tone: 0.3 });
    p.paint(ellipse(28, 78, 5, 5), INK.bronze, { tone: 1 }).paint(ellipse(68, 78, 5, 5), team, { tone: 1 });
  },
  soldierElephant(p, team) {
    robe(p, team);
    head(p, INK.tan, { wide: 19, chin: 71, jaw: 9 });
    features(p, INK.tan, { brow: 0.4, thick: 2 });
    p.paint(ellipse(48, 25, 25, 19), INK.cream, { clip: (x, y) => y < 34, detail: (x, y) => (Math.floor(y - x * 0.3) % 7 === 0 ? -0.9 : 0.1) });
    p.paint(limb(24, 33, 3, 72, 33, 3), team, { tone: 0.6 });
    p.paint(limb(84, 14, 2.6, 78, 100, 2.6), INK.leather, { tone: 0.7 }).paint(curve([[82, 16], [80, 4], [88, 0], [94, 8], [88, 8], [87, 16]]), INK.steel);
  },
};
