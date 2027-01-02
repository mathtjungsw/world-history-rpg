import { INK } from './palette.js';
import { crew, squareBeard, sunned, tassels, tresses } from './units-ashur.js';
import { dha, spire } from './units-bayinnaung.js';
import { bronzed, flowered, lobe, phkak, torso as khmerTorso, tusker } from './units-khmer.js';
import { tocapu, weathered } from './units-inca.js';
import { barbs, chimalli, earspool, macuahuitl, plume, shanks } from './units-aztec.js';
import { deep, mudcloth, quilted } from './units-mande.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { burgonet } from './units-charles5.js';
import { gun } from './units-modern.js';
import { arm, body, cape, drawnBow, face, horse, legs, scales } from './unit-parts.js';
import { chariot, tanned } from './units-nile.js';
import { plait, ring } from './units-aguda.js';

// 열전의 주인공은 병과가 같아도 전투에서 한눈에 알아보게 따로 그린다. 초상화의 차림새를 따르고, 생김새는 게임용 각색이다.
// draw: 땅에서 싸우는 모습, bust: 배 위에 올라선 윗몸, flag: 대장선에 다는 깃발

const plumeLine = (x, y) => (Math.floor(x * 0.8 + y) % 5 === 0 ? -0.8 : 0.2);
const beard = (p, points, ink = INK.hair) => p.paint(curve(points), ink, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) });

// ---- 유방: 대나무 껍질로 만든 관, 긴 수염, 금빛 띠를 두른 용포, 흰 뱀을 벤 긴 칼

function liubangHead(p) {
  face(p);
  beard(p, [[36, 41], [46, 45], [54, 43], [66, 38], [64, 52], [57, 66], [52, 60], [44, 54]]);
  p.paint(limb(49, 42, 1.6, 41, 45, 1.2), INK.hair).paint(limb(56, 42, 1.6, 65, 44, 1.2), INK.hair);
  p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 33, tone: 0.3 });
  p.paint(shape([[29, 18], [33, 1], [61, 1], [64, 18]], { round: 0.6 }), INK.bamboo, { tone: 0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.5 : 0.2) });
  p.paint(limb(27, 19, 3, 66, 19, 3), INK.bronze, { tone: 0.5 }).paint(limb(20, 9, 1.6, 74, 9, 1.6), INK.bronze, { tone: 0.8 });
  p.paint(ellipse(74, 9, 2.6, 2.6), INK.rome, { tone: 0.8 });
}

function liubangRobe(p, team) {
  p.paint(curve([[36, 47], [60, 47], [67, 62], [72, 80], [60, 82], [48, 79], [36, 82], [24, 80], [30, 62]]), team, { detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0) });
  p.paint(shape([[43, 47], [49, 60], [55, 47]], { round: 0.3 }), INK.cream, { tone: 0.4 });
  p.paint(limb(24, 79, 2.2, 48, 78, 2.2), INK.bronze, { tone: 0.5 }).paint(limb(48, 78, 2.2, 72, 79, 2.2), INK.bronze, { tone: 0.5 });
  for(const x of [30,38,56,64]) {
    p.line(INK.bronze,3,x,76,x+2,73).line(INK.bronze,3,x+2,73,x+4,76);
  }
  // 가슴에 수놓은 용
  p.paint(curve([[36, 58], [42, 53], [47, 59], [54, 54], [61, 58], [56, 60], [47, 65], [41, 59]]), INK.bronze, { tone: 1 });
  p.paint(limb(32, 68, 3, 65, 68, 3), INK.black, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.6), INK.leaf, { tone: 1 });
}

function liubang(p, team) {
  cape(p, INK.black);
  p.paint(ellipse(40, 83, 7.5, 3.6), INK.black).paint(ellipse(58, 83, 7.5, 3.6), INK.black, { tone: 0.4 });
  liubangRobe(p, team);
  // 허리에 찬 칼집
  p.paint(limb(38, 68, 2.6, 13, 80, 2.2), INK.leather, { tone: 0.6 }).paint(limb(15, 79, 2.8, 11, 81, 2.4), INK.bronze, { tone: 0.6 });
  arm(p, team, [36, 54], [29, 65]);
  liubangHead(p);
  // 높이 든 긴 칼
  p.paint(shape([[74, 56], [87, 5], [91, 1], [92, 7], [80, 58]], { round: 0.8 }), INK.steel, { tone: 0.8 });
  p.line(INK.steel, 1, 79, 52, 89, 9, 1);
  p.paint(limb(71, 55, 2.4, 84, 59, 2.4), INK.bronze, { tone: 0.8 }).paint(limb(77, 58, 2, 74, 67, 2), INK.leather).paint(ellipse(74, 69, 2.8, 2.8), INK.bronze, { tone: 1 });
  p.paint(curve([[74, 70], [78, 76], [74, 84], [70, 77]]), INK.rome, { tone: 0.4 });
  arm(p, team, [62, 54], [76, 62]);
}

// ---- 항우: 두 갈래 꿩깃과 검은 투구, 금빛 갑옷, 발목이 흰 오추마, 초승달 날이 달린 극

function xiangyuHead(p) {
  // 뒤로 길게 휘는 꿩깃
  for (const [tip, bend, tone] of [[[2, 30], [10, 2], 0.2], [[20, 44], [16, 12], 0.6]]) {
    p.paint(curve([[43, 12], [30, 2], bend, tip, [tip[0] + 4, tip[1] - 6], [bend[0] + 9, bend[1] + 8], [32, 9]]), INK.rome, { tone, detail: (x, y) => (Math.floor((x + y) / 4) % 3 === 0 ? 2 : 0) });
  }
  face(p);
  p.line(INK.hair, -1, 45, 27, 53, 31, 3).line(INK.hair, -1, 57, 31, 65, 27, 3);
  beard(p, [[31, 34], [38, 44], [50, 44], [61, 43], [66, 33], [66, 45], [58, 54], [47, 56], [35, 50]]);
  p.dot(INK.skin, 0, 53, 43, 6, 2);
  p.paint(curve([[27, 26], [25, 42], [31, 51], [39, 48], [38, 36], [40, 27]]), INK.black, { tone: 0.6 });
  p.paint(ellipse(47, 24, 21, 18), INK.black, { clip: (x, y) => y < 28, tone: 0.8 });
  p.paint(limb(27, 28, 3, 68, 27, 3), INK.bronze, { tone: 0.6 });
  p.paint(shape([[56, 4], [64, 18], [58, 28], [51, 18]], { round: 0.8 }), INK.bronze, { tone: 1 });
  for (const side of [-1, 1]) p.paint(curve([[57, 10], [57 + side * 9, 6], [57 + side * 13, -2], [57 + side * 14, 8], [57 + side * 6, 17]]), INK.bronze, { tone: 0.8 });
}

function xiangyuBody(p, team) {
  body(p, team, INK.bronze);
  // 짐승 얼굴을 새긴 어깨
  for (const x of [34, 62]) p.paint(ellipse(x, 50, 7.5, 6), INK.bronze, { tone: 0.8 }).dot(INK.black, 0, x - 3, 49, 2, 2).dot(INK.black, 0, x + 2, 49, 2, 2);
}

function xiangyu(p, team) {
  horse(p, team, INK.black, { mane: INK.snow, socks: INK.snow, cloth: team });
  p.line(INK.bronze,4,27,57,32,63,2).line(INK.bronze,4,32,63,37,57,2);
  // 말 이마의 흰 털과 붉은 술, 금빛 가슴걸이
  p.paint(ellipse(82, 36, 2, 4.6, 40), INK.snow, { tone: 0.8 }).paint(curve([[76, 22], [70, 14], [76, 8], [82, 14], [80, 23]]), INK.rome, { tone: 0.6 });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.76, 2, 3);
  cape(p, INK.rome);
  xiangyuBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.5 });
  p.place(0.76, 2, 3);
  xiangyuHead(p);
  p.place();
  // 창날 옆에 초승달 날이 붙은 큰 극
  p.paint(limb(22, 66, 2, 84, 15, 2), INK.black, { tone: 1.2 }).paint(ellipse(22, 66, 3, 3), INK.bronze, { tone: 0.8 });
  p.paint(shape([[96, 4], [91, 17], [83, 20], [79, 14], [85, 9]], { round: 0.8 }), INK.steel, { tone: 0.6 });
  p.paint(curve([[74, 10], [72, 20], [80, 30], [91, 29], [83, 25], [78, 18], [78, 11]]), INK.steel, { tone: 0.2 });
  p.paint(ellipse(77, 21, 4, 4), INK.rome, { tone: 0.6 });
  p.place(0.76, 2, 3);
  arm(p, team, [59, 53], [66, 60]);
  p.place();
}

// ---- 한니발: 잃은 눈을 가린 천, 고깔 투구와 긴 솔, 바람에 날리는 망토, 회색 말과 표범 가죽, 굽은 칼

function hannibalHead(p, team) {
  p.paint(curve([[48, 2], [34, -4], [16, 2], [4, 20], [2, 44], [10, 56], [13, 36], [24, 20], [42, 12]], { round: 0.5 }), INK.cream, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.8 + y) % 6 < 2 ? -1.2 : 0.2) });
  face(p);
  // 오른쪽 눈을 가린 검은 천
  p.line(INK.black, 0, 34, 29, 66, 38, 2).paint(ellipse(60, 36, 5, 5), INK.black, { tone: 0.6 });
  beard(p, [[33, 38], [42, 44], [52, 45], [62, 43], [65, 37], [64, 50], [55, 57], [44, 55], [35, 49]]);
  p.dot(INK.skin, 0, 52, 45, 5, 2);
  p.paint(curve([[27, 27], [27, 43], [32, 50], [39, 47], [37, 37], [40, 28]]), INK.bronze);
  p.paint(ellipse(47, 25, 20.5, 17), INK.bronze, { clip: (x, y) => y < 29 }).paint(curve([[34, 14], [44, -2], [50, -2], [60, 14]], { round: 0.8 }), INK.bronze, { edge: false });
  p.paint(limb(27, 28, 2.8, 68, 27, 2.8), team, { tone: 0.8 });
  // 초승달과 해
  p.paint(ellipse(56, 17, 5, 5), INK.cream, { tone: 1 }).paint(ellipse(57.5, 15, 4, 4), INK.bronze, { tone: 0.4, edge: false });
}

function hannibalBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 77], [58, 79], [48, 77], [38, 79], [28, 77]]), INK.cream, { detail: (x) => (Math.floor(x) % 6 === 0 ? -1.4 : 0) });
  // 근육 모양 가슴받이
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), INK.bronze, { tone: 0.6 });
  p.paint(ellipse(43, 55, 6, 4.6), INK.bronze, { tone: 1 }).paint(ellipse(54, 55, 6, 4.6), INK.bronze, { tone: 0.8 });
  p.paint(limb(33, 67, 2.6, 63, 67, 2.6), team, { tone: 0.4 }).paint(limb(37, 48, 3.4, 59, 48, 3.4), team, { tone: 0.6 });
  p.paint(ellipse(39, 48, 3.4, 3.4), INK.bronze, { tone: 1.2 });
}

function hannibal(p, team) {
  // 뒤로 크게 날리는 망토
  p.paint(curve([[34, 36], [20, 38], [4, 32], [1, 44], [8, 52], [3, 62], [18, 64], [34, 60], [44, 46]]), team, { tone: -0.2, detail: (x, y) => (Math.floor(x * 0.4 + y) % 8 < 2 ? -1 : 0.1) });
  horse(p, team, INK.hide, { mane: INK.black, cloth: INK.sand });
  for (const [x, y] of [[31, 52], [38, 55], [46, 52], [33, 60], [42, 63], [50, 60], [36, 67]]) p.paint(ellipse(x, y, 2, 1.7), INK.leather, { tone: -0.8 });
  p.line(team, 3, 74, 43, 86, 40, 3).paint(ellipse(74, 43, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 0);
  hannibalBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.skin, { tone: -0.2 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.bronze).paint(ellipse(51, 68, 5.6, 3.4), INK.leather, { tone: 0.5 });
  p.place(0.76, 4, 0);
  hannibalHead(p, team);
  p.place();
  // 안으로 굽은 이베리아의 칼
  p.paint(curve([[58, 44], [66, 37], [70, 27], [78, 15], [92, 6], [91, 17], [83, 26], [76, 36], [66, 47]]), INK.steel, { tone: 0.6 });
  p.line(INK.steel, 1, 72, 31, 88, 12, 1);
  p.paint(limb(57, 41, 2.2, 67, 49, 2.2), INK.bronze, { tone: 0.8 });
  p.place(0.76, 4, 0);
  arm(p, INK.cream, [58, 53], [74, 58]);
  p.place();
}

// ---- 이순신: 드림이 달린 조선 투구와 붉은 술, 놋쇠 못을 박은 두정갑, 붉은 망토, 등에 멘 긴 칼과 큰 각궁

function yisunsinHead(p, team) {
  p.paint(curve([[28, 26], [21, 40], [20, 56], [31, 60], [38, 50], [40, 28]]), team, { tone: 0.4 });
  for (const [x, y] of [[29, 38], [27, 47], [29, 55]]) p.paint(ellipse(x, y, 1.9, 1.9), INK.bronze, { tone: 1.2 });
  face(p);
  beard(p, [[47, 45], [55, 46], [62, 43], [60, 54], [54, 62], [50, 54]]);
  p.paint(limb(51, 42, 1.5, 44, 45, 1.1), INK.hair).paint(limb(57, 42, 1.5, 64, 44, 1.1), INK.hair);
  p.paint(ellipse(47, 24, 20, 17.5), INK.iron, { clip: (x, y) => y < 27, tone: 0.4 });
  p.paint(limb(47, 8, 1.8, 47, -1, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(47, 7, 6, 3), INK.bronze, { tone: 0.8 });
  p.paint(curve([[45, 0], [32, 0], [22, 8], [16, 20], [24, 17], [32, 11], [45, 8]]), INK.rome, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  p.paint(limb(47, 8, 1.4, 47, 24, 1.4), INK.bronze, { tone: 0.4 });
  // 이마의 용 무늬와 짧은 챙
  p.paint(ellipse(38, 18, 5, 2.6, -24), INK.bronze, { tone: 1 }).paint(ellipse(57, 18, 5, 2.6, 24), INK.bronze, { tone: 1 });
  p.paint(limb(27, 28, 3, 70, 27, 3), INK.bronze, { tone: 0.5 }).paint(limb(58, 29, 2.4, 73, 30, 2), INK.black, { tone: 0.6 });
}

function yisunsinBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [66, 60], [70, 79], [58, 81], [48, 78], [38, 81], [26, 79], [30, 60]]), team, { tone: 0.2 });
  p.line(team, 0, 48, 50, 48, 78, 1);
  for (let y = 55; y < 78; y += 7) for (let x = 34 - ((y - 55) / 7) * 1.4; x < 66; x += 8) if (Math.abs(x - 48) > 3) p.paint(ellipse(x, y, 1.7, 1.7), INK.bronze, { tone: 1.3 });
  p.paint(limb(26, 79, 2, 48, 78, 2), INK.rome, { tone: 0.6 }).paint(limb(48, 78, 2, 70, 79, 2), INK.rome, { tone: 0.6 });
  p.paint(limb(31, 66, 2.8, 65, 66, 2.8), INK.rome, { tone: 0.3 }).paint(ellipse(48, 66, 3.6, 3.2), INK.bronze, { tone: 1 });
  p.paint(ellipse(35, 51, 7, 5), INK.bronze, { tone: 0.6 }).paint(ellipse(61, 51, 7, 5), INK.bronze, { tone: 0.6 });
}

function yisunsin(p, team) {
  p.place(0.95, 3, 4);
  cape(p, INK.rome);
  // 등에 멘 긴 칼
  p.paint(limb(12, 74, 2.4, 36, 42, 2.4), INK.black, { tone: 0.9 }).paint(limb(11, 75, 2.8, 14, 71, 2.8), INK.bronze, { tone: 0.8 });
  legs(p);
  yisunsinBody(p, team);
  arm(p, team, [36, 54], [57, 59]);
  yisunsinHead(p, team);
  // 양 끝이 바깥으로 휜 각궁
  const bow = [[70, 14], [73, 21], [82, 30], [87, 43], [87, 58], [82, 70], [73, 79], [70, 84]];
  p.line(INK.cream, 4, 73, 21, 60, 57).line(INK.cream, 4, 60, 57, 73, 79);
  bow.slice(1).forEach(([x, y], i) => p.paint(limb(bow[i][0], bow[i][1], 3, x, y, 3), i === 0 || i === 6 ? INK.rome : INK.black, { edge: false, tone: 1 }));
  for (const [x, y] of [[78, 26], [87, 50], [78, 75]]) p.paint(ellipse(x, y, 3.6, 3), INK.bronze, { tone: 1 });
  p.line(INK.cream, 3, 58, 57, 90, 51, 2);
  p.paint(shape([[96, 50], [87, 46], [88, 56]], { round: 0 }), INK.steel, { tone: 0.6 });
  arm(p, team, [62, 53], [83, 52]);
  p.place();
}

// ---- 칭기즈 칸: 흰 털을 두른 금빛 투구, 땋아 내린 머리와 긴 수염, 흰 말, 등 뒤에 세운 아홉 꼬리의 흰 깃발, 힘껏 당긴 각궁

const fleece = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.2 : 0.4);

function genghisHead(p) {
  p.paint(curve([[31, 32], [23, 42], [21, 56], [28, 63], [35, 54], [37, 36]]), INK.hair, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0.2) });
  p.paint(limb(22, 60, 2.4, 29, 61, 2.4), INK.rome, { tone: 0.8 });
  face(p);
  beard(p, [[43, 44], [50, 46], [60, 45], [66, 40], [65, 53], [60, 66], [54, 72], [49, 62]]);
  p.paint(limb(52, 42, 1.7, 43, 46, 1.2), INK.hair).paint(limb(57, 42, 1.7, 67, 45, 1.2), INK.hair);
  p.paint(shape([[29, 24], [35, 11], [45, 2], [50, 2], [59, 11], [66, 24]], { round: 0.8 }), INK.bronze, { tone: 0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0) });
  p.paint(limb(47, 5, 2.2, 47, -2, 1.4), INK.bronze, { tone: 1 }).paint(ellipse(56, 16, 4, 4.4), INK.rome, { tone: 0.9 });
  p.paint(limb(27, 26, 5.4, 68, 25, 5.4), INK.snow, { tone: 0.3, detail: fleece });
}

function genghisBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 77], [58, 80], [48, 77], [38, 80], [27, 77]]), team, { detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
  p.paint(limb(28, 77, 1.8, 48, 77, 1.8), INK.bronze, { tone: 0.8 }).paint(limb(48, 77, 1.8, 68, 77, 1.8), INK.bronze, { tone: 0.8 });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 67], [34, 67], [32, 57]]), INK.bronze, { tone: 0.5, detail: scales });
  p.paint(curve([[38, 47], [48, 48], [62, 60], [58, 65], [44, 55]]), team, { tone: 0.6 });
  p.paint(limb(33, 66, 2.8, 63, 66, 2.8), INK.rome, { tone: 0.4 }).paint(ellipse(48, 66, 3.8, 3.4), INK.bronze, { tone: 1.1 });
  p.paint(limb(35, 48, 4.6, 61, 48, 4.6), INK.snow, { tone: 0.2, detail: fleece });
}

function genghis(p, team) {
  // 등 뒤의 흰 깃발. 둥근 테에 말총 술이 늘어진다.
  p.paint(limb(15, 74, 1.7, 15, 3, 1.7), INK.leather, { tone: 0.8 }).paint(shape([[15, -3], [19, 5], [15, 10], [11, 5]], { round: 0.8 }), INK.bronze, { tone: 1 });
  for (const x of [3, 7, 11, 15, 19, 23, 27]) p.paint(limb(15 + (x - 15) * 0.75, 15, 2.2, x - 2, 33 + (x % 4), 1.4), INK.snow, { tone: x % 3 ? 0.5 : -0.4 });
  p.paint(limb(6, 14, 2.6, 24, 14, 2.6), INK.bronze, { tone: 0.8 });
  horse(p, team, INK.cream, { mane: INK.snow, cloth: team });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.rome, { tone: 1 });
  p.paint(limb(27, 44, 4.6, 33, 59, 4), INK.rome, { tone: 0.2 }).paint(limb(26, 43, 4.6, 29, 42, 4.6), INK.bronze, { tone: 0.8 });
  for (const [x, y] of [[23, 32], [27, 30], [31, 32]]) p.line(INK.leather, 3, x, y, x + 1, y + 9, 1).paint(ellipse(x, y, 2, 3.4), INK.mongol, { tone: 0.8 });
  p.place(0.76, 4, 1);
  genghisBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 }).paint(limb(47, 62, 3.6, 50, 65, 3.6), INK.bronze, { tone: 0.6 });
  p.place(0.76, 4, 1);
  genghisHead(p);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.black, tips: INK.bronze });
  p.paint(limb(36, 43, 4.6, x, y, 3.8), team, { tone: -0.1 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 43, 4.4, 76, 34, 3.6), team, { tone: 0.3 }).paint(limb(70, 36.4, 3.8, 73, 35.2, 3.7), INK.bronze, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 알렉산드로스: 흰 깃 두 개를 꽂은 사자 머리 투구, 흰 아마 갑옷의 별 무늬, 자줏빛 망토, 이마가 흰 검은 말 부케팔로스, 앞으로 겨눈 긴 창

function alexanderHead(p) {
  const feather = (x, y) => (Math.floor(x + y * 0.8) % 5 === 0 ? -1 : 0.3);
  p.paint(curve([[33, 22], [22, 17], [12, 6], [3, 3], [3, 10], [11, 21], [22, 28], [32, 28]]), INK.snow, { tone: -0.2, detail: feather });
  p.paint(curve([[27, 27], [24, 40], [28, 52], [36, 50], [38, 38], [40, 28]]), INK.ginger, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
  face(p);
  // 이마 위로 솟은 머리카락
  for (const [x, y, turn] of [[41, 27, 20], [49, 26, -10], [57, 26, -30], [64, 28, -50]]) p.paint(ellipse(x, y, 4.4, 6, turn), INK.ginger, { tone: 0.8 });
  // 사자 머리를 본뜬 투구
  p.paint(ellipse(47, 22, 20, 17), INK.steel, { clip: (x, y) => y < 24, tone: 0.3 });
  p.paint(curve([[50, 24], [52, 12], [60, 8], [70, 14], [74, 22], [68, 25], [60, 22]]), INK.bronze, { tone: 0.6 });
  p.dot(INK.black, 0, 63, 14, 3, 3).line(INK.bronze, 0, 66, 21, 73, 20, 1).paint(ellipse(56, 9, 3.4, 3.4), INK.bronze, { tone: 0.8 });
  for (const [x, y] of [[68, 24], [72, 23]]) p.paint(shape([[x - 1, y], [x + 2, y], [x + 1, y + 5]], { round: 0.2 }), INK.cream, { tone: 1, edge: false });
  p.paint(limb(28, 24, 2.4, 52, 24, 2.4), INK.bronze, { tone: 0.8 });
  p.paint(curve([[46, 10], [44, -2], [50, -6], [56, -2], [54, 8]]), INK.macedon, { tone: 0.8 });
  p.paint(curve([[39, 20], [34, 7], [27, -3], [17, -6], [18, 1], [24, 10], [32, 23]]), INK.snow, { tone: 0.8, detail: feather });
}

function alexanderBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78]]), INK.cream, { detail: (x) => (Math.floor(x) % 6 === 0 ? -1.6 : 0.2) });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), INK.cream, { tone: 0.6 });
  p.paint(limb(37, 48, 4, 41, 58, 3.4), team, { tone: 0.7 }).paint(limb(59, 48, 4, 56, 58, 3.4), team, { tone: 0.5 });
  // 베르기나의 별
  for (let i = 0; i < 4; i += 1) p.paint(ellipse(48, 58, 1.3, 6.4, i * 45), INK.bronze, { tone: 0.9, edge: false });
  p.paint(ellipse(48, 58, 2.6, 2.6), INK.bronze, { tone: 1.2 });
  p.paint(limb(33, 67, 2.8, 63, 67, 2.8), INK.bronze, { tone: 0.6 }).paint(ellipse(48, 67, 3.4, 3.2), INK.rome, { tone: 0.8 });
}

export function alexanderHorse(p, team) {
  p.paint(curve([[36, 38], [22, 36], [6, 28], [0, 40], [6, 50], [1, 60], [16, 64], [34, 60], [46, 46]]), team, { tone: 0.2, detail: (x, y) => (Math.floor(x * 0.4 + y) % 8 < 2 ? -1 : 0.1) });
  p.line(INK.bronze, 4, 1, 41, 6, 50, 2).line(INK.bronze, 4, 6, 50, 2, 60, 2);
  horse(p, team, INK.black, { mane: INK.black, cloth: INK.sand });
  // 부케팔로스의 이마에 난 흰 별
  p.paint(ellipse(82, 36, 2.6, 5, 40), INK.snow, { tone: 0.8 });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 1);
  alexanderBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.skin, { tone: -0.2 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.bronze).paint(ellipse(51, 68, 5.6, 3.4), INK.leather, { tone: 0.5 });
  p.place(0.76, 4, 1);
  alexanderHead(p);
  p.place();
  p.paint(limb(18, 60, 1.8, 86, 25, 1.7), INK.leather, { tone: 0.9 }).paint(limb(16, 61, 2.4, 22, 58, 2.2), INK.bronze, { tone: 0.8 });
  p.paint(shape([[96, 18], [90, 28], [83, 30], [85, 22]], { round: 0.8 }), INK.steel, { tone: 0.8 }).paint(ellipse(81, 28, 3, 3), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 1);
  arm(p, INK.cream, [59, 53], [68, 56]);
  p.place();
}

// ---- 카이사르: 월계관, 앞으로 빗은 성긴 머리, 사비스강과 알레시아에서 눈에 띄었다는 붉은 망토, 은빛 가슴 갑옷, 군단의 독수리, 짧은 칼

function caesarHead(p) {
  face(p);
  p.paint(curve([[29, 36], [28, 22], [36, 13], [48, 10], [59, 13], [66, 22], [65, 27], [58, 24], [50, 26], [42, 24], [36, 30], [33, 38]]), INK.leather, { tone: 0.1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) });
  for (const [x, y, turn] of [[29, 31, 10], [30, 24, 30], [34, 17, 48], [41, 12, 66], [49, 10, 90], [57, 12, 114], [63, 17, 132]]) p.paint(ellipse(x, y, 3.2, 6.4, turn), INK.leaf, { tone: 1.1 });
  p.paint(ellipse(66, 21, 2.6, 2.6), INK.bronze, { tone: 1 });
}

function caesarBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78]]), INK.cream, { detail: (x) => (Math.floor(x) % 6 === 0 ? -1.6 : 0.3) });
  for (const x of [34, 41, 48, 55, 62]) p.paint(limb(x, 67, 2, x + (x - 48) * 0.12, 75, 2), team, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), INK.steel, { tone: 0.1 });
  p.paint(ellipse(42, 54, 6, 5), INK.steel, { tone: 0.8, edge: false }).paint(ellipse(55, 54, 6, 5), INK.steel, { tone: 0.6, edge: false });
  p.line(INK.steel, 1, 48, 50, 48, 65).paint(ellipse(48, 53, 3, 3), INK.bronze, { tone: 1.1 });
  p.paint(limb(33, 67, 2.6, 63, 67, 2.6), INK.bronze, { tone: 0.7 });
  // 한쪽 어깨에서 여민 붉은 망토
  p.paint(curve([[31, 46], [48, 45], [64, 48], [58, 54], [44, 54], [33, 58]]), INK.rome, { tone: 0.7, detail: (x, y) => (Math.floor(x - y * 0.6) % 7 === 0 ? -1 : 0.1) }).paint(ellipse(59, 50, 3, 3), INK.bronze, { tone: 1.1 });
}

function caesar(p, team) {
  // 등 뒤에 세운 군단의 독수리
  p.paint(limb(14, 84, 1.8, 14, 17, 1.8), INK.leather, { tone: 0.8 });
  p.paint(curve([[14, 14], [6, 12], [-1, 2], [6, 4], [12, 8], [14, 1], [17, 8], [23, 4], [29, 2], [22, 12]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) }).paint(ellipse(16, 1, 2.8, 2.6), INK.bronze, { tone: 1.2 });
  p.paint(limb(7, 19, 2.2, 22, 19, 2.2), INK.bronze, { tone: 0.6 }).paint(ellipse(14, 27, 5, 5), INK.bronze, { tone: 0.9 }).paint(ellipse(14, 27, 2.6, 2.6), team, { tone: 0.6 });
  // 바람에 날리는 긴 망토
  p.paint(curve([[36, 46], [24, 50], [18, 62], [8, 76], [14, 84], [28, 80], [40, 82], [46, 60]]), INK.rome, { tone: 0.5, detail: (x, y) => (Math.floor(x + y * 0.4) % 8 < 1.4 ? -1 : 0.1) });
  legs(p);
  caesarBody(p, team);
  p.place();
  caesarHead(p);
  // 앞을 가리키는 짧은 칼
  p.paint(shape([[95, 40], [84, 49], [78, 54], [75, 50], [84, 42]], { round: 0.5 }), INK.steel, { tone: 0.8 }).paint(limb(73, 48, 2, 78, 56, 2), INK.bronze, { tone: 1 }).paint(limb(74, 54, 2, 70, 57, 2), INK.leather, { tone: 0.6 });
  arm(p, INK.cream, [61, 54], [70, 57]);
}

// ---- 베르킨게토릭스: 붉은 긴 머리와 늘어진 콧수염, 흰 날개를 단 강철 투구, 금 목걸이, 격자무늬 옷, 흰 말, 금테 두른 긴 방패와 긴 칼

const checks = (x, y) => (Math.floor(x) % 7 < 1.6 ? -1 : 0) + (Math.floor(y) % 7 < 1.6 ? -1 : 0.2);

function vercingetorixHead(p) {
  p.paint(curve([[31, 24], [20, 36], [17, 54], [23, 66], [33, 60], [41, 48], [42, 28]]), INK.ginger, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
  face(p, INK.pale);
  // 입가로 길게 늘어진 콧수염
  p.paint(curve([[54, 39], [46, 41], [40, 47], [38, 59], [43, 58], [47, 48], [54, 44], [61, 47], [65, 57], [69, 56], [66, 45], [62, 40]]), INK.ginger, { tone: 0.7, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) });
  // 투구 양쪽의 흰 날개
  p.paint(curve([[33, 17], [23, 14], [17, 6], [14, -4], [24, -2], [32, 3], [39, 10]]), INK.cream, { tone: 0.5, detail: (x, y) => (Math.floor(y - x * 0.4) % 5 === 0 ? -1.2 : 0.3) });
  p.paint(curve([[59, 9], [66, 2], [75, -3], [85, -4], [81, 6], [74, 13], [65, 16]]), INK.cream, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.4) % 5 === 0 ? -1.2 : 0.3) });
  p.paint(ellipse(47, 25, 20, 18), INK.steel, { clip: (x, y) => y < 27, tone: 0.5 });
  p.paint(limb(27, 27, 2.8, 67, 25, 2.8), INK.bronze, { tone: 0.7 }).paint(ellipse(49, 12, 3.4, 3.4), INK.bronze, { tone: 1 });
}

function vercingetorixBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [66, 60], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78], [31, 60]]), team, { tone: 0.2, detail: checks });
  p.paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.6 }).paint(ellipse(48, 68, 4, 3.6), INK.bronze, { tone: 1 });
  p.paint(curve([[37, 47], [42, 54], [49, 57], [56, 54], [61, 47], [64, 50], [58, 59], [49, 62], [40, 59], [34, 50]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.3) });
}

function vercingetorix(p, team) {
  // 바람에 날리는 털 망토
  p.paint(curve([[38, 34], [24, 32], [8, 30], [3, 40], [10, 46], [5, 55], [18, 60], [33, 57], [44, 46]]), INK.hide, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.5) % 6 < 1.5 ? -1 : 0.1) });
  horse(p, team, INK.cream, { mane: INK.silver, cloth: INK.gaul });
  p.place(0.76, 4, 3);
  vercingetorixBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 49, 65, 4), INK.leather, { tone: 0.4 }).paint(ellipse(51, 69, 5.6, 3.4), INK.leather, { tone: 0.6 });
  // 안장 곁의 긴 방패
  p.paint(ellipse(31, 60, 9, 15, 8), INK.bronze, { tone: 0.6 }).paint(ellipse(31, 60, 6.8, 12.6, 8), team, { tone: 0.5 }).paint(limb(32, 50, 1.2, 30, 70, 1.2), INK.bronze, { tone: 0.6 }).paint(ellipse(31, 60, 3, 3.8), INK.bronze, { tone: 1.1 });
  p.place(0.76, 4, 3);
  vercingetorixHead(p);
  p.place();
  // 높이 든 긴 칼
  p.paint(shape([[66, 42], [84, 8], [89, 4], [90, 11], [71, 45]], { round: 0.3 }), INK.steel, { tone: 0.8 }).line(INK.steel, 1, 69, 42, 87, 9, 1);
  p.paint(limb(63, 41, 1.8, 74, 47, 1.8), INK.bronze, { tone: 1 }).paint(limb(68, 45, 1.8, 65, 51, 1.8), INK.leather, { tone: 0.6 }).paint(ellipse(64, 52, 2, 2), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 3);
  arm(p, team, [58, 55], [81, 60]);
  p.place();
}

// ---- 이성계: 붉은 술과 금빛 이마 장식의 투구, 흰 털깃, 이마와 네 발이 흰 붉은 말, 안장의 소라 나팔, 붉은 활과 흰 깃 화살

function yiseonggyeHead(p) {
  p.paint(curve([[28, 26], [20, 38], [20, 54], [32, 58], [39, 48], [40, 28]]), INK.steel, { tone: 0.1, detail: scales });
  face(p);
  beard(p, [[47, 45], [55, 46], [62, 43], [61, 53], [55, 61], [50, 54]]);
  p.paint(limb(51, 42, 1.5, 44, 45, 1.1), INK.hair).paint(limb(57, 42, 1.5, 64, 44, 1.1), INK.hair);
  p.paint(curve([[46, 5], [34, -5], [20, -3], [9, 9], [6, 24], [16, 16], [28, 10], [44, 12]], { round: 0.5 }), INK.rome, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.1 : 0.2) });
  p.paint(ellipse(47, 24, 20.5, 18), INK.steel, { clip: (x, y) => y < 27, tone: 0.5 });
  p.paint(limb(47, 8, 1.8, 47, -2, 1.5), INK.bronze, { tone: 1 }).paint(limb(26, 27, 3, 70, 26, 3), INK.bronze, { tone: 0.6 });
  for (const side of [-1, 1]) p.paint(curve([[56, 22], [56 + side * 6, 12], [56 + side * 13, 11], [56 + side * 9, 22]]), INK.bronze, { tone: 1.1 });
}

function yiseonggyeBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [66, 60], [70, 78], [58, 81], [48, 77], [38, 81], [26, 78], [30, 60]]), team, { tone: 0.3 });
  for (let y = 57; y < 78; y += 7) for (let x = 35 - (y - 57) / 6; x < 65; x += 8) if (Math.abs(x - 48) > 3) p.paint(ellipse(x, y, 1.7, 1.7), INK.bronze, { tone: 1.2 });
  p.paint(limb(27, 78, 1.8, 48, 77, 1.8), INK.rome, { tone: 0.6 }).paint(limb(48, 77, 1.8, 69, 78, 1.8), INK.rome, { tone: 0.6 });
  p.paint(limb(32, 66, 2.8, 64, 66, 2.8), INK.leather, { tone: 0.6 }).paint(ellipse(48, 66, 3.8, 3.2), INK.bronze, { tone: 1.1 });
  p.paint(limb(35, 49, 4.6, 61, 49, 4.6), INK.snow, { tone: 0.2, detail: fleece });
}

function yiseonggye(p, team) {
  horse(p, team, INK.ginger, { mane: INK.black, socks: INK.snow, cloth: INK.bronze });
  p.paint(ellipse(82, 36, 2.2, 5, 40), INK.snow, { tone: 0.9 });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.rome, { tone: 1 });
  // 등에 멘 화살집과 흰 깃 화살
  p.paint(limb(27, 44, 4.6, 33, 59, 4), INK.black, { tone: 0.8 }).paint(limb(26, 43, 4.6, 29, 42, 4.6), INK.bronze, { tone: 0.8 });
  for (const [x, y] of [[22, 31], [26, 29], [30, 31]]) p.line(INK.leather, 3, x, y, x + 1, y + 10, 1).paint(ellipse(x, y, 2.2, 4), INK.snow, { tone: 0.8 });
  p.place(0.76, 4, 1);
  yiseonggyeBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  // 안장에 매단 소라 나팔
  p.paint(curve([[24, 58], [33, 56], [38, 62], [34, 69], [25, 68], [18, 74], [20, 65]]), INK.cream, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.5) % 4 === 0 ? -1 : 0.2) }).paint(ellipse(35, 63, 2.4, 3.6), INK.rome, { tone: 0.6 });
  p.place(0.76, 4, 1);
  yiseonggyeHead(p);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.rome, tips: INK.snow });
  p.paint(limb(36, 43, 4.6, x, y, 3.8), team, { tone: 0.1 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 43, 4.4, 76, 34, 3.6), team, { tone: 0.5 }).paint(limb(69, 36.8, 3.8, 73, 35.2, 3.7), INK.black, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 유비: 푸른 옥을 박은 관과 길게 늘어진 귀, 금빛 겉옷, 두 손에 나누어 든 쌍검

function liubeiHead(p) {
  face(p);
  beard(p, [[46, 45], [54, 47], [61, 45], [60, 53], [55, 59], [50, 53]]);
  p.paint(limb(50, 43, 1.3, 44, 46, 1), INK.hair).paint(limb(57, 43, 1.3, 64, 45, 1), INK.hair);
  p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 33, tone: 0.3 });
  // 어깨에 닿을 듯 늘어진 귀
  p.paint(ellipse(33, 39, 4.6, 10), INK.skin, { tone: 0.5 }).paint(ellipse(33.4, 38, 1.6, 5.4), INK.skin, { tone: -1.2 });
  p.paint(shape([[33, 16], [36, 2], [47, -4], [58, 2], [61, 16]], { round: 0.7 }), INK.leaf, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2) });
  p.paint(limb(28, 19, 2.8, 66, 18, 2.8), INK.bronze, { tone: 0.7 }).paint(limb(22, 9, 1.6, 72, 7, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(52, 17, 3.6, 3.4), INK.leaf, { tone: 1.4 });
}

function liubeiBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(curve([[31, 45], [48, 45], [66, 47], [64, 54], [50, 53], [33, 57]]), INK.yellow, { tone: 0.8 }).paint(limb(33, 67, 2.8, 63, 67, 2.8), INK.leaf, { tone: 0.6 }).paint(ellipse(48, 67, 4, 3.4), INK.bronze, { tone: 1.1 });
}

const twinBlade = (p, [x, y], [tx, ty]) => {
  const long = Math.hypot(tx - x, ty - y); const nx = -(ty - y) / long; const ny = (tx - x) / long;
  p.paint(shape([[x + nx * 2.4, y + ny * 2.4], [tx, ty], [x - nx * 2.4, y - ny * 2.4]], { round: 0.5 }), INK.steel, { tone: 1 });
  p.paint(limb(x + nx * 5, y + ny * 5, 1.7, x - nx * 5, y - ny * 5, 1.7), INK.bronze, { tone: 1 }).paint(limb(x, y, 1.7, x - (tx - x) / long * 7, y - (ty - y) / long * 7, 1.7), INK.rome, { tone: 0.6 });
};

function liubei(p, team) {
  // 뒤로 날리는 노란 겉옷
  p.paint(curve([[38, 44], [26, 48], [14, 60], [4, 80], [16, 78], [24, 84], [34, 76], [44, 60]]), INK.yellow, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.4) % 7 < 1.4 ? -1 : 0.1) });
  twinBlade(p, [29, 62], [4, 22]);
  legs(p);
  liubeiBody(p, team);
  arm(p, team, [36, 54], [29, 63]);
  liubeiHead(p);
  twinBlade(p, [74, 60], [91, 8]);
  arm(p, team, [62, 54], [74, 61]);
}

// ---- 제갈량: 푸른 윤건, 흰 학창의, 깃털 부채. 꾸밈없는 네 바퀴 수레에 앉아 군사를 부린다

function zhugeliangHead(p) {
  // 뒤로 늘어진 윤건 자락
  p.paint(curve([[31, 18], [21, 26], [15, 40], [18, 52], [27, 46], [33, 34]]), INK.water, { tone: -0.2, detail: (x, y) => (Math.floor(x + y * 0.3) % 5 === 0 ? -1 : 0.1) });
  face(p);
  beard(p, [[50, 43], [57, 44], [64, 41], [62, 51], [57, 62], [53, 53]]);
  p.paint(limb(49, 42, 1.3, 43, 47, 0.9), INK.hair).paint(limb(57, 42, 1.3, 65, 46, 0.9), INK.hair);
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 28 || x < 33, tone: 0.3 });
  p.paint(curve([[28, 24], [29, 8], [38, 0], [56, 0], [65, 8], [67, 23], [48, 19]]), INK.water, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.4 : 0.2) });
  p.paint(limb(27, 25, 2.6, 67, 23, 2.6), INK.snow, { tone: 0.6 }).paint(ellipse(48, 23, 3, 3), INK.leaf, { tone: 1.1 });
}

function zhugeliangRobe(p, team) {
  p.paint(curve([[36, 47], [60, 47], [68, 62], [72, 80], [60, 83], [48, 80], [36, 83], [24, 80], [30, 62]]), INK.snow, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
  // 학창의의 검은 깃과 단
  p.paint(curve([[40, 47], [48, 62], [47, 80], [42, 80], [42, 64], [35, 49]]), INK.black, { tone: 0.8 }).paint(curve([[57, 47], [50, 62], [51, 80], [56, 80], [55, 64], [62, 49]]), INK.black, { tone: 0.8 });
  p.paint(shape([[43, 47], [49, 60], [55, 47]], { round: 0.3 }), team, { tone: 0.7 });
  p.paint(limb(33, 67, 2.4, 64, 67, 2.4), team, { tone: 0.4 }).paint(ellipse(48, 67, 3.4, 3), INK.bronze, { tone: 1 });
}

const zhugeliangFan = (p, x, y, size, turn = 0) => {
  p.paint(limb(x, y + 15 * size, 1.8 * size, x, y, 1.8 * size), INK.leather, { tone: 0.8 });
  for (const a of [-52, -26, 0, 26, 52]) { const t = ((a + turn) * Math.PI) / 180; p.paint(ellipse(x + Math.sin(t) * 13 * size, y - Math.cos(t) * 13 * size, 5 * size, 13 * size, a + turn), INK.snow, { tone: a % 52 ? 0.2 : 0.8, detail: plumeLine }); }
  p.paint(ellipse(x, y - 1 * size, 5 * size, 4 * size), INK.bronze, { tone: 0.9 });
};

function zhugeliang(p, team) {
  const wheel = (x, y, r, tone) => {
    p.paint(ellipse(x, y, r, r), INK.leather, { tone }).paint(ellipse(x, y, r - 3, r - 3), INK.black, { tone: -0.8, edge: false });
    for (let i = 0; i < 4; i += 1) { const t = (i * Math.PI) / 4; p.paint(limb(x - Math.cos(t) * (r - 2), y - Math.sin(t) * (r - 2), 1, x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2), 1), INK.leather, { tone: tone + 0.5, edge: false }); }
    p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 0.9 });
  };
  // 수레의 등받이와 뒷바퀴
  wheel(30, 72, 8, -0.6); wheel(76, 72, 8, -0.6);
  p.paint(shape([[8, 34], [16, 32], [22, 70], [12, 72]], { round: 0.3 }), INK.leather, { tone: 0.3 }).paint(limb(9, 34, 2.4, 17, 32, 2.4), INK.bronze, { tone: 0.8 });
  p.place(0.8, 3, 1);
  zhugeliangRobe(p, team);
  arm(p, INK.snow, [36, 54], [29, 65]);
  zhugeliangHead(p);
  p.place();
  // 수레의 앉는 자리와 앞바퀴
  p.paint(shape([[12, 60], [74, 60], [78, 68], [14, 70]], { round: 0.3 }), INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) }).paint(limb(13, 61, 1.8, 75, 61, 1.8), team, { tone: 0.6 });
  p.paint(limb(76, 66, 2, 90, 60, 1.6), INK.leather, { tone: 0.5 });
  wheel(20, 75, 10, 0.3); wheel(64, 75, 10, 0.3);
  zhugeliangFan(p, 74, 38, 0.86, 14);
  p.paint(limb(52, 46, 4.6, 70, 50, 3.8), INK.snow, { tone: 0.5 }).paint(ellipse(73, 50, 3.6, 3.4), INK.skin, { tone: 0.6 });
}

// ---- 관중: 검은 관, 푸른 옷에 보랏빛 깃, 청동 띠고리. 저울을 들고 죽간을 품었다

function guanyiwuHead(p, team) {
  face(p);
  beard(p, [[52, 44], [57, 45], [62, 43], [61, 52], [58, 64], [54, 55]]);
  p.paint(limb(50, 42, 1.4, 43, 46, 0.9), INK.hair).paint(limb(58, 42, 1.4, 66, 45, 0.9), INK.hair);
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 28 || x < 33, tone: 0.3 });
  // 앞이 높고 뒤가 낮은 관과 비녀
  p.paint(curve([[31, 20], [31, 6], [42, 2], [58, -4], [63, 2], [64, 18], [48, 15]]), INK.black, { tone: 1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.2) });
  p.paint(limb(29, 20, 2.8, 66, 18, 2.8), team, { tone: 0.8 }).paint(limb(22, 12, 1.6, 73, 8, 1.6), INK.bronze, { tone: 1.2 }).paint(ellipse(21, 12, 2.8, 2.8), INK.leaf, { tone: 1 });
}

function guanyiwuRobe(p, team) {
  p.paint(ellipse(41, 83, 7, 3.4), INK.black).paint(ellipse(56, 83, 7, 3.4), INK.black, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [68, 62], [71, 80], [60, 83], [48, 80], [36, 83], [25, 80], [30, 62]]), INK.water, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(limb(27, 79, 2.6, 69, 79, 2.6), team, { tone: 0.7 });
  // 오른쪽으로 여민 깃
  p.paint(limb(58, 48, 3, 46, 63, 3), team, { tone: 0.5 }).paint(limb(39, 48, 3, 50, 63, 3), team, { tone: 0.9 }).paint(limb(49, 68, 2.6, 49, 80, 2.4), team, { tone: 0.6 });
  p.paint(limb(32, 66, 3, 65, 66, 3), INK.black, { tone: 0.8 }).paint(limb(43, 66, 2.6, 55, 65, 2.2), INK.bronze, { tone: 1.4 }).paint(ellipse(56, 65, 2.6, 2.6), INK.bronze, { tone: 1.6 });
}

const guanyiwuScale = (p, x, y, s) => {
  p.paint(limb(x, y - 3 * s, 1.4 * s, x, y + 20 * s, 1.6 * s), INK.bronze, { tone: 1 }).paint(limb(x - 14 * s, y + 3 * s, 1.4 * s, x + 14 * s, y - 1 * s, 1.4 * s), INK.bronze, { tone: 1.3 }).paint(ellipse(x, y - 4 * s, 2.8 * s, 2.8 * s), INK.rome, { tone: 1 });
  for (const [dx, dy] of [[-13, 3], [13, -1]]) {
    p.line(INK.cream, 3, x + dx * s, y + dy * s, x + (dx - 5) * s, y + (dy + 12) * s, 1).line(INK.cream, 3, x + dx * s, y + dy * s, x + (dx + 5) * s, y + (dy + 12) * s, 1);
    p.paint(curve([[x + (dx - 6.4) * s, y + (dy + 12) * s], [x + (dx + 6.4) * s, y + (dy + 12) * s], [x + (dx + 3) * s, y + (dy + 16.4) * s], [x + (dx - 3) * s, y + (dy + 16.4) * s]]), INK.bronze, { tone: 1.2 });
  }
};

function guanyiwu(p, team) {
  // 등에 멘 활. 띠고리를 맞힌 그 활이다
  const bow = [[17, 20], [10, 30], [9, 43], [13, 53], [15, 64], [25, 73]];
  p.line(INK.cream, 3, ...bow[0], ...bow[5]);
  bow.slice(1).forEach((to, i) => p.paint(limb(...bow[i], 2.2, ...to, 2.2), INK.leather, { edge: false, tone: 0.9 }));
  guanyiwuRobe(p, team);
  p.paint(limb(36, 54, 6.4, 29, 64, 5.2), INK.water, { tone: -0.1 });
  // 품에 낀 죽간
  p.paint(shape([[23, 58], [38, 55], [40, 68], [25, 71]], { round: 0.5 }), INK.bamboo, { tone: 0.7, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.3 : 0.1) }).paint(limb(24, 65, 1.1, 40, 62, 1.1), INK.rome, { tone: 0.8 }).paint(ellipse(32, 69, 4.2, 4), INK.skin, { tone: 0.5 });
  guanyiwuHead(p, team);
  guanyiwuScale(p, 79, 34, 0.95);
  arm(p, INK.water, [62, 54], [79, 55]);
}

// ---- 관우: 푸른 두건, 대추 빛 얼굴과 가슴까지 내려오는 수염, 초록 겉옷 위의 금빛 갑옷, 붉은 말 적토, 초승달 날의 청룡언월도

function guanyuHead(p) {
  // 뒤로 늘어진 두건 자락
  p.paint(curve([[31, 20], [21, 28], [15, 42], [20, 54], [28, 47], [33, 36]]), INK.leaf, { tone: -0.2, detail: (x, y) => (Math.floor(x + y * 0.3) % 5 === 0 ? -1 : 0.1) });
  face(p);
  p.paint(ellipse(49, 33, 17, 15.5), INK.jujube, { tone: 0.9, contrast: 2.2 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x, 34, 5, 3).dot(INK.cream, 4, x + 2, 34, 1, 1).line(INK.hair, 0, x - 2, 31, x + 5, 28, 3);
  p.dot(INK.jujube, 0, 57, 39, 2, 1);
  // 가슴을 덮는 수염
  p.paint(curve([[37, 41], [46, 45], [54, 43], [66, 38], [67, 52], [62, 68], [55, 84], [51, 88], [47, 78], [40, 58]]), INK.hair, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
  p.paint(limb(51, 43, 1.7, 41, 50, 1.2), INK.hair, { tone: 0.8 }).paint(limb(57, 42, 1.7, 68, 49, 1.2), INK.hair, { tone: 0.8 });
  p.paint(shape([[27, 24], [30, 6], [43, -4], [58, -2], [66, 9], [67, 23], [48, 18]], { round: 0.7 }), INK.leaf, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.8 + y * 0.3) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[27, 21], [47, 14], [67, 20], [67, 26], [48, 20], [27, 28]]), INK.bronze, { tone: 0.9 }).paint(ellipse(51, 13, 4, 4.4), INK.rome, { tone: 1 }).paint(ellipse(51, 12.6, 1.8, 2), INK.bronze, { tone: 1.4 });
}

function guanyuBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(curve([[31, 45], [48, 45], [66, 47], [67, 60], [58, 74], [50, 58], [40, 52], [33, 57]]), INK.leaf, { tone: 0.5, detail: (x, y) => (Math.floor(x - y * 0.5 + 90) % 7 === 0 ? -1 : 0.1) }).paint(limb(33, 68, 2.8, 63, 68, 2.8), INK.rome, { tone: 0.6 }).paint(ellipse(47, 68, 4, 3.4), INK.bronze, { tone: 1.1 });
}

function guanyu(p, team) {
  // 말 뒤로 날리는 초록 겉옷
  p.paint(curve([[36, 36], [22, 33], [9, 40], [-2, 37], [1, 50], [-3, 61], [11, 60], [24, 63], [38, 57]]), INK.leaf, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.3) % 7 < 1.4 ? -1 : 0.1) });
  horse(p, team, INK.rome, { mane: INK.horse, socks: INK.black, cloth: INK.leaf });
  p.place(0.76, 4, 1);
  guanyuBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  guanyuHead(p);
  p.place();
  // 비껴든 청룡언월도. 초승달 날과 붉은 술
  p.paint(limb(23, 78, 1.8, 77, 31, 1.8), INK.leather, { tone: 0.8 }).paint(shape([[23, 74], [27, 79], [17, 86]], { round: 0.4 }), INK.steel, { tone: 0.7 });
  p.paint(curve([[73, 30], [77, 35], [86, 32], [92, 22], [93, 9], [88, 3], [87, 13], [81, 22]]), INK.steel, { tone: 0.9 }).paint(curve([[78, 31], [84, 28], [89, 19], [89, 11], [86, 18], [81, 24]]), INK.leaf, { tone: 0.8 }).paint(shape([[77, 23], [69, 18], [74, 29]], { round: 0.4 }), INK.steel, { tone: 0.6 });
  p.paint(curve([[72, 32], [77, 36], [77, 46], [72, 42], [68, 36]]), INK.rome, { tone: 0.8 }).paint(limb(70, 32, 2.6, 75, 37, 2.6), INK.bronze, { tone: 1.1 });
  p.paint(limb(50, 43, 4.6, 59, 44, 3.8), team, { tone: 0.4 }).paint(ellipse(61, 43, 3.6, 3.4), INK.jujube, { tone: 0.6 });
}

// ---- 조조: 금빛 비녀를 꽂은 비단 관, 긴 수염, 바람에 날리는 붉은 겉옷, 흰 안장의 검은 말 절영, 비껴든 긴 삭

function caocaoHead(p, team) {
  face(p);
  beard(p, [[43, 44], [51, 46], [61, 43], [62, 53], [58, 66], [53, 74], [49, 62]]);
  p.paint(limb(51, 42, 1.6, 42, 46, 1.2), INK.hair).paint(limb(57, 42, 1.6, 66, 45, 1.2), INK.hair);
  p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 33, tone: 0.3 });
  p.paint(shape([[28, 19], [31, 3], [46, -5], [62, 3], [65, 18]], { round: 0.6 }), team, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2) });
  p.paint(limb(27, 20, 3, 67, 19, 3), INK.bronze, { tone: 0.6 }).paint(limb(18, 11, 1.7, 76, 9, 1.7), INK.bronze, { tone: 1 });
  p.paint(shape([[55, -1], [61, 9], [56, 18], [50, 9]], { round: 0.8 }), INK.bronze, { tone: 1 }).paint(ellipse(56, 9, 2.4, 3), INK.rome, { tone: 1 });
}

function caocaoBody(p, team) {
  body(p, team, INK.black);
  p.paint(limb(33, 67, 2.8, 63, 67, 2.8), INK.bronze, { tone: 0.7 }).paint(ellipse(48, 67, 4, 3.4), INK.leaf, { tone: 1 });
  p.paint(curve([[31, 46], [48, 45], [65, 47], [63, 53], [49, 52], [33, 58]]), INK.rome, { tone: 0.7, detail: (x, y) => (Math.floor(x - y * 0.6) % 7 === 0 ? -1 : 0.1) }).paint(ellipse(59, 50, 3.2, 3.2), INK.bronze, { tone: 1.1 });
}

function caocao(p, team) {
  // 말 뒤로 날리는 붉은 겉옷
  p.paint(curve([[34, 38], [20, 36], [8, 44], [-2, 40], [2, 54], [-2, 66], [12, 62], [24, 64], [38, 58]]), INK.rome, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.3) % 7 < 1.4 ? -1 : 0.1) });
  p.line(INK.bronze,4,4,56,17,55).line(INK.bronze,4,17,55,23,51);
  horse(p, team, INK.black, { mane: INK.hair, cloth: INK.snow });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.paint(curve([[76, 22], [70, 14], [76, 8], [82, 14], [80, 23]]), INK.rome, { tone: 0.6 });
  p.line(INK.wei,2,28,62,32,66,2).line(INK.wei,2,32,66,49,66,2);
  p.place(0.76, 4, 1);
  caocaoBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  caocaoHead(p, team);
  p.place();
  // 비껴든 긴 삭과 붉은 술
  p.paint(limb(20, 74, 1.7, 86, 22, 1.7), INK.leather, { tone: 0.8 }).paint(shape([[98, 11], [92, 24], [84, 27], [86, 18]], { round: 0.7 }), INK.steel, { tone: 0.9 });
  p.paint(curve([[84, 23], [88, 27], [87, 37], [82, 33], [79, 27]]), INK.rome, { tone: 0.7 }).paint(limb(82, 23, 2.4, 86, 27, 2.4), INK.bronze, { tone: 1 });
  p.paint(limb(51, 43, 4.6, 60, 42, 3.8), team, { tone: 0.4 }).paint(ellipse(62, 41, 3.6, 3.4), INK.skin, { tone: 0.5 });
}

// ---- 나폴레옹: 옆으로 쓴 이각모, 회색 외투, 조끼에 넣은 손, 별이 달린 훈장, 곁에 끌고 다니는 작은 대포

function napoleonHead(p) {
  face(p);
  p.paint(curve([[29, 38], [27, 24], [38, 17], [58, 18], [66, 26], [58, 27], [52, 31], [44, 27], [36, 31], [34, 40]]), INK.leather, { tone: -0.2 });
  p.paint(curve([[10, 24], [20, 12], [36, 2], [54, 0], [70, 8], [88, 22], [70, 25], [48, 21], [28, 26]]), INK.black, { tone: 1 });
  p.line(INK.black, 1, 24, 20, 46, 12, 1).line(INK.black, 1, 46, 12, 74, 19, 1);
  p.paint(ellipse(58, 13, 5.4, 5.4), INK.rome, { tone: 0.8 }).paint(ellipse(58, 13, 3.6, 3.6), INK.snow, { tone: 0.8 }).paint(ellipse(58, 13, 1.8, 1.8), INK.water, { tone: 0.4 });
}

function napoleonBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [64, 57], [63, 70], [33, 70], [32, 57]]), INK.snow, { tone: 0.4 });
  p.paint(curve([[36, 47], [45, 47], [42, 58], [41, 70], [32, 70], [32, 56]]), INK.russia, { tone: 0 }).paint(curve([[60, 47], [53, 47], [56, 58], [57, 70], [64, 70], [64, 56]]), INK.russia, { tone: 0.3 });
  p.paint(limb(41, 49, 2.4, 57, 66, 2.4), team, { tone: 0.8 });
  for (const y of [54, 60, 66]) p.dot(INK.bronze, 4, 48, y, 2, 2);
  p.paint(ellipse(59, 57, 3.2, 3.2), INK.steel, { tone: 1 }).dot(INK.rome, 3, 58, 56, 2, 2);
}

// 앞을 풀어 헤친 회색 외투
function greatcoat(p) {
  p.paint(curve([[36, 46], [28, 52], [22, 66], [18, 82], [32, 83], [40, 80], [41, 62], [43, 47]]), INK.hide, { tone: 0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
  p.paint(curve([[58, 46], [66, 52], [69, 66], [71, 81], [60, 82], [58, 64], [55, 47]]), INK.hide, { tone: 1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
  p.paint(limb(37, 47, 3.6, 44, 50, 3), INK.hide, { tone: 1.4 }).paint(limb(60, 47, 3.6, 54, 50, 3), INK.hide, { tone: 1.4 });
}

function napoleon(p, team) {
  // 뒤에 선 연대의 깃발과 독수리
  p.paint(limb(14, 84, 1.7, 14, 10, 1.7), INK.leather, { tone: 0.8 });
  p.paint(curve([[15, 17], [2, 15], [-10, 19], [-8, 34], [-10, 48], [3, 45], [15, 48]], { round: 0.5 }), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 < 2 ? -0.8 : 0.1) });
  p.paint(curve([[14, 8], [7, 7], [2, 0], [9, 2], [13, 3], [14, -2], [17, 3], [21, 2], [27, 0], [22, 7]]), INK.bronze, { tone: 1 });
  p.place(0.92, 0, 7);
  p.paint(limb(40, 68, 5.4, 39, 76, 4.8), INK.snow, { tone: 0.2 }).paint(limb(55, 68, 5.4, 56, 76, 4.8), INK.snow, { tone: 0.5 });
  p.paint(limb(39, 73, 5.4, 39, 81, 4.8), INK.black, { tone: 0.6 }).paint(limb(56, 73, 5.4, 56, 81, 4.8), INK.black, { tone: 0.9 });
  p.paint(ellipse(41, 83, 7, 3.4), INK.black).paint(ellipse(58, 83, 7, 3.4), INK.black, { tone: 0.4 });
  napoleonBody(p, team);
  greatcoat(p);
  napoleonHead(p);
  // 조끼 안에 넣은 손
  p.paint(limb(63, 54, 5.6, 64, 63, 5), INK.hide, { tone: 1 }).paint(limb(64, 63, 5, 54, 60, 4), INK.hide, { tone: 1.2 }).paint(ellipse(52, 59.5, 3, 3.2), INK.skin, { tone: 0.8 });
  p.place();
  gun(p, 74, 73, 0.72, 1);
}

// ---- 볼리바르: 바람에 날린 검은 곱슬머리와 구레나룻, 붉은 깃과 금빛 견장의 푸른 군복, 크게 휘날리는 붉은 안감의 망토, 흰 말, 높이 치켜든 휜 칼

function bolivarHead(p) {
  p.paint(curve([[30, 18], [23, 20], [21, 32], [26, 42], [33, 44], [37, 32]]), INK.black, { tone: 0.6 });
  face(p);
  // 귀 앞으로 길게 내려온 구레나룻
  p.paint(curve([[34, 28], [40, 29], [41, 39], [45, 45], [41, 47], [35, 42]]), INK.black, { tone: 0.6 });
  // 넓은 이마를 드러내고 뒤로 물결쳐 넘긴 머리
  p.paint(curve([[29, 32], [25, 20], [30, 10], [42, 4], [57, 5], [67, 13], [65, 19], [55, 14], [46, 17], [40, 24], [36, 33]]), INK.black, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7 + y * 1.2 + Math.sin(x * 0.6) * 2) % 5 === 0 ? 1.6 : 0) });
  for (const [x, y] of [[64, 11], [55, 6], [45, 6], [35, 11], [28, 19], [26, 29]]) p.paint(ellipse(x, y, 4.6, 3.6, -20), INK.black, { tone: 1.3 });
}

function bolivarBody(p, team) {
  p.paint(curve([[35, 47], [61, 47], [66, 58], [63, 70], [33, 70], [30, 58]]), team, { tone: 0.3 });
  p.paint(shape([[42, 47], [55, 47], [58, 69], [41, 69]], { round: 0.3 }), INK.rome, { tone: 0.7 });
  for (const y of [52, 57, 62]) p.line(INK.bronze, 4, 40, y, 59, y, 1).dot(INK.bronze, 4, 40, y - 1, 2, 3).dot(INK.bronze, 4, 58, y - 1, 2, 3);
  p.paint(limb(33, 68, 2.8, 63, 68, 2.8), INK.yellow, { tone: 0.6 });
  p.paint(limb(40, 47, 3.4, 57, 47, 3.4), INK.rome, { tone: 1.1 }).paint(ellipse(49, 47, 4, 3), INK.snow, { tone: 0.8 });
  for (const [x, turn] of [[33, -14], [64, 14]]) { p.paint(ellipse(x, 50, 6.6, 3.6, turn), INK.bronze, { tone: 1.3 }); for (let dx = -4; dx <= 4; dx += 4) p.paint(limb(x + dx, 52, 1.2, x + dx * 1.2, 58, 1), INK.bronze, { tone: 0.7 }); }
}

function bolivar(p, team) {
  // 어깨에서 뒤로 크게 부푼 망토. 바깥은 군청빛, 안감은 붉다.
  p.paint(curve([[36, 36], [22, 28], [6, 30], [-8, 24], [-6, 40], [-10, 54], [4, 57], [12, 66], [24, 60], [38, 56]]), INK.rome, { tone: -0.1, detail: (x, y) => (Math.floor(x * 0.5 + y) % 9 === 0 ? -1 : 0.1) });
  p.paint(curve([[37, 34], [24, 27], [8, 28], [-8, 23], [-6, 31], [10, 36], [22, 37], [32, 46], [41, 44]]), team, { tone: -0.8, detail: (x, y) => (Math.floor(x * 0.5 + y) % 8 === 0 ? -0.9 : 0.1) });
  horse(p, team, INK.snow, { mane: INK.silver, cloth: INK.rome });
  p.place(0.76, 4, 0);
  bolivarBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.snow, { tone: 0.3 }).paint(limb(48, 61, 3.6, 51, 67, 3.4), INK.black, { tone: 1 }).paint(ellipse(53, 69, 5.6, 3.2), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  bolivarHead(p);
  p.place();
  // 하늘로 치켜든 휜 칼
  p.paint(curve([[70, 24], [77, 11], [80, -4], [78, -14], [85, -4], [84, 11], [75, 27]]), INK.steel, { tone: 1.2 });
  p.paint(limb(67, 24, 1.8, 77, 28, 1.8), INK.bronze, { tone: 1.2 }).paint(limb(71, 27, 1.7, 69, 33, 1.7), INK.leather);
  p.paint(limb(51, 42, 4.8, 62, 41, 4.2), team, { tone: 0.5 }).paint(limb(62, 41, 4.2, 69, 32, 3.6), team, { tone: 0.7 }).paint(limb(67, 35, 3.5, 69, 32, 3.4), INK.rome, { tone: 0.8 }).paint(ellipse(71, 29, 3.4, 3.4), INK.skin, { tone: 0.6 });
}

// ---- 이세민: 위로 말린 수염과 금띠를 두른 검은 두건, 가슴에 거울 쇠를 단 검은 갑옷, 갈기를 세 갈래로 묶은 자줏빛 말, 남보다 큰 흰 깃 화살과 강한 활

function lishiminHead(p) {
  for (const [dx, dy] of [[0, 0], [5, 8]]) p.paint(curve([[30 + dx, 22 + dy], [18 + dx, 24 + dy], [8 + dx, 34 + dy], [4 + dx, 46 + dy], [12 + dx, 41 + dy], [20 + dx, 34 + dy], [31 + dx, 30 + dy]]), INK.black, { tone: dy ? 0.3 : 0.9 });
  face(p);
  beard(p, [[51, 46], [57, 47], [62, 45], [60, 53], [56, 57], [53, 53]]);
  // 끝이 위로 말린 수염
  p.paint(limb(52, 42, 1.8, 44, 43, 1.7), INK.hair).paint(limb(44, 43, 1.7, 39, 38, 1.3), INK.hair).paint(limb(57, 42, 1.8, 65, 42, 1.7), INK.hair).paint(limb(65, 42, 1.7, 69, 36, 1.3), INK.hair);
  p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 33, tone: 0.3 });
  p.paint(curve([[26, 26], [28, 13], [38, 8], [56, 7], [66, 13], [68, 24], [48, 21]]), INK.black, { tone: 1 });
  p.paint(ellipse(39, 5, 9, 7.6), INK.black, { tone: 1.4 }).paint(ellipse(54, 4, 9, 7.6), INK.black, { tone: 1 });
  p.paint(limb(27, 25, 2.8, 68, 23, 2.8), INK.bronze, { tone: 0.9 }).paint(ellipse(57, 21, 3.6, 3.8), INK.rome, { tone: 1 });
}

function lishiminBody(p, team) {
  body(p, team, INK.black);
  for (const x of [40, 57]) p.paint(ellipse(x, 56, 6, 5.6), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 56, 3.4, 3.2), INK.snow, { tone: 0.6 });
  p.paint(limb(33, 67, 2.8, 63, 67, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 67, 3.8, 3.4), INK.rome, { tone: 1 });
  p.paint(limb(35, 47, 4, 61, 47, 4), team, { tone: 0.9 });
}

function lishimin(p, team) {
  horse(p, team, INK.dong, { mane: INK.black, cloth: INK.bronze });
  // 세 갈래로 묶어 세운 갈기와 가슴걸이의 방울
  for (const [x, y] of [[62, 33], [67, 27], [72, 21]]) p.paint(shape([[x - 4, y + 3], [x - 5, y - 7], [x + 1, y - 9], [x + 3, y]], { round: 0.6 }), INK.black, { tone: 1 }).paint(limb(x - 4, y + 1, 1.4, x + 2, y - 1, 1.4), INK.rome, { tone: 1 });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.yellow, { tone: 1 });
  // 크기가 남다른 화살을 꽂은 화살집
  p.paint(limb(25, 45, 5.4, 33, 62, 4.6), INK.black, { tone: 1 }).paint(limb(21, 45, 2.4, 30, 42, 2.4), INK.bronze, { tone: 1 });
  for (const [x, y] of [[14, 22], [20, 18], [26, 21]]) p.paint(limb(x + 1, y + 8, 1.2, x + 5, y + 24, 1.2), INK.leather, { tone: 0.8 }).paint(shape([[x - 4, y - 6], [x, y - 10], [x + 4, y - 7], [x + 5, y + 7], [x + 1, y + 10], [x - 2, y + 7]], { round: 0.5 }), INK.snow, { tone: 0.8 }).line(INK.stone, 1, x, y - 8, x + 1, y + 8, 1);
  p.place(0.76, 4, 1);
  lishiminBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  lishiminHead(p);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.leather, tips: INK.bronze });
  p.paint(limb(36, 43, 4.6, x, y, 3.8), team, { tone: 0.2 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 43, 4.4, 76, 34, 3.6), team, { tone: 0.6 }).paint(limb(69, 36.8, 3.8, 73, 35.2, 3.7), INK.black, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 살라딘: 흰 터번을 두른 노란 뾰족 투구, 누비 갑옷 카자간드, 반달칼과 노란 깃발, 흰말

function saladinHead(p, team) {
  // 등 뒤로 날리는 터번 끝
  p.paint(curve([[32, 22], [18, 24], [6, 34], [0, 48], [9, 44], [18, 36], [32, 31]]), INK.snow, { tone: 0.1, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? -1 : 0.2) });
  p.paint(curve([[29, 28], [22, 42], [23, 55], [36, 59], [42, 48], [40, 30]]), INK.steel, { tone: -0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
  face(p);
  beard(p, [[38, 40], [46, 45], [54, 43], [66, 38], [64, 50], [57, 59], [50, 57], [42, 51]]);
  p.paint(limb(51, 42, 1.6, 45, 44, 1.2), INK.hair).paint(limb(57, 42, 1.6, 64, 43, 1.2), INK.hair);
  p.paint(curve([[31, 20], [35, 7], [44, -2], [49, -9], [54, -2], [62, 7], [65, 19], [48, 16]]), INK.yellow, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(49, -8, 1.6, 49, -14, 1.1), INK.bronze, { tone: 1 });
  p.paint(curve([[25, 30], [25, 18], [36, 11], [58, 10], [70, 17], [71, 27], [56, 27], [40, 31]]), INK.snow, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.1) });
  p.paint(ellipse(58, 19, 4, 4.6), INK.bronze, { tone: 1 }).paint(ellipse(58, 19, 2.2, 2.6), team, { tone: 1 });
}
function saladinBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [66, 58], [66, 74], [30, 74], [30, 58]]), INK.yellow, { tone: 0.3, detail: (x, y) => ((Math.floor(x + y) % 8 === 0 || Math.floor(x - y + 200) % 8 === 0) ? -1.1 : 0.1) });
  p.paint(limb(48, 48, 1.8, 48, 74, 1.8), INK.bronze, { tone: 0.7 });
  for (const y of [52, 58, 64]) for (const x of [39, 57]) p.paint(ellipse(x, y, 1.5, 1.5), INK.bronze, { tone: 1.2 });
  p.paint(limb(31, 69, 2.8, 65, 69, 2.8), team, { tone: 0.7 }).paint(ellipse(48, 69, 3.6, 3.2), INK.bronze, { tone: 1 });
}
function saladin(p, team) {
  // 뒤에 세운 노란 깃발
  p.paint(limb(14, 80, 1.6, 14, 4, 1.6), INK.leather, { tone: 0.8 }).paint(ellipse(14, 2, 3, 3.4), INK.bronze, { tone: 1 });
  p.paint(curve([[13, 7], [2, 5], [-9, 9], [-7, 21], [-10, 34], [1, 31], [13, 35]], { round: 0.5 }), INK.yellow, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 < 2 ? -0.8 : 0.1) }).paint(limb(-7, 20, 2, 12, 21, 2), team, { tone: 0.4 });
  horse(p, team, INK.snow, { mane: INK.silver, cloth: INK.bronze });
  p.place(0.76, 4, 1);
  saladinBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream).paint(ellipse(51, 68, 5.6, 3.4), INK.rome, { tone: 0.4 });
  p.place(0.76, 4, 1);
  saladinHead(p, team);
  p.place();
  // 치켜든 반달칼과 둥근 방패
  p.paint(curve([[74, 40], [84, 32], [90, 18], [88, 2], [95, 16], [94, 32], [86, 42], [77, 46]]), INK.steel, { tone: 0.8 }).paint(limb(72, 39, 1.8, 79, 47, 1.8), INK.bronze, { tone: 1 });
  p.paint(limb(53, 43, 4.4, 71, 45, 3.6), INK.yellow, { tone: 0.6 }).paint(ellipse(74, 44, 3.4, 3.3), INK.tan, { tone: 0.5 });
  p.paint(ellipse(33, 52, 8.6, 9.6), INK.bronze, { tone: 0.6 }).paint(ellipse(33, 52, 6.6, 7.6), team, { tone: 0.4 }).paint(ellipse(33, 52, 2.6, 2.8), INK.bronze, { tone: 1 });
}

// ---- 술레이만: 왜가리 깃을 세운 커다란 흰 터번, 털깃을 댄 붉은 비단 카프탄, 황금 갑주를 걸친 갈색 말, 등 뒤에 말총 깃대 투그

function suleimanHead(p, team) {
  face(p);
  beard(p, [[38, 40], [46, 45], [54, 43], [66, 38], [64, 51], [58, 61], [51, 58], [42, 51]]);
  p.paint(limb(51, 42, 1.6, 45, 44, 1.2), INK.hair).paint(limb(57, 42, 1.6, 64, 43, 1.2), INK.hair);
  // 보석에 꽂은 두 갈래의 깃
  p.paint(curve([[57, 9], [52, 0], [52, -8], [57, -14], [60, -5], [62, 9]]), INK.snow, { tone: 0.9 }).paint(curve([[60, 9], [64, -2], [72, -9], [80, -9], [74, 0], [66, 11]]), INK.black, { tone: 0.9 });
  p.paint(ellipse(47, 2, 12, 8), team, { tone: 0.6 });
  p.paint(curve([[22, 34], [11, 24], [13, 9], [28, 0], [48, -2], [68, 1], [81, 11], [82, 23], [71, 30], [56, 27], [40, 32]]), INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(Math.abs(x - 47) * 0.9 + y * 0.5) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[17, 27], [32, 15], [56, 7], [73, 10], [58, 17], [38, 27], [26, 32]]), INK.snow, { tone: 1.1, edge: false });
  p.paint(ellipse(61, 13, 5, 5.6), INK.bronze, { tone: 1.1 }).paint(ellipse(61, 13, 2.8, 3.3), INK.leaf, { tone: 1.1 });
}
function suleimanBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [67, 58], [67, 75], [29, 75], [30, 58]]), team, { tone: 0.4 });
  for (const [x, y] of [[36, 54], [60, 56], [35, 67], [61, 68]]) for (const [dx, dy] of [[0, -2.2], [-2.3, 1.4], [2.3, 1.4]]) p.paint(ellipse(x + dx, y + dy, 1.35, 1.35), INK.bronze, { tone: 1.2 });
  p.paint(curve([[36, 46], [44, 46], [49, 58], [47, 75], [41, 75], [42, 58]]), INK.hide, { tone: 0.7 }).paint(curve([[61, 46], [54, 46], [50, 58], [51, 75], [56, 75], [55, 58]]), INK.hide, { tone: 0.4 });
  p.paint(limb(30, 63, 2.6, 66, 63, 2.6), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 63, 3.6, 3.4), INK.water, { tone: 1 });
}
function suleiman(p, team) {
  // 금빛 공과 초승달 아래로 말총을 늘어뜨린 깃대
  p.paint(limb(12, 82, 1.6, 12, 0, 1.6), INK.rome, { tone: 0.8 });
  p.paint(curve([[11, 9], [2, 14], [-3, 28], [-1, 46], [4, 38], [7, 50], [11, 36], [15, 48], [18, 34], [22, 42], [22, 24], [17, 12]]), INK.black, { tone: 0.9, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.4) });
  p.paint(limb(6, 9, 2.4, 18, 9, 2.4), team, { tone: 0.8 }).paint(ellipse(12, 1, 5, 5), INK.bronze, { tone: 1.1 }).paint(curve([[6, -14], [4, -7], [12, -2], [20, -7], [18, -14], [16, -8], [12, -6], [8, -8]]), INK.bronze, { tone: 1.2 });
  horse(p, team, INK.horse, { mane: INK.black, cloth: INK.bronze });
  p.place(0.76, 4, 3);
  suleimanBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 49, 65, 4), team, { tone: 0.2 }).paint(ellipse(51, 69, 5.6, 3.4), INK.yellow, { tone: 0.6 });
  p.place(0.68, 8, 6);
  suleimanHead(p, team);
  p.place();
  // 앞을 가리키는 휜 칼
  p.paint(curve([[74, 43], [84, 36], [92, 24], [94, 8], [99, 22], [97, 36], [88, 46], [77, 49]]), INK.steel, { tone: 1 }).paint(limb(72, 42, 1.8, 78, 50, 1.8), INK.bronze, { tone: 1.2 });
  p.paint(limb(52, 46, 5, 63, 49, 4.6), team, { tone: 0.6 }).paint(limb(63, 49, 3.4, 71, 47, 3.2), INK.bronze, { tone: 0.8 }).paint(ellipse(74, 46.4, 3.4, 3.3), INK.tan, { tone: 0.6 });
}

// ---- 벨리사리우스: 자주색 망토와 비늘 갑옷, 흰 깃의 띠 투구, 짧은 수염, 이마에서 코까지 흰 말 "발란", 힘껏 당긴 활

function belisariusHead(p, team) {
  p.paint(curve([[47, -1], [40, -14], [25, -19], [8, -11], [-1, 6], [0, 24], [10, 11], [22, 3], [41, 7]]), INK.snow, { tone: 0.7, detail: plumeLine });
  face(p);
  beard(p, [[38, 40], [46, 45], [54, 43], [65, 38], [63, 48], [56, 53], [48, 52], [42, 48]], INK.leather);
  p.paint(limb(51, 42, 1.4, 46, 43.6, 1.1), INK.leather).paint(limb(57, 42, 1.4, 63, 42.6, 1.1), INK.leather);
  p.paint(curve([[29, 26], [22, 38], [20, 54], [32, 58], [42, 52], [38, 40], [40, 28]]), INK.silver, { tone: -0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[31, 28], [40, 28], [42, 40], [37, 47], [31, 42]]), INK.silver, { tone: 0.8 }).paint(limb(41, 29, 1.1, 41, 41, 1.1), INK.bronze, { tone: 1 });
  p.paint(curve([[27, 27], [29, 14], [38, 3], [48, -4], [58, 3], [66, 13], [69, 25], [48, 25]]), INK.silver, { tone: 0.8 });
  p.paint(curve([[47, -4], [53, -3], [58, 10], [59, 25], [52, 26], [50, 10]]), INK.bronze, { tone: 1 }).paint(limb(33, 11, 1.8, 36, 25, 1.8), INK.bronze, { tone: 0.6 }).paint(limb(27, 27, 2.8, 69, 25, 2.8), INK.bronze, { tone: 0.9 });
  p.paint(ellipse(55, 17, 3.2, 3.8), team, { tone: 1.2 }).paint(ellipse(48, -5, 3, 2.8), INK.bronze, { tone: 1.1 });
}
function belisariusBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 78], [48, 80], [28, 78]]), INK.cream, { detail: (x) => (Math.floor(x) % 6 === 0 ? -1.6 : 0.3) });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [64, 71], [32, 71], [30, 58]]), INK.silver, { tone: 0.4, detail: (x, y) => { const row = Math.floor(y / 4); return y % 4 < 1 ? -1.5 : (x + (row % 2) * 2.5) % 5 < 1 ? -1 : 0.3; } });
  p.paint(limb(32, 66, 2.6, 64, 66, 2.6), INK.rome, { tone: 0.6 }).paint(ellipse(49, 66, 3.2, 3), INK.bronze, { tone: 1.1 });
  // 오른쪽 어깨에서 금 고리로 묶은 망토
  p.paint(curve([[28, 48], [42, 44], [62, 46], [65, 51], [55, 56], [44, 62], [34, 72], [26, 70], [27, 57]]), team, { tone: 0.6, detail: (x, y) => (Math.floor(x - y * 0.6) % 7 === 0 ? -1 : 0.1) });
  p.paint(ellipse(60, 50, 3.6, 3.6), INK.bronze, { tone: 1.2 }).paint(ellipse(60, 50, 1.6, 1.6), INK.rome, { tone: 1 });
}
function belisarius(p, team) {
  horse(p, team, INK.horse, { mane: INK.black, socks: INK.snow, cloth: INK.bronze });
  // 이마에서 코까지 흰 털. 병사들은 이런 말을 "팔리온", 고트 사람들은 "발란"이라 불렀다.
  p.paint(curve([[77, 30], [81, 29], [90, 39], [93, 45], [90, 49], [85, 43]]), INK.snow, { tone: 0.9 });
  p.dot(INK.hair, -1, 79, 36, 3, 4).dot(INK.cream, 4, 80, 36).dot(INK.hair, -1, 90, 45, 2, 2).line(INK.bronze, 3, 74, 43, 86, 40, 2);
  p.place(0.76, 4, 3);
  p.paint(curve([[36, 47], [22, 50], [6, 62], [-6, 80], [6, 82], [16, 77], [28, 82], [42, 70]]), team, { tone: 0.1, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.4) % 7 < 1.6 ? -1 : 0.1) });
  belisariusBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 49, 65, 4), INK.cream, { tone: 0.2 }).paint(ellipse(51, 69, 5.6, 3.4), INK.leather, { tone: 0.6 });
  // 허리에 찬 화살통
  p.paint(limb(33, 60, 4, 23, 76, 3.2), INK.leather, { tone: 0.6 }).paint(limb(33, 59, 4, 32, 61, 4), INK.bronze, { tone: 0.9 });
  for (const dx of [-3, 0, 3]) p.paint(limb(34 + dx, 58, 0.9, 37 + dx, 52, 0.9), INK.snow, { tone: 0.9 });
  p.place(0.7, 7, 5);
  belisariusHead(p, team);
  p.place();
  const hand = drawnBow(p, 82, 29, -24, { size: 0.94, wood: INK.leather, tips: INK.snow });
  p.paint(limb(52, 45, 4.4, 79, 31, 3.4), team, { tone: 0.6 }).paint(ellipse(81, 29.6, 3.6, 3.4), INK.skin, { tone: 0.6 });
  p.paint(limb(42, 45, 4.6, hand[0] - 5, hand[1] + 3, 3.6), INK.cream, { tone: 0.6 }).paint(ellipse(hand[0], hand[1], 3.4, 3.2), INK.skin, { tone: 0.6 });
}

// ---- 샤푸르 1세: 성벽 모양 금관 위의 공 모양 머리, 부풀린 옆머리와 뒤로 날리는 주름 띠, 묶은 수염, 겨눈 긴 창, 엉덩이에 술 공을 매단 말

const crimped = (x, y) => (Math.floor(y + x * 0.35 + 60) % 4 === 0 ? -1.2 : 0.3);
const woolly = (x, y) => Math.sin(x * 1.3 + Math.sin(y * 1.2) * 1.4) * Math.cos(y * 1.1) * 1.1;
function shapurHead(p, team) {
  // 뒤로 날리는 두 가닥 띠
  for (const [dy, len] of [[0, 0], [11, 5]]) p.paint(curve([[30, 24 + dy * 0.6], [17, 17 + dy], [1 - len, 20 + dy], [-9 - len, 30 + dy], [-3, 35 + dy], [10, 31 + dy], [30, 32 + dy * 0.5]]), INK.snow, { tone: 0.7 - dy * 0.03, detail: (x) => (Math.floor(x + 60) % 4 === 0 ? -1.2 : 0.3) });
  p.paint(curve([[33, 25], [21, 28], [15, 40], [18, 54], [29, 58], [38, 50], [38, 34]]), INK.hair, { tone: 0.4, detail: woolly });
  face(p);
  beard(p, [[40, 41], [48, 45], [56, 44], [66, 40], [65, 50], [60, 58], [56, 62], [50, 56], [45, 51]]);
  p.paint(limb(54, 59, 2, 59, 58.4, 2), INK.bronze, { tone: 1.2 }).paint(ellipse(56.6, 64, 2.8, 3.2), INK.hair, { tone: 0.5 });
  p.paint(limb(51, 42, 1.6, 44, 43.6, 1.1), INK.hair).paint(limb(57, 42, 1.6, 64.6, 43, 1.1), INK.hair);
  p.paint(ellipse(48, -3, 12, 11.4), team, { tone: 0.8, detail: (x, y) => (Math.floor(x + y * 0.3 + 60) % 5 === 0 ? -1 : 0.3) }).paint(limb(41, 6, 2, 55, 6, 2), INK.snow, { tone: 0.8 });
  for (const x of [32, 47, 62]) p.paint(shape([[x - 6, 21], [x - 6, 13], [x - 3.4, 13], [x - 3.4, 8], [x + 3.4, 8], [x + 3.4, 13], [x + 6, 13], [x + 6, 21]], { round: 0 }), INK.bronze, { tone: x < 40 ? 0.6 : 1 });
  p.paint(curve([[26, 28], [27, 18], [48, 16], [69, 17], [70, 26], [56, 24], [40, 27]]), INK.bronze, { tone: 0.9 }); for (let x = 30; x < 69; x += 5.4) p.paint(ellipse(x, 24.8 - (x - 28) * 0.04, 1.7, 1.7), INK.snow, { tone: 1.1 });
  p.paint(ellipse(55, 18.6, 3, 3), INK.rome, { tone: 1.2 }); p.paint(ellipse(34, 44, 2.3, 3), INK.bronze, { tone: 1.2 });
}
function shapurBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [69, 79], [48, 81], [27, 79]]), team, { tone: 0.2, detail: crimped }).paint(limb(28, 79, 1.8, 68, 79, 1.8), INK.bronze, { tone: 1 });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [64, 70], [32, 70], [30, 58]]), INK.bronze, { tone: 0.4, detail: scales });
  // 가슴에서 엇갈린 띠와 큰 단추, 진주 목걸이
  p.paint(limb(37, 48, 2, 60, 68, 2), team, { tone: 0.9 }).paint(limb(60, 48, 2, 37, 68, 2), team, { tone: 0.7 }).paint(ellipse(48.6, 58, 4.4, 4.4), INK.bronze, { tone: 1.3 }).paint(ellipse(48.6, 58, 2, 2), INK.rome, { tone: 1.1 });
  for (let k = -3; k <= 3; k += 1) p.paint(ellipse(49 + k * 3.4, 50 - Math.abs(k) * 0.9, 1.7, 1.7), INK.snow, { tone: 1.1 });
  p.paint(limb(32, 69, 2.4, 64, 69, 2.4), INK.leather, { tone: 0.6 }).paint(ellipse(48, 69, 3, 2.8), INK.bronze, { tone: 1.2 });
}
function shapur(p, team) {
  horse(p, team, INK.horse, { mane: INK.black, socks: INK.snow, cloth: INK.bronze });
  // 이마의 갈기 묶음과 엉덩이에 사슬로 매단 술 공
  p.paint(ellipse(77, 17, 4, 5.4, 14), team, { tone: 0.9 }).paint(limb(75, 23, 1.4, 80, 22, 1.4), INK.bronze, { tone: 1.1 });
  p.line(INK.bronze, 4, 24, 52, 12, 62, 1); p.paint(ellipse(11, 69, 6, 7), team, { tone: 0.8, detail: woolly }).paint(limb(8, 62, 1.6, 14, 62, 1.6), INK.bronze, { tone: 1.2 });
  for (const [x, y] of [[60, 66], [65, 61], [69, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 1.1, 1.1), INK.rome, { tone: 1.2 });
  p.place(0.76, 4, 3);
  p.paint(curve([[37, 47], [24, 49], [8, 56], [-3, 68], [6, 73], [18, 69], [30, 74], [42, 66]]), INK.byzantium, { tone: 0.3, detail: crimped });
  shapurBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 49, 65, 4), team, { tone: 0.4, detail: crimped }).paint(ellipse(51, 69, 5.6, 3.4), INK.leather, { tone: 0.6 });
  // 두 손으로 겨눈 긴 창
  p.paint(limb(22, 60, 1.5, 92, 33, 1.5), INK.leather, { tone: 0.9 }).paint(shape([[98, 30.6], [90, 30.4], [84, 36], [92, 36.4]], { round: 0.3 }), INK.steel, { tone: 1.3 });
  p.paint(curve([[80, 38], [82, 44], [78, 51], [74, 48], [76, 40]]), team, { tone: 0.8 });
  p.place(0.7, 7, 8.6);
  shapurHead(p, team);
  p.place();
  p.paint(limb(36, 45, 4.8, 39, 53, 4), team, { tone: 0.3 }).paint(ellipse(41, 53, 3.4, 3.3), INK.tan, { tone: 0.6 });
  p.paint(limb(52, 46, 4.6, 62, 47, 4), team, { tone: 0.6 }).paint(limb(58, 47, 4, 61, 47, 3.9), INK.bronze, { tone: 1.1 }).paint(ellipse(65, 44, 3.5, 3.4), INK.tan, { tone: 0.7 });
}

// ---- 티무르: 골진 금빛 투구와 붉은 수염, 구름무늬 깃을 두른 청록 갑옷, 쭉 뻗은 다친 다리, 말총을 단 철퇴, 붉은 술을 드리운 크림색 말

function timurHead(p, team) {
  p.paint(curve([[47, -7], [38, -16], [22, -17], [8, -8], [1, 8], [6, 25], [13, 12], [24, 2], [42, 0]]), INK.snow, { tone: 0.7, detail: plumeLine });
  face(p);
  beard(p, [[36, 39], [46, 45], [54, 43], [66, 37], [65, 50], [59, 64], [53, 70], [46, 59], [40, 49]], INK.ginger);
  p.paint(limb(51, 42, 1.8, 44, 45, 1.3), INK.ginger, { tone: 0.8 }).paint(limb(57, 42, 1.8, 65, 44, 1.3), INK.ginger, { tone: 0.8 });
  // 목과 귀를 덮는 사슬
  p.paint(curve([[29, 26], [22, 38], [20, 53], [31, 57], [41, 51], [37, 40], [40, 28]]), INK.silver, { tone: -0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
  // 꼭대기로 모이는 골
  p.paint(curve([[26, 26], [28, 14], [37, 3], [45, -5], [48, -12], [51, -5], [60, 3], [67, 13], [70, 25], [48, 25]]), INK.bronze, { tone: 0.9, detail: (x, y) => (Math.abs((((x - 48) / Math.max(4, (y + 20) * 0.5)) * 4 + 40) % 1) < 0.26 ? -1.5 : 0.3) });
  p.paint(limb(26, 26, 3.4, 70, 25, 3.4), team, { tone: 1 });
  for (const x of [34, 44, 66]) p.paint(ellipse(x, 25.8, 1.7, 1.7), INK.snow, { tone: 1.4 });
  p.paint(ellipse(56, 24.6, 3, 3.4), INK.rome, { tone: 1.1 }).paint(ellipse(48, -13, 2.4, 2.8), INK.rome, { tone: 1 });
}
function timurBody(p, team) {
  p.paint(curve([[32, 64], [64, 64], [69, 78], [48, 80], [27, 78]]), team, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(28, 78, 1.8, 68, 78, 1.8), INK.bronze, { tone: 0.8 });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [64, 70], [32, 70], [30, 58]]), INK.bronze, { tone: 0.3, detail: (x, y) => { const row = Math.floor(y / 4); return y % 4 < 1 ? -1.5 : (x + (row % 2) * 2.5) % 5 < 1 ? -1 : 0.3; } });
  p.paint(limb(31, 66, 2.6, 65, 66, 2.6), INK.rome, { tone: 0.6 }).paint(ellipse(48, 66, 3.6, 3.4), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 66, 1.6, 1.6), INK.leaf, { tone: 1 });
  // 구름무늬 깃
  p.paint(curve([[27, 50], [36, 45], [48, 47], [60, 45], [69, 50], [67, 57], [59, 55], [55, 60], [48, 64], [41, 60], [37, 55], [29, 57]]), INK.snow, { tone: 0.8 });
  p.paint(curve([[31, 50], [38, 47.6], [48, 49], [58, 47.6], [65, 50], [63, 53.6], [57, 52.6], [52, 57], [48, 60], [44, 57], [39, 52.6], [33, 53.6]]), team, { tone: 0.9, edge: false });
}
function timur(p, team) {
  horse(p, team, INK.cream, { mane: INK.snow, cloth: INK.bronze });
  // 목에 드리운 붉은 술
  p.paint(limb(76, 47, 1.4, 72, 58, 1.4), INK.bronze, { tone: 0.8 }).paint(curve([[70, 57], [75, 57], [76, 67], [72, 71], [68, 66]]), INK.rome, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.3) });
  p.place(0.76, 4, 3);
  p.paint(curve([[36, 47], [22, 50], [6, 60], [-8, 78], [4, 81], [14, 76], [26, 82], [42, 70]]), INK.rome, { tone: 0.1, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.4) % 7 < 1.6 ? -1 : 0.1) });
  timurBody(p, team);
  p.place();
  // 굽혀지지 않는 다리를 앞으로 뻗었다
  p.paint(limb(44, 56, 5, 60, 66, 3.8), INK.cream, { tone: 0.4 }).paint(limb(58, 65, 3.8, 66, 71, 3.2), INK.leather, { tone: 0.7 }).paint(ellipse(69, 72, 5, 3), INK.leather, { tone: 0.9 }).paint(limb(57, 62, 1.2, 60, 69, 1.2), INK.bronze, { tone: 1 });
  p.place(0.67, 8.5, 9);
  timurHead(p, team);
  p.place();
  // 말총을 단 철퇴를 치켜든 팔
  p.paint(limb(72, 53, 1.9, 79, 20, 1.9), INK.rome, { tone: 0.6 });
  p.paint(curve([[75, 25], [70, 32], [70, 41], [74, 36], [76, 42], [79, 35], [82, 39], [83, 30], [81, 24]]), INK.black, { tone: 0.9, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.2 : 0.4) });
  p.paint(ellipse(80, 14, 6.6, 7), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x - 74) % 4 === 0 ? -1.4 : 0.4) }).paint(ellipse(81.6, 6, 1.9, 2.2), INK.bronze, { tone: 1.3 }).paint(limb(75, 22.6, 1.8, 82, 24, 1.8), INK.bronze, { tone: 1.2 });
  p.paint(limb(53, 46, 4.6, 65, 52, 4.2), team, { tone: 0.7 }).paint(limb(65, 52, 3.4, 72, 48, 3.2), INK.bronze, { tone: 0.8 }).paint(ellipse(74, 46, 3.5, 3.4), INK.skin, { tone: 0.6 });
}

// ---- 바부르: 백로 깃을 꽂은 흰 터번과 초록 속모자, 옥빛 구름 깃을 두른 청동 갑옷, 튤립을 수놓은 등 뒤의 천, 안장에 매단 책, 당긴 활

// 끝이 뾰족한 짧은 염소수염
function baburBeard(p) {
  beard(p, [[41, 43], [48, 46], [54, 44], [64, 41], [63, 50], [58, 60], [54, 63], [50, 57], [44, 50]]);
  p.paint(limb(51, 42, 1.4, 46, 44, 1), INK.hair).paint(limb(57, 42, 1.4, 63, 43.4, 1), INK.hair);
}
function baburHead(p, team) {
  // 어깨로 드리운 터번 끝
  p.paint(curve([[31, 24], [20, 30], [15, 42], [18, 56], [26, 52], [28, 42], [37, 34]]), INK.snow, { tone: 0, detail: (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -1 : 0.2) });
  p.paint(curve([[31, 28], [28, 40], [31, 50], [40, 49], [42, 32]]), INK.hair, { tone: 0.2 });
  face(p);
  baburBeard(p);
  // 초록 속모자의 봉우리
  p.paint(curve([[37, 10], [41, -2], [47, -9], [53, -3], [58, 9]]), team, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) }).paint(ellipse(47, -9, 2.2, 2.4), INK.bronze, { tone: 1.2 });
  // 백로 깃
  p.paint(curve([[56, 14], [55, 2], [59, -9], [68, -16], [78, -16], [71, -9], [67, 0], [63, 13]]), INK.snow, { tone: 0.9, detail: plumeLine });
  // 겹겹이 감은 터번
  p.paint(curve([[25, 29], [22, 18], [29, 8], [44, 4], [60, 6], [71, 14], [73, 25], [60, 24], [44, 27]]), INK.snow, { tone: 0.6, detail: (x, y) => { const t = y * 1.1 + Math.abs(x - 50) * 0.42; return ((t % 5.4) + 5.4) % 5.4 < 1.1 ? -1.5 : 0.2; } });
  p.paint(limb(28, 26, 2.2, 66, 22, 2.2), team, { tone: 0.8 });
  p.paint(ellipse(60, 15, 4, 4.6), INK.bronze, { tone: 1.1 }).paint(ellipse(60, 15, 2.2, 2.8), INK.rome, { tone: 1.2 });
}
function baburBody(p, team) {
  p.paint(curve([[32, 64], [64, 64], [70, 79], [48, 81], [26, 79]]), team, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(27, 79, 1.8, 69, 79, 1.8), INK.bronze, { tone: 0.8 });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [64, 70], [32, 70], [30, 58]]), INK.bronze, { tone: 0.1, detail: (x, y) => { const row = Math.floor(y / 4); return y % 4 < 1 ? -1.5 : (x + (row % 2) * 2.5) % 5 < 1 ? -1 : 0.3; } });
  p.paint(limb(31, 67, 2.8, 65, 67, 2.8), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }).paint(curve([[52, 67], [58, 67], [60, 78], [56, 80], [53, 77]]), INK.snow, { tone: 0.2 });
  // 구름 깃
  p.paint(curve([[27, 50], [37, 45], [48, 47], [60, 45], [69, 50], [66, 57], [59, 55], [54, 61], [48, 65], [42, 61], [37, 55], [30, 57]]), INK.yellow, { tone: 0.7 });
  p.paint(curve([[31, 50], [38, 47.6], [48, 49], [58, 47.6], [65, 50], [63, 53.6], [57, 52.6], [52, 57.6], [48, 61], [44, 57.6], [39, 52.6], [33, 53.6]]), team, { tone: 0.8, edge: false });
}
function baburTulip(p, x, y, size, ink) {
  p.paint(limb(x, y, 0.7 * size, x, y + 6 * size, 0.7 * size), INK.leaf, { tone: 1 });
  p.paint(curve([[x - 3 * size, y - 4 * size], [x - 1.2 * size, y - 2.4 * size], [x, y - 5 * size], [x + 1.2 * size, y - 2.4 * size], [x + 3 * size, y - 4 * size], [x + 2.6 * size, y], [x, y + 1.8 * size], [x - 2.6 * size, y]]), ink, { tone: 1 });
}
function babur(p, team) {
  horse(p, team, INK.leather, { mane: INK.black, cloth: INK.bronze });
  baburTulip(p, 34, 70, 1, INK.rome);
  baburTulip(p, 45, 71, 1, INK.yellow);
  // 안장에 끈으로 맨 책
  p.paint(shape([[14, 53], [27, 50], [30, 63], [17, 67]], { round: 0.2 }), INK.rome, { tone: 0.5 }).paint(shape([[17, 66], [30, 62.6], [30.6, 65], [18, 69]], { round: 0.2 }), INK.cream, { tone: 1 });
  p.paint(limb(15, 60, 1, 29, 56.6, 1), INK.bronze, { tone: 1.2 }).paint(limb(21, 52, 1, 24, 66, 1), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 4);
  baburBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 50, 65, 4), INK.cream, { tone: 0.4 }).paint(limb(50, 64, 3.8, 51, 70, 3.6), INK.rome, { tone: 0.6 }).paint(ellipse(54, 72, 5.4, 3), INK.rome, { tone: 0.7 });
  p.place(0.66, 9, 11);
  baburHead(p, team);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.rome, tips: INK.snow });
  p.paint(limb(36, 44, 4.6, x, y, 3.8), team, { tone: 0.2 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 44, 4.4, 76, 34, 3.6), team, { tone: 0.6 }).paint(limb(68, 37.4, 3.8, 73, 35.2, 3.7), INK.bronze, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
  // 팔 앞으로 드리운 염소수염
  p.place(0.66, 9, 11);
  baburBeard(p);
  p.place();
}

// ---- 이스마일 1세: 두건 위로 높이 솟은 붉은 막대, 붉은 콧수염, 쇠그물 위의 거울 갑옷, 왼손에 쥔 활, 안장에 매단 황금 사과

function ismailMoustache(p) {
  p.paint(limb(51, 41, 1.8, 42, 45, 1.2), INK.ginger, { tone: 0.6 }).paint(limb(57, 41, 1.8, 66, 43, 1.2), INK.ginger, { tone: 0.8 });
}
function ismailHead(p) {
  p.paint(curve([[31, 28], [29, 38], [32, 46], [39, 45], [41, 32]]), INK.ginger, { tone: 0.2 });
  face(p);
  ismailMoustache(p);
  // 열두 주름을 잡은 붉은 막대
  p.paint(shape([[41, 10], [43, -13], [53, -13], [56, 9]], { round: 0.3 }), INK.rome, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) }).paint(ellipse(48, -13, 5, 2), INK.rome, { tone: 1.4 });
  p.paint(curve([[60, 14], [60, 2], [65, -8], [74, -14], [84, -12], [76, -6], [71, 2], [67, 13]]), INK.snow, { tone: 0.9, detail: plumeLine });
  p.paint(curve([[24, 29], [21, 18], [28, 8], [44, 4], [61, 6], [72, 14], [74, 25], [60, 24], [44, 27]]), INK.snow, { tone: 0.6, detail: (x, y) => { const t = y * 1.1 + Math.abs(x - 50) * 0.42; return ((t % 5.4) + 5.4) % 5.4 < 1.1 ? -1.5 : 0.2; } });
  p.paint(limb(27, 23, 1.7, 62, 9, 1.7), INK.rome, { tone: 0.8 });
  p.paint(ellipse(63, 16, 4.2, 4.8), INK.bronze, { tone: 1.1 }).paint(ellipse(63, 16, 2.3, 2.9), INK.water, { tone: 1.3 });
}
function ismailBody(p, team) {
  p.paint(curve([[32, 64], [64, 64], [71, 79], [48, 81], [25, 79]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(26, 79, 1.8, 70, 79, 1.8), INK.bronze, { tone: 0.8 });
  p.paint(curve([[33, 47], [63, 47], [67, 58], [64, 70], [32, 70], [29, 58]]), INK.steel, { tone: 0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.3) });
  p.paint(ellipse(50, 58, 9.4, 9), INK.steel, { tone: 1, detail: (x, y) => (Math.abs(Math.hypot(x - 50, y - 58) - 6.4) < 0.8 ? -1.4 : 0.3) }).paint(ellipse(50, 58, 2.8, 2.8), INK.bronze, { tone: 1.3 });
  p.paint(limb(31, 68, 2.8, 65, 68, 2.8), INK.rome, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }).paint(curve([[34, 68], [40, 68], [40, 79], [35, 80]]), INK.rome, { tone: 0.3 });
}
function ismailHero(p, team) {
  horse(p, team, INK.cream, { mane: INK.silver, cloth: INK.rome });
  p.paint(limb(20, 58, 0.9, 19, 66, 0.9), INK.leather, { tone: 0.6 }).paint(ellipse(19, 70, 4.2, 4), INK.bronze, { tone: 1.5 }).paint(limb(19, 66, 0.8, 21, 63.6, 0.8), INK.leaf, { tone: 0.8 });
  p.place(0.76, 4, 4);
  ismailBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 50, 65, 4), INK.cream, { tone: 0.4 }).paint(limb(50, 64, 3.8, 51, 70, 3.6), INK.yellow, { tone: 0.6 }).paint(ellipse(54, 72, 5.4, 3), INK.yellow, { tone: 0.7 });
  p.place(0.66, 9, 11);
  ismailHead(p);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.leather, tips: INK.bronze });
  p.paint(limb(36, 44, 4.6, x, y, 3.8), team, { tone: 0.2 }).paint(ellipse(x, y, 3.4, 3.2), INK.pale, { tone: 0.4 });
  p.paint(limb(53, 44, 4.4, 76, 34, 3.6), team, { tone: 0.6 }).paint(limb(68, 37.4, 3.8, 73, 35.2, 3.7), INK.steel, { tone: 0.9 }).paint(ellipse(80, 33, 3.4, 3.3), INK.pale, { tone: 0.5 });
  // 팔 앞으로 나온 콧수염
  p.place(0.66, 9, 11);
  ismailMoustache(p);
  p.place();
}

// ---- 잔 다르크: 투구를 쓰지 않은 짧은 검은 머리, 흰 갑옷과 금빛 겉옷, 백합을 뿌린 흰 깃발, 검은 말

function lily(p, x, y, size = 1) {
  p.paint(ellipse(x, y, 1.3 * size, 2.8 * size), INK.bronze, { tone: 1 }).paint(ellipse(x - 2.3 * size, y + 0.3 * size, 1.2 * size, 1.7 * size, -30), INK.bronze, { tone: 0.8 }).paint(ellipse(x + 2.3 * size, y + 0.3 * size, 1.2 * size, 1.7 * size, 30), INK.bronze, { tone: 0.8 });
}
function jeanneHead(p) {
  p.paint(ellipse(38, 32, 13, 15), INK.hair, { tone: 0.1 });
  face(p);
  // 귀 위에서 둥글게 자른 머리
  p.paint(shape([[25, 44], [23, 28], [28, 13], [40, 6], [54, 6], [66, 14], [70, 27], [69, 32], [64, 26], [60, 31], [55, 25], [50, 31], [45, 26], [42, 38], [36, 46]], { round: 0.4 }), INK.hair, { tone: 0.6, detail: (x, y) => (y > 13 && y < 18 ? 1 : Math.floor(x + y * 0.2) % 6 === 0 ? -0.8 : 0.1) });
  // 가리개를 올린 투구 대신 목을 감싼 쇠깃
  p.paint(limb(37, 47, 3.4, 60, 47, 3.2), INK.silver, { tone: 1 });
}
function jeanneBody(p, team) {
  p.paint(curve([[33, 47], [63, 47], [66, 58], [65, 74], [31, 74], [30, 58]]), INK.silver, { tone: 0.9, detail: (x) => (Math.abs(x - 50) < 1.2 ? 1 : 0) });
  p.paint(limb(33, 58, 1, 64, 57, 1), INK.steel, { tone: 0.2 });
  p.paint(ellipse(33, 51, 7, 6), INK.silver, { tone: 1.2 }).paint(ellipse(62, 51, 5.4, 5.4), INK.silver, { tone: 0.8 });
  p.paint(curve([[31, 66], [65, 66], [68, 76], [28, 76]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }).paint(limb(31, 66, 2, 65, 66, 2), INK.bronze, { tone: 0.9 });
  p.paint(limb(58, 52, 1.2, 58, 60, 1.2), INK.bronze, { tone: 1 }).paint(limb(55, 55, 1.2, 61, 55, 1.2), INK.bronze, { tone: 1 });
}
function jeanne(p, team) {
  // 머리 뒤로 길게 날리는 깃발
  p.paint(curve([[80, 5], [66, 1], [48, 2], [28, 0], [10, 3], [-5, 8], [7, 15], [-4, 25], [14, 27], [34, 25], [56, 28], [77, 25]], { round: 0.35 }), INK.snow, { tone: 0.7, detail: (x) => (Math.floor(x) % 13 < 2 ? -0.8 : 0.1) });
  p.paint(limb(13, 3.4, 1.1, 30, 1, 1.1), team, { tone: 0.6 }).paint(limb(14, 26, 1.1, 32, 24.4, 1.1), team, { tone: 0.6 }).paint(limb(66, 26, 1.1, 77, 24.4, 1.1), team, { tone: 0.6 });
  for (const [x, y] of [[11, 10], [20, 19], [73, 9], [69, 19]]) lily(p, x, y, 1.1);
  p.paint(limb(68, 64, 1.7, 80, 6, 1.7), INK.leather, { tone: 0.9 }).paint(shape([[81, 0], [84, 5], [80, 10], [78, 4]], { round: 0.6 }), INK.steel, { tone: 0.9 });
  p.line(INK.bronze,4,4,56,17,55).line(INK.bronze,4,17,55,23,51);
  horse(p, team, INK.black, { mane: INK.hair, cloth: INK.snow });
  p.place(0.74, 4, 4);
  jeanneBody(p, team);
  p.place();
  p.paint(limb(42, 57, 5, 48, 65, 4.2), INK.silver, { tone: 0.8 }).paint(ellipse(50, 69, 5.6, 3.4), INK.silver, { tone: 0.4 });
  p.place(0.74, 4, 4);
  jeanneHead(p);
  p.place();
  p.paint(limb(70, 54, 1.7, 73, 38, 1.7), INK.leather, { tone: 0.9 });
  p.paint(limb(52, 46, 4.4, 69, 46, 3.6), INK.silver, { tone: 1 }).paint(ellipse(71, 45, 3.8, 3.6), INK.steel, { tone: 0.9 });
}

// ---- 락슈미바이: 흰 터번과 진주 목걸이, 붉은 저고리와 바지, 칼 두 자루, 등 뒤에 천으로 묶은 양아들, 잿빛 말

function lakshmibaiHead(p) {
  // 어깨 뒤로 날리는 터번 끝과 땋은 머리
  p.paint(curve([[31, 24], [19, 25], [6, 20], [-3, 26], [6, 31], [-1, 38], [14, 37], [28, 36]]), INK.snow, { tone: 0.2, detail: (x, y) => (Math.floor(y + x * 0.2) % 5 === 0 ? -1 : 0.2) });
  p.paint(curve([[30, 28], [26, 40], [30, 54], [38, 55], [42, 34]]), INK.hair, { tone: 0.3 });
  face(p);
  p.line(INK.hair, 0, 63, 33, 66, 31, 1);
  p.paint(ellipse(57, 43.4, 3.2, 1.3), INK.rome, { tone: 0.8, edge: false });
  p.paint(curve([[31, 26], [33, 40], [38, 42], [40, 30], [54, 24], [64, 27], [64, 22], [44, 20]]), INK.hair, { tone: 0.5 });
  // 금 귀고리
  p.paint(ellipse(38, 44, 2.6, 3.4), INK.bronze, { tone: 1.4 });
  p.paint(curve([[27, 27], [24, 15], [33, 5], [48, 2], [63, 6], [71, 16], [70, 25], [58, 22], [43, 25]]), INK.snow, { tone: 0.7, detail: (x, y) => (Math.floor(y * 1.1 + Math.abs(x - 52) * 0.5) % 6 === 0 ? -1.5 : 0.2) });
  p.paint(limb(28, 25, 2, 69, 22, 2), INK.bronze, { tone: 0.9 });
  p.paint(ellipse(59, 14, 4.2, 4.8), INK.bronze, { tone: 1.2 }).paint(ellipse(59, 14, 2.2, 2.6), INK.rome, { tone: 1.3 }).paint(curve([[57, 10], [53, 0], [58, -9], [63, 0], [62, 10]]), INK.snow, { tone: 0.8, detail: plumeLine });
}
function lakshmibaiBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [64, 57], [63, 68], [67, 78], [48, 81], [28, 78], [33, 68], [32, 57]]), INK.rome, { tone: 0.6, detail: (x, y) => (y > 67 && Math.floor(x) % 7 === 0 ? -1.1 : 0.1) });
  p.paint(limb(29, 77, 1.8, 67, 77, 1.8), INK.bronze, { tone: 1 }).paint(limb(57, 48, 1.6, 42, 65, 1.6), INK.bronze, { tone: 1 });
  p.paint(limb(32, 66, 3.6, 64, 66, 3.6), team, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) });
  // 두 겹의 진주 목걸이
  for (const [x, y] of [[41, 48], [44, 52], [49, 54], [54, 52], [57, 48], [40, 53], [45, 58], [50, 59.6], [55, 57]]) p.paint(ellipse(x, y, 1.9, 1.9), INK.snow, { tone: 1 });
}
// 어머니의 등에 묶여 고개를 내민 아이
function damodar(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-9, 6), at(8, 5), at(11, 22), at(-8, 24)]), INK.leaf, { tone: 0.6 });
  p.paint(ellipse(...at(0, 0), 9 * size, 8.6 * size), INK.skin, { tone: 0.9, contrast: 2.4 });
  for (const dx of [0.6, 5.6]) p.paint(ellipse(...at(dx, 1), 1.1 * size, 1.9 * size), INK.hair, { tone: -1, edge: false });
  p.paint(curve([at(-10, -1), at(-10, -8), at(-2, -13), at(7, -10), at(9.6, -3), at(0, -5)]), INK.yellow, { tone: 0.8, detail: (px, py) => (Math.floor((py + px * 0.4) / size) % 4 === 0 ? -1.2 : 0.2) }).paint(ellipse(...at(3, -8), 1.8 * size, 1.8 * size), INK.rome, { tone: 1 });
}
const tulwar = (p, points, [x1, y1], [x2, y2]) => p.paint(curve(points), INK.steel, { tone: 1 }).paint(limb(x1, y1, 1.8, x2, y2, 1.8), INK.bronze, { tone: 1.1 });
function lakshmibai(p, team) {
  horse(p, team, INK.silver, { mane: INK.iron, cloth: team });
  damodar(p, 21, 38, 0.86);
  p.place(0.74, 4, 4);
  lakshmibaiBody(p, team);
  p.place();
  // 아이를 묶은 천
  p.paint(curve([[14, 46], [28, 50], [37, 47], [38, 51], [28, 55], [14, 52]]), INK.yellow, { tone: 0.5 });
  // 허리에 찬 또 한 자루
  p.paint(curve([[34, 58], [24, 67], [11, 71], [3, 70], [12, 76], [27, 72], [38, 62]]), INK.leather, { tone: 0.7 }).paint(limb(35, 59, 2.4, 40, 54, 1.8), INK.bronze, { tone: 1.2 }).paint(ellipse(5, 71, 2.4, 2.2), INK.bronze, { tone: 1 });
  p.paint(limb(42, 57, 5, 49, 65, 4.2), INK.rome, { tone: 0.8 }).paint(ellipse(51, 69, 5.4, 3), INK.leather, { tone: 0.7 });
  p.place(0.72, 6, 4);
  lakshmibaiHead(p);
  p.place();
  tulwar(p, [[72, 39], [82, 28], [87, 14], [85, 2], [92, 13], [90, 29], [76, 44]], [69, 38], [77, 45]);
  p.place(0.74, 4, 4);
  arm(p, INK.rome, [59, 53], [89, 51]);
  p.paint(limb(80, 52, 4.8, 83, 51.8, 4.8), INK.bronze, { tone: 1 });
  p.place();
}

// ---- 왕건: 해를 새긴 금빛 투구와 흰 깃, 넓은 얼굴과 짧은 수염, 비늘 갑옷에 흰 망토, 잿빛 말, 끝이 넓은 칼

function wanggeonHead(p, team) {
  // 뒤로 날리는 흰 깃
  p.paint(curve([[46, 4], [36, -8], [20, -8], [6, 4], [2, 22], [11, 14], [22, 9], [34, 9], [44, 12]], { round: 0.6 }), INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  face(p);
  beard(p, [[33, 40], [42, 45], [50, 46], [60, 44], [66, 38], [64, 48], [57, 54], [47, 54], [38, 49]]);
  p.dot(INK.skin, 0, 52, 44, 6, 2);
  p.paint(limb(50, 42, 1.5, 42, 44, 1.1), INK.hair).paint(limb(57, 42, 1.5, 65, 43, 1.1), INK.hair);
  p.paint(curve([[27, 27], [24, 43], [30, 54], [39, 49], [38, 37], [40, 28]]), INK.bronze, { tone: 0, detail: scales });
  p.paint(ellipse(47, 25, 21, 18), INK.bronze, { clip: (x, y) => y < 28, tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.1) });
  p.paint(limb(27, 28, 3, 68, 26, 3), team, { tone: 0.6 }).paint(limb(47, 8, 2.2, 47, 0, 1.6), INK.bronze, { tone: 1 });
  // 이마의 해
  for (let i = 0; i < 4; i += 1) p.paint(ellipse(57, 17, 1.4, 7.4, i * 45), INK.cream, { tone: 1, edge: false });
  p.paint(ellipse(57, 17, 3.6, 3.8), INK.rome, { tone: 1 });
}

function wanggeonBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(curve([[34, 45], [48, 53], [62, 45], [66, 51], [57, 58], [48, 60], [38, 58], [30, 51]]), INK.snow, { tone: 0.5 });
  p.paint(limb(33, 68, 2.8, 64, 68, 2.8), INK.black, { tone: 0.8 }).paint(ellipse(49, 68, 4.4, 3.8), INK.leaf, { tone: 1.1 });
}

function wanggeon(p, team) {
  // 바람에 날리는 흰 망토
  p.paint(curve([[36, 34], [22, 36], [6, 30], [1, 42], [7, 50], [2, 60], [16, 64], [32, 60], [44, 46]]), INK.snow, { tone: 0, detail: (x, y) => (Math.floor(x * 0.4 + y) % 8 < 2 ? -1 : 0.1) });
  horse(p, team, INK.iron, { mane: INK.snow, socks: INK.snow, cloth: team });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 1);
  wanggeonBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.bronze, { tone: -0.2, detail: scales }).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  wanggeonHead(p, team);
  p.place();
  // 자루가 길고 끝이 넓은 칼
  p.paint(limb(24, 68, 1.8, 74, 27, 1.8), INK.rome, { tone: 0.3 }).paint(ellipse(24, 68, 2.8, 2.8), INK.bronze, { tone: 1 });
  p.paint(curve([[70, 28], [76, 20], [82, 8], [93, -2], [94, 10], [89, 22], [78, 31]]), INK.steel, { tone: 0.7 }).line(INK.steel, 1, 77, 26, 90, 6, 1);
  p.paint(ellipse(73, 28, 3.6, 3.6), INK.bronze, { tone: 1 }).paint(curve([[71, 30], [76, 34], [74, 43], [69, 37]]), INK.snow, { tone: 0.4 });
  p.place(0.76, 4, 1);
  arm(p, team, [58, 53], [66, 60]);
  p.place();
}

// ---- 견훤: 검은 불꽃 투구와 은빛 수염, 검은 비늘 갑옷에 두른 범 가죽, 밤빛 말, 긴 창

const tigerFur = (x, y) => (Math.floor(x + Math.sin(y * 0.6) * 3) % 8 < 2 ? -3.4 : 0.2);

function gyeonhwonHead(p) {
  face(p, INK.tan);
  beard(p, [[31, 38], [40, 44], [50, 45], [61, 43], [67, 37], [67, 50], [60, 60], [51, 67], [43, 61], [35, 50]], INK.silver);
  p.dot(INK.tan, 0, 52, 44, 6, 2);
  p.paint(limb(50, 41, 1.8, 40, 45, 1.2), INK.silver, { tone: 1 }).paint(limb(57, 41, 1.8, 66, 44, 1.2), INK.silver, { tone: 1 });
  // 투구 위로 솟은 불꽃 장식
  for (const [x, tip, top, tone] of [[34, 24, -1, 0.3], [61, 72, -1, 0.4], [47, 47, -4, 0.9]]) p.paint(curve([[x - 6, 13], [x - 8, 2], [tip, top], [x + 7, 1], [x + 6, 13]]), INK.bronze, { tone });
  p.paint(curve([[27, 27], [24, 43], [30, 54], [38, 49], [37, 37], [39, 28]]), INK.black, { tone: 0.6, detail: scales });
  p.paint(ellipse(47, 25, 21, 18), INK.black, { clip: (x, y) => y < 28, tone: 1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.1) });
  p.paint(limb(27, 28, 3, 68, 26, 3), INK.bronze, { tone: 0.6 });
}

function gyeonhwonBody(p, team) {
  body(p, team, INK.black);
  p.paint(limb(33, 68, 2.8, 64, 68, 2.8), INK.leather, { tone: 0.6 }).paint(ellipse(49, 68, 4.4, 3.8), INK.bronze, { tone: 1 });
  // 두 어깨에 걸친 범 가죽
  p.paint(curve([[28, 48], [38, 43], [49, 52], [61, 43], [70, 48], [67, 57], [57, 57], [49, 62], [40, 58], [29, 57]]), INK.dawn, { tone: 0.8, detail: tigerFur });
}

function gyeonhwon(p, team) {
  // 등 뒤로 날리는 범 가죽과 꼬리
  p.paint(curve([[38, 34], [24, 32], [8, 28], [2, 38], [9, 44], [3, 54], [16, 60], [32, 58], [44, 46]]), INK.dawn, { tone: 0.3, detail: tigerFur });
  p.paint(limb(8, 52, 2.4, -2, 66, 2), INK.dawn, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 < 2 ? -3.2 : 0.2) });
  horse(p, team, INK.horse, { mane: INK.black, cloth: INK.black });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 3);
  gyeonhwonBody(p, team);
  p.place();
  p.paint(limb(43, 55, 5, 49, 65, 4), INK.black, { tone: 0.6, detail: scales }).paint(ellipse(51, 69, 5.6, 3.4), INK.leather, { tone: 0.6 });
  p.place(0.76, 4, 3);
  gyeonhwonHead(p);
  p.place();
  // 앞으로 겨눈 긴 창
  p.paint(limb(14, 62, 1.8, 84, 34, 1.8), INK.leather, { tone: 0.8 }).paint(ellipse(14, 62, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.paint(shape([[81, 31], [90, 25], [98, 28], [92, 34], [83, 38]], { round: 0.4 }), INK.steel, { tone: 0.8 }).line(INK.steel, 1, 84, 34, 95, 29, 1);
  p.paint(ellipse(82, 35, 3, 3.4), INK.bronze, { tone: 1 }).paint(curve([[78, 37], [84, 38], [83, 49], [77, 45]]), team, { tone: 0.5 });
  p.place(0.76, 4, 3);
  arm(p, team, [58, 55], [66, 60]);
  p.place();
}

// ---- 오다 노부나가: 높이 묶은 상투와 가는 콧수염, 서양식 가슴 갑옷, 붉은 안감을 댄 검은 망토, 화승총

function nobunagaHead(p) {
  // 뒤로 묶어 세운 머리
  p.paint(curve([[38, 12], [30, 5], [18, 2], [7, 7], [14, 11], [11, 20], [22, 18], [32, 21]], { round: 0.5 }), INK.hair, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1 : 0.2) });
  face(p);
  p.paint(ellipse(46, 25, 20, 16.5), INK.hair, { clip: (x, y) => y < 25 - (x - 46) * 0.2 || x < 34, tone: 0.4, detail: (x, y) => (Math.floor(x + y * 0.6) % 6 === 0 ? -0.9 : 0.1) });
  p.paint(limb(33, 11, 3, 35, 19, 3), INK.rome, { tone: 0.9 });
  p.line(INK.hair, -1, 46, 27, 53, 30, 3).line(INK.hair, -1, 57, 30, 64, 27, 3);
  p.paint(limb(55, 41.5, 1.4, 47, 43, 1), INK.hair).paint(limb(57, 41.5, 1.4, 65, 42.4, 1), INK.hair).paint(ellipse(57, 47.4, 2.2, 2.6), INK.hair);
}

function nobunagaBody(p, team) {
  body(p, team, INK.black);
  // 가운데가 솟은 서양식 가슴 갑옷
  p.paint(curve([[35, 48], [48, 46], [62, 48], [65, 58], [58, 69], [48, 72], [38, 69], [32, 58]], { round: 0.8 }), INK.steel, { tone: 0.5, detail: (x) => (Math.abs(x - 51) < 1.1 ? 1.3 : 0) });
  p.paint(limb(36, 50, 1.4, 61, 50, 1.4), INK.bronze, { tone: 0.9 }).paint(limb(35, 67, 1.6, 62, 67, 1.6), INK.bronze, { tone: 0.6 });
  // 주름 깃
  for (let x = 37; x <= 61; x += 4.8) p.paint(ellipse(x, 47, 3.2, 3), INK.snow, { tone: 0.6 });
}

function nobunaga(p, team) {
  // 붉은 안감이 보이는 검은 망토
  p.paint(curve([[36, 45], [22, 48], [6, 58], [-1, 74], [9, 74], [12, 83], [26, 80], [40, 82], [48, 62]]), INK.black, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 < 2 ? -0.9 : 0.1) });
  p.paint(curve([[36, 52], [27, 60], [21, 78], [27, 79], [38, 80], [44, 62]]), INK.rome, { tone: 0.2 });
  legs(p);
  nobunagaBody(p, team);
  // 허리에 찬 두 칼
  p.paint(limb(40, 69, 2.2, 14, 63, 1.8), INK.rome, { tone: 0.2 }).paint(limb(44, 70, 2, 55, 74, 2), INK.cream, { tone: 0.4 }).paint(ellipse(42, 69.5, 2.8, 3.2), INK.bronze, { tone: 1 });
  arm(p, team, [36, 54], [57, 59]);
  nobunagaHead(p);
  // 금장식을 한 화승총과 타는 심지
  p.paint(limb(50, 62, 4, 69, 55, 3), INK.horse, { tone: 0.6 }).paint(limb(66, 55.4, 2.2, 95, 46, 2), INK.iron, { tone: 0.9 });
  for (const [x, y] of [[60, 58.4], [78, 51.5], [88, 48.3]]) p.paint(ellipse(x, y, 2, 3), INK.bronze, { tone: 1 });
  p.paint(ellipse(71, 49.6, 2.8, 2.8), INK.dawn, { tone: 2 }).paint(curve([[70, 47], [67, 40], [72, 34], [71, 41], [74, 46]]), INK.snow, { tone: 0.6, edge: false });
  arm(p, team, [62, 53], [77, 55]);
}

// ---- 도요토미 히데요시: 햇살처럼 퍼진 금빛 투구, 작은 얼굴과 큰 눈, 금빛 겉옷, 등에 세운 표주박 깃발과 군배부채

function hideyoshiHead(p) {
  // 투구 뒤로 부챗살처럼 퍼진 금빛 창포잎
  for (let i = 0; i < 11; i += 1) {
    const a = Math.PI * (0.98 + i * 0.106);
    p.paint(limb(47 + Math.cos(a) * 14, 20 + Math.sin(a) * 9, 2.4, 47 + Math.cos(a) * 37, 21 + Math.sin(a) * 21, 1.2), INK.bronze, { tone: i % 2 ? 1.1 : 0.6 });
  }
  face(p);
  // 크게 뜬 눈과 주름, 가는 수염
  p.paint(limb(45, 28, 1.3, 52, 27, 1.1), INK.hair).paint(limb(58, 27, 1.1, 64, 28, 1.3), INK.hair);
  p.paint(limb(55, 42, 1.3, 47, 45, 0.9), INK.hair).paint(limb(57, 42, 1.3, 64, 44.4, 0.9), INK.hair).paint(ellipse(56, 48, 2.4, 3), INK.hair);
  p.line(INK.skin, 0, 40, 38, 43, 41, 1).line(INK.skin, 0, 66, 38, 64, 41, 1);
  p.paint(curve([[27, 27], [22, 40], [26, 50], [36, 47], [35, 36], [39, 26]]), INK.black, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 5 === 0 ? 1.2 : 0) });
  p.paint(ellipse(46, 24, 20, 14), INK.black, { clip: (x, y) => y < 25, tone: 0.8, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.2) });
  p.paint(limb(26, 25, 2.6, 68, 25, 2.6), INK.black, { tone: 1.1 }).paint(ellipse(51, 19, 4.4, 4.4), INK.rome, { tone: 0.9 });
}

function hideyoshiBody(p, team) {
  body(p, team, INK.black);
  // 금실로 짠 소매 없는 겉옷
  for (const [x, s] of [[35, 1], [62, -1]]) p.paint(curve([[x - 2, 47], [x + 7 * s, 47], [x + 8 * s, 60], [x + 5 * s, 78], [x - 9 * s, 77], [x - 6 * s, 60]], { round: 0.6 }), INK.bronze, { tone: s > 0 ? 0.7 : 0.3, detail: (px, py) => ((Math.floor(px / 4) + Math.floor(py / 4)) % 3 === 0 ? 0.9 : 0) }).paint(limb(x + 7 * s, 48, 1.3, x + 6 * s, 77, 1.3), INK.rome, { tone: 0.6 });
  p.paint(limb(33, 67, 2, 63, 67, 2), INK.rome, { tone: 0.5 });
}

const hisagoAt = (p, x, y, size, ink) => p.paint(ellipse(x, y, 5.6 * size, 5.8 * size), ink, { tone: 0.7 }).paint(ellipse(x, y - 8 * size, 3.4 * size, 3.6 * size), ink, { tone: 1 }).paint(limb(x, y - 11 * size, 1.2 * size, x + 1.6 * size, y - 14 * size, 1 * size), INK.leather, { tone: 0.6 }).paint(limb(x - 3 * size, y - 4.6 * size, 1.1 * size, x + 3 * size, y - 4.6 * size, 1.1 * size), INK.rome, { tone: 0.9 });

function hideyoshi(p, team) {
  // 등에 세운 표주박 깃대와 늘어뜨린 술
  p.paint(limb(28, 72, 1.8, 12, 20, 1.6), INK.leather, { tone: 0.6 });
  for (const [x, y] of [[4, 38], [21, 36]]) p.paint(limb(13, 25, 1.4, x, y, 1.1), INK.rome, { tone: 0.7 });
  hisagoAt(p, 11, 18, 1.1, INK.bronze);
  legs(p);
  hideyoshiBody(p, team);
  p.paint(limb(40, 70, 2.2, 15, 76, 1.8), INK.rome, { tone: 0.2 }).paint(ellipse(41, 69.8, 2.8, 3.2), INK.bronze, { tone: 1 }).paint(limb(44, 69, 2, 52, 67, 2), INK.cream, { tone: 0.4 });
  arm(p, team, [36, 54], [31, 66]);
  hideyoshiHead(p);
  // 붉은 해를 그린 군배부채
  p.paint(limb(76, 66, 1.8, 80, 32, 1.6), INK.leather, { tone: 0.7 });
  p.paint(curve([[80, 48], [70, 44], [70, 34], [79, 31], [70, 27], [72, 17], [82, 15], [91, 19], [91, 29], [83, 32], [90, 37], [89, 46]], { round: 0.7 }), INK.black, { tone: 0.9 }).paint(ellipse(80.4, 24, 5, 5), INK.rome, { tone: 0.9 }).paint(ellipse(79.6, 40, 4, 4), INK.bronze, { tone: 1 });
  arm(p, team, [62, 54], [76, 61]);
}

// ---- 조지 워싱턴: 분을 뿌려 뒤로 묶은 머리, 담황색 깃의 푸른 군복과 금빛 견장, 하늘색 어깨띠, 앞발을 든 흰 말, 높이 흔드는 삼각모

const dusted = (x, y) => (Math.floor(x + y * 0.7) % 5 === 0 ? -0.9 : 0.2);

function washingtonHead(p) {
  // 뒤로 묶어 검은 리본을 맨 머리
  p.paint(curve([[31, 32], [22, 38], [14, 50], [10, 62], [17, 61], [25, 51], [35, 43]]), INK.silver, { tone: 0.6, detail: dusted });
  p.paint(ellipse(25, 41, 5, 4), INK.black, { tone: 1 }).paint(curve([[24, 42], [16, 42], [11, 48], [18, 48]]), INK.black, { tone: 0.8 });
  face(p);
  p.paint(ellipse(46, 25, 20, 16.5), INK.silver, { clip: (x, y) => y < 25 - (x - 46) * 0.2 || x < 33, tone: 0.7, detail: dusted });
  for (const [x, y] of [[32, 34], [32, 40]]) p.paint(ellipse(x, y, 5.4, 3.6), INK.silver, { tone: 1, detail: dusted });
  p.line(INK.hair, 1, 47, 28, 53, 29, 2).line(INK.hair, 1, 58, 29, 63, 28, 2);
}

function washingtonBody(p, team) {
  p.paint(curve([[34, 62], [26, 71], [23, 80], [33, 78], [41, 70]]), team, { tone: -0.5 });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 69], [34, 69], [32, 57]]), team, { tone: 0.2 });
  p.paint(curve([[42, 48], [56, 48], [58, 58], [54, 69], [42, 69], [39, 58]]), INK.ginger, { tone: 1.9 });
  p.paint(curve([[45, 47], [53, 47], [52, 55], [48, 58], [45, 54]]), INK.snow, { tone: 0.8 });
  p.paint(limb(37, 50, 2.6, 59, 67, 2.6), INK.turk, { tone: 1.6 });
  for (const y of [54, 60, 66]) p.dot(INK.bronze, 4, 41, y, 2, 2).dot(INK.bronze, 4, 56, y, 2, 2);
  for (const x of [35, 62]) p.paint(ellipse(x, 49, 6.4, 3.6), INK.bronze, { tone: 1.2 }).line(INK.bronze, 2, x - 5, 53, x + 5, 53, 3);
}

// 손에 든 삼각모
function heldHat(p, x, y) {
  p.paint(shape([[x - 16, y + 2], [x - 5, y - 9], [x + 8, y - 8], [x + 17, y + 1], [x + 3, y + 7]], { round: 0.4 }), INK.black, { tone: 1.2 });
  p.line(INK.snow, 4, x - 14, y + 1, x - 4, y - 7, 1).line(INK.snow, 4, x - 4, y - 7, x + 8, y - 6, 1).line(INK.snow, 3, x + 8, y - 6, x + 15, y + 1, 1);
  p.paint(ellipse(x + 1, y - 2, 3.4, 3.4), INK.snow, { tone: 1 }).paint(ellipse(x + 1, y - 2, 1.6, 1.6), INK.black, { tone: 0.8 });
}

function washington(p, team) {
  horse(p, team, INK.snow, { mane: INK.silver, cloth: INK.leaf });
  // 금실을 두른 안장 덮개와 표범 가죽을 댄 안장 주머니
  p.paint(limb(27, 66, 1.8, 47, 69, 1.8), INK.bronze, { tone: 1 });
  p.place(0.74, 5, 0);
  washingtonBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream, { tone: 1 }).paint(limb(48, 62, 4.4, 50, 67, 4), INK.black, { tone: 0.8 }).paint(ellipse(52, 69, 5.8, 3.2), INK.black, { tone: 0.6 });
  p.paint(limb(28, 58, 1.3, 13, 70, 1.2), INK.steel, { tone: 0.8 }).paint(ellipse(29, 57, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.74, 5, 0);
  washingtonHead(p);
  arm(p, team, [60, 53], [79, 36]);
  heldHat(p, 84, 24);
  p.place();
}

// ---- 넬슨: 옆으로 쓴 이각모와 다이아몬드 깃털, 흰 머리, 빛을 잃은 오른쪽 눈, 비어서 가슴에 꽂은 오른쪽 소매, 네 개의 별, 왼손에 든 칼

function nelsonHead(p) {
  p.paint(ellipse(45, 27, 18, 16), INK.silver, { tone: 1, clip: (x, y) => y < 46 });
  face(p);
  p.paint(limb(32, 28, 3.6, 34, 44, 2.6), INK.silver, { tone: 1.1 }).paint(limb(61, 25, 2.6, 66, 30, 1.8), INK.silver, { tone: 1 });
  // 흐린 오른쪽 눈과 이마의 흉터
  p.dot(INK.silver, 4, 46, 33, 5, 4).line(INK.silver, 1, 45, 32, 51, 32, 1).line(INK.rome, 3, 42, 27, 50, 24, 1);
  // 옆으로 넓게 쓴 이각모
  p.paint(curve([[14, 25], [20, 12], [34, 3], [48, 0], [62, 3], [76, 12], [82, 25], [66, 22], [48, 20], [30, 22]]), INK.black, { tone: 0.8 });
  p.paint(curve([[14, 25], [30, 19], [48, 16], [66, 19], [82, 25], [66, 25], [48, 22], [30, 25]]), INK.bronze, { tone: 0.8 });
  // 튀르크 황제가 준 다이아몬드 깃털 장식
  for (const [x, y] of [[41, -4], [46, -7], [51, -7], [56, -4]]) p.paint(limb(48.5, 11, 1.2, x, y + 2, 1.1), INK.snow, { tone: 1.2 });
  p.paint(ellipse(48.5, 11, 4, 3.6), INK.snow, { tone: 1.2 }).paint(ellipse(48.5, 11, 1.8, 1.8), INK.rome, { tone: 1.2 });
}

function nelsonBody(p, team) {
  // 뒤로 갈라진 긴 옷자락
  p.paint(curve([[33, 60], [23, 72], [20, 83], [32, 82], [42, 70]]), INK.night, { tone: 1 });
  p.paint(curve([[35, 47], [61, 47], [66, 58], [66, 76], [31, 76], [30, 58]]), INK.night, { tone: 1.6 });
  p.paint(shape([[45, 47], [55, 47], [57, 76], [44, 76]], { round: 0.3 }), INK.snow, { tone: 0.4 });
  p.paint(curve([[43, 45], [57, 45], [56, 51], [50, 55], [44, 51]]), INK.black, { tone: 0.7 });
  // 진영의 색을 띤 어깨띠
  p.paint(limb(37, 50, 3, 61, 73, 3), team, { tone: 0.8 });
  for (const y of [57, 64, 71]) p.dot(INK.bronze, 4, 43, y, 2, 2).dot(INK.bronze, 4, 58, y, 2, 2);
  // 가슴의 별 넷
  for (const [x, y] of [[61, 55], [65, 61], [59, 62], [62, 68]]) p.paint(ellipse(x, y, 2.7, 2.7), INK.snow, { tone: 1.2 }).dot(INK.bronze, 4, x - 1, y - 1, 2, 2);
  // 비어서 가슴에 꽂은 소매
  p.paint(curve([[31, 50], [40, 51], [42, 60], [54, 63], [53, 68], [38, 68], [30, 61]]), INK.night, { tone: 2.2 }).paint(limb(52, 63, 1.8, 51, 68, 1.8), INK.bronze, { tone: 1 });
  for (const x of [32, 63]) p.paint(ellipse(x, 49, 6.5, 3.2), INK.bronze, { tone: 0.9 });
}

function nelsonSword(p, x, y) {
  p.paint(shape([[x - 1, y], [x + 12, y - 40], [x + 15, y - 44], [x + 15, y - 38], [x + 4, y + 1]], { round: 0.7 }), INK.steel, { tone: 1 });
  p.paint(limb(x - 4, y - 1, 2, x + 6, y + 3, 2), INK.bronze, { tone: 1 }).paint(limb(x, y + 2, 1.8, x - 2, y + 9, 1.8), INK.leather, { tone: 0.6 });
}

function nelson(p, team) {
  for (const [x, tone] of [[41, 0], [56, 0.5]]) p.paint(limb(x, 72, 5, x + 1, 80, 4.4), INK.snow, { tone: 0.3 + tone }).paint(ellipse(x + 2, 83, 7, 3.6), INK.black, { tone: 0.6 + tone });
  nelsonBody(p, team);
  nelsonHead(p);
  nelsonSword(p, 77, 54);
  arm(p, INK.night, [62, 53], [77, 58]);
}

// ---- 수보로프: 이마 위로 솟은 흰 머리 한 줌, 가슴을 풀어 헤친 흰 셔츠와 바람에 날리는 낡은 풀빛 망토, 붉은 바지와 짝짝이로 내려온 장화, 높이 든 칼

function suvorovHead(p) {
  p.paint(curve([[31, 24], [25, 32], [27, 44], [34, 46], [37, 34]]), INK.snow, { tone: 0.4 });
  face(p);
  // 이마와 뺨의 주름
  p.line(INK.skin, 1, 45, 25, 58, 24, 1).line(INK.skin, 1, 46, 21, 56, 20, 1).line(INK.skin, 1, 49, 41, 53, 46, 1);
  p.paint(limb(48, 30, 1.6, 56, 28, 1.4), INK.snow, { tone: 0.8 }).paint(limb(60, 28, 1.4, 66, 30, 1.2), INK.snow, { tone: 0.8 });
  p.paint(curve([[31, 32], [28, 20], [35, 12], [44, 11], [38, 20], [37, 32]]), INK.snow, { tone: 0.7 });
  // 새벽 수탉의 볏처럼 솟은 머리 한 줌
  p.paint(curve([[43, 17], [38, 7], [43, -3], [57, -6], [52, 1], [61, 2], [56, 8], [58, 16], [50, 14]]), INK.snow, { tone: 1.1, detail: (x, y) => (Math.floor(x * 1.2 + y * 0.6) % 5 === 0 ? -1.3 : 0) });
}

function suvorovBody(p) {
  p.paint(curve([[34, 47], [62, 47], [66, 57], [62, 70], [34, 70], [30, 57]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.4) % 9 === 0 ? -1.1 : 0) });
  p.paint(shape([[44, 46], [57, 46], [51, 60]], { round: 0.3 }), INK.skin, { tone: 0.5 });
  p.line(INK.leather, 1, 45, 48, 51, 58, 1).line(INK.leather, 1, 56, 48, 51, 58, 1).paint(limb(51, 57, 1.4, 51, 65, 1.4), INK.bronze, { tone: 1.2 }).paint(limb(48, 60, 1.4, 54, 60, 1.4), INK.bronze, { tone: 1.2 });
  p.paint(limb(34, 69, 3, 62, 69, 3), INK.leather, { tone: 0.7 }).paint(ellipse(50, 69, 3, 2.6), INK.bronze, { tone: 1.2 });
}

function suvorovCloak(p, team) {
  p.paint(curve([[37, 45], [27, 46], [17, 54], [6, 53], [3, 62], [10, 68], [7, 79], [20, 80], [30, 75], [40, 60]]), team, { tone: -0.1, detail: (x, y) => (Math.floor(x * 0.6 + y) % 9 === 0 ? -1 : 0.1) });
  p.paint(shape([[14, 61], [20, 59], [22, 66], [16, 68]], { round: 0.2 }), INK.hide, { tone: 0.2 });
}

function suvorov(p, team) {
  suvorovCloak(p, team);
  p.paint(limb(41, 71, 5.4, 39, 77, 4.8), INK.rome, { tone: 0.2 }).paint(limb(56, 71, 5.4, 60, 77, 4.8), INK.rome, { tone: 0.6 });
  // 한쪽 장화는 무릎까지 오고, 한쪽은 발목까지 흘러내렸다
  p.paint(limb(39, 75, 5, 39, 82, 4.8), INK.black, { tone: 0.7 }).paint(ellipse(41, 84, 7.4, 3.6), INK.black, { tone: 0.6 });
  p.paint(limb(60, 81, 5.4, 60, 83, 5), INK.black, { tone: 1.1 }).paint(ellipse(63, 84, 7.4, 3.6), INK.black, { tone: 0.9 });
  suvorovBody(p);
  p.paint(limb(37, 53, 5, 29, 63, 4.6), INK.snow, { tone: 0.2 }).paint(limb(29, 63, 4.4, 38, 68, 4), INK.snow, { tone: 0.4 }).paint(ellipse(40, 68, 3.6, 3.4), INK.skin, { tone: 0.5 });
  suvorovHead(p);
  p.paint(curve([[80, 34], [88, 18], [90, 2], [86, -10], [95, 2], [95, 20], [86, 37]]), INK.steel, { tone: 1.2 }).paint(limb(77, 33, 2, 89, 39, 2), INK.bronze, { tone: 1.2 });
  p.paint(limb(62, 52, 5.4, 74, 50, 4.8), INK.snow, { tone: 0.5 }).paint(limb(74, 50, 4.8, 81, 41, 4), INK.snow, { tone: 0.7 }).paint(ellipse(82, 38, 3.8, 3.8), INK.skin, { tone: 0.6 });
}

// ---- 곽거병: 수염 없는 앳된 얼굴, 이마를 드러낸 검은 투구와 바람에 눕는 두 갈래 붉은 깃, 검은 쇠미늘 갑옷(玄甲)과 길게 날리는 붉은 목도리, 등에 진 흰 깃 화살, 앞으로 뻗은 긴 창, 이마에 흰 점이 있는 붉은 말

const huoBlack = (x, y) => (scales(x, y) < -1.2 ? -0.6 : scales(x, y) < 0 ? 0.6 : 1.5);
function huoqubingHead(p) {
  p.paint(curve([[31, 25], [25, 36], [28, 46], [36, 45], [39, 30]]), INK.black, { tone: 0.9, detail: huoBlack });
  face(p);
  // 곧게 치켜 올라간 눈썹과 또렷한 눈
  for (const x of [46, 57]) p.dot(INK.snow, 4, x, 33, 6, 4).dot(INK.hair, -1, x + 2, 32, 3, 6).dot(INK.snow, 4, x + 3, 33, 1, 2);
  p.paint(limb(44, 30.4, 1.2, 52, 28.4, 1.5), INK.hair, { tone: 0.2 }).paint(limb(57, 28.4, 1.5, 65, 29.4, 1.1), INK.hair, { tone: 0.2 });
  // 이마로 흘러내린 머리카락
  p.paint(curve([[36, 25], [40, 32], [43, 25], [47, 30], [50, 24]]), INK.hair, { tone: 0.6 });
  // 뒤로 눕는 두 갈래 깃
  for (const [dy, tone] of [[0, 0.3], [-8, 1.1]]) p.paint(curve([[47, 3 + dy * 0.3], [34, -4 + dy], [18, -2 + dy], [4, 9 + dy], [16, 7 + dy], [28, 7 + dy], [42, 9 + dy * 0.3]]), INK.rome, { tone, detail: plumeLine });
  p.paint(curve([[29, 25], [31, 12], [40, 4], [50, 2], [60, 6], [67, 14], [69, 23], [50, 20]]), INK.black, { tone: 1.3, detail: (x) => (Math.floor(x) % 10 === 0 ? -1.3 : 0.2) });
  p.paint(limb(28, 24.4, 2.4, 69, 22.4, 2.4), INK.bronze, { tone: 0.9 }).paint(shape([[52, 22], [57, 10], [62, 21]], { round: 0.5 }), INK.bronze, { tone: 1.2 }).paint(ellipse(57, 18, 2, 2.4), INK.rome, { tone: 1.3 });
  p.paint(limb(48, 2, 3, 47, -1, 2.4), INK.bronze, { tone: 1 });
}
function huoqubingBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 79], [48, 82], [27, 79]]), team, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.black, { tone: 1, detail: huoBlack });
  p.paint(limb(32, 67, 2.4, 64, 67, 2.4), INK.leather, { tone: 0.9 }).paint(ellipse(48, 67, 3.4, 3), INK.bronze, { tone: 1.1 });
  p.line(INK.rome, 2, 38, 48, 45, 58, 2).line(INK.rome, 2, 58, 48, 51, 58, 2).paint(ellipse(48, 59, 3, 2.4), INK.rome, { tone: 1 });
}
const huoScarf = (p) => p.paint(curve([[40, 47], [28, 43], [16, 46], [4, 42], [-2, 48], [8, 54], [18, 55], [28, 54], [42, 54]]), INK.rome, { tone: 0.7, detail: plumeLine }).paint(curve([[38, 50], [26, 54], [16, 62], [7, 64], [12, 70], [24, 66], [40, 57]]), INK.rome, { tone: 0, detail: plumeLine });
const huoCollar = (p) => p.paint(curve([[34, 46], [48, 50], [63, 45], [65, 51], [50, 57], [34, 53]]), INK.rome, { tone: 1, detail: plumeLine });
function huoqubing(p, team) {
  horse(p, team, INK.terracotta, { mane: INK.black, socks: INK.snow, cloth: INK.black });
  p.paint(ellipse(79, 33, 2, 3), INK.snow, { tone: 1 });
  for (const [x, y] of [[61, 66], [67, 61], [72, 54]]) p.paint(ellipse(x, y, 2.2, 3), INK.rome, { tone: 1 });
  p.paint(limb(24, 44, 4.4, 31, 58, 4), INK.leather, { tone: 0.6 });
  for (const [x, y] of [[19, 32], [23, 30], [27, 32]]) p.line(INK.leather, 3, x, y, x + 1, y + 10, 1).paint(ellipse(x, y, 2, 3.6), INK.snow, { tone: 0.9 });
  p.place(0.76, 4, 1);
  huoScarf(p);
  huoqubingBody(p, team);
  huoCollar(p);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.black, { tone: 1.2 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.black, { tone: 0.9 });
  p.place(0.74, 5, 6);
  huoqubingHead(p);
  p.place();
  // 겨드랑이에 끼고 앞으로 뻗은 긴 창
  p.paint(limb(22, 60, 1.8, 88, 28, 1.6), INK.leather, { tone: 0.9 }).paint(shape([[84, 32], [86, 25], [96, 20], [89, 32]], { round: 0.5 }), INK.steel, { tone: 1.2 });
  p.paint(curve([[82, 33], [86, 29], [87, 36], [84, 42], [81, 38], [79, 42]]), INK.rome, { tone: 1, detail: plumeLine });
  p.paint(limb(36, 43, 5, 43, 52, 4), INK.black, { tone: 1.1, detail: huoBlack }).paint(ellipse(44, 51, 3.4, 3.2), INK.skin, { tone: 0.5 });
  p.paint(limb(53, 43, 4.8, 65, 41, 3.8), INK.black, { tone: 1.4, detail: huoBlack }).paint(limb(62, 41, 3.8, 66, 40, 3.8), INK.rome, { tone: 0.7 }).paint(ellipse(69, 38.6, 3.5, 3.3), INK.skin, { tone: 0.6 });
}

// ---- 유유: 이마가 뾰족한 은빛 투구와 뒤로 날리는 큰 붉은 깃, 두 판을 이은 갑옷과 붉은 목도리, 짚신을 삼던 삼베 띠, 두 손으로 휘두르는 자루 긴 칼(장도)
// 긴 칼을 휘둘러 여럿을 죽였다는 것은 『송서』에 나온다. 투구와 갑옷은 남북조의 벽돌 그림에서 떠올린 게임용 각색이다.

function liuyuHead(p) {
  p.paint(curve([[30, 25], [20, 34], [17, 50], [26, 56], [38, 51], [38, 38], [41, 27]]), INK.steel, { tone: 0.2, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.4 : 0.2) });
  face(p);
  p.paint(limb(49, 42, 1.7, 43, 46, 1.2), INK.hair).paint(limb(57, 42, 1.7, 64, 45, 1.2), INK.hair);
  beard(p, [[50, 47], [60, 47], [59, 54], [55, 58], [51, 54]]);
  for (const [d, tone] of [[7, 0.2], [0, 1]]) p.paint(curve([[47, 5 + d * 0.4], [38, -6 + d], [23, -8 + d], [8, 2 + d], [1, 20 + d], [14, 11 + d], [30, 7 + d], [45, 10 + d * 0.4]]), INK.rome, { tone, detail: plumeLine });
  p.paint(curve([[27, 28], [28, 14], [38, 5], [49, 2], [62, 6], [69, 16], [70, 25], [61, 23], [54, 30], [45, 24]]), INK.steel, { tone: 1.1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(limb(28, 27, 2.2, 45, 24, 2), INK.bronze, { tone: 1.1 }).paint(limb(45, 24, 2, 54, 30, 2), INK.bronze, { tone: 1.2 }).paint(limb(54, 30, 2, 70, 24, 2), INK.bronze, { tone: 0.9 });
  p.paint(limb(51, 4, 1.8, 54, 26, 1.8), INK.bronze, { tone: 1.2 }).paint(ellipse(50, 2, 3.8, 3.4), INK.bronze, { tone: 1.3 }).paint(ellipse(54, 18, 3.4, 4.2), INK.rome, { tone: 1.3 });
}
function liuyuBody(p, team) {
  // 등 뒤로 날리는 붉은 목도리 자락
  p.paint(curve([[36, 48], [24, 52], [10, 50], [2, 58], [12, 60], [6, 68], [20, 66], [34, 58]]), INK.rome, { tone: 0.7, detail: plumeLine });
  body(p, team, INK.steel);
  p.paint(shape([[37, 52], [61, 52], [63, 67], [35, 67]], { round: 0.15 }), INK.steel, { tone: 1, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 3) % 6 === 0 ? -1.3 : 0.3) });
  for (const x of [40, 58]) p.paint(limb(x, 47, 2, x, 54, 2), INK.leather, { tone: 0.9 }).paint(ellipse(x, 55, 1.6, 1.6), INK.bronze, { tone: 1.3 });
  p.paint(limb(34, 67, 2.8, 63, 67, 2.8), INK.sand, { tone: 0.9, detail: (x) => (Math.floor(x) % 4 < 2 ? -0.9 : 0.3) }).paint(limb(40, 68, 1.8, 37, 78, 1.4), INK.sand, { tone: 0.8 });
  p.paint(limb(37, 48, 3.8, 61, 48, 3.8), INK.rome, { tone: 1, detail: plumeLine });
}
function liuyu(p, team) {
  legs(p);
  liuyuBody(p, team);
  liuyuHead(p);
  // 두 손으로 쥔 자루 긴 칼. 어깨 위로 비스듬히 치켜든다
  p.paint(limb(47, 74, 2.2, 74, 46, 2.2), INK.leather, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.2) }).paint(ellipse(46, 75, 3, 3), INK.bronze, { tone: 1.2 });
  p.paint(curve([[72, 45], [80, 28], [86, 10], [88, -7], [95, 6], [95, 24], [88, 40], [79, 50]]), INK.steel, { tone: 1.3 }).line(INK.steel, 1, 77, 45, 89, 14, 1.4).paint(limb(70, 43, 2.4, 80, 52, 2.4), INK.bronze, { tone: 1.2 });
  arm(p, team, [36, 53], [55, 65]);
  arm(p, team, [62, 53], [67, 54]);
  for (const [x, y] of [[40, 57], [64, 57]]) p.paint(ellipse(x, y, 4.2, 4.2), INK.steel, { tone: 1 });
}

// ---- 완안아골타: 금빛 꼭대기에 흰 담비 털을 두른 모자와 뒤로 늘인 꼬리, 색실로 묶은 땋은 머리, 금빛 비늘 위의 흰 겉옷, 멀리 쏘는 활, 붉은 얼룩이 섞인 흰 말
// 흰 옷과 땋은 머리는 『대금국지』, 삼백이십 걸음을 넘긴 활과 붉은 얼룩의 흰 말은 『금사』 태조 본기에 나온다. 모자와 갑옷의 모양은 게임용 각색이다.

const agFur = (x, y) => ((Math.floor(x * 0.7) * 3 + Math.floor(y * 0.7) * 5) % 7 < 2 ? -1 : 0.4);
function agudaHead(p) {
  p.paint(curve([[34, 12], [20, 10], [8, 20], [2, 36], [4, 52], [12, 46], [17, 33], [27, 26], [36, 24]]), INK.snow, { tone: 0.8, detail: agFur }).paint(curve([[2, 42], [14, 40], [5, 57]]), INK.black, { tone: 0.8 });
  plait(p);
  p.paint(limb(33, 27, 4, 33, 41, 3), INK.hair, { tone: 0.4 });
  face(p);
  p.paint(limb(44, 29, 2.1, 53, 31.4, 1.7), INK.hair, { tone: 0.3 }).paint(limb(58, 31.4, 1.7, 65, 28.4, 2.1), INK.hair, { tone: 0.3 });
  p.paint(curve([[35, 37], [40, 44], [50, 47], [60, 46], [67, 40], [66, 50], [60, 59], [50, 60], [39, 51]]), INK.hair, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.3) }).paint(limb(47, 43, 1.8, 65, 43, 1.7), INK.hair, { tone: 0.6 });
  p.paint(curve([[31, 21], [33, 6], [42, -4], [51, -6], [60, -3], [66, 6], [68, 18], [48, 16]]), INK.bronze, { tone: 0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[23, 31], [25, 19], [36, 13], [52, 11], [66, 12], [73, 18], [74, 27], [62, 24], [48, 25], [34, 29]]), INK.snow, { tone: 1, detail: agFur });
  p.paint(ellipse(56, 5, 4, 4.4), INK.snow, { tone: 1 }).paint(ellipse(56, 5, 2.4, 2.8), INK.rome, { tone: 1.3 });
  ring(p);
}
function agudaBody(p) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.1) }).paint(limb(27, 79, 2, 69, 79, 2), INK.rome, { tone: 0.9 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.snow, { tone: 0.8 });
  // 왼쪽으로 여민 겉옷 사이로 보이는 금빛 비늘
  p.paint(curve([[44, 47], [61, 47], [66, 58], [64, 68], [55, 68]]), INK.bronze, { tone: 0.9, detail: scales }).paint(limb(43, 48, 2, 56, 68, 2), INK.rome, { tone: 1 });
  p.paint(limb(32, 68, 2.8, 64, 68, 2.8), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.3 });
  p.paint(curve([[30, 49], [38, 44], [48, 48], [60, 44], [66, 49], [58, 54], [48, 53], [37, 55]]), INK.hide, { tone: 0.8, detail: agFur });
}
function aguda(p) {
  horse(p, INK.rome, INK.snow, { mane: INK.ginger, cloth: INK.rome, socks: INK.ginger });
  // 흰 털에 섞인 붉은 얼룩
  for (const [x, y, w, h] of [[29, 63, 5, 3.6], [38, 74, 4, 3], [24, 70, 2.8, 2.4], [62, 72, 3.4, 2.6], [75, 47, 2.8, 2.2]]) p.paint(ellipse(x, y, w, h), INK.ginger, { tone: 0.8, edge: false });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.6), INK.bronze, { tone: 1.2 });
  p.paint(limb(27, 44, 4.6, 33, 59, 4), INK.leather, { tone: 0.6 }).paint(limb(26, 43, 4.6, 29, 42, 4.6), INK.bronze, { tone: 0.9 });
  for (const [x, y] of [[23, 32], [27, 30], [31, 32]]) p.line(INK.leather, 3, x, y, x + 1, y + 9, 1).paint(ellipse(x, y, 2, 3.4), INK.rome, { tone: 1 });
  p.place(0.76, 4, 1);
  agudaBody(p);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.snow, { tone: 0.6 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 6);
  agudaHead(p);
  p.place();
  const [x, y] = drawnBow(p, 82, 31, -16, { size: 1.12, wood: INK.jujube, tips: INK.snow });
  p.paint(limb(36, 43, 4.8, x, y, 3.8), INK.snow, { tone: 0.6 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 }).paint(ellipse(x + 1, y - 1, 1.6, 1.8), INK.bronze, { tone: 1.2 });
  p.paint(limb(53, 43, 4.6, 74, 35, 3.6), INK.snow, { tone: 0.9 }).paint(limb(71, 36, 4, 74, 35, 3.8), INK.hide, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 야율휴가: 흰 털을 두른 검은 모자와 날리는 두 갈래 귀밑머리, 금 띠를 두른 검은 갑옷과 흰 목도리, 양손에 하나씩 든 횃불, 흰 말
// 검은 갑옷과 흰 말은 『요사』 열전에서 경종이 적의 눈을 피하라고 바꾸어 준 것이고, 한 사람이 두 개씩 든 횃불은 『거란국지』의 전승이다. 모자와 갑옷의 모양은 게임용 각색이다.

const lockLine = (x, y) => (Math.floor(x * 0.5 + y * 0.9) % 4 === 0 ? -1 : 0.4);
function xiugeTorch(p, x, y, dx, dy, s = 1) {
  p.paint(limb(x, y, 1.9 * s, x + dx, y + dy, 2.4 * s), INK.leather, { tone: 0.8 }).paint(limb(x + dx * 0.86, y + dy * 0.86, 3 * s, x + dx, y + dy, 3.4 * s), INK.bronze, { tone: 0.8 });
  const [u, v] = [x + dx, y + dy];
  p.paint(curve([[u - 5 * s, v + s], [u - 8 * s, v - 7 * s], [u - 5 * s, v - 12 * s], [u - 6 * s, v - 20 * s], [u, v - 14 * s], [u + 2 * s, v - 18 * s], [u + 6 * s, v - 8 * s], [u + 5 * s, v + s]]), INK.rome, { tone: 1.3 });
  p.paint(curve([[u - 3 * s, v], [u - 4.4 * s, v - 6 * s], [u - 1.4 * s, v - 12 * s], [u + 3 * s, v - 6 * s], [u + 3 * s, v]]), INK.yellow, { tone: 1.5 });
}
function xiugeHead(p) {
  p.paint(curve([[34, 24], [24, 26], [12, 34], [2, 46], [0, 56], [10, 52], [20, 42], [34, 38]]), INK.hair, { tone: 0.6, detail: lockLine }).paint(limb(5, 47, 2.4, 11, 53, 2.4), INK.bronze, { tone: 1.3 });
  face(p);
  p.paint(limb(44, 29, 2.1, 53, 31, 1.7), INK.hair, { tone: 0.3 }).paint(limb(58, 31, 1.7, 65, 28.6, 2.1), INK.hair, { tone: 0.3 });
  p.paint(limb(56, 42.6, 1.8, 46, 46.6, 1.2), INK.hair, { tone: 0.6 }).paint(limb(58, 42.6, 1.8, 67, 46, 1.2), INK.hair, { tone: 0.6 }).paint(curve([[52, 48], [61, 48], [58, 57], [54, 57]]), INK.hair, { tone: 0.5 });
  p.paint(curve([[39, 24], [33, 32], [30, 46], [27, 58], [33, 62], [37, 50], [40, 38]]), INK.hair, { tone: 0.8, detail: lockLine }).paint(limb(26, 56, 2.2, 35, 58, 2.2), INK.bronze, { tone: 1.3 });
  p.paint(curve([[30, 21], [33, 7], [42, -2], [52, -4], [61, 0], [67, 9], [68, 19], [48, 16]]), INK.black, { tone: 1.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[23, 30], [25, 19], [36, 13], [52, 11], [66, 12], [73, 18], [74, 27], [62, 23], [48, 24], [34, 28]]), INK.snow, { tone: 1, detail: agFur });
  p.paint(ellipse(56, 5, 3.6, 4), INK.bronze, { tone: 1.4 });
}
function xiugeBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), INK.black, { tone: 0.8, detail: scales }).paint(limb(27, 79, 2, 69, 79, 2), INK.bronze, { tone: 1 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.black, { tone: 1.5, detail: scales });
  p.paint(limb(34, 54, 1.8, 63, 66, 1.8), INK.bronze, { tone: 1.1 }).paint(limb(32, 68, 2.8, 64, 68, 2.8), team, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.3 });
  p.paint(curve([[30, 49], [38, 44], [48, 48], [60, 44], [66, 49], [58, 54], [48, 53], [37, 55]]), INK.snow, { tone: 0.8, detail: agFur });
}
function xiuge(p, team) {
  xiugeTorch(p, 28, 42, -10, -16, 0.86);
  horse(p, team, INK.snow, { mane: INK.silver, cloth: INK.black, socks: INK.silver });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.6), INK.bronze, { tone: 1.2 });
  p.paint(limb(40, 45, 4.4, 28, 42, 3.4), INK.black, { tone: 1.2, detail: scales }).paint(ellipse(28, 42, 3.4, 3.2), INK.skin, { tone: 0.6 });
  p.place(0.76, 4, 1);
  xiugeBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.black, { tone: 1.2, detail: scales }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 5);
  xiugeHead(p);
  p.place();
  p.paint(limb(53, 44, 4.8, 65, 42, 4), INK.black, { tone: 1.4, detail: scales }).paint(limb(65, 42, 3.6, 73, 37, 3.4), INK.black, { tone: 1.2 });
  xiugeTorch(p, 74, 42, 9, -21, 1);
  p.paint(ellipse(75, 36, 3.5, 3.3), INK.skin, { tone: 0.7 });
}

// ---- 수레나: 가운데로 갈라 물결치게 빗은 머리와 금띠, 분 바른 얼굴, 금빛 비늘 갑옷과 보랏빛 비단 겉옷, 뿔과 힘줄로 지은 흰 활, 쇠비늘을 덮은 금빛 말
// 화장한 얼굴과 메디아식 가르마, 말까지 두른 갑옷은 플루타르코스의 크라수스 전 24장에 나온다. 빛깔과 활은 게임용 각색이다.

function surenaHead(p) {
  p.paint(curve([[36, 14], [24, 22], [17, 36], [10, 50], [4, 62], [14, 66], [25, 60], [34, 48], [40, 32]]), INK.hair, { tone: 0.6, detail: lockLine });
  p.paint(ellipse(49, 33, 17, 15.5), INK.pale, { tone: 1, contrast: 2 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x, 33, 4, 7).dot(INK.cream, 4, x + 2, 34, 1, 2).line(INK.black, 1, x - 3, 33, x + 5, 32, 2).line(INK.hair, 0, x - 1, 28, x + 4, 28.6, 1);
  p.line(INK.rome, 3, 54, 43, 58, 43, 2).line(INK.dawn, 4, 45, 41, 48, 41, 1).line(INK.dawn, 4, 62, 41, 64, 41, 1);
  p.paint(limb(49, 46, 1, 54, 48, 1.6), INK.hair, { tone: 0.6 }).paint(limb(60, 46, 1, 56, 48, 1.6), INK.hair, { tone: 0.6 });
  p.paint(curve([[56, 13], [44, 10], [33, 18], [30, 32], [27, 46], [34, 56], [40, 46], [41, 32], [48, 23], [56, 19]]), INK.hair, { tone: 0.8, detail: lockLine }).paint(curve([[55, 13], [64, 14], [70, 23], [71, 36], [67, 32], [63, 23], [56, 19]]), INK.hair, { tone: 0.5, detail: lockLine });
  p.paint(limb(31, 26, 1.9, 56, 17, 1.9), INK.bronze, { tone: 1.3 }).paint(limb(56, 17, 1.9, 70, 25, 1.9), INK.bronze, { tone: 1.1 }).paint(ellipse(56, 16, 3, 3.4), INK.rome, { tone: 1.3 }).paint(ellipse(36, 48, 2, 2.8), INK.bronze, { tone: 1.4 });
}
function surenaBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), team, { tone: 0.6, detail: scales }).paint(limb(27, 79, 2, 69, 79, 2), INK.bronze, { tone: 1.1 });
  p.paint(curve([[35, 47], [61, 47], [66, 58], [64, 71], [32, 71], [30, 57]]), INK.bronze, { tone: 0.8, detail: scales });
  p.paint(curve([[31, 48], [42, 45], [50, 52], [42, 60], [33, 72], [27, 64]]), team, { tone: 0.7 }).paint(limb(33, 68, 2.4, 64, 68, 2.4), INK.leather, { tone: 0.7 }).paint(ellipse(48, 68, 3.6, 3.2), INK.bronze, { tone: 1.3 }).paint(ellipse(46, 50, 3.2, 3.2), INK.rome, { tone: 1.1 });
}
function surena(p, team) {
  horse(p, team, INK.sand, { mane: INK.snow, cloth: team, socks: INK.snow });
  // 말의 가슴과 목을 덮은 쇠비늘
  p.paint(curve([[56, 52], [66, 42], [74, 46], [74, 58], [68, 70], [58, 70]]), INK.steel, { tone: 0.8, detail: scales }).paint(limb(58, 70, 1.8, 72, 62, 1.8), INK.bronze, { tone: 1.1 });
  p.paint(limb(24, 44, 4.4, 31, 58, 4), INK.leather, { tone: 0.6 });
  for (const [x, y] of [[17, 33], [21, 30], [25, 30], [29, 32]]) p.line(INK.leather, 3, x, y, x + 1, y + 10, 1).paint(ellipse(x, y, 2, 3.6), INK.snow, { tone: 0.9 });
  p.paint(curve([[36, 46], [24, 48], [10, 56], [0, 69], [10, 72], [22, 68], [36, 70]]), team, { tone: 0.3, detail: plumeLine });
  p.place(0.76, 4, 1);
  surenaBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.8 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.bronze, { tone: 0.9 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 4);
  surenaHead(p);
  p.place();
  const [x, y] = drawnBow(p, 80, 32, -14, { size: 0.98, wood: INK.cream, tips: INK.rome });
  p.paint(limb(37, 43, 4.6, x, y, 3.6), INK.bronze, { tone: 0.6, detail: scales }).paint(ellipse(x, y, 3.3, 3.2), INK.pale, { tone: 0.6 });
  p.paint(limb(53, 44, 4.6, 74, 35, 3.6), INK.bronze, { tone: 0.9, detail: scales }).paint(ellipse(78, 33, 3.4, 3.3), INK.pale, { tone: 0.8 });
}

// ---- 크리슈나데바라야: 금장미를 수놓은 흰 옷과 비단을 감은 높은 금빛 모자, 다이아몬드 목걸이, 맨발, 금띠를 두른 흰 말, 등 뒤의 흰 해가리개
// 옷과 모자, 목걸이와 맨발은 파이스의 여행기에 나온다. 말의 차림은 게임용 각색이다. 깃발의 멧돼지와 해, 달, 칼은 비자야나가르의 문장이다.

function krishnadevarayaHead(p, team) {
  p.paint(curve([[29, 26], [22, 36], [22, 51], [32, 56], [39, 46], [38, 28]]), INK.hair, { tone: 0.4, detail: lockLine });
  p.paint(ellipse(49, 33, 18, 16.5), INK.skin, { tone: 0.8, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 4, 6).dot(INK.cream, 4, x + 2, 33, 2, 2).line(INK.black, 1, x - 2, 28, x + 5, 28.4, 2);
  for (const [x, y] of [[43, 41], [47, 45], [62, 42], [41, 36]]) p.dot(INK.skin, 1, x, y);
  p.paint(curve([[44, 42], [50, 40], [56, 41], [63, 40], [69, 37], [67, 43], [60, 45], [55, 43.6], [49, 45], [42, 46], [38, 42]]), INK.hair, { tone: 0.5 }).line(INK.rome, 2, 53, 47.4, 58, 47, 1.4);
  p.paint(curve([[28, 26], [27, 12], [31, 1], [40, -6], [52, -6], [62, 1], [68, 12], [70, 25], [48, 23]]), INK.bronze, { tone: 0.9, detail: (x, y) => (Math.hypot((((x + (Math.floor((y + 60) / 7) % 2) * 5) % 10) + 10) % 10 - 5, ((y + 70) % 7) - 3.5) < 1.6 ? 1.6 : -0.2) });
  p.paint(curve([[24, 30], [24, 19], [38, 13], [58, 12], [72, 18], [72, 27], [56, 25], [40, 28]]), INK.snow, { tone: 1, detail: (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2) });
  p.paint(ellipse(57, 18, 4.4, 5), INK.bronze, { tone: 1.3 }).paint(ellipse(57, 18, 2.4, 3), INK.rome, { tone: 1.2 }).paint(ellipse(33, 45, 3.6, 4.6), INK.bronze, { tone: 1.2 }).paint(ellipse(33, 45, 1.4, 2), team, { tone: 0.6 });
}
function krishnadevarayaBody(p, team) {
  p.paint(curve([[33, 46], [63, 46], [69, 58], [70, 79], [58, 81], [48, 79], [38, 81], [26, 79], [28, 58]]), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.2) });
  for (const [x, y] of [[34, 57], [36, 74], [46, 75], [58, 74], [63, 57], [48, 63]]) p.paint(ellipse(x, y, 2.8, 2.7), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 1, 1), INK.rome, { tone: 0.9 });
  p.paint(limb(29, 67, 3, 68, 67, 3), team, { tone: 0.8 }).paint(ellipse(49, 67, 3.8, 3.4), INK.bronze, { tone: 1.3 });
  for (let k = -4; k <= 4; k += 1) p.paint(ellipse(49 + k * 3, 55 - k * k * 0.42, 1.9, 2.1), k ? INK.bronze : INK.water, { tone: k ? 1.3 : 1.6 });
}
function krishnadevaraya(p, team) {
  // 술을 드리운 흰 해가리개
  p.paint(limb(17, 70, 1.6, 20, 10, 1.5), INK.bronze, { tone: 0.8 }).paint(curve([[2, 21], [5, 11], [12, 5], [20, 3], [29, 5], [37, 11], [41, 21], [21, 17]]), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(Math.atan2(y - 32, x - 21) * 7) % 2 ? -1 : 0.3) }).paint(ellipse(20.6, 2.6, 2.4, 2.6), INK.bronze, { tone: 1.3 });
  for (let k = 0; k < 8; k += 1) p.paint(ellipse(3 + k * 5.2, 22 - Math.sin((k / 7) * Math.PI) * 3.4, 2, 2.8), k % 2 ? INK.bronze : team, { tone: 1.1 });
  horse(p, team, INK.snow, { mane: INK.hair, socks: INK.bronze, cloth: team });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.8), INK.bronze, { tone: 1.3 });
  p.place(0.76, 4, 1);
  krishnadevarayaBody(p, team);
  p.place();
  p.paint(limb(42, 60, 5, 50, 67, 4), INK.snow, { tone: 0.5 }).paint(limb(50, 67, 3, 52, 73, 2.6), INK.skin, { tone: 0.6 }).paint(ellipse(54.6, 75, 4.4, 2.3), INK.skin, { tone: 0.9 }).paint(limb(49.6, 71, 1.4, 54, 70.4, 1.4), INK.bronze, { tone: 1.3 });
  p.place(0.74, 5, 5);
  krishnadevarayaHead(p, team);
  p.place();
  p.paint(limb(53, 44, 4.8, 65, 42, 4), INK.snow, { tone: 0.8 }).paint(limb(65, 42, 3, 73, 37, 2.8), INK.skin, { tone: 0.7 }).paint(limb(68, 40.6, 3.1, 70, 39.4, 3.1), INK.bronze, { tone: 1.3 });
  // 짧고 넓은 굽은 칼
  p.paint(limb(71, 40, 1.8, 78, 34, 1.8), INK.bronze, { tone: 1.1 }).paint(limb(74, 32, 1.6, 80, 39, 1.6), INK.bronze, { tone: 1.2 }).paint(curve([[76, 34], [81, 22], [84, 8], [93, 1], [93, 14], [88, 27], [80, 37]]), INK.steel, { tone: 0.9 }).line(INK.steel, 4, 82, 28, 90, 7, 1).paint(ellipse(75.4, 36.4, 3.2, 3.1), INK.skin, { tone: 1 });
}

// ---- 아부 무슬림: 검은 터번과 어깨까지 내린 긴 머리, 큰 눈과 숱 많은 수염, 긴 검은 옷과 짧은 다리, 등 뒤의 두 검은 깃발 ‘그늘’과 ‘구름’, 도장이 반만 찍힌 편지
// 키 작고 가무잡잡하며 큰 눈과 넓은 이마, 긴 머리와 긴 등, 짧은 다리를 지녔다는 말은 이븐 할리칸의 인명사전에, 두 깃발과 반쪽 도장은 타바리의 역사에 나온다. 터번과 옷의 모양은 게임용 각색이다.

function abumuslimFlag(p, x, top, w, tone) {
  p.paint(limb(x, 82, 1.7, x, top, 1.6), INK.leather, { tone: 0.8 }).paint(ellipse(x, top - 3, 2.8, 3.8), INK.silver, { tone: 1.2 });
  p.paint(curve([[x - 1, top + 2], [x - w * 0.4, top - 1], [x - w, top + 4], [x - w * 0.86, top + 13], [x - w, top + 23], [x - w * 0.5, top + 20], [x - 1, top + 24]]), INK.black, { tone, detail: (u, v) => (Math.floor(u * 0.8 + v * 0.3 + 60) % 7 === 0 ? -1 : 0.2) });
  for (const [a, b] of [[0.26, 9], [0.48, 11], [0.68, 10]]) p.paint(limb(x - w * a, top + b, 1, x - w * (a - 0.13), top + b + 3, 1), INK.silver, { tone: 1.2, edge: false });
}
function abumuslimHead(p, team) {
  p.paint(curve([[36, 18], [25, 26], [19, 40], [15, 56], [22, 66], [33, 62], [40, 48], [41, 30]]), INK.black, { tone: 0.9, detail: lockLine });
  p.paint(ellipse(49, 33, 17, 15.5), INK.tan, { tone: 0.9, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 5, 7).dot(INK.cream, 4, x + 2, 33, 2, 2).line(INK.black, 1, x - 2, 27.6, x + 5, 28.6, 2);
  p.paint(curve([[35, 37], [42, 43], [48, 42], [54, 41], [61, 41], [67, 35], [66, 49], [60, 61], [53, 66], [45, 59], [37, 49]]), INK.black, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.4) }).line(INK.tan, 0, 52, 46, 58, 46, 1.6);
  p.paint(curve([[34, 14], [40, 2], [50, -4], [60, 3], [64, 14]]), INK.night, { tone: 0.8 });
  p.paint(curve([[25, 28], [22, 16], [33, 7], [56, 5], [72, 13], [74, 24], [57, 24], [40, 28]]), INK.black, { tone: 1.3, detail: (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 === 0 ? -1.3 : 0.2) });
  p.paint(ellipse(59, 15, 4, 4.4), INK.silver, { tone: 1.3 }).paint(ellipse(59, 15, 1.9, 2.2), team, { tone: 1 });
}
function abumuslimBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [67, 60], [71, 80], [58, 82], [48, 80], [38, 82], [25, 80], [30, 60]]), INK.black, { tone: 1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.2) });
  p.paint(limb(48, 49, 2, 48, 79, 2), INK.silver, { tone: 0.9 }).paint(limb(26, 79.6, 1.8, 70, 79.6, 1.8), INK.silver, { tone: 1 });
  p.paint(limb(32, 66, 3, 65, 66, 3), team, { tone: 1.2 }).paint(ellipse(48, 66, 3.8, 3.4), INK.silver, { tone: 1.3 });
}
function abumuslim(p, team) {
  abumuslimFlag(p, 21, 4, 25, 1.1); abumuslimFlag(p, 88, 12, 21, 0.8);
  p.place(0.92, 4, 7);
  p.paint(ellipse(40, 83, 7.6, 3.6), INK.leather, { tone: 0.4 }).paint(ellipse(58, 83, 7.6, 3.6), INK.leather, { tone: 0.7 });
  abumuslimBody(p, team);
  abumuslimHead(p, team);
  p.paint(limb(37, 51, 5.8, 29, 60, 4.8), INK.black, { tone: 1.3 }).paint(shape([[14, 53], [30, 50], [33, 66], [17, 69]], { round: 0.08 }), INK.cream, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.18) % 4 === 0 && x > 18 && x < 29 && y < 62 ? -2 : 0.2) }).paint(ellipse(25, 63, 3.4, 3.4), INK.rome, { tone: 1.1, clip: (x) => x < 25 }).paint(ellipse(31, 62, 3.6, 3.4), INK.tan, { tone: 0.6 });
  p.paint(limb(61, 51, 5.8, 72, 47, 4.8), INK.black, { tone: 1.6 }).paint(limb(72, 47, 3.4, 79, 40, 3.2), INK.tan, { tone: 0.7 }).paint(limb(79, 40, 1.8, 84, 34, 1.4), INK.tan, { tone: 0.9 });
  p.place();
}

// ---- 양소: 금빛 날개 투구와 자줏빛 술, 바람에 날리는 아름다운 긴 수염, 자줏빛 전포, 무제가 내린 대나무 채찍, 금 장식을 두른 검은 말
// 아름다운 수염과 우람한 모습, 대나무 채찍은 『수서』에 나온다. 투구와 전포, 말의 빛깔은 게임용 각색이다.

function yangsuHead(p, team) {
  p.paint(curve([[34, 22], [20, 13], [11, 18], [14, 29], [22, 36], [25, 49], [35, 47], [38, 30]]), INK.bronze, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  face(p);
  p.paint(limb(44, 29, 2.1, 53, 31.2, 1.6), INK.hair, { tone: 0.3 }).paint(limb(58, 31.2, 1.6, 65, 28.6, 2), INK.hair, { tone: 0.3 });
  // 왼쪽으로 날리는 세 갈래 수염
  p.paint(curve([[44, 45], [54, 47], [64, 42], [63, 56], [57, 70], [46, 82], [30, 88], [38, 76], [42, 62]]), INK.hair, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.8 + y * 0.3) % 4 === 0 ? -1 : 0.4) });
  p.paint(limb(51, 42.4, 1.9, 42, 50, 1.2), INK.hair, { tone: 0.6 }).paint(limb(57, 42.4, 1.9, 67, 48, 1.2), INK.hair, { tone: 0.6 });
  p.paint(curve([[46, 7], [36, 0], [24, 0], [14, 8], [10, 22], [20, 13], [33, 9], [44, 12]]), team, { tone: 1.3, detail: plumeLine });
  p.paint(curve([[63, 20], [75, 9], [84, 13], [79, 25], [71, 31], [66, 28]]), INK.bronze, { tone: 0.8 });
  p.paint(curve([[28, 28], [29, 15], [38, 7], [49, 5], [61, 8], [68, 17], [69, 26], [48, 23]]), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 10 === 0 ? -1.1 : 0.2) });
  p.paint(limb(27, 27, 2.6, 69, 24, 2.6), INK.steel, { tone: 1.1 }).paint(curve([[56, 9], [62, 17], [56, 26], [50, 18]]), INK.steel, { tone: 1.3 }).paint(ellipse(56, 17.4, 2.4, 3.2), team, { tone: 1.4 });
}
function yangsuBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 79], [48, 82], [27, 79]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(28, 78, 1.8, 68, 78, 1.8), INK.bronze, { tone: 0.9 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.steel, { tone: 0.8, detail: scales });
  for (const x of [41, 56]) p.paint(ellipse(x, 57, 6.4, 6), INK.bronze, { tone: 0.8 }).paint(ellipse(x, 57, 3.6, 3.2), INK.bronze, { tone: 1.5 });
  p.paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 3.8, 3.2), INK.bronze, { tone: 1.3 });
}
function yangsu(p, team) {
  horse(p, team, INK.black, { mane: INK.black, socks: INK.snow, cloth: team });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.8), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  p.paint(curve([[42, 45], [28, 45], [14, 50], [0, 48], [-6, 58], [4, 62], [-4, 72], [12, 76], [28, 73], [40, 62]]), team, { tone: 0.7, detail: plumeLine });
  yangsuBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.steel, { tone: 0.6, detail: scales }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.black, { tone: 0.9 });
  p.place(0.74, 5, 5);
  yangsuHead(p, team);
  p.place();
  p.paint(limb(53, 44, 4.8, 66, 42, 4), INK.steel, { tone: 0.8, detail: scales }).paint(limb(66, 42, 3.6, 72, 36, 3.4), team, { tone: 0.9 });
  // 앞으로 내뻗은 마디 굵은 대나무 채찍
  p.paint(limb(70, 38, 2.2, 88, 6, 1.7), INK.bamboo, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -1.6 : 0.3) }).paint(curve([[86, 6], [91, 7], [94, 18], [90, 25], [87, 15]]), INK.rome, { tone: 1.1, detail: plumeLine }).paint(ellipse(74, 34, 3.5, 3.3), INK.skin, { tone: 0.7 });
}

// ---- 이원호: 붉은 안을 댄 흰 모전 관과 뒤로 늘어진 붉은 매듭 끈, 흰 소매 좁은 옷과 금 허리띠, 큰 귀고리, 높이 든 굽은 칼, 붉은 술을 단 검은 말
// 둥근 얼굴과 높은 코, 흰 옷, 관과 끈은 『송사』 하국전에 나온다. 칼과 말의 빛깔은 게임용 각색이다.

const liKnot = (x, y) => (Math.floor(x * 0.6 + y) % 5 === 0 ? -1.1 : 0.3);
function liyuanhaoHead(p) {
  p.paint(curve([[33, 13], [21, 10], [10, 18], [3, 32], [-2, 48], [6, 46], [13, 34], [22, 25], [35, 23]]), INK.rome, { tone: 0.8, detail: liKnot }).paint(curve([[33, 17], [24, 24], [17, 37], [15, 53], [22, 50], [27, 38], [36, 26]]), INK.rome, { tone: 1.1, detail: liKnot });
  p.paint(limb(33, 26, 4, 33, 41, 3), INK.hair, { tone: 0.4 });
  face(p);
  p.paint(curve([[64, 30], [71, 37], [69, 41], [63, 40]]), INK.skin, { tone: 0.9 });
  p.paint(limb(45, 29, 1.9, 53, 31, 1.6), INK.hair, { tone: 0.3 }).paint(limb(58, 31, 1.6, 65, 28, 1.9), INK.hair, { tone: 0.3 });
  p.paint(curve([[35, 37], [40, 44], [50, 48], [60, 47], [67, 41], [66, 49], [59, 56], [48, 55], [38, 48]]), INK.hair, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.3) }).paint(limb(54, 43, 1.8, 67, 43, 1.6), INK.hair, { tone: 0.6 });
  p.paint(curve([[27, 27], [30, 8], [38, -4], [50, -8], [61, -3], [68, 9], [70, 25], [48, 21]]), INK.snow, { tone: 1, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 11 === 0 ? -0.8 : 0.1) });
  p.paint(curve([[24, 30], [25, 21], [48, 14], [72, 19], [73, 27], [48, 24]]), INK.rome, { tone: 1 }).paint(limb(26, 21, 1.8, 71, 18, 1.8), INK.bronze, { tone: 1.3 });
  p.paint(curve([[57, -3], [63, 5], [58, 15], [51, 6]]), INK.bronze, { tone: 1.3 }).paint(ellipse(57, 6, 2.6, 3.2), INK.rome, { tone: 1.3 });
  p.paint(ellipse(34, 44, 4.4, 4.8), INK.bronze, { tone: 1.4 }).paint(ellipse(34, 44, 1.8, 2.1), INK.black, { tone: 0.4 });
}
function liyuanhaoBody(p) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.1) }).paint(limb(27, 79, 2, 69, 79, 2), INK.rome, { tone: 0.9 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.snow, { tone: 0.8 });
  p.paint(curve([[36, 47], [44, 47], [62, 66], [57, 69]]), INK.rome, { tone: 0.9 });
  p.paint(limb(32, 67, 2.8, 64, 67, 2.8), INK.bronze, { tone: 1.1 });
  for (const x of [38, 47, 56]) p.paint(limb(x, 69, 1.3, x, 77, 1.3), INK.bronze, { tone: 0.8 });
}
function liyuanhao(p) {
  horse(p, INK.rome, INK.black, { mane: INK.hair, socks: INK.snow, cloth: INK.rome });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y + 2, 2.6, 4), INK.rome, { tone: 1.2 }).paint(ellipse(x, y - 1, 2, 2), INK.bronze, { tone: 1.3 });
  p.place(0.76, 4, 1);
  liyuanhaoBody(p);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.snow, { tone: 0.8 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.black, { tone: 0.9 });
  // 허리 뒤의 활집과 화살
  p.paint(limb(31, 58, 4.4, 22, 70, 3.6), INK.leather, { tone: 0.8 });
  for (const [x, y] of [[30, 48], [34, 47], [37, 49]]) p.line(INK.bamboo, 3, x, y, x - 2, 58, 1.2).paint(ellipse(x, y - 1, 2, 3), INK.snow, { tone: 1 });
  p.place(0.74, 5, 6);
  liyuanhaoHead(p);
  p.place();
  p.paint(limb(36, 43, 5, 46, 51, 4), INK.snow, { tone: 0.8 }).paint(ellipse(47, 51, 3.4, 3.2), INK.skin, { tone: 0.5 });
  // 높이 든 굽은 칼
  p.paint(curve([[71, 33], [76, 34], [88, 20], [92, 2], [84, 14], [74, 26]]), INK.silver, { tone: 1.2 }).paint(limb(69, 30, 1.8, 77, 37, 1.8), INK.bronze, { tone: 1.2 }).paint(limb(72, 35, 1.8, 68, 41, 1.8), INK.leather, { tone: 0.8 });
  p.paint(limb(53, 43, 4.8, 65, 44, 3.8), INK.snow, { tone: 1 }).paint(ellipse(70, 39, 3.6, 3.4), INK.skin, { tone: 0.7 });
}

// ---- 곽자의: 투구를 안장에 걸고 검은 복두만 쓴 흰 수염의 노장, 둥근 거울 쇠를 단 명광개와 어깨에서 날리는 자줏빛 전포, 높이 든 말채찍, 흰 갈기의 밤색 말
// 투구를 벗고 나아간 일과 말채찍은 『자치통감』의 경양 이야기에 나온다. 전포와 말의 빛깔은 게임용 각색이다.

const guoWhite = (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.4);
function guoziyiHead(p) {
  // 뒤로 늘어진 복두의 두 끝
  p.paint(curve([[33, 22], [22, 22], [10, 30], [4, 42], [14, 38], [24, 33], [35, 31]]), INK.black, { tone: 0.8 }).paint(curve([[33, 26], [24, 34], [18, 48], [26, 45], [36, 34]]), INK.black, { tone: 0.3 });
  p.paint(limb(33, 27, 4, 33, 37, 3), INK.silver, { tone: 0.5, detail: guoWhite });
  face(p);
  for (const x of [46, 58]) p.paint(limb(x - 2, 30, 1.8, x + 5, 31, 1.4), INK.silver, { tone: 1.2 });
  p.paint(curve([[36, 40], [45, 44], [55, 43], [66, 38], [65, 52], [60, 66], [53, 74], [46, 62], [40, 52]]), INK.silver, { tone: 0.9, detail: guoWhite });
  p.paint(limb(50, 43, 2, 42, 50, 1.4), INK.snow, { tone: 1.2 }).paint(limb(57, 43, 2, 65, 49, 1.4), INK.snow, { tone: 1.2 });
  p.paint(curve([[29, 27], [30, 15], [39, 8], [60, 7], [67, 15], [68, 25], [48, 21]]), INK.black, { tone: 1.1 });
  p.paint(ellipse(41, 6, 8, 7), INK.black, { tone: 1.4 }).paint(ellipse(54, 4, 9, 7.6), INK.black, { tone: 1 }).paint(limb(29, 26, 2, 68, 23, 2), INK.bronze, { tone: 1.1 });
}
function guoziyiBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 79], [48, 82], [27, 79]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.steel, { tone: 0.8, detail: scales });
  for (const x of [41, 56]) p.paint(ellipse(x, 57, 6.4, 6), INK.bronze, { tone: 0.9 }).paint(ellipse(x, 57, 4, 3.6), INK.snow, { tone: 1.2 });
  p.paint(limb(48, 48, 1.8, 48, 68, 1.8), team, { tone: 0.6 }).paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 3.6, 3), INK.bronze, { tone: 1.2 });
}
const guoCloak = (p) => p.paint(curve([[42, 45], [28, 45], [14, 52], [2, 50], [-3, 60], [6, 64], [0, 74], [14, 76], [28, 72], [40, 62]]), INK.huanchu, { tone: 0.5, detail: plumeLine });
const guoCollar = (p) => p.paint(curve([[31, 52], [36, 45], [48, 50], [62, 45], [66, 51], [58, 53], [48, 56], [38, 54]]), INK.huanchu, { tone: 1, detail: plumeLine });
function guoziyi(p, team) {
  horse(p, team, INK.leather, { mane: INK.cream, socks: INK.cream, cloth: INK.huanchu });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.6), INK.bronze, { tone: 1.1 });
  p.place(0.76, 4, 1);
  guoCloak(p);
  guoziyiBody(p, team);
  guoCollar(p);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.steel, { tone: 0.6, detail: scales }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.black, { tone: 0.9 });
  // 안장 뒤에 걸어 둔 투구
  p.paint(ellipse(27, 58, 8, 8), INK.steel, { clip: (x, y) => y < 61, tone: 1.1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.2) }).paint(limb(19, 61, 1.8, 35, 61, 1.8), INK.bronze, { tone: 1.2 }).paint(curve([[27, 51], [22, 45], [28, 42], [32, 47]]), INK.rome, { tone: 1.1 });
  p.place(0.74, 5, 6);
  guoziyiHead(p);
  p.place();
  p.paint(limb(36, 43, 5, 46, 51, 4), INK.steel, { tone: 0.6, detail: scales }).paint(ellipse(47, 51, 3.4, 3.2), INK.skin, { tone: 0.5 });
  // 높이 든 말채찍
  p.paint(limb(73, 33, 1.8, 82, 10, 1.6), INK.bamboo, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.4 : 0.2) }).paint(curve([[81, 11], [87, 3], [95, 8], [94, 20], [89, 26], [91, 17], [89, 9], [84, 12]]), INK.leather, { tone: 0.7 }).paint(ellipse(73, 34, 2.4, 2.4), INK.rome, { tone: 1.1 });
  p.paint(limb(53, 43, 4.8, 66, 43, 4), INK.steel, { tone: 0.8, detail: scales }).paint(limb(66, 43, 3.6, 72, 37, 3.4), INK.huanchu, { tone: 0.9 }).paint(ellipse(74, 35, 3.5, 3.3), INK.skin, { tone: 0.7 });
}

// ---- 척계광: 봉황 날개를 단 은빛 투구와 붉은 술, 푸른 안감을 댄 붉은 전포, 범 얼굴을 그린 등나무 방패(등패), 높이 든 긴 칼, 등에 꽂은 붉은 깃발
// 등패와 긴 칼은 『기효신서』에 그려진 것이고, 투구와 전포는 게임용 각색이다.

function qijiguangHead(p, team) {
  p.paint(curve([[29, 26], [22, 38], [22, 53], [33, 56], [40, 47], [38, 38], [40, 28]]), team, { tone: 0.4, detail: (x, y) => (Math.floor(x) % 6 < 2 && Math.floor(y) % 6 < 2 ? 1.7 : -0.1) });
  face(p);
  p.paint(limb(50, 42, 1.4, 44, 45.6, 1), INK.hair).paint(limb(57, 42, 1.4, 64, 45, 1), INK.hair);
  beard(p, [[51, 47], [59, 47], [58, 55], [55, 60], [52, 55]]);
  p.paint(curve([[46, 1], [38, -4], [27, -4], [15, 3], [9, 16], [19, 9], [30, 5], [45, 6]]), INK.rome, { tone: 1, detail: plumeLine });
  p.paint(curve([[28, 25], [30, 12], [40, 4], [48, 1], [57, 4], [66, 12], [69, 24], [48, 21]]), INK.steel, { tone: 1, detail: (x) => (Math.floor(x) % 9 === 3 ? -1.2 : 0.2) });
  for (const [k, tone] of [[1, 0.4], [0, 1.2]]) p.paint(curve([[33, 22], [23 - k, 17 + k], [16 - k * 2, 7 + k * 4], [15 - k, -3 + k * 6], [25, 5 + k * 3], [34, 12]]), INK.bronze, { tone });
  p.paint(curve([[63, 21], [72, 15], [78, 4], [78, -4], [70, 3], [62, 11]]), INK.bronze, { tone: 1.2 });
  p.paint(limb(48, 2, 2.2, 47, -5, 1.6), INK.bronze, { tone: 1.2 }).paint(limb(27, 26, 2.8, 70, 24.4, 2.8), INK.bronze, { tone: 0.9 }).paint(ellipse(57, 16, 4, 4.6), INK.sea, { tone: 1.2 }).paint(ellipse(58, 14.6, 1.3, 1.5), INK.snow, { tone: 1.4 });
}
function qijiguangBody(p, team) {
  // 양옆으로 벌어진 붉은 전포와 푸른 안감
  p.paint(curve([[34, 48], [27, 60], [19, 80], [32, 82], [40, 64]]), INK.rome, { tone: 0.6, detail: plumeLine }).paint(curve([[62, 48], [69, 60], [76, 79], [64, 82], [57, 64]]), INK.rome, { tone: 0.9, detail: plumeLine }).line(INK.sea, 3, 33, 80, 40, 64, 2.4).line(INK.sea, 3, 64, 80, 57, 64, 2.4);
  body(p, team, INK.steel);
  p.paint(ellipse(48, 55, 6.4, 6), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 55, 3.8, 3.6), INK.silver, { tone: 1.3 });
  p.paint(limb(33, 66, 2.8, 63, 66, 2.8), INK.sea, { tone: 0.5 }).paint(ellipse(48, 66, 3.6, 3.2), INK.bronze, { tone: 1.2 });
  p.paint(limb(37, 48, 3.4, 60, 48, 3.4), INK.rome, { tone: 1 });
}
// 범 얼굴을 그린 등나무 방패
function tigerShield(p, x, y, r) {
  p.paint(ellipse(x, y, r, r * 1.06), INK.bamboo, { tone: 0.6, detail: (a, b) => (Math.floor(Math.hypot(a - x, b - y)) % 4 === 0 ? -1.2 : 0.2) }).paint(ellipse(x, y, r * 0.68, r * 0.7), INK.yellow, { tone: 0.6 });
  for (const side of [-1, 1]) p.paint(ellipse(x + side * r * 0.29, y - r * 0.16, 2.6, 2.4), INK.snow, { tone: 1.2 }).paint(ellipse(x + side * r * 0.27, y - r * 0.14, 1.1, 1.4), INK.black, { tone: 0.2 }).line(INK.black, 1, x + side * r * 0.5, y - r * 0.5, x + side * r * 0.14, y - r * 0.38, 1.6);
  p.paint(curve([[x - r * 0.4, y + r * 0.26], [x, y + r * 0.14], [x + r * 0.4, y + r * 0.26], [x + r * 0.24, y + r * 0.52], [x, y + r * 0.42], [x - r * 0.24, y + r * 0.52]]), INK.rome, { tone: 0.7 }).paint(ellipse(x, y + r * 0.08, 1.8, 1.4), INK.black, { tone: 0.5 });
}
function qijiguang(p, team) {
  // 등에 꽂은 깃발
  p.paint(limb(26, 64, 1.6, 12, 2, 1.4), INK.leather, { tone: 0.9 }).paint(shape([[13, 5], [-1, 9], [6, 40], [20, 36]], { round: 0.1 }), INK.rome, { tone: 0.8 }).line(INK.bronze, 3, 2, 13, 15, 9, 1.4).line(INK.bronze, 3, 7, 36, 19, 32, 1.4).line(INK.snow, 4, 6, 18, 15, 16, 2).line(INK.snow, 4, 11, 17, 13, 29, 2).line(INK.snow, 4, 7, 24, 16, 22, 1.6);
  legs(p);
  qijiguangBody(p, team);
  qijiguangHead(p, team);
  // 높이 든 길고 휜 칼
  p.paint(curve([[73, 56], [84, 30], [89, 6], [88, -8], [94, 6], [93, 28], [80, 58]]), INK.steel, { tone: 1.2 }).line(INK.steel, 1, 78, 52, 89, 24, 1.2);
  p.paint(limb(70, 55, 2.4, 83, 60, 2.4), INK.bronze, { tone: 1.2 }).paint(limb(75, 59, 2.2, 70, 71, 2), INK.sea, { tone: 0.6 });
  arm(p, INK.rome, [62, 53], [75, 62]);
  p.paint(limb(65, 57, 3.8, 72, 61, 3.6), INK.steel, { tone: 0.8 });
  tigerShield(p, 30, 65, 16);
}

// ---- 누르하치: 담비 모자 위의 흰 털 술과 은으로 만든 연꽃, 담비 목도리와 무릎까지 오는 남빛 용무늬 옷, 뒤로 땋은 두 가닥 머리, 쇳빛의 긴 얼굴과 곧고 큰 코, 울라강의 흰말

const sable = (x, y) => (Math.floor(x * 1.7 + y * 0.9) % 4 === 0 ? -1.2 : Math.floor(x + y * 1.6) % 5 === 0 ? 0.8 : 0.1);
function nurhaciHead(p, team) {
  for (const [dx, tone] of [[0, 0.2], [6, 0.8]]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(24 + dx - k * 1.6, 40 + k * 5.4, 3.6 - k * 0.25, 3.8), INK.hair, { tone: tone + (k % 2 ? 0.5 : 0), detail: plumeLine });
  face(p);
  // 곧고 큰 코와 몇 올 되지 않는 콧수염
  p.paint(curve([[53, 31], [57, 32], [60.4, 41], [58, 43.4], [53.6, 42.6]]), INK.skin, { tone: 1.3 }).line(INK.skin, 1, 54, 32, 54, 41, 1);
  p.line(INK.hair, 1, 52, 45, 46, 49, 1.3).line(INK.hair, 1, 60, 45, 65, 48.4, 1.3);
  p.paint(curve([[29, 27], [22, 38], [24, 51], [34, 50], [38, 31]]), INK.hide, { tone: 0.5, detail: sable });
  p.paint(curve([[29, 24], [32, 12], [47, 6], [62, 11], [68, 22], [48, 19]]), team, { tone: 0.8 }).line(INK.bronze, 3, 34, 15, 61, 13, 1.4);
  p.paint(curve([[23, 31], [26, 19], [48, 15], [69, 17], [74, 28], [48, 26]]), INK.hide, { tone: 0.7, detail: sable });
  // 은으로 만든 연꽃 받침과 그 위의 사람 모양, 주먹만 한 흰 털 술
  p.paint(ellipse(47, 1, 9, 8), INK.snow, { tone: 0.6, detail: plumeLine });
  for (const [x, turn] of [[41, -32], [47, 0], [53, 32]]) p.paint(ellipse(x, 6, 2.6, 4.4, turn), INK.silver, { tone: 0.9 });
  p.paint(ellipse(47, -6, 2, 2.2), INK.silver, { tone: 1.3 }).paint(limb(47, -4, 1.8, 47, 1, 2.4), INK.silver, { tone: 0.9 });
}
function nurhaciBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 79], [48, 82], [26, 79]]), team, { tone: 0.1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) }).paint(limb(27, 79, 2.6, 69, 79, 2.6), INK.hide, { tone: 0.5, detail: sable });
  p.paint(curve([[35, 47], [61, 47], [66, 58], [64, 68], [32, 68], [31, 57]]), team, { tone: 0.6 });
  // 다섯 빛깔 실로 수놓은 용
  p.line(INK.bronze, 3, 40, 56, 45, 62, 1.8).line(INK.bronze, 3, 45, 62, 51, 57, 1.8).line(INK.bronze, 3, 51, 57, 58, 62, 1.8).line(INK.rome, 3, 41, 59, 46, 64, 1.2).line(INK.leaf, 3, 53, 61, 60, 65, 1.2).dot(INK.snow, 4, 57, 57, 3, 3);
  p.paint(limb(32, 67, 2.4, 64, 67, 2.4), INK.silver, { tone: 0.8 }).paint(limb(40, 68, 1.6, 39, 77, 2.2), INK.snow, { tone: 0.5 }).paint(limb(57, 68, 1.4, 60, 76, 1.4), INK.steel, { tone: 0.9 });
  p.paint(curve([[29, 49], [38, 44], [48, 47], [59, 44], [68, 49], [65, 56], [56, 53], [48, 56], [40, 53], [32, 56]]), INK.hide, { tone: 0.6, detail: sable });
}
function nurhaci(p, team) {
  horse(p, team, INK.snow, { mane: INK.silver, cloth: INK.hide });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.6), INK.rome, { tone: 1 });
  p.paint(limb(27, 44, 4.6, 33, 59, 4), INK.leather, { tone: 0.6 }).paint(limb(26, 43, 4.6, 29, 42, 4.6), INK.silver, { tone: 0.8 });
  for (const [x, y] of [[23, 32], [27, 30], [31, 32]]) p.line(INK.leather, 3, x, y, x + 1, y + 9, 1).paint(ellipse(x, y, 2, 3.4), INK.snow, { tone: 0.8 });
  p.place(0.76, 4, 1);
  nurhaciBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream, { tone: 0.2 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 6);
  nurhaciHead(p, team);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.horse, tips: INK.silver });
  p.paint(limb(36, 43, 4.8, x, y, 3.8), team, { tone: 0 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 }).paint(ellipse(x + 1, y - 1, 1.6, 1.8), INK.snow, { tone: 1 });
  p.paint(limb(53, 43, 4.6, 74, 35, 3.6), team, { tone: 0.5 }).paint(limb(71, 36, 4, 74, 35, 3.8), INK.hide, { tone: 0.8 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 백기: 두 갈래로 말린 검은 관과 턱 밑에 묶은 붉은 끈, 깜박이지 않는 흰 눈, 붉은 매듭을 단 검은 비늘 갑옷, 흰 안감을 댄 검은 망토와 아주 긴 진나라의 칼

function baiqiHead(p) {
  p.paint(curve([[31, 24], [26, 33], [28, 43], [35, 42], [38, 30]]), INK.iron, { tone: 0.6, detail: plumeLine });
  face(p);
  // 검은자와 흰자가 또렷한 눈
  for (const x of [46, 57]) p.dot(INK.snow, 4, x, 33, 6, 4).dot(INK.black, 0, x + 2, 32, 3, 6);
  p.paint(limb(44, 29, 1.6, 53, 30.6, 1.4), INK.black, { tone: 0.6 }).paint(limb(56, 30.6, 1.4, 65, 28.6, 1.4), INK.black, { tone: 0.6 });
  p.line(INK.skin, 1, 45, 39, 48, 42, 1).paint(limb(48, 42, 1.3, 55, 41.4, 1.2), INK.iron, { tone: 0.4 }).paint(limb(56, 41.4, 1.2, 63, 42.4, 1.2), INK.iron, { tone: 0.4 });
  p.paint(curve([[52, 45], [61, 45], [59, 53], [56, 58], [53, 53]]), INK.iron, { tone: 0.5, detail: plumeLine });
  p.paint(ellipse(46, 25, 20, 15), INK.iron, { clip: (x, y) => y < 27 - (x - 46) * 0.12, tone: 0.3, detail: plumeLine });
  for (const [dx, tone] of [[-15, 0.9], [3, 1.6]]) p.paint(curve([[42 + dx, 18], [38 + dx, 9], [43 + dx, 1], [55 + dx, -1], [62 + dx, 5], [58 + dx, 11], [53 + dx, 6], [49 + dx, 8], [53 + dx, 17]]), INK.black, { tone, detail: plumeLine }).line(INK.bronze, 3, 41 + dx, 9, 46 + dx, 4, 1.2);
  p.paint(shape([[28, 25], [29, 16], [64, 11], [68, 20]], { round: 0.3 }), INK.black, { tone: 1.6 }).paint(limb(27, 25, 2.2, 68, 20, 2.2), INK.rome, { tone: 0.9 }).paint(ellipse(55, 17, 3, 2.8), INK.bronze, { tone: 1.2 });
  p.line(INK.rome, 2, 33, 24, 46, 50, 2).paint(ellipse(48, 51, 4, 3), INK.rome, { tone: 0.9 }).paint(limb(46, 52, 1.8, 42, 62, 1.8), INK.rome, { tone: 0.6 });
}
function baiqiCloak(p) {
  p.paint(curve([[39, 46], [25, 50], [12, 63], [3, 80], [16, 84], [30, 81], [44, 66]]), INK.black, { tone: 0.9, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.2) % 8 === 0 ? -1.1 : 0.1) });
  p.paint(curve([[3, 80], [12, 63], [17, 66], [12, 83]]), INK.snow, { tone: 0.3 });
}
function baiqiBody(p, team) {
  p.paint(curve([[33, 64], [63, 64], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78]]), INK.rome, { tone: 0.1, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0) });
  p.paint(curve([[35, 47], [61, 47], [66, 58], [64, 70], [57, 72], [49, 78], [41, 72], [32, 70], [31, 57]]), team, { tone: 0.6, detail: scales });
  p.paint(limb(33, 67, 2.4, 63, 67, 2.4), INK.leather, { tone: 0.7 }).paint(ellipse(49, 67, 3.4, 3), INK.bronze, { tone: 1.1 });
  // 벼슬을 나타내는 붉은 매듭
  for (const [x, y] of [[40, 55], [58, 55]]) p.paint(ellipse(x - 2.4, y, 2.6, 2), INK.rome, { tone: 1 }).paint(ellipse(x + 2.4, y, 2.6, 2), INK.rome, { tone: 0.7 }).paint(limb(x, y + 1, 1.2, x - 1.4, y + 6, 1.2), INK.rome, { tone: 0.8 });
}
const baiqiSword = (p) => p.paint(shape([[70, 57], [88, 6], [93, 0], [93, 8], [77, 59]], { round: 0.6 }), INK.steel, { tone: 1.1 }).line(INK.steel, 1, 75, 52, 91, 6, 1).paint(limb(68, 56, 2.2, 81, 60, 2.2), INK.bronze, { tone: 1.1 }).paint(limb(73, 60, 2.2, 70, 71, 2.2), INK.black, { tone: 0.9 }).paint(ellipse(70, 73, 2.8, 2.6), INK.leaf, { tone: 1 });
function baiqi(p, team) {
  baiqiCloak(p);
  legs(p);
  baiqiBody(p, team);
  p.paint(limb(37, 53, 6.4, 30, 64, 5), team, { tone: 0.4, detail: scales }).paint(limb(30, 64, 4, 37, 69, 3.8), INK.rome, { tone: 0.3 }).paint(ellipse(39, 69, 3.8, 3.6), INK.skin, { tone: 0.5 });
  baiqiHead(p);
  baiqiSword(p);
  p.paint(limb(61, 53, 6.4, 68, 60, 5), team, { tone: 0.8, detail: scales }).paint(limb(68, 60, 4.2, 72, 65, 4), INK.rome, { tone: 0.6 }).paint(ellipse(72, 65, 4, 3.8), INK.skin, { tone: 0.6 });
}

// ---- 투트모세 3세: 금빛 원을 박은 푸른 관과 이마의 코브라, 매의 날개를 두른 금 비늘 갑옷, 호박금을 입힌 전차와 흰 깃을 꽂은 말

function thutmoseHead(p) {
  face(p);
  // 눈가의 검은 먹
  p.line(INK.black, 0, 62, 35, 67, 34, 1.4).line(INK.black, 0, 46, 35, 43, 36, 1.4);
  p.paint(curve([[29, 26], [25, 38], [27, 47], [34, 45], [36, 30]]), INK.kemet, { tone: -0.4 });
  // 전쟁 때 쓰는 푸른 관
  p.paint(curve([[26, 31], [21, 15], [27, 0], [42, -8], [56, -5], [65, 7], [68, 25], [52, 22], [38, 27]]), INK.kemet, { tone: 0.4, detail: (x, y) => (Math.hypot((x % 7) - 3.5, (y + 70) % 7 - 3.5) < 1.7 ? 1.6 : 0) });
  p.paint(curve([[22, 14], [30, 2], [44, 0], [50, 8], [44, 20], [32, 25], [26, 24]]), INK.kemet, { tone: -0.2, detail: (x, y) => (Math.hypot((x % 7) - 3.5, (y + 70) % 7 - 3.5) < 1.7 ? 1.6 : 0) });
  p.paint(limb(28, 29, 2.8, 68, 24, 2.8), INK.bronze, { tone: 1 });
  // 고개를 든 코브라
  p.paint(limb(64, 24, 1.8, 71, 14, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(71.5, 12, 3.2, 4), INK.bronze, { tone: 1.2 }).dot(INK.rome, 3, 72, 10, 1.4, 1.4);
  p.paint(curve([[24, 34], [14, 40], [9, 54], [14, 57], [20, 46], [29, 40]]), INK.snow, { tone: 0.4 });
}

function thutmoseBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 78], [58, 81], [48, 78], [38, 81], [27, 78]]), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.1) });
  p.paint(shape([[44, 64], [54, 64], [57, 80], [41, 80]], { round: 0.3 }), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.4 : 0) });
  p.paint(curve([[35, 47], [61, 47], [65, 57], [63, 68], [33, 68], [31, 57]]), INK.bronze, { tone: 0.8, detail: scales });
  // 가슴을 감싼 매의 두 날개
  for (const [dy, ink] of [[0, INK.kemet], [4, INK.rome], [8, INK.leaf]]) for (const side of [-1, 1]) p.paint(limb(48, 58 + dy * 0.6, 2.2, 48 + side * (15 - dy * 0.6), 51 + dy, 1.8), ink, { tone: 0.9 });
  p.paint(limb(32, 67, 3, 64, 67, 3), team, { tone: 0.8 }).paint(ellipse(48, 67, 3.6, 3.2), INK.rome, { tone: 1 });
  p.paint(curve([[34, 48], [48, 44], [62, 48], [57, 54], [48, 56], [39, 54]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 5 < 2 ? -1.6 : 0.2) });
}

function thutmoseBow(p, hold = [82, 51]) {
  const [x, y] = drawnBow(p, ...hold, -6, { size: 1, wood: INK.bronze, tips: INK.rome });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), INK.skin, { tone: 0 }).paint(limb(x + 6, y + 1, 5, x + 11, y + 1.6, 5.2), INK.bronze, { tone: 1 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.5 });
  arm(p, INK.skin, [62, 53], [hold[0] - 1, hold[1]]);
  p.paint(limb(70, 52, 5, 74, 51.6, 4.8), INK.bronze, { tone: 1 });
}

function thutmose(p, team) {
  chariot(p, team, true, {
    coat: INK.snow, body: INK.bronze, trim: INK.kemet, wear: INK.snow,
    riders() {
      p.place(0.6, -5, 9);
      thutmoseBody(p, team);
      thutmoseHead(p);
      thutmoseBow(p);
      p.place();
    },
  });
  p.recolor(tanned);
}
// ---- 용담공 샤를: 금빛 사자를 얹은 뒤가 긴 투구와 턱 아래의 끈, 투구 밖으로 나온 검은 머리, 검은 겉옷과 붉은 빗금 십자, 황금 양털 목걸이, 검은 말, 접은 종이를 끼운 허리띠와 높이 든 칼
// 투구의 사자와 검은 말, 황금 양털 목걸이, 빗금 십자는 그 무렵의 글과 그림을 따랐다. 허리띠의 종이와 옷의 색은 게임용 각색이다.
const cbLine = (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2);
const cbMane = (x, y) => (Math.floor(x + y) % 4 === 0 ? -1 : 0.4);
function charlesboldHead(p) {
  p.paint(curve([[30, 22], [18, 32], [2, 46], [18, 47], [33, 40], [42, 28]]), INK.steel, { tone: 0.1 });
  face(p);
  p.paint(curve([[31, 24], [28, 36], [30, 46], [38, 45], [40, 31]]), INK.hair, { tone: 0.5, detail: cbLine });
  p.paint(limb(35, 30, 1.5, 42, 48, 1.5), INK.leather, { tone: 1 }).paint(limb(42, 48, 1.5, 56, 48.6, 1.5), INK.leather, { tone: 0.8 });
  p.paint(curve([[26, 29], [27, 17], [37, 9], [54, 8], [67, 16], [71, 26], [50, 24]]), INK.steel, { tone: 0.8, detail: cbLine }).paint(limb(27, 25.4, 2.2, 71, 23.4, 2.2), INK.yellow, { tone: 1.1 });
  // 금빛 사자
  p.paint(limb(36, 5, 1.6, 28, -1, 1.4), INK.yellow, { tone: 0.9 }).paint(ellipse(27, -3, 3, 2.8), INK.yellow, { tone: 0.5 });
  p.paint(limb(38, 4, 2, 37, 11, 2), INK.yellow, { tone: 0.5 }).paint(limb(52, 4, 2, 53, 10, 2), INK.yellow, { tone: 0.6 }).paint(ellipse(45, 3.6, 10, 4.6), INK.yellow, { tone: 0.8 });
  p.paint(ellipse(57, 0.6, 8, 7.6), INK.yellow, { tone: 0, detail: cbMane }).paint(ellipse(59.6, 1.2, 5, 4.8), INK.yellow, { tone: 1.4 }).paint(ellipse(61, 0, 1.2, 1.3), INK.black, { tone: 0 }).paint(ellipse(63, 3.4, 2.6, 2), INK.cream, { tone: 1.2 }).paint(ellipse(65, 2.4, 1, 0.9), INK.leather, { tone: 0 });
}
function charlesboldBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [68, 58], [72, 80], [48, 84], [24, 80], [28, 58]]), INK.black, { tone: 0.6, detail: cbLine });
  p.paint(limb(33, 51, 3, 63, 68, 3), INK.rome, { tone: 0.9 }).paint(limb(63, 51, 3, 33, 68, 3), INK.rome, { tone: 0.7 });
  for (const [x, y] of [[35, 49], [38, 53], [43, 56], [48, 57.4], [53, 56], [58, 53], [61, 49]]) p.paint(ellipse(x, y, 2.4, 2), INK.yellow, { tone: 1.3 });
  p.paint(ellipse(48, 62.6, 3.6, 2.8), INK.yellow, { tone: 1.4 }).paint(limb(29, 70, 2.4, 68, 70, 2.4), team, { tone: 1.1 }).paint(limb(26, 79.6, 1.6, 71, 79.6, 1.6), INK.yellow, { tone: 0.8 });
}
const charlesboldNote = (p) => p.paint(shape([[52, 62], [64, 60], [66, 72], [54, 74]], { round: 0.05 }), INK.cream, { tone: 1.2 }).line(INK.cream, -1, 59, 61.6, 60, 73, 0.8).line(INK.cream, -1, 53, 68, 65, 66, 0.8);
const charlesboldSword = (p, [x, y], [tx, ty]) => p.paint(limb(x, y, 2.6, tx, ty, 1.5), INK.steel, { tone: 1.3 }).paint(limb(x - 4.6, y - 3.6, 1.8, x + 5, y + 2.2, 1.8), INK.yellow, { tone: 1.2 });
function charlesbold(p, team) {
  horse(p, team, INK.black, { mane: INK.hair, cloth: team });
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1.1, 28.6 + i * 4.8, 74, 1.1), INK.yellow, { tone: 1.1 });
  p.place(0.76, 4, 1);
  charlesboldBody(p, team);
  charlesboldNote(p);
  p.place();
  p.paint(limb(43, 54, 4.8, 48, 62, 4), INK.steel, { tone: 0.3 }).paint(limb(48, 61, 4, 49, 67, 3.4), INK.steel, { tone: 0.7 }).paint(ellipse(51, 69, 5, 2.8), INK.steel, { tone: 0.2 });
  p.place(0.74, 5, 6);
  charlesboldHead(p);
  p.place();
  charlesboldSword(p, [68, 38], [90, 7]);
  p.paint(ellipse(50, 42, 5.4, 4.6), INK.steel, { tone: 1 }).paint(limb(52, 43, 4.4, 63, 41, 3.6), INK.steel, { tone: 0.8 }).paint(ellipse(66.6, 39, 3.4, 3.4), INK.iron, { tone: 0.8 });
}

// ---- 스뱌토슬라프: 민머리에 늘어뜨린 머리 한 가닥, 긴 콧수염, 진주와 붉은 돌의 금귀고리, 깨끗한 흰 옷, 등에 멘 안장, 두 갈래 표식을 그린 붉은 방패, 높이 든 칼
// 생김새와 흰 옷은 레온 디아코노스의 글을 따랐다. 방패와 옷깃의 색, 등에 멘 안장은 게임용 각색이다.
const svLock = (x, y) => (Math.floor(x * 0.6 - y * 0.8 + 90) % 4 === 0 ? -1.1 : 0.3);
function svyatoslavHead(p) {
  face(p);
  p.paint(curve([[33, 34], [28, 21], [34, 9], [47, 4], [60, 8], [67, 20], [65, 30], [48, 28]]), INK.skin, { tone: 0.6, contrast: 1.6 });
  p.paint(curve([[34, 36], [30, 24], [36, 18], [50, 15], [62, 18], [65, 26], [64, 40], [50, 46], [38, 44]]), INK.skin, { tone: 0.6, edge: false, contrast: 0.8 });
  for (const x of [47, 59]) p.line(INK.hair, 0, x - 2, 30, x + 3, 31, 2.4).dot(INK.hair, -1, x, 34, 4, 5).dot(INK.sea, 4, x + 1, 35, 2, 3).dot(INK.cream, 4, x + 2, 34, 1, 2);
  p.dot(INK.skin, 1, 57, 38, 2, 2);
  p.paint(curve([[52, 6], [40, 1], [27, 4], [18, 15], [13, 32], [14, 47], [20, 51], [22, 38], [27, 23], [36, 13], [50, 11]]), INK.sand, { tone: 0.7, detail: svLock }).paint(limb(12, 43, 2.2, 22, 45, 2.2), INK.rome, { tone: 1 });
  p.paint(curve([[53, 39], [44, 40], [36, 46], [32, 56], [37, 56], [43, 48], [53, 44], [60, 47], [64, 56], [68, 55], [66, 45], [61, 39]]), INK.sand, { tone: 0.6, detail: svLock });
  p.paint(ellipse(34, 43, 3.6, 3.8), INK.yellow, { tone: 1.2 }).paint(ellipse(30, 48, 2.2, 2.2), INK.snow, { tone: 1.6 }).paint(ellipse(37, 48.6, 2.2, 2.2), INK.snow, { tone: 1.6 }).paint(ellipse(33.6, 50.4, 2, 2.2), INK.rome, { tone: 1.6 });
}
function svyatoslavBody(p, team) {
  p.paint(curve([[34, 47], [61, 47], [68, 60], [71, 77], [48, 80], [25, 77], [29, 60]]), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.2) });
  p.paint(limb(26, 75, 2, 70, 75, 2), team, { tone: 0.9 }).paint(curve([[40, 46], [49, 58], [58, 46], [62, 48], [49, 65], [36, 48]]), team, { tone: 0.8 });
  p.paint(limb(31, 66, 2.8, 65, 66, 2.8), INK.leather, { tone: 0.8 }).paint(ellipse(50, 66, 4, 3.6), INK.bronze, { tone: 1.2 });
}
const svyatoslavSaddle = (p) => p.paint(curve([[14, 50], [24, 44], [34, 47], [36, 60], [30, 72], [18, 72], [10, 62]]), INK.horse, { tone: 0.8 }).paint(curve([[10, 50], [16, 42], [23, 46], [18, 58], [20, 72], [12, 74], [7, 62]]), INK.leather, { tone: 1.1 }).paint(ellipse(24, 58, 3.4, 5), INK.horse, { tone: -0.5 });
// 붉은 방패. 두 갈래로 갈라진 류리크 집안의 표식
const svyatoslavShield = (p, team) => {
  p.paint(ellipse(28, 65, 16, 17), INK.bronze, { tone: 0.6 }).paint(ellipse(28, 65, 13.6, 14.6), team, { tone: 0.6 });
  p.paint(limb(21, 56, 1.8, 22, 69, 1.8), INK.cream, { tone: 1.2 }).paint(limb(35, 56, 1.8, 34, 69, 1.8), INK.cream, { tone: 1.2 }).paint(limb(22, 69, 1.8, 34, 69, 1.8), INK.cream, { tone: 1.2 }).paint(limb(28, 69, 1.8, 28, 76, 1.8), INK.cream, { tone: 1.2 });
};
const svyatoslavSword = (p) => p.paint(shape([[73, 52], [84, 8], [89, 1], [91, 9], [80, 54]], { round: 0.5 }), INK.steel, { tone: 1 }).line(INK.steel, 1, 78, 48, 87, 12, 1.2).paint(limb(69, 51, 2.6, 85, 55, 2.6), INK.bronze, { tone: 1 }).paint(limb(76, 55, 2.2, 74, 64, 2.2), INK.leather, { tone: 0.6 }).paint(ellipse(73, 67, 3.4, 3), INK.bronze, { tone: 1.2 });
function svyatoslav(p, team) {
  svyatoslavSaddle(p);
  legs(p);
  svyatoslavBody(p, team);
  svyatoslavHead(p);
  svyatoslavSword(p);
  arm(p, INK.snow, [62, 54], [75, 60]);
  svyatoslavShield(p, team);
}

// ---- 손니 알리: 물빛 천과 금 고리를 얹은 흰 터번, 가죽 부적 두 줄, 물빛 겉옷, 안장 뒤에 매단 금 그은 바가지, 검은 말, 높이 든 긴 창
// 솜을 누빈 말 옷은 순디아타 편과 같은 땅의 차림을 이어 썼다. 바가지와 옷의 모양은 게임용 각색이다.
const snWrap = (x, y) => (Math.floor(y * 0.9 + x * 0.4 + 60) % 6 === 0 ? -1.3 : 0.3);
function sonnialiHead(p, team) {
  p.paint(curve([[28, 24], [18, 34], [12, 52], [20, 58], [31, 50], [38, 32]]), INK.snow, { tone: 0.2, detail: snWrap });
  face(p);
  p.paint(curve([[36, 42], [44, 48], [53, 45.6], [62, 45.6], [68, 41], [65, 55], [56, 61], [44, 56]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[24, 31], [19, 17], [30, 3], [52, -2], [70, 5], [77, 19], [73, 29], [52, 25], [38, 30]]), INK.snow, { tone: 0.8, detail: snWrap });
  p.paint(curve([[22, 18], [38, 5], [58, 3], [74, 14], [74, 21], [58, 12], [40, 14], [24, 25]]), team, { tone: 1, detail: snWrap });
  p.paint(ellipse(58, 15, 5.6, 5.6), INK.bronze, { tone: 1.3 }).paint(ellipse(58, 15, 3, 3), INK.leather, { tone: 0.6 }).paint(ellipse(58, 15, 1.4, 1.4), INK.yellow, { tone: 1.4 });
}
function sonnialiBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [68, 60], [71, 80], [48, 84], [25, 80], [29, 60]]), team, { tone: 0.6, detail: (x, y) => (y > 70 ? mudcloth(x, y) : Math.floor(x) % 7 === 0 ? -1 : 0.2) });
  p.paint(curve([[41, 47], [48, 60], [56, 47], [60, 49], [50, 67], [47, 67], [37, 49]]), INK.snow, { tone: 0.9 }).paint(limb(31, 67, 2.8, 66, 67, 2.8), INK.leather, { tone: 0.8 });
  for (const [x, y] of [[37, 56], [42, 62], [55, 62], [60, 56]]) p.paint(shape([[x - 2.8, y - 2.6], [x + 2.8, y - 2.6], [x + 2.8, y + 3], [x - 2.8, y + 3]], { round: 0.2 }), INK.leather, { tone: 1.3 });
}
const sonnialiGourd = (p, x, y) => {
  p.paint(ellipse(x, y, 9, 8.4), INK.ginger, { tone: 0.8 }).paint(ellipse(x, y - 6.4, 7, 2.4), INK.horse, { tone: 0.2 });
  for (let k = 0; k < 4; k += 1) p.line(INK.cream, 4, x - 3, y + k * 2.2 - 1.6, x + 3, y + k * 2.2 - (k === 3 ? 3 : 1.6), 0.8);
};
const sonnialiSpear = (p) => p.paint(limb(26, 80, 1.8, 83, 18, 1.6), INK.bamboo, { tone: 0.7 }).paint(shape([[94, 4], [90, 18], [81, 23], [79, 13]], { round: 0.6 }), INK.steel, { tone: 1.2 }).paint(limb(75, 26, 2.6, 80, 20.6, 2.6), INK.snow, { tone: 1 });
function sonniali(p, team) {
  quilted(p, team, INK.black);
  p.paint(limb(32, 46, 1, 20, 56, 1), INK.leather, { tone: 0.8 });
  sonnialiGourd(p, 19, 62);
  p.place(0.76, 4, 1);
  sonnialiBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream, { tone: 0.2 }).paint(ellipse(51, 68, 5.6, 3.4), INK.leather, { tone: 0.6 });
  p.place(0.74, 5, 3);
  sonnialiHead(p, team);
  p.place();
  sonnialiSpear(p);
  p.paint(limb(48, 43, 4.8, 54, 45, 4.2), team, { tone: 1 }).paint(ellipse(55.6, 41, 3.8, 3.6), INK.skin, { tone: 0.6 });
  p.recolor(deep);
}

// ---- 고르의 무함마드: 뾰족한 투구에 두른 석류빛 천, 금빛 옷깃의 석류빛 겉옷, 팔에 감은 흰 천(타라인의 상처), 안장에 매단 석류 하나, 흰 말, 앞으로 겨눈 창
// 붉은 깃발과 창은 『나시르 연대기』를 따랐다. 석류와 옷의 모양은 게임용 각색이다.
const ghWrap = (x, y) => (Math.floor(y * 0.9 + x * 0.35) % 5 === 0 ? -1.3 : 0.3);
const ghRings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1 : 0.3);
function ghoridHead(p, team) {
  p.paint(curve([[30, 24], [21, 32], [17, 48], [26, 53], [37, 49], [38, 34], [41, 27]]), INK.steel, { tone: 0.3, detail: ghRings });
  face(p);
  p.paint(limb(44, 30, 1.7, 53, 30.4, 1.6), INK.hair, { tone: 0.3 }).paint(limb(58, 30.4, 1.6, 66, 29.4, 1.7), INK.hair, { tone: 0.3 }).paint(curve([[40, 41], [46, 47], [53, 45], [62, 45], [67, 41], [64, 54], [56, 60], [46, 56]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[32, 21], [37, 9], [45, 2], [50, -5], [55, 3], [63, 10], [66, 21], [49, 17]]), INK.steel, { tone: 1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.2 : 0.2) }).paint(ellipse(50, -4, 2.2, 3), INK.bronze, { tone: 1.2 });
  p.paint(curve([[22, 32], [22, 20], [34, 13], [58, 11], [72, 16], [76, 28], [49, 26]]), team, { tone: 1.1, detail: ghWrap }).paint(ellipse(60, 18, 4.2, 4.6), INK.yellow, { tone: 1.2 }).paint(ellipse(60, 18, 2, 2.4), INK.rome, { tone: 1.2 });
}
function ghoridBody(p, team) {
  p.paint(curve([[33, 61], [63, 61], [71, 80], [48, 84], [26, 80]]), team, { tone: 0.7 }).paint(limb(27, 79, 2, 70, 79, 2), INK.bronze, { tone: 1 });
  p.paint(curve([[34, 47], [62, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), team, { tone: 1, detail: (x, y) => (Math.floor(x) % 6 === 0 && Math.floor(y) % 6 === 0 ? 2 : 0) });
  p.paint(curve([[38, 46], [48, 54], [59, 46], [62, 49], [48, 60], [35, 49]]), INK.bronze, { tone: 1.1 }).paint(limb(48, 58, 1.4, 48, 80, 1.4), INK.bronze, { tone: 1 }).paint(limb(31, 68, 2.6, 65, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.4 });
}
const ghoridSpear = (p) => p.paint(limb(22, 72, 1.7, 88, 34, 1.5), INK.leather, { tone: 0.9 }).paint(shape([[98, 28], [89, 39], [84, 31]], { round: 0.2 }), INK.steel, { tone: 1.6 }).paint(curve([[82, 39], [76, 35], [66, 42], [60, 52], [69, 50], [79, 45]]), INK.ghorid, { tone: 1.3 });
function ghorid(p, team) {
  horse(p, team, INK.snow, { mane: INK.silver, cloth: team, socks: INK.silver });
  p.paint(ellipse(34, 73, 5, 5), INK.ghorid, { tone: 1.6 }).paint(shape([[32, 69], [30, 65], [34, 67], [37, 65], [36, 69]], { round: 0.1 }), INK.ghorid, { tone: 0.4 }).paint(ellipse(35, 74, 2.2, 2.6), INK.cream, { tone: 1 });
  p.place(0.76, 4, 1);
  ghoridBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.6 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 5);
  ghoridHead(p, team);
  p.place();
  ghoridSpear(p);
  p.paint(limb(49, 43, 4.8, 57, 50, 4), team, { tone: 1.1 }).paint(limb(51, 45, 4.9, 53, 47, 4.8), INK.snow, { tone: 1 }).paint(limb(57, 50, 3.6, 61, 50, 3.2), INK.steel, { tone: 1, detail: ghRings }).paint(ellipse(63, 49, 3.5, 3.3), INK.skin, { tone: 0.7 });
}

// ---- 모용각: 흰 털을 댄 검은 투구, 관자놀이 옆으로 삐져나온 금잎 하나, 금잎 빛 겉옷과 검은 비늘 갑옷, 목과 가슴에 쇠사슬을 두른 붉은 말, 낮게 든 창
// 쇠사슬로 말을 이은 방진은 염대의 기록을, 금잎은 모용이라는 이름의 전승을 따랐다. 색과 옷의 자세한 모양은 게임용 각색이다.
const mkFur = (x, y) => (Math.floor(x * 0.9 + y * 0.6) % 3 === 0 ? -1 : 0.4);
const mkChain = (p, dots) => { for (const [i, [x, y]] of dots.entries()) p.paint(ellipse(x, y, i % 2 ? 2.2 : 3.3, i % 2 ? 3 : 2.4), INK.steel, { tone: i % 2 ? 0.6 : 1.4 }).paint(ellipse(x, y, i % 2 ? 0.7 : 1.5, 0.9), INK.black, { tone: 0.4 }); };
function murongkeHead(p, team) {
  p.paint(curve([[31, 24], [21, 32], [17, 47], [25, 54], [37, 50], [38, 36], [41, 27]]), INK.black, { tone: 0.8, detail: scales });
  face(p);
  p.paint(limb(44, 30, 1.6, 53, 30.6, 1.5), INK.hair, { tone: 0.3 }).paint(limb(58, 30.6, 1.5, 66, 29.4, 1.6), INK.hair, { tone: 0.3 }).paint(curve([[53, 47], [62, 46], [61, 52], [57, 55]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[27, 28], [27, 14], [37, 5], [49, 1], [62, 6], [69, 16], [70, 26], [48, 22]]), INK.black, { tone: 1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) }).paint(limb(50, 2, 1.8, 54, 20, 1.6), INK.bronze, { tone: 1.1 });
  p.paint(curve([[48, 1], [41, -8], [28, -9], [15, -1], [9, 14], [20, 6], [33, 3], [45, 5]]), team, { tone: 1, detail: mkFur }).paint(ellipse(49, 0, 3.2, 2.8), INK.bronze, { tone: 1.3 });
  p.paint(curve([[24, 32], [24, 22], [36, 17], [59, 15], [71, 19], [74, 28], [48, 26]]), INK.snow, { tone: 0.7, detail: mkFur });
  // 털 밑으로 삐져나온 금잎 하나
  p.paint(limb(34, 29, 1, 33, 36, 1), INK.bronze, { tone: 1 }).paint(curve([[33, 35], [28, 41], [32, 49], [37, 42]]), INK.yellow, { tone: 1.5 });
}
function murongkeBody(p, team) {
  p.paint(curve([[34, 62], [62, 62], [70, 80], [48, 83], [27, 80]]), team, { tone: 0.5 }).paint(limb(28, 79, 2, 69, 79, 2), INK.snow, { tone: 0.8 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.black, { tone: 1.1, detail: scales });
  for (const [a, b, c, t] of [[33, 41, 31, 1], [64, 57, 67, 0.6]]) p.paint(curve([[a, 46], [b, 48], [b - 1, 70], [c, 72], [c - 1, 56]]), team, { tone: t });
  p.paint(limb(37, 47, 3, 60, 47, 3), INK.snow, { tone: 0.8, detail: mkFur }).paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.4 });
}
const murongkeSpear = (p) => p.paint(limb(24, 74, 1.7, 88, 37, 1.5), INK.leather, { tone: 0.9 }).paint(shape([[98, 31], [89, 42], [84, 34]], { round: 0.2 }), INK.steel, { tone: 1.5 }).paint(curve([[82, 42], [77, 38], [74, 45], [70, 50], [77, 51], [83, 47]]), INK.snow, { tone: 0.8 });
function murongke(p, team) {
  horse(p, team, INK.jujube, { mane: INK.black, cloth: team, socks: INK.black });
  mkChain(p, [[60, 63], [64, 66], [68, 67], [72, 65], [76, 61]]);
  mkChain(p, [[58, 72], [62, 76], [67, 78], [72, 77], [77, 74], [82, 72], [87, 71], [92, 71]]);
  p.place(0.76, 4, 1);
  murongkeBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.6 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 5);
  murongkeHead(p, team);
  p.place();
  murongkeSpear(p);
  p.paint(limb(49, 43, 4.8, 57, 50, 4), team, { tone: 1 }).paint(limb(57, 50, 3.6, 62, 51, 3.2), INK.black, { tone: 1, detail: scales }).paint(ellipse(63, 51, 3.5, 3.3), INK.skin, { tone: 0.7 });
}


// ---- 가르친링: 붉은 비단을 높이 감은 모자, 붉은 흙을 칠한 볼, 터키석을 단 땋은 머리, 무릎까지 덮는 쇠비늘 갑옷, 등에 멘 이 빠진 냄비, 야크 꼬리를 단 창과 둥근 방패
// 붉은 얼굴 칠과 온몸을 덮는 갑옷은 『신당서』 토번전에, 높은 모자는 돈황 벽화에 나온다. 냄비와 방패의 야크 무늬는 게임용 각색이다.
function trinringHead(p, team) {
  p.paint(limb(32, 28, 4, 24, 47, 3), INK.hair, { tone: 0.4, detail: plumeLine }); for (const [x, y, r] of [[28, 37, 2.2], [24, 49, 3]]) p.paint(ellipse(x, y, r, r), INK.water, { tone: 1.4 });
  face(p);
  p.paint(ellipse(44, 41, 3.6, 2.6), INK.rome, { tone: 0.9, edge: false }).paint(ellipse(64, 40, 2.8, 2.4), INK.rome, { tone: 0.7, edge: false }).paint(ellipse(57, 27, 1.8, 1.6), INK.rome, { tone: 0.8, edge: false });
  p.paint(limb(44, 29.6, 1.8, 53, 31, 1.6), INK.hair, { tone: 0.3 }).paint(limb(58, 31, 1.6, 66, 29, 1.8), INK.hair, { tone: 0.3 }).paint(limb(50, 43.6, 1.3, 56, 42.6, 1.4), INK.hair, { tone: 0.5 }).paint(limb(57, 42.6, 1.4, 63, 43.4, 1.3), INK.hair, { tone: 0.5 });
  p.paint(curve([[34, 4], [23, 0], [13, 5], [9, 17], [18, 15], [30, 14]]), team, { tone: 0.3, detail: plumeLine });
  for (const [y, w, t] of [[0, 13, 1], [7, 16, 0.6], [14, 19, 0.95], [22, 21, 0.6]]) p.paint(curve([[48 - w, y + 6], [47 - w, y], [52 - w, y - 5], [44 + w, y - 7], [49 + w, y - 2], [48 + w, y + 3], [48, y + 5]]), team, { tone: t, detail: (a, b) => (Math.floor(a * 0.5 + b) % 6 === 0 ? -1 : 0.2) });
  p.paint(ellipse(57, 13, 4.6, 5.4), INK.bronze, { tone: 1.3 }).paint(ellipse(57, 13, 2.2, 2.7), INK.water, { tone: 1.4 });
}
function trinringBody(p, team) {
  // 무릎까지 덮는 쇠비늘 갑옷
  p.paint(curve([[34, 60], [62, 60], [70, 80], [48, 84], [26, 80]]), INK.iron, { tone: 0.6, detail: scales }).paint(limb(27, 80, 2, 48, 83, 2), INK.bronze, { tone: 1 }).paint(limb(48, 83, 2, 69, 80, 2), INK.bronze, { tone: 1 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 70], [31, 70], [30, 57]]), INK.steel, { tone: 0.8, detail: scales });
  p.paint(curve([[34, 46], [42, 46], [64, 67], [57, 70], [36, 54]]), team, { tone: 0.9 }).line(INK.yellow, 3, 42, 47, 63, 67, 1.6);
  p.paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.4 });
}
// 등에 멘 이 빠진 쇠 냄비
const trinringPot = (p) => p.paint(ellipse(19, 57, 14, 15), INK.iron, { tone: 0.5, detail: (x, y) => (Math.floor(Math.hypot(x - 19, y - 57)) % 5 === 0 ? -0.9 : 0.2) }).paint(ellipse(19, 57, 10, 11), INK.black, { tone: 0.7 }).paint(shape([[6, 46], [14, 41], [13, 50]], { round: 0 }), INK.stone, { tone: 0.2 }).paint(limb(31, 47, 1.8, 25, 72, 1.8), INK.leather, { tone: 0.9 });
const trinringSpear = (p) => { p.paint(limb(76, 84, 1.7, 82, 8, 1.6), INK.leather, { tone: 0.9 }).paint(curve([[82, 15], [76, 17], [72, 26], [73, 38], [77, 33], [80, 24], [84, 34], [88, 37], [88, 25], [86, 17]]), INK.snow, { tone: 0.8, detail: plumeLine }).paint(shape([[84, -10], [88, 6], [82, 14], [77, 5]], { round: 0.2 }), INK.steel, { tone: 1.5 }); };
// 야크의 뿔을 그린 둥근 방패
const trinringShield = (p, team, x, y, r) => {
  p.paint(ellipse(x, y, r, r * 1.05), INK.leather, { tone: 0.7 }).paint(ellipse(x, y, r * 0.86, r * 0.9), team, { tone: 0.5 }).paint(curve([[x - r * 0.3, y - r * 0.1], [x + r * 0.3, y - r * 0.1], [x + r * 0.2, y + r * 0.5], [x, y + r * 0.66], [x - r * 0.2, y + r * 0.5]]), INK.snow, { tone: 0.9, detail: plumeLine });
  for (const d of [-1, 1]) p.paint(curve([[x + d * r * 0.24, y - r * 0.06], [x + d * r * 0.6, y - r * 0.16], [x + d * r * 0.56, y - r * 0.6], [x + d * r * 0.76, y - r * 0.3], [x + d * r * 0.66, y + r * 0.1], [x + d * r * 0.3, y + r * 0.12]]), INK.cream, { tone: 1.2 }).paint(ellipse(x + d * r * 0.14, y + r * 0.12, 1.2, 1.2), INK.black, { tone: 0.3 });
};
function trinring(p, team) {
  trinringPot(p);
  legs(p);
  trinringBody(p, team);
  trinringSpear(p);
  p.place(0.92, 4, 5); trinringHead(p, team); p.place();
  p.paint(limb(62, 53, 5.6, 72, 60, 4.8), INK.steel, { tone: 0.8, detail: scales }).paint(limb(71, 59, 4.4, 74, 56, 4.2), INK.bronze, { tone: 1.1 }).paint(ellipse(78, 54, 4, 3.8), INK.skin, { tone: 0.6 });
  trinringShield(p, team, 33, 66, 15);
}

// ---- 퀼 테긴: 흰 새를 세운 금관, 등 뒤로 날리는 여러 갈래 땋은 머리, 푸른 깃을 젖힌 겉옷과 쇠비늘 갑옷, 앞으로 겨눈 창, 흰 말
// 새를 새긴 관은 비석 터에서 나온 돌머리를, 흰 말과 창은 비문의 싸움 이야기를 따랐다. 색과 옷의 자세한 모양은 게임용 각색이다.
const kulBraid = (x, y) => (Math.floor(x * 0.7 + y * 0.7) % 4 < 2 ? -1 : 0.4);
function kulteginHead(p, team) {
  for (const [y, v, t] of [[34, 38, 0.2], [30, 28, 0.5], [38, 49, 0.1]]) p.paint(limb(36, y, 3.4, 20, (y + v) / 2 + 2, 3), INK.hair, { tone: t, detail: kulBraid }).paint(limb(20, (y + v) / 2 + 2, 3, 6, v, 2.2), INK.hair, { tone: t, detail: kulBraid }).paint(ellipse(5, v, 2.4, 2.4), INK.bronze, { tone: 1.3 });
  face(p);
  p.paint(limb(44, 29.6, 1.8, 53, 30.6, 1.6), INK.hair, { tone: 0.3 }).paint(limb(58, 30.6, 1.6, 66, 28.4, 1.8), INK.hair, { tone: 0.3 }).line(INK.skin, 0, 51, 46, 60, 45, 1.3);
  p.paint(curve([[29, 27], [28, 13], [34, 5], [40, 11], [46, 1], [53, 8], [60, 1], [65, 11], [70, 6], [71, 24], [48, 20]]), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(x + y * 0.7) % 8 === 0 ? -1.1 : 0.2) }).paint(limb(29, 26, 2.6, 71, 23, 2.6), team, { tone: 1.1 });
  // 날개를 편 새
  p.paint(curve([[54, 20], [46, 12], [36, 10], [30, 14], [40, 18], [47, 23], [54, 25], [61, 22], [67, 15], [71, 10], [64, 8], [59, 11]]), INK.snow, { tone: 0.9, detail: (x, y) => (Math.floor(x * 0.7 + y) % 4 === 0 ? -1 : 0.3) }).paint(ellipse(55, 9, 4.4, 5), INK.snow, { tone: 1.3 }).paint(shape([[57, 9], [64, 11], [57, 13]], { round: 0.1 }), INK.bronze, { tone: 1.4 }).dot(INK.black, 0, 56, 7, 2, 2);
}
function kulteginBody(p, team) {
  p.paint(curve([[34, 62], [62, 62], [70, 80], [48, 83], [27, 80]]), team, { tone: 0.4 }).paint(limb(28, 79, 2, 69, 79, 2), INK.bronze, { tone: 1 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.steel, { tone: 0.9, detail: scales });
  for (const [a, b, c, t] of [[33, 40, 31, 0.9], [64, 58, 67, 0.5]]) p.paint(curve([[a, 46], [b, 48], [b - 1, 70], [c, 72], [c - 1, 56]]), team, { tone: t });
  p.paint(shape([[38, 45], [47, 55], [40, 60], [33, 50]], { round: 0.2 }), INK.cream, { tone: 0.8 }).paint(shape([[59, 45], [50, 55], [58, 60], [64, 50]], { round: 0.2 }), INK.cream, { tone: 0.4 }).paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.4 });
}
const kulteginSpear = (p) => p.paint(limb(40, 66, 1.7, 90, 27, 1.5), INK.leather, { tone: 0.9 }).paint(curve([[82, 33], [76, 30], [74, 37], [68, 39], [76, 42], [83, 38]]), INK.rome, { tone: 0.9 }).paint(shape([[99, 20], [92, 32], [86, 25]], { round: 0.2 }), INK.steel, { tone: 1.5 });
function kultegin(p, team) {
  horse(p, team, INK.snow, { mane: INK.silver, cloth: team, socks: INK.silver });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.4, 2.6), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  kulteginBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.6 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.7 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.74, 5, 5);
  kulteginHead(p, team);
  p.place();
  kulteginSpear(p);
  p.paint(limb(51, 43, 4.8, 59, 50, 4), team, { tone: 1 }).paint(limb(59, 50, 3.6, 66, 46, 3.2), INK.steel, { tone: 0.8, detail: scales }).paint(ellipse(67, 45, 3.5, 3.3), INK.skin, { tone: 0.7 });
}


// ---- 셀레우코스 1세: 황소 뿔을 단 청동 투구와 수염 없는 넓은 턱, 남보다 큰 몸, 하늘빛 망토, 닻을 새긴 큰 둥근 방패, 안으로 휜 칼
// 황소 뿔은 조각상에 뿔을 달았다는 아피아노스의 글과 그가 찍은 돈을, 닻은 집안의 표시를 따랐다. 갑옷과 색은 게임용 각색이다.
const hornLine = (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.3);
function seleukosHead(p, team) {
  p.paint(curve([[33, 16], [21, 15], [11, 5], [11, -7], [16, -2], [22, 5], [35, 7]]), INK.cream, { tone: 0.9, detail: hornLine }).paint(curve([[64, 13], [76, 11], [85, 0], [84, -11], [79, -6], [74, 1], [62, 4]]), INK.cream, { tone: 0.7, detail: hornLine });
  p.paint(curve([[31, 22], [50, 16], [68, 22], [68, 40], [66, 49], [59, 54], [45, 54], [35, 49], [32, 40]]), INK.skin, { tone: 0.8, contrast: 2.4 });
  for (const x of [47, 59]) p.dot(INK.hair, -1, x - 1, 32, 6, 8).dot(INK.cream, 4, x, 33, 4, 6).dot(INK.leather, 1, x + 1, 33, 3, 5).dot(INK.hair, -1, x + 2, 35, 1, 2).line(INK.leather, 1, x - 1, 29.4, x + 5, 29, 2);
  p.paint(limb(56.6, 35, 1.6, 57.8, 41, 2), INK.skin, { tone: 1.3 }).line(INK.skin, 0, 51, 47, 59, 46.4, 1.4);
  p.paint(curve([[29, 30], [28, 17], [38, 5], [54, 3], [66, 11], [70, 25], [48, 22]]), INK.bronze, { tone: 0.8, detail: (x, y) => ((x + y * 0.5) % 11 < 2 ? -0.9 : 0.2) }).paint(curve([[29, 26], [37, 25], [40, 38], [37, 49], [30, 42]]), INK.bronze, { tone: 0.3 });
  p.paint(limb(29, 26, 2.6, 70, 23, 2.6), team, { tone: 1 }).paint(ellipse(53, 13, 4, 4), INK.bronze, { tone: 1.5 });
}
function seleukosBody(p, team) {
  p.paint(curve([[31, 48], [17, 60], [9, 82], [23, 85], [34, 66]]), team, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[32, 47], [65, 47], [70, 58], [68, 68], [50, 70], [30, 68], [28, 58]]), INK.cream, { tone: 0.6 });
  for (let r = 0; r < 3; r += 1) p.paint(limb(31, 55 + r * 5, 2.4, 67, 55 + r * 5, 2.4), INK.bronze, { tone: 0.9 - r * 0.15, detail: (x) => (Math.floor(x + r * 2) % 5 === 0 ? -1.2 : 0.3) });
  for (let k = 0; k < 7; k += 1) p.paint(limb(32 + k * 5.7, 69, 2.4, 31 + k * 6, 75, 2.2), k % 2 ? team : INK.cream, { tone: 0.6 });
  p.paint(curve([[31, 50], [38, 44], [50, 47], [62, 44], [69, 50], [60, 56], [50, 52], [40, 56]]), team, { tone: 0.8 }).paint(ellipse(62, 50, 3.2, 3.2), INK.bronze, { tone: 1.4 });
}
const seleukosAnchor = (p, x, y, s) => {
  p.paint(limb(x, y - 8 * s, 1.3 * s, x, y + 8 * s, 1.3 * s), INK.cream, { tone: 1.4 }).paint(limb(x - 5 * s, y - 4.6 * s, 1.1 * s, x + 5 * s, y - 4.6 * s, 1.1 * s), INK.cream, { tone: 1.2 }).paint(ellipse(x, y - 9.6 * s, 2.2 * s, 2.2 * s), INK.cream, { tone: 1.4 });
  p.paint(curve([[x - 7.6 * s, y + 1.6 * s], [x - 5 * s, y + 8 * s], [x, y + 11 * s], [x + 5 * s, y + 8 * s], [x + 7.6 * s, y + 1.6 * s], [x + 4 * s, y + 5.4 * s], [x, y + 7 * s], [x - 4 * s, y + 5.4 * s]]), INK.cream, { tone: 1.2 });
};
const seleukosShield = (p, team, x, y, s) => { p.paint(ellipse(x, y, 17 * s, 18 * s), INK.bronze, { tone: 0.7 }).paint(ellipse(x, y, 13.6 * s, 14.6 * s), team, { tone: 0.4 }); seleukosAnchor(p, x, y - 0.6, 0.98 * s); };
// 안으로 휜 칼(코피스)
const seleukosBlade = (p) => p.paint(curve([[77, 50], [77, 41], [80, 29], [86, 19], [89, 7], [94, 16], [93, 27], [88, 38], [83, 51]]), INK.steel, { tone: 1.3 }).paint(limb(74, 50, 1.8, 86, 52, 1.8), INK.bronze, { tone: 1.2 });
function seleukos(p, team) {
  legs(p, team);
  seleukosBody(p, team);
  seleukosHead(p, team);
  seleukosBlade(p);
  arm(p, team, [64, 55], [79, 55]);
  seleukosShield(p, team, 26, 64, 1);
}


// ---- 앙리 4세: 투구 뒤로 크게 넘친 흰 깃, 일찍 센 뾰족한 수염과 치켜든 콧수염, 닳은 갈색 벨벳 윗옷 위의 가슴 갑옷, 흰 띠와 붉은 망토, 기병의 칼, 이마에 흰 깃을 단 밤색 말
// 투구와 말 머리의 흰 깃은 베어드의 책을, 갑옷에 닳은 갈색 윗옷과 붉은 망토는 윌러트의 책을 따랐다. 말의 털빛과 자세한 생김새는 게임용 각색이다.
function henriIVHead(p) {
  p.paint(curve([[28, 24], [24, 38], [28, 52], [38, 52], [41, 34]]), INK.steel, { tone: 0.2 });
  p.paint(ellipse(50, 33, 16.4, 15.5), INK.tan, { tone: 0.8, contrast: 2.4 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x - 1, 31, 6, 8).dot(INK.cream, 4, x, 32, 4, 6).dot(INK.leather, 1, x + 1, 32, 3, 5).dot(INK.hair, -1, x + 2, 34, 1, 2).line(INK.hair, 1, x - 1, 28.6, x + 5, 28, 2);
  p.paint(limb(56.4, 34, 1.5, 57.6, 39, 1.9), INK.tan, { tone: 1.3 });
  p.paint(limb(55, 42, 2.1, 45, 38.6, 1.4), INK.silver, { tone: 1.1 }).paint(limb(58, 42, 2.1, 68, 38, 1.4), INK.silver, { tone: 1.1 }).paint(curve([[48, 46], [56, 45], [64, 45.6], [62, 54], [57, 60], [52, 54]]), INK.silver, { tone: 0.8, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[52, 6], [44, -8], [26, -12], [8, -6], [-1, 10], [-1, 30], [6, 43], [9, 30], [18, 18], [32, 12], [46, 13]]), INK.snow, { tone: 0.9, detail: plumeLine }).paint(curve([[50, 8], [36, 2], [20, 8], [13, 22], [15, 35], [21, 24], [34, 15]]), INK.snow, { tone: 0.4, detail: plumeLine });
  p.paint(curve([[27, 25], [28, 12], [38, 3], [55, 2], [66, 11], [69, 22], [48, 20]]), INK.steel, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[50, 19], [67, 15], [81, 19], [79, 24], [62, 24]]), INK.steel, { tone: 1.3 }).paint(limb(28, 23.6, 1.9, 68, 21, 1.9), INK.bronze, { tone: 1.1 }).paint(ellipse(41, 10, 3, 3), INK.bronze, { tone: 1.4 }).paint(ellipse(33, 38, 2.2, 2.2), INK.bronze, { tone: 1.2 });
}
function henriIVBody(p, team) {
  p.paint(curve([[31, 47], [20, 56], [12, 76], [24, 82], [32, 66]]), INK.rome, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [71, 78], [58, 80], [48, 75], [38, 80], [25, 78], [30, 58]]), INK.leather, { tone: 0.5 });
  p.paint(curve([[36, 48], [60, 48], [63, 58], [60, 67], [48, 70], [36, 67], [33, 58]]), INK.steel, { tone: 0.6 }).paint(limb(48, 50, 1, 48, 69, 0.9), INK.steel, { tone: 1.6 });
  p.paint(limb(36, 50, 3.8, 63, 67, 3.8), INK.snow, { tone: 0.8 }).paint(curve([[60, 64], [69, 69], [74, 80], [65, 79], [58, 70]]), INK.snow, { tone: 0.5 }).paint(limb(38, 54, 0.8, 60, 68, 0.8), team, { tone: -0.6 });
  p.paint(curve([[36, 49], [42, 45], [48, 47], [56, 45], [62, 49], [58, 53], [48, 51], [40, 53]]), INK.snow, { tone: 1 });
  p.paint(limb(31, 70.6, 2, 66, 70.6, 2), INK.black, { tone: 0.7 }).paint(ellipse(48, 70.6, 3, 2.4), INK.bronze, { tone: 1.2 });
}
const henriIVSword = (p, [x, y], [tx, ty]) => p.paint(limb(x, y, 2.4, tx, ty, 1.4), INK.steel, { tone: 1.3 }).paint(limb(x - 4, y - 3.4, 1.6, x + 4.4, y + 2, 1.6), INK.bronze, { tone: 1.1 });
function henriIV(p, team) {
  horse(p, team, INK.horse, { mane: INK.black, cloth: INK.rome });
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1, 28.6 + i * 4.8, 74, 1), INK.snow, { tone: 1.1 });
  // 말 이마의 흰 깃
  p.paint(curve([[74, 37], [69, 29], [73, 19], [80, 17], [81, 24], [79, 35]]), INK.snow, { tone: 0.9, detail: plumeLine }).paint(ellipse(76.6, 37, 2.4, 2), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  henriIVBody(p, team);
  p.place();
  p.paint(limb(43, 54, 4.8, 48, 62, 4), INK.leather, { tone: 0.2 }).paint(limb(48, 61, 4, 49, 67, 3.4), INK.umber, { tone: 0.6 }).paint(ellipse(51, 69, 5, 2.8), INK.umber, { tone: 0.3 });
  p.place(0.76, 4, 1);
  henriIVHead(p);
  p.place();
  henriIVSword(p, [68, 36], [90, 5]);
  p.paint(limb(52, 43, 4.6, 63, 39, 3.6), INK.leather, { tone: 0.9 }).paint(limb(62, 39.4, 3.6, 65, 38, 3.4), INK.snow, { tone: 0.9 }).paint(ellipse(67, 37, 3.2, 3.2), INK.tan, { tone: 0.9 });
}

// ---- 에자나: 이마에서 뒤로 넘겨 묶은 흰 머릿수건과 금띠의 원반, 술 달린 초록 옷, 등 뒤의 밀 이삭 두 줄기, 긴 창과 둥근 방패
// 머릿수건과 술 달린 옷, 창, 왕을 양옆에서 감싸는 밀 이삭은 그의 금화에 나온다. 색과 자세한 무늬는 게임용 각색이다.
function ezanaHead(p) {
  p.paint(curve([[29, 27], [26, 38], [29, 47], [36, 48], [38, 31]]), INK.hair, { tone: 0.4 });
  for (const [x, y] of [[8, 42], [14, 52]]) p.paint(curve([[29, 24], [20, 28], [x, y], [x + 7, y + 3], [29, 36]]), INK.snow, { tone: 0.2, detail: plumeLine });
  face(p);
  p.paint(curve([[42, 44], [50, 48], [62, 45], [62, 50], [55, 53.6], [46, 51]]), INK.hair, { tone: 0.4 });
  p.paint(curve([[25, 30], [23, 15], [34, 3], [50, 0], [65, 5], [72, 17], [72, 27], [53, 22], [38, 27]]), INK.snow, { tone: 0.7, detail: (x, y) => (Math.floor(Math.atan2(y - 34, x - 22) * 16 + 60) % 3 === 0 ? -1.2 : 0.3) });
  p.paint(limb(24, 29, 3.4, 72, 25, 3.4), INK.bronze, { tone: 1.1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) });
  p.paint(ellipse(56, 13, 6, 6), INK.bronze, { tone: 1.4 }).paint(ellipse(56, 13, 3, 3), INK.rome, { tone: 1.1 });
  p.paint(ellipse(34, 45, 3, 4), INK.bronze, { tone: 1.3 });
}
function ezanaBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [67, 60], [71, 80], [58, 78], [48, 81], [38, 78], [25, 80], [29, 60]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0.2) });
  for (const [a, b] of [[[36, 48], [58, 78]], [[60, 48], [42, 78]]]) p.paint(limb(...a, 1.9, ...b, 1.9), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -1.3 : 0.4) });
  for (let k = 0; k < 8; k += 1) p.paint(limb(28 + k * 5.6, 78, 1.2, 28 + k * 5.6, 83, 1), INK.bronze, { tone: k % 2 ? 0.6 : 1.1 });
  p.paint(curve([[36, 47], [48, 45], [60, 47], [56, 54], [48, 57], [40, 54]]), INK.bronze, { tone: 1.1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.4 : 0.4) }).paint(limb(31, 66, 2.6, 66, 66, 2.6), INK.snow, { tone: 0.9 });
}
// 등에 꽂은 밀 이삭 두 줄기
function wheatPair(p) {
  for (const [x, top, lean] of [[11, 17, -3], [22, 9, 0]]) {
    p.paint(limb(36, 66, 1.3, x + lean * 0.4, top + 22, 1.1), INK.bamboo, { tone: 0.9 });
    for (let k = 0; k < 6; k += 1) for (const e of [-1, 1]) p.paint(ellipse(x + lean * 0.4 + e * 3 - (k * lean) / -14, top + 22 - k * 4.4, 2.4, 3.6, e * 28), INK.yellow, { tone: 1 - (k % 2) * 0.3 });
    p.line(INK.yellow, 4, x + lean * 0.4 - 3, top + 2, x + lean * 0.6 - 5, top - 6, 0.9).line(INK.yellow, 4, x + lean * 0.4 + 3, top + 2, x + lean * 0.6 + 4, top - 6, 0.9);
  }
}
function ezana(p, team) {
  wheatPair(p);
  legs(p, team);
  ezanaBody(p, team);
  ezanaHead(p);
  p.paint(limb(6, 78, 1.9, 86, 27, 1.8), INK.leather, { tone: 0.8 }).paint(shape([[98, 19], [92, 31], [82, 35], [80, 25]], { round: 0.7 }), INK.bronze, { tone: 1.2 }).paint(ellipse(79, 31.4, 3.4, 3.4), team, { tone: 0.9 });
  p.paint(ellipse(33, 65, 14.6, 16), INK.leather, { tone: 0.4 }).paint(ellipse(33, 65, 11.8, 13.2), INK.snow, { tone: 0.6 }).paint(ellipse(33, 60, 3.6, 3.8), INK.bronze, { tone: 1.3 });
  p.paint(curve([[25, 65], [27.4, 71], [33, 73.6], [38.6, 71], [41, 65], [36.6, 69], [33, 70], [29.4, 69]]), INK.bronze, { tone: 1.2 });
  arm(p, team, [61, 53], [69, 38]);
  p.recolor(deep);
}

// ---- 사무드라굽타: 구슬 줄을 두른 꼭 맞는 모자, 바다빛 긴 웃옷과 바지, 등에 멘 활처럼 굽은 비나, 큰 활, 뒤에 세운 가루다 깃대
// 모자와 웃옷, 활, 새가 앉은 깃대와 비나는 모두 그의 금화에 나온다. 색과 자세한 무늬는 게임용 각색이다.
function samudraguptaHead(p, team) {
  p.paint(curve([[29, 25], [22, 36], [21, 53], [31, 58], [39, 47], [39, 28]]), INK.hair, { tone: 0.4, detail: lockLine });
  face(p);
  p.paint(curve([[47, 41], [55, 38.6], [62, 40], [67, 42.6], [60, 42.6], [55, 41.6], [50, 44]]), INK.hair, { tone: 0.4, edge: false });
  p.paint(curve([[25, 30], [24, 15], [35, 4], [49, 0], [63, 4], [71, 15], [71, 27], [53, 23], [38, 27]]), team, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.2) });
  p.paint(limb(50, 1, 2, 52, 22, 2), INK.bronze, { tone: 1.1 }).paint(limb(25, 28, 2.8, 71, 25, 2.8), INK.bronze, { tone: 0.9 });
  for (let k = 0; k < 8; k += 1) p.paint(ellipse(28 + k * 5.8, 27.4 - k * 0.3, 2.1, 2.1), INK.snow, { tone: 1.3 });
  p.paint(shape([[50, -11], [57, 0], [59, 9], [51, 15], [43, 9], [44, 0]], { round: 0.5 }), INK.bronze, { tone: 1.2 }).paint(ellipse(51, 4, 2.8, 3.8), INK.rome, { tone: 1.2 });
  p.paint(ellipse(34, 45, 3.8, 4.8), INK.bronze, { tone: 1.3 }).paint(ellipse(34, 45, 1.6, 2.2), INK.snow, { tone: 1 });
}
function samudraguptaBody(p, team) {
  p.paint(curve([[35, 47], [61, 47], [66, 60], [71, 80], [58, 77], [48, 81], [38, 77], [25, 80], [30, 60]]), team, { tone: 0.6, detail: (x, y) => (Math.floor(x) % 9 === 0 ? -1 : Math.floor(x + y) % 11 === 0 ? 0.9 : 0.1) });
  p.paint(limb(48, 48, 1.8, 48, 79, 1.8), INK.bronze, { tone: 1 }).paint(limb(31, 66, 2.8, 66, 66, 2.8), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) }).paint(ellipse(48, 66, 3.6, 3.4), INK.rome, { tone: 1 });
  p.paint(limb(27, 79, 1.7, 69, 79, 1.7), INK.bronze, { tone: 0.8 });
  for (let k = -4; k <= 4; k += 1) p.paint(ellipse(48 + k * 3, 53 - k * k * 0.4, 2, 2.1), INK.snow, { tone: 1.3 });
}
// 활처럼 굽은 옛 비나를 등에 비스듬히 멘다
function backVina(p) {
  p.paint(curve([[14, 72], [10, 62], [15, 54], [26, 54], [34, 62], [32, 72], [23, 76]]), INK.leather, { tone: 0.9 }).paint(ellipse(22, 64, 7.4, 6.6), INK.cream, { tone: 0.7, edge: false });
  p.paint(curve([[12, 62], [4, 48], [3, 32], [9, 19], [15, 14], [18, 18], [12, 24], [8, 34], [10, 48], [18, 60]]), INK.leather, { tone: 1.1 }).paint(ellipse(16, 15, 3, 2.8), INK.bronze, { tone: 1.3 });
  for (const [x, y, ex] of [[14, 20, 25], [11, 26, 23], [9, 33, 21], [9, 41, 19]]) p.line(INK.snow, 4, x, y, ex, 63, 1);
}
function samudragupta(p, team) {
  p.place(0.86, 7, 13);
  // 새가 앉은 깃대
  p.paint(limb(27, 80, 1.6, 24, 0, 1.5), INK.bronze, { tone: 0.8 }).paint(ellipse(24, -5, 4.2, 5), INK.bronze, { tone: 1.2 });
  for (const side of [-1, 1]) p.paint(curve([[24 + side * 2, -4], [24 + side * 10, -11], [24 + side * 14, -4], [24 + side * 9, 1], [24 + side * 3, 1]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.3 : 0.3) });
  backVina(p);
  legs(p, team);
  samudraguptaBody(p, team);
  samudraguptaHead(p, team);
  const [x, y] = drawnBow(p, 82, 53, -6, { size: 1.18, wood: INK.leather, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), team, { tone: 0.2 }).paint(ellipse(x, y, 4.2, 4), INK.tan, { tone: 0.5 });
  arm(p, team, [62, 53], [81, 53]);
  p.paint(limb(71, 52.6, 4.8, 75, 52.4, 4.6), INK.bronze, { tone: 1.1 });
  p.place();
}

// ---- 수필룰리우마 1세: 수염 없는 얼굴과 뒤로 넘긴 긴 머리, 꼭 맞는 푸른 모자와 큰 귀고리, 붉은 긴 옷, 날개 달린 해를 붙인 수레와 끝이 말린 지팡이

function suppiluliumaHead(p) {
  p.paint(curve([[30, 22], [20, 34], [16, 54], [17, 68], [28, 70], [36, 58], [38, 40], [39, 28]]), INK.hair, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) });
  face(p);
  p.paint(curve([[26, 30], [27, 15], [38, 6], [55, 5], [66, 13], [69, 26], [53, 24], [39, 27]]), INK.kemet, { tone: 0.6 });
  p.paint(limb(26, 28, 3, 69, 24, 3), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.3 : 0.2) });
  p.paint(ellipse(35, 45, 4, 4.6), INK.bronze, { tone: 1.3 }).paint(ellipse(35, 45, 1.7, 2.1), INK.hair, { tone: 0 });
}
function suppiluliumaBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [66, 62], [70, 79], [58, 81], [48, 79], [38, 81], [26, 79], [30, 62]]), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.1) });
  // 한쪽 어깨로 넘긴 붉은 겉옷과 술
  p.paint(curve([[32, 48], [44, 46], [58, 60], [70, 74], [69, 80], [54, 76], [40, 80], [26, 78], [29, 62]]), team, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.4) % 7 === 0 ? -1.1 : 0.2) });
  p.paint(limb(44, 47, 2.2, 70, 75, 2.2), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.4 : 0.2) });
  p.paint(ellipse(40, 51, 3.8, 3.8), INK.bronze, { tone: 1.3 }).paint(ellipse(40, 51, 1.6, 1.6), INK.rome, { tone: 1 });
}
function suppiluliumaBow(p, hold = [82, 51]) {
  const [x, y] = drawnBow(p, ...hold, -6, { size: 1.05, wood: INK.horse, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), INK.snow, { tone: 0 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.5 });
  arm(p, INK.snow, [62, 53], [hold[0] - 1, hold[1]]);
  p.paint(limb(70, 52, 4.8, 74, 51.6, 4.6), INK.bronze, { tone: 1 });
}
function suppiluliuma(p, team) {
  chariot(p, team, true, {
    coat: INK.horse, body: INK.rome, trim: INK.bronze, wear: INK.snow,
    riders() {
      // 수레 뒤에 꽂은 끝이 말린 지팡이
      p.paint(limb(6, 60, 1.5, 4, 12, 1.5), INK.bronze, { tone: 1 }).paint(curve([[2.4, 13], [1.6, 4], [6, -1], [12, 2], [11.4, 8], [7.6, 9], [8.6, 5.4], [7.4, 3], [5, 5], [5.6, 13]]), INK.bronze, { tone: 1.2 });
      p.place(0.6, -3, 9);
      suppiluliumaBody(p, team);
      suppiluliumaHead(p);
      suppiluliumaBow(p);
      p.place();
    },
  });
  // 수레 옆의 날개 달린 해
  for (const side of [-1, 1]) p.paint(curve([[21 + side * 2, 57], [21 + side * 14, 53], [21 + side * 13, 58], [21 + side * 3, 61]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.3 : 0.3) });
  p.paint(ellipse(21, 58.4, 3.8, 3.8), INK.bronze, { tone: 1.4 }).paint(ellipse(21, 58.4, 1.8, 1.8), INK.rome, { tone: 1 });
}

// ---- 아슈르바니팔: 꼭대기가 솟은 높은 왕관, 가슴까지 내려온 곱슬 수염, 장미꽃 무늬의 술 달린 옷, 허리에 꽂은 첨필 두 자루, 해 가리개를 세운 수레

const petals = (x, y) => {
  const [u, v] = [((Math.floor(x) % 11) + 11) % 11 - 5, ((Math.floor(y) % 11) + 11) % 11 - 5];
  const far = Math.hypot(u, v);
  return far < 1.3 ? -1 : far < 4 ? 2.4 : 0;
};
function ashurbanipalHead(p) {
  // 등으로 늘어뜨린 왕관의 띠
  p.paint(curve([[28, 24], [18, 34], [10, 54], [15, 58], [24, 44], [33, 32]]), INK.rome, { tone: 0.6 }).paint(limb(9, 56, 2.4, 17, 60, 2.4), INK.bronze, { tone: 1, detail: tassels });
  tresses(p, 60);
  face(p);
  squareBeard(p, 68);
  p.paint(limb(46, 63, 1.6, 65, 62, 1.6), INK.bronze, { tone: 0.8 });
  p.paint(ellipse(34, 45, 3, 4.4), INK.bronze, { tone: 1.3 });
  p.paint(shape([[43, 2], [48, -9], [51, -9], [56, 2]], { round: 0.7 }), INK.bronze, { tone: 1.2 });
  p.paint(shape([[27, 28], [32, 1], [64, -1], [69, 25], [48, 24]], { round: 0.8 }), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) });
  for (const [y, half] of [[25.6, 21], [15, 18.4], [4, 16.4]]) p.paint(limb(48 - half, y + 1.4, 2.6, 48 + half, y - 1, 2.6), y === 15 ? INK.rome : INK.bronze, { tone: 1 });
  p.paint(ellipse(56, 14, 6, 6.4), INK.bronze, { tone: 1.2 });
  for (let k = 0; k < 8; k += 1) p.dot(INK.rome, 2, 55 + Math.round(Math.cos(k * 0.785) * 3.4), 14 + Math.round(Math.sin(k * 0.785) * 3.6), 2, 2);
}
function ashurbanipalBody(p, team) {
  p.paint(curve([[36, 47], [60, 47], [66, 62], [70, 79], [58, 81], [48, 79], [38, 81], [26, 79], [30, 62]]), team, { tone: 0.4, detail: petals });
  p.paint(curve([[36, 48], [44, 47], [58, 62], [68, 73], [66, 79], [54, 71], [40, 59]]), INK.rome, { tone: 0.6, detail: tassels });
  p.paint(limb(27, 78, 2.8, 70, 78, 2.8), INK.bronze, { tone: 1, detail: tassels });
  p.paint(limb(31, 66, 3.2, 65, 66, 3.2), INK.bronze, { tone: 0.8 });
  // 허리에 꽂은 첨필 두 자루
  for (const x of [38, 42]) p.paint(limb(x, 74, 1.1, x + 5, 58, 1.5), INK.bamboo, { tone: 1.4 });
}
function ashurbanipalBow(p, hold = [82, 51]) {
  const [x, y] = drawnBow(p, ...hold, -8, { size: 1.1, wood: INK.leather, tips: INK.bronze });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), INK.ashur, { tone: 0.1 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.5 });
  arm(p, INK.ashur, [62, 53], [hold[0] - 1, hold[1]]);
  p.paint(ellipse(74, 51.6, 3.4, 5.2), INK.bronze, { tone: 1.2 });
}
function ashurbanipal(p, team) {
  chariot(p, team, true, {
    coat: INK.black, body: INK.horse, trim: INK.bronze, wear: INK.rome,
    riders() {
      // 해 가리개
      p.paint(limb(8, 58, 1.4, 8, 6, 1.4), INK.bronze, { tone: 0.8 });
      crew(p, team, true, () => {
        p.place(0.6, -3, 9);
        ashurbanipalBody(p, team);
        ashurbanipalHead(p);
        ashurbanipalBow(p);
        p.place();
      });
      p.paint(curve([[-8, 13], [0, 3], [16, -3], [32, 2], [42, 12], [30, 10], [16, 9], [2, 11]]), team, { tone: 0.7, detail: (x) => (Math.floor(x + 40) % 9 < 1 ? -1.3 : 0.2) });
      for (let x = -4; x < 42; x += 5) p.paint(ellipse(x, 13 - Math.sin((x + 8) / 16) * 2, 1.8, 2.6), INK.bronze, { tone: 1.2 });
    },
  });
  p.recolor(sunned(team));
}

// ---- 웰링턴: 깃털 없는 낮은 이각모, 매부리코, 단추를 채운 짙은 프록코트와 흰 목수건, 밤색 말 코펜하겐, 손에 든 망원경

function wellingtonHead(p) {
  face(p);
  p.paint(curve([[62, 33], [69, 35], [72, 41], [66, 43], [61, 41]]), INK.skin, { tone: 0.9 });
  p.paint(limb(33, 30, 3.4, 34, 44, 2.4), INK.leather, { tone: 0.2 }).paint(limb(38, 42, 2, 40, 47, 1.6), INK.leather, { tone: 0.1 });
  p.line(INK.hair, 1, 47, 29, 53, 28, 2).line(INK.hair, 1, 58, 28, 63, 29, 2);
  // 앞뒤로 쓴 이각모. 앞이 낮고 뒤가 높다
  p.paint(curve([[20, 23], [26, 8], [40, 0], [56, 4], [72, 16], [82, 25], [64, 25], [44, 23], [28, 27]]), INK.black, { tone: 0.8 });
  p.paint(curve([[20, 23], [30, 21], [46, 17], [66, 20], [82, 25], [64, 28], [44, 25], [28, 28]]), INK.black, { tone: 1.7 });
  for (const [i, ink] of [INK.black, INK.rome, INK.yellow, INK.france].entries()) p.paint(ellipse(48, 13, 4.6 - i, 4.6 - i), ink, { tone: 1, edge: i === 0 });
}

function wellingtonBody(p, team) {
  p.paint(curve([[34, 60], [24, 72], [20, 84], [32, 82], [42, 70]]), INK.qin, { tone: -0.6 });
  p.paint(curve([[36, 47], [60, 47], [65, 58], [66, 76], [32, 76], [31, 58]]), INK.qin, { tone: 0.2 });
  p.paint(curve([[43, 45], [56, 45], [57, 53], [50, 58], [43, 53]]), INK.snow, { tone: 0.8 });
  p.paint(limb(32, 66, 2.6, 65, 66, 2.6), team, { tone: 0.8 }).paint(limb(60, 67, 1.6, 62, 78, 1.8), team, { tone: 0.6 });
  for (const y of [60, 71]) p.dot(INK.bronze, 4, 50, y, 2, 2);
}

// 길게 뽑은 망원경
function spyglass(p, x, y) {
  p.paint(limb(x, y, 2, x + 7, y - 2, 2.2), INK.bronze, { tone: 1 }).paint(limb(x + 7, y - 2, 2.8, x + 18, y - 5, 3.2), INK.leather, { tone: 0.8 }).paint(ellipse(x + 19, y - 5, 2.4, 3.8), INK.bronze, { tone: 1.2 });
}

function wellington(p, team) {
  horse(p, team, INK.ginger, { mane: INK.black, cloth: team });
  p.paint(limb(27, 66, 1.8, 47, 69, 1.8), INK.bronze, { tone: 1 });
  p.place(0.74, 5, 0);
  wellingtonBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.snow, { tone: 0.6 }).paint(limb(48, 62, 4.4, 50, 67, 4), INK.black, { tone: 0.8 }).paint(ellipse(52, 69, 5.8, 3.2), INK.black, { tone: 0.6 });
  p.paint(limb(28, 58, 1.3, 13, 70, 1.2), INK.steel, { tone: 0.8 }).paint(ellipse(29, 57, 2.6, 2.6), INK.bronze, { tone: 1 });
  p.place(0.74, 5, 0);
  wellingtonHead(p);
  arm(p, INK.qin, [60, 53], [77, 46]);
  spyglass(p, 78, 44);
  p.place();
}

// ---- 리처드: 관을 두른 투구 아래 붉은 금발과 수염, 금사자 셋을 놓은 붉은 겉옷과 방패, 치켜든 덴마크 도끼, 밤색 말 포벨

// 걸어가는 사자
function lion(p, x, y, size = 1) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(limb(...at(-4, 0), 1.5 * size, ...at(2.4, -0.3), 1.7 * size), INK.bronze, { tone: 1 }).paint(ellipse(...at(4, -1.7), 2 * size, 1.9 * size), INK.bronze, { tone: 1.3 });
  for (const dx of [-4, 1.6]) p.paint(limb(...at(dx, 1), 0.7 * size, ...at(dx + 0.8, 3.4), 0.6 * size), INK.bronze, { tone: 0.8 });
  p.paint(limb(...at(-5, -0.6), 0.6 * size, ...at(-6.6, -3.6), 0.6 * size), INK.bronze, { tone: 1 });
}
function richardHead(p, team) {
  p.paint(curve([[30, 26], [22, 40], [23, 54], [35, 60], [42, 50], [41, 30]]), INK.steel, { tone: -0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
  face(p);
  beard(p, [[37, 38], [45, 45], [54, 43], [66, 37], [65, 50], [58, 60], [50, 58], [41, 51]], INK.ginger);
  p.paint(limb(50, 41, 1.6, 44, 43, 1.2), INK.ginger, { tone: 0.8 }).paint(limb(57, 41, 1.6, 64, 42, 1.2), INK.ginger, { tone: 0.8 });
  p.paint(curve([[31, 31], [35, 23], [46, 21], [58, 22], [68, 29], [61, 28], [50, 27], [40, 31], [38, 40], [33, 41]]), INK.ginger, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.1) });
  // 둥근 쇠투구와 그 위에 두른 금관
  p.paint(curve([[30, 23], [32, 10], [42, 1], [54, 0], [64, 8], [68, 21], [50, 17]]), INK.steel, { tone: 0.8, detail: (x) => (Math.abs(x - 50) < 1.4 ? 1 : 0) });
  p.paint(shape([[28, 25], [26, 7], [34, 14], [40, 2], [47, 12], [54, 0], [60, 12], [68, 4], [70, 23], [50, 19]], { round: 0.1 }), INK.bronze, { tone: 0.9 });
  for (const [x, y] of [[36, 18], [50, 15], [63, 17]]) p.paint(ellipse(x, y, 1.8, 2), x === 50 ? INK.water : team, { tone: 1.4 });
}
function richardBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [66, 58], [68, 76], [29, 76], [30, 58]]), team, { tone: 0.4, detail: (x, y) => (y > 66 && Math.floor(x) % 7 === 0 ? -1 : 0.1) });
  p.paint(curve([[36, 46], [48, 54], [61, 46], [56, 44], [42, 44]]), INK.steel, { tone: 0.4 });
  lion(p, 49, 58, 1.5);
  p.paint(limb(31, 67, 2.4, 66, 67, 2.4), INK.leather, { tone: 0.5 }).paint(ellipse(49, 67, 3, 2.8), INK.bronze, { tone: 1 });
}
// 날이 넓은 덴마크 도끼
function daneAxe(p, x, y, tx, ty) {
  p.paint(limb(x, y, 1.7, tx, ty, 1.7), INK.leather, { tone: 0.8 });
  p.paint(curve([[tx - 1, ty + 3], [tx + 6, ty - 1], [tx + 13, ty - 7], [tx + 16, ty + 5], [tx + 12, ty + 17], [tx + 5, ty + 10], [tx - 2, ty + 8]], { round: 0.3 }), INK.steel, { tone: 1, detail: (px) => (px > tx + 11 ? 1.2 : 0) });
  p.paint(limb(tx - 3, ty + 4, 2, tx + 2, ty + 5, 2.2), INK.steel, { tone: 0.3 });
}
function richard(p, team) {
  // 어깨 뒤로 날리는 붉은 망토
  p.paint(curve([[36, 36], [22, 34], [8, 40], [-4, 52], [4, 53], [0, 63], [14, 60], [30, 58]]), team, { tone: -0.3, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -0.9 : 0.1) });
  horse(p, team, INK.horse, { mane: INK.hair, cloth: INK.bronze });
  p.place(0.76, 4, 1);
  richardBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.steel, { tone: 0.6 }).paint(ellipse(51, 68, 5.6, 3.4), INK.steel, { tone: 0.3 });
  p.place(0.76, 4, 1);
  richardHead(p, team);
  p.place();
  daneAxe(p, 68, 58, 79, 5);
  p.paint(limb(53, 43, 4.4, 70, 45, 3.6), INK.steel, { tone: 0.8 }).paint(ellipse(72, 44, 3.6, 3.5), INK.steel, { tone: 0.4 });
  // 금사자 셋을 놓은 방패
  p.paint(shape([[21, 41], [44, 41], [44, 55], [39, 64], [32.5, 70], [26, 64], [21, 55]], { round: 0.35 }), INK.bronze, { tone: 0.7 }).paint(shape([[23, 43], [42, 43], [42, 55], [37.5, 62.5], [32.5, 67], [27.5, 62.5], [23, 55]], { round: 0.35 }), team, { tone: 0.5 });
  for (const [y, size] of [[48, 1.2], [55, 1.1], [61.6, 0.8]]) lion(p, 33, y, size);
}

// ---- 스키피오: 긴 밤빛 고수머리에 두른 금빛 성벽 관, 자줏빛 가를 두른 흰 망토, 번개를 새긴 둥근 방패, 에스파냐에서 가져온 곧은 칼
// 긴 머리는 리비우스 28권 35장, 성벽 관은 새 카르타고(26권 48장)에서 따왔다. 두 갈래 번개는 스키피오 집안을 가리킨 시인들의 말이다.

function scipioHead(p) {
  p.paint(curve([[31, 24], [21, 34], [19, 48], [27, 56], [36, 52], [38, 38]]), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.5) % 5 === 0 ? -1 : 0.2) });
  face(p);
  p.paint(ellipse(46, 25, 20, 16), INK.leather, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 32, tone: 0.4 });
  for (const [x, y] of [[27, 33], [28, 25], [35, 27], [43, 25], [51, 25], [59, 24], [65, 26]]) p.paint(ellipse(x, y, 5, 4.6), INK.leather, { tone: 0.8 });
  // 성벽과 망루 모양을 두른 관
  p.paint(shape([[28, 21], [27, 7], [33, 6], [34, 11], [39, 10], [39, 3], [46, 2], [47, 9], [52, 9], [53, 2], [59, 3], [59, 11], [63, 11], [64, 7], [68, 8], [66, 20]], { round: 0.2 }), INK.bronze, { tone: 0.8 });
  p.line(INK.bronze, 1, 29, 16, 66, 15, 1).dot(INK.black, 0, 41, 6, 2, 3).dot(INK.black, 0, 55, 6, 2, 3).dot(INK.rome, 3, 47, 12, 4, 3);
}

function scipioBody(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 78], [58, 80], [48, 78], [38, 80], [28, 78]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.4 : 0.2) });
  for (const x of [34, 41, 48, 55, 62]) p.paint(limb(x, 67, 2.2, x + (x - 48) * 0.12, 75, 2), INK.cream, { tone: 0.6 });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), INK.bronze, { tone: 0.5 });
  p.paint(ellipse(43, 54, 6, 5), INK.bronze, { tone: 1, edge: false }).paint(ellipse(55, 54, 6, 5), INK.bronze, { tone: 0.8, edge: false });
  p.line(INK.bronze, 1, 49, 50, 49, 65);
  p.paint(limb(33, 66, 2.8, 63, 66, 2.8), INK.rome, { tone: 0.6 }).paint(limb(49, 67, 2, 46, 76, 1.6), INK.rome, { tone: 0.8 });
  p.paint(limb(36, 48, 4, 60, 48, 4), INK.snow, { tone: 0.6 }).paint(ellipse(59, 49, 3, 3), INK.bronze, { tone: 1.2 });
}

function scipio(p, team) {
  // 자줏빛 가를 두른 흰 망토
  p.paint(curve([[37, 46], [22, 50], [10, 60], [2, 76], [10, 84], [26, 80], [40, 82], [47, 60]]), INK.qi, { tone: 0.2 });
  p.paint(curve([[38, 46], [24, 51], [14, 60], [8, 74], [14, 79], [27, 75], [41, 77], [47, 58]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.5) % 8 < 1.4 ? -1 : 0.1) });
  legs(p);
  for (const [x, y] of [[39, 78], [57, 78]]) p.paint(ellipse(x, y, 5, 5.4), INK.bronze, { tone: 0.7 });
  scipioBody(p, team);
  scipioHead(p);
  // 높이 치켜든 곧은 칼
  p.paint(shape([[74, 46], [82, 12], [86, 3], [88, 13], [81, 48]], { round: 0.5 }), INK.steel, { tone: 1 }).line(INK.steel, 1, 78, 44, 85, 12, 1);
  p.paint(limb(71, 46, 2.2, 83, 49, 2.2), INK.bronze, { tone: 1 }).paint(limb(77, 49, 2, 75, 57, 2), INK.leather, { tone: 0.6 }).paint(ellipse(75, 59, 2.6, 2.6), INK.bronze, { tone: 1 });
  arm(p, team, [62, 54], [76, 54]);
  // 번개를 새긴 방패
  p.paint(ellipse(29, 63, 15, 16.5), INK.bronze, { tone: 0.4 }).paint(ellipse(29, 63, 12, 13.5), team, { tone: 0.4 });
  p.paint(shape([[32, 51], [22, 64], [28, 64], [25, 76], [37, 61], [30, 61]], { round: 0.1 }), INK.bronze, { tone: 1.6 });
}

// ---- 광개토대왕: 해와 불꽃을 세운 금동 투구, 쇠비늘을 입힌 검은 말, 화살 끝이 넓은 활, 세 발 까마귀 깃발

const plates = (x, y) => (Math.floor(y) % 5 === 0 || (Math.floor(x) + (Math.floor(y / 5) % 2) * 2) % 5 === 0 ? -1.2 : 0.3);
function gwanggaetoHead(p, team) {
  for (const [root, tip] of [[34, 16], [60, 78]]) p.paint(curve([[root - 3, 18], [(root + tip) / 2 - 3, 6], [tip, -4], [tip + 3, 5], [(root + tip) / 2 + 5, 14], [root + 5, 21]]), INK.snow, { tone: 0.6, detail: plumeLine });
  p.paint(curve([[28, 26], [21, 39], [22, 54], [33, 57], [39, 48], [40, 28]]), INK.bronze, { tone: 0, detail: scales });
  face(p);
  p.paint(limb(51, 42, 1.4, 45, 45, 1), INK.hair).paint(limb(57, 42, 1.4, 63, 44, 1), INK.hair);
  beard(p, [[52, 46], [58, 46], [58, 53], [55, 56], [52, 52]]);
  p.paint(ellipse(47, 24, 20.5, 18), INK.steel, { clip: (x, y) => y < 27, tone: 0.8, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
  for (const [x, tip, top, tone] of [[42, 38, 5, 0.7], [63, 69, 6, 0.9], [53, 54, -1, 1.3]]) p.paint(curve([[x - 5, 26], [x - 6, 16], [tip, top], [x + 6, 16], [x + 5, 26]]), INK.bronze, { tone });
  p.paint(limb(26, 27, 3, 70, 26, 3), INK.bronze, { tone: 0.8 }).paint(ellipse(53, 17, 3.6, 4), INK.rome, { tone: 1 });
}
function gwanggaetoBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(curve([[31, 46], [48, 45], [65, 47], [63, 53], [49, 51], [33, 57]]), INK.rome, { tone: 0.9, detail: fleece });
}
function gwanggaeto(p, team) {
  horse(p, team, INK.black, { mane: INK.rome, cloth: team });
  // 말의 몸을 덮은 쇠비늘과 가슴 드림, 얼굴 가리개
  p.paint(curve([[17, 59], [24, 50], [44, 48], [60, 49], [71, 57], [70, 68], [64, 72], [44, 70], [26, 72], [17, 67]]), INK.steel, { tone: 0.2, detail: plates });
  p.paint(limb(18, 69, 1.7, 44, 71, 1.7), team, { tone: 0.9 }).paint(limb(44, 71, 1.7, 69, 69, 1.7), team, { tone: 0.9 });
  p.paint(curve([[62, 53], [68, 44], [77, 47], [75, 57], [70, 64]]), INK.steel, { tone: 0.6, detail: plates }).paint(limb(66, 46, 1.4, 78, 48, 1.4), INK.bronze, { tone: 0.8 });
  p.paint(curve([[78, 30], [84, 34], [92, 45], [88, 47], [82, 41], [77, 36]]), INK.bronze, { tone: 1 });
  // 허리 뒤의 화살집
  p.paint(limb(27, 44, 4.6, 33, 59, 4), INK.rome, { tone: 0.2 }).paint(limb(26, 43, 4.6, 29, 42, 4.6), INK.bronze, { tone: 0.9 });
  for (const [x, y] of [[22, 31], [26, 29], [30, 31]]) p.line(INK.leather, 3, x, y, x + 1, y + 10, 1).paint(ellipse(x, y, 2.2, 4), INK.snow, { tone: 0.8 });
  p.place(0.76, 4, 1);
  gwanggaetoBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.bronze, { tone: 0.2, detail: scales }).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  gwanggaetoHead(p, team);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.black, tips: INK.rome });
  p.paint(limb(36, 43, 4.6, x, y, 3.8), team, { tone: 0.2 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 43, 4.4, 76, 34, 3.6), team, { tone: 0.5 }).paint(limb(68, 37.2, 3.8, 73, 35.2, 3.7), INK.bronze, { tone: 0.9 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 한신: 붉은 술을 단 청동 투구, 긴 붉은 겉옷, 허리에 찬 긴 칼, 군사를 부리는 붉은 깃발

function hanxinHead(p, team) {
  p.paint(curve([[44, 8], [32, -4], [18, 0], [9, 13], [6, 27], [16, 18], [27, 13], [40, 15]]), team, { tone: 0.9, detail: plumeLine });
  face(p);
  p.paint(limb(50, 42, 1.3, 44, 45, 0.9), INK.hair).paint(limb(57, 42, 1.3, 64, 44, 0.9), INK.hair);
  beard(p, [[52, 45], [57, 46], [60, 45], [58, 54], [55, 56]]);
  p.paint(curve([[27, 33], [27, 17], [36, 6], [50, 3], [62, 8], [68, 20], [68, 27], [56, 24], [42, 26], [38, 44], [31, 45]]), INK.bronze, { tone: 0.5, detail: scales });
  p.paint(limb(30, 25, 2.2, 68, 22, 2.2), INK.bronze, { tone: 1.2 }).paint(shape([[55, 5], [61, 15], [57, 24], [51, 15]], { round: 0.7 }), team, { tone: 1.3 });
}
function hanxinBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(curve([[31, 46], [48, 45], [65, 47], [63, 53], [49, 51], [33, 57]]), team, { tone: 0.7 }).paint(ellipse(59, 50, 3.2, 3.2), INK.leaf, { tone: 1.1 });
  p.paint(shape([[44, 69], [53, 69], [55, 81], [48, 84], [42, 81]], { round: 0.3 }), INK.black, { tone: 0.8 }).paint(limb(43, 80, 1.2, 54, 80, 1.2), INK.bronze, { tone: 0.9 });
}
function hanxin(p, team) {
  p.paint(curve([[37, 47], [24, 52], [10, 64], [-1, 66], [4, 74], [1, 83], [16, 80], [30, 82], [42, 77]]), team, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.4) % 8 < 2 ? -1 : 0.1) });
  legs(p);
  // 가랑이 밑을 기던 날에도 차고 있던 긴 칼
  p.paint(limb(36, 66, 2.4, 12, 77, 2), INK.black, { tone: 0.8 }).paint(limb(40, 64, 2.2, 46, 61, 2), INK.bronze, { tone: 1 });
  hanxinBody(p, team);
  arm(p, team, [36, 54], [41, 64]);
  hanxinHead(p, team);
  p.paint(limb(75, 74, 1.7, 82, 4, 1.7), INK.leather, { tone: 0.8 }).paint(shape([[80, 5], [83, -5], [87, 5]], { round: 0.5 }), INK.bronze, { tone: 1.1 });
  p.paint(curve([[81, 8], [70, 5], [60, 9], [64, 16], [59, 24], [70, 22], [79, 26]]), INK.rome, { tone: 0.9, detail: (x, y) => (Math.floor(x + y * 0.3) % 7 < 1.4 ? -1 : 0.1) });
  arm(p, team, [62, 54], [77, 54]);
}

// ---- 김유신: 두 별을 새긴 금빛 투구와 흰 날개 깃, 자줏빛 망토, 별빛이 어린 보검을 높이 든 모습, 잿빛 말, 북두칠성 깃발

const star = (p, x, y, r, tone = 1.4) => p.paint(shape([[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], { round: 0 }), INK.snow, { tone, edge: false });
function gimyusinHead(p, team) {
  p.paint(curve([[46, 6], [34, -4], [20, -2], [9, 10], [5, 25], [15, 17], [28, 10], [44, 12]], { round: 0.5 }), team, { tone: 0.8, detail: plumeLine });
  p.paint(curve([[28, 26], [21, 39], [22, 54], [33, 57], [39, 48], [40, 28]]), INK.steel, { tone: 0.2, detail: scales });
  face(p);
  beard(p, [[48, 45], [55, 46], [62, 44], [61, 53], [56, 59], [51, 53]]);
  p.paint(limb(51, 42, 1.5, 44, 45, 1.1), INK.hair).paint(limb(57, 42, 1.5, 64, 44, 1.1), INK.hair);
  p.paint(ellipse(47, 24, 20.5, 18), INK.bronze, { clip: (x, y) => y < 27, tone: 0.9, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[33, 26], [28, 13], [17, 2], [15, 13], [22, 27]]), INK.snow, { tone: 0.8, detail: plumeLine });
  p.paint(limb(47, 8, 2, 47, -2, 1.6), INK.bronze, { tone: 1.1 }).paint(limb(26, 27, 3, 70, 26, 3), INK.steel, { tone: 0.9 });
  star(p, 48, 17, 6.4); star(p, 61, 17, 5.4);
}
function gimyusinBody(p, team) {
  body(p, team, INK.steel);
  // 가슴의 곱은옥 목걸이
  for (const [x, y] of [[39, 52], [44, 55], [49, 56], [54, 55], [59, 52]]) p.paint(ellipse(x, y, 2.3, 2.5), INK.leaf, { tone: 1.2 });
}
function gimyusin(p, team) {
  p.paint(curve([[36, 36], [24, 40], [10, 52], [4, 68], [14, 66], [22, 70], [32, 62], [40, 48]]), INK.silla, { tone: -0.3, detail: (x, y) => (Math.floor(x + y * 0.4) % 7 === 0 ? -1.1 : 0.1) });
  horse(p, team, INK.silver, { mane: INK.black, socks: INK.black, cloth: team });
  for (const [x, y] of [[62, 66], [67, 61], [71, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1.1 });
  p.paint(limb(24, 55, 2.6, 34, 66, 2.6), INK.black, { tone: 0.9 }).paint(limb(23, 54, 2.8, 25, 56, 2.8), INK.bronze, { tone: 1 });
  p.place(0.76, 4, 1);
  gimyusinBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.steel, { tone: 0, detail: scales }).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.76, 4, 1);
  gimyusinHead(p, team);
  p.place();
  // 높이 든 보검과 별빛
  p.paint(limb(69, 30, 3, 84, 3, 1.8), INK.steel, { tone: 1.2 }).line(INK.snow, 4, 71, 27, 83, 5).paint(limb(63, 27, 2.2, 74, 33, 2.2), INK.bronze, { tone: 1.1 });
  p.paint(limb(53, 43, 4.6, 66, 36, 3.8), team, { tone: 0.6 }).paint(limb(60, 39.6, 4, 64, 37.4, 3.9), INK.bronze, { tone: 0.9 }).paint(ellipse(67.5, 33.5, 3.7, 3.6), INK.skin, { tone: 0.5 });
  star(p, 91, 19, 4.6, 1.8); star(p, 70, 9, 4, 1.6);
}

// ---- 계백: 은빛 날개를 단 검은 투구, 둥근 호심경 두 개를 단 검은 갑옷, 찢어진 청록 망토, 두 손으로 비껴 쥔 굵은 창, 땅에 버티고 선 자세, 연꽃 무늬 깃발

function gyebaekHead(p, team) {
  p.paint(curve([[28, 27], [22, 42], [25, 57], [38, 54], [39, 40], [40, 28]]), INK.black, { tone: 0.6, detail: scales });
  face(p);
  beard(p, [[47, 45], [55, 46], [63, 43], [62, 53], [56, 62], [50, 54]]);
  p.paint(limb(51, 42, 1.6, 44, 46, 1.2), INK.hair).paint(limb(57, 42, 1.6, 64, 45, 1.2), INK.hair);
  // 뺨의 칼자국
  p.line(INK.jujube, 2, 62, 34, 65, 40);
  p.paint(curve([[32, 25], [26, 12], [14, 4], [12, 15], [20, 27]]), INK.steel, { tone: 0.9, detail: plumeLine }).paint(curve([[64, 22], [67, 10], [78, 3], [79, 13], [71, 25]]), INK.steel, { tone: 0.6, detail: plumeLine });
  p.paint(ellipse(47, 24, 20.5, 18), INK.black, { clip: (x, y) => y < 27, tone: 1.2, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(limb(26, 27, 3, 70, 26, 3), INK.steel, { tone: 0.8 }).paint(shape([[52, 9], [57, 18], [52, 26], [47, 18]], { round: 0.2 }), INK.snow, { tone: 0.9 }).paint(ellipse(52, 18, 1.8, 2), team, { tone: 1 });
  p.paint(limb(47, 8, 2, 47, 0, 1.6), INK.steel, { tone: 1 }).paint(curve([[47, 1], [40, -6], [29, -5], [24, 3], [33, 2], [43, 5]]), team, { tone: 0.8, detail: plumeLine });
}
function gyebaekBody(p, team) {
  body(p, team, INK.black);
  for (const x of [40, 56]) p.paint(ellipse(x, 57, 6.4, 6), INK.steel, { tone: 0.6 }).paint(ellipse(x, 57, 3.6, 3.4), INK.snow, { tone: 0.8 });
  p.paint(limb(33, 68, 2.8, 63, 68, 2.8), team, { tone: 0.9 }).paint(ellipse(48, 68, 4, 3.4), INK.steel, { tone: 1 });
}
function gyebaek(p, team) {
  // 끝이 찢어진 망토
  p.paint(shape([[37, 46], [22, 50], [8, 60], [1, 74], [9, 72], [8, 84], [16, 77], [20, 89], [27, 79], [34, 86], [42, 76]], { round: 0.3 }), team, { tone: -0.2, detail: (x, y) => (Math.floor(x + y * 0.4) % 7 === 0 ? -1.1 : 0.1) });
  legs(p);
  gyebaekBody(p, team);
  gyebaekHead(p, team);
  // 비껴 쥔 굵은 창. 넓은 날과 청록 술
  p.paint(limb(12, 76, 2.2, 78, 45, 2.2), INK.leather, { tone: 0.8 }).paint(shape([[14, 72], [16, 79], [5, 81]], { round: 0.4 }), INK.steel, { tone: 0.8 });
  p.paint(curve([[76, 41], [84, 34], [97, 34], [88, 45], [79, 49]]), INK.steel, { tone: 1.1 }).line(INK.snow, 4, 79, 45, 94, 36);
  p.paint(limb(74, 42, 2.4, 78, 50, 2.4), INK.bronze, { tone: 1 }).paint(curve([[73, 46], [77, 50], [77, 61], [71, 57], [68, 49]]), team, { tone: 1 });
  arm(p, team, [34, 55], [30, 67]);
  arm(p, team, [62, 54], [60, 54]);
}

// ---- 쩐흥다오: 겹겹의 금빛 연꽃잎 투구, 은빛 긴 수염, 어깨에 꽃잎을 두른 비늘 갑옷, 대나무 잎 무늬 겉옷, 쇠끝을 뽑은 긴 나무 지팡이, 말뚝과 물결 깃발

function tranhungdaoHead(p, team, ship = false) {
  // 목과 귀를 덮는 비늘 드림
  p.paint(curve([[29, 26], [21, 40], [21, 56], [32, 58], [40, 50], [37, 40], [40, 28]]), team, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : (Math.floor(x) + Math.floor(y / 5) * 2) % 5 === 0 ? -0.7 : 0.2) });
  face(p);
  beard(p, [[47, 45], [55, 46], [64, 42], [63, 55], [58, 72], [51, 58]], INK.silver);
  p.paint(limb(51, 42, 1.8, 43, 47, 1.2), INK.silver, { tone: 0.8 }).paint(limb(57, 42, 1.8, 66, 46, 1.2), INK.silver, { tone: 0.8 });
  // 구름 모양 귀와 겹겹의 꽃잎
  p.paint(curve([[29, 25], [18, 22], [12, 12], [12, 2], [19, 8], [23, 5], [31, 16]]), INK.bronze, { tone: 0.8 });
  // 배 위에서는 깃발을 가리지 않게 오른쪽 귀를 짧게 그린다
  p.paint(curve(ship ? [[64, 23], [70, 21], [73, 14], [70, 10], [64, 14]] : [[66, 23], [76, 19], [81, 9], [80, 0], [74, 6], [70, 4], [64, 14]]), INK.bronze, { tone: 1 });
  p.paint(curve([[27, 26], [28, 12], [38, 1], [48, -5], [59, 1], [68, 12], [70, 25], [48, 24]]), INK.bronze, { tone: 0 });
  for (const [x, w, top] of [[32, 6, 7], [64, 6, 6], [40, 7.5, 1], [57, 7.5, 0], [49, 8.5, -6]]) p.paint(curve([[x - w, 25], [x - w * 0.9, 13], [x, top], [x + w * 0.9, 13], [x + w, 25]]), INK.bronze, { tone: 1, detail: (px, py) => (Math.abs(px - x) < 0.9 && py < 20 ? -1.4 : 0.1) });
  p.paint(limb(26, 26, 3.2, 70, 25, 3.2), team, { tone: 1 }).paint(ellipse(56, 25, 3.2, 3.6), INK.rome, { tone: 1.2 });
  p.paint(curve([[49, -7], [43, -17], [48, -23], [55, -18], [55, -11]]), INK.rome, { tone: 0.9, detail: plumeLine });
}
function tranhungdaoBody(p, team) {
  p.paint(curve([[33, 60], [63, 60], [70, 80], [58, 84], [48, 80], [36, 84], [24, 80]]), team, { tone: 0, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  for (const [x, y, turn] of [[31, 76, 50], [38, 74, -40], [59, 75, 40], [65, 77, -50]]) p.paint(ellipse(x, y, 3.6, 1.2, turn), INK.leaf, { tone: -0.4, edge: false });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [64, 70], [32, 70], [30, 58]]), INK.bronze, { tone: 0.3, detail: (x, y) => { const row = Math.floor(y / 4); return y % 4 < 1 ? -1.5 : (x + (row % 2) * 2.5) % 5 < 1 ? -1 : 0.3; } });
  p.paint(ellipse(49, 57, 6.4, 6), INK.bronze, { tone: 1.2 }).paint(ellipse(49, 57, 4, 3.8), INK.rome, { tone: 0.8 });
  p.paint(limb(31, 68, 2.8, 65, 68, 2.8), INK.rome, { tone: 0.6 }).paint(curve([[52, 68], [58, 70], [60, 83], [54, 82]]), INK.rome, { tone: 0.3 });
}
// 어깨에 포갠 연꽃잎
const tranhungdaoShoulder = (p, team, x, y, side) => { for (const [k, tone] of [[2, -0.1], [1, 0.4], [0, 1]]) p.paint(curve([[x - side * 6, y - 5 + k * 3], [x + side * 4, y - 6 + k * 3.6], [x + side * 9, y + k * 4], [x + side * 1, y + 5 + k * 3]]), team, { tone }); };
function tranhungdao(p, team) {
  p.place(0.87, 5, 11);
  p.paint(curve([[36, 46], [26, 52], [16, 64], [9, 80], [14, 87], [20, 82], [27, 87], [34, 80], [42, 72]]), INK.rome, { tone: -0.3, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.4) % 7 < 1.6 ? -1 : 0.1) });
  legs(p);
  tranhungdaoBody(p, team);
  tranhungdaoHead(p, team);
  // 끝이 뭉툭한 긴 지팡이. 쇠가 박혔던 자리에 붉은 천을 감았다.
  p.paint(limb(83, 0, 2.6, 72.4, 85, 2.8), INK.leather, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 13 === 0 ? -1.4 : 0.2) }).paint(ellipse(83, -1, 4, 4), INK.leather, { tone: 1.2 });
  p.paint(limb(80.6, 12, 3.2, 81.6, 8, 3.2), INK.rome, { tone: 0.9 }).paint(curve([[81, 10], [92, 12], [95, 22], [89, 20], [84, 16]]), INK.rome, { tone: 0.5 });
  arm(p, team, [34, 55], [30, 67]);
  arm(p, team, [62, 54], [75, 60]);
  tranhungdaoShoulder(p, team, 33, 51, -1);
  tranhungdaoShoulder(p, team, 63, 50, 1);
  p.place();
}

// ---- 주원장: 붉은 수건 위에 쓴 봉황 날개 투구, 붉은 옷에 금빛 갑옷, 흰 말, 안장에 매단 탁발 그릇, 해와 달을 나란히 그린 깃발
// 붉은 수건은 홍건군, 탁발 그릇은 황각사 승려 시절을 뜻한다. 앞으로 나온 턱은 남아 있는 초상화를 따랐고, 투구와 말은 게임용 각색이다.

function zhuyuanzhangHead(p, team) {
  // 뒤로 길게 날리는 붉은 수건
  p.paint(curve([[32, 24], [20, 24], [8, 33], [0, 47], [9, 44], [11, 53], [21, 43], [32, 36]]), team, { tone: 0.3, detail: plumeLine });
  p.paint(curve([[30, 26], [24, 38], [25, 50], [33, 52], [38, 44], [40, 28]]), INK.bronze, { tone: 0, detail: scales });
  face(p);
  // 앞으로 나온 턱과 성긴 수염
  p.paint(curve([[50, 44], [58, 44], [67, 41], [68, 49], [62, 53], [54, 51]]), INK.skin, { tone: 0.7 });
  p.paint(limb(51, 42, 1.4, 45, 46, 1), INK.hair).paint(limb(58, 42, 1.4, 65, 45, 1), INK.hair);
  beard(p, [[58, 50], [64, 50], [64, 60], [61, 65], [58, 58]]);
  // 붉은 수건과 봉황 날개 투구
  p.paint(limb(28, 27, 4, 69, 25, 4), team, { tone: 0.8 });
  p.paint(curve([[29, 23], [31, 10], [41, 2], [50, 0], [60, 4], [67, 12], [68, 22], [48, 20]]), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.2) });
  for (const [k, tone] of [[2, 0.1], [1, 0.6], [0, 1.1]]) p.paint(curve([[33 - k, 21], [22 - k * 2, 16 + k], [14 - k * 2, 4 + k * 5], [13 - k, -4 + k * 7], [23, 3 + k * 3], [33, 11 + k]]), INK.bronze, { tone });
  p.paint(curve([[62, 20], [71, 14], [76, 3], [76, -5], [69, 1], [62, 10]]), INK.bronze, { tone: 1.2 });
  p.paint(limb(50, 1, 2, 50, -3, 1.4), INK.bronze, { tone: 1.2 }).paint(curve([[50, 1], [43, 1], [38, -4], [43, -7], [49, -5], [54, -8], [60, -4], [57, 1]]), INK.rome, { tone: 1, detail: plumeLine });
  p.paint(shape([[56, 6], [61, 13], [57, 20], [52, 13]], { round: 0.5 }), INK.rome, { tone: 1.3 }).paint(ellipse(56.4, 13, 1.6, 2), INK.snow, { tone: 1.2 });
}
function zhuyuanzhangBody(p, team) {
  body(p, team, INK.bronze);
  p.paint(ellipse(42, 56, 5.4, 5), INK.steel, { tone: 0.8 }).paint(ellipse(56, 56, 5.4, 5), INK.steel, { tone: 1.1 });
  p.paint(limb(37, 48, 3.8, 60, 48, 3.8), team, { tone: 0.9 }).paint(limb(33, 66, 2.6, 63, 66, 2.6), INK.yellow, { tone: 0.7 }).paint(ellipse(49, 66, 3.4, 3.2), INK.steel, { tone: 1.2 });
}
function zhuyuanzhang(p, team) {
  p.paint(curve([[36, 36], [24, 38], [11, 46], [0, 60], [6, 61], [4, 72], [15, 66], [28, 64]]), team, { tone: -0.3, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -0.9 : 0.1) });
  horse(p, team, INK.snow, { mane: INK.rome, cloth: team });
  p.paint(limb(68, 58, 1.6, 77, 49, 1.6), INK.rome, { tone: 0.8 });
  for (const [x, y] of [[69, 60], [74, 55]]) p.paint(ellipse(x, y, 3, 3.6), INK.rome, { tone: 1 });
  p.place(0.78, 3, 1);
  zhuyuanzhangBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.bronze, { tone: 0.2, detail: scales }).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.78, 3, 1);
  zhuyuanzhangHead(p, team);
  p.place();
  // 앞으로 겨눈 곧은 칼
  p.paint(shape([[74, 32], [79, 34], [93, 9], [93, 3], [87, 7]], { round: 0.3 }), INK.steel, { tone: 1.2 }).line(INK.steel, 1, 77, 32, 91, 7, 1);
  p.paint(limb(70, 31, 2, 81, 37, 2), INK.bronze, { tone: 1.3 }).paint(limb(74, 36, 1.8, 71, 42, 1.8), INK.rome, { tone: 0.8 }).paint(curve([[70, 42], [73, 44], [72, 54], [68, 53]]), INK.rome, { tone: 1 });
  p.paint(limb(53, 43, 4.8, 69, 41, 3.8), team, { tone: 0.5 }).paint(limb(62, 42, 4.4, 67, 41.4, 4.2), INK.bronze, { tone: 0.8 }).paint(ellipse(73, 39, 3.6, 3.4), INK.skin, { tone: 0.5 });
  // 안장에 매단 탁발 그릇
  p.line(INK.leather, 2, 30, 50, 29, 60, 2);
  p.paint(curve([[20, 60], [38, 60], [36, 69], [29, 73], [22, 69]]), INK.horse, { tone: 0.7 }).paint(ellipse(29, 60, 9, 2.4), INK.black, { tone: 0.5 }).line(INK.horse, 4, 24, 65, 27, 69, 1);
}

// ---- 악비: 봉황 날개를 단 은빛 투구와 흰 술, 흰 망토와 은빛 비늘 갑옷, 앞으로 내지른 긴 쇠창, 등에 멘 활과 화살통, ‘악’ 자 깃발
function yuefeiHead(p, team) {
  p.paint(curve([[44, -2], [34, -9], [20, -8], [8, 1], [1, 14], [11, 10], [9, 20], [21, 11], [33, 7], [44, 6]]), INK.snow, { tone: 0.8, detail: plumeLine });
  p.paint(curve([[31, 24], [22, 36], [21, 51], [32, 55], [39, 46], [40, 28]]), INK.steel, { tone: 0.2, detail: scales });
  face(p);
  // 둥글고 넓은 볼과 짧은 수염
  p.paint(curve([[39, 41], [47, 46], [58, 46], [67, 41], [66, 50], [60, 55], [50, 54], [42, 49]]), INK.skin, { tone: 0.6 });
  p.paint(limb(52, 43, 1.5, 44, 45, 1.1), INK.hair).paint(limb(58, 43, 1.5, 66, 44.6, 1.1), INK.hair);
  beard(p, [[54, 49], [60, 49], [60, 56], [57, 61], [54, 56]]);
  p.paint(curve([[28, 25], [30, 10], [40, 1], [50, -2], [60, 2], [67, 11], [69, 23], [48, 21]]), INK.steel, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.2) });
  for (const [k, tone] of [[2, 0.1], [1, 0.6], [0, 1.1]]) p.paint(curve([[35 - k, 22], [25 - k * 2, 18 + k], [16 - k * 2, 7 + k * 5], [15 - k, -3 + k * 7], [25, 4 + k * 3], [35, 12 + k]]), INK.bronze, { tone, detail: plumeLine });
  p.paint(curve([[63, 20], [73, 14], [79, 4], [79, -4], [71, 2], [63, 10]]), INK.bronze, { tone: 1.2 });
  p.paint(limb(27, 26, 2.8, 70, 23, 2.8), INK.bronze, { tone: 0.9 }).paint(limb(49, -1, 2.4, 49, -8, 1.5), INK.bronze, { tone: 1.2 });
  p.paint(ellipse(57, 13, 4, 4.6), team, { tone: 1.2 }).paint(ellipse(57, 12, 1.5, 1.7), INK.snow, { tone: 1.2 });
}
function yuefeiBody(p, team) {
  body(p, team, INK.steel);
  p.paint(curve([[34, 47], [62, 47], [66, 58], [63, 69], [33, 69], [30, 58]]), INK.steel, { tone: 0.5, detail: scales });
  p.paint(ellipse(42, 57, 5.2, 5), INK.bronze, { tone: 0.7 }).paint(ellipse(56, 57, 5.2, 5), INK.bronze, { tone: 1.1 }).paint(ellipse(42, 57, 2, 2), INK.black, { tone: 0.6 }).paint(ellipse(56, 57, 2, 2), INK.black, { tone: 0.6 });
  p.paint(curve([[35, 47], [48, 53], [62, 46], [64, 50], [48, 58], [33, 51]]), INK.snow, { tone: 0.9 }).paint(limb(33, 67, 2.8, 64, 67, 2.8), team, { tone: 0.9 }).paint(ellipse(49, 67, 3.6, 3.4), INK.bronze, { tone: 1.2 });
}
function yuefei(p, team) {
  p.paint(curve([[36, 36], [22, 38], [8, 47], [-4, 62], [4, 62], [1, 74], [14, 67], [28, 65]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -1 : 0.1) });
  // 등에 멘 활과 화살통
  p.paint(limb(24, 58, 3.6, 31, 42, 3.8), INK.leather, { tone: 0.6 }); for (const [x, y] of [[27, 32], [31, 30], [35, 32]]) p.line(INK.leather, 4, 31, 42, x, y, 1).paint(ellipse(x, y, 1.8, 2.8), team, { tone: 1.1 });
  horse(p, team, INK.black, { mane: INK.black, socks: INK.snow, cloth: INK.snow });
  p.paint(limb(68, 58, 1.6, 77, 49, 1.6), team, { tone: 0.8 }); for (const [x, y] of [[69, 60], [74, 55]]) p.paint(ellipse(x, y, 3, 3.8), team, { tone: 1 });
  p.place(0.78, 3, 1);
  yuefeiBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.steel, { tone: 0.3, detail: scales }).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.6 });
  p.place(0.78, 3, 1);
  yuefeiHead(p, team);
  p.place();
  // 비스듬히 치켜든 긴 쇠창
  p.paint(limb(57, 78, 1.8, 87, 6, 1.8), INK.iron, { tone: 1.2 }).paint(shape([[92, -7], [92.6, 3], [87, 12], [83.4, 3]], { round: 0.4 }), INK.steel, { tone: 1.4 });
  p.paint(curve([[82, 12], [89, 13], [93, 22], [88, 21], [86, 28], [82, 21], [77, 24]]), INK.snow, { tone: 1, detail: plumeLine });
  p.paint(limb(37, 43, 4.8, 38, 50, 4), INK.steel, { tone: 0.2, detail: scales }).paint(ellipse(41, 52, 3.4, 3.3), INK.skin, { tone: 0.5 });
  p.paint(limb(53, 43, 4.8, 67, 45, 4), team, { tone: 0.6 }).paint(limb(62, 44.4, 4.2, 66, 45, 4), INK.bronze, { tone: 1 }).paint(ellipse(71.4, 43, 3.7, 3.6), INK.skin, { tone: 0.6 });
}

// ---- 순디아타: 사자 갈기를 두른 사냥꾼의 모자, 진흙 물감 옷, 금 목걸이와 가죽 부적, 흰 수탉의 발톱을 박은 화살, 휘어진 쇠 지팡이, 사자 깃발
// 사자는 ‘자타’라는 이름, 쇠 지팡이와 화살은 노래에서 왔고, 옷과 말은 게임용 각색이다.

function sundiataHead(p) {
  // 얼굴 둘레로 삐죽삐죽 뻗은 사자 갈기
  const tufts = [[-62, 27], [-86, 29], [-110, 31], [-132, 33], [-154, 34], [-176, 35], [162, 35], [142, 33], [122, 30]];
  for (const [k, ink, tone] of [[1, INK.horse, 0.8], [0.76, INK.ginger, 0.7]]) {
    for (const [degree, reach] of tufts) {
      const angle = (degree * Math.PI) / 180;
      const at = (far, turn) => [46 + Math.cos(angle + turn) * far * k, 29 + Math.sin(angle + turn) * far * k * 0.92];
      p.paint(curve([at(12, -0.5), at(reach * 0.72, -0.24), at(reach, 0.12), at(reach * 0.72, 0.24), at(12, 0.5)]), ink, { tone, detail: plumeLine });
    }
  }
  face(p);
  // 짧게 다듬은 턱수염
  p.paint(curve([[42, 43], [50, 47], [62, 44], [62, 50], [55, 54], [46, 51]]), INK.hair, { tone: 0.5 }).paint(limb(53, 42, 1.3, 63, 41, 1.3), INK.hair, { tone: 0.4 });
  // 양쪽이 귀처럼 솟은 사냥꾼의 모자와 금띠
  p.paint(curve([[28, 28], [27, 17], [30, 5], [40, 12], [53, 11], [64, 3], [69, 14], [71, 26], [54, 24], [40, 28]]), INK.mali, { tone: 0.6, detail: mudcloth });
  p.paint(limb(29, 27, 3, 70, 25, 3), INK.bronze, { tone: 1.2 });
  p.paint(ellipse(56, 16, 5, 5), INK.bronze, { tone: 1.3 }).paint(ellipse(56, 16, 2.4, 2.6), INK.rome, { tone: 1 });
}
function sundiataBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [69, 78], [58, 81], [48, 78], [38, 81], [27, 78]]), INK.horse, { tone: 0.2, detail: mudcloth });
  p.paint(curve([[35, 47], [61, 47], [65, 57], [62, 68], [34, 68], [31, 57]]), INK.snow, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 8 === 0 || ((Math.floor(x - y) % 8) + 8) % 8 === 0 ? -1.2 : 0.3) });
  p.paint(limb(38, 49, 3.2, 60, 66, 3.2), team, { tone: 0.6 });
  p.paint(curve([[36, 47], [48, 45], [60, 47], [57, 54], [48, 58], [39, 54]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.4 : 0.4) });
  for (const x of [39, 48, 57]) p.paint(shape([[x - 2.6, 61], [x + 2.6, 61], [x + 2.6, 67], [x - 2.6, 67]], { round: 0.3 }), INK.rome, { tone: 0.6 });
}
function sundiata(p, team) {
  p.paint(curve([[36, 37], [24, 40], [11, 49], [1, 64], [8, 64], [6, 75], [17, 67], [29, 64]]), INK.rome, { tone: 0.1, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -0.9 : 0.1) });
  // 등에 진 활처럼 휜 쇠 지팡이
  p.line(INK.black, 1, 8, 10, 14, 26, 6).line(INK.iron, 3, 8, 10, 13, 24, 4).line(INK.black, 1, 14, 26, 32, 50, 6).line(INK.iron, 3, 14, 26, 32, 50, 4).paint(ellipse(8, 9, 4, 4), INK.iron, { tone: 1.2 });
  quilted(p, team, INK.snow);
  for (const [x, y] of [[69, 60], [74, 54]]) p.paint(ellipse(x, y, 3, 3.6), INK.bronze, { tone: 1.2 });
  p.place(0.78, 3, 1);
  sundiataBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream, { tone: 0.3 }).paint(ellipse(51, 68, 5.6, 3.4), INK.leather, { tone: 0.6 });
  p.place(0.78, 3, 1);
  sundiataHead(p);
  p.place();
  // 흰 수탉의 발톱을 박은 화살
  const [x, y] = drawnBow(p, 80, 33, -14, { size: 1.05, wood: INK.horse, tips: INK.bronze });
  p.paint(curve([[89, 27], [96, 25], [98, 31], [94, 34], [94, 29]]), INK.snow, { tone: 1.4 }).paint(ellipse(x + 6, y - 2, 4, 2.4, -14), INK.snow, { tone: 1 });
  p.paint(limb(38, 43, 4.6, x, y, 3.8), INK.skin, { tone: 0 }).paint(limb(40, 41, 4.8, 46, 39, 4.6), INK.bronze, { tone: 0.9 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.5 });
  p.paint(limb(54, 44, 4.6, 76, 35, 3.6), INK.skin, { tone: 0.3 }).paint(limb(64, 40, 4, 68, 38, 3.9), INK.bronze, { tone: 1.1 }).paint(ellipse(79, 34, 3.4, 3.3), INK.skin, { tone: 0.6 });
  p.recolor(deep);
}

// ---- 파차쿠티: 퓨마의 머리 가죽, 이마의 붉은 술과 금판, 가슴에 건 해의 거울, 바둑판무늬 옷, 자루가 긴 청동 도끼, 해 깃발
// 퓨마의 가죽과 도끼, 거울은 책에 나오고, 왕의 붉은 술도 그대로 따랐다. 생김새와 무늬는 게임용 각색이다.

function pachacutiHead(p) {
  // 뒤로 늘어진 퓨마의 가죽과 앞발
  p.paint(curve([[30, 18], [20, 28], [15, 46], [18, 62], [28, 64], [34, 48], [38, 30]]), INK.ginger, { tone: 0.2, detail: (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -0.8 : 0.2) });
  face(p);
  p.paint(curve([[29, 36], [28, 24], [38, 18], [36, 32], [35, 44], [29, 44]]), INK.hair, { tone: 0.5 });
  p.paint(ellipse(35, 43, 4.6, 5), INK.bronze, { tone: 1.4 }).paint(ellipse(35, 43, 2, 2.2), INK.bronze, { tone: -0.3 });
  // 왕의 붉은 술(마스카파이차)과 금판
  p.paint(shape([[43, 23], [67, 21], [66, 29], [44, 31]], { round: 0.2 }), INK.rome, { tone: 0.7, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.5 : 0.6) });
  p.paint(limb(31, 24, 2.6, 70, 20, 2.6), INK.bronze, { tone: 1.2 });
  // 이마 위로 올라앉은 퓨마의 얼굴: 귀, 눈, 코, 윗니
  for (const [x, y] of [[33, 3], [58, 0]]) p.paint(ellipse(x, y, 6, 6.4), INK.ginger, { tone: 0.4 }).paint(ellipse(x + 0.6, y + 1, 3, 3.4), INK.jujube, { tone: 0.2 });
  p.paint(curve([[27, 20], [27, 8], [36, 0], [52, -2], [66, 3], [76, 12], [75, 19], [62, 20], [46, 21], [34, 24]]), INK.ginger, { tone: 0.6 });
  p.paint(curve([[60, 9], [70, 9], [79, 13], [78, 20], [68, 21], [60, 18]]), INK.cream, { tone: 0.6 }).paint(ellipse(76, 12, 3.6, 2.8), INK.black, { tone: 0.4 });
  p.paint(ellipse(58, 9, 3.4, 2.8, -14), INK.yellow, { tone: 1.4 }).paint(ellipse(59, 9, 1.4, 2.4), INK.black, { tone: -1 });
  p.line(INK.leather, 0, 53, 4, 62, 5, 2);
  for (const x of [66, 73]) p.paint(shape([[x - 2, 20], [x + 2, 20], [x + 0.4, 26]], { round: 0.2 }), INK.snow, { tone: 1.2 });
}
function pachacutiBody(p, team) {
  p.paint(curve([[34, 48], [62, 48], [67, 62], [70, 79], [58, 81], [48, 79], [38, 81], [26, 79], [30, 62]]), team, { tone: 0.3, detail: tocapu });
  p.paint(limb(28, 77, 2.2, 69, 77, 2.2), INK.yellow, { tone: 0.8 });
  p.paint(limb(31, 67, 3, 66, 67, 3), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 < 3 ? -2.6 : 0.4) });
  // 해의 거울
  for (let k = 0; k < 12; k += 1) {
    const a = (k / 12) * Math.PI * 2;
    p.paint(limb(50 + Math.cos(a) * 7, 57 + Math.sin(a) * 7, 1.8, 50 + Math.cos(a) * 11.4, 57 + Math.sin(a) * 11.4, 0.8), INK.bronze, { tone: 1.2 });
  }
  p.paint(ellipse(50, 57, 7.6, 7.6), INK.bronze, { tone: 1.2 }).paint(ellipse(50, 57, 5, 5), INK.snow, { tone: 1 }).line(INK.snow, 4, 48, 59, 52, 55, 1);
  // 목에 엇건 퓨마의 앞발
  p.paint(limb(36, 48, 3.6, 41, 56, 3), INK.ginger, { tone: 0.6 }).paint(limb(63, 48, 3.6, 60, 55, 3), INK.ginger, { tone: 0.3 });
}
function pachacuti(p, team) {
  p.paint(curve([[38, 46], [24, 52], [13, 68], [9, 82], [18, 79], [24, 84], [34, 78], [46, 60]]), INK.rome, { tone: -0.3, detail: (x) => (Math.floor(x + 2) % 8 < 2 ? -0.9 : 0) });
  // 바람에 말려 올라간 퓨마의 꼬리
  p.paint(limb(24, 62, 3, 10, 58, 2.6), INK.ginger, { tone: 0.3 }).paint(limb(10, 58, 2.6, 5, 46, 2.4), INK.ginger, { tone: 0.3 }).paint(ellipse(5, 43, 3.4, 4.4), INK.leather, { tone: 0.4 });
  legs(p);
  for (const x of [41, 57]) p.paint(limb(x - 4, 80, 2.2, x + 4, 80, 2.2), INK.bronze, { tone: 1 });
  pachacutiBody(p, team);
  // 자루가 긴 청동 도끼. 자루 끝에 깃을 달았다.
  p.paint(limb(68, 85, 2.2, 82, 24, 2.2), INK.horse, { tone: 0.9 });
  p.paint(curve([[80, 27], [88, 22], [97, 19], [98, 32], [94, 45], [86, 41], [78, 38]]), INK.bronze, { tone: 1 }).line(INK.bronze, 4, 95, 22, 94, 41, 2).paint(shape([[80, 27], [72, 26], [71, 35], [78, 37]], { round: 0.4 }), INK.bronze, { tone: 0.5 });
  for (const [x, y, ink] of [[77, 46, INK.yellow], [80, 49, INK.rome], [74, 50, INK.snow]]) p.paint(ellipse(x, y, 2.4, 5, 16), ink, { tone: 0.8 });
  pachacutiHead(p);
  p.paint(limb(37, 53, 5.6, 28, 63, 4.6), INK.skin, { tone: -0.1 }).paint(limb(30, 60, 4.8, 28.6, 62, 4.6), INK.bronze, { tone: 1 });
  // 왼손의 네모 방패
  p.paint(shape([[16, 56], [36, 56], [36, 76], [16, 76]], { round: 0.35 }), INK.yellow, { tone: 0.4 }).paint(shape([[19, 59], [33, 59], [33, 73], [19, 73]], { round: 0 }), team, { tone: 0.3 });
  p.paint(ellipse(26, 66, 5, 5), INK.bronze, { tone: 1.3 });
  arm(p, INK.skin, [62, 53], [73, 63]);
  p.paint(limb(68, 58.6, 4.8, 70, 60.4, 4.8), INK.bronze, { tone: 1.1 });
  p.recolor(weathered);
}

// ---- 바이바르스: 노란 비단 겉옷에 사자 무늬, 흰 터번을 감은 뾰족 투구와 붉은 깃, 파란 눈, 붉은 수염 기운, 석궁과 반달칼, 검은 말
// 큰 키와 갈색 얼굴, 파란 눈은 마크리지의 글을, 달리는 사자 무늬는 그가 지은 성과 다리에 새긴 무늬를 따랐다.

function baibarsHead(p) {
  // 등 뒤로 날리는 터번 끝
  p.paint(curve([[32, 22], [18, 22], [7, 31], [1, 45], [10, 42], [19, 35], [33, 31]]), INK.snow, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? -1 : 0.2) });
  p.paint(curve([[29, 28], [22, 42], [23, 56], [36, 60], [42, 48], [40, 30]]), INK.steel, { tone: 0, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
  p.paint(ellipse(49, 33, 17, 15.5), INK.tan, { tone: 0.6, contrast: 2.4 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x - 1, 32, 6, 8).dot(INK.cream, 4, x, 33, 4, 6).dot(INK.water, 3, x + 1, 33, 3, 5).dot(INK.hair, -1, x + 2, 35, 1, 2).line(INK.hair, 0, x - 2, 28, x + 5, 30, 2.6);
  // 한쪽 눈의 하얀 점
  p.dot(INK.snow, 4, 59, 33, 2, 2);
  beard(p, [[38, 40], [46, 45], [54, 42], [67, 37], [66, 50], [59, 60], [50, 58], [42, 51]], INK.umber);
  p.paint(limb(51, 41, 1.7, 44, 44, 1.2), INK.umber).paint(limb(57, 41, 1.7, 65, 42, 1.2), INK.umber);
  p.paint(curve([[31, 20], [35, 7], [44, -2], [49, -10], [54, -2], [62, 7], [65, 19], [48, 16]]), INK.bronze, { tone: 0.7, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(curve([[45, 6], [36, 0], [24, 0], [12, 8], [6, 22], [16, 15], [28, 10], [40, 13]]), INK.rome, { tone: 0.9, detail: plumeLine });
  p.paint(curve([[25, 30], [25, 18], [36, 11], [58, 10], [70, 17], [71, 27], [56, 27], [40, 31]]), INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.1) });
  p.paint(ellipse(58, 19, 4.2, 4.8), INK.bronze, { tone: 1.1 }).paint(ellipse(58, 19, 2.2, 2.6), INK.water, { tone: 1.2 });
}
function baibarsBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [67, 58], [68, 75], [48, 78], [28, 75], [30, 58]]), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[35, 47], [61, 47], [58, 53], [48, 56], [38, 53]]), INK.black, { tone: 0.9, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4) });
  // 가슴에 수놓은 달리는 사자
  p.paint(curve([[38, 61], [44, 58], [53, 59], [58, 61], [56, 65], [47, 64], [39, 65]]), INK.rome, { tone: 0.8 }).paint(ellipse(58, 60, 3.2, 3), INK.rome, { tone: 1 }).paint(limb(39, 61, 1.1, 34, 57, 1), INK.rome, { tone: 0.8 });
  for (const [a, b] of [[41, 38], [46, 47], [53, 51], [57, 60]]) p.paint(limb(a, 64, 1.2, b, 68, 1), INK.rome, { tone: 0.7 });
  p.paint(limb(31, 70.6, 2.4, 66, 70.6, 2.4), INK.leather, { tone: 0.8 }).paint(ellipse(48, 70.6, 3.4, 2.8), INK.bronze, { tone: 1.2 });
}
// 마흔 걸음 밖의 과녁을 뚫는 석궁. 옛 주인에게서 배운 솜씨다.
const baibarsCrossbow = (p, x, y) => p.paint(limb(x - 17, y + 6, 2.4, x + 9, y - 4, 2.2), INK.leather, { tone: 0.9 }).paint(curve([[x + 1, y - 16], [x + 8, y - 11], [x + 11, y - 3], [x + 14, y + 6], [x + 11, y + 14], [x + 8, y + 5], [x + 6, y - 5]]), INK.umber, { tone: 1 }).line(INK.cream, 4, x + 1, y - 15, x - 4, y + 1).line(INK.cream, 4, x - 4, y + 1, x + 11, y + 13).line(INK.steel, 4, x - 4, y + 1, x + 17, y - 7, 1.6);
function baibars(p, team) {
  horse(p, team, INK.black, { mane: INK.umber, cloth: team });
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1, 28.6 + i * 4.8, 74, 1), INK.rome, { tone: 1.1 });
  p.paint(limb(75, 47, 1.4, 74, 54, 1.2), INK.rome, { tone: 1 }).paint(ellipse(74, 56, 2.6, 3), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  baibarsBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream).paint(ellipse(51, 68, 5.6, 3.4), INK.rome, { tone: 0.4 });
  // 허리에 찬 반달칼
  p.paint(curve([[37, 55], [27, 59], [16, 68], [11, 77], [17, 74], [27, 65], [38, 60]]), INK.rome, { tone: 0.4 }).paint(limb(37, 57, 1.8, 41, 53, 1.8), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  baibarsHead(p);
  p.place();
  baibarsCrossbow(p, 77, 23);
  p.paint(limb(52, 42, 4.6, 64, 34, 3.6), team, { tone: 0.8 }).paint(ellipse(67, 30, 3.6, 3.4), INK.tan, { tone: 0.7 });
}

// ---- 카를 5세: 금줄을 넣은 강철 갑옷에 진홍 띠, 깃을 드리운 투구, 짧은 창, 내민 긴 턱과 짧은 수염, 진홍 덮개를 씌운 짙은 밤색 말
// 차림은 뮐베르크 싸움의 차림을 적은 아빌라의 글과 티치아노의 그림을 따랐다.

function charles5Head(p) {
  p.paint(curve([[42, 11], [28, 2], [12, 5], [3, 18], [5, 33], [13, 24], [24, 17], [38, 17]]), INK.rome, { tone: 0.9, detail: plumeLine });
  face(p);
  // 앞으로 내민 긴 턱과 짧은 수염
  p.paint(curve([[46, 43], [56, 45], [67, 42], [69, 52], [62, 60], [53, 57], [46, 51]]), INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
  p.paint(limb(51, 42, 1.7, 65, 41.4, 1.5), INK.leather, { tone: 0.8 }).paint(limb(56, 45.4, 1, 62, 45.2, 1), INK.rome, { tone: 0.8 });
  burgonet(p, INK.steel, INK.bronze);
  p.paint(limb(34, 13, 1.1, 62, 12, 1.1), INK.bronze, { tone: 1.4 });
}
function charles5Body(p, team) {
  p.paint(curve([[33, 65], [63, 65], [68, 77], [58, 79], [48, 77], [38, 79], [28, 77]]), INK.steel, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[35, 46], [61, 46], [65, 57], [62, 68], [34, 68], [31, 57]]), INK.steel, { tone: 0.8 });
  for (const x of [39, 48, 57]) p.paint(limb(x, 49, 1.1, 48 + (x - 48) * 0.7, 66, 1.1), INK.bronze, { tone: 1.2 });
  // 오른쪽 어깨에서 왼쪽 허리로 두른 진홍 띠
  p.paint(limb(37, 49, 3.4, 61, 66, 3.4), team, { tone: 0.9 }).paint(limb(37, 47, 0.9, 63, 64, 0.9), INK.bronze, { tone: 1.3 }).paint(curve([[59, 65], [68, 70], [72, 80], [64, 78], [57, 70]]), team, { tone: 0.5 });
  // 금빛 양털을 단 목걸이
  p.paint(limb(40, 47, 1.5, 48, 52, 1.5), INK.bronze, { tone: 1.2 }).paint(limb(56, 47, 1.5, 48, 52, 1.5), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 55, 2.4, 3), INK.yellow, { tone: 1.4 });
}
const charles5Spear = (p, [x, y], [tx, ty]) => p.paint(limb(x, y, 1.8, tx, ty, 1.8), INK.leather, { tone: 0.9 }).paint(shape([[tx + 9, ty - 7], [tx + 4, ty + 4], [tx - 3, ty + 1], [tx, ty - 5]], { round: 0.7 }), INK.steel, { tone: 1.2 }).paint(ellipse(tx - 1, ty + 1, 2.4, 2.4), INK.bronze, { tone: 1.2 });
function charles5(p, team) {
  horse(p, team, INK.leather, { mane: INK.black, cloth: INK.rome });
  // 말 덮개의 금술과 말 이마의 깃
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1, 28.6 + i * 4.8, 74, 1), INK.bronze, { tone: 1.1 });
  p.paint(curve([[78, 25], [70, 18], [70, 9], [77, 6], [80, 14], [82, 24]]), INK.rome, { tone: 0.9, detail: plumeLine });
  p.place(0.76, 4, 1);
  charles5Body(p, team);
  p.place();
  p.paint(limb(43, 54, 4.6, 48, 62, 3.6), INK.steel, { tone: 0.7 }).paint(limb(48, 62, 3, 49, 67, 2.8), INK.steel, { tone: 0.3 }).paint(ellipse(51, 69, 4.6, 2.6), INK.steel, { tone: 0.5 });
  p.place(0.76, 4, 1);
  charles5Head(p);
  p.place();
  charles5Spear(p, [24, 60], [83, 22]);
  p.paint(limb(52, 43, 4.6, 63, 42, 3.6), INK.steel, { tone: 1 }).paint(ellipse(66, 39, 3.6, 3.5), INK.steel, { tone: 0.6 });
}

// ---- 구스타브 아돌프: 초록 깃을 단 잿빛 모자, 금빛 머리와 뾰족한 황갈색 수염, 갑옷 대신 입은 물소 가죽 겉옷에 푸른 띠와 레이스 깃, 가는 칼, 흰 말
// 총알이 등에 박혀 갑옷을 입지 못한 일과 가죽 겉옷, 초록 깃을 단 잿빛 모자는 플레처와 스티븐스의 책을 따랐다. 띠의 빛깔과 생김새는 게임용 각색이다.
function gustavHead(p) {
  p.paint(curve([[30, 24], [24, 38], [27, 50], [36, 49], [39, 30]]), INK.yellow, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) });
  p.paint(ellipse(49, 33, 17, 15.5), INK.pale, { tone: 0.6, contrast: 2.4 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x - 1, 32, 6, 8).dot(INK.cream, 4, x, 33, 4, 6).dot(INK.water, 2, x + 1, 33, 3, 5).dot(INK.hair, -1, x + 2, 35, 1, 2).line(INK.leather, 0, x - 1, 29.4, x + 5, 30, 1.8);
  p.paint(limb(55, 41, 1.8, 46, 40, 1.3), INK.ginger, { tone: 1 }).paint(limb(57, 41, 1.8, 66, 38.6, 1.3), INK.ginger, { tone: 1 }).paint(curve([[52, 45], [61, 44.4], [60, 53], [57.4, 59], [54, 53]]), INK.ginger, { tone: 0.9 });
  p.paint(curve([[46, 9], [33, 0], [16, 1], [4, 13], [4, 29], [15, 19], [36, 16]]), INK.leaf, { tone: 0.9, detail: plumeLine });
  p.paint(curve([[30, 23], [32, 8], [40, 2], [56, 1], [63, 8], [67, 21], [48, 19]]), INK.silver, { tone: 0.3 });
  p.paint(curve([[13, 30], [19, 21], [34, 18], [60, 15], [77, 8], [87, 12], [81, 22], [64, 26], [44, 28], [28, 32]]), INK.silver, { tone: 0.8 }).paint(limb(31, 19, 1.9, 66, 15.4, 1.9), INK.black, { tone: 0.8 }).paint(ellipse(41, 17, 2.8, 2.8), INK.bronze, { tone: 1.3 });
}
function gustavBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [66, 58], [70, 77], [58, 79], [48, 74], [38, 79], [26, 77], [30, 58]]), INK.sand, { tone: 0.4 });
  p.paint(limb(48, 54, 0.9, 48, 74, 0.9), INK.leather, { tone: 0 });
  for (const y of [59, 64]) p.paint(limb(45, y, 0.9, 51, y, 0.9), INK.bronze, { tone: 1.2 });
  p.paint(limb(36, 50, 3.6, 62, 67, 3.6), team, { tone: 0.9 }).paint(curve([[60, 64], [69, 69], [73, 79], [65, 78], [58, 70]]), team, { tone: 0.5 });
  p.paint(curve([[34, 49], [40, 45], [48, 48], [56, 45], [62, 49], [64, 54], [54, 55], [48, 52.6], [42, 55], [32, 54]]), INK.snow, { tone: 0.8 });
  p.paint(limb(31, 69.6, 2, 66, 69.6, 2), INK.leather, { tone: 0.6 }).paint(ellipse(48, 69.6, 3, 2.4), INK.bronze, { tone: 1.2 });
}
const gustavRapier = (p, [x, y], [tx, ty]) => p.paint(limb(x, y, 1.7, tx, ty, 1), INK.steel, { tone: 1.3 }).paint(ellipse(x, y, 4, 3.2, 40), INK.bronze, { tone: 1.1 });
function gustav(p, team) {
  horse(p, team, INK.snow, { mane: INK.silver, cloth: team });
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1, 28.6 + i * 4.8, 74, 1), INK.yellow, { tone: 1.1 });
  // 안장에 꽂은 권총
  p.paint(curve([[56, 49], [63, 48], [64, 60], [59, 61]]), INK.leather, { tone: 0.4 }).paint(limb(59, 48, 1.8, 57, 43, 2.2), INK.umber, { tone: 0.8 });
  p.place(0.76, 4, 1);
  gustavBody(p, team);
  p.place();
  p.paint(limb(43, 54, 4.8, 48, 62, 4), INK.stone, { tone: 0.4 }).paint(limb(48, 61, 4, 49, 67, 3.4), INK.leather, { tone: 0.6 }).paint(ellipse(51, 69, 5, 2.8), INK.leather, { tone: 0.3 });
  p.place(0.76, 4, 1);
  gustavHead(p);
  p.place();
  gustavRapier(p, [68, 36], [88, 6]);
  p.paint(limb(52, 43, 4.6, 63, 39, 3.6), INK.sand, { tone: 0.8 }).paint(limb(62, 39.4, 3.6, 65, 38, 3.4), INK.snow, { tone: 0.9 }).paint(ellipse(67, 37, 3.2, 3.2), INK.leather, { tone: 0.9 });
}

// ---- 얀 소비에스키: 왜가리 깃을 꽂은 검은담비 모자, 두툼한 콧수염과 넉넉한 몸, 하늘빛 겉옷에 걸친 표범 가죽, 등에 진 깃털 날개, 굽은 칼, 밤색 말
// 빈에서 입은 하늘빛 옷과 밤색 말, 곁에서 창끝에 들린 깃털 표지는 살방디의 책을 따랐다. 표범 가죽과 날개는 후사르의 차림이고 생김새는 게임용 각색이다.
function sobieskiWing(p) {
  p.paint(limb(27, 62, 1.9, 13, 6, 1.9), INK.leather, { tone: 0.6 });
  for (let i = 0; i < 7; i += 1) p.paint(curve([[26 - i * 1.7, 56 - i * 7.6], [15 - i * 1.5, 56 - i * 7.6], [6 - i * 0.3, 48 - i * 7.4], [15 - i * 1.5, 47 - i * 7.6]]), i % 2 ? INK.snow : INK.cream, { tone: 0.8, detail: plumeLine });
}
function sobieskiHead(p) {
  p.paint(ellipse(49, 33.4, 18.4, 16.4), INK.pale, { tone: 0.5, contrast: 2.4 });
  for (const x of [48, 59]) p.dot(INK.hair, -1, x - 1, 32, 6, 8).dot(INK.cream, 4, x, 33, 4, 6).dot(INK.umber, 2, x + 1, 33, 3, 5).dot(INK.hair, -1, x + 2, 35, 1, 2).line(INK.hair, 0, x - 1, 28.8, x + 5, 29.6, 2.4);
  // 양쪽으로 늘어진 두툼한 콧수염
  p.paint(curve([[56, 40.6], [48, 39.6], [40, 42], [36, 48.6], [42, 46.6], [50, 45.4], [56, 44.4]]), INK.hair, { tone: 0.8 }).paint(curve([[56, 40.6], [63, 39.4], [69, 42.4], [70, 49], [65, 46], [60, 45], [56, 44.4]]), INK.hair, { tone: 0.8 });
  // 왜가리 깃과 붉은 보석
  p.paint(curve([[61, 12], [57, 4], [59, -3], [67, -6], [77, -2], [74, 5], [67, 11]]), INK.snow, { tone: 1, detail: plumeLine });
  p.paint(curve([[30, 18], [33, 6], [44, 0], [57, 1], [65, 8], [67, 17], [48, 14]]), INK.rzecz, { tone: 0.8 });
  p.paint(curve([[25, 30], [24, 19], [38, 13], [58, 11], [72, 15], [74, 26], [59, 23.6], [40, 27]]), INK.umber, { tone: 0.5, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4) });
  p.paint(ellipse(63, 16, 4, 4), INK.bronze, { tone: 1.2 }).paint(ellipse(63, 16, 2, 2), INK.rome, { tone: 1.4 });
}
function sobieskiBody(p, team) {
  p.paint(curve([[33, 47], [63, 47], [68, 58], [72, 77], [60, 80], [48, 75], [37, 80], [24, 77], [28, 58]]), INK.water, { tone: 0.9 });
  for (const y of [54, 59, 64]) p.paint(limb(47, y, 1, 58, y, 1), INK.bronze, { tone: 1.3 });
  // 비스듬히 두른 표범 가죽
  p.paint(curve([[33, 46], [47, 47], [44, 58], [38, 72], [27, 76], [25, 62]]), INK.sand, { tone: 0.8 });
  for (const [x, y] of [[36, 52], [42, 54], [32, 59], [38, 62], [30, 68], [35, 71]]) p.paint(ellipse(x, y, 2, 1.7), INK.hair, { tone: 0.3 });
  p.paint(curve([[27, 68], [48, 71], [70, 67.4], [71, 73], [48, 76.6], [26, 74]]), team, { tone: 0.8 }).paint(ellipse(52, 73, 3.2, 2.8), INK.bronze, { tone: 1.2 });
}
const sobieskiSabre = (p, [x, y], s = 1) => p.paint(curve([[x - 1, y - 2], [x + 4 * s, y - 14 * s], [x + 13 * s, y - 29 * s], [x + 22 * s, y - 36 * s], [x + 17 * s, y - 24 * s], [x + 8 * s, y - 10 * s], [x + 3, y]]), INK.steel, { tone: 1.3 }).paint(limb(x - 4, y - 2.4, 1.5, x + 6, y + 1.2, 1.5), INK.bronze, { tone: 1.2 });
function sobieski(p, team) {
  p.place(0.8, 1, 5);
  sobieskiWing(p);
  p.place();
  horse(p, team, INK.leather, { mane: INK.hair, cloth: team });
  for (let i = 0; i < 6; i += 1) p.paint(limb(29 + i * 4.8, 69, 1, 28.6 + i * 4.8, 74, 1), INK.bronze, { tone: 1.2 });
  p.place(0.76, 4, 1);
  sobieskiBody(p, team);
  p.place();
  p.paint(limb(43, 54, 4.8, 48, 62, 4), team, { tone: 0.4 }).paint(limb(48, 61, 4, 49, 67, 3.4), INK.yellow, { tone: 0.6 }).paint(ellipse(51, 69, 5, 2.8), INK.yellow, { tone: 0.4 });
  p.place(0.76, 4, 4);
  sobieskiHead(p);
  p.place();
  sobieskiSabre(p, [67, 38], 0.86);
  p.paint(limb(52, 44, 4.8, 63, 41, 3.8), INK.water, { tone: 1.2 }).paint(ellipse(66, 38.6, 3.4, 3.4), INK.pale, { tone: 0.6 });
}

// ---- 이츠코아틀: 붉은 깃 모자에 두른 초록 깃과 터키석 관, 등에 진 금빛 작은 북, 금 조개를 단 붉은 깃옷, 흑요석 나무칼, 금테 방패, 흑요석 뱀 깃발
// 붉은 깃 모자와 등에 진 북, 금 조개를 단 깃옷, 금테를 두른 방패는 사아군의 책에 적힌 왕의 싸움 차림을 따랐다. 생김새는 게임용 각색이다.

const shells = [[37, 57], [45, 62], [53, 62], [60, 57], [40, 67], [56, 67]];
function itzcoatlHead(p, team) {
  // 관 한가운데에서 솟은 긴 초록 깃
  for (const [x, y, turn] of [[24, 14, -56], [30, 8, -38], [38, 3, -20], [47, 2, -4], [57, 4, 14]]) plume(p, x, y + 5, turn, INK.leaf, 12, 3.4);
  p.paint(curve([[30, 24], [25, 36], [25, 50], [34, 53], [38, 42], [39, 28]]), INK.hair, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? 0.9 : 0) });
  face(p);
  p.paint(curve([[28, 26], [28, 15], [37, 9], [52, 8], [65, 13], [70, 23], [52, 20]]), INK.rome, { tone: 0.7, detail: barbs });
  // 이마 앞이 뾰족하게 솟은 터키석 관
  p.paint(curve([[27, 30], [28, 23], [44, 20], [56, 17], [63, 6], [69, 20], [71, 27], [52, 25], [38, 28]]), team, { tone: 0.9, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.7 : 0.6) }).paint(limb(28, 30, 1.6, 71, 26.4, 1.6), INK.bronze, { tone: 1.3 });
  p.paint(ellipse(63, 15, 2.4, 3), INK.bronze, { tone: 1.5 });
  // 코 밑의 터키석과 귀마개
  earspool(p, team);
  p.paint(limb(57, 41, 1.2, 64, 40, 1.2), team, { tone: 1.3 });
}
function itzcoatlBody(p, team) {
  p.paint(curve([[33, 66], [63, 66], [70, 80], [59, 82], [48, 80], [37, 82], [26, 80]]), INK.leaf, { tone: 0.6, detail: barbs });
  p.paint(curve([[36, 47], [60, 47], [65, 58], [67, 71], [48, 74], [29, 71], [32, 57]]), INK.rome, { tone: 0.6, detail: barbs });
  for (const [x, y] of shells) p.paint(ellipse(x, y, 2.4, 2.8), INK.bronze, { tone: 1.4 });
  p.paint(curve([[35, 47], [61, 47], [57, 54], [48, 57], [39, 54]]), team, { tone: 0.9, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -1.2 : 0.5) });
  p.paint(limb(30, 70, 2.4, 66, 70, 2.4), INK.bronze, { tone: 1.1 }).paint(curve([[43, 69], [53, 69], [54, 84], [48, 86], [42, 84]]), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
}
function itzcoatl(p, team) {
  // 지게에 얹어 등에 진 금빛 작은 북
  p.paint(curve([[36, 47], [22, 54], [13, 68], [10, 81], [20, 78], [27, 82], [37, 74], [46, 58]]), team, { tone: -0.2, detail: (x) => (Math.floor(x + 2) % 8 < 2 ? -0.9 : 0) });
  p.paint(limb(24, 44, 1.6, 34, 66, 1.6), INK.leather, { tone: 0.8 });
  p.paint(shape([[7, 39], [27, 33], [31, 54], [12, 60]], { round: 0.3 }), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.3) % 6 === 0 ? -1.3 : 0.3) }).paint(ellipse(17, 36, 10.6, 4.4, -17), INK.cream, { tone: 0.8 }).paint(ellipse(17, 36, 6, 2.2, -17), INK.bamboo, { tone: 0.3, edge: false });
  p.paint(ellipse(20, 48, 4, 4), INK.rome, { tone: 0.8 });
  shanks(p);
  itzcoatlBody(p, team);
  macuahuitl(p, 73, 68, 87, 17, 1.2);
  itzcoatlHead(p, team);
  arm(p, INK.skin, [62, 53], [77, 58]);
  p.paint(limb(70, 56, 4.6, 72, 57, 4.6), INK.bronze, { tone: 1.2 });
  chimalli(p, team, 27, 65, 0.96, (q, x, y, r) => {
    q.paint(ellipse(x, y, 10.6 * r, 10.6 * r), INK.rome, { tone: 0.6, detail: barbs }).paint(ellipse(x, y, 7.4 * r, 7.4 * r), team, { tone: 0.8, detail: barbs }).paint(ellipse(x, y, 4 * r, 4 * r), INK.bronze, { tone: 1.3 });
  });
  p.recolor(weathered);
}

// ---- 을지문덕: 두 깃을 꽂은 자줏빛 비단 관, 흰 점무늬의 검푸른 겉옷, 창 대신 든 큰 붓, 바람에 펼쳐진 시 두루마리, 물결 깃발

function euljiHead(p) {
  for (const side of [-1, 1]) p.paint(curve([[46 + side * 7, 9], [46 + side * 11, -4], [46 + side * 22, -11], [46 + side * 21, 1], [46 + side * 13, 12]]), INK.snow, { tone: side < 0 ? 0.4 : 0.9, detail: plumeLine });
  face(p);
  // 가슴까지 내려온 수염
  beard(p, [[48, 44], [56, 45], [65, 41], [64, 54], [57, 70], [51, 56]]);
  p.paint(limb(50, 42, 1.5, 42, 48, 1), INK.hair).paint(limb(57, 42, 1.5, 66, 47, 1), INK.hair);
  p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 28 || x < 33, tone: 0.3 });
  p.paint(curve([[29, 25], [32, 10], [42, 0], [54, 0], [63, 10], [67, 24], [48, 20]]), INK.macedon, { tone: 0.7, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.3 : 0.2) });
  p.paint(limb(27, 26, 2.8, 68, 24, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(51, 13, 3.6, 4), INK.bronze, { tone: 1.3 });
}
function euljiRobe(p, team) {
  p.paint(curve([[36, 47], [60, 47], [68, 62], [73, 81], [60, 84], [48, 81], [36, 84], [23, 81], [30, 62]]), INK.night, { tone: 0.9 });
  for (const [x, y] of [[33, 60], [31, 70], [38, 76], [62, 60], [65, 71], [58, 77], [39, 66], [56, 67], [29, 78], [67, 79]]) p.paint(ellipse(x, y, 1.7, 1.7), INK.snow, { tone: 0.8, edge: false });
  p.paint(curve([[39, 47], [46, 58], [49, 82], [44, 82], [42, 62], [34, 49]]), team, { tone: 0.8 }).paint(curve([[58, 47], [51, 58], [49, 62], [51, 66], [56, 60], [62, 49]]), team, { tone: 0.5 });
  p.paint(limb(32, 67, 2.8, 65, 67, 2.8), team, { tone: 0.8 }).paint(ellipse(48, 67, 3.4, 3), INK.bronze, { tone: 1.1 });
}
const euljiScroll = (p) => {
  // 바람에 날리는 시. 다섯 글자씩 네 줄
  p.paint(curve([[34, 56], [22, 50], [8, 55], [-3, 48], [-3, 70], [8, 77], [22, 71], [34, 76]], { round: 0.5 }), INK.snow, { tone: 0.6 });
  for (const [x, y] of [[26, 56], [19, 56], [11, 60], [4, 57]]) for (let i = 0; i < 5; i += 1) p.dot(INK.black, 1, x, y + i * 3, 2, 2);
  p.paint(limb(34, 54, 2, 34, 78, 2), INK.rome, { tone: 0.6 });
};
function eulji(p, team) {
  euljiScroll(p);
  legs(p);
  euljiRobe(p, team);
  arm(p, INK.night, [36, 54], [35, 66]);
  euljiHead(p);
  // 창처럼 곧추 든 큰 붓
  p.paint(limb(77, 82, 2, 81, 26, 2), INK.bamboo, { tone: 0.7 }).paint(limb(81, 27, 3, 81.4, 21, 3), INK.bronze, { tone: 1 }).paint(curve([[77, 22], [75, 13], [82, -2], [88, 13], [86, 22]]), INK.black, { tone: 1, detail: plumeLine }).paint(limb(79, 56, 2.6, 79, 58, 2.6), team, { tone: 1 });
  arm(p, INK.night, [62, 54], [77, 56]);
}

// ---- 강감찬: 검은 복두에 꽂은 금꽃 여덟 가지, 흰 수염, 군데군데 기운 해진 옷, 북두칠성을 그린 지휘기, 별 깃발

function gangHead(p) {
  for (const side of [-1, 1]) p.paint(limb(47 + side * 16, 22, 1.8, 47 + side * 33, 20, 2.4), INK.black, { tone: 0.9 });
  face(p);
  beard(p, [[33, 34], [38, 44], [50, 45], [62, 42], [66, 33], [67, 50], [60, 68], [52, 77], [44, 67], [35, 51]], INK.snow);
  p.dot(INK.skin, 0, 53, 43, 6, 2);
  p.paint(limb(50, 41, 1.6, 41, 47, 1.2), INK.snow, { tone: 0.9 }).paint(limb(57, 41, 1.6, 66, 46, 1.2), INK.snow, { tone: 0.9 });
  p.line(INK.snow, 3, 44, 28, 52, 27, 2).line(INK.snow, 3, 58, 27, 65, 28, 2);
  p.paint(ellipse(46, 25, 20, 15), INK.silver, { clip: (x, y) => y < 27 || x < 32, tone: 0.3 });
  p.paint(shape([[28, 13], [65, 13], [68, 25], [26, 25]], { round: 0.6 }), INK.black, { tone: 0.6 }).paint(shape([[34, 5], [60, 5], [63, 16], [31, 16]], { round: 0.6 }), INK.black, { tone: 1 });
  // 금으로 만든 꽃 여덟 가지
  for (const [x, y] of [[24, 15], [28, 7], [35, 3], [43, 7], [51, 7], [59, 3], [66, 7], [70, 15]]) {
    p.line(INK.leaf, 3, x, y, x + (47 - x) * 0.3, y + 11, 2);
    p.paint(ellipse(x, y, 4.2, 4.2), INK.bronze, { tone: 1.3 }).dot(INK.rome, 3, x - 1, y - 1, 2, 2);
  }
}
function gangRobe(p, team) {
  p.paint(curve([[36, 47], [60, 47], [68, 62], [73, 80], [66, 83], [60, 80], [52, 84], [44, 80], [36, 84], [30, 80], [23, 82], [30, 62]]), INK.sand, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0) });
  // 기운 자리
  for (const [x, y, ink] of [[29, 70, INK.leather], [58, 74, team], [39, 58, INK.stone]]) p.paint(shape([[x, y], [x + 8, y - 1], [x + 9, y + 6], [x + 1, y + 7]], { round: 0 }), ink, { tone: 0.5 });
  p.paint(curve([[39, 47], [47, 58], [48, 66], [42, 62], [34, 49]]), team, { tone: 0.8 }).paint(curve([[58, 47], [51, 58], [49, 62], [54, 64], [62, 49]]), team, { tone: 0.4 });
  p.paint(limb(32, 67, 2.6, 65, 67, 2.6), team, { tone: 1 }).paint(ellipse(48, 67, 3.2, 2.8), INK.bronze, { tone: 1.2 });
}
function ganggamchan(p, team) {
  p.paint(limb(76, 84, 1.8, 78, 13, 1.8), INK.leather, { tone: 0.8 }).paint(ellipse(78, 10, 2.6, 3.4), INK.bronze, { tone: 1.2 });
  // 북두칠성을 그린 지휘기
  p.paint(curve([[79, 14], [86, 16], [95, 14], [94, 26], [95, 40], [86, 38], [79, 41]], { round: 0.4 }), INK.night, { tone: 0.8 });
  const stars = [[81, 18], [85, 19], [84, 24], [88, 26], [89, 30], [91, 33], [92, 37]];
  stars.forEach(([x, y], i) => { if (i) p.line(INK.water, 3, stars[i - 1][0], stars[i - 1][1], x, y); });
  for (const [x, y] of stars) p.dot(INK.yellow, 4, x - 1, y - 1, 2, 2);
  legs(p);
  gangRobe(p, team);
  // 등 뒤로 짚은 왼손의 칼
  p.paint(limb(22, 48, 2, 18, 82, 1.8), INK.leather, { tone: 0.5 }).paint(limb(18, 53, 2, 26, 54, 2), INK.bronze, { tone: 1 }).paint(ellipse(22, 45, 2.6, 2.6), INK.bronze, { tone: 1.2 });
  arm(p, INK.sand, [36, 54], [24, 58]);
  gangHead(p);
  arm(p, INK.sand, [62, 54], [76, 57]);
}

// ---- 키루스: 성가퀴 모양 금관과 흰 두건, 술 달린 긴 옷과 표범 가죽 안장, 흰 니사이아 말, 등 뒤에 세운 금빛 독수리 깃대

const leopard = (x, y) => (Math.floor(x * 0.9 + y * 0.4) % 6 === 0 && Math.floor(y + x * 0.3) % 5 < 2 ? -2.4 : 0.3);
function cyrusEagle(p, x, y, s) {
  for (const side of [-1, 1]) {
    p.paint(curve([[x + side * 1.6 * s, y - 2 * s], [x + side * 6 * s, y - 6 * s], [x + side * 13 * s, y - 7 * s], [x + side * 14 * s, y - 2 * s], [x + side * 10 * s, y + 3 * s], [x + side * 5 * s, y + 4 * s], [x + side * 1.6 * s, y + 4 * s]]), INK.bronze, { tone: side < 0 ? 0.6 : 1.1, detail: (px) => (Math.floor((px - x) / s + 60) % 3 === 0 ? -1.3 : 0.2) });
  }
  p.paint(ellipse(x, y + 1 * s, 2.8 * s, 5 * s), INK.bronze, { tone: 1.2 }).paint(ellipse(x + 0.6 * s, y - 5.4 * s, 2.2 * s, 2.2 * s), INK.bronze, { tone: 1.5 }).paint(shape([[x + 2 * s, y - 6 * s], [x + 5.4 * s, y - 4.6 * s], [x + 2 * s, y - 4 * s]], { round: 0.2 }), INK.rome, { tone: 0.9 });
  p.paint(shape([[x - 2.6 * s, y + 5 * s], [x + 2.6 * s, y + 5 * s], [x + 3.6 * s, y + 10 * s], [x - 3.6 * s, y + 10 * s]], { round: 0.2 }), INK.bronze, { tone: 0.8, detail: (px) => (Math.floor(px) % 2 === 0 ? -0.8 : 0.2) });
}
function cyrusHead(p, team) {
  // 어깨로 늘어진 흰 두건
  p.paint(curve([[29, 25], [19, 38], [17, 54], [28, 61], [37, 53], [36, 42], [38, 28]]), INK.snow, { tone: 0.1, detail: (x, y) => (Math.floor(x + y * 0.3) % 6 === 0 ? -1 : 0.2) });
  face(p);
  beard(p, [[40, 41], [48, 45], [56, 44], [66, 40], [65, 52], [61, 60], [53, 63], [46, 57]]);
  p.paint(limb(51, 42, 1.6, 45, 44.6, 1.1), INK.hair).paint(limb(57, 42, 1.6, 64, 44, 1.1), INK.hair);
  p.paint(curve([[27, 27], [28, 15], [38, 7], [56, 7], [67, 15], [69, 26], [56, 24], [40, 27]]), INK.snow, { tone: 0.6 });
  // 성가퀴처럼 들쭉날쭉한 금관
  p.paint(shape([[27, 26], [26, 9], [31, 9], [32, 4], [38, 4], [39, 9], [44, 8], [45, 1], [52, 1], [53, 8], [58, 8], [59, 4], [65, 5], [65, 10], [70, 11], [69, 25], [48, 23]], { round: 0.1 }), INK.bronze, { tone: 1, clip: (x, y) => y < 9 || y > 13 || x > 60 || x < 34 });
  for (const [x, y] of [[36, 20], [48, 18], [60, 19]]) p.paint(ellipse(x, y, 2.6, 2.8), x === 48 ? INK.rome : INK.water, { tone: 1.2 });
  p.paint(limb(27, 26, 1.8, 69, 25, 1.8), team, { tone: 0.8 });
}
function cyrusBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 78], [58, 81], [48, 78], [38, 81], [26, 78]]), team, { tone: 0.3, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0.1) });
  p.paint(limb(27, 79, 2.2, 69, 79, 2.2), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.2 : 0.3) });
  p.paint(curve([[35, 47], [61, 47], [66, 57], [63, 68], [33, 68], [30, 57]]), team, { tone: 0.5 });
  // 비스듬히 두른 술 달린 자락과 장미 무늬
  p.paint(curve([[36, 47], [47, 47], [66, 64], [62, 70], [50, 63], [38, 55]]), INK.snow, { tone: 0.6 }).paint(limb(38, 55, 1.8, 61, 70, 1.8), INK.bronze, { tone: 1.1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.2 : 0.3) });
  for (const [x, y] of [[37, 62], [44, 67], [60, 52]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.bronze, { tone: 1.2 });
  p.paint(limb(32, 68, 2.6, 64, 68, 2.6), INK.leather, { tone: 0.6 }).paint(ellipse(48, 68, 3.4, 3), INK.bronze, { tone: 1.3 });
  p.paint(curve([[37, 46], [48, 53], [59, 46], [56, 45], [48, 48], [40, 45]]), INK.bronze, { tone: 1.2 });
}
function cyrus(p, team) {
  p.paint(limb(13, 76, 1.7, 13, 14, 1.7), INK.leather, { tone: 0.8 });
  cyrusEagle(p, 13, 11, 0.85);
  horse(p, team, INK.snow, { mane: INK.cream, cloth: INK.bamboo });
  // 표범 가죽 안장 덮개와 금장식
  p.paint(curve([[22, 49], [55, 47], [59, 64], [54, 76], [46, 72], [38, 78], [28, 73], [19, 64]]), INK.yellow, { tone: 0.3, detail: leopard });
  for (const [x, y] of [[61, 66], [66, 61], [70, 55]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 1.1, 1.1), INK.water, { tone: 1.2 });
  p.paint(ellipse(76, 20, 3, 5.6, 16), team, { tone: 0.9 }).paint(limb(74, 26, 1.4, 79, 25, 1.4), INK.bronze, { tone: 1 });
  p.paint(limb(26, 44, 4.6, 33, 59, 4), team, { tone: 0.6 }).paint(limb(25, 43, 4.4, 29, 42, 4.4), INK.bronze, { tone: 1 });
  for (const [x, y] of [[23, 33], [27, 31], [31, 33]]) p.line(INK.leather, 3, x, y, x + 1, y + 9, 1).paint(ellipse(x, y, 2, 3.4), INK.snow, { tone: 0.8 });
  p.place(0.76, 4, 2);
  cyrusBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 50, 65, 4), INK.snow, { tone: 0.2 }).paint(ellipse(53, 70, 5.8, 3.3), INK.yellow, { tone: 0.6 });
  p.place(0.72, 6, 5);
  cyrusHead(p, team);
  p.place();
  const [x, y] = drawnBow(p, 81, 32, -12, { wood: INK.leather, tips: INK.bronze });
  p.paint(limb(36, 43, 4.6, x, y, 3.8), team, { tone: 0 }).paint(ellipse(x, y, 3.4, 3.2), INK.skin, { tone: 0.4 });
  p.paint(limb(53, 43, 4.4, 76, 34, 3.6), team, { tone: 0.5 }).paint(limb(69, 37, 3.8, 73, 35.2, 3.7), INK.bronze, { tone: 1.1 }).paint(ellipse(80, 33, 3.4, 3.3), INK.skin, { tone: 0.5 });
}

// ---- 찬드라굽타: 스스로 등을 내준 엄니 긴 야생 코끼리, 공작 깃을 꽂은 흰 터번과 큰 귀걸이, 키만 한 대나무 활, 등 뒤로 펼친 공작 깃 부채

const hideLine = (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 7 === 0 ? -0.8 : 0.1);
const windings = (x, y) => (Math.floor(y + x * 0.45 + 40) % 6 < 1.4 ? -1.4 : 0.3);
function peacock(p, x, y, turn, s = 1) {
  const a = (turn * Math.PI) / 180;
  const [ex, ey] = [x + Math.sin(a) * 26 * s, y - Math.cos(a) * 26 * s];
  p.paint(limb(x, y, 1 * s, ex, ey, 0.8 * s), INK.bamboo, { tone: 0.6 });
  p.paint(ellipse(ex, ey, 5 * s, 7 * s, turn), INK.leaf, { tone: 0.6, detail: (px, py) => (Math.floor(px + py) % 3 === 0 ? -1.1 : 0.3) }).paint(ellipse(ex, ey, 3 * s, 4.2 * s, turn), INK.bronze, { tone: 1 }).paint(ellipse(ex, ey, 1.8 * s, 2.6 * s, turn), INK.pompey, { tone: -0.5 });
}
function moonHead(p, team) {
  p.paint(curve([[29, 26], [22, 38], [22, 54], [32, 60], [39, 48], [38, 28]]), INK.hair, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.2) });
  face(p);
  p.paint(limb(51, 41.6, 1.4, 44, 44, 1), INK.hair).paint(limb(57, 41.6, 1.4, 64, 43, 1), INK.hair);
  for (const [x, y, t] of [[30, 2, -34], [38, -4, -14], [46, -6, 4]]) p.paint(ellipse(x, y, 4, 10, t), INK.leaf, { tone: 0.6, detail: (px, py) => (Math.floor(px + py) % 3 === 0 ? -1 : 0.3) }).paint(ellipse(x + t * 0.06, y - 4, 2.4, 3.2), INK.bronze, { tone: 1 }).paint(ellipse(x + t * 0.06, y - 4, 1.3, 1.8), INK.pompey, { tone: -0.5 });
  p.paint(curve([[23, 30], [22, 17], [33, 8], [53, 6], [68, 13], [72, 24], [69, 29], [50, 25], [36, 30]]), INK.snow, { tone: 0.6, detail: windings });
  p.paint(ellipse(64, 9, 8.6, 8), team, { tone: 0.7, detail: windings });
  p.paint(limb(26, 28, 2.4, 70, 26.4, 2.4), INK.bronze, { tone: 1.1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) });
  // 이마의 초승달
  p.paint(curve([[45, 15], [47, 21], [53, 23], [59, 20], [60, 14], [56, 18], [51, 18.6], [47.6, 15.6]]), INK.bronze, { tone: 1.6 }).paint(ellipse(53, 13, 2.2, 2.4), INK.rome, { tone: 1.2 });
  p.paint(ellipse(33, 46, 3.6, 5.4), INK.bronze, { tone: 1.2 }).paint(ellipse(33, 46, 1.3, 2.4), INK.rome, { tone: 0.8 });
}
function moonBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 78], [58, 81], [48, 78], [38, 81], [26, 78]]), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.2) });
  p.paint(curve([[35, 47], [61, 47], [65, 57], [62, 67], [34, 67], [31, 57]]), INK.skin, { tone: 0.4 });
  p.paint(curve([[36, 47], [45, 47], [64, 62], [62, 69], [50, 64], [36, 55]]), team, { tone: 0.6, detail: windings }).paint(limb(37, 55, 1.6, 61, 69, 1.6), INK.bronze, { tone: 1.1 });
  p.paint(limb(32, 67, 2.8, 64, 67, 2.8), INK.bronze, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) }).paint(ellipse(48, 67, 3.6, 3.2), INK.rome, { tone: 0.9 });
  p.paint(curve([[36, 47], [48, 45], [60, 47], [57, 54], [48, 58], [39, 54]]), INK.bronze, { tone: 1.1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.4) }).paint(ellipse(48, 55, 2.4, 2.8), INK.water, { tone: 1.2 });
}
function chandragupta(p, team) {
  // 등 뒤로 펼친 공작 깃 부채
  for (const t of [-66, -46, -26, -6]) peacock(p, 26, 38, t, 0.92);
  const leg = (x, tone) => { p.paint(limb(x, 60, 9, x + 1, 80, 7), INK.hide, { tone, detail: hideLine }); for (const dx of [-4, 1, 6]) p.dot(INK.cream, 3, x + dx - 1, 82, 3, 3); };
  p.paint(curve([[12, 40], [5, 48], [4, 62], [7, 70], [10, 68], [9, 56], [16, 46]]), INK.hide, { tone: -0.5 });
  leg(30, -1.2);
  leg(66, -1.2);
  p.paint(ellipse(42, 51, 34, 21), INK.hide, { tone: 0.2, detail: hideLine });
  leg(18, 0);
  leg(54, 0);
  // 치켜든 코와 길게 휜 엄니
  p.paint(limb(80, 46, 8, 90, 55, 5.4), INK.hide, { tone: 0.2, detail: hideLine }).paint(limb(90, 55, 5.2, 94, 42, 3.8), INK.hide, { tone: 0.3, detail: hideLine }).paint(limb(94, 42, 3.6, 89, 34, 3), INK.hide, { tone: 0.5 });
  p.paint(ellipse(73, 40, 16, 17), INK.hide, { tone: 0.4 });
  p.paint(curve([[76, 52], [82, 60], [91, 65], [97, 62], [96, 58], [90, 59], [84, 54], [80, 49]]), INK.cream, { tone: 0.9 }).paint(limb(80, 56, 1.8, 84, 60, 1.8), INK.bronze, { tone: 1.2 });
  p.dot(INK.hair, -1, 80, 38, 4, 4).dot(INK.cream, 4, 82, 38).line(INK.hide, 0, 78, 35, 84, 36, 1);
  // 숲에서 나온 코끼리라 안장도 망루도 없이 꽃목걸이와 천 한 장만 걸쳤다
  p.paint(curve([[26, 32], [44, 29], [54, 33], [54, 50], [42, 56], [28, 52]]), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.9 : 0.1) }).line(INK.bronze, 4, 28, 51, 42, 55, 2).line(INK.bronze, 4, 42, 55, 54, 49, 2);
  p.paint(ellipse(62, 43, 11, 15, 12), INK.hide, { tone: 0.6, detail: hideLine }).paint(ellipse(63, 44, 7, 11, 12), INK.skin, { tone: -1.2, edge: false });
  for (const [x, y] of [[68, 25], [74, 24], [80, 26], [84, 30]]) p.paint(ellipse(x, y, 3, 3), INK.yellow, { tone: 1 }).dot(INK.rome, 3, x - 0.5, y - 0.5, 2, 2);
  p.paint(curve([[73, 27], [79, 26], [82, 32], [77, 37]]), INK.bronze, { tone: 1.1 }).paint(ellipse(78, 31, 1.8, 1.8), INK.rome, { tone: 1 });
  p.place(0.5, 26, 6);
  moonBody(p, team);
  p.place();
  p.paint(limb(49, 40, 3.8, 57, 47, 3.2), INK.snow, { tone: 0.4 }).paint(limb(57, 47, 2.7, 56, 53, 2.5), INK.skin, { tone: 0.2 });
  p.place(0.54, 23, 6);
  moonHead(p, team);
  p.place();
  const [x, y] = drawnBow(p, 81, 26, -14, { size: 1, wood: INK.bamboo, tips: INK.bronze });
  p.paint(limb(44, 33, 3.4, x, y, 2.8), INK.skin, { tone: 0 }).paint(ellipse(x, y, 2.8, 2.7), INK.skin, { tone: 0.5 });
  p.paint(limb(57, 33, 3.2, 77, 28, 2.7), INK.skin, { tone: 0.4 }).paint(limb(66, 30.8, 2.9, 69, 30, 2.9), INK.bronze, { tone: 1.2 }).paint(ellipse(80, 27, 2.8, 2.7), INK.skin, { tone: 0.6 });
  p.recolor(tanned);
}

// ---- 카롤루스: 쇠 투구에 두른 금관과 흰 콧수염, 푸른 망토, 쇠 빛깔의 말, 금 손잡이의 긴 칼 주아외즈, 이름 글자를 모은 방패
// 온몸이 쇠라는 모습은 생갈의 수도사, 푸른 망토와 금 손잡이 칼은 아인하르트 23장, 칼의 이름은 『롤랑의 노래』를 따랐다.

const ringMail = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
function charlemagneHead(p, team) {
  p.paint(curve([[30, 24], [21, 36], [20, 52], [31, 58], [40, 50], [40, 28]]), INK.silver, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -1 : 0.2) });
  face(p);
  // 길게 늘어진 흰 콧수염
  p.paint(curve([[53, 40], [47, 42], [41, 48], [40, 55], [45, 53], [50, 46], [55, 44], [60, 45], [65, 52], [69, 54], [68, 46], [62, 41]]), INK.silver, { tone: 0.9 });
  // 쇠 투구와 그 위의 금관
  p.paint(curve([[28, 26], [29, 11], [39, 2], [53, 0], [64, 7], [69, 21], [68, 26], [48, 24]]), INK.iron, { tone: 0.7 });
  p.paint(limb(36, 7, 2.4, 62, 4, 2.4), INK.bronze, { tone: 0.8 });
  p.paint(shape([[26, 27], [25, 12], [33, 16], [35, 9], [40, 15], [47, 13], [49, 5], [54, 13], [60, 14], [64, 8], [66, 14], [72, 11], [70, 25], [48, 23]], { round: 0.1 }), INK.bronze, { tone: 1 });
  for (const [x, y] of [[33, 21], [48, 18.6], [62, 19.4]]) p.paint(ellipse(x, y, 2.6, 2.6), x === 48 ? INK.rome : team, { tone: 1.2 });
  p.paint(limb(49, 6, 1.4, 49, -4, 1.4), INK.bronze, { tone: 1.2 }).paint(limb(45, -1, 1.4, 53, -1, 1.4), INK.bronze, { tone: 1.2 });
}
function charlemagneBody(p, team) {
  p.paint(curve([[34, 47], [62, 47], [67, 58], [69, 78], [28, 78], [30, 58]]), INK.iron, { tone: 0.5, detail: ringMail });
  p.paint(limb(28, 77, 2, 69, 77, 2), INK.bronze, { tone: 0.9 });
  p.paint(limb(31, 67, 2.6, 66, 67, 2.6), INK.leather, { tone: 0.5 }).paint(ellipse(49, 67, 3.4, 3), INK.bronze, { tone: 1.2 });
  // 오른쪽 어깨에서 여민 푸른 망토
  p.paint(curve([[33, 45], [48, 50], [62, 45], [64, 50], [50, 58], [40, 66], [30, 76], [24, 72], [27, 56]]), team, { tone: 0.5, detail: (x, y) => (Math.floor(x - y * 0.4 + 60) % 8 === 0 ? -1 : 0.1) });
  p.paint(ellipse(60, 49, 3.8, 3.8), INK.bronze, { tone: 1.2 }).paint(ellipse(60, 49, 1.6, 1.6), INK.rome, { tone: 1.2 });
}
function charlemagne(p, team) {
  p.paint(curve([[36, 34], [22, 33], [8, 40], [-3, 54], [4, 55], [1, 67], [14, 64], [30, 60]]), team, { tone: -0.2, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -0.9 : 0.1) });
  p.line(INK.bronze, 4, 2, 65, 13, 62, 2);
  horse(p, team, INK.iron, { mane: INK.silver, cloth: team });
  for (const [x, y] of [[62, 64], [67, 59], [71, 53]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.bronze, { tone: 1.2 });
  p.paint(curve([[73, 25], [82, 27], [89, 40], [85, 42], [76, 33]]), INK.steel, { tone: 0.8 });
  p.place(0.78, 3, 0);
  charlemagneBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4.2), INK.iron, { tone: 0.6, detail: ringMail }).paint(ellipse(51, 68, 5.8, 3.4), INK.iron, { tone: 0.8 });
  p.place(0.78, 3, 0);
  charlemagneHead(p, team);
  p.place();
  // 주아외즈
  p.paint(shape([[73, 34], [78, 35], [90, 5], [89, 0], [84, 3]], { round: 0.4 }), INK.steel, { tone: 1.2 }).line(INK.steel, 1, 76, 33, 87, 5, 1);
  p.paint(limb(69, 34, 2, 81, 39, 2), INK.bronze, { tone: 1.3 }).paint(limb(74, 38, 1.8, 72, 44, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(71, 46, 2.8, 2.6), INK.bronze, { tone: 1.4 });
  p.paint(limb(53, 43, 4.6, 70, 44, 3.8), INK.iron, { tone: 0.7, detail: ringMail }).paint(ellipse(73, 41, 3.8, 3.6), INK.iron, { tone: 0.9 });
  // 이름 글자를 십자로 모은 둥근 방패
  p.paint(ellipse(32, 55, 13.4, 14.2), INK.bronze, { tone: 0.8 }).paint(ellipse(32, 55, 11.2, 12), team, { tone: 0.3 });
  p.paint(limb(32, 45, 1, 32, 65, 1), INK.bronze, { tone: 1.2 }).paint(limb(23, 55, 1, 41, 55, 1), INK.bronze, { tone: 1.2 });
  p.paint(shape([[32, 50], [37, 55], [32, 60], [27, 55]], { round: 0 }), INK.bronze, { tone: 1.3 }).paint(ellipse(32, 55, 2, 2), team, { tone: 0 });
}

// ---- 자야바르만 7세: 틀어 올린 작은 상투와 반쯤 감은 눈의 웃음, 등 뒤에 고개를 든 일곱 머리의 뱀, 금관을 쓴 코끼리, 흰 양산, 자루가 휜 도끼창
// 상투와 넓은 얼굴은 임금을 새긴 것으로 보는 돌사람, 뱀은 바이욘에 모신 부처에서 떠올렸다.
function jayavarmanHead(p) {
  p.paint(ellipse(49, 34, 18.4, 16), INK.skin, { tone: 0.8, contrast: 2.2 });
  // 내리뜬 눈과 두꺼운 입술의 웃음
  for (const x of [45, 57]) p.line(INK.skin, 0, x, 27.6, x + 6, 27, 1.4).line(INK.hair, 0, x, 34, x + 2, 35.4, 1.6).line(INK.hair, 0, x + 2, 35.4, x + 4.4, 35.4, 1.6).line(INK.hair, 0, x + 4.4, 35.4, x + 6.4, 34, 1.6);
  p.dot(INK.skin, 1, 56, 39, 3, 1);
  p.paint(curve([[49, 43], [56, 44.4], [63, 42], [60, 46.4], [53, 46.8]]), INK.rome, { tone: 0.2, edge: false });
  p.paint(curve([[28, 31], [27, 19], [35, 10], [52, 8], [65, 14], [69, 25], [54, 21], [40, 25]]), INK.hair, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 60) % 4 === 0 ? -1.1 : 0.3) });
  p.paint(ellipse(42, 5, 7.4, 6.6), INK.hair, { tone: 0.8 }).paint(limb(36, 10, 2.2, 49, 9, 2.2), INK.bronze, { tone: 1.2 });
  lobe(p);
}
// 일곱 머리를 부채처럼 편 금빛 뱀
function hoodedNaga(p, x, y, s) {
  p.paint(curve([[x - 8 * s, y + 24 * s], [x - 22 * s, y + 4 * s], [x - 20 * s, y - 10 * s], [x, y - 20 * s], [x + 20 * s, y - 10 * s], [x + 22 * s, y + 4 * s], [x + 8 * s, y + 24 * s]]), INK.bronze, { tone: 0, detail: scales });
  for (const turn of [-72, 72, -48, 48, -24, 24, 0]) {
    const a = (turn * Math.PI) / 180;
    const [hx, hy] = [x + Math.sin(a) * 23 * s, y - Math.cos(a) * 21 * s];
    p.paint(ellipse(hx, hy, 5.6 * s, 7.4 * s, turn), INK.bronze, { tone: 0.8 }).paint(ellipse(hx + Math.sin(a) * 1.4, hy + 1, 2.8 * s, 3.8 * s, turn), INK.khmer, { tone: 0.6 });
    p.dot(INK.black, -1, hx - 2, hy - 2, 1, 2).dot(INK.black, -1, hx + 1, hy - 2, 1, 2);
  }
}
function jayavarmanBody(p, team) {
  khmerTorso(p, team, true);
}
function jayavarman(p, team) {
  hoodedNaga(p, 30, 21, 0.78);
  tusker(p, team, {
    crown: true, trunk: 'up', cloth: team,
    riders() {
      p.place(0.56, 3, 3);
      jayavarmanBody(p, team);
      jayavarmanHead(p);
      p.place();
    },
  });
  p.paint(curve([[24, 41], [38, 39], [52, 41], [52, 52], [38, 57], [24, 53]]), INK.snow, { tone: 0.4, detail: flowered }).paint(ellipse(38, 48, 4.4, 4.4), INK.bronze, { tone: 1.1 });
  phkak(p, 60, 27, 0.66, 0.1);
  arm(p.place(0.56, 3, 3), team, [62, 53], [99, 48]);
  p.place();
  p.recolor(bronzed);
}

// ---- 테오도리크: 가지런히 자른 앞머리와 붉은 돌을 단 띠, 콧수염, 어머니가 짠 수놓은 긴 옷과 두 어깨의 독수리 걸쇠, 치켜든 긴 칼, 독수리를 붙인 둥근 방패
// 앞머리와 콧수염은 세니갈리아에서 나온 금메달의 얼굴에서 떠올렸다. 싸움에 나서며 긴 옷을 걸친 일은 엔노디우스가 적었고, 무늬는 게임용 각색이다.
const wovenGoth = (x, y) => (Math.abs(((x + 60) % 7) - 3.5) + Math.abs(((y + 60) % 7) - 3.5) < 1.7 ? 1.7 : Math.floor(x + y * 0.3) % 8 === 0 ? -0.9 : 0.1);
const eagleClasp = (p, x, y, t) => p.paint(curve([[x - 3 * t, y - 3], [x, y - 5], [x + 3 * t, y - 2], [x + 1.6 * t, y + 3], [x, y + 6], [x - 2 * t, y + 2]]), INK.bronze, { tone: 1.3 }).paint(ellipse(x, y, 1.4, 1.6), INK.rome, { tone: 1.1 });
function theodoricHead(p) {
  p.paint(curve([[29, 26], [23, 36], [23, 49], [31, 54], [38, 45], [39, 28]]), INK.sand, { tone: 0.2, detail: lockLine });
  p.paint(ellipse(49, 33, 18, 16.5), INK.pale, { tone: 0.8, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 4, 6).dot(INK.cream, 4, x + 2, 33, 2, 2).line(INK.leather, 0, x - 2, 29, x + 5, 28.2, 2);
  p.paint(curve([[43, 45], [49, 40.6], [55, 42], [62, 40.4], [69, 44], [63, 45.6], [55, 44.4], [49, 46]]), INK.sand, { tone: 0.2 }).line(INK.rome, 2, 52, 48, 59, 47.6, 1.4);
  p.paint(curve([[25, 34], [24, 18], [34, 7], [50, 4], [64, 8], [72, 20], [71, 29], [62, 25.6], [50, 24.6], [38, 28], [33, 38]]), INK.sand, { tone: 0.6, detail: (x) => (Math.floor(x * 0.7) % 3 === 0 ? -1.1 : 0.4) });
  p.paint(limb(26, 20, 2, 71, 17, 2), INK.bronze, { tone: 1.2 }).paint(ellipse(54, 17.6, 4, 4.4), INK.rome, { tone: 1.3 });
  for (const x of [38, 66]) p.paint(ellipse(x, x < 50 ? 19 : 17.4, 1.8, 2), INK.snow, { tone: 1.2 });
}
function theodoricBody(p, team) {
  p.paint(curve([[33, 46], [63, 46], [68, 58], [70, 79], [27, 79], [29, 58]]), INK.steel, { tone: 0.4, detail: (x, y) => (Math.hypot(((x + (Math.floor(y / 5) % 2) * 3 + 60) % 6) - 3, ((y + 60) % 5) - 1) < 1.9 ? 0.8 : -0.8) });
  for (const side of [[[33, 46], [45, 47], [43, 62], [39, 80], [24, 80], [27, 58]], [[63, 46], [54, 47], [57, 62], [60, 80], [73, 80], [69, 58]]]) p.paint(curve(side), team, { tone: 0.6, detail: wovenGoth });
  p.paint(limb(45, 48, 1.7, 39, 79, 1.7), INK.bronze, { tone: 1.2 }).paint(limb(54, 48, 1.7, 60, 79, 1.7), INK.bronze, { tone: 1.2 });
  p.paint(limb(30, 66, 2.2, 68, 66, 2.2), INK.leather, { tone: 0.5 }).paint(ellipse(50, 66, 3.8, 3.6), INK.bronze, { tone: 1.3 }).paint(ellipse(50, 66, 1.6, 1.6), INK.rome, { tone: 1.2 });
  eagleClasp(p, 37, 52, 1); eagleClasp(p, 61, 52, -1);
}
function theodoric(p, team) {
  // 말 뒤로 길게 늘어진 수놓은 옷자락
  p.paint(curve([[37, 34], [24, 34], [10, 42], [0, 56], [6, 57], [3, 68], [17, 66], [31, 61]]), team, { tone: 0, detail: wovenGoth }).line(INK.bronze, 4, 4, 66, 17, 64, 2.4);
  horse(p, team, INK.snow, { mane: INK.sand, cloth: team });
  for (const [x, y] of [[62, 64], [67, 59], [71, 53]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.bronze, { tone: 1.3 }).paint(ellipse(x, y, 1.1, 1.1), INK.rome, { tone: 1.2 });
  p.paint(curve([[73, 25], [82, 27], [89, 40], [85, 42], [76, 33]]), INK.bronze, { tone: 0.8 });
  p.place(0.78, 3, 0);
  theodoricBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4.2), team, { tone: 0.8, detail: wovenGoth }).paint(ellipse(51, 68, 5.8, 3.4), INK.leather, { tone: 0.8 });
  p.place(0.78, 3, 0);
  theodoricHead(p);
  p.place();
  // 치켜든 긴 칼. 손잡이에 붉은 돌을 박았다.
  p.paint(shape([[71, 34], [76.4, 35], [87, 1], [85.6, -4], [81, 0]], { round: 0.3 }), INK.steel, { tone: 1.3 }).line(INK.steel, 1, 74, 33, 83.6, 1, 1);
  p.paint(limb(67, 33.6, 1.8, 80, 37.4, 1.8), INK.bronze, { tone: 1.4 }).paint(limb(72, 37, 1.8, 70, 43, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(69, 45, 2.8, 2.6), INK.rome, { tone: 1.3 });
  p.paint(limb(53, 43, 4.6, 69, 43, 3.8), team, { tone: 0.8, detail: wovenGoth }).paint(ellipse(72, 40.6, 3.6, 3.4), INK.pale, { tone: 0.8 });
  // 날개를 편 독수리를 붙인 둥근 방패
  p.paint(ellipse(32, 55, 13.4, 14.2), INK.bronze, { tone: 0.8 }).paint(ellipse(32, 55, 11.4, 12.2), INK.cream, { tone: 0.5 });
  p.paint(curve([[32, 46], [34.4, 49], [41, 48], [39, 54], [35, 57], [36, 63], [32, 65], [28, 63], [29, 57], [25, 54], [23, 48], [29.6, 49]]), team, { tone: 0.2 }).paint(ellipse(32, 54.6, 2, 2.4), INK.rome, { tone: 1 });
}

// ---- 클로비스 1세: 어깨 아래로 날리는 긴 머리와 금관, 금벌을 단 붉은 겉옷, 치켜든 던지는 도끼, 검은 말
// 긴 머리는 왕가의 표시였고, 금벌과 도끼는 아버지 킬데리크의 무덤에서 나왔다. 옷과 말의 꾸밈은 게임용 각색이다.
function goldBee(p, x, y, s = 1) {
  for (const d of [-1, 1]) p.paint(ellipse(x + d * 1.7 * s, y + 1.2 * s, 1.5 * s, 2.4 * s, d * -24), INK.bronze, { tone: 0.8 });
  p.paint(ellipse(x, y + 0.6 * s, 1.1 * s, 3 * s), INK.bronze, { tone: 1.5 });
}
function clovisHead(p) {
  p.paint(curve([[30, 22], [19, 34], [12, 52], [13, 70], [23, 74], [32, 64], [38, 48], [40, 26]]), INK.leather, { tone: 0.4, detail: lockLine });
  p.paint(ellipse(49, 33, 18, 16.5), INK.pale, { tone: 0.8, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 4, 6).dot(INK.cream, 4, x + 2, 33, 2, 2).line(INK.leather, 0, x - 3, 28.4, x + 5, 28, 2.4);
  p.paint(curve([[42, 45], [48, 41], [55, 42.4], [62, 41], [70, 45], [68, 49], [62, 45.4], [55, 44.8], [48, 45.8], [44, 49]]), INK.leather, { tone: 0.4 }).line(INK.rome, 2, 52, 48.4, 59, 48, 1.4);
  p.paint(curve([[25, 36], [24, 18], [34, 7], [50, 4], [64, 8], [73, 20], [73, 34], [66, 25], [54, 18], [42, 23], [35, 34], [30, 42]]), INK.leather, { tone: 0.7, detail: lockLine });
  p.paint(curve([[66, 24], [73, 28], [76, 44], [74, 58], [69, 56], [70, 42]]), INK.leather, { tone: 0.5, detail: lockLine });
  p.paint(shape([[25, 22], [24, 9], [32, 14], [38, 4], [48, 11], [58, 3], [64, 12], [72, 7], [72, 20], [48, 16]], { round: 0.1 }), INK.bronze, { tone: 1.1 });
  for (const [x, y] of [[36, 15], [53, 12.6], [66, 15]]) p.paint(ellipse(x, y, 2.2, 2.4), INK.rome, { tone: 1.2 });
}
function clovisBody(p, team) {
  p.paint(curve([[33, 46], [63, 46], [68, 58], [70, 79], [27, 79], [29, 58]]), INK.steel, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1 : 0.4) });
  for (const side of [[[33, 46], [45, 47], [42, 62], [37, 80], [22, 80], [26, 58]], [[63, 46], [54, 47], [58, 62], [62, 80], [75, 80], [70, 58]]]) p.paint(curve(side), team, { tone: 0.6 });
  p.paint(limb(45, 48, 1.7, 38, 79, 1.7), INK.bronze, { tone: 1.2 }).paint(limb(54, 48, 1.7, 61, 79, 1.7), INK.bronze, { tone: 1.2 });
  for (const [x, y] of [[33, 54], [30, 66], [65, 54], [68, 67]]) goldBee(p, x, y, 1.2);
  p.paint(limb(37, 66, 2.2, 61, 66, 2.2), INK.leather, { tone: 0.6 }).paint(ellipse(50, 66, 4, 3.4), INK.bronze, { tone: 1.4 });
}
function clovis(p, team) {
  p.paint(curve([[37, 34], [24, 33], [10, 40], [-1, 54], [5, 57], [2, 68], [16, 67], [31, 61]]), team, { tone: 0 }).line(INK.bronze, 4, 3, 66, 16, 65, 2.2);
  for (const [x, y] of [[26, 42], [14, 48], [21, 56], [9, 60]]) goldBee(p, x, y, 1.1);
  horse(p, team, INK.black, { mane: INK.iron, cloth: team });
  for (const [x, y] of [[62, 64], [67, 59], [71, 53]]) goldBee(p, x, y, 0.9);
  p.place(0.78, 3, 0);
  clovisBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4.2), team, { tone: 0.8 }).paint(ellipse(51, 68, 5.8, 3.4), INK.leather, { tone: 0.8 });
  p.place(0.78, 3, 0);
  clovisHead(p);
  p.place();
  // 날 끝이 위로 들린 도끼를 던지려고 치켜들었다
  p.paint(limb(70, 45, 1.9, 82, 9, 1.7), INK.leather, { tone: 0.9 });
  p.paint(curve([[77, 5], [84, 5], [91, -4], [96, 3], [96, 16], [91, 22], [88, 14], [79, 13]]), INK.steel, { tone: 1.1 }).line(INK.steel, 4, 94, 0, 94.6, 18, 1.4);
  p.paint(limb(53, 43, 4.6, 69, 41, 3.8), team, { tone: 0.8 }).paint(ellipse(72.4, 38.6, 3.6, 3.4), INK.pale, { tone: 0.8 });
  // 한가운데 쇠를 박은 둥근 방패
  p.paint(ellipse(32, 56, 13, 13.8), INK.iron, { tone: 0.6 }).paint(ellipse(32, 56, 11, 11.8), INK.cream, { tone: 0.5, detail: (x, y) => (Math.floor(Math.atan2(y - 56, x - 32) * 2.55 + 20) % 2 ? -2.2 : 0.2) }).paint(ellipse(32, 56, 4, 4.2), INK.steel, { tone: 1.2 });
}

// ---- 유수프 이븐 타슈핀: 눈만 남기고 얼굴을 가린 검푸른 천, 소박한 흰 양털 옷, 희끗한 암말, 안장에 매단 하마 가죽 북, 긴 창과 큰 가죽 방패
// 갈색 살갗과 이어진 눈썹, 평생 양털 옷만 입은 일, 군대에 북을 들인 일은 『루드 알키르타스』에, 잘라카에서 암말을 탄 일도 같은 책에 나온다. 천과 옷의 빛깔은 게임용 각색이다.
const woundLine = (x, y) => (Math.floor(y + x * 0.35 + 60) % 6 === 0 ? -1.3 : 0.2);
function yusufHead(p, team) {
  p.paint(curve([[33, 20], [18, 24], [6, 36], [-1, 52], [8, 50], [17, 42], [25, 47], [35, 34]]), team, { tone: 0.2, detail: woundLine });
  p.paint(ellipse(49, 33, 18, 16.5), INK.umber, { tone: 0.9, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 4, 6).dot(INK.cream, 4, x + 2, 33, 2, 2);
  p.line(INK.black, 0, 44, 28, 64, 27.4, 1.8);
  p.paint(curve([[30, 40], [42, 43.4], [55, 42], [70, 39], [71, 50], [63, 58], [50, 62], [36, 56], [29, 47]]), team, { tone: 0.5, detail: woundLine });
  p.paint(curve([[31, 48], [48, 50], [69, 43], [68, 50], [50, 56], [36, 54]]), team, { tone: 1, edge: false });
  p.paint(curve([[25, 27], [21, 15], [31, 3], [50, -1], [68, 3], [77, 15], [74, 24], [57, 21], [40, 26]]), team, { tone: 0.7, detail: woundLine });
  p.paint(curve([[25, 24], [40, 11], [61, 4], [73, 11], [58, 18], [42, 25], [31, 29]]), team, { tone: 1.2, edge: false, detail: woundLine });
}
function yusufBody(p, team) {
  p.paint(curve([[33, 47], [63, 47], [69, 60], [71, 80], [26, 80], [28, 60]]), INK.cream, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.2) });
  p.paint(curve([[33, 47], [42, 47], [37, 64], [32, 80], [24, 80], [27, 60]]), INK.snow, { tone: 0.9 }).paint(curve([[63, 47], [55, 47], [59, 64], [64, 80], [73, 80], [69, 60]]), INK.snow, { tone: 0.6 });
  p.line(INK.leather, 0, 40, 50, 48, 62, 1.4).line(INK.leather, 0, 57, 50, 49, 62, 1.4).paint(shape([[44, 60], [53, 60], [53, 68], [44, 68]], { round: 0.1 }), INK.leather, { tone: 0.9 });
  p.paint(limb(31, 72, 2.4, 67, 72, 2.4), team, { tone: 0.7 });
}
function yusufDrum(p, x, y, s = 1) {
  p.paint(ellipse(x, y + 3 * s, 11 * s, 9.6 * s), INK.leather, { tone: 0.5 }).paint(ellipse(x, y - 1.6 * s, 10.6 * s, 6.4 * s), INK.sand, { tone: 1 }).paint(ellipse(x, y - 1.8 * s, 7.6 * s, 4.2 * s), INK.cream, { tone: 0.9 });
  for (let k = 0; k < 4; k += 1) p.line(INK.cream, 4, x + (-7.5 + k * 5) * s, y + 4 * s, x + (-5.5 + k * 3.8) * s, y + 11 * s, 1.2 * s);
}
function yusuf(p, team) {
  p.paint(curve([[38, 36], [24, 38], [9, 48], [0, 63], [8, 63], [7, 72], [20, 69], [33, 62]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.6 + y + 60) % 8 === 0 ? -1.1 : 0.2) });
  horse(p, team, INK.silver, { mane: INK.iron, cloth: team });
  p.place(0.78, 3, 0);
  yusufBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4.2), INK.cream, { tone: 0.7 }).paint(ellipse(51, 68, 5.8, 3.4), INK.leather, { tone: 0.8 });
  p.place(0.78, 3, 0);
  yusufHead(p, team);
  p.place();
  yusufDrum(p, 18, 64, 0.92);
  // 앞으로 겨눈 긴 창
  p.paint(limb(62, 56, 1.8, 92, 4, 1.6), INK.leather, { tone: 0.9 }).paint(shape([[96, -7], [97, 5], [92, 9], [89, 3]], { round: 0.5 }), INK.steel, { tone: 1.1 });
  p.paint(limb(53, 43, 4.6, 68, 44, 3.8), INK.snow, { tone: 0.8 }).paint(ellipse(71, 42, 3.6, 3.4), INK.umber, { tone: 0.8 });
  // 흰 가죽으로 만든 큰 방패
  p.paint(ellipse(36, 54, 10.6, 14), INK.leather, { tone: 0.4 }).paint(ellipse(36, 54, 9, 12.4), INK.snow, { tone: 0.8 }).paint(limb(36, 44, 1.3, 36, 64, 1.3), INK.leather, { tone: 0.8 }).paint(ellipse(36, 54, 3, 3.6), team, { tone: 0.9 });
}

// ---- 압드 알라흐만 1세: 흰 터번 아래 두 갈래 머리, 흰옷, 늙어서 하얗게 된 노새, 활, 터번을 맨 창
// 두 갈래 머리와 노새, 활, 창에 맨 터번은 『아흐바르 마즈무아』에, 흰옷은 마카리에 나온다. 터번 깃발의 빛깔과 안쪽의 바랜 천은 게임용 각색이다.
const dakhilWrap = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 === 0 ? -1.2 : 0.2);
function abdrahmanHead(p, team) {
  p.paint(curve([[33, 18], [22, 22], [13, 34], [9, 50], [17, 48], [24, 38], [35, 32]]), INK.snow, { tone: 0.2, detail: dakhilWrap });
  p.paint(ellipse(49, 33, 18, 16.5), INK.skin, { tone: 0.8, contrast: 2.2 });
  for (const x of [46, 58]) p.dot(INK.black, 0, x, 31, 4, 6).dot(INK.cream, 4, x + 2, 32, 2, 2);
  p.line(INK.leather, 0, 43, 27.6, 50, 27, 1.8).line(INK.leather, 0, 57, 27, 63, 27.4, 1.8);
  // 뾰족한 수염과 끝이 올라간 콧수염
  p.paint(curve([[33, 38], [41, 44], [54, 43], [66, 38], [66, 46], [59, 53], [52, 58], [43, 53], [34, 47]]), INK.leather, { tone: 0.5, detail: lockLine });
  p.paint(curve([[53, 39.6], [45, 39.6], [38, 42.4], [35, 39.4], [37, 45], [45, 44], [53, 42.6], [60, 44], [68, 44], [69, 38.4], [66, 41.4], [60, 39.6]]), INK.leather, { tone: 1.1 });
  p.paint(curve([[25, 27], [21, 14], [32, 2], [50, -2], [68, 2], [77, 14], [74, 24], [57, 21], [40, 26]]), INK.snow, { tone: 0.8, detail: dakhilWrap });
  p.paint(curve([[25, 24], [40, 10], [61, 3], [73, 10], [58, 17], [42, 24], [31, 28]]), INK.snow, { tone: 1.2, edge: false, detail: dakhilWrap }).paint(ellipse(50, -2.6, 6, 3.4), team, { tone: 0.8 });
  // 관자놀이로 내려온 두 갈래 머리
  for (const [x, t] of [[30, 1], [69, 0.4]]) p.paint(curve([[x - 3, 25], [x + 3, 24], [x + 3.4, 36], [x + 1.4, 47], [x - 1.4, 50], [x - 3, 40]]), INK.leather, { tone: t, detail: lockLine });
}
function abdrahmanBody(p, team) {
  p.paint(curve([[33, 47], [63, 47], [69, 60], [71, 80], [26, 80], [28, 60]]), INK.snow, { tone: 0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.2) });
  p.paint(curve([[40, 47], [56, 47], [50, 62], [47, 62]]), INK.leaf, { tone: 0.5 }).paint(limb(39, 47, 1.6, 47, 63, 1.6), INK.bronze, { tone: 1 }).paint(limb(57, 47, 1.6, 50, 63, 1.6), INK.bronze, { tone: 0.8 });
  p.paint(limb(30, 71, 2.8, 68, 71, 2.8), team, { tone: 0.9 }).paint(ellipse(49, 71, 3.6, 3.6), INK.bronze, { tone: 1.1 });
}
function abdrahman(p, team) {
  p.paint(curve([[38, 38], [24, 41], [10, 51], [2, 64], [10, 64], [9, 72], [21, 69], [33, 62]]), INK.leaf, { tone: 0.1, detail: (x, y) => (Math.floor(x * 0.6 + y + 60) % 8 === 0 ? -1.1 : 0.2) });
  // 등 뒤로 세운 창과 거기 맨 터번
  p.paint(limb(18, 70, 1.7, 9, 8, 1.6), INK.leather, { tone: 0.8 }).paint(shape([[8, -4], [12, 4], [9, 10], [5, 4]], { round: 0.5 }), INK.steel, { tone: 1 });
  p.paint(curve([[9, 22], [2, 26], [-3, 38], [-1, 52], [5, 44], [12, 36]]), INK.leaf, { tone: 0.3, detail: dakhilWrap }).paint(curve([[11, 32], [15, 34], [17, 44], [12, 42]]), INK.cream, { tone: 0.9 }).paint(curve([[4, 18], [8, 13], [15, 14], [19, 22], [17, 32], [7, 33], [3, 26]]), INK.leaf, { tone: 0.9, detail: dakhilWrap });
  horse(p, team, INK.silver, { mane: INK.snow, cloth: INK.rome });
  // 노새의 긴 귀
  for (const [x, t] of [[84, 0.3], [89, 0.9]]) p.paint(curve([[x - 2.6, 42], [x - 4, 31], [x, 21], [x + 3.6, 31], [x + 2.4, 42]]), INK.silver, { tone: t }).paint(limb(x, 38, 1.1, x, 29, 0.7), INK.dawn, { tone: 0.2, edge: false });
  p.place(0.78, 3, 0);
  abdrahmanBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4.2), INK.snow, { tone: 0.8 }).paint(ellipse(51, 68, 5.8, 3.4), INK.leather, { tone: 0.8 });
  p.place(0.78, 3, 0);
  abdrahmanHead(p, team);
  p.place();
  // 앞으로 든 활
  p.paint(curve([[68, 14], [77, 22], [80, 38], [77, 54], [68, 62], [74, 51], [76, 38], [74, 25]]), INK.leather, { tone: 1 }).line(INK.cream, 4, 68.6, 15, 68.6, 61, 1);
  p.paint(limb(53, 43, 4.6, 71, 40, 3.8), INK.snow, { tone: 0.9 }).paint(ellipse(75, 39, 3.8, 3.6), INK.skin, { tone: 0.8 });
}

// ---- 라젠드라 1세: 층층이 좁아지는 금관과 검은 콧수염, 붉은 비단, 허리의 물항아리, 이마에 금장식을 한 큰 코끼리, 흰 양산, 던지는 긴 창
// 코끼리 위에서 몸소 싸운 일은 티루발랑가두 동판에 있다. 관과 옷은 촐라 때의 청동상에서 떠올린 게임용 각색이고, 깃발의 앉은 호랑이는 촐라의 문장이다.
function rajendraHead(p, team) {
  p.paint(curve([[29, 26], [22, 36], [22, 52], [32, 57], [39, 46], [38, 28]]), INK.hair, { tone: 0.4, detail: lockLine });
  p.paint(ellipse(49, 33, 18, 16.5), INK.skin, { tone: 0.8, contrast: 2.2 });
  for (const x of [47, 58]) p.dot(INK.black, 0, x, 32, 4, 6).dot(INK.cream, 4, x + 2, 33, 2, 2).line(INK.black, 1, x - 3, 28.6, x + 5, 27.4, 2.2);
  p.paint(curve([[42, 42], [49, 39.4], [55, 41], [62, 39.4], [70, 40], [73, 35], [71, 43], [63, 45], [55, 43.6], [48, 45], [41, 45.4], [37, 40]]), INK.hair, { tone: 0.4 }).line(INK.rome, 2, 52, 47.6, 59, 47.2, 1.4);
  for (const y of [21, 23.4]) p.line(INK.snow, 4, 50, y + 3, 59, y + 2.6, 1);
  p.paint(curve([[26, 27], [27, 16], [48, 11], [69, 15], [70, 25], [48, 22]]), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
  for (const [y, w] of [[10, 17], [4, 12.8], [-1, 8.6]]) p.paint(ellipse(48, y, w, 5.2), INK.bronze, { tone: 0.8 + (10 - y) * 0.03, detail: (x) => (Math.floor(x * 1.2) % 6 === 0 ? -1.3 : 0.3) }).paint(ellipse(48 + w * 0.3, y + 1, 1.8, 2), team, { tone: 0.8 });
  p.paint(ellipse(48, -6, 2.8, 3.4), INK.bronze, { tone: 1.4 }).paint(ellipse(56, 18, 4, 4.6), team, { tone: 1.2 }).paint(ellipse(33, 46, 3.8, 4.8), INK.bronze, { tone: 1.2 }).paint(ellipse(33, 46, 1.4, 2), team, { tone: 0.6 });
}
function rajendraBody(p, team) {
  p.paint(curve([[33, 46], [63, 46], [69, 58], [68, 78], [58, 81], [48, 78], [38, 81], [27, 78], [28, 58]]), INK.skin, { tone: 0.3 });
  p.paint(curve([[30, 64], [66, 64], [70, 79], [58, 82], [48, 79], [38, 82], [25, 79]]), team, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0.2) });
  p.paint(limb(36, 48, 4, 64, 66, 4), team, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? 1.3 : 0) }).paint(limb(29, 66, 3, 67, 66, 3), INK.bronze, { tone: 1.1 });
  for (let r = 0; r < 2; r += 1) for (let k = -4; k <= 4; k += 1) p.paint(ellipse(49 + k * 3.1, 54 + r * 5 - k * k * 0.42, 2, 2.2), r ? INK.water : INK.bronze, { tone: 1.3 });
  p.paint(ellipse(63, 71, 5, 5.4), INK.bronze, { tone: 0.8 }).paint(limb(61, 65, 2, 65, 65, 2), INK.bronze, { tone: 1.3 });
}
function rajendra(p, team) {
  p.paint(limb(15, 36, 1.4, 15, 6, 1.3), INK.bronze, { tone: 0.8 }).paint(curve([[1, 13], [4, 6], [10, 2], [20, 2], [26, 6], [29, 13], [15, 10]]), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(Math.atan2(y - 22, x - 15) * 7) % 2 ? -1 : 0.3) }).paint(ellipse(15, 1.6, 1.8, 2), INK.bronze, { tone: 1.3 });
  tusker(p, team, {
    crown: true, trunk: 'up', cloth: team,
    riders() {
      p.place(0.56, 8, 6);
      rajendraBody(p, team);
      rajendraHead(p, team);
      p.place();
    },
  });
  // 등 가마에 새긴 앉은 호랑이
  p.paint(ellipse(33, 52, 8, 7.4), INK.bronze, { tone: 1.1 }).paint(curve([[28, 56], [29, 50], [33, 47], [38, 49], [38, 56]]), INK.chola, { tone: 0.4 }).dot(INK.bronze, 4, 34, 50, 2, 1);
  // 두 엄니에 끼운 금테
  p.paint(limb(86, 58, 2.6, 88, 60, 2.6), INK.bronze, { tone: 1.4 });
  p.paint(limb(36, 42, 1.4, 90, 9, 1.2), INK.bamboo, { tone: 0.8 }).paint(shape([[97, 5], [91, 13], [86, 13], [88, 7]], { round: 0.6 }), INK.steel, { tone: 0.9 });
  arm(p.place(0.56, 8, 6), INK.skin, [62, 53], [82, 43]);
  p.place();
  p.recolor(bronzed);
}

// ---- 바인나웅: 금빛 머리 장식을 한 싸움 코끼리와 목에 앉은 몰이꾼, 공작 깃을 꽂은 뾰족한 투구, 네 손가락의 반지, 겹겹의 흰 양산, 치켜든 휜 칼
// 반지 네 개와 코끼리 결투는 하비가 옮긴 연대기에, 흰 양산은 버마 임금의 물건으로 널리 전한다. 생김새는 게임용 각색이다.
function peacockPlumes(p) {
  for (const [x, y, turn] of [[25, 3, -40], [33, -4, -20], [65, -5, 18], [73, 1, 38]]) p.paint(ellipse(x, y, 4, 12, turn), INK.leaf, { tone: 0.6, detail: (a, b) => (Math.floor(a + b * 1.4 + 90) % 4 === 0 ? -1.2 : 0.4) }).paint(ellipse(x + turn * 0.12, y - 6, 3, 3.6, turn), INK.bronze, { tone: 1.1 }).paint(ellipse(x + turn * 0.12, y - 6, 1.5, 1.9, turn), INK.water, { tone: 0.4, edge: false });
}
function bayinnaungHead(p, team) {
  peacockPlumes(p);
  face(p);
  p.paint(curve([[48, 41], [55, 38.6], [62, 40], [66, 43], [60, 42.4], [55, 41.4], [51, 44]]), INK.hair, { tone: 0.4, edge: false });
  spire(p, team, INK.bronze, 3, INK.leaf);
}
function bayinnaungBody(p, team) {
  p.paint(curve([[33, 47], [63, 47], [68, 58], [64, 70], [32, 70], [28, 58]]), team, { tone: 0.3, detail: scales });
  for (const side of [-1, 1]) for (const [k, ink] of [[1, team], [0, INK.bronze]]) p.paint(curve([[48 + side * 10, 47 + k * 4], [48 + side * 20, 45 + k * 4], [48 + side * 29, 40 + k * 4], [48 + side * 27, 53 + k * 4], [48 + side * 16, 57 + k * 4]]), ink, { tone: side < 0 ? 0.4 : 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.3) });
  p.paint(curve([[35, 47], [48, 53], [61, 47], [65, 51], [56, 59], [48, 61], [40, 59], [31, 51]]), INK.bronze, { tone: 1 }).paint(ellipse(48, 62, 5, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 62, 2.8, 2.8), INK.leaf, { tone: 1.2 });
}
function whiteUmbrella(p, x, y, height, size) {
  p.paint(limb(x, y, 1.4, x, y + height, 1.6), INK.bronze, { tone: 0.9 });
  for (const [dy, half] of [[17, 15], [8, 11], [0, 7]]) p.paint(curve([[x - half * size, y + (dy + 6) * size], [x - half * 0.6 * size, y + dy * size], [x, y + (dy - 3) * size], [x + half * 0.6 * size, y + dy * size], [x + half * size, y + (dy + 6) * size], [x, y + (dy + 4) * size]]), INK.snow, { tone: 0.8, detail: (a) => (Math.floor(a - x + 60) % 5 === 0 ? -1 : 0.3) }).paint(limb(x - half * size, y + (dy + 6) * size, 1.1, x + half * size, y + (dy + 6) * size, 1.1), INK.bronze, { tone: 1.1 });
  p.paint(ellipse(x, y - 4 * size, 1.8, 3), INK.bronze, { tone: 1.3 });
}
function bayinnaungFist(p, [x, y]) {
  p.paint(ellipse(x, y, 4.4, 4.2), INK.skin, { tone: 0.6 });
  for (const [dx, ink] of [[-3, INK.rome], [-1, INK.leaf], [1, INK.water], [3, INK.yellow]]) p.dot(ink, 3, x + dx, y - 1, 1, 2);
}
function bayinnaung(p, team) {
  whiteUmbrella(p, 10, 8, 30, 0.72);
  tusker(p, team, {
    crown: true, trunk: 'up', cloth: team,
    riders() {
      dha(p, 53, 30, 0.62);
      p.place(0.52, 7, 4);
      bayinnaungBody(p, team);
      bayinnaungHead(p, team);
      p.paint(limb(62, 53, 5.6, 84, 48, 4.6), team, { tone: 0.8, detail: scales });
      bayinnaungFist(p, [88, 47]);
      p.place();
    },
  });
  // 코끼리의 목에 앉은 몰이꾼
  p.place(0.3, 52, 11);
  p.paint(curve([[36, 47], [60, 47], [66, 74], [30, 74]]), INK.snow, { tone: 0.4 });
  face(p);
  p.paint(curve([[27, 28], [27, 17], [36, 9], [54, 8], [67, 14], [70, 25], [54, 22], [40, 26]]), INK.snow, { tone: 0.8 });
  p.paint(limb(62, 56, 5, 82, 62, 4), INK.skin, { tone: 0.5 });
  p.place();
  p.paint(curve([[24, 41], [38, 39], [52, 41], [52, 53], [38, 58], [24, 54]]), INK.bronze, { tone: 0.6, detail: flowered }).paint(ellipse(38, 48, 5, 5), INK.rome, { tone: 0.8 }).paint(ellipse(38, 48, 2.4, 2.4), INK.bronze, { tone: 1.4 });
  p.recolor(bronzed);
}

// 이에야스의 금빛 시다 잎 투구와 세 잎 무늬 부채
function ieyasuBust(p, team) {
  body(p,team,INK.black);
  arm(p,team,[36,54],[27,66]);
  face(p);
  p.paint(ellipse(48,22,21,13),INK.black,{tone:1});
  p.line(INK.bronze,3,29,27,70,27,3);
  for (const sign of [-1,1]) {
    p.line(INK.bronze,2,48,25,48+sign*26,4,3);
    for(let i=1;i<=5;i++) {
      const x=48+sign*i*4, y=25-i*3.3;
      p.line(INK.bronze,3,x,y,x+sign*2,y-7,2);
      p.line(INK.bronze,2,x,y,x+sign*8,y-1,2);
    }
  }
  p.line(INK.hair,1,48,41,61,41,2);
  p.paint(limb(75,70,2,79,38,2),INK.leather,{tone:1});
  p.paint(ellipse(79,37,12,14),INK.bronze,{tone:1});
  for (const [x,y] of [[79,32],[74,40],[84,40]]) p.paint(ellipse(x,y,3,3.5),team,{tone:1});
  arm(p,team,[61,54],[76,59]);
}
// ---- 셰르 샤: 끝자락을 어깨로 늘어뜨린 흰 터번과 검은 깃, 넓은 수염, 쪽빛 전포 위의 쇠가슴막이, 칼과 삽
// 날마다 흙벽을 쌓은 이야기는 기록에 있고 삽을 함께 든 모습과 옷은 게임용 각색이다.

const surFolds = (x, y) => { const t = y * 1.05 + Math.abs(x - 47) * 0.45; return ((t % 5) + 5) % 5 < 1.1 ? -1.5 : 0.2; };
function shershahHead(p) {
  p.paint(curve([[32, 24], [20, 33], [14, 48], [15, 65], [24, 63], [27, 46], [38, 33]]), INK.cream, { tone: 0.3, detail: plumeLine }).line(INK.bronze, 2, 15, 60, 25, 58, 2);
  face(p);
  beard(p, [[37, 41], [43, 45], [50, 44], [59, 45], [64, 40], [64, 50], [58, 58], [49, 60], [41, 55]]);
  p.paint(limb(49, 44, 1.6, 43, 47, 1.2), INK.hair, { tone: 0.9 }).paint(limb(57, 44, 1.6, 63, 46, 1.2), INK.hair, { tone: 0.9 });
  p.recolor(tanned);
  for (const [k, tone] of [[6, 0.4], [0, 1.1]]) p.paint(curve([[41, 9], [35, -4 + k], [22, -11 + k * 1.4], [9, -6 + k * 1.6], [20, -3 + k * 1.4], [31, 5 + k], [37, 13]]), INK.black, { tone, detail: plumeLine });
  p.paint(curve([[40, 10], [48, -4], [57, 9]]), INK.sur, { tone: 1.1 }).paint(ellipse(48, -4, 2, 2.4), INK.bronze, { tone: 1.2 });
  p.paint(curve([[26, 29], [23, 17], [33, 8], [48, 5], [63, 8], [71, 18], [71, 27], [57, 25], [41, 27]]), INK.snow, { tone: 0.7, detail: surFolds });
  p.paint(limb(28, 27, 1.8, 69, 25, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(56, 16, 3.8, 4.6), INK.bronze, { tone: 1 }).paint(ellipse(56, 16, 2.2, 3), INK.yellow, { tone: 1.2 });
}
function shershahBody(p, team) {
  p.paint(curve([[35, 48], [28, 62], [22, 81], [36, 84], [43, 64]]), team, { tone: 0.2, detail: plumeLine }).paint(curve([[60, 48], [68, 62], [74, 80], [61, 84], [55, 64]]), team, { tone: 0.6, detail: plumeLine }).line(INK.bronze, 3, 23, 80, 36, 82, 2).line(INK.bronze, 3, 61, 82, 73, 79, 2);
  body(p, team, INK.steel);
  p.paint(shape([[39, 48], [57, 48], [58, 61], [38, 61]], { round: 0.2 }), INK.steel, { tone: 0.9, detail: (x, y) => (Math.floor(x) === 48 || Math.floor(y) % 6 === 0 ? -1 : 0.3) }).line(INK.bronze, 3, 39, 48, 57, 48, 1.6).line(INK.bronze, 3, 38, 61, 58, 61, 1.6);
  p.paint(limb(33, 67, 3, 63, 67, 3), INK.rome, { tone: 0.6 }).paint(curve([[58, 67], [64, 69], [66, 82], [60, 81]]), INK.rome, { tone: 0.4, detail: plumeLine });
}
function shershah(p, team) {
  // 어깨에 걸친 삽
  p.paint(limb(17, 24, 2, 40, 80, 2), INK.leather, { tone: 0.8 }).paint(limb(36, 82, 1.8, 45, 78, 1.8), INK.leather, { tone: 0.9 });
  p.paint(shape([[3, 9], [19, 2], [24, 19], [18, 28], [8, 24]], { round: 0.3 }), INK.iron, { tone: 0.9, detail: (x, y) => (Math.abs(x - 6 - y * 0.45) < 1 ? 1.2 : 0) }).paint(curve([[3, 9], [19, 2], [20, 8], [13, 9], [6, 14]]), INK.leather, { tone: 0.5 });
  legs(p);
  shershahBody(p, team);
  shershahHead(p);
  // 가늘게 휜 칼
  p.paint(curve([[74, 57], [84, 38], [91, 18], [92, 2], [96, 18], [92, 38], [80, 59]]), INK.steel, { tone: 1.2 }).line(INK.steel, 1, 79, 52, 91, 24, 1);
  p.paint(limb(71, 55, 2, 82, 60, 2), INK.bronze, { tone: 1.2 }).paint(limb(75, 59, 2.2, 71, 69, 1.8), INK.leather, { tone: 0.6 });
  arm(p, team, [62, 53], [75, 62]);
  p.paint(limb(65, 57, 3.6, 72, 61, 3.4), INK.steel, { tone: 0.8 });
  arm(p, team, [35, 53], [29, 61]);
  p.recolor(tanned);
}

// ---- 이존욱: 흰 깃을 세운 검은 투구, 등에 진 갈대 한 짐, 노랫말을 적은 붉은 띠, 검은 갑옷과 금빛 겉옷, 검은 말
// 917년 양류에서 손수 갈대를 져다 해자를 메운 일은 『구오대사』 장종기에 있다. 옷과 말의 빛깔은 게임용 각색이다.

const reedStalk = (x, y) => (Math.floor(x * 1.1 + y * 0.2) % 3 === 0 ? -1.2 : 0.3);
function licunxuHead(p) {
  face(p);
  p.line(INK.hair, -1, 45, 29, 52, 29, 3).line(INK.hair, -1, 57, 29, 64, 29, 3);
  p.paint(limb(50, 43, 1.4, 44, 45, 0.9), INK.hair, { tone: 0.6 }).paint(limb(57, 43, 1.4, 63, 45, 0.9), INK.hair, { tone: 0.6 }).paint(curve([[51, 49], [58, 49], [55, 56]]), INK.hair, { tone: 0.6 });
  p.recolor(tanned);
  p.paint(curve([[30, 24], [21, 33], [18, 48], [26, 55], [37, 49], [37, 36], [41, 26]]), INK.black, { tone: 0.7, detail: scales });
  p.paint(curve([[45, 4], [38, -10], [24, -20], [12, -20], [20, -10], [32, 0], [40, 10]]), INK.snow, { tone: 1, detail: plumeLine }).line(INK.bronze, 2, 42, 4, 19, -17, 1.4);
  p.paint(curve([[26, 28], [27, 13], [37, 4], [49, 1], [61, 5], [69, 16], [70, 26], [48, 22]]), INK.black, { tone: 1.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(26, 27, 2.8, 70, 24, 2.8), INK.bronze, { tone: 1.2 }).paint(ellipse(58, 12, 4.6, 5.4), INK.bronze, { tone: 1.4 }).paint(ellipse(58, 12, 2, 2.6), INK.rome, { tone: 1.3 });
}
function licunxuBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), team, { tone: 0.5, detail: plumeLine }).paint(limb(27, 79, 2, 69, 79, 2), INK.bronze, { tone: 0.9 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.black, { tone: 1.1, detail: scales });
  p.paint(ellipse(41, 56, 5.4, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(56, 56, 5.4, 5), INK.bronze, { tone: 1.2 });
  p.paint(curve([[56, 45], [64, 46], [38, 72], [29, 71]]), INK.rome, { tone: 0.9 }); for (let k = 0; k < 4; k += 1) p.line(INK.yellow, 2, 56 - k * 6.4, 50 + k * 5.4, 52 - k * 6.4, 53 + k * 5.4, 1);
  p.paint(limb(32, 69, 2.6, 64, 69, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(48, 69, 3.8, 3.2), INK.bronze, { tone: 1.3 });
}
// 등에 진 갈대 다발
function reedLoad(p) {
  p.paint(curve([[12, 64], [6, 40], [0, 20], [6, 12], [14, 10], [22, 14], [30, 38], [34, 60], [24, 68]]), INK.bamboo, { tone: 0.8, detail: reedStalk });
  for (const [x, y] of [[1, 12], [6, 5], [12, 2], [18, 6], [23, 11]]) p.paint(ellipse(x, y + 4, 2.4, 6), INK.sand, { tone: 1.1, detail: plumeLine });
  for (const y of [32, 52]) p.paint(limb(5 + (y - 32) * 0.26, y + 2, 2, 28 + (y - 32) * 0.26, y - 3, 2), INK.leather, { tone: 0.9 });
}
function licunxu(p, team) {
  horse(p, team, INK.black, { mane: INK.hair, cloth: team });
  reedLoad(p);
  p.place(0.76, 4, 1);
  licunxuBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.8 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.9 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.76, 4, 3);
  licunxuHead(p);
  p.place();
  // 앞으로 겨눈 창
  p.paint(limb(44, 57, 1.8, 84, 42, 1.8), INK.leather, { tone: 1.1 }).paint(shape([[82, 39], [96, 36], [86, 45]], { round: 0.4 }), INK.steel, { tone: 1.4 }).paint(curve([[80, 43], [76, 49], [80, 57], [84, 49]]), INK.rome, { tone: 0.8, detail: plumeLine });
  p.paint(limb(38, 45, 4.6, 48, 53, 4), INK.black, { tone: 1.2, detail: scales }).paint(limb(48, 53, 3.8, 57, 52, 3.4), team, { tone: 0.8 }).paint(ellipse(60, 52, 4, 3.8), INK.tan, { tone: 0.8 });
}

// ---- 탁발도: 어깨까지 드리운 풀빛 바람막이 모자와 털테, 털 두른 목, 붕대를 감은 손, 겨드랑이에 낀 긴 창, 흰 발의 검은 말
// 화살을 맞고 손을 다치고도 다시 말에 오른 이야기는 『위서』 세조기 427년에 있다. 옷과 말의 빛깔은 게임용 각색이다.

const foxFur = (x, y) => (Math.floor(x * 0.9 + y * 0.7) % 3 === 0 ? -1.2 : Math.floor(x - y) % 4 === 0 ? 0.9 : 0.1);
function tuobataoHead(p) {
  p.paint(curve([[32, 18], [21, 27], [13, 43], [8, 63], [21, 69], [33, 62], [38, 42], [42, 26]]), INK.tuoba, { tone: 0.2, detail: plumeLine }).line(INK.bronze, 2, 9, 61, 21, 66, 2);
  face(p);
  p.line(INK.hair, -1, 45, 28, 52, 30, 3).line(INK.hair, -1, 57, 30, 64, 28, 3);
  p.paint(limb(50, 43, 1.2, 45, 44.4, 0.9), INK.hair, { tone: 0.6 }).paint(limb(57, 43, 1.2, 62, 44, 0.9), INK.hair, { tone: 0.6 });
  p.recolor(tanned);
  p.paint(curve([[27, 28], [25, 12], [34, 0], [48, -6], [62, 0], [70, 13], [70, 25], [48, 21]]), INK.tuoba, { tone: 0.9, detail: (x, y) => (Math.floor(x * 0.7 - y * 0.2) % 8 === 0 ? -0.9 : 0.1) });
  p.paint(limb(27, 26, 4.4, 70, 23, 4.4), INK.hide, { tone: 1.1, detail: foxFur });
  p.paint(ellipse(57, 11, 5, 5.4), INK.bronze, { tone: 1.3 }).paint(ellipse(57, 11, 2.4, 2.8), INK.rome, { tone: 1.2 });
}
function tuobataoBody(p, team) {
  p.paint(curve([[33, 63], [63, 63], [70, 80], [48, 83], [26, 80]]), team, { tone: 0.4, detail: plumeLine }).paint(limb(27, 79, 2, 69, 79, 2), INK.hide, { tone: 0.9 });
  p.paint(curve([[35, 47], [61, 47], [67, 58], [65, 71], [31, 71], [30, 57]]), INK.steel, { tone: 0.9, detail: scales });
  p.paint(limb(32, 68, 2.8, 64, 68, 2.8), INK.leather, { tone: 0.8 }).paint(ellipse(48, 68, 4, 3.4), INK.bronze, { tone: 1.3 });
  p.paint(curve([[29, 49], [38, 43], [48, 48], [60, 43], [67, 49], [59, 56], [48, 54], [36, 57]]), INK.hide, { tone: 0.9, detail: foxFur });
}
function tuobatao(p, team) {
  horse(p, team, INK.black, { mane: INK.hair, socks: INK.snow, cloth: team });
  p.paint(curve([[36, 46], [25, 48], [12, 55], [3, 67], [13, 70], [24, 66], [36, 68]]), team, { tone: 0.3, detail: plumeLine }).line(INK.hide, 3, 4, 67, 23, 66, 3);
  // 뒤에서 앞으로 길게 뻗은 창
  p.paint(limb(6, 62, 1.8, 84, 37, 1.8), INK.leather, { tone: 0.9 });
  p.place(0.76, 4, 1);
  tuobataoBody(p, team);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), team, { tone: 0.8 }).paint(limb(47, 61, 3.8, 50, 66, 3.6), INK.leather, { tone: 0.9 }).paint(ellipse(52, 68, 5.6, 3.2), INK.leather, { tone: 0.9 });
  p.place(0.76, 4, 3);
  tuobataoHead(p);
  p.place();
  p.paint(limb(52, 56, 1.8, 84, 37, 1.8), INK.leather, { tone: 1.1 }).paint(shape([[82, 34], [95, 30], [86, 40]], { round: 0.4 }), INK.steel, { tone: 1.4 }).paint(curve([[80, 38], [76, 44], [80, 52], [84, 44]]), INK.rome, { tone: 0.8, detail: plumeLine });
  p.paint(limb(38, 45, 4.6, 48, 53, 4), INK.steel, { tone: 1, detail: scales }).paint(limb(48, 53, 3.8, 57, 51, 3.4), team, { tone: 0.8 });
  // 화살에 다친 손을 감은 흰 천
  p.paint(ellipse(60, 51, 4.6, 4.2), INK.snow, { tone: 1 }).line(INK.stone, 1, 57, 49, 63, 50, 1).line(INK.stone, 1, 57, 52, 63, 53, 1).paint(ellipse(61, 51, 1.4, 1.2), INK.rome, { tone: 0.6 });
}

export const HEROES = {
  ieyasu: {
    draw(p,team) { legs(p); ieyasuBust(p,team); },
    bust: ieyasuBust,
    flag: { ink: INK.tokugawa, edge: INK.bronze, dots: INK.cream, mark: ['....###....','...#####...','...#####...','....###....','.....#.....','.###.#.###.','#####.#####','#####.#####','.###...###.','...........','...........'] },
  },
  bayinnaung: {
    draw: bayinnaung,
    bust(p, team) {
      whiteUmbrella(p, 16, 2, 70, 0.9);
      bayinnaungBody(p, team);
      bayinnaungHead(p, team);
      dha(p, 78, 52, 0.9);
      p.paint(limb(62, 53, 5.8, 74, 53, 4.8), team, { tone: 0.8, detail: scales });
      bayinnaungFist(p, [78, 50]);
      p.recolor(bronzed);
    },
    // 페구를 세운 자리에 내려앉았다는 금빛 오리 힌타
    flag: { ink: INK.taungoo, edge: INK.bronze, dots: INK.bronze, mark: ['..###....', '.####....', '###.#....', '..###....', '...##...#', '...##..##', '..#######', '.#######.', '.######..', '..####...', '..#..#...'] },
  },
  charlemagne: {
    draw: charlemagne,
    bust(p, team) {
      charlemagneBody(p, team);
      charlemagneHead(p, team);
    },
    // 카롤루스의 이름을 십자로 모은 서명. 문서마다 그가 가운데 획만 그어 완성했다.
    flag: { ink: INK.karling, edge: INK.bronze, mark: ['...##....', '...#.#...', '...##....', '...#.#...', '#.#.#.##.', '##.#.##..', '#.#.#..#.', '....#.##.', '...#.....', '...#.....', '...###...'] },
  },
  chandragupta: {
    draw: chandragupta,
    bust(p, team) {
      moonBody(p, team);
      moonHead(p, team);
    },
    // 마우리아의 은화에 찍힌, 세 봉우리 위에 뜬 초승달
    flag: { ink: INK.maurya, edge: INK.bronze, mark: ['..#...#..', '..##.##..', '...###...', '.........', '...###...', '..#...#..', '..#...#..', '.###.###.', '#...#...#', '#...#...#', '#########'] },
  },
  ganggamchan: {
    draw: ganggamchan,
    bust(p, team) {
      gangRobe(p, team);
      gangHead(p);
    },
    // 떨어지는 별
    flag: { ink: INK.night, edge: INK.bronze, dots: INK.yellow, mark: ['....#....', '....#....', '...###...', '#########', '..#####..', '...###...', '..##.##..', '..#...#..', '.........', '#..#..#..', '.#..#..#.'] },
  },
  eulji: {
    draw: eulji,
    bust(p, team) {
      euljiRobe(p, team);
      euljiHead(p);
    },
    // 살수의 물결
    flag: { ink: INK.night, edge: INK.goguryeo, dots: INK.snow, mark: ['.##...##.', '#..#.#..#', '....#....', '.........', '.##...##.', '#..#.#..#', '....#....', '.........', '.##...##.', '#..#.#..#', '....#....'] },
  },
  gyebaek: {
    draw: gyebaek,
    bust(p, team) {
      gyebaekBody(p, team);
      gyebaekHead(p, team);
    },
    // 백제 기와의 연꽃 무늬
    flag: { ink: INK.black, edge: INK.baekje, dots: INK.baekje, mark: ['...###...', '.#.###.#.', '###.#.###', '####.####', '.##...##.', '#...#...#', '.##...##.', '####.####', '###.#.###', '.#.###.#.', '...###...'] },
  },
  gimyusin: {
    draw: gimyusin,
    bust(p, team) {
      gimyusinBody(p, team);
      gimyusinHead(p, team);
    },
    // 등에 있었다는 일곱 별. 북두칠성
    flag: { ink: INK.silla, edge: INK.bronze, dots: INK.snow, mark: ['##.......', '##..##...', '....##...', '.......##', '.......##', '.........', '......##.', '##....##.', '##.......', '.##..##..', '.##..##..'] },
  },
  scipio: {
    draw: scipio,
    bust(p, team) {
      scipioBody(p, team);
      scipioHead(p);
    },
    // 전쟁의 두 벼락
    flag: { ink: INK.snow, edge: INK.rome, dots: INK.rome, mark: ['..##..##.', '..##..##.', '.##..##..', '.##..##..', '####.####', '..##...##', '..#...#..', '.##..##..', '.#...#...', '##..##...', '#...#....'] },
  },
  richard: {
    draw: richard,
    bust(p, team) {
      richardBody(p, team);
      richardHead(p, team);
    },
    // 붉은 바탕에 걸어가는 금사자 셋
    flag: { ink: INK.angevin, edge: INK.bronze, dots: INK.bronze, mark: ['#....###.', '.#######.', '..#.#.#..', '.........', '#....###.', '.#######.', '..#.#.#..', '.........', '#....###.', '.#######.', '..#.#.#..'] },
  },
  nelson: {
    draw: nelson,
    bust(p, team) {
      nelsonBody(p, team);
      nelsonHead(p);
      nelsonSword(p, 75, 52);
      arm(p, INK.night, [62, 53], [75, 55]);
    },
    // 제독의 흰 바탕에 붉은 성 조지 십자
    flag: { ink: INK.snow, edge: INK.bronze, dots: INK.rome, mark: ['....#....', '....#....', '....#....', '....#....', '....#....', '#########', '....#....', '....#....', '....#....', '....#....', '....#....'] },
  },
  thutmose: {
    draw: thutmose,
    bust(p, team) {
      thutmoseBody(p, team);
      thutmoseHead(p);
      thutmoseBow(p, [80, 50]);
    },
    // 푸른 바탕에 해를 인 금빛 매
    flag: { ink: INK.kemet, edge: INK.bronze, dots: INK.rome, mark: ['..###....', '..###....', '...##....', '..####...', '..#####..', '..######.', '..######.', '...#####.', '....#####', '...#.#.##', '..##.##..'] },
  },
  lakshmibai: {
    draw: lakshmibai,
    bust(p, team) {
      damodar(p, 17, 44, 0.86);
      lakshmibaiBody(p, team);
      p.paint(curve([[8, 56], [24, 60], [36, 56], [36, 61], [24, 66], [8, 63]]), INK.yellow, { tone: 0.5 });
      lakshmibaiHead(p);
      tulwar(p, [[76, 50], [86, 38], [91, 22], [89, 8], [96, 22], [95, 40], [81, 55]], [73, 49], [82, 57]);
      arm(p, INK.rome, [60, 53], [76, 55]);
    },
    // 흰 탑에 걸렸다는 붉은 깃발. 두 자루의 칼을 엇갈려 놓았다
    flag: { ink: INK.rome, edge: INK.bronze, dots: INK.snow, mark: ['#.......#', '##.....##', '##.....##', '.##...##.', '..##.##..', '...###...', '...###...', '..##.##..', '####.####', '.##...##.', '##.....##'] },
  },
  wellington: {
    draw: wellington,
    bust(p, team) {
      wellingtonBody(p, team);
      wellingtonHead(p);
      arm(p, INK.qin, [61, 53], [74, 47]);
      spyglass(p, 74, 45);
    },
    // 붉은 바탕에 흰 십자와 점 넷을 둔 깃발
    flag: { ink: INK.britain, edge: INK.bronze, dots: INK.snow, mark: ['....#....', '....#....', '.#..#..#.', '....#....', '....#....', '#########', '....#....', '....#....', '.#..#..#.', '....#....', '....#....'] },
  },
  washington: {
    draw: washington,
    bust(p, team) {
      washingtonBody(p, team);
      washingtonHead(p);
      arm(p, team, [61, 53], [78, 36]);
      heldHat(p, 83, 24);
    },
    // 총사령관의 푸른 깃발과 흰 별 열셋
    flag: { ink: INK.continental, edge: INK.snow, dots: INK.snow, mark: ['....#....', '.#.....#.', '....#....', '#..#.#..#', '.........', '..#...#..', '.........', '#..#.#..#', '.........', '.#.....#.', '.........'] },
  },
  nobunaga: {
    draw: nobunaga,
    bust(p, team) {
      nobunagaBody(p, team);
      nobunagaHead(p);
    },
    // 가운데 네모 구멍이 뚫린 영락통보
    flag: { ink: INK.yellow, edge: INK.black, mark: ['..#####..', '.#.....#.', '#...#...#', '#..###..#', '#.#...#.#', '#.#...#.#', '#.#...#.#', '#..###..#', '#...#...#', '.#.....#.', '..#####..'] },
  },
  jeanne: {
    draw: jeanne,
    bust(p, team) {
      jeanneBody(p, team);
      jeanneHead(p);
    },
    // 흰 바탕의 백합
    flag: { ink: INK.snow, edge: INK.valois, mark: ['....#....', '...###...', '...###...', '.#.###.#.', '##.###.##', '##.###.##', '.#######.', '...###...', '.#######.', '...###...', '..#.#.#..'] },
  },
  lishimin: {
    draw: lishimin,
    bust(p, team) {
      lishiminBody(p, team);
      lishiminHead(p);
    },
    // 唐
    flag: { ink: INK.black, edge: INK.yellow, mark: ['....#....', '.########', '.#..#....', '.#.#####.', '.########', '.#.#####.', '.#..#....', '.#.......', '.#.#####.', '#..#...#.', '#..#####.'] },
  },
  liubei: {
    draw: liubei,
    bust(p, team) {
      liubeiBody(p, team);
      liubeiHead(p);
    },
    // 劉
    flag: { ink: INK.leaf, edge: INK.yellow, mark: ['..#.....#', '#.#.#.#.#', '#.###.#.#', '#.#.#.#.#', '.#...##.#', '..#...#.#', '.###..#.#', '..#...#.#', '#.#.#...#', '..#.....#', '#####..##'] },
  },
  gwanggaeto: {
    draw: gwanggaeto,
    bust(p, team) {
      gwanggaetoBody(p, team);
      gwanggaetoHead(p, team);
    },
    // 해 속에 산다는 세 발 까마귀
    flag: { ink: INK.goguryeo, edge: INK.bronze, mark: ['..#......', '.##......', '###...##.', '.##.####.', '.#######.', '########.', '.######..', '..####...', '..#.#.#..', '..#.#.#..', '.##.#.##.'] },
  },
  hanxin: {
    draw: hanxin,
    bust(p, team) {
      hanxinBody(p, team);
      hanxinHead(p, team);
    },
    // 이름의 信. 사람 곁에 말이 있는 모양
    flag: { ink: INK.rome, edge: INK.bronze, mark: ['..#...#..', '..#.#####', '.##......', '.#...###.', '##.......', '.#...###.', '.#.......', '.#..#####', '.#..#...#', '.#..#...#', '.#..#####'] },
  },
  zhugeliang: {
    draw: zhugeliang,
    bust(p, team) {
      zhugeliangRobe(p, team);
      zhugeliangHead(p);
      zhugeliangFan(p, 76, 46, 0.7, 14);
    },
    // 諸葛의 葛. 풀 아래 해가 뜬 모양
    flag: { ink: INK.water, edge: INK.snow, mark: ['..#...#..', '#########', '..#...#..', '.#######.', '.#.....#.', '.#######.', '.#######.', '.#.......', '.#######.', '.#..#..#.', '.####..#.'] },
  },
  guanyiwu: {
    draw: guanyiwu,
    bust(p, team) {
      guanyiwuRobe(p, team);
      guanyiwuHead(p, team);
    },
    // 管
    flag: { ink: INK.water, edge: INK.qiguo, mark: ['.#...#...', '.###.####', '#.#.#..#.', '#########', '#.......#', '..#####..', '..#...#..', '..#####..', '..######.', '..#....#.', '..######.'] },
  },
  cyrus: {
    draw: cyrus,
    bust(p, team) {
      cyrusBody(p, team);
      cyrusHead(p, team);
    },
    // 날개를 편 금빛 독수리. 크세노폰이 적은 키루스의 깃발이다.
    flag: { ink: INK.persia, edge: INK.bronze, mark: ['....##...', '....###..', '##..##..#', '###.##.##', '#########', '.#######.', '..#####..', '...###...', '...###...', '..#####..', '..#.#.#..'] },
  },
  guanyu: {
    draw: guanyu,
    bust(p, team) {
      guanyuBody(p, team);
      guanyuHead(p);
    },
    // 關
    flag: { ink: INK.leaf, edge: INK.rome, mark: ['###...###', '#.#...#.#', '###...###', '#.#...#.#', '###...###', '#.#.#.#.#', '#.##.##.#', '#..#.#..#', '#.##.##.#', '#..#.#..#', '#.#..#.##'] },
  },
  caocao: {
    draw: caocao,
    bust(p, team) {
      caocaoBody(p, team);
      caocaoHead(p, team);
    },
    // 曹
    flag: { ink: INK.wei, edge: INK.rome, mark: ['..#...#..', '#########', '..#...#..', '.#######.', '.#.#.#.#.', '.#######.', '.........', '..#####..', '..#...#..', '..#####..', '..#####..'] },
  },
  liubang: {
    draw: liubang,
    bust(p, team) {
      liubangRobe(p, team);
      liubangHead(p);
    },
    // 漢
    flag: { ink: INK.rome, edge: INK.bronze, mark: ['#..#.#...', '.#######.', '...#.#...', '#..#####.', '.#.#.#.#.', '...#####.', '....#....', '.#######.', '#...#....', '#..#.#...', '#.#...##.'] },
  },
  xiangyu: {
    draw: xiangyu,
    bust(p, team) {
      xiangyuBody(p, team);
      xiangyuHead(p);
    },
    // 楚
    flag: { ink: INK.qi, edge: INK.black, mark: ['..#...#..', '#########', '.###.###.', '#.#.#.#.#', '..#...#..', '#########', '#...#...#', '....####.', '.#..#....', '.##.#....', '#..######'] },
  },
  hannibal: {
    draw: hannibal,
    bust(p, team) {
      hannibalBody(p, team);
      hannibalHead(p, team);
    },
    // 카르타고 동전에 새긴 야자나무
    flag: { ink: INK.cream, edge: INK.carthage, mark: ['..##.##..', '.#######.', '##.###.##', '#.#####.#', '..#.#.#..', '.#..#..#.', '....#....', '....#....', '....#....', '...###...', '.#######.'] },
  },
  yisunsin: {
    draw: yisunsin,
    bust(p, team) {
      yisunsinBody(p, team);
      yisunsinHead(p, team);
    },
    // 帥
    flag: { ink: INK.bamboo, edge: INK.rome, mark: ['..#...#..', '.####.#..', '.#..#####', '.####.#.#', '.#..#.#.#', '.####.#.#', '.#..#.#.#', '.#..#.#.#', '.####.#.#', '.#..#.#.#', '......#..'] },
  },
  genghis: {
    draw: genghis,
    bust(p, team) {
      genghisBody(p, team);
      genghisHead(p);
    },
    // 말총 술을 늘어뜨린 흰 깃발
    flag: { ink: INK.snow, edge: INK.mongol, mark: ['....#....', '...###...', '....#....', '.#######.', '#########', '#.#.#.#.#', '#.#.#.#.#', '#.#.#.#.#', '..#.#.#..', '....#....', '....#....'] },
  },
  alexander: {
    draw: alexanderHorse,
    bust(p, team) {
      alexanderBody(p, team);
      alexanderHead(p);
    },
    // 베르기나의 별
    flag: { ink: INK.macedon, edge: INK.bronze, mark: ['....#....', '#...#...#', '.#..#..#.', '..#.#.#..', '...###...', '#########', '...###...', '..#.#.#..', '.#..#..#.', '#...#...#', '....#....'] },
  },
  caesar: {
    draw: caesar,
    bust(p, team) {
      caesarBody(p, team);
      caesarHead(p);
    },
    // 군단의 독수리
    flag: { ink: INK.rome, edge: INK.bronze, mark: ['#.......#', '##..#..##', '###.##.##', '#########', '.#######.', '..#####..', '...###...', '..#.#.#..', '.#######.', '....#....', '....#....'] },
  },
  yiseonggye: {
    draw: yiseonggye,
    bust(p, team) {
      yiseonggyeBody(p, team);
      yiseonggyeHead(p);
    },
    // 李
    flag: { ink: INK.royal, edge: INK.goryeo, mark: ['....#....', '#########', '...###...', '..#.#.#..', '##..#..##', '.#######.', '.....##..', '....#....', '#########', '....#....', '..##.....'] },
  },
  vercingetorix: {
    draw: vercingetorix,
    bust(p, team) {
      vercingetorixBody(p, team);
      vercingetorixHead(p);
    },
    // 멧돼지 군기
    flag: { ink: INK.gaul, edge: INK.bronze, mark: ['.........', '..#.#.#..', '.#######.', '#########', '########.', '#######.#', '.######..', '.##..##..', '.##..##..', '.#....#..', '.........'] },
  },
  gyeonhwon: {
    draw: gyeonhwon,
    bust(p, team) {
      gyeonhwonBody(p, team);
      gyeonhwonHead(p);
    },
    // 百
    flag: { ink: INK.hubaekje, edge: INK.bronze, mark: ['#########', '#########', '....#....', '...##....', '.#######.', '.##...##.', '.##...##.', '.#######.', '.##...##.', '.##...##.', '.#######.'] },
  },
  wanggeon: {
    draw: wanggeon,
    bust(p, team) {
      wanggeonBody(p, team);
      wanggeonHead(p, team);
    },
    // 王
    flag: { ink: INK.goryeo, edge: INK.bronze, mark: ['.........', '#########', '#########', '....#....', '....#....', '.#######.', '....#....', '....#....', '#########', '#########', '.........'] },
  },
  saladin: {
    draw: saladin,
    bust(p, team) {
      saladinBody(p, team);
      saladinHead(p, team);
    },
    // 노란 바탕의 독수리. 카이로 성벽에 새겨진 독수리를 본떴다.
    flag: { ink: INK.yellow, edge: INK.ayyubid, mark: ['...##....', '..####...', '....##...', '#..###..#', '##.###.##', '#########', '#########', '##.###.##', '...###...', '..#####..', '.#.#.#.#.'] },
  },
  napoleon: {
    draw: napoleon,
    bust(p, team) {
      napoleonBody(p, team);
      greatcoat(p);
      napoleonHead(p);
      p.paint(limb(63, 54, 5.6, 64, 63, 5), INK.hide, { tone: 1 }).paint(limb(64, 63, 5, 54, 60, 4), INK.hide, { tone: 1.2 }).paint(ellipse(52, 59.5, 3, 3.2), INK.skin, { tone: 0.8 });
    },
    flag: { ink: INK.france, edge: INK.bronze, mark: ['#.#.#.#.#', '.#######.', '.........', '##.....##', '###....##', '####...##', '##.##..##', '##..##.##', '##...####', '##....###', '##.....##'] },
  },
  bolivar: {
    draw: bolivar,
    bust(p, team) {
      p.paint(curve([[34, 47], [18, 42], [4, 46], [-4, 58], [8, 70], [30, 70], [40, 56]]), INK.rome, { tone: -0.1, detail: (x, y) => (Math.floor(x * 0.5 + y) % 9 === 0 ? -1 : 0.1) });
      bolivarBody(p, team);
      bolivarHead(p);
      p.paint(curve([[82, 36], [90, 20], [92, 4], [88, -8], [97, 4], [97, 22], [88, 39]]), INK.steel, { tone: 1.2 }).paint(limb(79, 36, 2, 91, 41, 2), INK.bronze, { tone: 1.2 });
      p.paint(limb(63, 52, 5.6, 75, 53, 5), team, { tone: 0.5 }).paint(limb(75, 53, 5, 82, 44, 4.2), team, { tone: 0.7 }).paint(ellipse(84, 41, 3.8, 3.8), INK.skin, { tone: 0.6 });
    },
    // 노랑·파랑·빨강의 가로 띠와 별. 미란다가 처음 단 빛깔이다.
    flag: { ink: INK.yellow, edge: INK.rome, dots: INK.pompey, mark: ['.........', '.........', '.........', '#########', '#########', '#.#.#.#.#', '#########', '#########', '.........', '.........', '.........'] },
  },
  suleiman: {
    draw: suleiman,
    bust(p, team) {
      suleimanBody(p, team);
      suleimanHead(p, team);
    },
    // 붉은 비단에 초승달과 별. 원정에 들고 다닌 깃발의 빛깔을 땄고 무늬는 게임에서 다듬었다.
    flag: { ink: INK.osman, edge: INK.bronze, mark: ['.........', '..####...', '.###.....', '###...#..', '##...###.', '##..#####', '##...###.', '###...#..', '.###.....', '..####...', '.........'] },
  },
  belisarius: {
    draw: belisarius,
    bust(p, team) {
      belisariusBody(p, team);
      belisariusHead(p, team);
    },
    // 자주색 바탕에 그리스도의 첫 두 글자를 겹친 금빛 표. 동로마 군대의 깃발에 쓰던 무늬다.
    flag: { ink: INK.byzantium, edge: INK.bronze, mark: ['....##...', '....#.#..', '#...#.#.#', '.#..##.#.', '..#.#.#..', '...###...', '..#.#.#..', '.#..#..#.', '#...#...#', '....#....', '....#....'] },
  },
  timur: {
    draw: timur,
    bust(p, team) {
      timurBody(p, team);
      timurHead(p, team);
    },
    // 세 개의 동그라미. 사마르칸트에 다녀온 클라비호가 티무르의 표시라고 적었다.
    flag: { ink: INK.timur, edge: INK.bronze, dots: INK.snow, mark: ['...###...', '...###...', '...###...', '.........', '.........', '.........', '###...###', '###...###', '###...###', '.........', '.........'] },
  },
  tranhungdao: {
    draw: tranhungdao,
    bust(p, team) {
      tranhungdaoBody(p, team);
      tranhungdaoHead(p, team, true);
    },
    // 물결 위로 솟은 말뚝 세 개. 바익당강의 썰물을 뜻한다.
    flag: { ink: INK.daiviet, edge: INK.rome, mark: ['....#....', '#...#...#', '#...#...#', '##..#..##', '.#..#..#.', '.#..#..#.', '.#..#..#.', '.........', '#..##..##', '.##..##..', '.........'] },
  },
  zhuyuanzhang: {
    draw: zhuyuanzhang,
    bust(p, team) {
      zhuyuanzhangBody(p, team);
      zhuyuanzhangHead(p, team);
    },
    // 해와 달. 둘을 합하면 나라 이름 明이 된다.
    flag: { ink: INK.ming, edge: INK.bronze, mark: ['####.####', '#..#.#..#', '#..#.#..#', '####.####', '#..#.#..#', '#..#.#..#', '####.####', '.....#..#', '.....#..#', '....#...#', '....#..##'] },
  },
  sundiata: {
    draw: sundiata,
    bust(p, team) {
      sundiataBody(p, team);
      sundiataHead(p);
      p.recolor(deep);
    },
    // 갈기를 세운 사자의 얼굴. ‘자타’는 사자라는 뜻이다.
    flag: { ink: INK.mali, edge: INK.rome, mark: ['#.#.#.#.#', '.#######.', '##.....##', '.#.#.#.#.', '##.....##', '.#..#..#.', '##.###.##', '.##.#.##.', '#.#####.#', '..#.#.#..'] },
  },
  shapur: {
    draw: shapur,
    bust(p, team) {
      shapurBody(p, team);
      shapurHead(p, team);
    },
    // 은화에 새긴, 성벽 모양의 관과 그 위의 둥근 공
    flag: { ink: INK.sasan, edge: INK.bronze, mark: ['...###...', '..#####..', '..#####..', '...###...', '#..#.#..#', '##.###.##', '#########', '#.#.#.#.#', '#########', '.........', '#########'] },
  },
  huoqubing: {
    draw: huoqubing,
    bust(p, team) {
      huoScarf(p);
      huoqubingBody(p, team);
      huoCollar(p);
      huoqubingHead(p);
    },
    // 관군후의 으뜸 관(冠)을 줄인 글자
    flag: { ink: INK.black, edge: INK.rome, mark: ['.........', '#########', '#.......#', '..#####..', '.........', '.#######.', '...#.#...', '...#.#...', '..#..#...', '.#...#..#', '#.....##.'] },
  },
  liuyu: {
    draw: liuyu,
    bust(p, team) {
      liuyuBody(p, team);
      liuyuHead(p);
    },
    // 그가 세운 나라 이름 송(宋)
    flag: { ink: INK.beifu, edge: INK.rome, mark: ['....#....', '#########', '#...#...#', '....#....', '.#######.', '....#....', '...###...', '..#.#.#..', '.#..#..#.', '#...#...#', '....#....'] },
  },
  xiuge: {
    draw: xiuge,
    bust(p, team) {
      xiugeBody(p, team);
      xiugeHead(p);
    },
    // 한 사람이 두 개씩 든 횃불
    flag: { ink: INK.black, edge: INK.snow, mark: ['.#.....#.', '.##...##.', '##.....##', '###...###', '.#.....#.', '##.....##', '.#.....#.', '..#...#..', '...#.#...', '....#....', '...#.#...'] },
  },
  sobieski: {
    draw: sobieski,
    bust(p, team) {
      sobieskiWing(p);
      sobieskiBody(p, team);
      sobieskiHead(p);
      sobieskiSabre(p, [76, 48], 0.9);
      p.paint(limb(63, 53, 6.4, 72, 51, 5.4), INK.water, { tone: 1.2 }).paint(ellipse(76, 48.6, 4.2, 4.2), INK.pale, { tone: 0.6 });
    },
    // 진홍 바탕에 둥근 방패. 소비에스키 집안의 문장 야니나를 본떴다.
    flag: { ink: INK.rzecz, edge: INK.yellow, dots: INK.yellow, mark: ['.#######.', '#########', '##.....##', '##.....##', '##.....##', '##.....##', '##.....##', '.##...##.', '.###.###.', '..#####..', '....#....'] },
  },
  gustav: {
    draw: gustav,
    bust(p, team) {
      gustavBody(p, team);
      gustavHead(p);
      gustavRapier(p, [77, 44], [90, 4]);
      p.paint(limb(62, 53, 6, 71, 48, 5), INK.sand, { tone: 0.8 }).paint(limb(70, 49, 5, 74, 47, 4.6), INK.snow, { tone: 0.9 }).paint(ellipse(77, 45, 4, 4), INK.leather, { tone: 0.9 });
    },
    // 푸른 바탕에 금빛 십자. 스웨덴 배가 달던 깃발을 본떴다.
    flag: { ink: INK.night, edge: INK.yellow, dots: INK.yellow, mark: ['..##.....', '..##.....', '..##.....', '..##.....', '#########', '#########', '..##.....', '..##.....', '..##.....', '..##.....', '..##.....'] },
  },
  baibars: {
    draw: baibars,
    bust(p, team) {
      baibarsBody(p, team);
      baibarsHead(p);
      baibarsCrossbow(p, 82, 50);
      p.paint(limb(62, 54, 6, 72, 55, 5), team, { tone: 0.8 }).paint(ellipse(74, 53, 4.4, 4), INK.tan, { tone: 0.6 });
    },
    // 노란 바탕에 걸어가는 사자. 그가 지은 다리와 성에 새긴 무늬를 본떴다.
    flag: { ink: INK.bahri, edge: INK.rome, dots: INK.rome, mark: ['.##......', '#..#.....', '...#..##.', '..##.####', '.########', '.######.#', '.#######.', '.##..##..', '.#.#.#.#.', '##.##.##.', '.........'] },
  },
  charles5: {
    draw: charles5,
    bust(p, team) {
      charles5Body(p, team);
      charles5Head(p);
      charles5Spear(p, [40, 78], [84, 16]);
      p.paint(limb(62, 53, 6, 70, 46, 5), INK.steel, { tone: 0.9 }).paint(ellipse(70, 42, 4.2, 4), INK.steel, { tone: 0.6 });
    },
    // 가지를 친 붉은 빗금 십자. 할머니의 집안 부르고뉴에서 물려받았다.
    flag: { ink: INK.snow, edge: INK.bronze, dots: INK.rome, mark: ['##.....##', '###...###', '.#.#.##.#', '..#####..', '.#.###...', '...###.#.', '..#####..', '#.##.#.#.', '###...###', '##.....##', '.........'] },
  },
  itzcoatl: {
    draw: itzcoatl,
    bust(p, team) {
      itzcoatlBody(p, team);
      itzcoatlHead(p, team);
      p.recolor(weathered);
    },
    // 등에 흑요석 날이 돋은 뱀. 이름을 적을 때 쓰던 그림이다.
    flag: { ink: INK.mexica, edge: INK.rome, mark: ['.....###.', '#...##.##', '##..#####', '.##.##...', '#.##.##..', '##.##..#.', '.##.##.##', '..#..##..', '#.##..###', '##.##.##.', '.######..'] },
  },
  krishnadevaraya: {
    draw: krishnadevaraya,
    bust(p, team) {
      krishnadevarayaBody(p, team);
      krishnadevarayaHead(p, team);
    },
    // 해와 달 아래의 멧돼지와 칼
    flag: { ink: INK.vijaya, edge: INK.rome, mark: ['.#.....##', '###...##.', '.#.....##', '......#..', '..###.#..', '.#######.', '#######.#', '.#####...', '.#.#.#...', '.........', '#########'] },
  },
  abumuslim: {
    draw: abumuslim,
    bust(p, team) {
      abumuslimBody(p, team);
      abumuslimHead(p, team);
      p.paint(limb(61, 51, 5.8, 72, 47, 4.8), INK.black, { tone: 1.6 }).paint(limb(72, 47, 3.4, 81, 39, 2.6), INK.tan, { tone: 0.7 });
    },
    flag: { ink: INK.black, edge: INK.silver, mark: ['.........', '..#...#..', '.##.#.##.', '##..#..##', '#..###..#', '#.#.#.#.#', '#..###..#', '##..#..##', '.##.#.##.', '..#...#..', '.........'] },
  },
  surena: {
    draw: surena,
    bust(p, team) {
      surenaBody(p, team);
      surenaHead(p);
    },
    // 시위를 당긴 활과 끝없이 이어지는 화살
    flag: { ink: INK.parthia, edge: INK.bronze, mark: ['....#....', '...###...', '..#.#.#..', '....#....', '.#######.', '##..#..##', '#...#...#', '.#..#..#.', '..#.#.#..', '...###...', '....#....'] },
  },
  yangsu: {
    draw: yangsu,
    bust(p, team) {
      yangsuBody(p, team);
      yangsuHead(p, team);
    },
    // 강을 내려가는 다락 다섯 층의 큰 배
    flag: { ink: INK.sui, edge: INK.bronze, mark: ['....#....', '....###..', '....#....', '...###...', '..#.#.#..', '..#####..', '.#.#.#.#.', '.#######.', '#.#.#.#.#', '#########', '.#######.'] },
  },
  aguda: {
    draw: aguda,
    bust(p) {
      agudaBody(p);
      agudaHead(p);
    },
    // 그가 세운 나라 이름 금(金)
    flag: { ink: INK.black, edge: INK.bronze, mark: ['....#....', '...#.#...', '..#...#..', '.#.....#.', '#.#####.#', '....#....', '.#######.', '....#....', '.#..#..#.', '..#.#.#..', '#########'] },
  },
  liyuanhao: {
    draw: liyuanhao,
    bust(p) {
      liyuanhaoBody(p);
      liyuanhaoHead(p);
    },
    // 그가 세운 나라 이름 하(夏)
    flag: { ink: INK.rome, edge: INK.snow, mark: ['#########', '....#....', '.#######.', '.#.....#.', '.#######.', '.#.....#.', '.#######.', '..#......', '.######..', '#..###...', '###...###'] },
  },
  guoziyi: {
    draw: guoziyi,
    bust(p, team) {
      guoCloak(p);
      guoziyiBody(p, team);
      guoCollar(p);
      guoziyiHead(p);
    },
    // 그의 성 곽(郭)을 줄인 글자
    flag: { ink: INK.huanchu, edge: INK.bronze, mark: ['..#..###.', '#####.#.#', '......#.#', '.###..##.', '.#.#..#.#', '.###..#.#', '......#.#', '.###..##.', '...#..#..', '#####.#..', '..##..#..'] },
  },
  qijiguang: {
    draw: qijiguang,
    bust(p, team) {
      qijiguangBody(p, team);
      qijiguangHead(p, team);
    },
    // 그의 성 척(戚)을 줄인 글자
    flag: { ink: INK.daming, edge: INK.sea, mark: ['.....#.#.', '#########', '#....#...', '#.##.#.#.', '#.#..#.#.', '#.####.#.', '#..#..#..', '#.###.#.#', '#..#.#.##', '#.#.#...#', '#........'] },
  },
  nurhaci: {
    draw: nurhaci,
    bust(p, team) {
      nurhaciBody(p, team);
      nurhaciHead(p, team);
    },
    // 후금의 나라 이름 金
    flag: { ink: INK.manju, edge: INK.bronze, mark: ['....#....', '...#.#...', '..#...#..', '.#.....#.', '#.#####.#', '....#....', '.#######.', '....#....', '.#..#..#.', '..#.#.#..', '#########'] },
  },
  baiqi: {
    draw: baiqi,
    bust(p, team) {
      baiqiCloak(p);
      baiqiBody(p, team);
      baiqiHead(p);
      p.place(0.8, 14, 6);
      baiqiSword(p);
      p.place();
      p.paint(limb(61, 53, 6.4, 72, 55, 4.8), team, { tone: 0.8, detail: scales }).paint(ellipse(73, 55, 4, 3.8), INK.skin, { tone: 0.6 });
    },
    // 성씨 白
    flag: { ink: INK.rome, edge: INK.bronze, mark: ['....#....', '...##....', '..##.....', '#########', '#.......#', '#.......#', '#########', '#.......#', '#.......#', '#.......#', '#########'] },
  },
  suvorov: {
    draw: suvorov,
    bust(p, team) {
      suvorovCloak(p, team);
      suvorovBody(p);
      suvorovHead(p);
      p.paint(curve([[80, 34], [88, 18], [90, 2], [86, -10], [95, 2], [95, 20], [86, 37]]), INK.steel, { tone: 1.2 }).paint(limb(77, 33, 2, 89, 39, 2), INK.bronze, { tone: 1.2 });
      p.paint(limb(62, 52, 5.4, 74, 50, 4.8), INK.snow, { tone: 0.5 }).paint(limb(74, 50, 4.8, 81, 41, 4), INK.snow, { tone: 0.7 }).paint(ellipse(82, 38, 3.8, 3.8), INK.skin, { tone: 0.6 });
    },
    // 새벽마다 울던 수탉. 게임에서 만든 깃발이다.
    flag: { ink: INK.catherine, edge: INK.bronze, mark: ['......#..', '.....###.', '.#...####', '##...###.', '##..####.', '########.', '.#######.', '..#####..', '...###...', '...#.#...', '..##.##..'] },
  },
  yuefei: {
    draw: yuefei,
    bust(p, team) {
      yuefeiBody(p, team);
      yuefeiHead(p, team);
    },
    // 붉은 비단에 수놓은 ‘악(岳)’ 자
    flag: { ink: INK.yuejia, edge: INK.bronze, mark: ['....###..', '.###.....', '.#.......', '.######..', '.#...#...', '.#...#...', '#########', '....#....', '#...#...#', '#...#...#', '#########'] },
  },
  jayavarman: {
    draw: jayavarman,
    bust(p, team) {
      hoodedNaga(p, 46, 26, 1.05);
      jayavarmanBody(p, team);
      jayavarmanHead(p);
      phkak(p, 82, 54, 0.9, 0.1);
      arm(p, team, [62, 53], [81, 58]);
      p.recolor(bronzed);
    },
    // 바이욘의 웃는 얼굴
    flag: { ink: INK.khmer, edge: INK.bronze, mark: ['...###...', '..#####..', '.#######.', '##.....##', '#.......#', '#.##.##.#', '#...#...#', '#...#...#', '#.#...#.#', '##.###.##', '.#######.'] },
  },
  charlesbold: {
    draw: charlesbold,
    bust(p, team) {
      charlesboldBody(p, team);
      charlesboldNote(p);
      charlesboldHead(p);
      charlesboldSword(p, [74, 56], [90, 8]);
      arm(p, INK.steel, [62, 54], [74, 60]);
    },
    // 검은 바탕의 빗금 십자와 네 귀퉁이의 불꽃. 부르고뉴의 표시다
    flag: { ink: INK.black, edge: INK.yellow, mark: ['##.......##', '###..#..###', '.###...###.', '..###.###..', '...#####...', '.#..###..#.', '...#####...', '..###.###..', '.###...###.', '###..#..###', '##.......##'] },
  },
  svyatoslav: {
    draw: svyatoslav,
    bust(p, team) {
      svyatoslavBody(p, team);
      svyatoslavHead(p);
      svyatoslavSword(p);
      arm(p, INK.snow, [62, 54], [75, 60]);
      svyatoslavShield(p, team);
    },
    // 아래로 자루가 달린 두 갈래 표식. 류리크 집안의 인장과 돈에 남은 모양에서 떠올렸다
    flag: { ink: INK.rusi, edge: INK.snow, mark: ['##.......##', '##.......##', '.##.....##.', '.##.....##.', '.##.....##.', '.##.....##.', '.#########.', '..#######..', '....###....', '....###....', '.....#.....'] },
  },
  sonniali: {
    draw: sonniali,
    bust(p, team) {
      sonnialiSpear(p);
      sonnialiBody(p, team);
      sonnialiHead(p, team);
      p.recolor(deep);
    },
    // 물금을 그은 바가지와 물결. 마지막 금은 비뚤다. 강물의 높이를 재던 물건으로 지은 표시다
    flag: { ink: INK.songhai, edge: INK.snow, mark: ['###########', '#.........#', '#.#####...#', '#....#####.', '.#.#####.#.', '.#.......#.', '..#######..', '...........', '.##...##...', '#..#.#..#.#', '....#....#.'] },
  },
  ghorid: {
    draw: ghorid,
    bust(p, team) {
      ghoridSpear(p);
      ghoridBody(p, team);
      ghoridHead(p, team);
    },
    // 갈라져 알이 보이는 석류. 형제가 나눠 먹던 과일로 지은 표시다
    flag: { ink: INK.ghorid, edge: INK.bronze, mark: ['#..#..#..', '##.#.##..', '.#####...', '..###....', '.#######.', '###...###', '##.#.#.##', '##..#..##', '##.#.#.##', '.##...##.', '..#####..'] },
  },
  murongke: {
    draw: murongke,
    bust(p, team) {
      murongkeSpear(p);
      murongkeBody(p, team);
      murongkeHead(p, team);
    },
    // 가지에 매달린 금잎. 모용이라는 이름이 나왔다는 흔들리는 관의 모양이다
    flag: { ink: INK.murong, edge: INK.black, mark: ['....#....', '.#..#..#.', '###.#.###', '.#..#..#.', '..#.#.#..', '...###...', '#...#...#', '##..#..##', '#.#.#.#.#', '...###...', '....#....'] },
  },
  trinring: {
    draw: trinring,
    bust(p, team) {
      trinringPot(p);
      trinringSpear(p);
      trinringBody(p, team);
      p.place(0.92, 4, 5); trinringHead(p, team); p.place();
    },
    // 눈보라를 마주 보는 야크의 머리. 어깨를 붙이고 서는 싸움법에서 떠올렸다
    flag: { ink: INK.tubo, edge: INK.yellow, mark: ['#.......#', '#.......#', '##.....##', '.#######.', '..#####..', '.#.###.#.', '..#####..', '..#####..', '...###...', '..#.#.#..', '..#.#.#..'] },
  },
  kultegin: {
    draw: kultegin,
    bust(p, team) {
      kulteginSpear(p);
      kulteginBody(p, team);
      kulteginHead(p, team);
    },
    // 퀼 테긴의 비석에 새긴 산양 표시. 카간 집안의 무늬다
    flag: { ink: INK.turk, edge: INK.bronze, mark: ['...####..', '..#....#.', '.#...###.', '.#..##.##', '....##...', '#.#####..', '.######..', '.######..', '.#...##..', '.#....#..', '.#....#..'] },
  },
  seleukos: {
    draw: seleukos,
    bust(p, team) {
      seleukosBody(p, team);
      seleukosHead(p, team);
      seleukosBlade(p);
    },
    // 셀레우코스 집안의 표시인 닻
    flag: { ink: INK.seleucid, edge: INK.bronze, mark: ['....#....', '...#.#...', '....#....', '..#####..', '....#....', '....#....', '#...#...#', '##..#..##', '.##.#.##.', '..#####..', '....#....'] },
  },
  henriIV: {
    draw: henriIV,
    bust(p, team) {
      henriIVBody(p, team);
      henriIVHead(p);
      henriIVSword(p, [77, 44], [91, 4]);
      p.paint(limb(62, 53, 6, 71, 48, 5), INK.leather, { tone: 0.8 }).paint(limb(70, 49, 5, 74, 47, 4.6), INK.snow, { tone: 0.9 }).paint(ellipse(77, 45, 4, 4), INK.tan, { tone: 0.9 });
    },
    // 붉은 바탕에 금빛 사슬. 나바라 왕국의 문장
    flag: { ink: INK.rome, edge: INK.yellow, dots: INK.yellow, mark: ['#########', '##..#..##', '#.#.#.#.#', '#..###..#', '#..#.#..#', '####.####', '#..#.#..#', '#..###..#', '#.#.#.#.#', '##..#..##', '#########'] },
  },
  ezana: {
    draw: ezana,
    bust(p, team) {
      wheatPair(p);
      ezanaBody(p, team);
      ezanaHead(p);
      p.recolor(deep);
    },
    // 금화의 원반과 초승달, 그 아래 밀 이삭 두 줄기
    flag: { ink: INK.aksum, edge: INK.bronze, mark: ['...###...', '...###...', '#...#...#', '##.....##', '.#######.', '..#####..', '#...#...#', '##..#..##', '.##.#.##.', '..#####..', '....#....'] },
  },
  samudragupta: {
    draw: samudragupta,
    bust(p, team) {
      samudraguptaBody(p, team);
      samudraguptaHead(p, team);
      const [x, y] = drawnBow(p, 80, 52, -6, { size: 1.05, wood: INK.leather, tips: INK.bronze });
      p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), team, { tone: 0.2 }).paint(ellipse(x, y, 4.2, 4), INK.tan, { tone: 0.5 });
      arm(p, team, [62, 53], [79, 52]);
    },
    // 날개를 편 가루다. 기둥 글에 왕의 도장 무늬로 나온다
    flag: { ink: INK.gupta, edge: INK.bronze, mark: ['....#....', '...###...', '...##.#..', '#...#...#', '##.###.##', '#########', '.#######.', '...###...', '...#.#...', '..##.##..', '.#..#..#.'] },
  },
  suppiluliuma: {
    draw: suppiluliuma,
    bust(p, team) {
      suppiluliumaBody(p, team);
      suppiluliumaHead(p);
      suppiluliumaBow(p, [80, 50]);
    },
    // 날개 달린 해. 히타이트 대왕의 인장에 쓰인 무늬를 단순하게 옮겼다
    flag: { ink: INK.hatti, edge: INK.bronze, mark: ['.........', '....#....', '...###...', '#..###..#', '#########', '#########', '.#######.', '..#.#.#..', '....#....', '...#.#...', '..#...#..'] },
  },
  ashurbanipal: {
    draw: ashurbanipal,
    bust(p, team) {
      ashurbanipalBody(p, team);
      ashurbanipalHead(p);
      ashurbanipalBow(p, [80, 50]);
      p.recolor(sunned(team));
    },
    // 이슈타르의 여덟 줄기 별
    flag: { ink: INK.ashur, edge: INK.bronze, mark: ['....#....', '....#....', '.#..#..#.', '..#.#.#..', '...###...', '#########', '...###...', '..#.#.#..', '.#..#..#.', '....#....', '....#....'] },
  },
  pachacuti: {
    draw: pachacuti,
    bust(p, team) {
      pachacutiBody(p, team);
      pachacutiHead(p);
      p.recolor(weathered);
    },
    // 사방으로 빛을 뻗은 해의 얼굴
    flag: { ink: INK.inca, edge: INK.yellow, mark: ['....#....', '#...#...#', '.#.###.#.', '..#####..', '.##.#.##.', '#########', '.##...##.', '..#####..', '.#.###.#.', '#...#...#', '....#....'] },
  },
  babur: {
    draw: babur,
    bust(p, team) {
      baburBody(p, team);
      baburHead(p, team);
    },
    // 카불의 산기슭에서 헤아린 튤립
    flag: { ink: INK.babur, edge: INK.yellow, mark: ['.#..#..#.', '.##.#.##.', '.#######.', '.#######.', '..#####..', '...###...', '....#....', '#...#...#', '##..#..##', '.##.#.##.', '..#####..'] },
  },
  theodoric: {
    draw: theodoric,
    bust(p, team) {
      theodoricBody(p, team);
      theodoricHead(p);
    },
    // 고트 사람이 옷을 여민 독수리 걸쇠
    flag: { ink: INK.goth, edge: INK.bronze, mark: ['....##...', '....###..', '#...##..#', '##.####.#', '#########', '#########', '.#######.', '..#####..', '...###...', '..#####..', '..#.#.#..'] },
  },
  clovis: {
    draw: clovis,
    bust(p, team) {
      clovisBody(p, team);
      clovisHead(p);
    },
    // 투르네의 무덤에서 나온 금벌
    flag: { ink: INK.merovi, edge: INK.bronze, mark: ['..#...#..', '...#.#...', '...###...', '...###...', '.#.###.#.', '#########', '####.####', '###.#.###', '##.###.##', '...###...', '....#....'] },
  },
  yusuf: {
    draw: yusuf,
    bust(p, team) {
      yusufBody(p, team);
      yusufHead(p, team);
    },
    // 군대에 들인 하마 가죽 북과 엇갈린 북채
    flag: { ink: INK.murabit, edge: INK.snow, mark: ['#.......#', '.#.....#.', '..#...#..', '...#.#...', '.#######.', '#########', '#.#.#.#.#', '#########', '.#######.', '..#####..', '...###...'] },
  },
  abdrahman: {
    draw: abdrahman,
    bust(p, team) {
      abdrahmanBody(p, team);
      abdrahmanHead(p, team);
    },
    // 창에 맨 터번. 전하는 문장이 없어 깃발의 매듭을 본떴다
    flag: { ink: INK.umayyad, edge: INK.leaf, mark: ['....#....', '...###...', '....#....', '..#####..', '.#######.', '.##...##.', '.#######.', '..#####.#', '....#..##', '....#..#.', '....#....'] },
  },
  rajendra: {
    draw: rajendra,
    bust(p, team) {
      rajendraBody(p, team);
      rajendraHead(p, team);
      p.paint(limb(70, 80, 1.8, 90, 16, 1.6), INK.bamboo, { tone: 0.8 }).paint(shape([[93, 5], [94, 16], [89, 19], [87, 14]], { round: 0.6 }), INK.steel, { tone: 0.9 });
      arm(p, INK.skin, [62, 53], [78, 54]);
      p.recolor(bronzed);
    },
    // 앉은 호랑이
    flag: { ink: INK.chola, edge: INK.bronze, mark: ['.##......', '#####....', '.####...#', '#####...#', '..####..#', '..#####.#', '..######.', '..######.', '..##.###.', '..##.###.', '.###.####'] },
  },
  licunxu: {
    draw: licunxu,
    bust(p, team) {
      licunxuBody(p, team);
      licunxuHead(p);
    },
    // 노래의 마디를 세는 박판
    flag: { ink: INK.hedong, edge: INK.rome, mark: ['..#####..', '#.#.#.#.#', '#.#.#.#.#', '#########', '#.#.#.#.#', '#.#.#.#.#', '#.#.#.#.#', '.#.#.#.#.', '.#.#.#.#.', '.#.#.#.#.', '..#####..'] },
  },
  tuobatao: {
    draw: tuobatao,
    bust(p, team) {
      tuobataoBody(p, team);
      tuobataoHead(p);
    },
    // 비워 둔 글자 한 칸
    flag: { ink: INK.tuoba, edge: INK.hide, mark: ['#########', '#.......#', '#.......#', '#.......#', '#.......#', '#.......#', '#.......#', '#.......#', '#########', '....#....', '..#####..'] },
  },
  shershah: {
    draw: shershah,
    bust(p, team) {
      shershahBody(p, team);
      shershahHead(p);
    },
    // 흙벽 위에 세운 삽
    flag: { ink: INK.sur, edge: INK.sand, mark: ['...#####...', '.....#.....', '.....#.....', '.....#.....', '...#####...', '...#####...', '...#####...', '....###....', '#.#..#..#.#', '###########', '###.###.###'] },
  },
  ismail: {
    draw: ismailHero,
    bust(p, team) {
      ismailBody(p, team);
      ismailHead(p);
    },
    // 두건 위로 솟은 붉은 막대
    flag: { ink: INK.safavid, edge: INK.rome, mark: ['....###....', '....#.#....', '....#.#....', '....#.#....', '....#.#....', '..#######..', '.#...#...#.', '#..#...#..#', '###########', '#...###...#', '.#########.'] },
  },
  hashiba: {
    draw: hideyoshi,
    bust(p, team) {
      hideyoshiBody(p, team);
      hideyoshiHead(p);
    },
    // 이길 때마다 하나씩 늘렸다고 전하는 표주박
    flag: { ink: INK.toyotomi, edge: INK.bronze, mark: ['....##...', '....#....', '...###...', '..#####..', '..#####..', '...###...', '..#####..', '.#######.', '.#######.', '.#######.', '..#####..'] },
  },
};

// 열전 73~82. 함선에서는 같은 상반신을 축소하고 육전에서는 무기와 말까지 붙인다.
function riverCaptain(p, cloth) {
  face(p);
  p.paint(ellipse(48,20,21,13),INK.hair);
  p.paint(limb(27,24,5,67,23,4),cloth,{tone:.8});
  p.paint(curve([[30,24],[16,16],[5,20],[19,23],[10,33],[31,28]]),cloth);
  p.paint(ellipse(54,23,3,3),INK.bronze);
}
function zuluHead(p) {
  face(p);
  p.paint(ellipse(48,19,20,13),INK.hair);
  p.paint(limb(28,24,3,67,23,3),INK.leather);
  for (const x of [26,34]) p.paint(ellipse(x,13,3,12,-22),INK.cream);
}
function ducalHelm(p, metal) {
  face(p);
  p.paint(shape([[28,27],[31,15],[49,3],[65,15],[68,27]]),metal,{tone:.5});
  p.paint(limb(28,26,2,68,26,2),INK.bronze);
  p.paint(limb(54,25,2,55,38,2),metal,{tone:1});
}
const commanders = {
  zhouyu: [INK.wu, INK.cream, riverCaptain, null, 'fan'],
  yeon: [INK.goguryeo, INK.iron, gwanggaetoHead, INK.black, 'blade'],
  guiscard: [INK.normans, INK.steel, ducalHelm, INK.horse, 'lance'],
  sunce: [INK.wu, INK.rome, xiangyuHead, INK.snow, 'lance'],
  basilII: [INK.byzantium, INK.silla, charlemagneHead, null, 'sword'],
  shivaji: [INK.maratha, INK.maratha, baburHead, INK.snow, 'sword'],
  williamI: [INK.normans, INK.iron, ducalHelm, INK.black, 'lance'],
  subutai: [INK.mongol, INK.mongol, genghisHead, INK.horse, 'lance'],
  jangbogo: [INK.silla, INK.mongol, riverCaptain, null, 'bow'],
  shaka: [INK.zulu, INK.leather, zuluHead, null, 'short'],
};
for (const [id,[ink,trim,head,mount,weapon]] of Object.entries(commanders)) {
  const shield = weapon==='short';
  const bust = (p,team) => {
    if (!shield) cape(p,trim);
    body(p,team,shield?INK.leather:INK.iron);
    p.paint(limb(34,48,3,59,65,3),trim,{tone:1});
    p.paint(ellipse(45,55,4,4),INK.bronze);
    head(p,trim);
    if (shield) p.recolor(deep);
  };
  HEROES[id]={
    bust,
    draw(p,team) {
      if (mount) {
        horse(p,team,mount,{cloth:trim});
        p.place(.76,2,3);
      } else legs(p);
      bust(p,team);
      if (mount) {
        p.place();
        p.paint(limb(42,53,5,48,64,4),INK.leather).paint(ellipse(50,67,6,3),INK.black);
      }
      const x=mount?54:66, y=mount?48:60;
      arm(p,team,[x-9,y-8],[x,y]);
      if (weapon==='bow') drawnBow(p,x+4,y-4,0,{size:.78});
      else if (weapon==='fan') {
        for(let j=-2;j<=2;j++) p.paint(limb(x,y,1,x+6+j*5,y-19+Math.abs(j)*2,4),INK.cream,{tone:.6});
      } else if (weapon==='sword') {
        p.paint(limb(x,y,3,x+22,y-28,.5),INK.steel,{tone:1});
        p.paint(limb(x-3,y-8,2,x+8,y+1,2),INK.bronze);
      } else {
        p.paint(limb(x-14,y+18,2,x+18,y-25,2),INK.leather);
        p.paint(limb(x+17,y-24,weapon==='blade'?6:3,x+26,y-37,.4),INK.steel,{tone:1});
      }
      if (shield || id==='williamI' || id==='guiscard') {
        p.paint(ellipse(26,57,13,24,-10),shield?INK.cream:trim);
        p.paint(limb(23,36,2,29,78,2),shield?INK.leather:INK.bronze);
        for(const dy of [-8,0,8]) p.paint(limb(19,57+dy,1.6,33,56+dy,1.6),ink);
      }
      if (shield) p.recolor(deep);
    },
    flag: {ink,edge:INK.bronze,dots:INK.cream,mark:['.....#.....','....###....','...##.##...','..##...##..','.##..#..##.','##..###..##','.##..#..##.','..##...##..','...##.##...','....###....','.....#.....']},
  };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "yungwan": [
    "wanggeon",
    "goryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.gangisik = { ...HEROES.gwanggaeto, flag: { ...HEROES.gwanggaeto.flag, ink: INK.goguryeo } };

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "naresuan": [
    "bayinnaung",
    "ayutthaya"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "lvbu": [
    "xiangyu",
    "lu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "zhaoyun": [
    "guanyu",
    "shu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "vladIII": [
    "sobieski",
    "wallachia"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "pyrrhus": [
    "alexander",
    "epirus"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 별무반의 겹창과 강이식의 성문을 대장선에서도 구분한다.
HEROES.yungwan.flag.mark = ['..#.....#..','.###...###.','#####.#####','..#.....#..','..#.....#..','..#######..','.....#.....','...#####...','.....#.....','.....#.....','.....#.....'];
HEROES.gangisik.flag.mark = ['#...###...#','##..###..##','###########','###########','.#.......#.','.#########.','.###...###.','.##.....##.','.##.....##.','.##.....##.','###.....###'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "mehmedII": [
    "suleiman",
    "osman"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.mehmedII.flag.mark = ['.....#.....','....###....','...#####...','..#######..','...#...#...','...#...#...','...#...#...','.#########.','##..###..##','.....#.....','....###....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "frederick": [
    "washington",
    "prussia"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "nader": [
    "babur",
    "afshar"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "edwardI": [
    "richard",
    "england"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.edwardI.flag.mark = ['#....#....#','##..###..##','###########','.#########.','...........','....###....','....###....','..#######..','....###....','....###....','....###....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "zizka": [
    "richard",
    "hussites"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.zizka.flag.mark = ['...........','.#########.','.#########.','..#######..','...#####...','....###....','.....#.....','.....#.....','....###....','..#######..','...........'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "marius": [
    "scipio",
    "rome"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.marius.flag.mark = ['....###....','#....##...#','###..#..###','.#########.','..#######..','....###....','.....#.....','...#####...','.....#.....','...#####...','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "staufen": [
    "richard",
    "empireFB"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.staufen.flag.mark = ['....###....','#....##...#','##...#...##','####.#.####','..#######..','.#########.','#..#####..#','....###....','...#.#.#...','..#..#..#..','....###....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "kenshin": [
    "nobunaga",
    "uesugi"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.kenshin.flag.mark = ['.#########.','.#.......#.','.#########.','.#.......#.','.#########.','...........','..#...#..#.','..###.###..','..#...#....','..###.#..#.','.#....####.'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "zhangfei": [
    "guanyu",
    "shu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.zhangfei.flag.mark = ['.....##....','....##.....','.....##....','....##.....','....###....','..#######..','.....#.....','..#..#..#..','...#####...','.....#.....','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "pompey": [
    "scipio",
    "pompey"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.pompey.flag.mark = ['.....#.....','....###....','...#####...','..#######..','.#########.','.....#.....','##...#...##','.#########.','..#######..','...........','.#..###..#.'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "alfred": [
    "williamI",
    "wessex"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.alfred.flag.mark = ['.....#.....','.#...#...#.','..#######..','...........','.#########.','.#...#...#.','.#########.','.#...#...#.','..#..#..#..','....###....','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "lijingTang": [
    "zhugeliang",
    "tang"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.lijingTang.flag.mark = ['.....#.....','.#########.','....###....','..##.#.##..','.#...#...#.','....###....','......#....','..#######..','.....#.....','.....#.....','....##.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "bruce": [
    "richard",
    "scotland"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.bruce.flag.mark = ['##.......##','###.....###','.###...###.','..###.###..','...#####...','....###....','...#####...','..###.###..','.###...###.','###.....###','##.......##'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "leonidas": [
    "alexander",
    "sparta"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.leonidas.flag.mark = ['.....#.....','....###....','....###....','...##.##...','...##.##...','..##...##..','..##...##..','.##.....##.','.##.....##.','##.......##','##.......##'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "tupacInca": [
    "pachacuti",
    "inca"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.tupacInca.flag.mark = ['...#####...','...#...#...','...#.###...','####.#.####','#....#....#','#.#######.#','#....#....#','####.#.####','...#.#.#...','...#...#...','...#####...'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "shingen": [
    "nobunaga",
    "takeda"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.shingen.flag.mark = ['.....#.....','...#####...','..#######..','....###....','..#..#..#..','#####.#####','..#..#..#..','....###....','..#######..','...#####...','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "tecumseh": [
    "nobunaga",
    "nations"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.tecumseh.flag.mark = ['....###....','..##...##..','.#..###..#.','.#.#...#.#.','#.#..#..#.#','#.#.###.#.#','#.#..#..#.#','.#.#...#.#.','.#..###..#.','..##...##..','....###....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "kimsimin": [
    "yisunsin",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.kimsimin.flag.mark = ['.#..###..#.','.#########.','...........','...#####...','..#######..','.#..###..#.','....###....','..#######..','..#.....#..','..#######..','...........'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "weiqing": [
    "huoqubing",
    "han"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.weiqing.flag.mark = ['...#####...','...#...#...','...#####...','.....#.....','..#######..','.....#.....','.#########.','.#...#...#.','.#########.','.....#.....','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "gwonyul": [
    "yiseonggye",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.gwonyul.flag.mark = ['#.#.#.#.#.#','###########','.....#.....','....###....','...#####...','..##.#.##..','.....#.....','.#########.','.....#.....','...#.#.#...','....###....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "alpArslan": [
    "baibars",
    "seljuk"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.alpArslan.flag.mark = ['.....#.....','....###....','...#.#.#...','..#..#..#..','.#...#...#.','#....#....#','.#...#...#.','..#..#..#..','...#.#.#...','....###....','.....#.....'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "yoshitsune": [
    "nobunaga",
    "genji"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.yoshitsune.flag.mark = ['.....#.....','....###....','...#####...','....###....','.....#.....','..#..#..#..','.###.#.###.','..#######..','.....#.....','....###....','...........'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "masamuneD": [
    "nobunaga",
    "dateClan"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.masamuneD.flag.mark = ['...........','...........','..........#','.........##','........###','#.....####.','.########..','..######...','...........','...........','...........'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "themistocles": [
    "alexander",
    "greek"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.themistocles.flag.mark = ['.....#.....','.....##....','.....###...','.....####..','.....#####.','.....#.....','#....#....#','###########','.#########.','..#######..','...........'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "ramesses": [
    "thutmose",
    "kemet"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}

HEROES.ramesses.flag.mark = ['....###....','...#####...','...#####...','....###....','...........','##...#...##','.#########.','..#######..','.....#.....','....###....','...#####...'];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "gimchunchu": [
    "gimyusin",
    "silla"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.gimchunchu.flag.mark = ["..#######..", ".#.......#.", ".#.#..##.#.", ".#...##..#.", ".#.##..#.#.", ".#..##...#.", ".#.#####.#.", ".#.#..#..#.", ".#...#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "luxun": [
    "zhugeliang",
    "wu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.luxun.flag.mark = ["..#######..", ".#.......#.", ".#.#.#...#.", ".#..#....#.", ".#.###...#.", ".#.#.....#.", ".#...#...#.", ".#.##....#.", ".#..##...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "simayi": [
    "zhugeliang",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.simayi.flag.mark = ["..#######..", ".#.......#.", ".#.#.#.#.#.", ".#..#.#..#.", ".#.#####.#.", ".#.#.#...#.", ".#..#..#.#.", ".#.####..#.", ".#.#..##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "hamilcar": [
    "hannibal",
    "carthage"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.hamilcar.flag.mark = ["..#######..", ".#.......#.", ".#.#.##..#.", ".#..##...#.", ".#....#..#.", ".#.##....#.", ".#..###..#.", ".#...#...#.", ".#.##.#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "spartacus": [
    "caesar",
    "mutiny"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.spartacus.flag.mark = ["..#######..", ".#.......#.", ".#.#.###.#.", ".#..###..#.", ".#...#.#.#.", ".#.###...#.", ".#.#..##.#.", ".#..#.#..#.", ".#.....#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "zhangliao": [
    "caocao",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.zhangliao.flag.mark = ["..#######..", ".#.......#.", ".#.##....#.", ".#.#.....#.", ".#..#....#.", ".#.......#.", ".#.##....#.", ".#.#.....#.", ".#..#....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "jeongji": [
    "yiseonggye",
    "goryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.jeongji.flag.mark = ["..#######..", ".#.......#.", ".#.##..#.#.", ".#.#..#..#.", ".#..#.##.#.", ".#...#...#.", ".#.###.#.#.", ".#.#.##..#.", ".#..####.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "akbar": [
    "babur",
    "babur"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.akbar.flag.mark = ["..#######..", ".#.......#.", ".#.##.#..#.", ".#.#.#...#.", ".#..###..#.", ".#..#....#.", ".#....#..#.", ".#.###...#.", ".#.#.##..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "banchao": [
    "huoqubing",
    "han"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.banchao.flag.mark = ["..#######..", ".#.......#.", ".#.##.##.#.", ".#.#.##..#.", ".#.#...#.#.", ".#..##...#.", ".#...###.#.", ".#....#..#.", ".#.###.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "garibaldi": [
    "bolivar",
    "redshirts"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.garibaldi.flag.mark = ["..#######..", ".#.......#.", ".#.###...#.", ".#.##....#.", ".#.#.#...#.", ".#.#.....#.", ".#..##...#.", ".#..#....#.", ".#...#...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "leloi": [
    "tranhungdao",
    "daiviet"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.leloi.flag.mark = ["..#######..", ".#.......#.", ".#.###.#.#.", ".#.##.#..#.", ".#.#.###.#.", ".#.#.#...#.", ".#.#...#.#.", ".#..###..#.", ".#..#.##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "peterI": [
    "gustav",
    "russia"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.peterI.flag.mark = ["..#######..", ".#.......#.", ".#.####..#.", ".#.###...#.", ".#.##.#..#.", ".#.##....#.", ".#.#.##..#.", ".#.#.#...#.", ".#.#..#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "charlesXII": [
    "gustav",
    "vasa"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.charlesXII.flag.mark = ["..#######..", ".#.......#.", ".#.#####.#.", ".#.####..#.", ".#.###.#.#.", ".#.###...#.", ".#.##.##.#.", ".#.##.#..#.", ".#.##..#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "hodong": [
    "gwanggaeto",
    "goguryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.hodong.flag.mark = ["..#######..", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "haraldIII": [
    "alfred",
    "norseKing"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.haraldIII.flag.mark = ["..#######..", ".#.......#.", ".#.....#.#.", ".#....#..#.", ".#....##.#.", ".#...#...#.", ".#...#.#.#.", ".#...##..#.", ".#...###.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "khalid": [
    "abumuslim",
    "arab"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.khalid.flag.mark = ["..#######..", ".#.......#.", ".#....#..#.", ".#...#...#.", ".#...##..#.", ".#..#....#.", ".#..#.#..#.", ".#..##...#.", ".#..###..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "choiyeong": [
    "yiseonggye",
    "goryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.choiyeong.flag.mark = ["..#######..", ".#.......#.", ".#....##.#.", ".#...##..#.", ".#..#..#.#.", ".#..##...#.", ".#..####.#.", ".#.#..#..#.", ".#.#.#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "jiangwei": [
    "zhaoyun",
    "shu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.jiangwei.flag.mark = ["..#######..", ".#.......#.", ".#...#...#.", ".#..#....#.", ".#..##...#.", ".#.#.....#.", ".#.#.#...#.", ".#.##....#.", ".#.###...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "kimjong": [
    "yiseonggye",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.kimjong.flag.mark = ["..#######..", ".#.......#.", ".#..#..#.#.", ".#..###..#.", ".#.#..##.#.", ".#.##....#.", ".#.###.#.#.", ".#....#..#.", ".#...###.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "ansiLord": [
    "gwanggaeto",
    "goguryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.ansiLord.flag.mark = ["..#######..", ".#.......#.", ".#..#.#..#.", ".#.#.....#.", ".#.#.##..#.", ".#.###...#.", ".#....#..#.", ".#..#....#.", ".#..###..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "heukchi": [
    "gyebaek",
    "baekje"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.heukchi.flag.mark = ["..#######..", ".#.......#.", ".#..#.##.#.", ".#.#..#..#.", ".#.##..#.#.", ".#.......#.", ".#...###.#.", ".#..###..#.", ".#.#.#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "daejo": [
    "gwanggaeto",
    "goguryeo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.daejo.flag.mark = ["..#######..", ".#.......#.", ".#..##...#.", ".#.#.#...#.", ".#.###...#.", ".#...#...#.", ".#..##...#.", ".#.#.#...#.", ".#.###...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "sinrip": [
    "yiseonggye",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.sinrip.flag.mark = ["..#######..", ".#.......#.", ".#..##.#.#.", ".#.#.##..#.", ".#.#####.#.", ".#..#....#.", ".#.#...#.#.", ".#.##.#..#.", ".#....##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "gwakjaeu": [
    "yisunsin",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.gwakjaeu.flag.mark = ["..#######..", ".#.......#.", ".#..###..#.", ".#.##....#.", ".#....#..#.", ".#..##...#.", ".#.#.##..#.", ".#.......#.", ".#..#.#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "giryong": [
    "yiseonggye",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.giryong.flag.mark = ["..#######..", ".#.......#.", ".#..####.#.", ".#.##.#..#.", ".#...#.#.#.", ".#.#.....#.", ".#.##.##.#.", ".#...##..#.", ".#.#...#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "eungha": [
    "yiseonggye",
    "joseon"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.eungha.flag.mark = ["..#######..", ".#.......#.", ".#.#.....#.", ".#.###...#.", ".#..#....#.", ".#.#.#...#.", ".#.......#.", ".#..##...#.", ".#.##....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "sunjian": [
    "sunce",
    "wu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.sunjian.flag.mark = ["..#######..", ".#.......#.", ".#.#...#.#.", ".#.####..#.", ".#..#.##.#.", ".#.##....#.", ".#...#.#.#.", ".#.#..#..#.", ".#.#####.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "zhanghe": [
    "caocao",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.zhanghe.flag.mark = ["..#######..", ".#.......#.", ".#.#..#..#.", ".#.......#.", ".#..###..#.", ".#.###...#.", ".#..#.#..#.", ".#.##....#.", ".#...##..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "lvmeng": [
    "sunce",
    "wu"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.lvmeng.flag.mark = ["..#######..", ".#.......#.", ".#.#..##.#.", ".#....#..#.", ".#.#...#.#.", ".#.......#.", ".#..####.#.", ".#.####..#.", ".#..##.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "dengai": [
    "caocao",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.dengai.flag.mark = ["..#######..", ".#.......#.", ".#.#.#...#.", ".#...#...#.", ".#.#.#...#.", ".#...#...#.", ".#.#.#...#.", ".#...#...#.", ".#.#.#...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "xiahouyuan": [
    "caocao",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.xiahouyuan.flag.mark = ["..#######..", ".#.......#.", ".#.#.#.#.#.", ".#...##..#.", ".#.#.###.#.", ".#..#....#.", ".#.##..#.#.", ".#..#.#..#.", ".#.##.##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "xuhuang": [
    "caocao",
    "wei"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.xuhuang.flag.mark = ["..#######..", ".#.......#.", ".#.#.##..#.", ".#..#....#.", ".#.##.#..#.", ".#..##...#.", ".#.####..#.", ".#.#.....#.", ".#....#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "wangjian": [
    "baiqi",
    "qin"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.wangjian.flag.mark = ["..#######..", ".#.......#.", ".#.#.###.#.", ".#..#.#..#.", ".#.###.#.#.", ".#.#.....#.", ".#....##.#.", ".#.#.##..#.", ".#..#..#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "limu": [
    "baiqi",
    "zhao"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.limu.flag.mark = ["..#######..", ".#.......#.", ".#.##....#.", ".#..##...#.", ".#.......#.", ".#.#.#...#.", ".#..#....#.", ".#.###...#.", ".#.#.....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "xuerengui": [
    "lishimin",
    "tang"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.xuerengui.flag.mark = ["..#######..", ".#.......#.", ".#.##..#.#.", ".#..###..#.", ".#....##.#.", ".#.##....#.", ".#..##.#.#.", ".#....#..#.", ".#.#.###.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "xuda": [
    "zhuyuanzhang",
    "ming"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.xuda.flag.mark = ["..#######..", ".#.......#.", ".#.##.#..#.", ".#.#.....#.", ".#...##..#.", ".#.###...#.", ".#.#..#..#.", ".#..#....#.", ".#.####..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "sanadaN": [
    "nobunaga",
    "toyotomi"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.sanadaN.flag.mark = ["..#######..", ".#.......#.", ".#.##.##.#.", ".#.#..#..#.", ".#..#..#.#.", ".#.......#.", ".#.#.###.#.", ".#..###..#.", ".#...#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "shimazu": [
    "nobunaga",
    "wa"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.shimazu.flag.mark = ["..#######..", ".#.......#.", ".#.###...#.", ".#.#.#...#.", ".#..##...#.", ".#...#...#.", ".#.###...#.", ".#.#.#...#.", ".#..##...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "honda": [
    "ieyasu",
    "tokugawa"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.honda.flag.mark = ["..#######..", ".#.......#.", ".#.###.#.#.", ".#.#.##..#.", ".#..####.#.", ".#..#....#.", ".#.....#.#.", ".#.##.#..#.", ".#.#..##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "moriM": [
    "nobunaga",
    "wa"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.moriM.flag.mark = ["..#######..", ".#.......#.", ".#.####..#.", ".#.##....#.", ".#.#..#..#.", ".#..##...#.", ".#...##..#.", ".#.......#.", ".#.##.#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "yuanKhan": [
    "genghis",
    "mongol"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.yuanKhan.flag.mark = ["..#######..", ".#.......#.", ".#.#####.#.", ".#.##.#..#.", ".#.#.#.#.#.", ".#.#.....#.", ".#..#.##.#.", ".#...##..#.", ".#.....#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "antonius": [
    "caesar",
    "rome"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.antonius.flag.mark = ["..#######..", ".#.......#.", ".#.......#.", ".#.###...#.", ".#.##....#.", ".#.#.#...#.", ".#.#.....#.", ".#..##...#.", ".#..#....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "sulla": [
    "caesar",
    "rome"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.sulla.flag.mark = ["..#######..", ".#.......#.", ".#.....#.#.", ".#.####..#.", ".#.##.##.#.", ".#.##....#.", ".#.#.#.#.#.", ".#.#..#..#.", ".#..####.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "germanicus": [
    "caesar",
    "rome"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.germanicus.flag.mark = ["..#######..", ".#.......#.", ".#....#..#.", ".#.......#.", ".#.####..#.", ".#.###...#.", ".#.##.#..#.", ".#.##....#.", ".#.#.##..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "trajan": [
    "caesar",
    "rome"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.trajan.flag.mark = ["..#######..", ".#.......#.", ".#....##.#.", ".#....#..#.", ".#.....#.#.", ".#.......#.", ".#.#####.#.", ".#.####..#.", ".#.###.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "skanderbeg": [
    "richard",
    "mutiny"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.skanderbeg.flag.mark = ["..#######..", ".#.......#.", ".#...#.#.#.", ".#...#.#.#.", ".#...#.#.#.", ".#...#.#.#.", ".#...#.#.#.", ".#...#.#.#.", ".#...#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "blackPrince": [
    "richard",
    "england"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.blackPrince.flag.mark = ["..#######..", ".#.......#.", ".#...##..#.", ".#...###.#.", ".#..#....#.", ".#..#..#.#.", ".#..#.#..#.", ".#..#.##.#.", ".#..##...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "guesclin": [
    "jeanne",
    "france"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.guesclin.flag.mark = ["..#######..", ".#.......#.", ".#...###.#.", ".#..#..#.#.", ".#..#.##.#.", ".#..##.#.#.", ".#..####.#.", ".#.#...#.#.", ".#.#..##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "hunyadi": [
    "richard",
    "hungary"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.hunyadi.flag.mark = ["..#######..", ".#.......#.", ".#..#....#.", ".#..#.##.#.", ".#..###..#.", ".#.#...#.#.", ".#.#.#...#.", ".#.#.###.#.", ".#.##.#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "savoyE": [
    "gustav",
    "austria"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.savoyE.flag.mark = ["..#######..", ".#.......#.", ".#..#..#.#.", ".#..##.#.#.", ".#.#...#.#.", ".#.#.#.#.#.", ".#.##..#.#.", ".#.###.#.#.", ".#.....#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "ney": [
    "napoleon",
    "france"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.ney.flag.mark = ["..#######..", ".#.......#.", ".#..#.#..#.", ".#..####.#.", ".#.#.#...#.", ".#.##..#.#.", ".#.####..#.", ".#....##.#.", ".#..#....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "jebe": [
    "genghis",
    "mongol"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.jebe.flag.mark = ["..#######..", ".#.......#.", ".#..#.##.#.", ".#.#...#.#.", ".#.#.###.#.", ".#.###.#.#.", ".#....##.#.", ".#..#..#.#.", ".#..####.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "batu": [
    "genghis",
    "mongol"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.batu.flag.mark = ["..#######..", ".#.......#.", ".#..##...#.", ".#.#..##.#.", ".#.##.#..#.", ".#.....#.#.", ".#..#....#.", ".#..####.#.", ".#.#.##..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "jalal": [
    "timur",
    "khwarezm"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.jalal.flag.mark = ["..#######..", ".#.......#.", ".#..##.#.#.", ".#.#.#.#.#.", ".#.###.#.#.", ".#...#.#.#.", ".#..##.#.#.", ".#.#.#.#.#.", ".#.###.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "ghazniM": [
    "timur",
    "steppe"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.ghazniM.flag.mark = ["..#######..", ".#.......#.", ".#..###..#.", ".#.#.###.#.", ".#.......#.", ".#..#..#.#.", ".#.#..#..#.", ".#.##.##.#.", ".#...#...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "bajirao": [
    "shivaji",
    "maratha"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.bajirao.flag.mark = ["..#######..", ".#.......#.", ".#..####.#.", ".#.##..#.#.", ".#....##.#.", ".#..##.#.#.", ".#.#.###.#.", ".#.....#.#.", ".#..#.##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "tipu": [
    "babur",
    "mysore"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.tipu.flag.mark = ["..#######..", ".#.......#.", ".#.#.....#.", ".#.##.##.#.", ".#...##..#.", ".#.#...#.#.", ".#.###...#.", ".#...###.#.", ".#.#..#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "uzunAq": [
    "timur",
    "steppe"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.uzunAq.flag.mark = ["..#######..", ".#.......#.", ".#.#...#.#.", ".#.###.#.#.", ".#..#..#.#.", ".#.#.#.#.#.", ".#.....#.#.", ".#..##.#.#.", ".#.##..#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "piye": [
    "thutmose",
    "kush"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.piye.flag.mark = ["..#######..", ".#.......#.", ".#.#..#..#.", ".#.#####.#.", ".#..##...#.", ".#.##..#.#.", ".#...##..#.", ".#.#..##.#.", ".#.......#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "ahmoseI": [
    "thutmose",
    "kemet"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.ahmoseI.flag.mark = ["..#######..", ".#.......#.", ".#.#..##.#.", ".#.....#.#.", ".#..####.#.", ".#.###.#.#.", ".#..#.##.#.", ".#.##..#.#.", ".#...###.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "samori": [
    "sundiata",
    "mali"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.samori.flag.mark = ["..#######..", ".#.......#.", ".#.#.#...#.", ".#....##.#.", ".#.#..#..#.", ".#.....#.#.", ".#.#.....#.", ".#.#####.#.", ".#..###..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "menelikII": [
    "sundiata",
    "mali"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.menelikII.flag.mark = ["..#######..", ".#.......#.", ".#.#.#.#.#.", ".#...#.#.#.", ".#.#.#.#.#.", ".#...#.#.#.", ".#.#.#.#.#.", ".#...#.#.#.", ".#.#.#.#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "nzinga": [
    "sundiata",
    "mali"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.nzinga.flag.mark = ["..#######..", ".#.......#.", ".#.#.##..#.", ".#...###.#.", ".#.##....#.", ".#..#..#.#.", ".#.##.#..#.", ".#..#.##.#.", ".#.###...#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "cortesC5": [
    "charles5",
    "kaiser"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.cortesC5.flag.mark = ["..#######..", ".#.......#.", ".#.#.###.#.", ".#..#..#.#.", ".#.##.##.#.", ".#..##.#.#.", ".#.#####.#.", ".#.#...#.#.", ".#....##.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "cuauhtemoc": [
    "itzcoatl",
    "mexica"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.cuauhtemoc.flag.mark = ["..#######..", ".#.......#.", ".#.##....#.", ".#..#.##.#.", ".#.####..#.", ".#.#...#.#.", ".#...#...#.", ".#.#.###.#.", ".#..#.#..#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "lautaro": [
    "pachacuti",
    "inca"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.lautaro.flag.mark = ["..#######..", ".#.......#.", ".#.##..#.#.", ".#..##.#.#.", ".#.....#.#.", ".#.#.#.#.#.", ".#..#..#.#.", ".#.###.#.#.", ".#.#...#.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "quangTrung": [
    "tranhungdao",
    "daiviet"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.quangTrung.flag.mark = ["..#######..", ".#.......#.", ".#.##.#..#.", ".#..####.#.", ".#...#...#.", ".#.##..#.#.", ".#..###..#.", ".#....##.#.", ".#.##....#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 장비와 얼굴은 kits와 designs에서 구분한다.
for (const [id, [pose, side]] of Object.entries({
  "alaung": [
    "bayinnaung",
    "taungoo"
  ]
})) {
  const base = HEROES[pose];
  HEROES[id] = { ...base, flag: { ...base.flag, ink: INK[side] } };
}
HEROES.alaung.flag.mark = ["..#######..", ".#.......#.", ".#.##.##.#.", ".#.#...#.#.", ".#...###.#.", ".#.###.#.#.", ".#.#..##.#.", ".#..#..#.#.", ".#.#####.#.", ".#.......#.", "..#######.."];

// 기본 자세를 공유하고 깃발은 소속 진영에 맞춘다. 전장의 장비와 얼굴은 docs/c9/kits.js와 docs/c95/designs.js에서 정한다.
HEROES.jagiello = { ...HEROES.charlesbold, flag: { ...HEROES.charlesbold.flag, ink: INK.jagiellon, edge: INK.bronze } };
// 야기에우워 집안의 겹십자
HEROES.jagiello.flag.mark = ['....###....', '....###....', '..#######..', '..#######..', '....###....', '.#########.', '.#########.', '....###....', '....###....', '....###....', '....###....'];

HEROES.askia = { ...HEROES.sonniali, flag: { ...HEROES.sonniali.flag, ink: INK.songhai, edge: INK.leaf } };
// 김이 오르는 밥그릇
HEROES.askia.flag.mark = ['..#..#..#..', '.#..#..#...', '..#..#..#..', '.#..#..#...', '...........', '###########', '#.........#', '#.........#', '.#.......#.', '..#######..', '...#####...'];

HEROES.jaume = { ...HEROES.richard, flag: { ...HEROES.richard.flag, ink: INK.aragon, edge: INK.rome } };
// 천막에 깃든 제비
HEROES.jaume.flag.mark = ['#.........#', '##.......##', '.##.....##.', '.###...###.', '..#######..', '...#####...', '....###....', '....###....', '...##.##...', '..##...##..', '..#.....#..'];

HEROES.davit = { ...HEROES.belisarius, flag: { ...HEROES.belisarius.flag, ink: INK.georgia, edge: INK.snow } };
// 펼친 책
HEROES.davit.flag.mark = ['...........', '.####.####.', '#....#....#', '#.##.#.##.#', '#....#....#', '#.##.#.##.#', '#....#....#', '#.##.#.##.#', '#....#....#', '#####.#####', '.....#.....'];

HEROES.alooma = { ...HEROES.sonniali, flag: { ...HEROES.sonniali.flag, ink: INK.bornu, edge: INK.snow } };
// 하나를 빼 둔 벽돌담
HEROES.alooma.flag.mark = ['####.######', '####.######', '...........', '##.####.###', '##.####.###', '...........', '####.......', '####.......', '...........', '##.####.###', '##.####.###'];

HEROES.kaloyan = { ...HEROES.basilII, flag: { ...HEROES.basilII.flag, ink: INK.asenid, edge: INK.bronze } };
// 말의 솔빗
HEROES.kaloyan.flag.mark = ['...........', '....###....', '...#...#...', '...#...#...', '.#########.', '.#########.', '.#########.', '.#.#.#.#.#.', '.#.#.#.#.#.', '.#.#.#.#.#.', '...........'];

HEROES.afonso = { ...HEROES.guesclin, flag: { ...HEROES.guesclin.flag, ink: INK.borgonha, edge: INK.snow } };
// 두 짝 문에 걸린 빗장
HEROES.afonso.flag.mark = ['####...####', '#..#...#..#', '#..#...#..#', '####...####', '###########', '###########', '####...####', '#..#...#..#', '#..#...#..#', '#..#...#..#', '####...####'];

HEROES.ahmadshah = { ...HEROES.shershah, flag: { ...HEROES.shershah.flag, ink: INK.durrani, edge: INK.yellow } };
// 머리에 꽂은 보리 이삭
HEROES.ahmadshah.flag.mark = ['.....#.....', '....###....', '..#.###.#..', '..#######..', '...#####...', '..#.###.#..', '..#######..', '...#####...', '.....#.....', '.....#.....', '....##.....'];

// 오타카르 2세: 금빛 바탕에 흰 테, 나라의 무게를 하나로 맞춘 저울
HEROES.eupator = { ...HEROES.alexander, flag: { ...HEROES.alexander.flag, ink: INK.pontos, edge: INK.yellow } };
// 폰토스 왕들이 은화에 새긴 별과 초승달
HEROES.eupator.flag.mark = ['.....#.....', '..#..#..#..', '...#.#.#...', '....###....', '.#########.', '....###....', '...#.#.#...', '#.#..#..#.#', '##.......##', '.###...###.', '...#####...'];
// 양규. 흰 깃과 녹색 목도리, 검은 말에 매단 문서와 화살 모양 깃발은 각색이다.
// 하이렛딘 · 흰 터번, 붉은 수염과 선단의 닻 문양
function admiralBust(p,team) {
  p.paint(curve([[23,77],[29,51],[45,44],[66,48],[75,77]]),team,{tone:0.8});
  p.paint(limb(30,52,3,52,77,3),INK.bronze).paint(limb(67,51,3,57,77,3),INK.sand);
  face(p);
  beard(p,[[30,33],[40,41],[48,45],[57,44],[67,36],[66,50],[54,66],[45,60],[36,56]],INK.ginger);
  p.paint(limb(46,43,2,54,41,2),INK.ginger).paint(limb(55,41,2,64,44,1),INK.ginger);
  p.paint(ellipse(46,13,17,12),INK.sea,{tone:1});
  p.paint(curve([[16,27],[21,12],[38,6],[65,11],[77,23],[71,29],[52,24],[22,34]]),INK.cream,
    {tone:0.7,detail:(x,y)=>(Math.floor(x*0.4+y)%6===0?-1:0.3)});
  p.paint(curve([[23,26],[46,13],[65,10],[76,18],[54,19],[28,33]]),INK.snow,{tone:1});
  p.paint(ellipse(59,17,5,6),INK.bronze).paint(ellipse(59,17,2.4,3.6),INK.rome);
}
HEROES.hayreddinC5 = {
  bust:admiralBust,
  draw(p,team){
    legs(p);
    p.paint(limb(11,83,1.5,14,4,1.4),INK.leather);
    p.paint(shape([[14,8],[46,6],[32,15],[45,21],[14,25]]),INK.rome,{tone:0.8});
    p.paint(ellipse(14,5,3,3),INK.bronze);
    p.paint(curve([[32,51],[59,48],[71,80],[26,81]]),team,{tone:0.6});
    p.place(0.8,8,0);
    admiralBust(p,team);
    p.place();
    p.paint(limb(34,62,3,62,62,3),INK.castile).paint(ellipse(48,62,4,4),INK.bronze);
    p.paint(limb(30,48,6,19,55,5),team).paint(ellipse(14,54,4,4),INK.tan);
    p.paint(limb(64,48,6,73,55,4),team);
    p.paint(curve([[71,53],[79,37],[83,12],[89,22],[85,42],[78,54]]),INK.steel,{tone:1});
    p.paint(limb(67,50,1.6,83,55,1.6),INK.bronze).paint(ellipse(73,56,4,4),INK.tan);
  },
  flag:{ink:INK.sea,edge:INK.cream,mark:['....###....','....#.#....','....###....','.....#.....','..#######..','.....#.....','.#...#...#.','.##..#..##.','..#######..','....###....','.....#.....']},
};

// 붉은 베레모와 금사슬, 검과 둥근 방패를 든 곤살로
function cordobaBust(p,team) {
  p.paint(curve([[17,79],[20,54],[38,43],[64,44],[76,58],[80,80]]),team);
  p.paint(shape([[23,56],[35,45],[58,43],[69,54],[58,79],[33,78]]),INK.steel);
  face(p);
  beard(p,[[32,37],[46,45],[63,37],[60,51],[49,56],[35,51]],INK.silver);
  p.paint(ellipse(45,15,24,11),INK.rome).paint(limb(25,22,2,69,20,3),INK.rome);
  p.paint(ellipse(61,15,4,4),INK.bronze).paint(ellipse(61,15,2,2),INK.cream);
  for(let i=-3;i<=3;i++)p.paint(ellipse(46+5*i,64-i*i,2.6,2.3),INK.bronze);
  p.paint(ellipse(46,68,4,5),INK.bronze).paint(ellipse(46,68,2,3),INK.rome);
}
HEROES.cordobaAD = {
  bust:cordobaBust,
  draw(p,team) {
    legs(p);
    p.paint(shape([[31,40],[61,37],[83,82],[56,78],[29,71]]),INK.rome);
    p.place(.79,10,4);
    cordobaBust(p,team);
    p.place();
    p.paint(limb(35,46,5,19,63,4),INK.steel).paint(ellipse(19,63,4,5),INK.tan);
    p.paint(limb(20,67,2,15,54,2),INK.leather).paint(limb(9,55,1.6,23,51,1.6),INK.bronze);
    p.paint(shape([[13,53],[6,15],[9,21],[19,52]]),INK.silver).line(INK.snow,4,15,51,8,21);
    p.paint(ellipse(69,58,20,20),INK.bronze).paint(ellipse(69,58,17,17),team);
    p.paint(ellipse(69,58,9,9),INK.steel).paint(ellipse(67,55,3,3),INK.snow);
  },
  flag:{ink:INK.rome,edge:INK.cream,mark:['.#...#...#.','.###.#.###.','.#########.','..#######..','..##...##..','..##.#.##..','..#######..','..##...##..','..##...##..','.###...###.','####...####']},
};

// 제노바의 적십자기와 항해용 측심줄, 검은 모자와 흰 수염
function doriaBust(p,team) {
  p.paint(curve([[18,78],[21,55],[42,44],[61,45],[79,59],[80,78]]),team,{tone:0.2});
  p.paint(shape([[24,53],[39,42],[48,67],[57,42],[72,51],[61,78],[35,78]]),INK.black);
  p.paint(ellipse(48,34,18,21),INK.tan);
  p.paint(curve([[31,27],[35,40],[47,47],[61,40],[66,26],[64,50],[57,61],[47,68],[33,54]]),INK.silver,{tone:1});
  p.paint(limb(45,46,3,40,51,2),INK.snow).paint(limb(50,46,3,56,50,2),INK.snow);
  p.line(INK.snow,3,46,54,48,63,1);
  for(const x of [39,54]){
    p.paint(limb(x-4,29,1.6,x+4,30,1),INK.snow);
    p.paint(ellipse(x,34,2,1.5),INK.black);
  }
  p.paint(shape([[47,33],[44,42],[50,42]]),INK.umber);
  p.paint(ellipse(46,16,24,11),INK.black).paint(limb(23,24,3,70,21,3),INK.black);
  p.paint(ellipse(63,18,4,4),INK.bronze).paint(ellipse(63,18,2,2),INK.rome);
}
HEROES.doriaC5 = {
  bust:doriaBust,
  draw(p,team){
    legs(p);
    p.paint(limb(11,84,1.5,14,5,1.5),INK.leather);
    p.paint(shape([[14,8],[42,7],[42,24],[14,25]]),INK.snow);
    p.paint(limb(16,16,2,40,15,2),INK.rome).paint(limb(26,10,2,26,22,2),INK.rome);
    p.paint(shape([[28,48],[66,47],[75,81],[21,81]]),team);
    p.place(0.76,12,2);
    doriaBust(p,team);
    p.place();
    p.paint(limb(27,61,2,67,61,2),INK.leather).paint(ellipse(46,61,4,4),INK.bronze);
    p.paint(limb(31,44,5,17,55,4),team).paint(ellipse(14,54,4,4),INK.tan);
    p.paint(limb(65,44,5,78,50,4),team).paint(ellipse(80,49,4,4),INK.tan);
    p.paint(limb(81,48,1,83,77,1),INK.sand).paint(shape([[81,74],[85,74],[89,86],[77,86]]),INK.steel);
  },
  flag:{ink:INK.rome,edge:INK.snow,mark:['....###....','....###....','....###....','....###....','###########','###########','###########','....###....','....###....','....###....','....###....']},
};

// 엘 시드 · 기병창의 붉은 깃폭과 푸른 띠
function elcidBust(p,team) {
  p.paint(curve([[27,52],[43,42],[63,44],[76,59],[72,78],[18,78]]),team,{tone:0.6});
  p.paint(limb(29,51,4,63,76,4),INK.sea,{tone:1}).paint(ellipse(34,54,5,5),INK.bronze);
  p.paint(ellipse(46,32,24,25),INK.iron,{detail:(x,y)=>Math.cos(x*1.6)*Math.sin(y*1.5)});
  face(p);
  beard(p,[[35,38],[48,45],[65,38],[63,54],[51,62],[39,53]],INK.black);
  p.paint(curve([[24,22],[30,12],[47,1],[61,9],[69,24]]),INK.steel,{tone:0.6});
  p.paint(limb(26,23,2,69,22,2),INK.bronze).paint(limb(54,23,1.5,56,35,1.6),INK.steel,{tone:1});
}
HEROES.elcid = {
  bust:elcidBust,
  draw(p,team) {
    horse(p,team,INK.snow,{mane:INK.iron,socks:INK.black,cloth:team});
    p.place(0.76,4,1);
    elcidBust(p,team);
    p.place();
    p.paint(limb(39,53,4,48,68,4),INK.iron).paint(ellipse(51,70,6,3),INK.leather);
    p.paint(limb(52,42,4,65,38,3),INK.steel).paint(limb(50,76,1.5,78,12,1.5),INK.leather);
    p.paint(shape([[76,12],[84,1],[82,14],[77,18]]),INK.steel);
    p.paint(shape([[75,14],[61,10],[50,12],[58,19],[49,23],[70,25]]),INK.castile,{tone:1});
    p.paint(limb(71,23,1,59,30,0.7),INK.sea).paint(ellipse(65,39,3.2,3.2),INK.tan);
  },
  flag:{ink:INK.castile,edge:INK.cream,mark:['.....#.....','....###....','...#####...','.....#.....','.....####..','.....###...','.....####..','.....#.....','.....#.....','.....#.....','.....#.....']},
};

function yanggyuBust(p,team) {
  p.paint(curve([[23,78],[28,51],[44,44],[65,49],[74,80]]),INK.iron,{tone:0.4,detail:scales});
  p.paint(curve([[29,43],[18,49],[1,41],[10,57],[0,66],[22,65],[42,56]]),team,{tone:1});
  p.paint(limb(29,50,5,63,49,5),team,{tone:0.6}).paint(ellipse(33,50,4,4),INK.bronze);
  p.paint(limb(24,28,7,23,44,6),INK.iron,{detail:scales});
  face(p);
  beard(p,[[41,42],[53,46],[64,40],[61,52],[54,56],[45,52]]);
  p.paint(limb(47,42,1.5,54,40,1.2),INK.hair).paint(limb(57,40,1.2,63,42,1.3),INK.hair);
  p.paint(curve([[49,8],[32,1],[16,0],[1,15],[17,10],[12,15],[33,9]]),INK.snow,{tone:0.6});
  p.paint(ellipse(46,24,23,19),INK.steel,{clip:(x,y)=>y<26,tone:0.2,detail:x=>Math.round(x)%10===0?-1:0});
  p.paint(limb(24,25,2,69,25,2),INK.bronze).paint(limb(47,4,2,47,24,2),team);
  p.paint(shape([[47,12],[52,21],[47,26],[42,21]]),INK.bronze,{tone:1});
}
HEROES.yanggyu = {
  bust:yanggyuBust,
  draw(p,team) {
    horse(p,team,INK.black,{mane:INK.hair,socks:INK.snow,cloth:team});
    p.paint(limb(19,36,5,33,62,4),INK.leather);
    for (const x of [10,15,20]) p.paint(limb(x,23,1,x+5,40,1),INK.leather).paint(ellipse(x,24,2,5,-18),INK.snow);
    p.place(0.76,4,1);
    yanggyuBust(p,team);
    p.place();
    p.paint(limb(40,55,4,47,67,4),INK.iron).paint(ellipse(49,70,6,3),INK.leather);
    p.paint(limb(22,56,3,33,67,3),INK.cream).paint(limb(25,63,1,30,59,1),INK.rome);
    const [x,y]=drawnBow(p,79,33,-9,{wood:INK.leather,tips:INK.snow});
    p.paint(limb(34,43,4,x,y,3),team).paint(ellipse(x,y,3,3),INK.tan);
    p.paint(limb(53,43,4,77,34,3.5),team,{tone:0.6}).paint(ellipse(79,33,3,3),INK.tan);
  },
  flag:{ink:INK.goryeo,edge:INK.snow,mark:['.....#.....','....###....','...#####...','..#######..','.....#.....','.....#.....','.....#.....','...#.#.#...','...#####...','....###....','.....#.....']},
};

// 야쿠브 · 푸른 두건, 구릿빛 망토, 창과 그릇의 세 자국. 깃발 무늬는 창작.
function yaqubBust(p,team) {
  p.paint(curve([[29,53],[43,46],[59,46],[73,58],[76,79],[21,79]]),team,{tone:0.3});
  p.paint(limb(35,51,3,58,74,3),INK.bronze).paint(ellipse(39,55,5,5),INK.saffarid,{tone:1});
  p.paint(curve([[33,18],[23,19],[12,27],[4,42],[17,35],[33,32]]),INK.sea,{tone:0.5});
  face(p);
  beard(p,[[37,40],[49,46],[65,39],[61,52],[51,57],[43,52]]);
  p.paint(limb(57,36,0.8,64,42,0.4),INK.leather,{edge:false});
  p.paint(ellipse(48,17,24,13),INK.sea,{tone:0.6,detail:(x,y)=>Math.sin((x+y*2)*0.6)});
  p.paint(limb(29,24,3,66,15,3),INK.sea,{tone:1.2}).paint(ellipse(58,20,3.6,3.6),INK.saffarid,{tone:1});
}
HEROES.yaqub = {
  bust:yaqubBust,
  draw(p,team) {
    horse(p,team,INK.leather,{mane:INK.black,cloth:INK.saffarid});
    p.place(0.76,4,1);
    yaqubBust(p,team);
    p.place();
    p.paint(limb(42,54,5,48,66,4),INK.iron).paint(ellipse(52,68,5,3),INK.leather);
    p.paint(limb(59,80,1.6,80,11,1.6),INK.leather,{tone:0.9})
      .paint(shape([[76,13],[84,-5],[84,15],[79,19]]),INK.steel,{tone:1})
      .paint(limb(49,43,4.5,68,47,3.5),team).paint(ellipse(69,46,4,4),INK.tan);
    p.paint(ellipse(30,51,10,11),INK.bronze).paint(ellipse(30,51,8,9),INK.saffarid);
    for(const x of [26,30,34])p.line(INK.cream,4,x-1,54,x+1,48,1.4);
  },
  flag:{ink:INK.saffarid,edge:INK.sea,mark:['...........','...#..#..#.','...#..#..#.','..#..#..#..','..#..#..#..','.#..#..#...','.#..#..#...','...........','###########','.#########.','...#####...']},
};

// 압드 알무민. 살라딘의 두건과 갑옷을 모랫빛으로 바꾸고, 깃발에는 칼집 세 줄을 낸 빵을 넣는다
HEROES.mumin = { ...HEROES.saladin, flag: { ...HEROES.saladin.flag, ink: INK.muwahhid, edge: INK.leather } };
HEROES.mumin.flag.mark = ['...........', '...#####...', '..#######..', '.###.##.##.', '.##.##.###.', '##.##.##.##', '.###.##.##.', '.##.##.###.', '..#######..', '...#####...', '...........'];
HEROES.ottokar = { ...HEROES.guesclin, flag: { ...HEROES.guesclin.flag, ink: INK.premysl, edge: INK.snow } };
HEROES.ottokar.flag.mark = ['.....#.....', '.....#.....', '.#########.', '.#...#...#.', '###..#..###', '#.#..#..#.#', '###..#..###', '.....#.....', '.....#.....', '....###....', '..#######..'];
HEROES.ranjit = { ...HEROES.shershah, flag: { ...HEROES.shershah.flag, ink: INK.khalsa, edge: INK.snow } };
// 종이에 찍은 손바닥
HEROES.ranjit.flag.mark = ['....#......', '..#.#.#....', '..#.#.#.#..', '..#.#.#.#..', '..#.#.#.#..', '#.#######..', '##.######..', '.########..', '..#######..', '...#####...', '....###....'];
HEROES.dusan = { ...HEROES.richard, flag: { ...HEROES.richard.flag, ink: INK.nemanjic, edge: INK.rome } };
// 머리가 둘인 독수리
HEROES.dusan.flag.mark = ['.##.....##.', '###.....###', '..##...##..', '#..##.##..#', '##.#####.##', '###########', '###########', '#.#######.#', '...#####...', '..#.###.#..', '....###....'];
HEROES.bela = { ...HEROES.richard, flag: { ...HEROES.richard.flag, ink: INK.arpad, edge: INK.snow } };
// 아르파드 왕가의 가로 줄무늬 방패
HEROES.bela.flag.mark = ['###########', '#.........#', '###########', '#.........#', '###########', '#.........#', '.#########.', '.#.......#.', '..#######..', '...#...#...', '....###....'];

// 바야르 · 흰 깃을 뒤로 젖힌 투구와 세 매듭이 달린 창
function bayardBust(p,team) {
  const {steel,iron,leather,snow,bronze,silver}=INK;
  p.paint(curve([[44,42],[60,45],[77,61],[70,80],[7,80],[21,60]]),team);
  p.paint(curve([[32,46],[51,44],[66,55],[59,78],[33,72],[25,56]]),steel);
  p.paint(ellipse(29,54,11,10),silver).paint(limb(32,45,3,58,50,3),iron);
  p.paint(limb(29,54,3,60,74,3),team).paint(ellipse(33,56,4,4),bronze);
  p.paint(ellipse(45,29,24,24),leather);
  face(p);
  beard(p,[[35,39],[47,45],[64,39],[59,51],[50,54],[39,48]],leather);
  p.paint(curve([[23,33],[19,22],[28,10],[45,5],[62,10],[69,24],[39,22]]),steel);
  p.paint(shape([[22,23],[67,15],[72,20],[66,25],[40,25],[25,34]]),silver);
  p.paint(ellipse(30,28,3.5,3.5),bronze);
  p.paint(curve([[42,9],[28,0],[12,1],[2,15],[14,10],[23,13],[28,10],[40,14]]),snow);
}
HEROES.bayard = {
  bust:bayardBust,
  draw(p,team) {
    horse(p,team,INK.leather,{mane:INK.black,socks:INK.snow,cloth:team});
    p.place(.74,6,3);
    bayardBust(p,team);
    p.place();
    p.paint(limb(39,51,5,52,67,4),INK.iron).paint(ellipse(55,70,6,3),INK.steel);
    p.paint(limb(51,41,5,65,39,4),INK.steel);
    p.paint(limb(44,75,1.5,80,10,1.5),INK.leather);
    p.paint(shape([[77,11],[86,1],[82,14]]),INK.silver);
    p.paint(shape([[79,11],[64,9],[54,13],[62,16],[53,21],[73,23]]),INK.lily);
    for(let i=0;i<3;i++)p.paint(ellipse(73-2*i,24+4*i,2.4,1.5),INK.water);
    p.paint(ellipse(65,39,3.6,3.6),INK.iron);
  },
  flag:{ink:INK.lily,edge:INK.sand,mark:['.....#.....','....###....','....###....','.##..#..##.','####.#.####','.#.#####.#.','....###....','..#######..','....###....','...#.#.#...','.....#.....']},
};

// 척준경 · 성문에서 손을 내밀 때 왼팔을 덮는 둥근 방패
function cheokBust(p,team) {
  const {iron,steel,rome,bronze,hair,goryeo}=INK;
  p.paint(curve([[22,73],[28,47],[48,42],[61,45],[72,75]]),iron,{detail:scales});
  p.paint(curve([[26,45],[10,40],[0,50],[10,49],[3,65],[21,57],[40,56]]),goryeo);
  p.paint(limb(27,47,4,60,53,5),team,{tone:1}).paint(ellipse(32,49,4,4),bronze);
  p.paint(limb(25,26,6,25,44,5),steel,{detail:scales});
  face(p);
  beard(p,[[44,42],[54,45],[64,40],[60,50],[51,53],[46,49]]);
  p.paint(limb(47,42,1.4,54,40,1.2),hair).paint(limb(57,40,1.2,63,42,1.2),hair);
  p.paint(curve([[49,10],[33,0],[13,2],[1,19],[11,13],[9,21],[24,12],[35,9]]),rome,{tone:1});
  p.paint(curve([[23,26],[28,13],[45,4],[57,9],[69,22],[70,26]]),iron,{tone:1.1});
  p.paint(limb(23,26,1.8,70,24,1.9),bronze).paint(limb(45,6,1.5,48,25,2),steel);
  p.paint(shape([[48,13],[53,20],[49,26],[44,21]]),bronze,{tone:1});
}
HEROES.cheok = {
  bust:cheokBust,
  draw(p,team) {
    const {steel,silver,bronze,leather,cream,iron}=INK;
    legs(p);
    cheokBust(p,team);
    p.paint(limb(60,53,5,76,50,4),steel).paint(limb(71,60,2,79,46,2),leather);
    p.paint(shape([[76,45],[90,16],[95,11],[93,22],[81,48]]),silver,{tone:1});
    p.paint(limb(72,44,2,84,50,2),bronze).paint(ellipse(75,52,4,4),INK.tan);
    p.paint(ellipse(33,62,23,23),bronze).paint(ellipse(33,62,20,20),leather);
    p.paint(ellipse(33,62,13,13),iron).paint(ellipse(33,62,8,8),bronze,{tone:1});
    p.paint(limb(24,49,1.1,32,46,1.1),cream);
    for(const [x,y] of [[24,49],[32,46],[33,78],[49,62],[17,62]])p.paint(ellipse(x,y,1.5,1.5),steel);
  },
  flag:{ink:INK.goryeo,edge:INK.cream,mark:['...#####...','..#######..','.##.....##.','##..#.#..##','##.......##','##..###..##','##..###..##','##.......##','.##.....##.','..#######..','...#####...']},
};

// 감녕전의 활과 방울. 기존 초상화의 긴 깃을 배 위에서도 보이게 그린다.
function ganningBust(p,team) {
  const {iron,leather,hair,bronze,cream,wu}=INK;
  p.paint(curve([[25,50],[6,50],[0,65],[12,62],[5,77],[36,64],[60,49]]),team);
  p.paint(curve([[26,73],[28,50],[40,44],[63,47],[70,74]]),leather,{detail:scales});
  p.paint(limb(28,49,5,59,58,4),iron,{detail:scales});
  face(p);
  p.paint(limb(45,41,1.5,52,39,1.4),hair).paint(limb(57,39,1.4,63,41,1.3),hair);
  p.paint(curve([[21,28],[29,9],[46,3],[61,10],[68,24],[44,21]]),leather);
  p.paint(limb(24,27,2,66,24,1.6),bronze);
  p.paint(curve([[43,14],[31,1],[13,1],[0,19],[12,12],[9,21],[26,12]]),wu,{detail:x=>x%5===1?1.2:0});
  p.paint(curve([[42,13],[24,9],[10,16],[1,38],[13,27],[25,19]]),cream);
  p.paint(ellipse(43,14,4,4),bronze);
  for(const [x,y] of [[27,52],[36,56],[45,60]]){
    p.paint(ellipse(x,y,4,4.5),bronze,{tone:1.1}).paint(ellipse(x,y+3,1,2),hair);
  }
}
HEROES.ganning = {
  bust:ganningBust,
  draw(p,team) {
    horse(p,team,INK.black,{mane:INK.iron,socks:INK.snow,cloth:team});
    p.place(.75,4,1);
    ganningBust(p,team);
    p.place();
    p.paint(limb(36,51,5,46,68,4),INK.leather).paint(ellipse(49,70,6,3),INK.iron);
    const [x,y]=drawnBow(p,80,31,-8,{wood:INK.leather,tips:INK.bronze});
    p.paint(limb(49,40,4,x,y,3.5),INK.iron).paint(ellipse(x,y,3.8,4),INK.tan);
  },
  flag:{ink:INK.wu,edge:INK.cream,mark:['.....#.....','....###....','...#...#...','..#######..','.##.....##.','.#.......#.','.#...#...#.','.#..###..#.','.####.####.','.....#.....','....###....']},
};

// 사나다 마사유키. 진홍색 겉옷, 여섯 닢을 새긴 투구와 신호용 부채.
function masayukiBust(p,team) {
  const {black,cream,wa,bronze,hair}=INK;
  p.paint(curve([[42,43],[17,45],[7,64],[0,78],[23,73],[43,61]]),team);
  p.paint(curve([[25,74],[29,47],[48,40],[65,48],[67,75]]),wa);
  p.paint(limb(32,47,4,54,64,4),black).paint(limb(32,45,2,55,62,2),cream);
  face(p);
  p.paint(curve([[24,24],[10,43],[29,49],[37,28]]),black,{detail:scales});
  p.paint(curve([[19,27],[20,11],[38,3],[59,6],[70,23],[48,21]]),black);
  p.paint(limb(21,26,2.5,70,23,2),wa);
  for(const x of [40,48,56]) for(const y of [10,17]) {
    p.paint(ellipse(x,y,3.4,3.4),bronze,{tone:1.2}).paint(ellipse(x,y,1.3,1.3),black);
  }
  p.paint(limb(45,41,1.6,52,39,1),hair).paint(limb(57,39,1.2,64,41,1.6),hair);
  p.paint(shape([[46,45],[58,44],[54,56]]),hair);
}
HEROES.masayuki = {
  bust:masayukiBust,
  draw(p,team) {
    legs(p);
    masayukiBust(p,team);
    arm(p,team,[39,48],[70,58]);
    p.paint(limb(68,67,2,78,33,2),INK.bronze);
    p.paint(curve([[74,51],[61,36],[68,29],[81,27],[94,35],[94,43]]),INK.cream);
    for (let i=0;i<5;i++)p.paint(limb(74,51,1,65+i*6,33+Math.abs(i-2)*2,.6),INK.leather);
    p.paint(ellipse(79,37,5,5),INK.wa).paint(ellipse(70,58,4,4),INK.tan);
    p.paint(curve([[68,65],[78,72],[70,83],[74,72],[66,69]]),team);
  },
  flag:{ink:INK.wa,edge:INK.cream,mark:['...........','...........','###.###.###','#.#.#.#.#.#','###.###.###','...........','###.###.###','#.#.#.#.#.#','###.###.###','...........','...........']},
};

function xenophonBust(p,team) {
  const {bronze,chu,cream,hair}=INK;
  p.paint(curve([[46,41],[22,43],[14,57],[1,75],[31,70],[47,57]]),team);
  p.paint(curve([[23,74],[26,45],[47,41],[66,49],[68,75]]),bronze);
  p.paint(limb(29,47,3,59,69,3),chu).paint(limb(32,46,1,62,68,1),cream);
  face(p);
  p.paint(curve([[31,33],[38,40],[49,43],[65,42],[59,51],[49,56],[36,49]]),hair);
  p.paint(curve([[9,30],[10,12],[26,2],[54,-2],[69,9],[74,19],[45,14],[20,21]]),chu,
    {detail:(x,y)=>Math.cos(x*.8-y*.4)});
  p.paint(curve([[22,24],[24,14],[39,8],[58,10],[69,23],[46,20]]),bronze);
  p.paint(limb(23,25,2,68,22,2),bronze,{tone:1.5});
  p.paint(shape([[23,24],[33,22],[34,36],[39,47],[26,41]]),bronze);
}
HEROES.xenophon = {
  bust:xenophonBust,
  draw(p,team) {
    legs(p);
    xenophonBust(p,team);
    arm(p,team,[57,49],[76,53]);
    p.paint(limb(68,85,1.6,84,18,1.6),INK.leather);
    p.paint(shape([[84,20],[80,14],[89,2],[89,16]]),INK.steel);
    p.paint(ellipse(76,53,4,4),INK.tan);
    p.paint(ellipse(30,57,20,23),INK.bronze).paint(ellipse(30,57,17,20),INK.chu);
    for(const y of [54,61])for(const x of [16,30]){
      p.paint(limb(x,y,1.5,x+7,y-5,1.5),INK.cream).paint(limb(x+7,y-5,1.5,x+14,y,1.5),INK.cream);
    }
  },
  flag:{ink:INK.chu,edge:INK.cream,mark:['...........','...........','..##...##..','.#..#.#..#.','#....#....#','...........','..##...##..','.#..#.#..#.','#....#....#','...........','...........']},
};

// 바예지드의 붉은 모자와 흰 터번, 청록 장식은 티무르 편에 있는 초상과 맞춘다.
function bayezidBust(p,team) {
  const {bronze,snow,ginger,iron,water}=INK;
  p.paint(curve([[33,43],[7,42],[1,60],[11,55],[2,73],[19,65],[14,80],[53,74],[71,76],[64,47]]),team);
  p.paint(curve([[25,76],[28,52],[41,44],[58,45],[69,72],[50,78]]),iron,{detail:scales});
  p.paint(limb(27,49,4,55,59,3),bronze).paint(ellipse(32,51,3,3),water);
  face(p);
  beard(p,[[36,38],[47,44],[61,41],[60,53],[50,57],[40,51]],ginger);
  p.paint(curve([[22,29],[21,15],[41,1],[61,6],[66,21],[53,26]]),team);
  p.paint(curve([[22,35],[13,30],[12,19],[21,11],[38,16],[64,11],[70,21],[62,26],[48,23],[33,26]]),snow);
  p.paint(limb(21,30,5,57,15,4),snow,{tone:1});
  p.paint(ellipse(55,16,5,6),bronze).paint(ellipse(56,15,3,4),water);
}
HEROES.bayezidY = {
  bust:bayezidBust,
  draw(p,team) {
    horse(p,team,INK.black,{mane:INK.iron,socks:INK.cream,cloth:team});
    p.place(.74,6,2);
    bayezidBust(p,team);
    p.place();
    p.paint(limb(38,47,5,53,67,4),INK.leather).paint(ellipse(56,69,6,3),INK.iron);
    p.paint(limb(50,41,5,64,38,4),INK.iron,{detail:scales});
    p.paint(limb(39,77,1.7,79,10,1.5),INK.leather);
    p.paint(shape([[75,12],[85,1],[82,15]]),INK.steel);
    p.paint(shape([[78,13],[67,11],[53,14],[63,17],[51,24],[72,22]]),team);
    p.paint(limb(69,14,1,62,21,1),INK.bronze).paint(ellipse(64,38,4,3),INK.hide);
  },
  flag:{ink:INK.osman,edge:INK.bronze,mark:['......##...','.....##....','....###....','...###.....','..#######..','....####...','....###....','...###.....','...##......','..##.......','..#........']},
};

// 정성공의 검은 관과 옥 장식, 명군의 붉은 옷. 깃발 무늬는 두 폭의 돛이다.
function koxingaBust(p,team) {
  const {bronze,iron,black,cream,leaf}=INK;
  p.paint(curve([[5,76],[14,54],[36,44],[62,43],[74,60],[64,76]]),team,{detail:scales});
  p.paint(limb(18,49,3,54,68,4),cream).paint(limb(60,47,3,32,75,4),bronze);
  face(p);
  beard(p,[[38,40],[50,44],[61,40],[55,55],[49,60],[44,55]],black);
  p.paint(shape([[23,29],[22,14],[30,4],[55,4],[64,13],[65,26]]),black);
  for(const x of [31,39,47,55])p.paint(limb(x,8,1,x+2,19,1),iron);
  p.paint(limb(22,24,2,63,22,2),bronze);
  p.paint(ellipse(50,23,5,5),bronze).paint(ellipse(50,22,3,3),leaf);
}
HEROES.koxinga = {
  bust:koxingaBust,
  draw(p,team) {
    legs(p);
    p.paint(shape([[27,47],[62,43],[72,80],[16,80]]),team);
    p.place(.8,3,0);
    koxingaBust(p,team);
    p.place();
    p.paint(limb(19,41,5,37,55,6),team).paint(limb(33,55,5,57,43,5),INK.iron);
    p.paint(limb(51,47,1.6,66,22,1.8),INK.leather).paint(ellipse(66,21,3,3),INK.ginger);
    for(const x of [47,72])p.paint(ellipse(x,76,11,11),INK.leather).paint(ellipse(x,76,5,5),INK.bronze);
    p.paint(limb(33,68,10,90,55,8),INK.iron);
    for(const x of [44,73,85])p.paint(limb(x,56-(x-44)*.22,2,x+4,76-(x-44)*.22,2),INK.bronze);
    p.paint(ellipse(90,55,5,8),INK.black);
  },
  flag:{ink:INK.daming,edge:INK.bronze,mark:['.....#.....','....##.....','...###..#..','..####.##..','.#####.###.','.....#.....','###########','.#########.','..#######..','...........','...........']},
};

// 아우렐리아누스. 은화의 방사관과 기병창, 도보와 기마에서 함께 쓰는 붉은 망토.
function aurelianBust(p,team) {
  const {bronze,iron,steel,cream}=INK;
  p.paint(shape([[40,41],[15,45],[0,61],[15,58],[2,78],[34,74],[68,72],[64,48]]),team);
  p.paint(curve([[26,73],[30,48],[47,44],[62,49],[67,72],[50,79]]),steel,{detail:scales});
  p.paint(limb(26,50,5,55,60,3),team).paint(ellipse(32,52,5,5),bronze).paint(ellipse(32,52,2,2),cream);
  face(p);
  beard(p,[[34,36],[44,42],[55,43],[63,39],[61,47],[51,53],[40,48]],iron);
  p.paint(curve([[25,29],[26,16],[40,10],[57,11],[66,22],[47,18],[33,28]]),iron);
  for(let i=-3;i<=3;i++){
    const x=44+6*i;
    p.paint(shape([[x-4,21],[x+2.4*i,1+i*i],[x+4,21]]),bronze,{tone:1.2});
  }
  p.paint(limb(25,22,3,64,20,3),bronze,{tone:.8}).paint(ellipse(50,21,3,3),team);
}
HEROES.aurelian = {
  bust:aurelianBust,
  draw(p,team) {
    horse(p,team,INK.snow,{mane:INK.steel,socks:INK.iron,cloth:team});
    p.place(.73,6,1);
    aurelianBust(p,team);
    p.place();
    p.paint(limb(37,48,5,50,66,4),INK.leather).paint(ellipse(53,68,6,3),INK.iron);
    p.paint(limb(49,41,5,65,40,4),INK.steel,{detail:scales});
    p.paint(limb(18,75,1.6,84,24,1.5),INK.leather);
    p.paint(shape([[78,24],[94,15],[86,29],[81,28]]),INK.steel,{tone:.9});
    p.paint(ellipse(64,40,4,4),INK.hide);
    p.paint(ellipse(28,49,12,15),INK.bronze).paint(ellipse(28,49,10,13),team);
    p.paint(ellipse(28,49,5,5),INK.bronze,{tone:1});
  },
  flag:{ink:INK.rome,edge:INK.bronze,mark:['.....#.....','.#...#...#.','..#.....#..','....###....','...#####...','##.#####.##','...#####...','....###....','..#.....#..','.#...#...#.','.....#.....']},
};

// 고선지. 푸른 술과 목도리, 흉갑의 두 원반, 파미르의 봉우리 두 개를 새긴 깃발.
function goseonjiBust(p,team) {
  const {bronze,iron,steel,water,snow}=INK;
  p.paint(shape([[39,43],[15,41],[1,50],[19,52],[0,68],[32,65],[58,54]]),water);
  p.paint(curve([[25,76],[30,48],[44,44],[64,48],[67,76]]),steel,{detail:scales});
  for(const x of [39,58])p.paint(ellipse(x,62,8,9),bronze).paint(ellipse(x,62,6,7),steel,{tone:.9});
  p.paint(limb(28,49,5,56,54,4),water).paint(ellipse(35,52,4,4),team);
  face(p);
  beard(p,[[38,38],[49,43],[60,41],[55,49],[47,51]]);
  p.paint(curve([[25,30],[26,18],[43,9],[60,14],[67,24],[48,21],[33,30]]),steel,{detail:scales});
  p.paint(limb(27,25,2,64,22,2),bronze);
  p.paint(curve([[45,13],[37,1],[14,3],[5,14],[25,10],[41,18]]),water,{tone:.8});
  p.paint(shape([[39,19],[46,7],[54,19],[48,27]]),bronze);
  p.paint(ellipse(46,18,3,4),water).paint(ellipse(45,17,1,2),snow);
  p.paint(limb(26,27,3,29,39,4),iron);
}
HEROES.goseonji = {
  bust:goseonjiBust,
  draw(p,team) {
    horse(p,team,INK.silver,{mane:INK.iron,socks:INK.snow,cloth:INK.water});
    p.place(.74,7,1);
    goseonjiBust(p,team);
    p.place();
    p.paint(limb(36,49,5,49,65,4),INK.leather).paint(ellipse(51,67,6,3),INK.iron);
    p.paint(limb(30,41,4,46,50,4),INK.steel,{detail:scales});
    p.paint(limb(9,76,1.6,84,23,1.5),INK.leather);
    p.paint(curve([[76,29],[61,29],[59,34],[68,32],[76,34]]),INK.water);
    p.paint(shape([[78,24],[94,15],[85,29],[81,28]]),INK.snow);
    p.paint(ellipse(47,49,4,4),INK.hide);
  },
  flag:{ink:INK.water,edge:INK.bronze,mark:['...........','...#.......','..###...#..','..#.#..###.','.#...#.#.#.','.#...##...#','#.....#...#','#.........#','###########','...........','...........']},
};

// 17세기 제독의 흰 옷깃과 목걸이. 육상에선 장총, 군기에는 닻을 그린다.
function deruyterBust(p,team) {
  const {black,bronze,cream,leather}=INK;
  p.paint(curve([[24,73],[25,51],[37,43],[58,42],[67,52],[67,73]]),black);
  p.paint(shape([[25,63],[62,47],[65,52],[28,69]]),team);
  p.paint(curve([[26,48],[46,40],[63,46],[61,56],[50,53],[45,55],[34,56]]),cream);
  for(let n=-4;n<=4;n++)p.paint(ellipse(48+4*n,58-n*n*.6,2,1.7),bronze,{tone:1});
  p.paint(ellipse(48,61,3,4),bronze);
  face(p);
  p.paint(curve([[28,32],[26,18],[38,7],[59,9],[68,19],[66,28],[56,22],[41,23],[36,33]]),leather);
  for(const x of [26,32,67]){
    for(const y of [23,31,39,46])p.paint(ellipse(x+(y%3),y,4,6),leather,{tone:x===26?-.3:.3});
  }
  p.paint(limb(48,40,1,54,39,1.4),black).paint(limb(54,39,1.4,60,41,1),black);
  p.paint(shape([[49,45],[57,45],[53,50]]),black);
}
HEROES.deruyter = {
  bust:deruyterBust,
  draw(p,team){
    legs(p);
    deruyterBust(p,team);
    p.paint(limb(62,52,5,64,59,4),INK.black);
    p.paint(limb(26,74,4,51,57,3),INK.umber).paint(limb(45,59,2.6,90,28,2),INK.iron);
    p.paint(limb(62,47,2.5,65,45,2.5),INK.bronze);
    p.paint(limb(29,51,5,39,63,5),INK.black);
    for(const [x,y] of [[43,62],[64,50]])p.paint(ellipse(x,y,4,4),INK.hide);
  },
  flag:{ink:INK.republicDR,edge:INK.cream,mark:['....###....','....#.#....','....###....','.....#.....','..#######..','.....#.....','.#...#...#.','###..#..###','..#..#..#..','...#####...','.....#.....']},
};

// 필리포스 2세의 투구 술과 방패 무늬는 전장에서 왕을 알아보기 위한 각색이다.
function philipBust(p,team) {
  const {bronze,cream,leather}=INK;
  p.paint(curve([[45,42],[21,39],[9,62],[0,84],[41,69],[65,56]]),team);
  p.paint(curve([[21,74],[27,46],[45,40],[66,47],[69,73]]),bronze);
  p.paint(limb(28,47,3,57,70,3),leather).paint(ellipse(55,49,4,4),cream);
  face(p);
  beard(p,[[30,30],[44,40],[55,41],[66,39],[60,53],[48,59],[34,52]],leather);
  p.paint(curve([[4,39],[7,17],[26,1],[52,0],[67,9],[68,16],[42,10],[17,26]]),team,{detail:plumeLine});
  p.paint(curve([[19,27],[23,15],[41,6],[62,11],[71,23],[45,20]]),bronze);
  p.paint(limb(20,26,2,69,22,2),cream);
  p.paint(shape([[22,25],[35,24],[31,33],[39,45],[24,42]]),bronze);
}
HEROES.philip = {
  bust:philipBust,
  flag:{ink:INK.rome,edge:INK.cream,mark:['.....#.....','..#..#..#..','...#.#.#...','....###....','..#######..','###########','..#######..','....###....','...#.#.#...','..#..#..#..','.....#.....']},
  draw(p,team) {
    legs(p);
    philipBust(p,team);
    arm(p,team,[56,48],[72,55]);
    p.paint(limb(62,86,1.9,84,15,1.8),INK.leather);
    p.paint(shape([[81,16],[81,9],[90,0],[88,14],[84,19]]),INK.steel);
    p.paint(ellipse(72,55,4,4),INK.tan);
    p.paint(ellipse(26,57,19,21),INK.bronze).paint(ellipse(26,57,16,18),team);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      p.paint(limb(26,57,1.9,26+13*Math.cos(a),57+15*Math.sin(a),.6),INK.bronze,{edge:false});
    }
    p.paint(ellipse(26,57,5,5),INK.cream);
  },
};

// 강물과 세 매듭은 대월 리 왕조 편의 이야기에서 따온 게임 표식이다.
function riverGeneral(p,team) {
  const {water,bronze,iron,rome}=INK;
  p.paint(curve([[43,50],[25,39],[4,78],[31,73],[60,67]]),team);
  p.paint(curve([[21,73],[29,43],[45,40],[68,49],[68,74]]),iron,{
    detail:(x,y)=>Math.floor(y)%5===0||Math.floor(x+y*.2)%6===0?-1:.6,
  });
  p.paint(limb(28,46,3,59,69,3),water);
  face(p);
  p.paint(curve([[22,30],[29,9],[42,8],[47,1],[53,8],[69,10],[72,30]]),water);
  p.paint(curve([[18,21],[34,25],[47,21],[58,25],[76,21],[64,30],[27,30]]),bronze);
  p.paint(ellipse(47,23,3,4),rome);
  p.paint(limb(24,26,1.3,17,47,1.4),rome);
  for(const [x,y] of [[22,32],[20,38],[18,44]])p.paint(ellipse(x,y,2.4,2.4),rome,{tone:1});
}
HEROES.lythuongkiet = {
  bust:riverGeneral,
  flag:{ink:INK.water,edge:INK.cream,mark:['.....#.....','....###....','.....#.....','....###....','.....#.....','....###....','.....#.....','..##...##..','##..###..##','..##...##..','##..###..##']},
  draw(p,team) {
    legs(p);
    riverGeneral(p,team);
    arm(p,team,[56,49],[72,55]);
    p.paint(limb(70,62,1.8,76,43,1.9),INK.leather);
    p.paint(shape([[72,45],[84,13],[90,7],[89,19],[79,46]]),INK.silver);
    p.paint(limb(68,42,1.7,82,46,1.7),INK.bronze);
    p.paint(ellipse(72,55,4,4),INK.tan);
    p.paint(ellipse(28,57,17,20),INK.bronze).paint(ellipse(28,57,14,17),team);
    p.paint(curve([[15,56],[25,60],[30,51],[40,52],[31,55],[25,63]]),INK.cream);
  },
};
