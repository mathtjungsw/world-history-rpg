import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, body, cape, face, horse } from './unit-parts.js';

// 총과 대포를 쓰는 시대의 부대. 군복의 색과 모자는 나라마다 다르고, 자세한 모양은 게임용 각색이다.

const plume = (x, y) => (Math.floor(x + y) % 4 === 0 ? -1 : 0.2);
const wrap = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.1);

// facing: 가슴과 소매의 색, belt: 가슴에 엇갈려 멘 띠, pants: 바지, plume: 모자 깃털
const DRESS = new Map([
  [INK.france, { facing: INK.cream, belt: INK.snow, pants: INK.cream, plume: INK.rome }],
  [INK.britain, { facing: INK.snow, belt: INK.snow, pants: INK.hide, plume: INK.snow }],
  [INK.austria, { facing: INK.rome, belt: INK.black, pants: INK.austria, plume: INK.bronze }],
  [INK.russia, { facing: INK.rome, belt: INK.snow, pants: INK.snow, plume: INK.black }],
  [INK.prussia, { facing: INK.rome, belt: INK.snow, pants: INK.hide, plume: INK.black }],
  [INK.sardinia, { facing: INK.snow, belt: INK.snow, pants: INK.cream, plume: INK.sardinia }],
  [INK.royalist, { facing: INK.leather, belt: INK.leather, pants: INK.hide, plume: INK.snow, hat: roundHat }],
  [INK.spain, { facing: INK.bronze, belt: INK.snow, pants: INK.cream, plume: INK.rome, hat: bicorne }],
  [INK.allied, { facing: INK.cream, belt: INK.snow, pants: INK.hide, plume: INK.leaf }],
  [INK.mamluk, { robe: true, hat: turban }],
  [INK.ottoman, { robe: true, hat: fez }],
  [INK.mysore, { robe: true, hat: turban }],
  [INK.maratha, { robe: true, hat: turban }],
  // 19세기 중반의 인도. 영국군은 돌빛 옷에 천을 씌운 군모를 쓰고 목 뒤에 가리개를 늘어뜨렸다
  [INK.jhansi, { robe: true, hat: safa }],
  [INK.orchha, { robe: true, hat: turban }],
  [INK.sindhia, { robe: true, hat: safa }],
  [INK.raj, { facing: INK.raj, belt: INK.leather, pants: INK.raj, plume: INK.rome, hat: havelock, cocked: havelock }],
  [INK.denmark, { facing: INK.rome, belt: INK.leather, pants: INK.hide, plume: INK.rome, hat: roundHat }],
  // 18세기 아메리카. 샤코가 나오기 전이라 챙을 세 쪽으로 접어 올린 삼각모를 쓴다.
  [INK.continental, { facing: INK.cream, belt: INK.snow, pants: INK.cream, plume: INK.leaf, hat: tricorn, cocked: tricorn }],
  [INK.crown, { facing: INK.snow, belt: INK.snow, pants: INK.snow, plume: INK.snow, hat: grenadier, cocked: tricorn }],
  [INK.hessian, { facing: INK.qin, belt: INK.snow, pants: INK.cream, plume: INK.rome, hat: mitre, cocked: tricorn }],
  [INK.loyalist, { facing: INK.black, belt: INK.leather, pants: INK.snow, plume: INK.black, hat: lightCap, cocked: tricorn }],
  [INK.newfrance, { facing: INK.france, belt: INK.leather, pants: INK.newfrance, plume: INK.snow, hat: tricorn, cocked: tricorn }],
  // 남아메리카의 독립군. 노란 깃과 붉은 장식의 푸른 군복에 밀짚모자를 썼다. 해방자의 부대에는 모자도 신도 모자랐다
  [INK.colombia, { facing: INK.yellow, belt: INK.leather, pants: INK.snow, plume: INK.rome, hat: straw }],
  // 18세기 후반의 러시아와 폴란드. 포툠킨의 털 볏 군모와 붉은 바지, 폴란드의 네모난 모자
  [INK.catherine, { facing: INK.rome, belt: INK.snow, pants: INK.rome, plume: INK.snow, hat: casque, cocked: tricorn }],
  [INK.poland, { facing: INK.snow, belt: INK.leather, pants: INK.pompey, plume: INK.snow, hat: konfederatka, cocked: konfederatka }],
  [INK.nations, { shirt: true, facing: INK.cream, belt: INK.snow, pants: INK.leather, hat: feathers, cocked: feathers }],
]);
const COMMON = DRESS.get(INK.france);
const dressOf = (team) => DRESS.get(team) ?? COMMON;

export const MODERN = new Set(DRESS.keys());

// ---- 모자

// 앞뒤로 긴 이각모. 장군과 참모가 쓴다.
export function bicorne(p, team, general) {
  p.paint(curve([[27, 26], [27, 38], [32, 45], [37, 40], [38, 27]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[14, 27], [22, 14], [38, 5], [54, 4], [70, 12], [84, 25], [66, 24], [48, 22], [30, 25]]), INK.black, { tone: 0.8 });
  p.line(general ? INK.bronze : INK.black, 4, 20, 25, 48, 21, 2).line(general ? INK.bronze : INK.black, 4, 48, 21, 78, 24, 2);
  p.paint(ellipse(60, 14, 4.6, 4.6), team, { tone: 0.8 }).paint(ellipse(60, 14, 2, 2), INK.snow, { tone: 0.6 });
  if (general) p.paint(curve([[40, 6], [32, -3], [44, -5], [58, -3], [54, 5]]), dressOf(team).plume ?? team, { tone: 0.7, detail: plume });
}

// 가죽으로 만든 원통 모자 샤코
function shako(p, team, general) {
  if (general) return bicorne(p, team, general);
  p.paint(curve([[27, 26], [28, 38], [32, 44], [37, 38], [38, 27]]), INK.hair, { tone: 0.4 });
  p.paint(limb(46, 7, 3.4, 46, 1, 3.8), dressOf(team).plume, { tone: 0.6, detail: plume });
  p.paint(shape([[29, 26], [26, 9], [65, 9], [64, 26]], { round: 0.7 }), INK.black, { tone: 0.8 });
  p.paint(limb(27, 11, 2, 65, 11, 2), team, { tone: 0.8 }).paint(limb(30, 26, 2.4, 72, 27, 2.2), INK.black, { tone: 1.6 });
  p.paint(ellipse(55, 18, 4.6, 5), INK.bronze, { tone: 0.9 });
  return p;
}

// 왕당파의 챙 넓은 둥근 모자와 흰 리본
function roundHat(p, team, general) {
  p.paint(curve([[27, 26], [26, 40], [31, 48], [37, 42], [38, 27]]), INK.leather, { tone: 0.4 });
  p.paint(ellipse(47, 25, 28, 5), INK.black, { tone: 0.9 }).paint(ellipse(47, 17, 16, 13), INK.black, { clip: (x, y) => y < 25, tone: 0.7 });
  p.paint(limb(32, 21, 2.2, 62, 21, 2.2), team, { tone: 0.8 }).paint(ellipse(60, 18, 4, 4), INK.snow, { tone: 0.8 });
  if (general) p.paint(curve([[34, 14], [24, 4], [12, 8], [20, 14], [30, 20]]), INK.snow, { tone: 0.6, detail: plume });
}

// 초원 사람들이 쓰는 챙 넓은 밀짚모자. 장군은 이각모를 쓴다.
function straw(p, team, general) {
  if (general) return bicorne(p, team, general);
  p.paint(curve([[27, 26], [27, 38], [32, 45], [37, 40], [38, 27]]), INK.hair, { tone: 0.4 });
  p.paint(ellipse(47, 16, 15, 12), INK.sand, { clip: (x, y) => y < 25, tone: 1.2, detail: wrap });
  p.paint(ellipse(47, 24, 28, 5.4), INK.sand, { tone: 1.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0) });
  p.paint(limb(33, 21, 2.2, 61, 21, 2.2), team, { tone: 0.8 }).paint(ellipse(58, 19, 3.4, 3.4), INK.rome, { tone: 0.9 });
  return p;
}

// 맘루크의 큰 두건
function turban(p, team, general) {
  p.paint(ellipse(47, 9, 10, 8), INK.rome, { tone: 0.4 });
  p.paint(ellipse(47, 20, 22, 11), INK.cream, { tone: 0.5, detail: wrap });
  p.paint(limb(28, 25, 2.6, 67, 24, 2.6), team, { tone: 0.6 });
  p.paint(curve([[52, 45], [62, 42], [62, 52], [54, 57], [47, 51]]), INK.hair, { tone: 0.4 });
  if (general) p.paint(ellipse(58, 16, 4, 4.4), INK.bronze, { tone: 1 }).paint(curve([[56, 12], [54, 0], [60, -6], [64, 2], [61, 12]]), INK.snow, { tone: 0.6, detail: plume });
}

// 오스만의 붉은 모자에 두른 흰 천
function fez(p, team, general) {
  p.paint(shape([[33, 18], [36, 0], [58, 0], [62, 18]], { round: 0.6 }), INK.rome, { tone: 0.6 }).paint(curve([[36, 2], [26, 6], [22, 20], [28, 18], [32, 10]]), INK.black, { tone: 0.8 });
  p.paint(limb(28, 22, 5, 67, 21, 5), general ? INK.bronze : INK.snow, { tone: 0.5, detail: wrap });
  p.line(INK.hair, 0, 53, 41, 63, 40, 2);
  if (general) p.paint(ellipse(58, 20, 3.6, 3.6), INK.rome, { tone: 0.9 });
}

// 진영 색으로 겹겹이 감고 끝을 어깨로 늘어뜨린 인도의 터번
function safa(p, team, general) {
  p.paint(curve([[29, 24], [20, 32], [17, 46], [21, 60], [28, 55], [29, 42], [36, 30]]), team, { tone: 0, detail: wrap });
  p.paint(curve([[26, 28], [22, 17], [30, 7], [46, 3], [62, 6], [71, 16], [71, 26], [58, 24], [43, 27]]), team, { tone: 0.8, detail: (x, y) => (Math.floor(y + Math.abs(x - 52) * 0.5) % 6 === 0 ? -1.6 : 0.2) });
  p.paint(limb(28, 26, 2, 69, 23, 2), INK.bronze, { tone: 0.8 });
  p.paint(curve([[56, 40], [64, 39], [67, 42], [62, 43], [56, 43]]), INK.hair, { tone: 0.3 });
  if (general) p.paint(ellipse(60, 15, 4, 4.4), INK.bronze, { tone: 1.1 }).paint(ellipse(60, 15, 1.9, 2.2), INK.leaf, { tone: 1 }).paint(curve([[58, 11], [55, 0], [60, -9], [65, 0], [63, 11]]), INK.snow, { tone: 0.7, detail: plume });
}

// 흰 천을 씌우고 목 뒤에 볕 가리개를 늘어뜨린 군모. 장군은 챙이 둥근 볕 가림 헬멧을 쓴다.
function havelock(p, team, general) {
  p.paint(curve([[30, 24], [22, 34], [20, 50], [27, 55], [36, 50], [39, 30]]), INK.cream, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.1) });
  p.paint(curve([[36, 40], [41, 43], [43, 48], [38, 47]]), INK.ginger, { tone: 0.2 });
  if (general) {
    p.paint(ellipse(48, 16, 19, 15), INK.cream, { clip: (x, y) => y < 26, tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(ellipse(49, 26, 27, 4.4), INK.cream, { tone: 1.3 }).paint(limb(30, 22, 2.2, 67, 22, 2.2), INK.rome, { tone: 0.6 }).paint(ellipse(48, 0, 2.8, 3), INK.bronze, { tone: 1 });
    return;
  }
  p.paint(curve([[29, 27], [27, 13], [36, 7], [60, 7], [68, 13], [67, 26], [48, 24]]), INK.cream, { tone: 0.8, detail: (x) => (Math.floor(x) % 10 === 0 ? -0.8 : 0.1) });
  p.paint(limb(30, 25, 2.2, 66, 24, 2.2), team, { tone: -0.4 }).paint(limb(57, 27, 2.2, 74, 29, 2), INK.black, { tone: 1.2 }).paint(ellipse(57, 16, 3.4, 3.6), INK.bronze, { tone: 0.8 });
}

// 술을 늘어뜨린 놋쇠 투구. 기병이 쓴다.
function crested(p, team, general) {
  p.paint(curve([[44, 1], [30, 0], [18, 12], [12, 32], [16, 48], [24, 40], [28, 22], [44, 10]]), general ? team : INK.hair, { tone: 0.5, detail: plume });
  p.paint(curve([[28, 27], [28, 41], [33, 47], [38, 40], [40, 28]]), INK.bronze, { tone: 0.1 });
  p.paint(ellipse(47, 24, 19.5, 17), INK.bronze, { clip: (x, y) => y < 27, tone: 0.6 }).paint(limb(29, 27, 2.6, 70, 27, 2.4), INK.black, { tone: 1 });
  p.paint(limb(34, 7, 2.6, 60, 6, 2.6), INK.bronze, { tone: 1 }).paint(limb(29, 22, 2, 66, 21, 2), INK.leather, { tone: 0.6 });
}

// 챙을 세 쪽으로 접어 올린 삼각모. 뒤로 묶은 머리에는 리본을 맨다.
export function tricorn(p, team, general) {
  p.paint(curve([[28, 27], [28, 38], [32, 44], [37, 38], [38, 28]]), INK.hair, { tone: 0.5 });
  p.paint(limb(27, 38, 3.4, 19, 50, 2.4), INK.hair, { tone: 0.6 }).paint(ellipse(26, 39, 3.4, 3), team, { tone: 0.6 });
  p.paint(ellipse(47, 16, 17, 12), INK.black, { tone: 0.6 });
  p.paint(shape([[9, 13], [30, 9], [47, 13], [61, 27], [44, 27], [28, 27], [17, 22]], { round: 0.35 }), INK.black, { tone: 1.1 });
  p.paint(shape([[61, 27], [58, 14], [70, 8], [87, 12], [80, 21], [71, 26]], { round: 0.35 }), INK.black, { tone: 1.6 });
  const lace = general ? INK.bronze : INK.snow;
  p.line(lace, 4, 11, 13, 31, 10, 2).line(lace, 4, 31, 10, 47, 14, 2).line(lace, 4, 47, 14, 59, 25, 2).line(lace, 3, 61, 14, 71, 9, 2).line(lace, 3, 71, 9, 85, 12, 2);
  p.paint(ellipse(38, 17, 4.4, 4.4), dressOf(team).plume ?? team, { tone: 0.8 }).paint(ellipse(38, 17, 1.8, 1.8), INK.snow, { tone: 0.8 });
  if (general) p.paint(curve([[36, 14], [28, 3], [33, -6], [43, -4], [44, 8]]), dressOf(team).plume ?? team, { tone: 0.8, detail: plume });
}

// 영국 척탄병의 높은 곰털 모자
function grenadier(p, team, general) {
  if (general) return tricorn(p, team, general);
  p.paint(limb(28, 34, 3.4, 20, 48, 2.4), INK.hair, { tone: 0.6 });
  p.paint(curve([[28, 27], [25, 10], [33, -5], [48, -9], [61, -4], [67, 10], [66, 26], [48, 23]]), INK.black, { tone: 0.9, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1 : 0.4) });
  p.paint(curve([[46, 23], [47, 10], [56, 6], [64, 11], [65, 23], [56, 21]]), INK.silver, { tone: 0.9 }).paint(ellipse(56, 15, 3, 3.6), team, { tone: 0.6 });
  p.paint(curve([[28, 4], [22, 8], [20, 18], [25, 17], [30, 10]]), INK.snow, { tone: 0.6 });
  return p;
}

// 헤센 척탄병의 놋쇠 고깔모자
function mitre(p, team, general) {
  if (general) return tricorn(p, team, general);
  p.paint(limb(28, 34, 3.4, 18, 52, 2.2), INK.hair, { tone: 0.6 });
  p.paint(curve([[29, 27], [31, 10], [44, -6], [51, -8], [48, 8], [46, 26]]), INK.rome, { tone: 0.2 });
  p.paint(shape([[34, 26], [38, 8], [52, -9], [63, 8], [68, 25], [50, 23]], { round: 0.6 }), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 7 === 0 ? 1.2 : 0) });
  p.paint(ellipse(53, 13, 5, 6), INK.bronze, { tone: 1.6 }).paint(ellipse(53, 13, 2, 3), INK.rome, { tone: 0.8 }).paint(ellipse(52, -9, 3.6, 3.6), INK.snow, { tone: 0.7 });
  return p;
}

// 왕당파 경보병의 가죽 모자. 이마 위에 깃을 세웠다.
function lightCap(p, team, general) {
  if (general) return tricorn(p, team, general);
  p.paint(curve([[28, 27], [27, 39], [32, 45], [37, 39], [39, 28]]), INK.leather, { tone: 0.4 });
  p.paint(ellipse(47, 22, 20, 15), INK.black, { clip: (x, y) => y < 27, tone: 0.8 }).paint(limb(30, 26, 2.2, 74, 27, 2), INK.black, { tone: 1.4 });
  p.paint(curve([[30, 15], [34, 4], [47, -2], [61, 2], [66, 12], [56, 9], [44, 9]]), INK.black, { tone: 1, detail: plume });
  p.paint(limb(31, 20, 2, 65, 19, 2), team, { tone: 0.9 }).paint(shape([[53, 24], [51, 13], [57, 10], [63, 13], [61, 24]], { round: 0.6 }), INK.silver, { tone: 0.8 });
  p.paint(curve([[28, 20], [20, 8], [21, -2], [27, 4], [32, 14]]), team, { tone: 0.6, detail: plume });
  return p;
}

// 포툠킨의 군모. 옆으로 가로지른 흰 털 볏과 이마의 놋쇠 판
function casque(p, team, general) {
  if (general) return tricorn(p, team, general);
  p.paint(curve([[28, 27], [27, 39], [32, 45], [37, 39], [39, 28]]), INK.hair, { tone: 0.4 });
  p.paint(ellipse(47, 22, 20, 15), INK.black, { clip: (x, y) => y < 27, tone: 0.9 });
  p.paint(curve([[22, 20], [24, 4], [36, -3], [50, -5], [64, -1], [72, 9], [71, 17], [60, 8], [46, 5], [32, 9]]), INK.snow, { tone: 0.6, detail: plume });
  p.paint(shape([[49, 24], [49, 13], [58, 10], [66, 14], [66, 24]], { round: 0.5 }), INK.bronze, { tone: 1 }).paint(limb(29, 26, 2.2, 69, 26, 2.2), team, { tone: 0.8 });
  p.paint(limb(29, 27, 1.8, 20, 41, 2.4), team, { tone: 0.3 });
  return p;
}

// 폴란드의 네모난 모자. 털 테를 두르고 흰 깃을 꽂는다.
function konfederatka(p, team, general) {
  p.paint(curve([[28, 27], [27, 39], [32, 45], [37, 39], [39, 28]]), INK.hair, { tone: 0.4 });
  p.paint(shape([[30, 18], [21, 4], [46, -2], [73, 2], [66, 17]], { round: 0.25 }), team, { tone: 0.7, detail: (x) => (Math.floor(x) === 48 ? -1.4 : 0) });
  p.paint(curve([[27, 28], [27, 15], [47, 11], [68, 14], [69, 26], [48, 23]]), general ? INK.ginger : INK.black, { tone: 0.8, detail: plume });
  p.paint(curve([[60, 13], [62, -1], [69, -5], [71, 5], [66, 14]]), INK.snow, { tone: 0.7, detail: plume });
  if (general) p.paint(ellipse(59, 17, 3.4, 3.4), INK.bronze, { tone: 1.2 });
  return p;
}

// 하우데노사우니의 깃 모자. 전사는 깃 하나, 추장은 깃 셋과 은띠를 두른다.
function feathers(p, team, general) {
  p.paint(curve([[30, 24], [25, 36], [24, 50], [31, 53], [37, 42], [40, 26]]), INK.hair, { tone: 0.5 });
  const quill = (x, y, lean) => p.paint(curve([[x - 3, y], [x - 6 + lean, y - 14], [x + lean * 1.5, y - 27], [x + 5 + lean, y - 14], [x + 3, y]]), INK.snow, { tone: 0.6, detail: (px, py) => (py < y - 20 ? -2.4 : Math.floor(px + py) % 5 === 0 ? -0.8 : 0.2) });
  if (general) {
    quill(38, 12, -8); quill(56, 11, 7); quill(47, 9, 0);
    p.paint(ellipse(47, 20, 20, 12), INK.leather, { clip: (x, y) => y < 25, tone: 0.4, detail: plume });
    p.paint(limb(28, 24, 3, 67, 22, 3), INK.silver, { tone: 1 }).paint(ellipse(56, 22, 3, 3), team, { tone: 0.8 });
  } else {
    p.paint(ellipse(46, 24, 19.5, 15), INK.hair, { clip: (x, y) => y < 27 - (x - 46) * 0.1 || x < 33, tone: 0.5 });
    quill(36, 14, -9);
    p.paint(limb(29, 23, 2.6, 65, 20, 2.6), team, { tone: 0.9 }).paint(ellipse(37, 15, 3.6, 3.6), INK.silver, { tone: 1 });
  }
  p.paint(ellipse(35, 40, 2.4, 2.4), INK.silver, { tone: 1.2 });
}

export const modernHat = (p, team, general) => (dressOf(team).hat ?? shako)(p, team, general);

// ---- 군복

function trousers(p, { pants = INK.cream, robe, shirt }, team) {
  if (shirt) {
    // 무릎까지 오는 각반과 사슴 가죽신
    p.paint(limb(40, 68, 5.2, 39, 80, 4.6), INK.qin, { tone: 0.5 }).paint(limb(56, 68, 5.2, 57, 80, 4.6), INK.qin, { tone: 0.8 });
    for (const x of [39, 57]) p.paint(limb(x - 4, 74, 1.6, x + 4, 74, 1.6), team, { tone: 0.9 }).paint(ellipse(x + 2, 83, 7, 3.4), INK.leather, { tone: 0.8 });
    return;
  }
  if (robe) {
    p.paint(curve([[32, 66], [48, 68], [48, 80], [36, 82], [28, 76]]), INK.cream, { tone: -0.2 }).paint(curve([[48, 68], [64, 66], [68, 76], [60, 82], [48, 80]]), INK.cream, { tone: 0.1 });
    p.paint(ellipse(40, 83, 7.5, 3.6), team).paint(ellipse(59, 83, 7.5, 3.6), team, { tone: 0.4 });
    return;
  }
  p.paint(limb(40, 68, 5.6, 39, 76, 4.8), pants, { tone: -0.3 }).paint(limb(56, 68, 5.6, 57, 76, 4.8), pants, { tone: 0.2 });
  p.paint(limb(39, 76, 5, 39, 81, 4.6), INK.black, { tone: 0.4 }).paint(limb(57, 76, 5, 57, 81, 4.6), INK.black, { tone: 0.7 });
  p.paint(ellipse(41, 83, 7.5, 3.6), INK.black).paint(ellipse(59, 83, 7.5, 3.6), INK.black, { tone: 0.4 });
}

// 제비 꼬리처럼 갈라진 옷자락과 두 줄 단추의 군복. 병사는 흰 띠를 가슴에 엇갈려 멘다.
function coat(p, team, general, straps = true) {
  const dress = dressOf(team);
  if (dress.shirt) {
    // 길게 입은 셔츠와 어깨에 멘 조가비 구슬 띠
    p.paint(curve([[36, 47], [60, 47], [64, 58], [67, 75], [56, 73], [48, 75], [40, 73], [29, 75], [32, 58]]), general ? team : INK.cream, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0) });
    p.paint(limb(37, 49, 3, 60, 65, 3), general ? INK.snow : team, { tone: 0.7, detail: (x, y) => (Math.floor((x + y) / 4) % 2 ? -1.8 : 0.4) });
    p.paint(limb(33, 65, 2.8, 63, 65, 2.8), INK.rome, { tone: 0.5, detail: wrap });
    if (general) p.paint(ellipse(49, 54, 4.6, 3.6), INK.silver, { tone: 1.1 });
    return;
  }
  if (dress.robe) {
    p.paint(curve([[36, 47], [60, 47], [64, 58], [66, 74], [56, 71], [48, 73], [40, 71], [28, 74], [32, 58]]), team, { detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
    p.paint(shape([[42, 47], [48, 62], [54, 47]], { round: 0.3 }), INK.cream, { tone: 0.3 });
    p.paint(limb(33, 64, 4, 63, 64, 4), general ? INK.bronze : INK.rome, { tone: 0.5, detail: wrap });
    return;
  }
  p.paint(curve([[34, 62], [26, 72], [24, 80], [33, 78], [40, 70]]), team, { tone: -0.5 });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 69], [34, 69], [32, 57]]), team);
  p.paint(curve([[43, 48], [55, 48], [57, 58], [53, 68], [43, 68], [40, 58]]), dress.facing, { tone: 0.3 });
  for (const y of [53, 58, 63]) p.dot(INK.bronze, 4, 42, y, 2, 2).dot(INK.bronze, 4, 54, y, 2, 2);
  if (general) {
    p.paint(limb(37, 50, 2.6, 60, 65, 2.6), dress.plume, { tone: 0.8 });
    for (const x of [35, 62]) p.paint(ellipse(x, 49, 6, 3.4), INK.bronze, { tone: 1 }).line(INK.bronze, 2, x - 4, 52, x + 4, 52, 2);
    for(const x of [35,62]) for(const dx of [-3,0,3]) p.line(INK.bronze,3,x+dx,52,x+dx,56);
  } else if (straps) {
    p.paint(limb(37, 49, 1.9, 59, 66, 1.9), dress.belt, { tone: 0.6 }).paint(limb(59, 49, 1.9, 37, 66, 1.9), dress.belt, { tone: 0.8 });
    p.paint(ellipse(48, 57.5, 3, 3), INK.bronze, { tone: 0.8 });
  }
  p.paint(limb(38, 47, 3, 58, 47, 3), dress.facing, { tone: 0.6 });
}

function sleeve(p, team, from, to) {
  arm(p, team, from, to);
  const dress = dressOf(team);
  if (!dress.robe && !dress.shirt) {
    const at = (k) => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
    p.paint(limb(...at(0.68), 5, ...at(0.78), 4.9), dress.facing, { tone: 0.6 });
  }
}

const dressed = (p, team, general) => {
  if (general) cape(p, team);
  trousers(p, dressOf(team), team);
  coat(p, team, general);
};

// ---- 병과

// 총검을 꽂고 앞으로 찌르는 보병. 맘루크와 오스만의 보병은 휜 칼을 든다.
export function infantry(p, team, general) {
  dressed(p, team, general);
  if (dressOf(team).robe) {
    p.paint(ellipse(29, 61, 12, 12), INK.bronze).paint(ellipse(29, 61, 9, 9), team, { tone: 0.5 }).paint(ellipse(29, 61, 3.4, 3.4), INK.bronze, { tone: 1 });
    face(p);
    modernHat(p, team, general);
    p.paint(curve([[74, 54], [84, 42], [89, 26], [86, 12], [94, 24], [94, 42], [80, 58]]), INK.steel, { tone: 0.8 }).paint(limb(72, 52, 2, 81, 58, 2), INK.bronze, { tone: 0.8 });
    arm(p, team, [62, 53], [75, 58]);
    return;
  }
  if (dressOf(team).shirt) {
    face(p);
    modernHat(p, team, general);
    // 끝이 둥근 나무 곤봉
    p.paint(curve([[70, 60], [80, 44], [85, 28], [80, 18], [88, 20], [91, 30], [85, 48], [74, 63]]), INK.horse, { tone: 0.8 }).paint(ellipse(82, 17, 6.4, 6.4), INK.horse, { tone: 1.1 }).paint(ellipse(82, 17, 2, 2), INK.silver, { tone: 1 });
    arm(p, team, [62, 53], [75, 58]);
    return;
  }
  // 등에 멘 배낭
  if (!general) p.paint(shape([[20, 46], [35, 46], [36, 63], [21, 64]], { round: 0.7 }), INK.horse, { tone: 0.3 }).paint(limb(20, 44, 3.4, 35, 44, 3.4), INK.hide, { tone: 0.6 });
  face(p);
  modernHat(p, team, general);
  if (general) {
    p.paint(limb(76, 56, 1.8, 90, 16, 1.4), INK.steel, { tone: 1 }).paint(ellipse(75, 58, 4.6, 3), INK.bronze, { tone: 1 });
    sleeve(p, team, [62, 53], [74, 60]);
    return;
  }
  p.paint(limb(24, 74, 4, 40, 67, 3), INK.leather, { tone: 0.7 }).paint(limb(38, 68, 2.6, 78, 50, 2.2), INK.leather, { tone: 0.9 }).paint(limb(56, 59, 1.4, 84, 46, 1.4), INK.iron, { tone: 0.8 });
  p.paint(shape([[97, 38], [86, 48], [83, 45]], { round: 0.6 }), INK.steel, { tone: 1 });
  sleeve(p, team, [38, 54], [42, 66]);
  sleeve(p, team, [62, 53], [70, 55]);
}

const smoke = (p, x, y) => {
  p.paint(ellipse(x, y, 5, 4), INK.snow, { tone: 0.2 }).paint(ellipse(x + 3, y - 6, 4, 3.4), INK.snow, { tone: 0.6 });
};

// 어깨에 총을 대고 쏘는 총병
export function musket(p, team, general) {
  dressed(p, team, general);
  p.paint(ellipse(34, 67, 5.6, 5), INK.black, { tone: 0.9 }).paint(ellipse(34, 66, 2, 2), INK.bronze, { tone: 1 });
  sleeve(p, team, [38, 53], [60, 54]);
  face(p);
  modernHat(p, team, general);
  smoke(p, 90, 42);
  p.paint(limb(55, 54, 4, 68, 49, 2.8), INK.leather, { tone: 0.8 }).paint(limb(66, 50, 2.2, 82, 45, 2), INK.leather, { tone: 0.6 }).paint(limb(64, 48, 1.6, 88, 41, 1.5), INK.iron, { tone: 0.9 });
  p.paint(ellipse(66, 46, 2.4, 2.2), INK.dawn, { tone: 2.4 });
  sleeve(p, team, [61, 54], [74, 51]);
}

// 바퀴 달린 대포. (x, y)는 바퀴 가운데다.
export function gun(p, x, y, size = 1, rise = 0, wood = INK.leather) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(limb(...at(-26, 13), 3 * size, ...at(4, -4), 4 * size), wood, { tone: 0.5 });
  p.paint(limb(...at(-9, -7), 6.4 * size, ...at(26, -13 - rise), 4.4 * size), INK.bronze, { tone: 0.6 });
  p.paint(limb(...at(24, -17 - rise), 2 * size, ...at(26, -8 - rise), 2 * size), INK.bronze, { tone: 1 }).paint(ellipse(...at(-16, -5), 2.8 * size, 2.8 * size), INK.bronze, { tone: 0.9 });
  p.paint(ellipse(x, y, 14 * size, 14 * size), wood, { tone: 0.7 }).paint(ellipse(x, y, 10.6 * size, 10.6 * size), INK.black, { tone: -0.6 });
  for (let i = 0; i < 4; i += 1) {
    const [dx, dy] = [Math.cos(i * 0.785 + 0.2) * 11, Math.sin(i * 0.785 + 0.2) * 11];
    p.paint(limb(...at(-dx, -dy), 1.3 * size, ...at(dx, dy), 1.3 * size), wood, { tone: 0.9, edge: false });
  }
  p.paint(ellipse(x, y, 3.2 * size, 3.2 * size), INK.iron, { tone: 0.8 });
}

// 대포 곁에서 화약 심지를 든 포병. draw는 사람을 그리는 함수다.
export function crew(p, draw) {
  p.place(0.8, -10, 14);
  draw();
  p.place();
  gun(p, 64, 70);
}

export function cannon(p, team, general) {
  crew(p, () => {
    dressed(p, team, general);
    face(p);
    modernHat(p, team, general);
    p.paint(limb(76, 72, 1.6, 86, 0, 1.6), INK.leather, { tone: 0.9 }).paint(ellipse(86, -2, 4.6, 5), INK.cream, { tone: 0.4 });
    sleeve(p, team, [62, 53], [79, 52]);
  });
}

export function cavalry(p, team, general) {
  const { robe } = dressOf(team);
  horse(p, team, general ? INK.snow : robe ? INK.ginger : INK.horse, { mane: general ? INK.silver : INK.hair });
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  coat(p, team, general);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), dressOf(team).pants ?? INK.cream).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.5 });
  p.place(0.74, 5, 0);
  face(p);
  if ((team === INK.russia || team === INK.catherine) && !general) furCap(p, team);
  else if (robe || general || team === INK.colombia || team === INK.raj || team === INK.poland) modernHat(p, team, general);
  else crested(p, team, false);
  p.place();
  if ([INK.russia, INK.colombia, INK.catherine, INK.poland].includes(team) && !general) {
    // 코사크와 야네로, 폴란드 창기병의 긴 창
    p.paint(limb(24, 58, 1.7, 88, 17, 1.6), INK.leather, { tone: 0.9 }).paint(shape([[96, 11], [90, 20], [85, 18], [88, 12]], { round: 0.8 }), INK.steel, { tone: 0.8 });
  } else {
    p.paint(curve([[59, 43], [71, 32], [78, 18], [78, 5], [82, 17], [77, 34], [62, 46]]), INK.steel, { tone: 0.9 }).paint(limb(55, 41, 2, 64, 47, 2), INK.bronze, { tone: 1 });
  }
  arm(p.place(0.74, 5, 0), team, [58, 53], [72, 60]);
  p.place();
}

// 코사크의 털모자
function furCap(p, team) {
  p.paint(curve([[52, 45], [62, 41], [63, 53], [55, 60], [47, 52]]), INK.ginger, { tone: 0.3, detail: plume });
  p.paint(curve([[30, 27], [28, 12], [38, 2], [56, 2], [66, 12], [66, 27], [48, 24]]), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1 : 0.4) });
  p.paint(curve([[36, 6], [24, 10], [20, 24], [27, 22], [32, 14]]), team, { tone: 0.8 });
}

// 지도와 망원경을 든 참모
export function strategist(p, team, general) {
  if (general) cape(p, team);
  trousers(p, dressOf(team), team);
  coat(p, team, general, false);
  arm(p, team, [36, 54], [30, 65]);
  p.paint(shape([[14, 58], [34, 54], [40, 72], [20, 78]], { round: 0.2 }), INK.cream, { tone: 0.6 });
  p.line(INK.water, 3, 18, 64, 34, 60, 2).line(INK.rome, 3, 22, 73, 36, 66, 1).line(INK.leaf, 3, 25, 60, 29, 74, 1);
  face(p);
  if (dressOf(team).robe) modernHat(p, team, general);
  else (dressOf(team).cocked ?? bicorne)(p, team, general);
  p.paint(limb(66, 37, 2.6, 76, 34, 3.2), INK.bronze, { tone: 0.8 }).paint(limb(75, 34, 3.6, 90, 29, 4.2), INK.black, { tone: 0.9 }).paint(ellipse(91, 29, 2.4, 4.4, 18), INK.water, { tone: 1.6 });
  sleeve(p, team, [61, 54], [77, 40]);
}

// 앞치마를 두르고 붕대와 의료 상자를 든 군의관
export function healer(p, team, general) {
  trousers(p, dressOf(team), team);
  coat(p, team, general, false);
  p.paint(curve([[41, 50], [56, 50], [62, 62], [63, 79], [48, 81], [34, 79], [35, 62]]), INK.cream, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.9 : 0) });
  p.paint(limb(34, 63, 1.8, 62, 63, 1.8), INK.leather, { tone: 0.6 });
  arm(p, team, [37, 54], [26, 65]);
  p.paint(shape([[11, 66], [35, 64], [36, 80], [12, 82]], { round: 0.5 }), INK.leather, { tone: 0.6 }).paint(limb(18, 65, 1.6, 28, 64, 1.6), INK.bronze, { tone: 0.8 }).dot(INK.bronze, 4, 22, 70, 4, 4);
  face(p);
  if (dressOf(team).robe) modernHat(p, team, general);
  else {
    p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 34, tone: 0.4 });
    p.paint(limb(30, 21, 3, 65, 19, 3), general ? INK.bronze : team, { tone: 0.8 });
  }
  // 길게 풀린 붕대
  p.paint(curve([[78, 54], [88, 48], [92, 60], [86, 74], [82, 72], [86, 60], [80, 58]]), INK.snow, { tone: 0.6 }).paint(ellipse(77, 53, 6, 5.4), INK.snow, { tone: 0.9 }).dot(INK.snow, 1, 75, 52, 4, 2);
  arm(p, team, [62, 54], [74, 60]);
}
