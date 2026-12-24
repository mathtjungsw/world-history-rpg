import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 키루스 편의 군사들이 쓰는 모자와 투구. 뾰족한 사카의 모자와 마사게타이의 금장식은 헤로도토스와 비시툰의 새김글을 따랐다.
export const IRANIC = new Set([INK.media, INK.lydia, INK.saka, INK.babylon, INK.massagetae]);

const wool = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);
const plume = (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.1 : 0.2);
const curls = (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.9 : 0.5);

// 둥근 펠트 모자. 뒤로 꼬리를 늘이고, 장수는 금띠를 두른다.
function median(p, team, general) {
  p.paint(curve([[29, 24], [21, 34], [17, 52], [25, 56], [33, 46], [37, 30]]), team, { tone: -0.2 });
  p.paint(ellipse(33, 38, 6, 9), INK.hair, { tone: 0.3, detail: curls });
  p.paint(curve([[26, 29], [26, 13], [35, 3], [50, 0], [63, 5], [69, 16], [69, 27], [56, 25], [40, 28]]), general ? team : INK.leather, { tone: 0.5 });
  p.paint(limb(27, 27, 2.6, 68, 25, 2.6), general ? INK.bronze : team, { tone: 0.9 });
  if (general) for (const x of [36, 47, 58]) p.paint(ellipse(x, 14, 2.4, 2.4), INK.bronze, { tone: 1.2 });
}
// 볏을 세운 청동 투구와 뺨 가리개
function lydian(p, team, general) {
  p.paint(curve([[62, 6], [52, -5], [35, -6], [18, 3], [9, 20], [12, 36], [20, 24], [30, 13], [46, 8]]), general ? team : INK.cream, { tone: 0.4, detail: plume });
  p.paint(curve([[27, 26], [26, 42], [33, 52], [42, 49], [39, 38], [41, 27]]), INK.bronze, { tone: -0.2 });
  p.paint(ellipse(47, 25, 20.5, 17.5), INK.bronze, { clip: (x, y) => y < 29, tone: 0.4 });
  p.paint(limb(28, 28, 2.4, 68, 27, 2.4), team, { tone: 0.9 });
  if (general) p.paint(ellipse(55, 17, 4, 4), INK.rome, { tone: 0.9 }).paint(ellipse(55, 17, 1.8, 1.8), INK.bronze, { tone: 1.6 });
}
// 끝이 하늘로 솟은 사카의 모자. 귀덮개가 턱까지 내려온다.
function pointed(p, team, general) {
  const cloth = general ? team : INK.bamboo;
  p.paint(curve([[28, 26], [22, 42], [27, 56], [37, 56], [38, 42], [38, 28]]), cloth, { tone: -0.2 });
  p.paint(curve([[26, 29], [28, 18], [38, 11], [47, 7], [51, 1], [55, 1], [57, 8], [66, 17], [69, 27], [56, 25], [40, 28]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.2) % 9 === 0 ? -0.8 : 0.1) });
  p.paint(limb(27, 27, 2.8, 68, 25, 2.8), general ? INK.bronze : team, { tone: 0.8 });
  if (general) p.paint(ellipse(56, 16, 3.4, 3.8), INK.bronze, { tone: 1.3 }).paint(limb(49, 6, 1.6, 57, 6, 1.6), INK.bronze, { tone: 1.1 });
}
// 원뿔 모양 투구와 곱슬곱슬한 긴 머리. 장수는 술을 단다.
function chaldean(p, team, general) {
  p.paint(curve([[28, 26], [21, 38], [22, 53], [33, 56], [38, 46], [38, 29]]), INK.hair, { tone: 0.5, detail: curls });
  p.paint(curve([[27, 29], [29, 17], [39, 8], [47, 1], [51, 1], [58, 8], [67, 17], [69, 27], [56, 25], [40, 28]]), general ? INK.bronze : INK.iron, { tone: 0.5 });
  p.paint(limb(28, 27, 2.8, 68, 25, 2.8), team, { tone: 0.8 });
  if (general) { p.paint(limb(35, 14, 1.8, 62, 12, 1.8), team, { tone: 1 }); for (const x of [36, 46, 56, 66]) p.paint(ellipse(x, 25, 2.2, 2.4), INK.water, { tone: 1.4 }); p.paint(curve([[47, 5], [38, 2], [27, 5], [20, 16], [29, 12], [40, 9]]), team, { tone: 0.6, detail: plume }); }
}
// 금판을 붙인 가죽 모자. 앞에 청동 뿔을 세우고, 장수는 이마에 해 모양 금장식을 단다.
function golden(p, team, general) {
  p.paint(curve([[29, 25], [20, 38], [20, 54], [29, 58], [35, 47], [38, 30]]), general ? INK.ginger : INK.hair, { tone: 0.3, detail: plume });
  p.paint(curve([[27, 28], [27, 15], [36, 7], [52, 5], [64, 9], [70, 19], [70, 28], [56, 25], [40, 28]]), general ? team : INK.leather, { tone: 0.4, detail: wool });
  p.paint(limb(27, 26, 3, 69, 25, 3), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0.2) });
  for (const [x, y] of general ? [[33, 18], [41, 12], [66, 17]] : [[36, 16], [48, 12], [60, 16]]) p.paint(shape([[x, y - 4], [x + 3.4, y], [x, y + 4], [x - 3.4, y]], { round: 0.2 }), INK.bronze, { tone: 1.2 });
  if (!general) return;
  for (let i = 0; i < 8; i += 1) { const t = (i * Math.PI) / 4; p.paint(limb(54 + Math.cos(t) * 5, 13 + Math.sin(t) * 5, 1.1, 54 + Math.cos(t) * 9.6, 13 + Math.sin(t) * 9.6, 0.7), INK.bronze, { tone: 1.5 }); }
  p.paint(ellipse(54, 13, 5.2, 5.2), INK.bronze, { tone: 1.4 });
}
const HATS = new Map([[INK.media, median], [INK.lydia, lydian], [INK.saka, pointed], [INK.babylon, chaldean], [INK.massagetae, golden]]);
export const iranicHat = (p, team, general) => HATS.get(team)(p, team, general);
