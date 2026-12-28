import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 테오도리크 편의 쓰개. 사르마티아 사람은 끝이 앞으로 굽은 모자와 비늘을 이은 뾰족투구, 불가르 사람은 귀를 덮는 털모자,
// 게피다이 사람은 독수리 머리를 새긴 투구와 땋은 머리, 오도아케르의 군대는 앞뒤로 등마루가 선 투구와 여러 겨레의 긴 머리를 섞었다.
// 네 조각 투구와 비늘 투구는 그 무렵의 유물이 있다. 진영마다 나눈 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const plume = (x, y) => (Math.floor(x * 0.7 + y * 0.7) % 4 === 0 ? -1 : 0.3);
const scale = (x, y) => (Math.hypot(((x + (Math.floor(y / 5) % 2) * 3 + 60) % 6) - 3, ((y + 60) % 5) - 1) < 1.9 ? 0.9 : -0.8);
const wool = (x, y) => ((Math.floor(x * 0.6) + Math.floor(y * 0.6)) % 3 === 0 ? -1.1 : 0.4);
const rim = (p, ink, w = 2.8) => p.paint(limb(26, 27, w, 70, 25, w), ink, { tone: 0.9 });

function sarmatia(p, team, general) {
  p.paint(curve([[29, 26], [22, 38], [22, 54], [33, 58], [40, 50], [39, 28]]), general ? INK.bronze : INK.leather, { tone: 0, detail: scale });
  if (general) {
    p.paint(curve([[46, 0], [35, -7], [20, -3], [9, 10], [8, 28], [17, 15], [29, 7], [43, 8]]), team, { tone: 0.6, detail: plume });
    p.paint(curve([[27, 27], [30, 12], [39, 3], [48, -5], [57, 3], [66, 12], [70, 25], [48, 24]]), INK.bronze, { tone: 0.6, detail: scale });
  } else p.paint(curve([[26, 28], [28, 13], [40, 4], [54, -6], [66, -8], [68, 0], [62, 6], [70, 16], [70, 26], [48, 24]]), team, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.6 + y) % 7 === 0 ? -1 : 0.2) });
  rim(p, general ? team : INK.bronze);
}
function bulgar(p, team, general) {
  p.paint(curve([[30, 24], [18, 34], [16, 52], [27, 58], [36, 50], [38, 30]]), INK.hide, { tone: 0.2, detail: wool });
  p.paint(curve([[30, 20], [33, 4], [47, -6], [61, 3], [66, 19], [48, 16]]), team, { tone: 0.6 }).paint(limb(48, -4, 1.4, 48, 17, 1.4), INK.bronze, { tone: 0.8 });
  p.paint(curve([[22, 32], [21, 20], [34, 13], [50, 11], [66, 13], [76, 20], [75, 31], [60, 27], [40, 28]]), general ? INK.snow : INK.hide, { tone: 0.5, detail: wool });
  if (general) p.paint(curve([[47, -4], [34, -7], [21, -2], [12, 12], [25, 6], [40, 2]]), INK.black, { tone: 0.8, detail: plume }).paint(ellipse(48, -5, 3, 3), INK.bronze, { tone: 1.2 });
}
function gepid(p, team, general) {
  for (let k = 0; k < 5; k += 1) p.paint(ellipse(27 - k * 1.4, 34 + k * 6, 5 - k * 0.4, 4.2), INK.ginger, { tone: k % 2 ? 0.2 : 0.8, detail: strand });
  p.paint(limb(17, 61, 1.6, 25, 61, 1.6), team, { tone: 0.8 });
  p.paint(curve([[27, 27], [28, 13], [38, 3], [50, -1], [62, 4], [69, 15], [70, 25], [48, 24]]), general ? INK.bronze : INK.iron, { tone: 0.5 });
  p.paint(curve([[45, 0], [53, 0], [56, 24], [46, 25]]), team, { tone: 0.8 });
  rim(p, team, 3);
  // 앞으로 부리를 내민 독수리 머리
  if (general) p.paint(curve([[38, 14], [40, 2], [51, -5], [66, -3], [78, 6], [79, 15], [71, 11], [64, 12], [60, 20], [48, 19]]), INK.bronze, { tone: 1 }).paint(ellipse(60, 4, 2.6, 2.8), INK.rome, { tone: 1.2 });
}
function odoacer(p, team, general) {
  p.paint(curve([[30, 24], [21, 35], [18, 50], [23, 60], [31, 57], [37, 47], [39, 28]]), INK.sand, { tone: 0.1, detail: strand });
  if (general) p.paint(curve([[23, 20], [25, 3], [37, -6], [58, -7], [72, 2], [76, 18], [64, 9], [48, 6], [34, 10]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.3) });
  p.paint(curve([[27, 27], [28, 14], [38, 4], [57, 3], [68, 13], [70, 25], [48, 24]]), general ? INK.steel : INK.iron, { tone: 0.6 });
  p.paint(curve([[30, 13], [47, 1], [65, 9], [65, 14], [47, 7], [31, 19]]), team, { tone: 0.9 });
  p.paint(curve([[37, 26], [38, 43], [45, 47], [48, 40], [46, 26]]), INK.iron, { tone: 0.2 });
  rim(p, INK.bronze);
}
export const VOLKERWANDERUNG = [[INK.sarmatia, sarmatia], [INK.bulgar, bulgar], [INK.gepid, gepid], [INK.odoacer, odoacer]];
