import { VOLKERWANDERUNG } from './units-theodoric.js';
import { VARANGIAN } from './units-svyatoslav.js';
import { TEMERAIRE } from './units-charlesbold.js';
import { MEROVINGIAN } from './units-clovis.js';
import { MULATHTHAMUN } from './units-yusuf.js';
import { DAKHIL } from './units-abdrahman.js';
import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { HUNNU } from './units-hunnu.js';
import { MANJU } from './units-manju.js';
import { ANSHI } from './units-guoziyi.js';
import { OTUKEN } from './units-kultegin.js';
import { TARIM } from './units-trinring.js';
import { YANBEI } from './units-murongke.js';
import { GHURIC } from './units-ghorid.js';
import { SONGXIA } from './units-liyuanhao.js';
import { JINGUO } from './units-aguda.js';
import { NANBEI } from './units-liuyu.js';
import { BEIWEI } from './units-tuobatao.js';
import { WUDAI } from './units-licunxu.js';
import { ARSAKID } from './units-surena.js';
import { MUSAWWIDA } from './units-abumuslim.js';
import { DAKHNI } from './units-krishnadevaraya.js';
import { BAHRIYA } from './units-baibars.js';
import { KAISERZEIT } from './units-charles5.js';
import { NORDSTERN } from './units-gustav.js';
import { PANACHE } from './units-henriIV.js';
import { DZIKIEPOLA } from './units-sobieski.js';
import { SUVANNIC } from './units-bayinnaung.js';
import { SUIYE } from './units-yangsu.js';
import { WOKOU } from './units-wokou.js';
import { OGU } from './units-xiuge.js';
import { MINGIC } from './units-ming.js';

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

// 남중은 굽혀 묶은 상투에 새 깃을 꽂고 나무 귀고리를 한다. 장수는 금테 위에 큰 깃을 부채처럼 편다.
function nanzhong(p, team, general) {
  const feathers = general ? [[-0.95, 25, INK.rome], [-0.5, 29, INK.cream], [0, 31, INK.leaf], [0.5, 29, INK.cream], [0.95, 25, INK.rome]] : [[-0.5, 21, INK.cream], [0.25, 22, INK.rome]];
  for (const [turn, length, ink] of feathers) {
    const at = (along, across) => [46 + Math.sin(turn) * along + Math.cos(turn) * across, 22 - Math.cos(turn) * along + Math.sin(turn) * across];
    p.paint(curve([at(4, -2), at(length * 0.6, -4.4), at(length, 0), at(length * 0.6, 4.4), at(4, 2)]), ink, { tone: 0.6, detail: plume });
  }
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 28 || x < 32, tone: 0.4, detail: plume });
  p.paint(limb(27, 26, 3, 67, 24, 3), general ? INK.bronze : team, { tone: 0.7 });
  if (general) for (const x of [38, 48, 58]) p.paint(ellipse(x, 25, 2, 2.4), INK.rome, { tone: 0.8 });
  p.paint(ellipse(35, 43, 3, 3.2), INK.leather, { tone: 1 });
}

// 후백제 병사는 뒤로 매듭지은 두건, 장수는 쇠투구 위에 불꽃 모양 금장식을 세운다.
function hubaekje(p, team, general) {
  if (general) {
    p.paint(curve([[28, 27], [24, 42], [29, 54], [39, 50], [38, 38], [40, 28]]), INK.black, { tone: 1, detail: wrap });
    for (const [x, tip, tone] of [[36, 27, 0.4], [60, 68, 0.6], [48, 48, 1]]) p.paint(curve([[x - 5, 14], [x - 6, 5], [tip, x === 48 ? -9 : -3], [x + 5, 4], [x + 5, 14]]), INK.bronze, { tone });
    p.paint(curve([[26, 28], [29, 15], [40, 8], [55, 8], [66, 15], [69, 27], [48, 26]]), INK.black, { tone: 1.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) });
    p.paint(limb(27, 28, 2.8, 68, 26, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(57, 20, 3.4, 4), team, { tone: 0.8 });
    return;
  }
  for (const [x, y] of [[16, 34], [21, 42]]) p.paint(limb(31, 26, 2.6, x, y, 3), team, { tone: 0 });
  p.paint(curve([[26, 29], [28, 16], [38, 9], [54, 8], [66, 15], [69, 27], [56, 25], [40, 28]]), INK.cream, { tone: 0.3, detail: wrap });
  p.paint(limb(27, 27, 3.4, 69, 25, 3.4), team, { tone: 0.6 }).paint(ellipse(31, 26, 3.6, 3.6), team, { tone: 0.9 });
}

// 뾰족한 투구에 터번을 두르고, 장수는 목에 쇠그물을 늘어뜨린다. 이집트의 병사는 흰 터번만 쓴다.
function spired(metal, cloth, soft = false) {
  return (p, team, general) => {
    if (general || !soft) {
      p.paint(curve([[29, 26], [21, 40], [21, 54], [33, 58], [39, 48], [40, 28]]), INK.iron, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
      p.paint(curve([[29, 24], [32, 12], [42, 2], [48, -6], [54, 2], [62, 12], [66, 24], [48, 20]]), general ? INK.bronze : metal, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
    }
    const wound = general ? team : cloth ?? team;
    p.paint(curve([[25, 30], [26, 20], [36, 14], [58, 13], [69, 19], [70, 28], [56, 27], [40, 30]]), wound, { tone: 0.5, detail: wrap });
    if (soft && !general) p.paint(curve([[27, 20], [34, 9], [48, 5], [61, 9], [68, 20], [48, 17]]), wound, { tone: 0.7, detail: wrap }).paint(curve([[27, 26], [18, 32], [15, 46], [21, 47], [26, 38], [32, 32]]), wound, { tone: 0 });
    if (general) p.paint(ellipse(58, 21, 3.4, 4), INK.rome, { tone: 0.9 });
  };
}

// 이슬람 쪽의 책략가와 의원은 흰 터번에 진영 색 띠를 두른다.
export const TURBANS = new Set([INK.bahri, INK.cairo, INK.corsair, INK.algiers, INK.bijapur, INK.abbasid, INK.umayyad, INK.sogd, INK.syria, INK.ayyubid, INK.fatimid, INK.zengid, INK.nizari, INK.osman, INK.safavid, INK.timur, INK.iran, INK.babur, INK.sur, INK.uzbek, INK.saracen]);
export function scholar(p, team, general) {
  spired(null, INK.snow, true)(p, team, false);
  p.paint(limb(27, 28, 2, 68, 26, 2), general ? INK.bronze : team, { tone: 0.7 });
}

// 프랑크 병사는 코가리개 투구, 장수는 십자를 박은 통투구를 쓴다.
function frankish(p, team, general) {
  const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
  p.paint(curve([[30, 24], [23, 38], [22, 52], [34, 58], [46, 55], [40, 44], [41, 28]]), INK.steel, { tone: -0.1, detail: rings });
  if (general) {
    p.paint(shape([[27, 12], [66, 11], [70, 30], [68, 47], [56, 53], [38, 53], [27, 46], [25, 30]], { round: 0.5 }), INK.steel, { tone: 0.4 });
    p.paint(shape([[29, 5], [63, 4], [67, 13], [27, 14]], { round: 0.5 }), INK.steel, { tone: 0.9 });
    p.paint(limb(55, 12, 2.2, 56, 52, 2.2), INK.bronze, { tone: 0.8 }).paint(limb(29, 31, 4.6, 69, 30, 4.6), INK.bronze, { tone: 0.5 });
    p.paint(limb(43, 31, 1.7, 52, 31, 1.7), INK.black, { tone: -1 }).paint(limb(59, 30.5, 1.7, 67, 30.4, 1.7), INK.black, { tone: -1 });
    p.paint(curve([[44, 5], [40, -5], [46, -3], [48, -10], [52, -3], [59, -6], [55, 4]]), team, { tone: 0.6 });
    return;
  }
  p.paint(curve([[27, 27], [30, 13], [40, 4], [50, 1], [60, 7], [68, 18], [69, 26], [48, 25]]), INK.iron, { tone: 0.6, detail: (x) => (Math.abs(x - 52) < 1.4 ? 1 : 0) });
  p.paint(limb(27, 27, 2.6, 69, 26, 2.6), team, { tone: 0.8 }).paint(limb(62, 26, 2, 63, 38, 1.8), INK.iron, { tone: 0.9 });
}

// 백년 전쟁의 병사는 챙이 넓은 쇠모자, 장수는 얼굴 가리개를 올린 뾰족 투구에 깃털을 꽂는다.
function late(p, team, general) {
  const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
  p.paint(curve([[30, 24], [23, 38], [22, 53], [34, 59], [47, 55], [40, 44], [41, 28]]), INK.steel, { tone: -0.2, detail: rings });
  if (general) {
    p.paint(curve([[38, 4], [30, -6], [16, -6], [4, 6], [2, 20], [10, 13], [22, 8], [34, 12]]), team, { tone: 0.6 });
    p.paint(curve([[27, 30], [28, 14], [38, 3], [48, -5], [59, 4], [68, 17], [70, 28], [56, 24], [42, 27]]), INK.steel, { tone: 0.6, detail: (x) => (Math.abs(x - 47) < 1.2 ? 1 : 0) });
    p.paint(curve([[42, 14], [50, 1], [63, -3], [75, 4], [78, 14], [70, 20], [56, 17]]), INK.steel, { tone: 1.1 }).paint(limb(61, 5, 1, 74, 8, 1), INK.black, { tone: 0 }).paint(ellipse(42, 20, 3, 3), INK.bronze, { tone: 1 });
    return;
  }
  p.paint(curve([[29, 23], [32, 9], [47, 2], [61, 8], [66, 22], [48, 19]]), INK.iron, { tone: 0.7 });
  p.paint(ellipse(48, 24, 28, 5.4, -3), INK.iron, { tone: 0.6 }).paint(limb(30, 20, 1.8, 65, 18.4, 1.8), team, { tone: 0.8 });
}

// 전국시대의 병사는 삿갓 모양 쇠모자, 장수는 목가리개를 늘어뜨린 투구에 초승달이나 뿔을 세운다.
export const SENGOKU = new Set([INK.oda, INK.imagawa, INK.saito, INK.azai, INK.asakura, INK.takeda, INK.ikko, INK.mori, INK.akechi, INK.daimyo, INK.toyotomi, INK.shibata, INK.tokugawa, INK.shimazu, INK.hojo]);
function sengoku(p, team, general) {
  if (!general) {
    p.paint(limb(33, 28, 1.4, 42, 48, 1.4), INK.cream, { tone: 0.2 });
    p.paint(shape([[47, 3], [77, 25], [69, 30], [48, 28], [26, 30], [17, 26]], { round: 0.8 }), INK.black, { tone: 1.1 });
    p.paint(limb(20, 27, 1.6, 74, 26, 1.6), team, { tone: 0.8 }).paint(ellipse(53, 17, 4.6, 4.8), team, { tone: 1 });
    return;
  }
  // 층층이 엮은 목가리개
  p.paint(curve([[29, 25], [20, 34], [15, 50], [24, 56], [38, 53], [38, 38], [41, 27]]), team, { tone: 0, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.5 : 0.2) });
  if (team === INK.takeda) {
    for (const side of [-1, 1]) p.paint(curve([[53 + side * 5, 20], [53 + side * 13, 13], [53 + side * 16, 2], [53 + side * 21, 6], [53 + side * 17, 18], [53 + side * 8, 25]], { round: 0.6 }), INK.bronze, { tone: 0.9 });
  } else {
    p.paint(curve([[29, 2], [34, 12], [46, 18], [60, 18], [72, 11], [77, 2], [80, 12], [70, 22], [54, 26], [38, 22], [28, 9]], { round: 0.6 }), INK.bronze, { tone: 0.9 });
  }
  p.paint(ellipse(47, 24, 21, 17), INK.black, { clip: (x, y) => y < 27, tone: 1.2, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(limb(28, 27, 3, 71, 26, 2.6), INK.black, { tone: 1.8 }).paint(ellipse(55, 20, 4.4, 4.4), INK.bronze, { tone: 1 }).paint(curve([[29, 26], [18, 19], [17, 28], [26, 34]]), team, { tone: 0.8 });
}

// 혼간지의 신자는 이마에 천을 두르고, 승려 장수는 흰 두건으로 머리를 감싼다.
function ikko(p, team, general) {
  if (!general) {
    p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 33, tone: 0.3 }).paint(ellipse(41, 7, 4, 5), INK.hair, { tone: 0.6 });
    p.paint(curve([[30, 26], [18, 28], [11, 38], [18, 38], [30, 32]]), INK.cream, { tone: 0.2 }).paint(limb(28, 27, 3, 67, 25, 3), INK.cream, { tone: 0.6 });
    return;
  }
  p.paint(curve([[30, 18], [22, 32], [20, 54], [32, 62], [48, 60], [62, 55], [66, 45], [56, 49], [42, 47], [37, 36], [42, 26], [66, 25], [64, 12], [48, 5], [36, 9]]), INK.snow, { tone: 0.4, detail: wrap });
}

// 책략가는 천을 감아 늘어뜨린 모자를 쓰고, 의원은 정수리를 민 수도사다.
export const CLERKS = new Set([...TEMERAIRE.map(([team]) => team), INK.navarre, INK.ligue, INK.savoia, INK.krym, INK.kozak, INK.vasa, INK.oldenburg, INK.rzecz, INK.ferdinand, INK.liga, INK.tercio, INK.kaiser, INK.cleves, INK.lily, INK.schmalk, INK.valois, INK.england, INK.burgundy, INK.angevin, INK.plantagenet, INK.aquitaine, INK.capet, INK.cyprus, INK.messina, INK.hungary, INK.hospital, INK.habsburg, INK.karling]);
export function clerk(p, team, general) {
  p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 33, tone: 0.3 });
  p.paint(curve([[30, 22], [20, 28], [16, 44], [20, 56], [27, 52], [27, 38], [35, 28]]), team, { tone: -0.1 }).paint(curve([[32, 16], [34, 4], [46, -1], [60, 3], [66, 14], [48, 17]]), team, { tone: 0.3, detail: wrap });
  p.paint(ellipse(47, 19, 22, 6.4, -4), team, { tone: 0.7, detail: wrap });
  if (general) p.paint(ellipse(59, 17, 3.4, 3.4), INK.bronze, { tone: 1 });
}
export function friar(p, general) {
  p.paint(ellipse(46, 25, 20, 16), INK.leather, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 33, tone: 0.4 }).paint(ellipse(47, 13, 14, 6, -4), INK.skin, { tone: 0.7 });
  if (general) p.paint(limb(39, 50, 1.5, 45, 62, 1.5), INK.bronze, { tone: 0.8 }).paint(limb(45, 60, 1.7, 45, 70, 1.7), INK.bronze, { tone: 1 }).paint(limb(41.5, 63.5, 1.6, 48.5, 63.5, 1.6), INK.bronze, { tone: 1 });
}

// 투구 없이 머리를 가닥가닥 땋은 누미디아. 장수는 임금의 흰 띠에 타조 깃을 꽂는다.
function numidian(p, team, general) {
  if (general) p.paint(curve([[40, 12], [32, 0], [18, -4], [6, 6], [8, 18], [16, 8], [27, 9], [36, 18]]), INK.snow, { tone: 0.5, detail: plume });
  p.paint(ellipse(46, 24, 20.5, 17), INK.hair, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 34, tone: 0.4, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.3) });
  for (const [x, y] of [[27, 34], [33, 36], [24, 42], [30, 44], [25, 50], [32, 52]]) p.paint(ellipse(x, y, 3.4, 4.6), INK.hair, { tone: 0.7 });
  p.paint(limb(28, 26, 2.6, 66, 24, 2.6), general ? INK.snow : team, { tone: 0.8 });
  if (general) p.paint(ellipse(58, 25, 3, 3), INK.bronze, { tone: 1.1 });
}

// 셀레우코스 왕가의 돈에 새겨진 황소 뿔 투구
function seleucid(p, team, general) {
  if (general) p.paint(curve([[48, 3], [34, -3], [18, 3], [7, 20], [8, 38], [16, 28], [26, 16], [42, 11]], { round: 0.5 }), team, { tone: 0.5, detail: plume });
  const metal = general ? INK.bronze : INK.steel;
  cheeks(p, metal);
  p.paint(ellipse(47, 25, 20, 17), metal, { clip: (x, y) => y < 28 });
  p.paint(curve([[36, 14], [30, 6], [34, -2], [39, -3], [37, 4], [44, 11]]), INK.cream, { tone: 0.6 }).paint(curve([[58, 12], [66, 6], [66, -2], [61, -4], [61, 3], [52, 9]]), INK.cream, { tone: 0.8 });
  p.paint(limb(28, 28, 2.6, 68, 27, 2.6), team, { tone: 0.7 });
}

// 백제 병사는 검은 모자에 진영 색 띠를 두르고, 장수는 쇠투구 앞에 금꽃을 세운다.
function baekje(p, team, general) {
  if (general) {
    p.paint(curve([[28, 27], [24, 42], [30, 54], [39, 49], [38, 38], [40, 28]]), INK.iron, { tone: 0, detail: wrap });
    p.paint(curve([[26, 28], [30, 14], [42, 6], [54, 6], [65, 14], [69, 27], [48, 26]]), INK.iron, { tone: 0.7, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.2 : 0.2) });
    p.paint(curve([[52, 25], [46, 18], [47, 8], [51, 12], [55, 0], [58, 12], [63, 7], [63, 18], [58, 25]]), INK.bronze, { tone: 1.1 }).paint(ellipse(55, 18, 2.4, 3), team, { tone: 0.9 });
    p.paint(limb(27, 28, 2.8, 68, 26, 2.8), team, { tone: 0.9 });
    return;
  }
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 29 && x < 60, tone: 0.3 });
  p.paint(curve([[30, 25], [32, 10], [42, 1], [54, 2], [63, 11], [66, 23], [48, 21]]), INK.black, { tone: 1, detail: wrap }).paint(limb(28, 26, 3, 67, 24, 3), team, { tone: 0.9 });
  p.paint(curve([[29, 26], [17, 30], [13, 42], [20, 40], [31, 32]]), team, { tone: 0.4 });
}

// 왜의 병사는 머리를 귀 옆에서 묶고 띠를 두르며, 장수는 앞이 각진 쇠투구에 깃을 세운다.
function yamato(p, team, general) {
  p.paint(ellipse(36, 40, 5.4, 8), INK.hair, { tone: 0.5, detail: plume }).paint(limb(31, 40, 1.8, 41, 40, 1.8), INK.snow, { tone: 0.7 });
  if (general) {
    p.paint(curve([[44, 6], [33, -1], [20, 1], [8, 13], [6, 28], [15, 20], [27, 13], [42, 14]], { round: 0.5 }), team, { tone: 0.7, detail: plume });
    p.paint(curve([[25, 29], [28, 14], [40, 4], [56, 3], [67, 13], [74, 27], [50, 27]]), INK.iron, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.15) % 7 === 0 ? -1.3 : 0.2) });
    p.paint(limb(58, 5, 2, 71, 26, 2), INK.iron, { tone: 1.2 }).paint(limb(26, 28, 2.8, 73, 27, 2.8), INK.iron, { tone: 1 });
    return;
  }
  p.paint(ellipse(47, 24, 20, 16), INK.hair, { clip: (x, y) => y < 26, tone: 0.4, detail: plume });
  p.paint(limb(27, 26, 3, 68, 24, 3), team, { tone: 0.8 }).paint(curve([[29, 26], [18, 22], [12, 30], [20, 31], [30, 30]]), team, { tone: 0.4 });
}

// 가야는 세로로 긴 쇳조각을 이은 투구를 쓴다. 장수는 꼭대기에 금동 관을 얹는다.
function gaya(p, team, general) {
  p.paint(curve([[28, 26], [24, 42], [31, 53], [40, 48], [38, 38], [40, 28]]), INK.steel, { tone: -0.3, detail: wrap });
  p.paint(curve([[27, 28], [29, 15], [41, 5], [53, 4], [64, 13], [69, 27], [48, 25]]), general ? INK.iron : INK.steel, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.4 : 0.3) });
  p.paint(limb(28, 27, 2.6, 68, 25, 2.6), general ? INK.bronze : team, { tone: 0.8 });
  if (general) p.paint(curve([[40, 13], [36, 3], [43, 6], [48, -1], [52, 5], [59, 2], [56, 12]]), INK.bronze, { tone: 1 });
  else p.paint(ellipse(47, 5, 5, 3.4), team, { tone: 0.9 });
}

// 부여는 흰 천을 두른 털모자를 쓴다. 장수는 금 단추와 긴 꿩 깃을 단다.
function buyeo(p, team, general) {
  if (general) p.paint(curve([[42, 7], [30, -1], [17, 1], [6, 12], [2, 28], [12, 18], [26, 11], [40, 14]]), INK.leather, { tone: 0.9, detail: plume });
  p.paint(curve([[29, 26], [20, 38], [22, 53], [33, 52], [38, 40], [40, 28]]), INK.hide, { tone: 0.2, detail: plume });
  p.paint(curve([[29, 22], [33, 9], [47, 3], [60, 8], [67, 21], [48, 18]]), general ? INK.snow : team, { tone: 0.5, detail: wrap });
  p.paint(curve([[25, 31], [26, 20], [38, 15], [58, 14], [70, 19], [71, 28], [56, 26], [40, 29]]), INK.hide, { tone: 0.6, detail: plume });
  if (general) p.paint(ellipse(58, 12, 3.4, 4), INK.bronze, { tone: 1.1 });
}

// 신라 병사는 고깔 모양 관모에 끈을 매고, 장수는 새 날개 모양의 금동 장식을 단 쇠투구를 쓴다.
function silla(p, team, general) {
  if (general) {
    p.paint(curve([[28, 27], [24, 42], [30, 54], [39, 49], [38, 38], [40, 28]]), INK.steel, { tone: -0.1, detail: wrap });
    p.paint(curve([[36, 19], [30, 8], [20, 0], [13, 4], [18, 16], [30, 26]]), INK.bronze, { tone: 0.9, detail: plume }).paint(curve([[59, 16], [63, 6], [73, 0], [79, 4], [74, 14], [66, 23]]), INK.bronze, { tone: 0.6, detail: plume });
    p.paint(curve([[26, 28], [30, 14], [42, 5], [54, 5], [65, 14], [69, 27], [48, 26]]), INK.steel, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) }).paint(limb(27, 28, 2.8, 68, 26, 2.8), team, { tone: 0.9 });
    return;
  }
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 29 && x < 60, tone: 0.3 });
  p.paint(curve([[29, 25], [31, 15], [39, 5], [47, 1], [54, 4], [62, 14], [66, 23], [48, 21]]), team, { tone: 0.6, detail: wrap }).paint(limb(28, 26, 2.6, 67, 24, 2.6), INK.cream, { tone: 0.7 }).paint(limb(36, 28, 1.3, 38, 47, 1.3), INK.cream, { tone: 0.5 });
}

// 술레이만 편의 여러 진영. 예니체리의 뒤로 늘어진 흰 모자와 재상의 둥근 터번
function osman(p, team, general) {
  if (general) {
    p.paint(ellipse(48, 5, 10, 7), team, { tone: 0.6 }).paint(curve([[56, 12], [55, 0], [59, -11], [66, -16], [65, -3], [61, 13]]), INK.snow, { tone: 0.8, detail: plume });
    p.paint(curve([[24, 32], [17, 22], [21, 10], [34, 3], [58, 2], [73, 9], [77, 20], [70, 29], [56, 27], [40, 31]]), INK.snow, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 48) + y * 0.45) % 7 === 0 ? -1.2 : 0.2) });
    p.paint(ellipse(59, 16, 3.8, 4.4), INK.bronze, { tone: 1 }).paint(ellipse(59, 16, 2, 2.4), team, { tone: 1 });
    return;
  }
  p.paint(curve([[36, 0], [20, 4], [12, 20], [11, 42], [15, 58], [24, 56], [25, 38], [31, 22]]), INK.snow, { tone: 0, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[27, 27], [27, 10], [36, -3], [52, -7], [64, 0], [68, 12], [68, 25], [48, 23]]), INK.snow, { tone: 0.8 });
  p.paint(limb(27, 27, 3.2, 69, 25, 3.2), team, { tone: 0.7 }).paint(shape([[55, 25], [55, 4], [61, 4], [62, 25]], { round: 0.4 }), INK.bronze, { tone: 1 });
}
// 털을 두른 헝가리의 모자와 두루미 깃
function hungary(p, team, general) {
  p.paint(curve([[29, 26], [22, 38], [24, 50], [33, 50], [36, 38], [38, 28]]), INK.hair, { tone: 0.4 });
  if (general) for (const dx of [0, 7]) p.paint(curve([[37 - dx, 12], [27 - dx, 0], [22 - dx, -14], [30 - dx, -14], [36 - dx, -3], [42 - dx, 11]]), INK.snow, { tone: 0.8 - dx * 0.06, detail: plume });
  p.paint(curve([[32, 22], [34, 6], [45, -4], [58, -4], [65, 5], [66, 21], [48, 18]]), team, { tone: 0.6, detail: (x) => (Math.abs(x - 50) < 0.9 ? -1.2 : 0.1) });
  p.paint(curve([[25, 32], [25, 20], [38, 14], [60, 13], [71, 18], [72, 29], [50, 27]]), general ? INK.hide : INK.leather, { tone: 0.5, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 9 < 2 ? -1.2 : 0.4) });
  if (general) p.paint(ellipse(36, 19, 3.4, 3.4), INK.bronze, { tone: 1.1 });
}
// 볏이 서고 앞챙이 달린 열린 투구. 장수는 긴 깃을 꽂는다.
function burgonet(p, team, general) {
  if (general) p.paint(curve([[44, 0], [34, -12], [16, -10], [3, 4], [0, 26], [9, 16], [22, 6], [38, 8]]), team, { tone: 0.6, detail: plume });
  p.paint(curve([[29, 25], [23, 36], [22, 49], [32, 54], [43, 51], [39, 40], [41, 28]]), INK.steel, { tone: 0 }).paint(ellipse(33, 38, 2.4, 2.4), INK.bronze, { tone: 1 });
  p.paint(curve([[27, 28], [28, 13], [38, 3], [50, 0], [62, 6], [69, 18], [69, 26], [48, 25]]), INK.steel, { tone: 0.6 }).paint(curve([[31, 10], [38, -5], [52, -9], [64, -1], [67, 10], [56, 2], [44, 2]]), INK.steel, { tone: 1.1 });
  p.paint(curve([[60, 23], [72, 21], [81, 27], [70, 28], [60, 28]]), INK.steel, { tone: 1 }).paint(limb(28, 26, 2, 68, 25, 2), general ? INK.bronze : team, { tone: 0.8 });
}
// 칼자국을 낸 용병의 넓은 모자와 타조 깃
function plumed(p, team, general) {
  p.paint(curve([[29, 25], [23, 38], [26, 50], [34, 48], [37, 38], [39, 28]]), INK.leather, { tone: 0.4 }).paint(ellipse(46, 25, 20, 15), INK.leather, { clip: (x, y) => y < 28 && x < 64, tone: 0.4 });
  if (general) p.paint(curve([[62, 6], [72, -10], [86, -10], [93, 4], [90, 20], [84, 6], [74, 4], [66, 12]]), INK.rome, { tone: 0.6, detail: plume });
  p.paint(curve([[34, 10], [24, -8], [8, -8], [-3, 8], [0, 28], [9, 14], [22, 9]]), INK.snow, { tone: 0.7, detail: plume });
  p.paint(curve([[18, 19], [22, 5], [40, -4], [60, -5], [77, 3], [79, 15], [64, 20], [46, 18], [30, 23]]), team, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.3) % 8 < 1.6 ? -1.6 : 0.2) });
  p.paint(limb(26, 22, 2.2, 71, 18, 2.2), INK.bronze, { tone: 0.8 });
}
// 터번 가운데로 붉은 막대가 솟은 키질바시의 두건
function qizilbash(p, team, general) {
  p.paint(shape([[44, 14], [45, -14], [52, -14], [54, 14]], { round: 0.4 }), INK.rome, { tone: 0.8 });
  if (general) p.paint(curve([[59, 14], [59, 2], [64, -9], [70, -12], [69, 0], [65, 15]]), INK.snow, { tone: 0.8, detail: plume });
  p.paint(curve([[27, 26], [18, 32], [15, 46], [21, 47], [26, 38], [32, 32]]), INK.cream, { tone: 0 });
  p.paint(curve([[24, 31], [19, 21], [29, 12], [44, 8], [60, 8], [72, 13], [75, 23], [69, 28], [56, 27], [40, 31]]), INK.cream, { tone: 0.6, detail: wrap });
  p.paint(limb(28, 25, 2, 68, 14, 2), team, { tone: 0.8 });
  if (general) p.paint(ellipse(62, 18, 3.4, 4), INK.bronze, { tone: 1.1 });
}

// 벨리사리우스 편의 여러 진영. 네 조각을 띠로 이은 투구를 쓰고, 장수는 말총이나 깃을 단다.
function banded(p, metal, band, general) {
  p.paint(curve([[27, 27], [29, 14], [38, 3], [48, -4], [58, 3], [66, 13], [69, 25], [48, 25]]), metal, { tone: 0.5 });
  p.paint(curve([[47, -4], [53, -3], [58, 10], [59, 25], [52, 26], [50, 10]]), band, { tone: 0.9 }).paint(limb(33, 11, 1.8, 36, 25, 1.8), band, { tone: 0.5 }).paint(limb(27, 27, 2.6, 69, 25, 2.6), band, { tone: 0.8 });
  if (general) p.paint(ellipse(48, -5, 3, 2.8), INK.bronze, { tone: 1.1 });
}
const mesh = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
function byzantium(p, team, general) {
  if (general) p.paint(curve([[47, -1], [38, -13], [22, -13], [9, -2], [6, 18], [15, 8], [26, 1], [41, 6]]), INK.snow, { tone: 0.6, detail: plume });
  p.paint(curve([[29, 26], [22, 38], [21, 53], [33, 57], [42, 52], [38, 40], [40, 28]]), INK.steel, { tone: -0.2, detail: mesh });
  banded(p, INK.steel, general ? INK.bronze : team, general);
}
// 둥근 투구 뒤로 주름진 리본이 날리고, 장수는 투구 위에 공을 얹는다.
function sasan(p, team, general) {
  for (const [dx, dy] of [[0, 0], [3, 10]]) p.paint(curve([[30, 24 + dy * 0.6], [18 - dx, 20 + dy], [4 - dx, 24 + dy], [-2 + dx, 34 + dy], [8, 36 + dy], [20, 32 + dy], [31, 30 + dy * 0.4]]), team, { tone: 0.5 - dy * 0.05, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[29, 26], [24, 38], [25, 52], [35, 55], [42, 50], [38, 38], [40, 28]]), INK.iron, { tone: 0.2, detail: mesh });
  if (general) p.paint(ellipse(49, -8, 9, 9), INK.snow, { tone: 0.6, detail: wrap });
  p.paint(curve([[27, 27], [28, 12], [37, 1], [50, -2], [62, 3], [69, 14], [69, 25], [48, 25]]), general ? team : INK.iron, { tone: 0.5 });
  p.paint(limb(27, 27, 2.8, 69, 25, 2.8), INK.bronze, { tone: 0.8 });
  for (let x = 30; x < 69; x += 6) p.paint(ellipse(x, 26.6 - (x - 28) * 0.05, 1.6, 1.6), INK.snow, { tone: 1 });
  if (general) p.paint(ellipse(58, 13, 3.8, 4.4), INK.bronze, { tone: 1.1 }).paint(ellipse(58, 13, 1.9, 2.3), INK.rome, { tone: 1 });
}
// 길게 기른 머리가 투구 아래로 늘어진 게르만 사람들
const longhair = (hair, metal) => (p, team, general) => {
  if (general) p.paint(curve([[48, 0], [36, -8], [20, -4], [10, 10], [10, 26], [18, 14], [30, 6], [44, 8]]), team, { tone: 0.6, detail: plume });
  p.paint(curve([[30, 24], [20, 34], [16, 50], [20, 62], [28, 60], [32, 54], [38, 48], [37, 36], [40, 27]]), hair, { tone: 0.4, detail: plume });
  banded(p, metal, general ? INK.bronze : team, general);
};
// 옛 로마 군단의 등마루 투구에 저마다의 띠를 두른 반란군
function mutiny(p, team, general) {
  if (general) p.paint(curve([[30, 12], [32, -6], [48, -14], [64, -8], [69, 8], [58, 0], [44, 0]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.3) });
  p.paint(curve([[29, 26], [24, 38], [28, 50], [39, 52], [43, 46], [38, 38], [40, 28]]), INK.iron, { tone: 0.3 });
  p.paint(curve([[27, 27], [29, 13], [39, 4], [57, 3], [67, 13], [69, 25], [48, 25]]), INK.iron, { tone: 0.6 }).paint(curve([[30, 14], [46, 6], [64, 9], [64, 13], [46, 11], [31, 19]]), INK.bronze, { tone: 0.8 });
  p.paint(limb(27, 27, 3.2, 69, 25, 3.2), team, { tone: 0.8 }).paint(curve([[28, 26], [18, 30], [11, 42], [17, 43], [25, 36], [31, 31]]), team, { tone: 0.3 });
}

// 티무르 편의 여러 진영. 티무르의 군사는 골이 진 높은 투구에 쇠그물을 드리우고, 끝에 작은 깃발이나 깃을 단다.
const ribs = (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.3);
function timurid(p, team, general) {
  p.paint(curve([[29, 25], [21, 40], [21, 55], [33, 60], [40, 50], [40, 28]]), INK.steel, { tone: -0.2, detail: mesh });
  if (general) p.paint(curve([[47, -8], [38, -15], [25, -13], [15, -3], [25, -6], [34, -4], [46, 0]]), INK.snow, { tone: 0.6, detail: plume });
  else p.paint(shape([[48, -12], [34, -9], [48, -4]]), team, { tone: 0.6 });
  p.paint(curve([[28, 26], [30, 13], [39, 4], [46, -6], [48, -12], [50, -6], [57, 4], [66, 13], [69, 25], [48, 24]]), general ? INK.bronze : INK.steel, { tone: 0.5, detail: ribs });
  p.paint(limb(27, 26, 3.2, 69, 24, 3.2), team, { tone: 0.8 });
  if (general) for (const x of [36, 47, 58]) p.paint(ellipse(x, 25.4 - (x - 28) * 0.04, 2, 2.4), INK.rome, { tone: 1 });
  p.paint(limb(63, 25, 1.4, 64, 36, 1.2), general ? INK.bronze : INK.steel, { tone: 0.8 });
}
// 조지아 군사는 이마에서 뾰족하게 솟은 투구와 얼굴 둘레의 쇠그물, 장수는 십자 장식을 단다.
function georgia(p, team, general) {
  p.paint(curve([[28, 24], [21, 40], [24, 58], [40, 62], [52, 58], [42, 48], [38, 38], [41, 27]]), INK.iron, { tone: 0.3, detail: mesh });
  p.paint(curve([[27, 27], [32, 12], [42, 2], [48, -7], [54, 2], [64, 12], [69, 25], [48, 24]]), INK.iron, { tone: 0.8 }).paint(curve([[45, 0], [48, -7], [51, 0], [54, 24], [44, 24]]), general ? INK.bronze : team, { tone: 0.7 });
  p.paint(limb(27, 27, 2.6, 69, 25, 2.6), general ? INK.bronze : team, { tone: 0.8 });
  if (general) p.paint(limb(48, -7, 1.4, 48, -17, 1.4), INK.bronze, { tone: 1 }).paint(limb(44, -13, 1.4, 52, -13, 1.4), INK.bronze, { tone: 1 });
}

// 대월의 군사는 살을 엮은 푸른 대나무 삿갓을 쓰고, 장수는 연꽃잎을 두른 둥근 투구를 쓴다.
function daiviet(p, team, general) {
  if (!general) {
    p.paint(limb(37, 27, 1.2, 46, 49, 1.2), team, { tone: 0.6 });
    p.paint(curve([[14, 29], [30, 14], [46, 0], [50, 0], [66, 13], [82, 27], [66, 30], [48, 31], [30, 31]], { round: 0.3 }), INK.bamboo, { tone: 0.5, detail: (x, y) => (Math.floor(y - Math.abs(x - 48) * 0.35 + 90) % 5 === 0 ? -1.3 : Math.floor((x - 48) / (y + 6) * 9 + 90) % 3 === 0 ? -0.5 : 0.3) });
    p.paint(limb(17, 28.6, 1.5, 79, 27, 1.5), team, { tone: 0.8 }).paint(ellipse(48, -1, 2.6, 3), team, { tone: 1 });
    return;
  }
  p.paint(curve([[29, 25], [22, 38], [22, 54], [33, 58], [40, 48], [40, 28]]), team, { tone: 0, detail: mesh });
  p.paint(curve([[47, -5], [40, -15], [30, -17], [35, -10], [40, -4], [48, 2]]), INK.rome, { tone: 0.7, detail: plume });
  p.paint(curve([[28, 26], [30, 12], [40, 2], [48, -1], [57, 2], [66, 12], [69, 25], [48, 24]]), INK.bronze, { tone: 0.4 });
  for (const [x, w] of [[33, 5], [63, 5], [41, 6], [56, 6], [48.5, 7]]) p.paint(curve([[x - w, 23], [x - w * 0.8, 13], [x, 4], [x + w * 0.8, 13], [x + w, 23]]), INK.bronze, { tone: 1 });
  p.paint(limb(27, 26, 3, 69, 24, 3), team, { tone: 0.8 }).paint(ellipse(48, -3, 2.4, 3.4), INK.bronze, { tone: 1.2 });
}

// 바부르 편의 세 진영. 바부르의 군사는 뾰족한 쇠투구 둘레에 흰 터번을 감고, 장수는 백로 깃을 꽂는다.
function mughal(p, team, general) {
  p.paint(curve([[29, 25], [21, 40], [22, 54], [33, 58], [40, 49], [40, 28]]), INK.steel, { tone: -0.2, detail: mesh });
  if (general) for (const [x, y] of [[30, -14], [38, -17]]) p.paint(curve([[44, 6], [x + 6, y + 6], [x - 6, y + 2], [x - 12, y + 10], [x, y + 9], [42, 12]]), INK.snow, { tone: 0.7, detail: plume });
  p.paint(curve([[33, 16], [38, 5], [46, -4], [48, -11], [50, -4], [58, 5], [63, 16]]), general ? INK.bronze : INK.steel, { tone: 0.6, detail: ribs });
  p.paint(curve([[24, 27], [24, 17], [34, 10], [50, 9], [64, 11], [72, 18], [71, 26], [58, 24], [40, 27]]), general ? team : INK.cream, { tone: 0.5, detail: wrap });
  p.paint(curve([[26, 24], [38, 14], [56, 10], [66, 13], [52, 18], [36, 26]]), general ? INK.snow : team, { tone: 0.6, edge: false });
  if (general) p.paint(ellipse(57, 17, 3.4, 3.8), INK.bronze, { tone: 1 }).paint(ellipse(57, 17, 1.7, 2), INK.rome, { tone: 1 });
}
// 우즈베크 군사는 털을 두른 높은 펠트 모자를 쓰고, 장수는 그 위에 쇠테와 말총을 단다.
function uzbek(p, team, general) {
  p.paint(curve([[30, 24], [22, 32], [19, 48], [23, 58], [29, 54], [32, 40], [39, 28]]), INK.hair, { tone: 0.5, detail: plume });
  if (general) p.paint(curve([[48, 1], [38, -3], [27, 1], [17, 12], [11, 28], [19, 24], [25, 14], [34, 7], [45, 8]]), INK.black, { tone: 0.8, detail: plume });
  p.paint(curve([[31, 20], [35, 7], [44, -3], [52, -4], [59, 5], [65, 18], [48, 22]]), team, { tone: 0.5, detail: (x) => (Math.abs(x - 49) < 1 ? -1.4 : 0.1) });
  p.paint(curve([[25, 28], [23, 18], [34, 13], [50, 12], [66, 13], [73, 19], [71, 27], [56, 24], [40, 27]]), general ? INK.snow : INK.hide, { tone: 0.4, detail: (x, y) => (Math.floor(x * 1.3 + y) % 4 === 0 ? -1.2 : 0.3) });
  if (general) p.paint(limb(36, 9, 1.8, 61, 8, 1.8), INK.bronze, { tone: 1 });
}
// 라지푸트 군사는 끝자락을 길게 늘인 터번을 쓰고, 장수는 금 장식을 세운다.
function rajput(p, team, general) {
  p.paint(curve([[31, 20], [20, 26], [13, 42], [12, 60], [20, 62], [24, 46], [32, 32]]), general ? INK.yellow : team, { tone: 0.2, detail: plume });
  p.paint(curve([[23, 27], [22, 15], [32, 5], [46, 2], [62, 4], [73, 13], [72, 25], [58, 22], [40, 27]]), general ? INK.yellow : team, { tone: 0.4, detail: (x, y) => (Math.floor(y - x * 0.45 + 60) % 5 === 0 ? -1.3 : 0.3) });
  p.paint(curve([[27, 22], [40, 8], [60, 5], [68, 10], [52, 15], [36, 25]]), general ? team : INK.yellow, { tone: 0.5, edge: false, detail: wrap });
  if (general) p.paint(curve([[56, 14], [54, 0], [60, -10], [66, 0], [64, 14]]), INK.bronze, { tone: 1 }).paint(ellipse(60, 4, 2.4, 3), INK.leaf, { tone: 1 });
  p.paint(ellipse(33, 42, 2.2, 2.8), INK.bronze, { tone: 1.1 });
}

// 샤푸르 1세 편의 새 진영. 파르티아는 진주를 두른 둥글고 높은 모자, 하트라는 앞으로 살짝 굽은 고깔, 팔미라는 원통 모자를 쓴다.
const tightCurls = (x, y) => Math.sin(x * 1.4) * Math.cos(y * 1.3) * 1.2;
function parthia(p, team, general) {
  p.paint(curve([[31, 25], [22, 36], [21, 50], [31, 55], [41, 49], [38, 37], [40, 28]]), INK.hair, { tone: 0.4, detail: tightCurls });
  if (general) {
    p.paint(curve([[26, 26], [26, 8], [35, -4], [48, -8], [61, -4], [69, 8], [69, 25], [48, 24]]), team, { tone: 0.5, detail: ribs });
    for (let k = 0; k <= 10; k += 1) { const a = Math.PI * (k / 10); p.paint(ellipse(48 - Math.cos(a) * 21, 14 - Math.sin(a) * 21, 1.9, 1.9), INK.snow, { tone: 1.1 }); }
    p.paint(ellipse(54, 8, 4.4, 4.8), INK.bronze, { tone: 1.2 }).paint(ellipse(54, 8, 2, 2.2), INK.rome, { tone: 1 });
  } else p.paint(curve([[27, 27], [28, 12], [38, 1], [50, -1], [62, 3], [69, 14], [69, 25], [48, 25]]), INK.iron, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) }).paint(ellipse(48, -2, 4, 3.6), team, { tone: 0.8 });
  p.paint(limb(27, 27, 2.8, 69, 25, 2.8), general ? INK.bronze : team, { tone: 0.8 });
}
function hatra(p, team, general) {
  p.paint(curve([[31, 25], [22, 36], [22, 48], [31, 52], [40, 46], [38, 36], [40, 28]]), INK.hair, { tone: 0.3, detail: tightCurls });
  p.paint(curve([[27, 27], [29, 12], [40, -2], [57, -11], [66, -7], [60, 2], [67, 13], [69, 25], [48, 24]]), general ? team : INK.cream, { tone: 0.5, detail: (x, y) => (Math.hypot(((x + 90) % 9) - 4.5, ((y + 90) % 9) - 4.5) < 1.6 ? 1.2 : 0) });
  p.paint(limb(27, 27, 3, 69, 25, 3), general ? INK.bronze : team, { tone: 0.8 });
  if (general) for (const side of [-1, 1]) p.paint(curve([[52, 18], [52 + side * 7, 8], [52 + side * 14, 7], [52 + side * 11, 15], [52 + side * 5, 20]]), INK.bronze, { tone: 1.2, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.3) });
}
function palmyra(p, team, general) {
  p.paint(curve([[30, 24], [23, 34], [25, 44], [36, 46], [39, 36], [40, 27]]), INK.hair, { tone: 0.4, detail: tightCurls });
  p.paint(ellipse(47, 26, 20.5, 14), INK.hair, { clip: (x, y) => y < 28, tone: 0.4, detail: tightCurls });
  p.paint(shape([[31, 22], [33, 0], [64, -2], [66, 20], [48, 21]], { round: 0.2 }), general ? team : INK.cream, { tone: 0.6, detail: ribs }).paint(ellipse(48.5, -1, 15.6, 3), general ? team : INK.cream, { tone: 1.2 });
  p.paint(limb(28, 25, 2.4, 68, 23, 2.4), general ? INK.bronze : team, { tone: 0.8 });
  if (general) { for (const x of [36, 41, 46, 56, 61]) p.paint(ellipse(x, 14 - (x - 36) * 0.05, 3.2, 2, x < 50 ? -24 : 24), INK.leaf, { tone: 1 }); p.paint(ellipse(51, 13, 3.2, 3.4), INK.bronze, { tone: 1.2 }); }
}

const scaly = (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 3) % 6 === 0 ? -1.1 : 0.3);
// 악비 편의 새 진영. 악가군은 붉은 술을 단 둥근 전립과 목을 덮는 투구, 제나라는 털을 두른 쇠투구, 양요군은 삿갓과 매듭 두건을 쓴다.
function yuejia(p, team, general) {
  if (general) {
    p.paint(curve([[31, 22], [22, 32], [18, 48], [30, 53], [40, 45], [39, 28]]), INK.steel, { tone: 0.2, detail: scaly });
    p.paint(curve([[44, -2], [32, -6], [20, -2], [12, 8], [22, 5], [32, 5], [42, 5]]), INK.snow, { tone: 0.8, detail: ribs });
    p.paint(curve([[28, 25], [30, 10], [40, 0], [50, -3], [60, 1], [68, 11], [69, 24], [48, 22]]), INK.steel, { tone: 0.6, detail: ribs });
    p.paint(limb(49, -2, 2.4, 49, -8, 1.4), INK.bronze, { tone: 1.2 }).paint(ellipse(56, 13, 3.6, 4.4), team, { tone: 1.1 });
  } else {
    p.paint(curve([[31, 24], [25, 34], [27, 46], [36, 46], [39, 32]]), INK.leather, { tone: 0.3 });
    p.paint(curve([[33, 19], [36, 5], [48, 0], [60, 5], [64, 18], [48, 16]]), INK.leather, { tone: 0.7 }).paint(ellipse(49, 20, 25, 6), INK.leather, { tone: 1 });
    p.paint(curve([[49, 1], [42, -2], [32, 3], [27, 12], [36, 9], [44, 10], [54, 9], [58, 3]]), team, { tone: 1, detail: ribs }).paint(ellipse(49, 0, 2.4, 2.4), INK.bronze, { tone: 1.1 });
  }
  p.paint(limb(27, 25, 2.6, 70, 23, 2.6), general ? INK.bronze : team, { tone: 0.8 });
}
function daqi(p, team, general) {
  p.paint(curve([[31, 22], [21, 33], [20, 48], [31, 53], [40, 45], [39, 28]]), general ? INK.iron : INK.leather, { tone: 0.3, detail: scaly });
  p.paint(curve([[28, 25], [31, 9], [42, -1], [50, -4], [58, 0], [67, 10], [69, 24], [48, 22]]), INK.iron, { tone: 0.5, detail: ribs });
  p.paint(limb(27, 24, 4.4, 69, 22, 4.4), INK.hide, { tone: 0.5, detail: tightCurls });
  if (general) p.paint(curve([[50, -3], [44, -12], [30, -12], [20, -3], [16, 10], [27, 4], [38, 1], [47, 3]]), team, { tone: 0.7, detail: ribs });
  p.paint(ellipse(50, -4, 3, 3), general ? INK.bronze : team, { tone: 1.1 });
}
function dongting(p, team, general) {
  if (general) {
    p.paint(ellipse(46, 2, 7, 7), INK.hair, { tone: 0.5 }).paint(ellipse(47, 14, 21, 12), INK.hair, { tone: 0.3 });
    p.paint(curve([[29, 20], [18, 22], [9, 31], [4, 44], [13, 38], [22, 33], [31, 27]]), team, { tone: 0.5, detail: ribs }).paint(limb(41, 7, 2, 52, 7, 2), team, { tone: 1 });
    p.paint(limb(28, 23, 3.6, 69, 21, 3.6), team, { tone: 0.9 }).paint(ellipse(56, 21, 3, 3.4), INK.bronze, { tone: 1.2 });
  } else {
    p.paint(curve([[31, 22], [24, 32], [27, 44], [36, 44], [39, 30]]), INK.hair, { tone: 0.3 });
    p.paint(curve([[16, 25], [30, 12], [46, -5], [54, -4], [70, 10], [82, 23], [66, 26], [48, 27], [30, 28]]), INK.bamboo, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 49) * 0.35 + 60) % 5 === 0 ? -1 : 0.2) }).paint(limb(24, 26, 1.6, 74, 24, 1.6), team, { tone: 0.9 });
  }
}

// 수르: 끝을 어깨로 길게 늘어뜨린 아프간 터번. 장수는 뾰족한 투구에 감고 목에 쇠그물을 드리운다.
function afghan(p, team, general) {
  const folds = (x, y) => { const t = y * 1.1 + Math.abs(x - 48) * 0.4; return ((t % 5) + 5) % 5 < 1.1 ? -1.4 : 0.2; };
  if (general) {
    p.paint(curve([[30, 26], [22, 38], [22, 52], [32, 56], [39, 46], [40, 28]]), INK.steel, { tone: 0.2, detail: scaly });
    p.paint(curve([[34, 14], [42, 2], [48, -9], [54, 2], [61, 13]]), INK.steel, { tone: 0.8 }).paint(ellipse(48, -9, 1.9, 2.2), INK.bronze, { tone: 1.2 });
  } else {
    p.paint(curve([[31, 24], [19, 32], [15, 46], [18, 59], [26, 55], [27, 43], [37, 32]]), INK.cream, { tone: 0.1, detail: ribs }).paint(limb(17, 56, 1.6, 26, 53, 1.6), team, { tone: 0.8 });
    p.paint(curve([[38, 11], [48, -2], [58, 10]]), team, { tone: 0.7 });
  }
  p.paint(curve([[25, 30], [23, 18], [32, 9], [47, 6], [62, 8], [71, 18], [72, 28], [58, 26], [42, 28]]), general ? team : INK.cream, { tone: 0.6, detail: folds });
  p.paint(limb(28, 27, 1.8, 69, 25, 1.8), general ? INK.bronze : team, { tone: 0.8 });
}

export const HEADGEAR = new Map([...VOLKERWANDERUNG, ...VARANGIAN, ...TEMERAIRE, ...MEROVINGIAN, ...MULATHTHAMUN, ...DAKHIL, ...MINGIC, ...MANJU, ...HUNNU, ...WOKOU, ...NANBEI, ...BEIWEI, ...WUDAI, ...ANSHI, ...OTUKEN, ...TARIM, ...YANBEI, ...GHURIC, ...SONGXIA, ...JINGUO, ...SUIYE, ...OGU, ...ARSAKID, ...MUSAWWIDA, ...DAKHNI, ...DZIKIEPOLA, ...SUVANNIC, ...NORDSTERN, ...PANACHE, ...KAISERZEIT, ...BAHRIYA, [INK.silla, silla], [INK.bidam, silla], ...[...SENGOKU].map((team) => [team, team === INK.ikko ? ikko : sengoku]), [INK.valois, late], [INK.england, late], [INK.burgundy, late], [INK.ayyubid, spired(INK.steel, INK.cream)], [INK.zengid, spired(INK.iron)], [INK.fatimid, spired(INK.bronze, INK.snow, true)], [INK.nizari, spired(INK.black, INK.snow, true)], [INK.frank, frankish], [INK.crusader, frankish], ...[INK.angevin, INK.plantagenet, INK.aquitaine, INK.capet, INK.cyprus, INK.messina].map((team) => [team, frankish]), [INK.goguryeo, goguryeo], [INK.baekje, baekje], [INK.yamato, yamato], [INK.gaya, gaya], [INK.khitan, wuhuan], [INK.buyeo, buyeo], [INK.goryeo, goryeo], [INK.nanzhong, nanzhong], [INK.hubaekje, hubaekje], [INK.royal, goryeo], [INK.redturban, redCloth], [INK.yellow, yellowCloth], [INK.wuhuan, wuhuan], [INK.macedon, macedon], [INK.greek, greek], [INK.persia, persia], [INK.india, india], [INK.egypt, greek], [INK.numidia, numidian], [INK.seleucid, seleucid], [INK.osman, osman], [INK.hungary, hungary], [INK.hospital, burgonet], [INK.habsburg, plumed], [INK.safavid, qizilbash], [INK.byzantium, byzantium], [INK.sasan, sasan], [INK.parthia, parthia], [INK.hatra, hatra], [INK.palmyra, palmyra], [INK.yuejia, yuejia], [INK.daqi, daqi], [INK.dongting, dongting], [INK.vandal, longhair(INK.sand, INK.bronze)], [INK.goth, longhair(INK.ginger, INK.steel)], [INK.mutiny, mutiny], [INK.timur, timurid], [INK.iran, spired(INK.steel, INK.sand)], [INK.georgia, georgia], [INK.daiviet, daiviet], [INK.babur, mughal], [INK.sur, afghan], [INK.uzbek, uzbek], [INK.rajput, rajput], [INK.saracen, spired(INK.bronze, INK.cream)]]);
