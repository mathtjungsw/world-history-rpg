import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, body, cape, drawnBow, face, horse, legs, scales } from './unit-parts.js';

// 열전의 주인공은 병과가 같아도 전투에서 한눈에 알아보게 따로 그린다. 초상화의 차림새를 따르고, 생김새는 게임용 각색이다.
// draw: 땅에서 싸우는 모습, bust: 배 위에 올라선 윗몸, flag: 대장선에 다는 깃발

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

export const HEROES = {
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
};
