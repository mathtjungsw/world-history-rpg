import { INK } from './palette.js';
import { SIZE, curve, ellipse, foliage, limb, noise, shape } from './pixels.js';

// 초상화에 함께 쓰는 얼굴, 옷, 갑옷

// 미늘 하나하나에 위쪽 빛, 아래쪽 그늘, 가운데 못이 있다
export const scales = (x, y) => {
  const row = Math.floor(y / 7);
  const down = y - row * 7;
  const across = (((x + (row % 2) * 4) % 8) + 8) % 8;
  // 아래쪽 모서리가 둥글다
  if (down < 0.6 || across < 0.5 || down > 7 - 2.2 * Math.abs((across - 4.2) / 3.8) ** 4) return -1.4;
  const rivet = Math.hypot(across - 4.3, down - 2.6);
  if (rivet < 0.7) return 1.7;
  if (rivet < 1.1) return -0.8;
  if (down < 1.4 || across < 1.2) return 0.9;
  return down > 5.8 ? -0.3 : 0.2;
};
// 머리카락. 가닥마다 굵기와 밝기가 조금씩 다르다
export const strands = (x, y) => {
  const at = (x + y * 0.25 + Math.sin(y * 0.16) * 0.8) * 1.4;
  const one = noise(Math.floor(at), 0, 23);
  return (at - Math.floor(at) < 0.3 ? -0.8 : 0.1) + (one - 0.45) * 1.1;
};

// 곱슬곱슬한 수염과 머리, 북슬북슬한 털
export const frizz = (x, y) => Math.sin(x * 1.9 + Math.sin(y * 1.7) * 1.5) * Math.cos(y * 1.5 + Math.sin(x * 1.3) * 1.2) * 1.3 - 0.1;

// 털과 가죽
export const tuft = (x, y) => foliage(x, y, 5) < 0.3;

export function background(p, team) {
  p.paint(shape([[0, 0], [SIZE, 0], [SIZE, SIZE], [0, SIZE]], { round: 0 }), team, {
    tone: -1.9,
    detail: (x, y) => 1.7 - Math.hypot(x - 40, y - 36) / 28,
  });
}

export function robe(p, team) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), team, {
    detail: (x, y) => { const fold = (x - 48) * (1.5 - y / 160) + 65; return fold % 13 < 0.9 ? -0.9 : Math.sin((fold % 13) / 13 * Math.PI) * 0.4 - 0.15; },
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
  if(p.age==='young'){chin-=1.6;jaw*=.87;wide-=.6}
  if(p.age==='elder'){chin+=.8;jaw+=.8}
  p.paint(limb(48, 62, 9.5, 48, 76, 10.5), ink, { tone: -0.9 });
  p.paint(ellipse(48 - wide, 49, 4, 7), ink).paint(ellipse(48 + wide, 49, 4, 7), ink, { tone: -0.5 });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * (wide + 0.8), 49, 1.6, 4), ink, { tone: -0.9, edge: false });
  p.paint(curve([
    [48, 19], [48 - wide + 4, 26], [48 - wide, 44], [48 - wide + 3, 58], [48 - jaw, chin - 3],
    [48, chin], [48 + jaw, chin - 3], [48 + wide - 3, 58], [48 + wide, 44], [48 + wide - 4, 26],
  ]), ink, { tone: 0.55, contrast: 2.5 });
}

// 휘어진 선 하나. 가운데 점을 지나는 곡선을 잘게 나눠 긋는다.
function stroke(p, ink, tone, [x1, y1], [x2, y2], [x3, y3], w) {
  let [px, py] = [x1, y1];
  for (let i = 1; i <= 6; i += 1) {
    const t = i / 6;
    const [a, b, c] = [(1 - t) * (1 - 2 * t), 4 * t * (1 - t), t * (2 * t - 1)];
    const [x, y] = [a * x1 + b * x2 + c * x3, a * y1 + b * y2 + c * y3];
    p.line(ink, tone, px, py, x, y, w);
    [px, py] = [x, y];
  }
}
const flat = { edge: false };

// brow: 눈썹 바깥쪽이 올라간 정도, open: 눈 높이, thick: 눈썹 굵기
export function features(p, ink, { brow = 1, open = 4, thick = 2, mouth = 'calm', nose = 11, lash = false } = {}) {
  if(p.age==='young'){open+=.85;thick*=.83;nose-=.7}
  if(p.age==='elder'){open=Math.max(2,open-.8);brow-=.35}
  if(p.expression==='resolve'){brow=1.85;mouth='frown';open=Math.max(2,open-.55);thick+=.5}
  if(p.expression==='smile'){brow=-.48;mouth='smile';open=Math.max(2,open-.65)}

  for (const side of [-1, 1]) {
    const x = 48 + side * 10;
    const out = (dx) => x + side * dx; // 얼굴 바깥쪽이 +다
    if(p.age==='elder'){
      stroke(p,ink,-1.65,[out(3),50],[out(5.5),49.7],[out(7.3),50.6],.52);
      stroke(p,ink,-1.3,[out(-3),52],[out(.5),53],[out(4.4),52],.55);
      stroke(p,ink,-1.6,[out(-4),57],[out(-2),59.5],[out(-1),63],.64);
      stroke(p,ink,-1.2,[out(-8),36],[out(-4),35],[out(0),35.6],.48);
    }
    const mid = 46 + open * 0.52;
    const almond = curve([[out(-4.8), mid + 0.9], [out(-2), 45.8], [out(1.8), 45.6], [out(5), mid - 0.3], [out(2.2), 46 + open], [out(-2), 46 + open]]);
    const inside = (px, py) => Math.abs((px - x) / 4.9) ** 2.2 + Math.abs((py - mid) / (open / 2 + 0.3)) ** 2.2 < 1;
    // 눈두덩의 그늘, 흰자, 눈동자
    p.paint(ellipse(x, mid - 0.4, 5.8, open / 2 + 1.5), ink, { ...flat, tone: 0, contrast: 0.4 });
    p.paint(almond, INK.cream, { ...flat, tone: 0.9, detail: (px, py) => (py < 47 ? -1.6 : 0) });
    p.paint(ellipse(x, mid, 2.5, Math.max(1.6, open * 0.52)), INK.leather, { ...flat, clip: inside, tone: 0.2, detail: (px, py) => (py - mid) * 0.5 });
    p.paint(ellipse(x, mid, 1.35, Math.max(1, open * 0.32)), INK.black, { ...flat, clip: inside, tone: -2 });
    p.paint(ellipse(x - 1, mid - open * 0.2, 0.75, 0.75), INK.snow, { ...flat, tone: 3 });
    // 쌍꺼풀, 속눈썹 선, 아래 눈꺼풀
    stroke(p, ink, 1, [out(-4.6), 45], [out(0.4), 43.6], [out(5.4), 45.2], 0.5);
    stroke(p, INK.hair, -1, [out(-5), mid + 0.6], [out(0.2), 45.1], [out(5.3), mid - 0.7], 0.95);
    stroke(p, ink, 1, [out(-3.4), 46.6 + open], [out(0.6), 47.1 + open], [out(4.4), 46 + open], 0.5);
    if (lash) for (const [dx, dy] of [[2.6, 0.8], [4, 0.2]]) p.line(INK.hair, -1, out(dx), 45.4 + (dx > 3 ? 0.4 : 0), out(dx + 1.9), 43 + dy, 0.6);
    // 눈썹. 안쪽이 굵고 바깥쪽으로 가늘어진다
    const [inner, outer] = [41, 41 - brow * 2];
    const rise = lash ? 1 : 0.4;
    p.paint(curve([
      [out(-6.2), inner], [out(0), (inner + outer) / 2 - rise], [out(6.6), outer + thick * 0.3], [out(6.4), outer + thick * 0.7],
      [out(0.4), (inner + outer) / 2 - rise * 0.6 + thick], [out(-6), inner + thick],
    ]), INK.hair, { ...flat, tone: -0.4, contrast: 1, detail: (px, py) => (Math.abs((px * side * -0.8 + py * 1.1) % 1.5) < 0.5 ? 0.9 : 0) });
  }
  // 코: 콧대의 빛과 그늘, 콧방울, 콧구멍
  const tip = 42 + nose;
  p.paint(limb(48, 45, 0.8, 48, tip - 1, 1.2), ink, { ...flat, tone: 1.5, contrast: 0.6 });
  stroke(p, ink, 2, [50.4, 45], [50.4, tip - 5], [51.2, tip - 2], 0.7);
  p.paint(ellipse(44.9, tip + 0.6, 1.7, 1.5), ink, { tone: 0.3, ...flat }).paint(ellipse(51.7, tip + 0.6, 1.7, 1.5), ink, { tone: -0.3, ...flat });
  p.paint(ellipse(48.2, tip, 2.9, 2.2), ink, { tone: 1, ...flat });
  stroke(p, ink, 0, [43.4, tip + 0.9], [43.8, tip + 2.1], [45.4, tip + 2.1], 0.5);
  stroke(p, ink, 0, [53.2, tip + 0.9], [52.8, tip + 2.1], [51.2, tip + 2.1], 0.5);
  p.paint(ellipse(46.4, tip + 1.9, 1, 0.55), ink, { ...flat, tone: -3 }).paint(ellipse(50.4, tip + 1.9, 1, 0.55), ink, { ...flat, tone: -3 });
  stroke(p, ink, 1, [46.6, tip + 2.8], [48.4, tip + 3.1], [50.2, tip + 2.8], 0.4);
  const y = 61.4;
  const lip = lash ? INK.rome : ink;
  if (mouth === 'shout') {
    p.paint(curve([[41.4, y - 0.4], [45, y - 2], [51, y - 2], [54.6, y - 0.4], [52, y + 4], [48, y + 5], [44, y + 4]]), lip, { tone: -1.4 });
    p.paint(curve([[43, y - 0.2], [48, y - 1], [53, y - 0.2], [51.4, y + 1.2], [44.6, y + 1.2]]), INK.cream, { ...flat, tone: 1 });
    p.paint(ellipse(48, y + 3.4, 2.8, 1), INK.rome, { ...flat, tone: -0.2 });
    return;
  }
  const lift = { smile: -1.3, frown: 1.2 }[mouth] ?? 0;
  const wide = mouth === 'smile' ? 6.6 : 5.6;
  // 윗입술, 아랫입술, 다문 선, 입꼬리
  p.paint(curve([[48 - wide + 0.8, y + lift * 0.7], [45.6, y - 1.5], [48, y - 1], [50.4, y - 1.5], [48 + wide - 0.8, y + lift * 0.7], [48, y + 0.6]]), lip, { ...flat, tone: lash ? 0 : -0.7, contrast: 0.8 });
  p.paint(curve([[44, y + 0.4], [48, y + 0.5], [52, y + 0.4], [50.4, y + 2.3], [48, y + 2.7], [45.6, y + 2.3]]), lip, { ...flat, tone: lash ? 0.8 : 0, contrast: 1.2 });
  stroke(p, ink, -1, [48 - wide, y + lift], [48, y + 0.2 - lift * 0.25], [48 + wide, y + lift], 0.7);
  stroke(p, ink, 1, [45.4, y + 3.8], [48, y + 4.2], [50.6, y + 3.8], 0.5);
  if (mouth === 'smile') for (const side of [-1, 1]) stroke(p, ink, 1.4, [48 + side * 8, y - 3.4], [48 + side * 8.8, y - 1.6], [48 + side * 8.2, y + 0.4], 0.5);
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
