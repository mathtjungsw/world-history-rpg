import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 앙리 4세 편의 쓰개. 앙리의 병사는 흰 깃을 꽂은 볏 투구를, 가톨릭 동맹의 병사는 초록 천을 두른 챙모자를, 사부아 병사는 볼까지 덮는 둥근 투구를 쓴다.
// 흰 띠와 흰 깃은 책에 나오지만 투구의 모양과 진영마다의 구별은 게임용 각색이다. 왕의 군대는 카를 5세 편, 에스파냐 병사는 구스타브 아돌프 편의 쓰개를 함께 쓴다.
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);
const ridge = (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2);
const locks = (p, ink) => p.paint(curve([[29, 24], [23, 38], [25, 50], [35, 50], [39, 30]]), ink, { tone: 0.4, detail: ridge });
// 뒤로 크게 눕는 타조 깃
const feather = (p, ink, dx = 0, dy = 0) => p.paint(curve([[46, 9], [33, 0], [16, 1], [3, 13], [3, 30], [14, 19], [36, 16]].map(([x, y]) => [x + dx, y + dy])), ink, { tone: 0.8, detail: plume });
// 앞뒤가 뾰족하게 들리고 등줄기가 선 투구
const morion = (p, metal, trim) => {
  p.paint(curve([[29, 23], [31, 10], [40, 3], [56, 2], [64, 9], [67, 20], [48, 18]]), metal, { tone: 0.7, detail: ridge });
  p.paint(curve([[33, 8], [40, -4], [50, -6], [59, -1], [63, 8], [48, 3]]), metal, { tone: 1.1 });
  p.paint(curve([[15, 15], [27, 21], [47, 22], [67, 19], [83, 10], [78, 23], [59, 28], [38, 29], [22, 27]]), metal, { tone: 1 }).paint(limb(29, 21, 1.6, 67, 18.6, 1.6), trim, { tone: 1 });
};
// 볼 가리개가 달린 둥근 투구
const burgonet = (p, metal, trim) => {
  p.paint(curve([[29, 24], [23, 38], [27, 52], [37, 52], [41, 40], [40, 27]]), metal, { tone: 0.2 }).paint(ellipse(33, 38, 2, 2), trim, { tone: 1.2 });
  p.paint(curve([[27, 26], [28, 13], [38, 4], [54, 3], [66, 12], [69, 23], [48, 21]]), metal, { tone: 0.7, detail: ridge }).paint(curve([[50, 20], [67, 16], [80, 20], [78, 25], [62, 25]]), metal, { tone: 1.2 }).paint(limb(28, 24, 1.8, 68, 21.6, 1.8), trim, { tone: 1 });
};

function navarre(p, team, general) {
  if (general) { feather(p, INK.snow); burgonet(p, INK.steel, INK.bronze); return; }
  locks(p, INK.leather);
  p.paint(curve([[32, 14], [22, 4], [12, 7], [9, 18], [13, 28], [18, 18], [31, 19]]), INK.snow, { tone: 0.9, detail: plume });
  morion(p, INK.iron, team);
}
function ligue(p, team, general) {
  if (general) { feather(p, team, 0, 1); burgonet(p, INK.black, INK.bronze); return; }
  locks(p, INK.hair);
  p.paint(curve([[29, 22], [32, 6], [42, -2], [55, -3], [63, 5], [66, 20], [48, 17]]), team, { tone: 0.4, detail: ridge });
  p.paint(ellipse(48, 23, 27, 5, -4), INK.black, { tone: 0.6 }).paint(limb(30, 18, 2, 65, 15.6, 2), INK.snow, { tone: 0.9 });
}
function savoia(p, team, general) {
  if (general) feather(p, team);
  else locks(p, INK.umber);
  burgonet(p, general ? INK.steel : INK.iron, INK.snow);
  if (!general) p.paint(limb(31, 14, 2, 64, 11, 2), team, { tone: 1.1 });
}
export const PANACHE = [[INK.navarre, navarre], [INK.ligue, ligue], [INK.savoia, savoia]];
