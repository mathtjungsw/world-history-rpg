import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 바이바르스 편의 쓰개와 투석기. 바흐리는 노란 모자에 흰 천을, 쿠투즈의 카이로군은 풀색 두건을 두른 뾰족 투구를, 일 칸국의 몽골군은 깃 꽂은 털 챙 모자를 쓴다.
// 성전기사단은 십자를 그린 납작 통투구를, 구호기사단은 흰 줄을 두른 쇠모자를, 튜턴 기사단은 날개 단 통투구를, 안티오키아는 볏을 세운 투구를, 킬리키아는 술 단 높은 모자를 쓴다.
// 노란 모자(칼라우타)와 통투구는 13세기 책 그림에 나오고, 진영의 구별은 게임용 각색이다.
const wraps = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const ribs = (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1);
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.2);
const wool = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);
const strand = (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -1 : 0.2);

const coif = (p, tone = -0.1) => p.paint(curve([[30, 24], [22, 38], [22, 53], [34, 58], [46, 55], [40, 44], [41, 28]]), INK.steel, { tone, detail: rings });
// 얼굴을 다 가리는 통투구
function bucket(p, trim) {
  p.paint(shape([[27, 12], [66, 11], [70, 30], [68, 47], [56, 53], [38, 53], [27, 46], [25, 30]], { round: 0.5 }), INK.steel, { tone: 0.5 }).paint(shape([[29, 5], [63, 4], [67, 13], [27, 14]], { round: 0.5 }), INK.steel, { tone: 1 });
  p.paint(limb(55, 12, 2.4, 56, 52, 2.4), trim, { tone: 0.9 }).paint(limb(29, 31, 4.4, 69, 30, 4.4), trim, { tone: 0.6 });
  p.paint(limb(43, 31, 1.7, 52, 31, 1.7), INK.black, { tone: -1 }).paint(limb(59, 30.5, 1.7, 67, 30.4, 1.7), INK.black, { tone: -1 });
  for (const [x, y] of [[43, 40], [47, 43], [43, 46], [62, 40], [62, 45]]) p.dot(INK.black, 1, x, y, 2, 2);
}
// 챙이 아래로 처진 쇠모자
const kettle = (p, ink, band) => p.paint(curve([[31, 21], [34, 8], [47, 2], [60, 7], [65, 20], [48, 18]]), ink, { tone: 0.8, detail: ribs }).paint(curve([[18, 29], [31, 20], [48, 17], [66, 18], [79, 24], [66, 26], [48, 25], [33, 28]]), ink, { tone: 1 }).paint(limb(32, 18.6, 2, 64, 17.2, 2), band, { tone: 1 });

function bahri(p, team, general) {
  // 뒤로 땋아 비단 주머니에 넣은 긴 머리
  p.paint(curve([[32, 26], [23, 36], [18, 52], [22, 64], [28, 62], [31, 48], [38, 32]]), INK.hair, { tone: 0.4, detail: strand }).paint(limb(20, 58, 3, 26, 63, 3), team, { tone: 0.8 });
  if (general) {
    coif(p, 0.1);
    p.paint(curve([[29, 24], [32, 11], [42, 1], [48, -7], [54, 1], [63, 11], [67, 24], [48, 20]]), INK.steel, { tone: 0.8, detail: ribs }).paint(limb(48, -6, 1.8, 48, -10, 1.4), INK.bronze, { tone: 1.2 });
    p.paint(curve([[24, 30], [24, 19], [36, 13], [58, 12], [71, 18], [72, 28], [56, 26], [40, 30]]), team, { tone: 0.8, detail: wraps }).paint(limb(26, 23, 1.6, 70, 19, 1.6), INK.rome, { tone: 0.9 });
    p.paint(ellipse(58, 20, 3.8, 4.2), INK.bronze, { tone: 1.2 }).paint(ellipse(58, 20, 1.8, 2.2), INK.rome, { tone: 1.2 });
    return;
  }
  // 둥근 노란 모자 아래 흰 천을 한 번 감았다
  p.paint(curve([[29, 22], [31, 9], [40, 2], [54, 1], [64, 8], [67, 20], [48, 18]]), team, { tone: 0.8, detail: ribs }).paint(ellipse(48, 1, 3, 2.6), INK.rome, { tone: 1 });
  p.paint(curve([[25, 29], [26, 20], [40, 15], [58, 14], [70, 18], [71, 26], [56, 25], [40, 28]]), INK.snow, { tone: 0.6, detail: wraps });
}
function cairo(p, team, general) {
  coif(p, -0.2);
  p.paint(curve([[29, 24], [32, 12], [42, 3], [48, general ? -8 : -3], [54, 3], [62, 12], [66, 24], [48, 20]]), general ? INK.bronze : INK.iron, { tone: 0.7, detail: ribs });
  p.paint(curve([[25, 31], [25, 20], [37, 14], [58, 13], [70, 18], [71, 28], [56, 27], [40, 31]]), team, { tone: 0.6, detail: wraps }).paint(curve([[28, 25], [18, 33], [13, 48], [20, 49], [27, 39], [33, 31]]), team, { tone: 0.2, detail: wraps });
  if (general) p.paint(curve([[56, 14], [53, 3], [58, -7], [65, -3], [66, 7], [62, 14]]), INK.snow, { tone: 0.9, detail: plume }).paint(ellipse(58, 19, 3.4, 3.8), INK.bronze, { tone: 1.3 });
}
function ilkhan(p, team, general) {
  // 귀 앞뒤로 고리지어 땋은 머리
  for (const [x, y] of [[29, 40], [33, 48]]) p.paint(ellipse(x, y, 4, 6), INK.hair, { tone: 0.5, detail: strand }).paint(ellipse(x, y, 1.6, 2.8), team, { tone: 0.4 });
  if (general) {
    p.paint(curve([[29, 24], [21, 36], [18, 52], [28, 56], [38, 50], [38, 32]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.4 : 0.2) });
    p.paint(curve([[28, 26], [31, 12], [41, 3], [48, -4], [55, 3], [65, 12], [69, 25], [48, 22]]), INK.steel, { tone: 0.7, detail: ribs });
    p.paint(limb(28, 25, 3.4, 69, 22, 3.4), INK.bronze, { tone: 0.9 });
    p.paint(curve([[44, 9], [34, 2], [22, 2], [12, 11], [9, 25], [16, 19], [26, 13], [38, 16]]), team, { tone: 0.9, detail: plume });
    return;
  }
  p.paint(curve([[31, 20], [34, 8], [44, 1], [49, -5], [54, 1], [62, 9], [65, 19], [48, 17]]), team, { tone: 0.7, detail: ribs }).paint(ellipse(49, -5, 2.6, 2.8), INK.rome, { tone: 1 });
  p.paint(curve([[25, 30], [24, 20], [38, 15], [58, 14], [72, 18], [72, 26], [56, 24], [40, 28]]), INK.hide, { tone: 0.6, detail: wool });
  p.paint(curve([[34, 14], [27, 4], [26, -6], [32, -3], [38, 6], [40, 13]]), INK.umber, { tone: 1, detail: plume });
}
function templar(p, team, general) {
  if (general) {
    bucket(p, INK.rome);
    p.paint(limb(28, 9, 2.2, 66, 7.6, 2.2), INK.rome, { tone: 1 });
    return;
  }
  coif(p);
  p.paint(shape([[29, 11], [64, 9], [68, 25], [48, 23], [28, 27]], { round: 0.6 }), INK.steel, { tone: 0.6 }).paint(shape([[31, 5], [61, 3], [65, 10], [29, 12]], { round: 0.6 }), INK.steel, { tone: 1.1 });
  p.paint(limb(48, 7, 2, 48, 21, 2), INK.rome, { tone: 1 }).paint(limb(38, 14, 2, 58, 13, 2), INK.rome, { tone: 1 }).paint(limb(28, 26, 2, 68, 23, 2), team, { tone: 0.8 });
}
function hospitaller(p, team, general) {
  if (general) {
    bucket(p, INK.snow);
    p.paint(curve([[52, 5], [42, -5], [28, -7], [15, 2], [10, 16], [19, 9], [31, 3], [44, 6]]), team, { tone: 1, detail: plume });
    return;
  }
  coif(p);
  kettle(p, INK.iron, INK.snow);
  p.paint(limb(33, 14, 1.8, 63, 12.6, 1.8), team, { tone: 1.2 });
}
function teutonic(p, team, general) {
  if (general) {
    // 통투구 양옆의 흰 날개
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 30], [48 + side * 29, 24], [48 + side * 36, 8], [48 + side * 32, 2], [48 + side * 24, 8], [48 + side * 17, 17]]), INK.snow, { tone: 0.8, detail: plume });
    bucket(p, INK.black);
    return;
  }
  coif(p, 0.1);
  p.paint(curve([[28, 26], [30, 12], [40, 3], [54, 2], [65, 10], [69, 24], [48, 22]]), INK.steel, { tone: 0.9, detail: ribs }).paint(limb(48, 5, 2, 48, 22, 2), INK.black, { tone: 0.8 }).paint(limb(28, 25, 2.2, 69, 22.4, 2.2), INK.black, { tone: 0.8 });
  p.paint(limb(60, 24, 2, 61, 37, 1.8), INK.steel, { tone: 0.6 });
}
function antioch(p, team, general) {
  if (general) {
    bucket(p, INK.bronze);
    p.paint(curve([[40, 9], [30, 1], [18, 3], [10, 14], [8, 27], [15, 21], [25, 13], [36, 15]]), team, { tone: 1, detail: plume });
    return;
  }
  coif(p);
  p.paint(curve([[27, 27], [30, 13], [40, 5], [48, 0], [56, 5], [67, 16], [69, 26], [48, 25]]), INK.iron, { tone: 0.6, detail: ribs }).paint(limb(28, 26, 2.8, 69, 24.6, 2.8), team, { tone: 1 }).paint(limb(62, 25, 2.2, 63, 38, 2), INK.iron, { tone: 1 });
  p.paint(limb(48, 0, 1.6, 48, -4, 1.4), INK.bronze, { tone: 1.2 });
}
function cilicia(p, team, general) {
  p.paint(curve([[31, 24], [23, 36], [22, 50], [30, 54], [37, 44], [40, 28]]), INK.hair, { tone: 0.4, detail: strand });
  if (general) {
    coif(p, 0.2);
    p.paint(curve([[29, 25], [33, 11], [43, 0], [49, -8], [55, 0], [64, 11], [68, 24], [48, 21]]), INK.bronze, { tone: 0.8, detail: ribs });
    p.paint(limb(28, 25, 3.4, 69, 22, 3.4), team, { tone: 1 }).paint(ellipse(57, 13, 3.4, 3.8), INK.rome, { tone: 1.2 }).paint(curve([[49, -9], [41, -14], [31, -11], [26, -2], [33, -5], [42, -6], [48, -5]]), team, { tone: 1, detail: plume });
    return;
  }
  p.paint(curve([[30, 22], [32, 8], [38, -4], [52, -6], [60, 4], [65, 20], [48, 18]]), team, { tone: 0.6, detail: ribs }).paint(curve([[52, -5], [64, -5], [71, 3], [70, 12], [64, 5], [57, 1]]), team, { tone: 0.2 }).paint(ellipse(69.6, 12, 3, 3.6), INK.bronze, { tone: 1.1 });
  p.paint(limb(28, 25, 4.4, 68, 22, 4.4), INK.umber, { tone: 0.7, detail: wool });
}
export const BAHRIYA = [[INK.bahri, bahri], [INK.cairo, cairo], [INK.ilkhan, ilkhan], [INK.templar, templar], [INK.hospitaller, hospitaller], [INK.teutonic, teutonic], [INK.antioch, antioch], [INK.cilicia, cilicia]];

// 무거운 돌 상자로 팔을 들어 올리는 큰 투석기. man은 끈을 당기는 군사를 그린다. (이슬람 쪽에서는 만자니크라 불렀다)
export const TREBUCHET = new Set([...BAHRIYA.map(([team]) => team), INK.frank, INK.crusader]);
export function trebuchet(p, team, man) {
  // 바닥의 틀과 버팀 다리
  p.paint(limb(36, 80, 2.8, 92, 80, 2.8), INK.umber, { tone: 0.5 }).paint(limb(44, 80, 2.4, 62, 34, 2.2), INK.leather, { tone: 0.8 }).paint(limb(84, 80, 2.4, 66, 34, 2.2), INK.leather, { tone: 0.4 }).paint(limb(53, 60, 1.8, 75, 60, 1.8), INK.umber, { tone: 0.9 });
  // 긴 팔과 돌을 담은 끈
  p.paint(limb(33, 9, 1.8, 78, 45, 2.8), INK.bamboo, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) }).paint(ellipse(64, 34, 3.8, 3.8), INK.iron, { tone: 1 });
  p.line(INK.cream, 3, 33, 9, 22, 24, 1.4).line(INK.cream, 2, 34, 11, 29, 27, 1.4).paint(curve([[20, 23], [31, 25], [29, 33], [22, 32]]), INK.leather, { tone: 0.4 }).paint(ellipse(25.6, 25, 4.8, 4.6), INK.stone, { tone: 1.1 });
  // 돌 상자와 진영의 천
  p.paint(shape([[69, 45], [89, 45], [87, 63], [71, 63]], { round: 0.5 }), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.4 : 0.1) }).paint(shape([[73, 48], [85, 48], [84, 58], [79, 61], [74, 58]], { round: 0.5 }), team, { tone: 0.8 }).paint(ellipse(79, 53, 2.6, 2.8), INK.bronze, { tone: 1.2 });
  p.place(0.7, -9, 25.6);
  man();
  p.place();
}
