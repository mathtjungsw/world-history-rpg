import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 구스타브 아돌프 편의 쓰개. 스웨덴 병사는 털을 두른 천 모자를, 덴마크와 가톨릭 동맹의 병사는 챙 달린 쇠모자를, 러시아 병사는 뾰족한 털모자를,
// 폴란드 병사는 깃 꽂은 털모자를, 황제군 병사는 검은 펠트 모자를, 에스파냐 병사는 볏 선 투구를 쓴다. 진영의 구별은 게임용 각색이다.
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);
const wool = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);
const ridge = (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2);
const tail = (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2);

const locks = (p, ink) => p.paint(curve([[29, 24], [23, 38], [25, 53], [35, 52], [39, 30]]), ink, { tone: 0.4, detail: ridge });
// 뒤로 길게 눕는 타조 깃
const feather = (p, ink, dx = 0, dy = 0) => p.paint(curve([[46, 9], [33, 1], [17, 2], [5, 13], [6, 27], [16, 18], [36, 16]].map(([x, y]) => [x + dx, y + dy])), ink, { tone: 0.8, detail: plume });
// 챙 넓은 펠트 모자
const felt = (p, cloth, band) => {
  p.paint(curve([[30, 22], [32, 8], [40, 2], [56, 1], [63, 8], [66, 20], [48, 18]]), cloth, { tone: 0.4 });
  p.paint(curve([[14, 28], [20, 20], [34, 17], [60, 14], [76, 8], [85, 12], [80, 21], [64, 25], [44, 27], [28, 31]]), cloth, { tone: 0.8 }).paint(limb(31, 18, 1.8, 65, 14.6, 1.8), band, { tone: 1 });
};
// 목덜미에 가재 꼬리 같은 덮개가 달린 기병 투구
const lobster = (p, metal, trim) => {
  p.paint(curve([[29, 24], [22, 38], [24, 54], [35, 55], [40, 42], [41, 28]]), metal, { tone: 0.2, detail: tail });
  p.paint(curve([[27, 27], [28, 14], [38, 5], [54, 4], [66, 13], [69, 24], [48, 22]]), metal, { tone: 0.7, detail: ridge });
  p.paint(curve([[50, 21], [66, 17], [79, 21], [77, 26], [62, 26]]), metal, { tone: 1.2 }).paint(limb(66, 18, 1.4, 67, 39, 1.2), metal, { tone: 1.3 }).paint(limb(28, 25, 1.8, 68, 22.6, 1.8), trim, { tone: 1 });
};
// 챙이 둥근 쇠모자
const kettle = (p, metal, band) => { p.paint(curve([[29, 23], [32, 9], [47, 3], [61, 8], [66, 22], [48, 19]]), metal, { tone: 0.7, detail: ridge }).paint(ellipse(48, 24, 26, 5.2, -3), metal, { tone: 0.5 }).paint(limb(30, 20, 2.2, 65, 18.4, 2.2), band, { tone: 1 }); };
const furry = (p, cloth, trim, peak) => p.paint(curve(peak), cloth, { tone: 0.6, detail: ridge }).paint(curve([[25, 30], [26, 20], [40, 15], [58, 13], [70, 17], [72, 26], [58, 24], [40, 28]]), trim, { tone: 0.6, detail: wool });
const pointed = [[31, 20], [35, 6], [43, -5], [52, -8], [58, 4], [66, 17], [48, 14]];
const round = [[29, 20], [32, 6], [42, 0], [56, 0], [64, 8], [67, 18], [48, 14]];

function vasa(p, team, general) {
  if (general) { locks(p, INK.yellow); feather(p, INK.yellow, 0, 1); felt(p, team, INK.yellow); return; }
  locks(p, INK.yellow);
  furry(p, team, INK.silver, round);
}
function oldenburg(p, team, general) {
  if (general) { feather(p, INK.snow); feather(p, team, 2, 6); lobster(p, INK.steel, INK.bronze); return; }
  locks(p, INK.ginger);
  kettle(p, INK.iron, team);
}
function muscovy(p, team, general) {
  if (general) {
    p.paint(curve([[30, 24], [24, 40], [27, 56], [40, 57], [42, 30]]), INK.steel, { tone: 0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
    p.paint(curve([[28, 26], [32, 12], [42, 1], [49, -9], [55, 1], [65, 12], [69, 24], [48, 21]]), INK.steel, { tone: 0.8, detail: ridge }).paint(limb(28, 25, 2.8, 69, 22.6, 2.8), INK.bronze, { tone: 1 }).paint(ellipse(49, -7, 2.4, 2.6), team, { tone: 1.2 });
    return;
  }
  locks(p, INK.leather);
  furry(p, team, INK.umber, pointed);
}
function rzecz(p, team, general) {
  if (general) {
    // 등에 진 나무틀에 줄지어 꽂은 깃
    p.paint(limb(24, 58, 1.8, 14, 2, 1.8), INK.leather, { tone: 0.7 });
    for (let i = 0; i < 6; i += 1) p.paint(curve([[23 - i * 1.6, 50 - i * 9], [13 - i * 1.4, 49 - i * 9], [6 - i * 0.4, 42 - i * 9], [14 - i * 1.4, 41 - i * 9]]), i % 2 ? INK.snow : INK.cream, { tone: 0.7, detail: plume });
    lobster(p, INK.steel, team);
    p.paint(ellipse(56, 13, 3, 3), INK.bronze, { tone: 1.2 });
    return;
  }
  furry(p, team, INK.hide, round);
  p.paint(curve([[60, 17], [57, 6], [61, -5], [66, 3], [65, 14]]), INK.snow, { tone: 0.9, detail: plume }).paint(ellipse(62, 17, 2.6, 2.6), INK.bronze, { tone: 1.2 });
}
function ferdinand(p, team, general) {
  if (general) { feather(p, team, 0, 1); lobster(p, INK.black, INK.bronze); return; }
  locks(p, INK.hair);
  feather(p, team, 2, 3);
  felt(p, INK.black, team);
}
function liga(p, team, general) {
  if (general) { feather(p, INK.rome); locks(p, INK.leather); felt(p, team, INK.snow); return; }
  locks(p, INK.leather);
  p.paint(curve([[42, 8], [32, 0], [21, 3], [16, 14], [24, 19], [30, 12], [40, 12]]), team, { tone: 0.8, detail: plume });
  p.paint(curve([[28, 24], [31, 10], [42, 3], [56, 3], [65, 11], [67, 22], [48, 20]]), INK.iron, { tone: 0.7, detail: ridge }).paint(limb(29, 24, 2.6, 80, 19, 1.8), INK.iron, { tone: 1.1 }).paint(limb(29, 21, 1.8, 66, 18, 1.8), team, { tone: 1.2 });
}
function tercio(p, team, general) {
  if (general) p.paint(curve([[34, 12], [24, 0], [12, 2], [6, 14], [12, 24], [18, 14], [32, 16]]), INK.rome, { tone: 0.9, detail: plume });
  p.paint(curve([[29, 24], [31, 12], [40, 6], [56, 5], [64, 11], [67, 21], [48, 20]]), INK.iron, { tone: 0.8, detail: ridge });
  p.paint(curve([[33, 10], [37, -3], [47, -9], [58, -5], [63, 8], [48, 5]]), team, { tone: 0.8, detail: plume });
  p.paint(curve([[16, 14], [27, 22], [47, 23], [67, 20], [82, 10], [77, 23], [59, 29], [38, 30], [22, 26]]), INK.iron, { tone: 1 }).paint(limb(29, 22, 1.7, 67, 19.6, 1.7), INK.bronze, { tone: 1 });
}
export const NORDSTERN = [[INK.vasa, vasa], [INK.oldenburg, oldenburg], [INK.muscovy, muscovy], [INK.rzecz, rzecz], [INK.ferdinand, ferdinand], [INK.liga, liga], [INK.tercio, tercio]];
