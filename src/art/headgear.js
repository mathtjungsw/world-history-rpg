import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 알렉산드로스 편 네 진영이 전투에서 쓰는 투구와 모자

const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.2);
const wrap = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.1);

function cheeks(p, metal) {
  p.paint(curve([[28, 27], [27, 42], [33, 50], [40, 47], [38, 38], [40, 28]]), metal, { tone: -0.2 });
}

// 앞으로 굽은 프리기아 투구. 장수는 뒤로 넘어가는 솔을 단다.
function macedon(p, team, general) {
  if (general) p.paint(curve([[48, 3], [34, -3], [18, 3], [7, 20], [8, 38], [16, 28], [26, 16], [42, 11]], { round: 0.5 }), team, { tone: 0.4, detail: plume });
  const metal = general ? INK.steel : INK.bronze;
  cheeks(p, metal);
  p.paint(ellipse(47, 25, 20, 17), metal, { clip: (x, y) => y < 28 });
  p.paint(curve([[33, 16], [37, 4], [48, -2], [61, 1], [65, 9], [57, 9], [59, 16]]), metal, { tone: 0.5, edge: false });
  p.paint(limb(28, 28, 2.4, 68, 27, 2.4), team, { tone: 0.7 });
}

// 솔을 길게 세운 그리스 투구
function greek(p, team, general) {
  p.paint(curve([[62, 10], [54, 0], [38, -2], [20, 4], [10, 20], [10, 36], [18, 30], [28, 17], [46, 10]], { round: 0.5 }), general ? team : INK.cream, { tone: 0.3, detail: plume });
  p.paint(curve([[27, 26], [26, 44], [34, 54], [44, 52], [40, 42], [42, 28]]), INK.bronze, { tone: -0.1 });
  p.paint(ellipse(47, 25, 20.5, 17), INK.bronze, { clip: (x, y) => y < 29 });
  p.paint(limb(28, 28, 2, 68, 27, 2), INK.bronze, { tone: 1 }).paint(limb(57, 28, 1.8, 57, 38, 1.6), INK.bronze, { tone: 0.6 });
}

// 뺨까지 감싸는 페르시아 두건. 장수는 금띠를 두르고 끝을 높이 세운다.
function persia(p, team, general) {
  const cloth = general ? team : INK.sand;
  p.paint(curve([[29, 26], [21, 42], [24, 58], [36, 60], [42, 52], [36, 44], [39, 28]]), cloth, { tone: -0.1, detail: wrap });
  p.paint(curve([[36, 48], [48, 50], [62, 48], [58, 56], [46, 58], [36, 56]]), cloth, { tone: -0.3 });
  p.paint(curve([[26, 30], [26, 16], [36, 6], [50, 2], [62, 6], [69, 18], [69, 28], [56, 26], [40, 30]]), cloth, { tone: 0.3, detail: wrap });
  p.paint(curve(general ? [[38, 8], [42, -4], [54, -3], [60, 8]] : [[46, 5], [56, -3], [66, 2], [62, 11], [54, 9]]), cloth, { tone: 0.6 });
  p.paint(limb(27, 27, 2.6, 68, 25, 2.6), general ? INK.bronze : team, { tone: 0.8 });
}

// 상투를 옆으로 감아올린 인도 터번
function india(p, team, general) {
  const cloth = general ? INK.cream : team;
  p.paint(curve([[29, 26], [23, 38], [24, 50], [32, 50], [36, 38], [38, 28]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[25, 27], [27, 15], [38, 8], [56, 8], [68, 15], [70, 26], [58, 30], [36, 30]]), cloth, { tone: 0.4, detail: wrap });
  p.paint(ellipse(35, 7, 10, 8, 20), cloth, { tone: 0.6, detail: wrap });
  if (general) p.paint(shape([[46, 26], [49, 13], [55, 20], [60, 9], [63, 20], [69, 14], [69, 26]], { round: 0.2 }), INK.bronze, { tone: 0.9 });
  p.paint(limb(29, 27, 2.2, 67, 26, 2.2), general ? team : INK.bronze, { tone: 0.8 }).paint(ellipse(28, 42, 2.4, 3), INK.bronze, { tone: 1 });
}

// 고려 병사는 챙이 짧은 쇠투구에 술을 달고, 장수는 깃을 꽂고 목에 비늘 드림을 늘어뜨린다.
function goryeo(p, team, general) {
  if (general) {
    p.paint(curve([[46, 6], [36, -3], [24, -2], [13, 8], [9, 22], [18, 16], [30, 11], [44, 12]], { round: 0.5 }), team, { tone: 0.6, detail: plume });
    p.paint(curve([[29, 26], [21, 38], [21, 52], [33, 57], [39, 47], [40, 28]]), INK.iron, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  } else cheeks(p, INK.leather);
  p.paint(ellipse(47, 25, 20, 18), INK.iron, { clip: (x, y) => y < 27, tone: 0.4, detail: (x) => (Math.floor(x) % 10 === 0 ? -1 : 0) });
  p.paint(limb(47, 9, 1.8, 47, 0, 1.4), INK.bronze, { tone: 0.9 });
  if (!general) p.paint(ellipse(47, 3, 3.4, 4.4), team, { tone: 0.8 });
  p.paint(limb(27, 27, 2.8, 69, 26, 2.8), general ? INK.bronze : team, { tone: 0.7 }).paint(ellipse(57, 19, 3, 3.8), INK.bronze, { tone: 1 });
}

// 홍건적은 붉은 천을 머리에 동여맨다.
function redCloth(p, team, general) {
  p.paint(curve([[31, 26], [20, 30], [10, 42], [17, 42], [24, 37], [32, 33]]), team, { tone: 0.2 });
  p.paint(ellipse(40, 8, 8, 7, -20), team, { tone: 0.3 });
  p.paint(curve([[26, 29], [27, 16], [37, 8], [55, 8], [67, 16], [69, 28], [56, 26], [40, 29]]), team, { tone: 0.6, detail: wrap });
  if (general) p.paint(limb(28, 26, 2.6, 68, 24, 2.6), INK.bronze, { tone: 0.8 }).paint(ellipse(58, 20, 4, 4.4), INK.bronze, { tone: 1 });
}

// 황건은 누런 천을 머리에 두른다.
const yellowCloth = (p, team, general) => redCloth(p, INK.yellow, general);

// 오환은 머리 둘레를 깎고 정수리 머리만 묶어 늘어뜨린다.
function wuhuan(p, team, general) {
  p.paint(curve([[41, 8], [30, 4], [16, 12], [10, 28], [18, 26], [26, 16], [40, 14]]), INK.hair, { tone: 0.5, detail: plume });
  p.paint(curve([[34, 20], [38, 13], [48, 10], [58, 13], [62, 20], [48, 17]]), INK.hair, { tone: 0.4 }).paint(limb(44, 13, 3.4, 42, 6, 3), INK.hair, { tone: 0.4 });
  p.paint(limb(28, 26, 2.6, 68, 24, 2.6), general ? INK.bronze : team, { tone: 0.7 }).paint(limb(39, 10, 1.8, 46, 11, 1.8), INK.bronze, { tone: 0.9 });
  if (general) for (const x of [36, 48, 60]) p.paint(ellipse(x, 24, 2.4, 2.8), INK.rome, { tone: 0.8 });
}

// 고구려는 절풍에 새 깃 두 개를 꽂고, 장수는 쇠투구에 붉은 술을 단다.
function goguryeo(p, team, general) {
  if (general) {
    p.paint(curve([[46, 4], [34, -4], [20, 1], [12, 16], [20, 12], [32, 7], [44, 11]], { round: 0.5 }), team, { tone: 0.6, detail: plume });
    p.paint(curve([[28, 27], [25, 42], [31, 52], [39, 48], [38, 38], [40, 28]]), INK.steel, { tone: -0.2, detail: wrap });
    p.paint(curve([[26, 28], [30, 14], [42, 5], [54, 5], [65, 14], [69, 27], [48, 26]]), INK.steel, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) }).paint(limb(27, 28, 2.6, 68, 26, 2.6), INK.bronze, { tone: 0.8 });
    return;
  }
  for (const side of [-1, 1]) p.paint(curve([[47 + side * 9, 16], [47 + side * 14, 2], [47 + side * 23, -7], [47 + side * 22, 3], [47 + side * 15, 18]]), INK.snow, { tone: 0.5, detail: plume });
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 29 && x < 60, tone: 0.3 });
  p.paint(curve([[29, 25], [36, 12], [44, 1], [51, 1], [60, 11], [66, 23], [48, 21]]), team, { tone: 0.5 }).paint(limb(28, 26, 2.2, 67, 24, 2.2), INK.bronze, { tone: 0.7 });
}

export const HEADGEAR = new Map([[INK.goguryeo, goguryeo], [INK.goryeo, goryeo], [INK.royal, goryeo], [INK.redturban, redCloth], [INK.yellow, yellowCloth], [INK.wuhuan, wuhuan], [INK.macedon, macedon], [INK.greek, greek], [INK.persia, persia], [INK.india, india], [INK.egypt, greek]]);
