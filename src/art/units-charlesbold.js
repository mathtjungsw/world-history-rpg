import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 용담공 샤를 편의 쓰개. 부르고뉴는 뒤가 긴 투구, 헨트는 흰 두건, 프랑스는 챙이 처진 쇠모자, 리에주는 가죽 덧댄 쇠테 모자, 네이메헌은 넓은 밀짚빛 펠트 모자,
// 노이스와 황제군은 볏이 선 둥근 투구, 로렌은 깃 꽂은 납작 모자, 스위스는 깃을 여럿 꽂은 천 모자를 쓴다.
// 뒤가 긴 투구와 흰 두건, 스위스의 깃은 그 무렵의 유물과 그림에 보인다. 진영마다 나눈 모양과 색은 게임용 각색이다.
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);
const line = (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2);
const fold = (x, y) => (Math.floor(x + y * 0.7) % 7 === 0 ? -1 : 0.2);
const mesh = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const locks = (p, ink) => p.paint(curve([[29, 24], [23, 38], [25, 50], [35, 50], [39, 30]]), ink, { tone: 0.4, detail: line });
const collar = (p, metal = INK.steel) => p.paint(curve([[30, 24], [23, 38], [22, 53], [34, 59], [47, 55], [40, 44], [41, 28]]), metal, { tone: -0.2, detail: mesh });
const feather = (p, ink, dx = 0, dy = 0) => p.paint(curve([[46, 9], [33, 0], [16, 1], [3, 13], [3, 30], [14, 19], [36, 16]].map(([x, y]) => [x + dx, y + dy])), ink, { tone: 0.8, detail: plume });
// 뒤가 길게 뻗은 투구
const sallet = (p, metal, trim) => {
  p.paint(curve([[30, 18], [20, 26], [6, 40], [20, 40], [34, 34], [42, 26]]), metal, { tone: 0.1 });
  p.paint(curve([[26, 30], [28, 13], [38, 4], [54, 3], [66, 12], [70, 27], [50, 26]]), metal, { tone: 0.7, detail: line }).paint(limb(27, 26, 1.9, 70, 24, 1.9), trim, { tone: 1 });
};

function toison(p, team, general) {
  if (general) feather(p, INK.snow, 0, -1); else collar(p);
  sallet(p, general ? INK.steel : INK.iron, general ? INK.yellow : team);
  if (general) p.paint(ellipse(49, 1.6, 3.6, 3.4), INK.yellow, { tone: 1.2 });
}
function ghent(p, team, general) {
  p.paint(curve([[28, 24], [19, 34], [14, 52], [24, 60], [34, 54], [40, 30]]), INK.snow, { tone: 0.4, detail: fold });
  p.paint(curve([[26, 28], [26, 12], [36, 2], [54, 0], [66, 9], [71, 26], [50, 24]]), INK.snow, { tone: 0.7, detail: fold }).paint(limb(27, 26, 2.2, 70, 24, 2.2), team, { tone: 0.2 });
  if (general) p.paint(curve([[28, 20], [31, 8], [44, 1], [58, 3], [67, 16], [48, 14]]), INK.steel, { tone: 1 }).paint(ellipse(58, 17, 3, 3), INK.black, { tone: 0.8 });
}
function louisxi(p, team, general) {
  collar(p, INK.iron);
  if (general) { feather(p, team, 0, 1); p.paint(curve([[27, 29], [28, 14], [38, 2], [48, -4], [59, 3], [68, 15], [70, 27], [50, 25]]), INK.silver, { tone: 0.7, detail: line }).paint(limb(27, 26, 2, 70, 24, 2), INK.yellow, { tone: 1 }); return; }
  p.paint(curve([[30, 22], [33, 8], [47, 2], [61, 7], [65, 21], [48, 18]]), INK.steel, { tone: 0.7, detail: line });
  p.paint(curve([[16, 31], [24, 23], [40, 20], [60, 18], [76, 23], [84, 29], [66, 26], [46, 27], [30, 29]]), INK.steel, { tone: 0.5 }).paint(limb(31, 20, 2, 65, 18, 2), team, { tone: 0.9 });
}
function liege(p, team, general) {
  locks(p, INK.leather);
  p.paint(curve([[28, 26], [29, 12], [39, 4], [55, 3], [66, 11], [69, 25], [48, 23]]), general ? INK.steel : INK.leather, { tone: 0.6, detail: fold });
  p.paint(limb(28, 25, 2.4, 69, 23, 2.4), INK.bronze, { tone: 0.9 }).paint(limb(47, 3, 2, 50, 23, 2), INK.bronze, { tone: 0.8 });
  if (general) p.paint(curve([[34, 6], [28, -5], [40, 0], [47, -7], [54, 0], [66, -5], [61, 7], [48, 5]]), team, { tone: 0.8 });
  else p.paint(ellipse(58, 15, 3.4, 3.4), team, { tone: 1.1 });
}
function gelre(p, team, general) {
  locks(p, INK.sand);
  p.paint(curve([[31, 20], [34, 5], [48, -1], [60, 5], [65, 18], [48, 16]]), general ? INK.black : INK.xiongnu, { tone: 0.6 });
  p.paint(curve([[12, 30], [20, 20], [40, 17], [62, 15], [80, 16], [86, 22], [68, 25], [46, 26], [26, 29]]), general ? INK.black : INK.xiongnu, { tone: 0.9, detail: line }).paint(limb(32, 18, 2.2, 65, 15.6, 2.2), team, { tone: 1 });
  if (general) feather(p, INK.yellow, 2, 4);
}
function rheinland(p, team, general) {
  collar(p, INK.black);
  p.paint(curve([[27, 27], [28, 13], [38, 5], [54, 4], [66, 13], [70, 25], [50, 23]]), general ? INK.black : INK.iron, { tone: 0.8, detail: line }).paint(limb(27, 25, 2, 70, 23, 2), team, { tone: 1 });
  p.paint(curve([[30, 12], [36, 1], [48, -3], [60, 1], [65, 11], [48, 6]]), general ? team : INK.steel, { tone: 1 });
  if (general) for (const d of [-9, 0, 9]) p.paint(ellipse(48 + d, -1 + Math.abs(d) * 0.3, 2.6, 5, d * 2), INK.black, { tone: 0.8 });
}
function lorraine(p, team, general) {
  locks(p, INK.ginger);
  if (general) { feather(p, INK.snow); feather(p, team, 6, 5); p.paint(curve([[27, 27], [28, 13], [38, 4], [54, 3], [66, 12], [70, 25], [50, 23]]), INK.silver, { tone: 0.7, detail: line }).paint(limb(27, 25, 2, 70, 23, 2), INK.yellow, { tone: 1 }); return; }
  p.paint(ellipse(48, 13, 21, 9, -6), team, { tone: 0.7, detail: fold }).paint(limb(28, 22, 3, 68, 18, 3), team, { tone: 0.1 }).paint(curve([[62, 12], [70, 0], [80, -2], [82, 8], [74, 14]]), INK.snow, { tone: 0.9, detail: plume });
}
function swiss(p, team, general) {
  locks(p, general ? INK.silver : INK.leather);
  p.paint(ellipse(47, 14, 23, 9.6, -5), general ? INK.black : team, { tone: 0.6, detail: fold }).paint(limb(27, 23, 3, 69, 19, 3), general ? INK.black : team, { tone: 0.2 });
  for (const [dx, ink] of [[0, INK.snow], [7, general ? team : INK.black], [14, INK.snow]]) p.paint(curve([[36 + dx, 12], [26 + dx, 2], [22 + dx, -6], [31 + dx, -5], [40 + dx, 5]]), ink, { tone: 0.9, detail: plume });
  p.paint(limb(58, 11, 1.4, 58, 19, 1.4), INK.snow, { tone: 1.6 }).paint(limb(54, 15, 1.4, 62, 15, 1.4), INK.snow, { tone: 1.6 });
}
export const TEMERAIRE = [[INK.toison, toison], [INK.ghent, ghent], [INK.louisxi, louisxi], [INK.liege, liege], [INK.gelre, gelre], [INK.rheinland, rheinland], [INK.lorraine, lorraine], [INK.swiss, swiss]];
export const ORDONNANCE = new Set(TEMERAIRE.map(([ink]) => ink));
