import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 유유 편의 네 군대가 쓰는 것. 이마 챙과 목 가리개가 있는 북부군의 투구, 손은군의 살굿빛 두건, 환초의 자줏빛 술 투구, 북위 선비족의 바람막이 모자.
// 남북조의 흙인형과 벽돌 그림에서 떠올렸고, 자세한 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const folds = (x, y) => (Math.floor(y + x * 0.35) % 5 === 0 ? -1.2 : 0.2);

// 뒤로 목 가리개가 내려오고 이마 가운데가 뾰족한 투구
const helmet = (metal, plume, fine) => (p, team, general) => {
  p.paint(curve([[30, 25], [21, 33], [17, 47], [25, 53], [37, 50], [37, 37], [41, 27]]), metal, { tone: 0.1, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.4 : 0.2) });
  if (general) p.paint(curve([[47, 5], [40, -4], [27, -6], [14, 2], [8, 17], [19, 9], [32, 6], [45, 9]]), plume ?? team, { tone: 0.9, detail: strand });
  p.paint(curve([[27, 28], [28, 15], [38, 7], [49, 5], [61, 8], [68, 17], [69, 25], [60, 23], [54, 28], [45, 24]]), metal, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(28, 27, 2, 45, 24, 1.8), general ? fine : team, { tone: 1 }).paint(limb(45, 24, 1.8, 54, 28, 1.8), general ? fine : team, { tone: 1.1 }).paint(limb(54, 28, 1.8, 69, 24, 1.8), general ? fine : team, { tone: 0.8 });
  p.paint(limb(51, 7, 1.8, 54, 25, 1.6), general ? fine : metal, { tone: 1.2 }).paint(ellipse(50, 5, 3.4, 3), general ? fine : team, { tone: 1.2 });
};
function wudou(p, team, general) {
  p.paint(curve([[31, 24], [20, 28], [11, 38], [7, 53], [16, 50], [21, 56], [28, 42], [35, 33]]), team, { tone: 0.2, detail: folds });
  if (general) {
    // 머리를 묶고 연꽃 모양의 관을 얹은 도사
    p.paint(curve([[27, 31], [26, 18], [35, 9], [48, 6], [61, 10], [68, 19], [68, 26], [48, 22]]), INK.hair, { tone: 0.4, detail: strand });
    for (const [x, h, t] of [[38, 2, 0.4], [60, 2, 0.4], [43, -3, 0.8], [55, -3, 0.7], [49, -6, 1.2]]) p.paint(curve([[x - 4, 12], [x - 4, h + 4], [x, h - 2], [x + 4, h + 4], [x + 4, 12]]), INK.bronze, { tone: t });
    p.paint(limb(37, 12, 2.4, 61, 12, 2.4), INK.bronze, { tone: 0.9 }).paint(limb(28, 9, 1.3, 70, 5, 1.3), INK.snow, { tone: 0.8 }).paint(limb(27, 27, 2.4, 68, 24, 2.4), team, { tone: 1 });
    return;
  }
  p.paint(curve([[27, 30], [27, 16], [37, 7], [48, 4], [60, 8], [68, 17], [69, 27], [48, 23]]), team, { tone: 0.8, detail: folds }).paint(limb(27, 27, 2.8, 69, 25, 2.8), team, { tone: 0.3 }).paint(ellipse(30, 28, 4.4, 4.4), team, { tone: 1.2 });
}
function tuoba(p, team, general) {
  // 둥근 꼭대기에서 어깨까지 드리운 천
  p.paint(curve([[31, 20], [22, 27], [15, 42], [11, 60], [24, 63], [36, 58], [38, 40], [42, 26]]), team, { tone: 0.1, detail: folds });
  p.paint(curve([[27, 29], [26, 13], [34, 2], [48, -3], [61, 3], [69, 15], [69, 26], [48, 22]]), team, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7 - y * 0.2) % 8 === 0 ? -0.9 : 0.1) });
  p.paint(limb(27, 27, 3, 69, 24, 3), general ? INK.hide : INK.leather, { tone: 0.8, detail: strand });
  if (general) p.paint(ellipse(56, 14, 4.4, 4.4), INK.bronze, { tone: 1.2 }).paint(ellipse(56, 14, 1.8, 1.8), INK.rome, { tone: 1 });
}
export const NANBEI = [[INK.beifu, helmet(INK.steel, INK.rome, INK.bronze)], [INK.wudou, wudou], [INK.huanchu, helmet(INK.iron, null, INK.bronze)], [INK.tuoba, tuoba]];
