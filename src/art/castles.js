import { INK } from './palette.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape, speck } from './pixels.js';

// 서양과 이슬람, 서아시아, 옛 인도의 성. 동아시아의 성은 terrain.js에 있다.
// 칸을 쓰는 법은 모두 같다. 아래쪽 칸은 성문이 있는 성벽, 위쪽 칸은 성 안의 건물이다.

// 엇갈려 쌓은 돌이나 벽돌. 가로 96칸에 나누어떨어지는 크기여야 이웃 칸과 이어진다.
const blocks = (wide, high) => (x, y) => {
  const row = Math.floor(y / high);
  const along = x + (row % 2 ? wide / 2 : 0);
  if (y % high < 1 || along % wide < 1) return -1.1;
  return (noise(Math.floor((along % SIZE) / wide), row, 17) - 0.5) * 0.9;
};
export const paving = blocks(24,12);
const big = blocks(16, 8);
const small = blocks(8, 5);
const rows = (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0.15); // 기와의 줄
const planks = (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0);

const poly = (points, options) => shape(points, { round: 0, ...options });
const hole = (p, x, y, w = 4, h = 7) => p.dot(INK.black, 1, x - w / 2, y + 2, w, h - 2).dot(INK.black, 1, x - w / 2 + 1, y, w - 2, 2);

// 앞이 보이는 맞배지붕
const gable = (p, x, y, half, height, ink, tone = 0) =>
  p.paint(poly([[x - half, y + height], [x, y], [x + half, y + height]], { tilt: -0.3 }), ink, { tone });
// 옆이 보이는 지붕
const slope = (p, x, y, w, h, ink, inset = 4) =>
  p.paint(poly([[x + inset, y], [x + w - inset, y], [x + w, y + h], [x, y + h]], { tilt: -0.35 }), ink, { detail: rows });
const cone = (p, x, y, half, height, ink) =>
  p.paint(shape([[x - half, y + height], [x, y], [x + half, y + height]], { round: 0.8, tilt: -0.2 }), ink, { detail: rows });
// 끝이 뾰족한 둥근 지붕
const dome = (p, x, y, half, height, ink) =>
  p.paint(curve([[x - half * 0.9, y + height], [x - half, y + height * 0.66], [x - half * 0.6, y + height * 0.25], [x, y],
    [x + half * 0.6, y + height * 0.25], [x + half, y + height * 0.66], [x + half * 0.9, y + height]], { round: 0.85, tilt: -0.25 }), ink)
    .paint(limb(x, y - 4, 0.9, x, y + 1, 0.9), INK.bronze, { tone: 1 });
// 끝이 뾰족한 문. y는 꼭대기 높이다.
const ogive = (x, y, half, bottom) => poly([[x - half, bottom], [x - half, y + half * 1.1], [x - half * 0.7, y + half * 0.5], [x, y],
  [x + half * 0.7, y + half * 0.5], [x + half, y + half * 1.1], [x + half, bottom]]);

function minaret(p, x, y, bottom, ink) {
  p.paint(shape([[x - 4, y + 12], [x + 4, y + 12], [x + 5, bottom], [x - 5, bottom]], { round: 0.8 }), ink, { detail: rows });
  p.paint(flat(x - 7, y + 24, 14, 4, -0.3), ink, { tone: 0.7 });
  dome(p, x, y, 5.5, 13, INK.egypt);
}

function palm(p, x, y) {
  p.paint(limb(x, y, 1.8, x + 2, y - 20, 1.4), INK.leather, { tone: 0.4 });
  for (const [dx, dy] of [[-11, 4], [-9, -5], [0, -9], [9, -6], [12, 3]]) p.paint(limb(x + 2, y - 21, 2.2, x + 2 + dx, y - 21 + dy, 0.8), INK.leaf, { edge: false, tone: 0.4 });
}

const STYLES = {
  // 유럽의 돌성: 뾰족지붕을 얹은 둥근 탑, 쇠창살 문
  west: {
    ink: INK.ashlar,
    detail: big,
    merlon: (p, x) => p.paint(flat(x, 19, 7, 8), INK.ashlar, { tone: 0.3 }),
    tower(p, x) {
      p.paint(shape([[x + 2, 26], [x + 24, 26], [x + 26, 90], [x, 90]], { round: 0.8 }), INK.ashlar, { detail: big });
      p.paint(shape([[x - 1, 20], [x + 27, 20], [x + 26, 29], [x, 29]], { round: 0.7 }), INK.ashlar, { tone: 0.4 });
      cone(p, x + 13, 1, 15, 20, INK.roof);
      hole(p, x + 13, 42, 4, 10);
      hole(p, x + 13, 64, 4, 10);
    },
    gate(p, x) {
      p.paint(flat(x - 20, 22, 40, 68), INK.ashlar, { tone: 0.35, detail: big });
      for (const dx of [-20, -9, 2, 13]) p.paint(flat(x + dx, 14, 7, 9), INK.ashlar, { tone: 0.6 });
      p.paint(ogive(x, 44, 14, 90), INK.ashlar, { tone: 1 }).paint(ogive(x, 49, 11, 90), INK.black, { tone: -0.4 });
      for (const dx of [-7, -3, 1, 5]) p.dot(INK.iron, 3, x + dx, 56, 2, 26);
      for (const y of [60, 67, 74]) p.dot(INK.iron, 3, x - 10, y, 20, 2);
      p.paint(poly([[x - 5, 26], [x + 5, 26], [x + 5, 36], [x, 41], [x - 5, 36]]), INK.rome).dot(INK.bronze, 4, x - 1, 28, 2, 9).dot(INK.bronze, 4, x - 3, 31, 6, 2);
    },
    houses: [
      // 네모난 큰 탑과 네 귀의 작은 탑
      (p) => {
        p.paint(flat(26, 30, 44, 56), INK.ashlar, { tone: 0.3, detail: big });
        for (let x = 26; x < 70; x += 10) p.paint(flat(x, 24, 6, 7), INK.ashlar, { tone: 0.5 });
        for (const x of [24, 72]) {
          p.paint(shape([[x - 8, 28], [x + 8, 28], [x + 8, 87], [x - 8, 87]], { round: 0.8 }), INK.ashlar, { detail: big });
          cone(p, x, 6, 11, 23, INK.roof);
          hole(p, x, 40);
        }
        for (const x of [40, 56]) hole(p, x, 42, 5, 9);
        p.paint(ogive(48, 60, 8, 86), INK.leather, { tone: -0.2, detail: planks });
        p.paint(limb(48, 6, 0.9, 48, 26, 0.9), INK.leather).paint(poly([[49, 6], [63, 10], [49, 15]]), INK.rome);
      },
      // 뾰족탑이 있는 교회
      (p) => {
        p.paint(flat(38, 52, 46, 34), INK.ashlar, { tone: 0.4, detail: small });
        slope(p, 34, 34, 54, 20, INK.terracotta);
        for (const x of [50, 62, 74]) hole(p, x, 62, 5, 12);
        p.paint(flat(14, 36, 24, 51), INK.ashlar, { tone: 0.6, detail: small });
        cone(p, 26, 4, 15, 33, INK.roof);
        p.dot(INK.bronze, 4, 25, 0, 2, 8).dot(INK.bronze, 4, 23, 2, 6, 2);
        hole(p, 26, 43, 6, 10);
        p.paint(ogive(26, 64, 7, 87), INK.leather, { detail: planks });
      },
      // 붉은 기와를 얹은 집들
      (p) => {
        p.paint(flat(46, 28, 34, 26), INK.cream, { tone: -0.5 });
        slope(p, 42, 12, 42, 18, INK.terracotta);
        for (const x of [54, 72]) hole(p, x, 36, 6, 8);
        p.paint(flat(14, 52, 32, 35), INK.cream);
        gable(p, 30, 26, 21, 27, INK.terracotta);
        p.line(INK.leather, 1, 15, 66, 45, 66).line(INK.leather, 1, 30, 53, 30, 66);
        hole(p, 30, 41, 5, 7);
        hole(p, 22, 55, 5, 8);
        hole(p, 38, 55, 5, 8);
        p.paint(flat(26, 71, 9, 16), INK.leather, { detail: planks });
        p.paint(flat(54, 64, 30, 23), INK.cream, { tone: -0.2 });
        slope(p, 50, 49, 38, 17, INK.terracotta);
        hole(p, 62, 71, 6, 8);
        p.paint(flat(71, 71, 8, 16), INK.leather, { detail: planks });
      },
    ],
  },
  // 그리스와 로마의 성: 지붕 없는 네모난 탑, 둥근 문
  classic: {
    ink: INK.cream,
    tone: -0.7,
    detail: big,
    merlon: (p, x) => p.paint(flat(x, 20, 7, 7), INK.cream, { tone: -0.3 }),
    tower(p, x) {
      p.paint(flat(x + 1, 20, 25, 70), INK.cream, { tone: -0.35, detail: big });
      p.paint(flat(x - 1, 14, 29, 7, -0.3), INK.cream, { tone: -0.2 });
      for (const dx of [-1, 10, 21]) p.paint(flat(x + dx, 7, 7, 8), INK.cream, { tone: -0.1 });
      for (const dx of [8, 19]) hole(p, x + dx, 30, 5, 9);
      p.paint(flat(x + 1, 46, 25, 3, -0.3), INK.terracotta, { tone: 0.2 });
    },
    gate(p, x) {
      p.paint(flat(x - 21, 24, 42, 66), INK.cream, { tone: 0.1, detail: big });
      p.paint(flat(x - 23, 20, 46, 6, -0.3), INK.cream, { tone: 0.4 });
      gable(p, x, 6, 24, 15, INK.terracotta);
      gable(p, x, 11, 14, 9, INK.cream, 0.3);
      p.paint(ellipse(x, 58, 15, 15), INK.cream, { tone: 0.6 }).paint(flat(x - 15, 58, 30, 32), INK.cream, { tone: 0.3 });
      p.paint(ellipse(x, 59, 11, 11), INK.leather, { tone: -0.5 }).paint(flat(x - 11, 59, 22, 31), INK.leather, { tone: -0.3, detail: planks, edge: false });
      p.line(INK.leather, -1, x, 49, x, 89);
      for (const y of [64, 78]) for (const dx of [-8, -4, 3, 7]) p.dot(INK.bronze, 4, x + dx, y, 2, 2);
    },
    houses: [
      // 기둥이 늘어선 신전
      (p) => {
        p.paint(flat(18, 42, 60, 36), INK.cream, { tone: -1.6 });
        p.paint(flat(41, 50, 14, 28), INK.leather, { detail: planks });
        for (const x of [20, 33, 63, 76]) {
          p.paint(limb(x, 44, 3.6, x, 76, 4), INK.cream, { tone: 0.6 });
          p.paint(flat(x - 6, 40, 12, 4), INK.cream, { tone: 0.5 }).paint(flat(x - 6, 75, 12, 4), INK.cream, { tone: 0.3 });
        }
        p.paint(flat(12, 33, 72, 8, -0.2), INK.cream, { tone: 0.3 });
        gable(p, 48, 8, 43, 26, INK.terracotta);
        gable(p, 48, 15, 31, 17, INK.cream, 0.1);
        p.paint(ellipse(48, 26, 4, 4), INK.bronze);
        p.paint(flat(12, 78, 72, 5, -0.3), INK.cream, { tone: 0.3 }).paint(flat(8, 83, 80, 5, -0.3), INK.cream);
      },
      // 가운데 뜰을 두른 붉은 기와집
      (p) => {
        slope(p, 12, 12, 72, 18, INK.terracotta, 6);
        p.paint(flat(16, 30, 64, 16), INK.cream, { tone: -0.9 });
        p.paint(flat(14, 60, 68, 27), INK.cream, { tone: 0.1 });
        slope(p, 9, 42, 78, 19, INK.terracotta, 6);
        for (const x of [24, 72]) hole(p, x, 67, 6, 8);
        for (const x of [38, 58]) p.paint(limb(x, 63, 2.4, x, 86, 2.6), INK.cream, { tone: 0.7 });
        p.paint(flat(42, 66, 12, 21), INK.leather, { detail: planks });
        p.paint(flat(14, 81, 22, 6), INK.terracotta, { tone: -0.3 }).paint(flat(60, 81, 22, 6), INK.terracotta, { tone: -0.3 });
      },
    ],
  },
  // 이슬람의 성: 햇볕에 바랜 벽돌, 층진 성가퀴, 푸른 타일을 두른 뾰족문
  islam: {
    ink: INK.adobe,
    detail: small,
    merlon: (p, x) => p.paint(poly([[x - 1, 27], [x - 1, 22], [x + 1.5, 22], [x + 1.5, 17], [x + 6, 17], [x + 6, 22], [x + 8.5, 22], [x + 8.5, 27]]), INK.adobe, { tone: 0.5 }),
    band: (p) => p.paint(flat(0, 36, SIZE, 4, -0.2), INK.egypt, { tone: -0.2, detail: (x) => (Math.floor(x) % 8 < 2 ? 1.6 : 0) }),
    tower(p, x) {
      p.paint(shape([[x + 2, 22], [x + 24, 22], [x + 26, 90], [x, 90]], { round: 0.85 }), INK.adobe, { detail: small });
      p.paint(shape([[x, 17], [x + 26, 17], [x + 26, 25], [x, 25]], { round: 0.7 }), INK.adobe, { tone: 0.6 });
      for (const dx of [0, 9.5, 19]) p.paint(poly([[x + dx, 18], [x + dx, 12], [x + dx + 3.5, 8], [x + dx + 7, 12], [x + dx + 7, 18]]), INK.adobe, { tone: 0.6 });
      p.paint(shape([[x + 2, 36], [x + 24, 36], [x + 24, 41], [x + 2, 41]], { round: 0.85 }), INK.egypt, { tone: 0.2 });
      p.paint(ogive(x + 13, 50, 4, 64), INK.black, { tone: -0.4 });
    },
    gate(p, x) {
      dome(p, x, 3, 13, 18, INK.egypt);
      p.paint(flat(x - 22, 20, 44, 70), INK.adobe, { tone: 0.5, detail: small });
      p.paint(flat(x - 18, 26, 36, 64), INK.egypt, { tone: -0.1, detail: (a, b) => ((Math.floor(a) + Math.floor(b)) % 6 < 2 ? 1.4 : 0) });
      p.paint(ogive(x, 31, 15, 90), INK.cream, { tone: 0.2 }).paint(ogive(x, 41, 11, 90), INK.leather, { tone: -0.2, detail: planks });
      p.line(INK.leather, -1, x, 43, x, 89);
      for (const y of [60, 72, 82]) for (const dx of [-8, -4, 3, 7]) p.dot(INK.bronze, 4, x + dx, y, 2, 2);
    },
    houses: [
      // 큰 둥근 지붕과 첨탑
      (p) => {
        dome(p, 50, 10, 23, 32, INK.egypt);
        p.paint(flat(30, 40, 40, 8), INK.cream, { tone: -0.1, detail: planks });
        p.paint(flat(20, 47, 64, 40), INK.adobe, { tone: 0.4, detail: small });
        p.paint(flat(18, 45, 68, 4, -0.3), INK.cream, { tone: 0.2 });
        p.paint(flat(36, 49, 28, 38), INK.egypt).paint(ogive(50, 53, 11, 87), INK.cream).paint(ogive(50, 60, 8, 87), INK.leather, { detail: planks });
        for (const x of [28, 73]) p.paint(ogive(x, 60, 4, 76), INK.black, { tone: -0.4 });
        minaret(p, 14, 4, 88, INK.adobe);
      },
      // 지붕이 판판한 집과 대추야자
      (p) => {
        p.paint(flat(44, 22, 38, 30), INK.adobe, { tone: 0.1 });
        p.paint(flat(42, 19, 42, 5, -0.3), INK.adobe, { tone: 0.7 });
        for (const x of [54, 72]) p.paint(ogive(x, 30, 3.6, 42), INK.black, { tone: -0.4 });
        p.paint(flat(12, 44, 40, 43), INK.cream, { tone: -0.3 });
        p.paint(flat(10, 41, 44, 5, -0.3), INK.cream, { tone: 0.3 });
        dome(p, 31, 26, 10, 15, INK.cream);
        for (const x of [20, 43]) p.paint(ogive(x, 52, 3.6, 64), INK.black, { tone: -0.4 });
        p.paint(ogive(32, 63, 6, 87), INK.egypt, { tone: -0.6, detail: planks });
        p.paint(flat(52, 62, 24, 25), INK.adobe, { tone: 0.3 }).paint(flat(50, 59, 28, 5, -0.3), INK.adobe, { tone: 0.8 });
        p.paint(ogive(64, 69, 5, 87), INK.leather, { detail: planks });
        palm(p, 82, 87);
      },
    ],
  },
};

// 서아시아의 청동기 성: 진흙 벽돌로 쌓은 두꺼운 벽, 네모난 탑, 지붕이 판판한 집
STYLES.levant = {
  ...STYLES.islam,
  band: (p) => p.paint(flat(0, 36, SIZE, 3, -0.2), INK.leather, { tone: 0.4, detail: (x) => (Math.floor(x) % 12 < 4 ? 1.2 : -0.6) }),
  merlon: (p, x) => p.paint(shape([[x, 27], [x, 18], [x + 3.5, 14], [x + 7, 18], [x + 7, 27]], { round: 0.6 }), INK.adobe, { tone: 0.5 }),
  tower(p, x) {
    p.paint(flat(x, 20, 26, 70), INK.adobe, { tone: 0.1, detail: small });
    p.paint(flat(x - 2, 13, 30, 8, -0.3), INK.adobe, { tone: 0.7 });
    for (const dx of [-1, 7, 15, 22]) p.paint(shape([[x + dx, 14], [x + dx, 7], [x + dx + 2.5, 4], [x + dx + 5, 7], [x + dx + 5, 14]], { round: 0.6 }), INK.adobe, { tone: 0.6 });
    for (const dy of [34, 38]) p.line(INK.leather, 1, x + 1, dy, x + 24, dy);
    hole(p, x + 13, 50, 5, 9);
  },
  gate(p, x) {
    p.paint(flat(x - 22, 18, 44, 72), INK.adobe, { tone: 0.5, detail: small });
    p.paint(flat(x - 24, 13, 48, 7, -0.3), INK.adobe, { tone: 0.9 });
    p.paint(flat(x - 15, 38, 30, 6), INK.leather, { tone: 0.8, detail: (a) => (Math.floor(a) % 9 === 0 ? -1 : 0) });
    p.paint(flat(x - 12, 44, 24, 46), INK.leather, { tone: -0.2, detail: planks });
    p.line(INK.leather, -1, x, 45, x, 89);
    for (const y of [54, 68, 82]) p.paint(flat(x - 12, y, 24, 2), INK.bronze, { tone: 0.6 });
  },
  houses: [
    // 층계 위의 신전
    (p) => {
      p.paint(flat(20, 26, 56, 44), INK.adobe, { tone: 0.5, detail: small }).paint(flat(17, 21, 62, 6, -0.3), INK.adobe, { tone: 0.9 });
      for (const x of [30, 58]) p.paint(flat(x, 34, 8, 36), INK.cream, { tone: 0.3 }).paint(flat(x - 1, 32, 10, 3), INK.terracotta, { tone: 0.4 });
      p.paint(flat(41, 38, 14, 32), INK.leather, { tone: -0.4 });
      for (const [i, y] of [70, 76, 82].entries()) p.paint(flat(16 - i * 4, y, 64 + i * 8, 6, -0.3), INK.adobe, { tone: 0.6 - i * 0.2 });
    },
    // 옥상에 천막을 친 집과 항아리
    (p) => {
      p.paint(flat(38, 26, 44, 34), INK.adobe, { tone: 0.1, detail: small }).paint(flat(36, 22, 48, 5, -0.3), INK.adobe, { tone: 0.7 });
      p.paint(poly([[44, 22], [48, 9], [74, 9], [78, 22]]), INK.terracotta, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 < 2 ? 1.2 : 0) });
      for (const x of [50, 68]) hole(p, x, 34, 5, 8);
      p.paint(flat(12, 46, 42, 41), INK.adobe, { tone: 0.5, detail: small }).paint(flat(10, 42, 46, 5, -0.3), INK.adobe, { tone: 0.9 });
      hole(p, 21, 54, 5, 8); hole(p, 44, 54, 5, 8);
      p.paint(flat(27, 62, 12, 25), INK.leather, { detail: planks });
      p.paint(flat(54, 62, 24, 25), INK.adobe, { tone: 0.2, detail: small });
      for (const [x, r] of [[62, 5], [73, 4]]) p.paint(ellipse(x, 82, r, r * 1.3), INK.terracotta, { tone: 0.3 }).paint(flat(x - 2, 74, 4, 3), INK.terracotta, { tone: 0.6 });
    },
  ],
};

// 옛 인도의 나무 성: 통나무를 촘촘히 세우고 화살 구멍을 낸 벽, 둥근 지붕의 망루. 메가스테네스가 적은 파탈리푸트라와 바르후트의 돋을새김을 참고했다.
const logs = (x, y) => (Math.floor(x) % 8 === 0 ? -1.4 : Math.floor(x) % 8 < 3 ? 0.7 : 0) + (speck(Math.floor(x / 8), Math.floor(y / 3), 6) - 0.5) * 0.5;
const thatch = (x, y) => (Math.floor(x + Math.sin(y * 0.4)) % 5 === 0 ? -1 : 0.2);
// 옆에서 본 둥근 통 모양의 지붕과 꼭대기 장식
const barrel = (p, x, y, half, height, ink) => {
  p.paint(curve([[x - half, y + height], [x - half * 0.94, y + height * 0.4], [x - half * 0.6, y], [x, y - 1], [x + half * 0.6, y], [x + half * 0.94, y + height * 0.4], [x + half, y + height], [x, y + height * 0.9]]), ink, { tone: 0.2, detail: thatch });
  for (const dx of [-0.5, 0, 0.5]) p.paint(ellipse(x + half * dx, y - 2, 1.6, 2.6), INK.bronze, { tone: 0.8 });
};
STYLES.indic = {
  ink: INK.leather,
  tone: 0.1,
  detail: logs,
  merlon: (p, x) => { for (const dx of [0, 6]) p.paint(poly([[x + dx - 1, 28], [x + dx - 1, 18], [x + dx + 1.8, 13], [x + dx + 4.6, 18], [x + dx + 4.6, 28]]), INK.leather, { tone: 0.6 }); },
  band(p) {
    for (const y of [38, 76]) p.paint(flat(0, y, SIZE, 4, -0.2), INK.leather, { tone: 1 });
    for (let x = 8; x < SIZE; x += 16) hole(p, x, 52, 4, 9);
  },
  tower(p, x) {
    for (const dx of [2, 21]) p.paint(flat(x + dx, 18, 3, 72), INK.leather, { tone: 0.9 });
    p.paint(flat(x + 1, 36, 24, 54), INK.leather, { tone: 0.3, detail: logs }).paint(flat(x + 4, 20, 18, 12), INK.black, { tone: 0.2 });
    p.paint(flat(x - 1, 30, 28, 7, -0.3), INK.leather, { tone: 0.9, detail: (a) => (Math.floor(a) % 5 < 2 ? -1 : 0.3) });
    barrel(p, x + 13, 7, 16, 14, INK.roof);
    hole(p, x + 13, 50, 5, 10);
    p.paint(flat(x + 1, 74, 24, 4, -0.2), INK.leather, { tone: 1 });
  },
  gate(p, x) {
    p.paint(flat(x - 20, 20, 40, 70), INK.leather, { tone: 0.5, detail: logs });
    barrel(p, x, 6, 23, 15, INK.roof);
    p.paint(flat(x - 20, 24, 40, 7), INK.leather, { tone: 0.9, detail: (a) => (Math.floor(a) % 6 < 2 ? -1 : 0.3) });
    p.paint(ogive(x, 36, 15, 90), INK.bronze, { tone: 0.8 }).paint(ogive(x, 41, 12, 90), INK.leather, { tone: -0.5, detail: planks });
    p.line(INK.leather, -1, x, 46, x, 89);
    for (const y of [58, 72, 84]) p.paint(flat(x - 12, y, 24, 2.4), INK.iron, { tone: 0.7 });
  },
  houses: [
    // 기둥을 세운 두 층의 나무 궁전
    (p) => {
      p.paint(flat(14, 52, 68, 35), INK.leather, { tone: 0.2, detail: planks }).paint(flat(11, 48, 74, 6, -0.3), INK.bronze, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 < 2 ? -1 : 0.3) });
      p.paint(flat(26, 26, 44, 23), INK.leather, { tone: 0.4, detail: planks });
      barrel(p, 48, 8, 28, 19, INK.roof);
      for (const x of [34, 48, 62]) p.paint(ogive(x, 31, 4.4, 48), INK.black, { tone: 0 });
      for (const x of [16, 31, 61, 76]) p.paint(limb(x, 55, 2.4, x, 86, 2.8), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 55, 4, 3), INK.bronze, { tone: 1 });
      p.paint(ogive(46, 60, 7, 87), INK.leather, { tone: -0.6, detail: planks });
    },
    // 초가지붕의 집과 물 항아리
    (p) => {
      p.paint(flat(42, 42, 38, 32), INK.adobe, { tone: 0 });
      barrel(p, 61, 24, 24, 21, INK.sand);
      hole(p, 66, 52, 5, 9);
      p.paint(flat(12, 56, 42, 31), INK.adobe, { tone: 0.4 });
      barrel(p, 33, 34, 27, 25, INK.sand);
      p.paint(ogive(33, 62, 6, 87), INK.leather, { tone: -0.4, detail: planks });
      for (const [x, r] of [[62, 6], [75, 5]]) p.paint(ellipse(x, 82, r, r * 1.05), INK.terracotta, { tone: 0.4 }).paint(flat(x - 3, 74, 6, 3), INK.terracotta, { tone: 0.8 });
    },
  ],
};

// 옛 게르만과 슬라브, 아바르의 흙벽 요새: 흙을 돋운 둑 위에 끝을 깎은 통나무를 박고, 긴 초가집을 둔다.
const turf = (x, y) => (speck(Math.floor(x / 2), Math.floor(y / 2), 12) - 0.5) * 1.6;
const roofed = (p, x, y, half, height) => p.paint(poly([[x - half, y + height], [x - half * 0.72, y], [x + half * 0.72, y], [x + half, y + height]], { tilt: -0.35 }), INK.sand, { tone: -0.1, detail: thatch })
  .paint(limb(x - half * 0.74, y, 2, x + half * 0.74, y, 2), INK.leather, { tone: 0.8 });
STYLES.timber = {
  ink: INK.leather,
  tone: 0,
  detail: logs,
  merlon: (p, x) => { for (const dx of [0, 5.5]) p.paint(poly([[x + dx - 1, 29], [x + dx - 1, 17 - (dx ? 3 : 0)], [x + dx + 1.4, 10 - (dx ? 3 : 0)], [x + dx + 3.8, 17 - (dx ? 3 : 0)], [x + dx + 3.8, 29]]), INK.leather, { tone: 0.5 }); },
  band(p) {
    p.paint(flat(0, 34, SIZE, 4, -0.2), INK.leather, { tone: 1, detail: (x) => (Math.floor(x) % 16 < 2 ? -1.6 : 0) });
    p.paint(flat(0, 66, SIZE, 30, -0.3), INK.leaf, { tone: 0.4, detail: turf });
  },
  tower(p, x) {
    for (const dx of [2, 20]) p.paint(flat(x + dx, 14, 4, 76), INK.leather, { tone: 0.7 });
    p.paint(flat(x + 1, 40, 24, 50), INK.leather, { tone: 0.2, detail: logs }).paint(flat(x + 5, 20, 16, 12), INK.black, { tone: 0.2 });
    p.paint(flat(x - 1, 30, 28, 8, -0.3), INK.leather, { tone: 0.8, detail: planks });
    gable(p, x + 13, 0, 17, 17, INK.sand);
    p.line(INK.leather, 2, x + 6, 44, x + 20, 62, 2).line(INK.leather, 2, x + 20, 44, x + 6, 62, 2);
  },
  gate(p, x) {
    for (const dx of [-21, 14]) p.paint(flat(x + dx, 10, 7, 80), INK.leather, { tone: 0.6 }).paint(ellipse(x + dx + 3.5, 10, 5, 5), INK.cream, { tone: -0.2 });
    p.paint(flat(x - 23, 22, 46, 9, -0.3), INK.leather, { tone: 0.9, detail: planks });
    p.paint(flat(x - 14, 31, 28, 59), INK.leather, { tone: -0.5, detail: planks });
    p.line(INK.leather, -1, x, 32, x, 89).line(INK.leather, 2, x - 13, 36, x + 13, 84, 2);
    for (const y of [44, 74]) p.paint(flat(x - 14, y, 28, 3), INK.iron, { tone: 0.6 });
  },
  houses: [
    // 우두머리의 긴 집. 지붕 끝에 짐승 머리를 엇갈려 세웠다.
    (p) => {
      p.paint(flat(14, 52, 68, 35), INK.leather, { tone: 0.1, detail: logs });
      roofed(p, 48, 18, 44, 38);
      for (const dx of [-1, 1]) p.line(INK.leather, 3, 48 + dx * 31, 20, 48 + dx * 37, 8, 3).paint(ellipse(48 + dx * 38, 7, 4, 3), INK.leather, { tone: 1 });
      p.paint(flat(41, 60, 14, 27), INK.leather, { tone: -0.7, detail: planks });
      for (const x of [24, 72]) p.paint(ellipse(x, 68, 6, 6), INK.saxon, { tone: 0.4 }).paint(ellipse(x, 68, 2, 2), INK.iron, { tone: 1 });
    },
    // 작은 초가집과 장작더미
    (p) => {
      p.paint(flat(18, 58, 44, 29), INK.adobe, { tone: -0.4, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? -0.5 : 0.3) });
      roofed(p, 40, 28, 30, 33);
      p.paint(flat(34, 66, 11, 21), INK.leather, { tone: -0.5, detail: planks });
      for (const [x, y] of [[68, 82], [76, 82], [84, 82], [72, 75], [80, 75], [76, 68]]) p.paint(ellipse(x, y, 4.4, 4.2), INK.leather, { tone: 0.6 }).paint(ellipse(x, y, 2.2, 2), INK.cream, { tone: 0 });
    },
  ],
};

// 서아프리카의 성: 진흙을 손으로 바른 벽, 벽에 박힌 나무 막대, 흰개미집처럼 뾰족한 기둥. 말리의 진흙 건물을 떠올렸다.
const daub = (x, y) => (cloud(x, y, 9, 7) - 0.5) * 1.3 + (Math.floor(y) % 17 === 0 ? -0.6 : 0.1);
// 벽에 가지런히 박아 둔 나무 막대. 해마다 진흙을 새로 바를 때 밟고 올라간다.
const pegs = (p, from, to, y, step = 8) => { for (let x = from; x <= to; x += step) p.paint(flat(x, y, 3, 2.4), INK.leather, { tone: 1 }).dot(INK.black, 1, x, y + 3, 3, 1); };
const spire = (p, x, y, half, bottom, ink = INK.adobe) => {
  p.paint(shape([[x - half, bottom], [x - half * 0.8, y + 8], [x, y], [x + half * 0.8, y + 8], [x + half, bottom]], { round: 0.8 }), ink, { tone: 0.3, detail: daub });
  p.paint(ellipse(x, y - 1, 1.8, 2.2), INK.snow, { tone: 0.8 });
};
STYLES.mud = {
  ink: INK.adobe,
  tone: -0.2,
  detail: daub,
  merlon: (p, x) => p.paint(shape([[x, 29], [x + 1, 17], [x + 4, 10], [x + 7, 17], [x + 8, 29]], { round: 0.8 }), INK.adobe, { tone: 0.5 }),
  band(p) {
    for (const y of [42, 60]) pegs(p, 3, SIZE - 4, y, 12);
    for (let x = 6; x < SIZE; x += 24) p.paint(shape([[x, 90], [x + 1, 36], [x + 4, 30], [x + 7, 36], [x + 8, 90]], { round: 0.7 }), INK.adobe, { tone: 0.3, detail: daub });
  },
  tower(p, x) {
    p.paint(shape([[x, 90], [x + 3, 26], [x + 23, 26], [x + 26, 90]], { round: 0.8 }), INK.adobe, { tone: 0.1, detail: daub });
    for (const dx of [5, 13, 21]) spire(p, x + dx, dx === 13 ? 6 : 13, 4.4, 34);
    for (const y of [42, 54, 66]) pegs(p, x + 4, x + 21, y, 8);
    p.paint(flat(x + 11, 72, 5, 9), INK.black, { tone: 0.1 });
  },
  gate(p, x) {
    p.paint(shape([[x - 23, 90], [x - 20, 22], [x + 20, 22], [x + 23, 90]], { round: 0.5 }), INK.adobe, { tone: 0.4, detail: daub });
    for (const dx of [-16, 0, 16]) spire(p, x + dx, dx ? 10 : 5, 5, 30);
    for (const y of [34, 44]) pegs(p, x - 17, x + 15, y, 8);
    p.paint(poly([[x - 12, 90], [x - 11, 54], [x + 11, 54], [x + 12, 90]]), INK.horse, { tone: -0.2, detail: planks });
    p.paint(flat(x - 14, 50, 28, 5, -0.3), INK.leather, { tone: 1 }).line(INK.leather, -1, x, 55, x, 89);
    for (const y of [64, 78]) for (const dx of [-8, 6]) p.dot(INK.bronze, 4, x + dx, y, 2, 2);
  },
  houses: [
    // 뾰족한 기둥을 세운 왕의 집
    (p) => {
      p.paint(flat(16, 42, 64, 45), INK.adobe, { tone: 0.2, detail: daub });
      for (const [x, y] of [[20, 26], [34, 18], [48, 6], [62, 18], [76, 26]]) spire(p, x, y, 6.4, 87);
      for (const y of [40, 52, 64]) pegs(p, 18, 77, y, 9);
      p.paint(flat(42, 68, 12, 19), INK.horse, { tone: -0.2, detail: planks }).paint(flat(40, 65, 16, 4, -0.3), INK.leather, { tone: 1 });
      for (const x of [27, 69]) p.paint(flat(x - 2, 72, 5, 8), INK.black, { tone: 0.1 });
    },
    // 원뿔 초가를 얹은 둥근 집과 곡식 창고
    (p) => {
      p.paint(shape([[64, 86], [63, 58], [86, 58], [85, 86]], { round: 0.8 }), INK.adobe, { tone: 0.5, detail: daub });
      cone(p, 74.5, 38, 17, 23, INK.bamboo);
      p.paint(flat(71, 66, 7, 7), INK.leather, { tone: 0.4 });
      p.paint(shape([[14, 87], [13, 50], [55, 50], [54, 87]], { round: 0.8 }), INK.adobe, { tone: 0.2, detail: daub });
      cone(p, 34, 14, 29, 40, INK.sand);
      p.paint(ellipse(34, 14, 3.4, 3), INK.bamboo, { tone: 0.6 }).paint(flat(28, 62, 12, 25), INK.horse, { tone: -0.3, detail: planks });
      for (const x of [18, 45]) p.paint(poly([[x, 72], [x + 3, 66], [x + 6, 72], [x + 3, 78]]), INK.snow, { tone: 0.2 });
    },
  ],
};

// 안데스의 성: 크기가 다른 돌을 빈틈없이 맞물린 담, 위가 좁은 사다리꼴 문과 창, 두꺼운 초가지붕. 쿠스코에 남은 담을 떠올렸다.
const fitted = (x, y) => {
  // 돌마다 높이와 이음매가 조금씩 어긋난다
  const row = Math.floor((y + Math.sin(x * Math.PI / 16) * 1.6) / 11);
  const across = x + row * 7 + Math.sin(y * 0.4 + row) * 1.4;
  const wide = row % 3 === 1 ? 16 : 12;
  const [u, v] = [((across % wide) + wide) % wide, (((y + Math.sin(x * Math.PI / 16) * 1.6) % 11) + 11) % 11];
  if (u < 1.1 || v < 1.1) return -1.7;
  // 이음매 쪽으로 둥글게 부푼 돌
  return 0.9 - Math.abs(u - wide / 2) / wide * 1.3 - v * 0.09 + (cloud(x, y, 6, 4) - 0.5) * 0.5;
};
const trapeze = (p, x, y, w, h, ink, tone = 0) => p.paint(poly([[x - w * 0.72, y], [x + w * 0.72, y], [x + w, y + h], [x - w, y + h]]), ink, { tone });
const straw = (p, x, y, half, high) => {
  p.paint(shape([[x - half, y + high], [x - half * 0.56, y], [x + half * 0.56, y], [x + half, y + high]], { round: 0.5 }), INK.bamboo, { tone: 0.3, detail: (a, b) => (Math.floor(a * 1.1 + Math.sin(b * 0.4) * 2 + 60) % 4 === 0 ? -1.1 : 0.2) - (b - y) / high * 0.5 });
  p.paint(limb(x - half * 0.56, y + 1, 2.4, x + half * 0.56, y + 1, 2.4), INK.bamboo, { tone: 0.9 });
};
STYLES.inca = {
  ink: INK.stone,
  tone: 0,
  detail: fitted,
  merlon: (p, x) => p.paint(shape([[x - 2, 28], [x - 2, 21], [x + 9, 21], [x + 9, 28]], { round: 0.6 }), INK.stone, { tone: 0.6 }),
  band(p) { for (let x = 12; x < SIZE; x += 24) trapeze(p, x, 47, 4.6, 14, INK.black, 0.4); },
  tower(p, x) {
    p.paint(shape([[x + 3, 16], [x + 23, 16], [x + 27, 90], [x - 1, 90]], { round: 0.5 }), INK.stone, { tone: 0.2, detail: fitted });
    p.paint(flat(x + 1, 13, 24, 5, -0.4), INK.stone, { tone: 0.9 });
    trapeze(p, x + 13, 34, 4.4, 13, INK.black, 0.3);
    p.line(INK.stone, 4, x + 9, 33, x + 17, 33, 2);
  },
  gate(p, x) {
    p.paint(shape([[x - 20, 14], [x + 20, 14], [x + 25, 90], [x - 25, 90]], { round: 0.3 }), INK.stone, { tone: 0.4, detail: fitted });
    p.paint(flat(x - 22, 11, 44, 6, -0.4), INK.stone, { tone: 1 });
    trapeze(p, x, 34, 16, 56, INK.stone, -0.9);
    trapeze(p, x, 39, 12, 51, INK.leather, -0.1);
    p.paint(flat(x - 15, 30, 30, 7, -0.3), INK.stone, { tone: 1 }).line(INK.leather, -1, x, 40, x, 89);
    // 문 위의 황금 해
    p.paint(ellipse(x, 23, 5, 5), INK.bronze, { tone: 1.4 });
  },
  houses: [
    // 황금 띠를 두른 태양의 집
    (p) => {
      p.paint(shape([[18, 42], [78, 42], [82, 87], [14, 87]], { round: 0.1 }), INK.stone, { tone: 0.3, detail: fitted });
      straw(p, 48, 8, 42, 36);
      p.paint(flat(16, 47, 64, 5, -0.2), INK.bronze, { tone: 1.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.4 : 0.2) });
      trapeze(p, 48, 59, 9, 28, INK.black, 0.2);
      p.paint(flat(38, 55, 20, 5, -0.3), INK.stone, { tone: 1 });
      for (const x of [27, 69]) trapeze(p, x, 60, 4.4, 12, INK.black, 0.3);
    },
    // 초가지붕의 집과 옥수수 더미
    (p) => {
      p.paint(shape([[17, 52], [61, 52], [64, 87], [14, 87]], { round: 0.1 }), INK.stone, { tone: -0.1, detail: fitted });
      straw(p, 39, 18, 33, 36);
      trapeze(p, 38, 62, 7, 25, INK.black, 0.2);
      trapeze(p, 55, 62, 3, 9, INK.black, 0.3);
      p.paint(curve([[68, 87], [68, 72], [74, 64], [82, 72], [84, 87]]), INK.adobe, { tone: 0.3 });
      for (const [x, y] of [[71, 84], [77, 84], [83, 84], [74, 78], [80, 78], [77, 72]]) p.paint(ellipse(x, y, 2.6, 4, 20), INK.yellow, { tone: 0.6 });
    },
  ],
};

// 멕시코 골짜기의 성: 회를 바른 비스듬한 담에 붉은 띠와 돌 원반, 층층이 오르는 신전, 평평한 지붕의 집. 테나유카와 테노치티틀란에 남은 터를 떠올렸다.
const plaster = (x, y) => (cloud(x, y, 9, 6) - 0.5) * 0.9 + (Math.floor(y) % 17 === 0 && Math.floor(x * 0.7) % 5 < 3 ? -0.7 : 0.1);
const disks = (p, x, y, w, gap = 9) => { for (let a = x + gap / 2; a < x + w; a += gap) p.paint(ellipse(a, y, 2.6, 2.6), INK.snow, { tone: 0.8 }); };
const talud = (p, x, y, w, h, ink = INK.cream, tone = 0) => p.paint(poly([[x + h * 0.14, y], [x + w - h * 0.14, y], [x + w, y + h], [x, y + h]]), ink, { tone, detail: plaster });
STYLES.aztec = {
  ink: INK.cream,
  tone: -0.2,
  detail: plaster,
  merlon: (p, x) => p.paint(poly([[x - 1, 28], [x - 1, 22], [x + 2, 22], [x + 2, 17], [x + 6, 17], [x + 6, 22], [x + 9, 22], [x + 9, 28]]), INK.cream, { tone: 0.4 }),
  band(p) { p.paint(flat(0, 36, SIZE, 11, -0.1), INK.rome, { tone: 0.3 }); disks(p, 0, 41.5, SIZE, 12); },
  tower(p, x) {
    talud(p, x - 1, 24, 28, 66, INK.cream, 0);
    p.paint(flat(x + 1, 19, 24, 6, -0.4), INK.rome, { tone: 0.5 }).paint(flat(x + 4, 5, 18, 14), INK.cream, { tone: 0.2, detail: plaster });
    p.paint(poly([[x + 1, 6], [x + 6, -4], [x + 20, -4], [x + 25, 6]]), INK.bamboo, { tone: 0.3, detail: (a, b) => (Math.floor(a * 1.1 + b * 0.3) % 4 === 0 ? -1.1 : 0.2) });
    p.paint(flat(x + 10, 9, 6, 10), INK.black, { tone: 0.3 });
    p.paint(flat(x + 2, 40, 23, 9, -0.1), INK.rome, { tone: 0.4 }); disks(p, x + 2, 44.5, 23, 8);
  },
  gate(p, x) {
    talud(p, x - 26, 18, 52, 72, INK.cream, 0.2);
    p.paint(flat(x - 24, 13, 48, 7, -0.4), INK.rome, { tone: 0.6 }); disks(p, x - 24, 16.5, 48, 8);
    p.paint(flat(x - 11, 38, 22, 52), INK.leather, { tone: -0.2, detail: planks }).paint(flat(x - 15, 31, 30, 8, -0.3), INK.adobe, { tone: 0.8 });
    // 문 양옆에서 입을 벌린 돌뱀
    for (const side of [-1, 1]) {
      const at = (a, b) => [x + side * a, b];
      p.paint(curve([at(13, 88), at(13, 76), at(19, 70), at(28, 74), at(30, 81), at(23, 82), at(29, 88)]), INK.leaf, { tone: 0.4, detail: (a, b) => ((Math.floor(a / 2) + Math.floor(b / 2)) % 3 === 0 ? -1 : 0.3) }).paint(ellipse(...at(19, 75), 2, 2), INK.snow, { tone: 1 });
      p.paint(limb(...at(26, 84), 1, ...at(33, 85), 0.8), INK.rome, { tone: 0.9 });
    }
    p.paint(ellipse(x, 24.5, 4, 4), INK.bronze, { tone: 1.2 });
  },
  houses: [
    // 층계가 난 쌍둥이 신전
    (p) => {
      for (let k = 0; k < 4; k += 1) { talud(p, 8 + k * 8, 70 - k * 13, 80 - k * 16, 17, INK.stone, 0.2 + k * 0.1); p.paint(flat(9 + k * 8, 69 - k * 13, 78 - k * 16, 3, -0.3), INK.snow, { tone: 0.6 }); }
      p.paint(poly([[34, 87], [39, 31], [57, 31], [62, 87]]), INK.adobe, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1.5 : 0.2) });
      for (const [x, ink] of [[35, INK.rome], [50, INK.water]]) {
        p.paint(flat(x, 15, 12, 15), INK.cream, { tone: 0.3 }).paint(flat(x + 3.6, 20, 4.8, 10), INK.black, { tone: 0.3 }).paint(poly([[x - 1, 16], [x + 1, 3], [x + 11, 3], [x + 13, 16]]), ink, { tone: 0.5 });
        for (const y of [7, 11.5]) for (const dx of [3.4, 8.4]) p.dot(INK.snow, 4, x + dx, y, 2, 2);
      }
    },
    // 옥상에 단지를 놓은 흰 집과 옥수수 곳간
    (p) => {
      p.paint(flat(12, 48, 46, 39), INK.cream, { tone: -0.1, detail: plaster }).paint(flat(9, 43, 52, 6, -0.3), INK.rome, { tone: 0.4 });
      p.paint(flat(29, 60, 13, 27), INK.black, { tone: 0.3 }).paint(flat(26, 56, 19, 5), INK.adobe, { tone: 0.8 });
      for (const x of [18, 51]) p.paint(ellipse(x, 40, 4.4, 5), INK.terracotta, { tone: 0.5 });
      p.paint(curve([[64, 87], [63, 66], [67, 58], [80, 58], [85, 66], [84, 87]]), INK.adobe, { tone: 0.3, detail: daub }).paint(shape([[60, 60], [74, 40], [89, 60]], { round: 0.5 }), INK.bamboo, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }).paint(flat(70, 66, 8, 8), INK.yellow, { tone: 0.5 });
    },
  ],
};

// 아시리아와 바빌로니아의 성: 층계꼴 성가퀴, 푸른 유약 벽돌의 띠, 날개 달린 황소가 지키는 문
const glazed = (x, y) => (Math.floor(y) % 5 === 0 || (Math.floor(x) + (Math.floor(y / 5) % 2) * 4) % 8 === 0 ? -1 : 0.4);
const rosette = (p, x, y, r = 3) => p.paint(ellipse(x, y, r, r), INK.snow, { tone: 0.6 }).paint(ellipse(x, y, r * 0.45, r * 0.45), INK.bronze, { tone: 1.4, edge: false });
const stepped = (p, x, y, ink = INK.adobe) => p.paint(poly([[x, y + 12], [x, y + 7], [x + 2, y + 7], [x + 2, y + 3], [x + 4, y + 3], [x + 4, y], [x + 7, y], [x + 7, y + 3], [x + 9, y + 3], [x + 9, y + 7], [x + 11, y + 7], [x + 11, y + 12]], { tilt: -0.2 }), ink, { tone: 0.7 });
// 사람 얼굴에 날개를 단 황소(라마수). side는 바라보는 쪽
function lamassu(p, x, side) {
  const at = (dx, dy) => [x + dx * side, dy];
  for (const dx of [-6, -1, 5]) p.paint(limb(...at(dx, 72), 2.2, ...at(dx, 87), 1.8), INK.sand, { tone: 0.3 });
  p.paint(curve([at(-9, 64), at(-6, 57), at(4, 56), at(8, 60), at(7, 74), at(-8, 75)]), INK.sand, { tone: 0.6 });
  p.paint(curve([at(2, 62), at(-3, 50), at(-11, 42), at(-12, 52), at(-9, 62), at(-3, 67)]), INK.sand, { tone: 1, detail: (a, b) => (Math.floor(a * 0.5 + b) % 4 === 0 ? -1.4 : 0.3) });
  p.paint(curve([at(3, 58), at(2, 48), at(8, 47), at(9, 56), at(7, 64)]), INK.leather, { tone: 0.6, detail: rows });
  p.paint(ellipse(...at(6, 49), 3.6, 4.2), INK.sand, { tone: 1 }).paint(poly([at(2, 45), at(3, 38), at(9, 38), at(10, 45)]), INK.bronze, { tone: 0.9 });
}
STYLES.ashur = {
  ...STYLES.islam,
  band(p) {
    p.paint(flat(0, 37, SIZE, 10, -0.1), INK.water, { tone: 0.2, detail: glazed }).line(INK.bronze, 4, 0, 36, SIZE, 36, 1).line(INK.bronze, 4, 0, 47, SIZE, 47, 1);
    for (let x = 12; x < SIZE; x += 24) rosette(p, x, 42);
  },
  merlon: (p, x) => stepped(p, x - 2, 15),
  tower(p, x) {
    p.paint(flat(x, 20, 26, 70), INK.adobe, { tone: 0.2, detail: small });
    p.paint(flat(x - 2, 14, 30, 7, -0.3), INK.adobe, { tone: 0.8 });
    for (const dx of [-3, 8, 18]) stepped(p, x + dx, 3);
    p.paint(flat(x, 34, 26, 12, -0.1), INK.water, { tone: 0.4, detail: glazed });
    rosette(p, x + 7, 40); rosette(p, x + 19, 40);
    hole(p, x + 13, 54, 5, 10);
  },
  gate(p, x) {
    p.paint(flat(x - 26, 16, 52, 74), INK.adobe, { tone: 0.6, detail: small });
    for (const dx of [-28, -17, -6, 5, 16]) stepped(p, x + dx, 5);
    // 푸른 벽돌을 두른 둥근 문
    const arch = (half, top) => poly([[x - half, 90], [x - half, top + half * 0.9], [x - half * 0.72, top + half * 0.34], [x - half * 0.3, top], [x + half * 0.3, top], [x + half * 0.72, top + half * 0.34], [x + half, top + half * 0.9], [x + half, 90]]);
    p.paint(arch(13, 28), INK.water, { tone: 0.5, detail: glazed }).paint(arch(8, 36), INK.leather, { tone: -0.2, detail: planks });
    p.line(INK.leather, -1, x, 37, x, 89);
    for (const y of [54, 68, 82]) p.paint(flat(x - 8, y, 16, 2), INK.bronze, { tone: 0.8 });
    lamassu(p, x - 21, 1); lamassu(p, x + 21, -1);
  },
  houses: [
    // 층층이 다른 빛깔로 쌓은 신전 탑
    (p) => {
      for (const [x, y, w, h, ink] of [[10, 66, 76, 21, INK.adobe], [19, 48, 58, 19, INK.terracotta], [28, 32, 40, 17, INK.sand], [36, 17, 24, 16, INK.water]]) {
        p.paint(flat(x, y, w, h), ink, { tone: 0.3, detail: ink === INK.water ? glazed : small }).paint(flat(x - 2, y - 3, w + 4, 4, -0.3), ink, { tone: 0.9 });
      }
      for (const dx of [35, 50]) p.paint(curve([[dx, 14], [dx + 1, 6], [dx + 6, 3], [dx + 5, 9], [dx + 6, 14]]), INK.bronze, { tone: 1.2 });
      hole(p, 48, 21, 7, 12);
      p.paint(poly([[41, 87], [44, 33], [52, 33], [55, 87]]), INK.sand, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1.5 : 0.2) });
    },
    // 옥상에 천막을 친 흙벽돌집과 대추야자
    (p) => {
      p.paint(flat(14, 44, 52, 43), INK.adobe, { tone: 0.4, detail: small }).paint(flat(12, 40, 56, 5, -0.3), INK.adobe, { tone: 0.9 });
      p.paint(poly([[22, 40], [25, 24], [54, 24], [58, 40]]), INK.cream, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 < 3 ? -1.8 : 0.3) });
      hole(p, 24, 52, 5, 8); hole(p, 56, 52, 5, 8);
      p.paint(flat(34, 60, 13, 27), INK.leather, { detail: planks });
      palm(p, 78, 87);
      for (const [x, r] of [[60, 5], [70, 4]]) p.paint(ellipse(x, 82, r, r * 1.3), INK.terracotta, { tone: 0.4 }).paint(flat(x - 2, 74, 4, 3), INK.terracotta, { tone: 0.7 });
    },
  ],
};

// 크메르의 성: 붉은 홍토 벽돌 담 위에 부처를 모신 작은 감실을 얹고, 문 위 탑에는 네 쪽을 보는 얼굴을 새긴다. 앙코르 톰을 떠올렸다.
// 참파의 성에도 함께 쓴다. 두 나라 모두 벽돌과 돌로 신의 집을 짓고, 사람은 기둥 위의 나무집에 살았다.
const laterite = (x, y) => blocks(12, 7)(x, y) + (speck(Math.floor(x / 2), Math.floor(y / 2), 31) > 0.78 ? -1.1 : 0);
const lotus = (p, x, y, half, high, ink = INK.stone) => {
  p.paint(curve([[x - half, y + high], [x - half * 1.06, y + high * 0.62], [x - half * 0.7, y + high * 0.26], [x, y], [x + half * 0.7, y + high * 0.26], [x + half * 1.06, y + high * 0.62], [x + half, y + high]]), ink, { tone: 0.3, detail: (a, b) => (Math.floor(b) % 6 === 0 ? -1.5 : Math.floor(a - x + 60) % 6 === 0 ? -0.7 : 0.3) });
  p.paint(shape([[x - 2, y + 3], [x, y - 5], [x + 2, y + 3]], { round: 0.6 }), INK.bronze, { tone: 1 });
};
// 반쯤 감은 눈과 두꺼운 입술로 웃는 돌 얼굴
const smile = (p, x, y, s) => {
  p.paint(ellipse(x, y, 11 * s, 12.6 * s), INK.stone, { tone: 0.9 });
  p.paint(curve([[x - 11 * s, y - 5 * s], [x - 7 * s, y - 13 * s], [x, y - 16 * s], [x + 7 * s, y - 13 * s], [x + 11 * s, y - 5 * s], [x, y - 8 * s]]), INK.stone, { tone: 0.1, detail: (a) => (Math.floor(a - x + 60) % 4 === 0 ? -1.4 : 0.3) });
  for (const side of [-1, 1]) {
    p.line(INK.stone, 0, x + side * 2.6 * s, y - 1.6 * s, x + side * 7.4 * s, y - 1.6 * s, 2).line(INK.stone, 1, x + side * 2.6 * s, y - 5.4 * s, x + side * 8 * s, y - 5 * s, 1);
    p.paint(ellipse(x + side * 11.4 * s, y + 1.6 * s, 1.9 * s, 6 * s), INK.stone, { tone: 0.3 });
  }
  p.paint(limb(x, y - 1 * s, 1.2 * s, x, y + 3 * s, 2.2 * s), INK.stone, { tone: 1.5, edge: false });
  p.line(INK.stone, 0, x - 4.4 * s, y + 6.8 * s, x + 4.4 * s, y + 6.8 * s, 2).line(INK.stone, 0, x - 6.4 * s, y + 5.2 * s, x - 4.6 * s, y + 6.4 * s, 1).line(INK.stone, 0, x + 6.4 * s, y + 5.2 * s, x + 4.6 * s, y + 6.4 * s, 1);
};
const stilts = (p, x, y, half, high) => {
  for (const dx of [-0.8, -0.27, 0.27, 0.8]) p.paint(limb(x + half * dx, y + high, 1.7, x + half * dx, 87, 1.9), INK.leather, { tone: 0.6 });
  p.paint(flat(x - half, y, half * 2, high), INK.leather, { tone: 0.3, detail: planks }).paint(flat(x - half - 2, y + high - 2, half * 2 + 4, 4, -0.3), INK.leather, { tone: 1 });
};
STYLES.khmer = {
  ink: INK.adobe,
  tone: -0.6,
  detail: laterite,
  merlon: (p, x) => p.paint(curve([[x - 1, 28], [x - 1, 20], [x + 3.4, 12], [x + 8, 20], [x + 8, 28]]), INK.stone, { tone: 0.3 }).dot(INK.black, 2, x + 2, 21, 3, 5),
  band(p) {
    p.paint(flat(0, 37, SIZE, 6, -0.2), INK.stone, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 < 1 ? -1.6 : 0.2) });
    p.paint(flat(0, 80, SIZE, 8, -0.2), INK.stone, { tone: 0.2, detail: blocks(12, 8) });
  },
  tower(p, x) {
    p.paint(flat(x, 40, 26, 50), INK.stone, { tone: 0.1, detail: blocks(9, 6) });
    lotus(p, x + 13, 8, 13, 28);
    p.paint(flat(x - 2, 36, 30, 6, -0.3), INK.stone, { tone: 0.9 });
    p.paint(ogive(x + 13, 50, 7, 78), INK.stone, { tone: 0.9 }).paint(ogive(x + 13, 55, 4.4, 78), INK.black, { tone: 0.3 });
  },
  gate(p, x) {
    p.paint(flat(x - 25, 46, 50, 44), INK.stone, { tone: 0.3, detail: blocks(9, 6) });
    for (const dx of [-19, 19]) lotus(p, x + dx, 24, 8, 22);
    lotus(p, x, 2, 17, 46);
    smile(p, x, 32, 1.05);
    p.paint(flat(x - 26, 46, 52, 5, -0.3), INK.stone, { tone: 1 });
    p.paint(ogive(x, 50, 12, 90), INK.stone, { tone: -0.6 }).paint(ogive(x, 55, 9, 90), INK.leather, { tone: -0.2, detail: planks });
    p.line(INK.leather, -1, x, 60, x, 89);
  },
  houses: [
    // 얼굴을 새긴 연꽃 봉오리 탑
    (p) => {
      p.paint(flat(8, 72, 80, 15), INK.stone, { tone: 0, detail: blocks(10, 7) }).paint(flat(16, 60, 64, 14), INK.stone, { tone: 0.3, detail: blocks(8, 6) }).paint(flat(14, 57, 68, 5, -0.3), INK.stone, { tone: 0.9 });
      for (const x of [22, 74]) lotus(p, x, 32, 10, 26);
      lotus(p, 48, 2, 21, 56);
      smile(p, 48, 38, 1.35);
      p.paint(ogive(48, 62, 7, 87), INK.black, { tone: 0.2 });
      for (const x of [26, 70]) p.paint(ogive(x, 64, 4, 74), INK.black, { tone: 0.4 });
    },
    // 기둥 위에 올린 초가집과 야자나무, 물 항아리
    (p) => {
      p.paint(limb(80, 86, 2.4, 77, 28, 1.9), INK.horse, { tone: 0.8 });
      for (const [dx, dy, turn] of [[-10, 2, 66], [10, 1, -66], [-7, -7, 28], [7, -7, -28], [0, -9, 0]]) p.paint(ellipse(77 + dx, 25 + dy, 3.6, 10.5, turn), INK.leaf, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.2 : 0.3) });
      stilts(p, 38, 46, 25, 22);
      hole(p, 24, 50, 6, 9); p.paint(flat(36, 49, 11, 17), INK.leather, { tone: -0.6 });
      p.paint(poly([[6, 48], [22, 18], [54, 18], [70, 48]], { tilt: -0.3 }), INK.bamboo, { tone: 0.2, detail: thatch }).paint(limb(20, 18, 2.2, 56, 18, 2.2), INK.bamboo, { tone: 0.9 });
      p.line(INK.leather, 4, 40, 68, 32, 87, 1).line(INK.leather, 4, 46, 68, 40, 87, 1); for (const y of [72, 77, 82]) p.line(INK.leather, 4, 45 - (y - 68) * 0.4 - 6, y, 45 - (y - 68) * 0.3, y, 1);
      for (const [x, r] of [[60, 6], [70, 4.6]]) p.paint(ellipse(x, 82, r, r), INK.terracotta, { tone: 0.5 }).paint(flat(x - 3, 75, 6, 2.6), INK.terracotta, { tone: 0.9 });
    },
  ],
};

// 초원의 진영: 바퀴가 큰 수레를 이어 두른 울타리와 그 안의 둥근 펠트 천막
const seam = (x, y) => (Math.floor(x * 0.9) % 8 === 0 ? -1.1 : (speck(x, y, 5) - 0.5) * 0.6);
const wheel = (p, x, y, r) => {
  p.paint(ellipse(x, y, r, r), INK.leather, { tone: -0.2 }).paint(ellipse(x, y, r - 3, r - 3), INK.black, { tone: 0.4 });
  for (let k = 0; k < 4; k += 1) p.line(INK.leather, 3, x + Math.cos(k * 0.785) * (r - 2), y + Math.sin(k * 0.785) * (r - 2), x - Math.cos(k * 0.785) * (r - 2), y - Math.sin(k * 0.785) * (r - 2), 2);
  p.paint(ellipse(x, y, 3.2, 3.2), INK.leather, { tone: 1 });
};
const tent = (p, x, y, half, high, ink, trim) => {
  p.paint(curve([[x - half, y], [x - half * 1.02, y - high * 0.5], [x - half * 0.7, y - high * 0.78], [x, y - high], [x + half * 0.7, y - high * 0.78], [x + half * 1.02, y - high * 0.5], [x + half, y]], { round: 0.8 }), ink, { tone: 0.6, detail: seam });
  p.paint(limb(x - half * 0.94, y - high * 0.52, 1.8, x + half * 0.94, y - high * 0.52, 1.8), trim, { tone: 0.8 });
  p.paint(ellipse(x, y - high, half * 0.24, 2.6), INK.leather, { tone: 0.8 }).paint(flat(x - half * 0.22, y - high * 0.42, half * 0.44, high * 0.42), INK.rome, { tone: 0.2 }).line(INK.bronze, 3, x, y - high * 0.4, x, y - 1, 1);
};
STYLES.yurt = {
  ink: INK.sand,
  tone: -0.4,
  merlon: (p, x) => p.paint(shape([[x, 30], [x + 1, 20], [x + 3, 12], [x + 5, 20], [x + 6, 30]], { round: 0.6 }), INK.leather, { tone: 0.5 }),
  detail: planks,
  band(p) {
    p.paint(flat(0, 26, SIZE, 62), INK.sand, { tone: -0.7, edge: false });
    p.paint(flat(0, 28, SIZE, 30, -0.2), INK.leather, { tone: 0.2, detail: planks }).paint(flat(0, 28, SIZE, 4, -0.4), INK.leather, { tone: 1 }).paint(flat(0, 54, SIZE, 5, -0.3), INK.leather, { tone: 0.8 });
    p.paint(flat(0, 59, SIZE, 12), INK.black, { tone: 0.3, edge: false });
    for (const x of [24, 72]) { p.paint(curve([[x - 17, 33], [x + 17, 33], [x + 15, 50], [x, 54], [x - 15, 50]]), INK.hide, { tone: 0.6, detail: (a, b) => (Math.floor(a * 1.7 + b) % 4 === 0 ? -1 : 0.3) }); wheel(p, x, 70, 17); }
  },
  tower(p, x) {
    p.paint(limb(x + 13, 88, 2.4, x + 13, 2, 1.8), INK.leather, { tone: 0.7 }).paint(ellipse(x + 13, 3, 3.6, 3.6), INK.bronze, { tone: 1.1 });
    p.paint(curve([[x + 7, 8], [x + 19, 8], [x + 21, 26], [x + 17, 38], [x + 13, 30], [x + 9, 40], [x + 5, 26]]), INK.horse, { tone: 0.6, detail: (a) => (Math.floor(a) % 3 === 0 ? -1.2 : 0.3) });
  },
  gate(p, x) {
    p.paint(flat(x - 23, 27, 46, 62), INK.sand, { tone: -0.2, edge: false });
    tent(p, x, 78, 19, 44, INK.cream, INK.rome);
    for (const dx of [-22, 22]) p.paint(limb(x + dx, 88, 3, x + dx, 14, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(x + dx, 12, 4.4, 5), INK.cream, { tone: 0.5 }).line(INK.cream, 3, x + dx - 3, 9, x + dx - 8, 3, 2).line(INK.cream, 3, x + dx + 3, 9, x + dx + 8, 3, 2);
    p.paint(flat(x - 25, 20, 50, 5, -0.3), INK.leather, { tone: 1 });
  },
  houses: [
    // 임금의 큰 천막과 금빛 장대
    (p) => {
      tent(p, 46, 87, 40, 66, INK.cream, INK.rome);
      for (const x of [20, 72]) p.paint(ellipse(x, 60, 5.4, 5.4), INK.bronze, { tone: 0.9 }).paint(ellipse(x, 60, 2.6, 2.6), INK.sea, { tone: 0.8 });
      p.paint(limb(86, 88, 1.8, 86, 12, 1.5), INK.leather, { tone: 0.8 }).paint(ellipse(86, 11, 3.4, 4), INK.bronze, { tone: 1.2 }).paint(curve([[84, 18], [72, 20], [66, 30], [76, 30], [84, 34]]), INK.hunnu, { tone: 1 });
    },
    // 작은 천막과 말린 고기 걸이
    (p) => {
      tent(p, 38, 86, 30, 50, INK.hide, INK.hunnu);
      for (const x of [72, 92]) p.paint(limb(x, 87, 1.8, x, 56, 1.6), INK.leather, { tone: 0.7 });
      p.line(INK.leather, 3, 72, 58, 92, 58, 2);
      for (const x of [76, 82, 88]) p.paint(ellipse(x, 65, 2.4, 6), INK.terracotta, { tone: 0.3 });
    },
    // 솥을 건 화톳불과 짐 실은 수레
    (p) => {
      p.paint(curve([[6, 58], [18, 42], [42, 42], [54, 58], [50, 68], [10, 68]]), INK.hide, { tone: 0.5, detail: seam }).paint(flat(4, 66, 54, 5, -0.3), INK.leather, { tone: 0.8 });
      wheel(p, 30, 76, 12);
      p.line(INK.leather, 2, 64, 84, 76, 52, 2).line(INK.leather, 2, 88, 84, 76, 52, 2).paint(curve([[67, 64], [85, 64], [84, 75], [76, 79], [68, 75]]), INK.bronze, { tone: -0.2 });
      p.paint(curve([[70, 87], [71, 81], [76, 76], [80, 81], [83, 87]]), INK.rome, { tone: 1.3 });
    },
  ],
};

// 만리장성: 돌을 깐 위에 벽돌을 쌓은 성벽과, 성벽에 걸터앉은 속이 빈 망루. 망루의 활 모양 창은 척계광이 세운 공심적대에서 떠올렸다
const bricks = (x, y) => (y > 70 ? big(x, y) : small(x, y));
const tiled = (p, x, y, w, h, tone = 0) => p.paint(curve([[x - 3, y + h], [x + 3, y + h * 0.55], [x + 7, y], [x + w - 7, y], [x + w - 3, y + h * 0.55], [x + w + 3, y + h], [x + w / 2, y + h - 2]], { round: 0.4 }), INK.iron, { tone: tone + 0.6, detail: (a) => (Math.floor(a) % 4 === 0 ? -1 : 0.2) }).paint(limb(x + 6, y, 1.5, x + w - 6, y, 1.5), INK.iron, { tone: tone + 1.3 });
const arch = (p, x, y, half, bottom, ink = INK.black, tone = 0.1) => p.paint(shape([[x - half, bottom], [x - half, y + half], [x - half * 0.6, y + 1], [x, y], [x + half * 0.6, y + 1], [x + half, y + half], [x + half, bottom]], { round: 0.1 }), ink, { tone });
STYLES.greatwall = {
  ink: INK.stone,
  tone: 0.3,
  detail: bricks,
  merlon: (p, x) => p.paint(flat(x, 17, 8, 11), INK.stone, { tone: 0.8 }).dot(INK.black, 1, x + 3, 21, 2, 3),
  band(p) {
    p.paint(flat(0, 30, SIZE, 3, -0.4), INK.stone, { tone: 1.2 });
    for (const x of [16, 40, 64, 88]) p.dot(INK.black, 1, x, 38, 3, 4);
    p.paint(flat(0, 70, SIZE, 20, -0.1), INK.stone, { tone: -0.2, detail: big });
  },
  tower(p, x) {
    p.paint(shape([[x + 1, 16], [x + 25, 16], [x + 27, 90], [x - 1, 90]], { round: 0.1 }), INK.stone, { tone: 0.7, detail: bricks });
    for (let k = 0; k < 3; k += 1) p.paint(flat(x + k * 9.6 - 0.6, 7, 7, 10), INK.stone, { tone: 1 });
    p.paint(flat(x - 1, 16, 28, 3, -0.4), INK.stone, { tone: 1.4 });
    for (const dx of [7, 19]) arch(p, x + dx, 28, 3.4, 42);
    arch(p, x + 13, 54, 3.6, 68);
  },
  gate(p, x) {
    p.paint(flat(x - 23, 24, 46, 66), INK.stone, { tone: 0.6, detail: bricks });
    arch(p, x, 42, 15, 90, INK.stone, 1.3); arch(p, x, 46, 11.6, 90, INK.leather, -0.2);
    p.line(INK.leather, 0, x, 48, x, 90, 1.4); for (const y of [60, 70, 80]) for (const dx of [-7, -3, 3, 7]) p.dot(INK.bronze, 4, x + dx - 0.5, y, 2, 2);
    p.paint(flat(x - 17, 12, 34, 14), INK.rome, { tone: 0.2 }); for (const dx of [-10, 0, 10]) p.paint(flat(x + dx - 2.4, 15, 5, 9), INK.cream, { tone: 0.6 });
    tiled(p, x - 21, 1, 42, 13);
    p.paint(flat(x - 9, 30, 18, 8), INK.sea, { tone: 0.2 }).line(INK.bronze, 4, x - 6, 34, x + 6, 34, 2);
  },
  houses: [
    // 벽돌 망루. 활 모양 창에서 군사가 내다본다
    (p) => {
      p.paint(shape([[22, 34], [74, 34], [78, 87], [18, 87]], { round: 0.1 }), INK.stone, { tone: 0.7, detail: bricks });
      for (let k = 0; k < 6; k += 1) p.paint(flat(20 + k * 9.8, 25, 7, 10), INK.stone, { tone: 1 });
      p.paint(flat(20, 34, 56, 3, -0.4), INK.stone, { tone: 1.4 }).paint(flat(34, 14, 28, 13), INK.rome, { tone: 0.2 }).paint(flat(44, 17, 8, 10), INK.black, { tone: 0.4 }); tiled(p, 31, 2, 34, 14);
      for (const x of [30, 48, 66]) arch(p, x, 44, 4.6, 60); arch(p, 48, 68, 5.6, 87, INK.leather, -0.2);
      p.paint(ellipse(48, 52, 2.4, 2.8), INK.skin, { tone: 0.5 }).paint(curve([[44, 50], [48, 45.6], [52, 50]]), INK.iron, { tone: 1 });
    },
    // 군사들이 묵는 집과 창대
    (p) => {
      p.paint(flat(14, 52, 56, 35), INK.cream, { tone: -0.1 }); for (const x of [14, 32, 50, 67]) p.paint(flat(x, 52, 3, 35), INK.leather, { tone: 0.4 });
      p.paint(flat(36, 62, 13, 25), INK.leather, { tone: -0.5, detail: planks }); for (const x of [19, 54]) p.paint(flat(x, 62, 10, 9), INK.leather, { tone: -0.4, detail: (a, b) => ((Math.floor(a) % 3 === 0) || (Math.floor(b) % 3 === 0) ? 0.9 : -0.6) });
      tiled(p, 8, 34, 68, 21);
      for (const [x, tilt] of [[82, -3], [87, 0], [92, 3]]) p.paint(limb(x, 88, 1.2, x + tilt, 42, 1.2), INK.leather, { tone: 0.8 }).paint(shape([[x + tilt, 32], [x + tilt + 2.6, 41], [x + tilt - 2.6, 41]], { round: 0.5 }), INK.steel, { tone: 1 }); p.paint(limb(78, 66, 1.4, 96, 66, 1.4), INK.leather, { tone: 0.5 });
    },
    // 병풍을 두른 싸움 수레와 대포
    (p) => {
      p.paint(flat(14, 34, 58, 34), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(x) % 14 < 1 ? -1.5 : Math.floor(y) % 17 < 1 ? -1 : 0.1) }).paint(flat(12, 32, 62, 4, -0.3), INK.rome, { tone: 0.7 }).paint(flat(12, 66, 62, 5, -0.3), INK.leather, { tone: 0 });
      for (const x of [28, 58]) { p.paint(ellipse(x, 48, 7, 7), INK.rome, { tone: 0.5 }).paint(ellipse(x, 48, 3.2, 3.6), INK.black, { tone: 0.2 }); p.paint(ellipse(x, 77, 10, 10), INK.leather, { tone: 0 }).paint(ellipse(x, 77, 7, 7), INK.black, { tone: 0.4 }); for (let k = 0; k < 4; k += 1) p.line(INK.leather, 3, x + Math.cos(k * 0.785) * 8, 77 + Math.sin(k * 0.785) * 8, x - Math.cos(k * 0.785) * 8, 77 - Math.sin(k * 0.785) * 8, 1.6); }
      p.paint(limb(66, 80, 4.4, 92, 70, 3.6), INK.iron, { tone: 0.6 }).paint(ellipse(92.6, 69.6, 3, 4), INK.black, { tone: 0.3 }); for (const [x, y] of [[84, 86], [91, 86], [87.6, 80]]) p.paint(ellipse(x, y, 3.4, 3.4), INK.iron, { tone: 0.8 });
    },
  ],
};
// 왜구의 소굴: 나무를 엮은 울타리와 빼앗아 쓰는 마을 집, 뭍에 올린 배
const matting = (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? -0.7 : 0.4);
STYLES.stockade = {
  ...STYLES.timber,
  band(p) {
    p.paint(flat(0, 34, SIZE, 4, -0.2), INK.bamboo, { tone: 0.7, detail: (x) => (Math.floor(x) % 12 < 2 ? -1.6 : 0) }).paint(flat(0, 58, SIZE, 4, -0.2), INK.bamboo, { tone: 0.5, detail: (x) => (Math.floor(x) % 12 < 2 ? -1.6 : 0) });
    p.paint(flat(0, 74, SIZE, 18, -0.3), INK.sand, { tone: 0, detail: turf });
    for (let k = 0; k < 9; k += 1) p.paint(limb(4 + k * 11, 88, 1.8, k * 11 - 2, 70, 0.8), INK.bamboo, { tone: 0.8 });
  },
  tower(p, x) {
    for (const dx of [2, 20]) p.paint(flat(x + dx, 12, 4, 78), INK.leather, { tone: 0.7 });
    p.line(INK.leather, 2, x + 5, 46, x + 21, 74, 2).line(INK.leather, 2, x + 21, 46, x + 5, 74, 2);
    p.paint(flat(x - 1, 32, 28, 9, -0.3), INK.bamboo, { tone: 0.6, detail: matting });
    p.paint(shape([[x - 3, 17], [x + 6, 5], [x + 20, 5], [x + 29, 17]], { round: 0.2 }), INK.sand, { tone: 0.3, detail: (a, b) => (Math.floor(a + b * 0.3) % 3 === 0 ? -1 : 0.2) });
  },
  gate(p, x) {
    for (const dx of [-22, 15]) p.paint(flat(x + dx, 6, 7, 84), INK.leather, { tone: 0.6 });
    p.paint(flat(x - 26, 14, 52, 7, -0.3), INK.leather, { tone: 0.9, detail: planks }).paint(flat(x - 15, 28, 30, 62), INK.bamboo, { tone: -0.2, detail: planks });
    for (const y of [40, 70]) p.paint(flat(x - 15, y, 30, 4), INK.leather, { tone: 0.6 });
    p.line(INK.leather, 0, x, 28, x, 90, 1.4);
    p.paint(limb(x + 18, 14, 1.2, x + 18, -4, 1.2), INK.leather, { tone: 0.8 }).paint(curve([[x + 19, -4], [x + 34, -2], [x + 30, 4], [x + 36, 10], [x + 19, 10]]), INK.snow, { tone: 0.6 }).paint(ellipse(x + 25, 3, 3, 3), INK.rome, { tone: 0.9 });
  },
  houses: [
    // 빼앗은 큰 기와집. 문 앞에 궤짝이 쌓였다
    (p) => {
      p.paint(flat(16, 48, 64, 39), INK.cream, { tone: -0.2 }); for (const x of [16, 36, 57, 77]) p.paint(flat(x, 48, 3, 39), INK.leather, { tone: 0.4 });
      p.paint(flat(40, 60, 16, 27), INK.black, { tone: 0.3 }); for (const x of [22, 62]) p.paint(flat(x, 58, 12, 10), INK.leather, { tone: -0.3, detail: (a, b) => ((Math.floor(a) % 3 === 0) || (Math.floor(b) % 3 === 0) ? 0.9 : -0.6) });
      tiled(p, 10, 24, 76, 27);
      for (const [x, y] of [[66, 78], [78, 78], [72, 69]]) p.paint(flat(x, y, 11, 9), INK.leather, { tone: 0.7 }).paint(flat(x, y + 3, 11, 2), INK.bronze, { tone: 0.9 });
    },
    // 거적으로 덮은 움막과 말리는 그물
    (p) => {
      p.paint(shape([[6, 87], [28, 42], [36, 42], [58, 87]], { round: 0.2 }), INK.sand, { tone: 0.1, detail: matting }).paint(shape([[25, 87], [32, 62], [39, 87]], { round: 0.1 }), INK.black, { tone: 0.3 });
      for (const x of [64, 92]) p.paint(limb(x, 88, 1.6, x, 46, 1.6), INK.leather, { tone: 0.7 }); p.line(INK.leather, 3, 64, 48, 92, 48, 2);
      p.paint(curve([[65, 49], [91, 49], [90, 72], [78, 78], [66, 71]]), INK.hide, { tone: 0.5, detail: (x, y) => ((Math.floor(x + y) % 4 === 0) || (Math.floor(x - y + 200) % 4 === 0) ? 0.6 : -1.1) });
    },
    // 뭍에 끌어 올린 배
    (p) => {
      for (const x of [26, 48, 70]) p.paint(ellipse(x, 85, 5, 3.6), INK.leather, { tone: 0.2 });
      p.paint(curve([[6, 56], [16, 66], [48, 69], [78, 65], [92, 50], [86, 74], [72, 84], [26, 84], [12, 74]]), INK.leather, { tone: 0.5, detail: (x, y) => (Math.floor(y - Math.abs(x - 48) * -0.12) % 6 === 0 ? -1.2 : 0.2) });
      p.paint(limb(46, 68, 1.8, 46, 14, 1.4), INK.leather, { tone: 0.8 }).paint(shape([[47, 17], [73, 20], [71, 56], [47, 58]], { round: 0.1 }), INK.bamboo, { tone: 0.5, detail: matting }); for (const y of [27, 37, 47]) p.line(INK.leather, 3, 47, y, 72, y + 0.6, 1.4);
      p.paint(ellipse(82, 58, 2.4, 2.4), INK.snow, { tone: 1 }).paint(ellipse(82.4, 58, 1, 1.2), INK.black, { tone: 0.3 });
    },
  ],
};

// 성 안의 자리에 돌려 쓰는 건물 번호. 큰 건물(0)은 드물고 집은 흔하다.
export const HOUSES = { west: [0, 1, 2, 2], classic: [0, 1, 1, 1], islam: [0, 1, 1], levant: [0, 1, 1, 1], indic: [0, 1, 1, 1], timber: [0, 1, 1, 1], mud: [0, 1, 1, 1], inca: [0, 1, 1, 1], aztec: [0, 1, 1, 1], ashur: [0, 1, 1, 1], khmer: [0, 1, 1, 1], yurt: [0, 1, 1, 2], greatwall: [0, 1, 1, 2], stockade: [0, 1, 1, 2] };

// sides는 이웃 여덟 칸(위부터 시계 방향), pick은 건물 번호다.
// 두 채와 우물로 된 작은 마당. 실제 성문과 바깥 성벽에는 그리지 않는다.
export function courtyard(p,paint) {
  for(const [x,y,size] of [[4,4,.56],[37,32,.59]]) {
    const house=new Pixels().place(size,x,y);
    paint(house);
    p.darken(ellipse(x+52*size,y+84*size,39*size,10*size)).over(house.finish(1));
  }
  p.darken(ellipse(21,81,12,5));
  p.paint(ellipse(19,76,10,7),INK.stone,{tone:.2});
  p.paint(ellipse(19,74,6,3),INK.water,{tone:-.7});
}

export function castle(sides, name, pick = 0, village=false) {
  const { ink, tone = 0, detail, merlon, band, tower, gate, houses } = STYLES[name];
  const [n, , e, , s, , w] = [...sides].map((mark) => mark === '1');
  const p = new Pixels();
  p.paint(FULL, ink, {
    tone: tone + 0.3,
    detail: (x, y) => (cloud(x, y, 12, 9) - 0.5) * 1.1 + paving(x,y)*.75 + (speck(x, y, 9) - 0.5) * 0.6,
  });
  if (s) {
    if(village) courtyard(p,houses[pick]);
    else {
      const house = new Pixels();
      houses[pick](house);
      p.darken(ellipse(53, 84, 42, 10)).darken(ellipse(50, 87, 42, 6)).over(house.finish(1));
    }
    if (!n) p.paint(flat(0, 0, SIZE, 6, -0.3), ink, { tone, detail });
    if (!w) p.paint(flat(0, 0, 6, SIZE), ink, { tone, detail });
    if (!e) p.paint(flat(SIZE - 6, 0, 6, SIZE), ink, { tone, detail });
    return p;
  }
  const wall = new Pixels();
  // 성가퀴가 바닥에 묻히지 않게 그 뒤를 어둡게 한다.
  wall.paint(flat(0, 15, SIZE, 14), ink, { tone: tone - 1.3, edge: false });
  wall.paint(flat(0, 30, SIZE, 60), ink, { tone, detail });
  wall.paint(flat(0, 26, SIZE, 5, -0.5), ink, { tone: tone + 0.4 });
  for (let x = 2; x < SIZE; x += 12) merlon(wall, x);
  band?.(wall);
  wall.paint(flat(0, 88, SIZE, 8), INK.sand, { tone: -0.6, detail: (x, y) => (speck(x, y, 4) - 0.5) * 1.2 });
  // 성문은 성벽의 왼쪽 끝 칸이나 홀로 선 칸에 둔다.
  if (!w) gate(wall, e ? 62 : 48);
  if (!w) tower(wall, 1);
  if (!e) tower(wall, SIZE - 27);
  return p.over(wall);
}
