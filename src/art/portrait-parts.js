import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, noise, shape } from './pixels.js';

// 초상화에 함께 쓰는 얼굴, 옷, 갑옷

export const scales = (x, y) => {
  const row = Math.floor(y / 7);
  if (y % 7 < 1) return -1.4;
  return (x + (row % 2) * 4) % 8 < 1 ? -1 : 0.25;
};
export const strands = (x, y) => (Math.floor(x + y * 0.25) % 4 === 0 ? -1 : 0.2);

// 털과 가죽
export const tuft = (x, y) => noise(Math.floor(x / 2), Math.floor(y / 2), 5) < 0.3;

export function background(p, team) {
  p.paint(shape([[0, 0], [SIZE, 0], [SIZE, SIZE], [0, SIZE]], { round: 0 }), team, {
    tone: -1.9,
    detail: (x, y) => 1.7 - Math.hypot(x - 40, y - 36) / 28,
  });
}

export function robe(p, team) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), team, {
    detail: (x) => (Math.floor(x) % 13 === 0 ? -0.8 : 0),
  });
  p.paint(shape([[38, 70], [48, 92], [44, 100], [28, 76]], { round: 0.3 }), INK.cream);
  p.paint(shape([[58, 70], [44, 100], [54, 100], [68, 76]], { round: 0.3 }), INK.cream, { tone: -0.4 });
}

export function armor(p, team, metal) {
  p.paint(curve([[10, 104], [14, 82], [36, 73], [60, 73], [82, 82], [86, 104]]), metal, { detail: scales });
  p.paint(ellipse(13, 90, 15, 13), metal, { tone: 0.2, detail: scales });
  p.paint(ellipse(83, 90, 15, 13), metal, { tone: -0.2, detail: scales });
  p.paint(limb(30, 77, 5.5, 66, 77, 5.5), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
}

// 얼굴. wide는 볼 너비, chin은 턱 끝 높이, jaw는 턱 너비다.
export function head(p, ink, { wide = 21, chin = 73, jaw = 10 } = {}) {
  p.paint(limb(48, 62, 9.5, 48, 76, 10.5), ink, { tone: -0.9 });
  p.paint(ellipse(48 - wide, 49, 4, 7), ink).paint(ellipse(48 + wide, 49, 4, 7), ink, { tone: -0.5 });
  p.paint(curve([
    [48, 19], [48 - wide + 4, 26], [48 - wide, 44], [48 - wide + 3, 58], [48 - jaw, chin - 3],
    [48, chin], [48 + jaw, chin - 3], [48 + wide - 3, 58], [48 + wide, 44], [48 + wide - 4, 26],
  ]), ink, { tone: 0.55, contrast: 2.5 });
}

// brow: 눈썹 바깥쪽이 올라간 정도, open: 눈 높이, thick: 눈썹 굵기
export function features(p, ink, { brow = 1, open = 4, thick = 2, mouth = 'calm', nose = 11, lash = false } = {}) {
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

export function moustache(p, drop = 4, hair = INK.hair) {
  p.paint(curve([[47, 57], [40, 57], [35, 60 + drop], [38, 60 + drop], [43, 60], [47, 60]]), hair, { tone: 0.5 });
  p.paint(curve([[49, 57], [56, 57], [61, 60 + drop], [58, 60 + drop], [53, 60], [49, 60]]), hair, { tone: 0.2 });
}

export function hairline(p, y = 34, hair = INK.hair) {
  p.paint(curve([[25, 46], [25, 28], [34, 16], [48, 12], [62, 16], [71, 28], [71, 46], [67, 40], [62, y - 2], [48, y - 5], [34, y - 2], [29, 40]]), hair, {
    tone: 0.5, detail: strands,
  });
}

export function warHelmet(p, team, metal) {
  p.paint(curve([[23, 40], [20, 56], [24, 68], [32, 66], [29, 52], [31, 40]]), metal, { detail: scales });
  p.paint(curve([[73, 40], [76, 56], [72, 68], [64, 66], [67, 52], [65, 40]]), metal, { tone: -0.4, detail: scales });
  p.paint(ellipse(48, 34, 27, 25), metal, { clip: (x, y) => y < 36, detail: (x) => (Math.floor(x - 48) % 11 === 0 ? -1.2 : 0) });
  p.paint(limb(22, 36, 3.6, 74, 36, 3.6), INK.bronze, { tone: 0.2 });
}

export function goatee(p, hair = INK.hair, long = 12) {
  p.paint(curve([[42, 67], [48, 65], [54, 67], [52, 72 + long * 0.6], [48, 74 + long], [44, 72 + long * 0.6]]), hair, { tone: 0.6, detail: strands });
}

export function fullBeard(p, hair = INK.hair, long = 8) {
  p.paint(curve([[28, 54], [30, 66], [38, 76], [44, 78 + long], [48, 80 + long], [52, 78 + long], [58, 76], [66, 66], [68, 54], [60, 64], [48, 66], [36, 64]]), hair, { tone: 0.6, detail: strands });
}

// 털을 두른 모자와 털옷
export function furHat(p, team) {
  p.paint(curve([[26, 30], [30, 10], [48, 2], [66, 10], [70, 30], [48, 26]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 12 === 0 ? -1 : 0) });
  p.paint(curve([[18, 38], [20, 24], [34, 18], [62, 18], [76, 24], [78, 38], [48, 32]]), INK.leather, { tone: 0.5, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.5) });
  p.paint(ellipse(48, 3, 5, 4), INK.rome, { tone: 0.6 });
}

export function furCoat(p, team) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 72], [56, 72], [74, 75], [90, 84], [94, 104]]), team, { tone: -0.2 });
  p.paint(curve([[26, 74], [48, 80], [70, 74], [78, 82], [58, 98], [48, 100], [38, 98], [18, 82]]), INK.leather, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.5) });
}
