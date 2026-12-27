import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { features, fullBeard, furCoat, furHat, goatee, hairline, head, moustache, robe, scales, strands } from './portrait-parts.js';

// 이순신 편의 인물. 생김새는 거의 모두 게임용 각색이다.

// ---- 조선

// 놋쇠 못을 박은 두정갑
export function studded(p, coat, trim = INK.bronze) {
  p.paint(curve([[4, 104], [8, 84], [24, 75], [40, 72], [56, 72], [72, 75], [88, 84], [92, 104]]), coat, { tone: 0.1 });
  p.paint(shape([[42, 72], [54, 72], [52, 104], [44, 104]], { round: 0.3 }), coat, { tone: 0.8 });
  for (let y = 80; y < 100; y += 8) for (let x = 10 + ((y / 8) % 2) * 5; x < 90; x += 10) if (Math.abs(x - 48) > 7 && y > 72 + Math.abs(x - 48) * 0.28) p.paint(ellipse(x, y, 2, 2), trim, { tone: 1 });
  p.paint(curve([[8, 90], [6, 80], [20, 74], [32, 76], [28, 86], [16, 92]]), trim, { tone: 0.2, detail: scales });
  p.paint(curve([[88, 90], [90, 80], [76, 74], [64, 76], [68, 86], [80, 92]]), trim, { tone: -0.3, detail: scales });
}

// 관복과 흉배
export function court(p, coat) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), coat, { detail: (x) => (Math.floor(x) % 15 === 0 ? -0.7 : 0) });
  p.paint(ellipse(48, 73, 15, 6), INK.cream, { tone: 0.5 }).paint(ellipse(48, 72, 11, 5), coat, { tone: -0.6 });
  p.paint(shape([[33, 86], [63, 86], [64, 106], [32, 106]], { round: 0.2 }), INK.bronze, { tone: -0.2, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 === 0 ? 1.4 : -0.5) });
}

// 목까지 내려오는 드림과 꼭대기 장식이 있는 투구
function joseonHelmet(p, coat, metal, tassel = INK.rome) {
  p.paint(curve([[25, 36], [18, 52], [18, 74], [30, 78], [33, 60], [31, 42]]), coat, { tone: 0.3 });
  p.paint(curve([[71, 36], [78, 52], [78, 74], [66, 78], [63, 60], [65, 42]]), coat, { tone: -0.2 });
  for (const [x, y] of [[24, 50], [23, 60], [25, 70]]) p.paint(ellipse(x, y, 1.9, 1.9), INK.bronze, { tone: 1 }).paint(ellipse(96 - x, y, 1.9, 1.9), INK.bronze, { tone: 0.6 });
  p.paint(limb(48, 12, 1.6, 48, -4, 1.4), INK.bronze, { tone: 0.6 });
  p.paint(curve([[48, -2], [38, 0], [32, 10], [40, 10], [48, 5], [56, 10], [64, 10], [58, 0]]), tassel, { tone: 0.4, detail: strands });
  p.paint(curve([[24, 36], [25, 22], [34, 12], [44, 7], [52, 7], [62, 12], [71, 22], [72, 36], [48, 33]], { round: 0.9 }), metal, { tone: 0.2 });
  p.paint(limb(48, 8, 1.6, 48, 32, 1.6), INK.bronze, { tone: 0.8 });
  p.paint(limb(24, 36, 2.8, 72, 36, 2.8), INK.bronze, { tone: 0.5 });
  p.paint(curve([[34, 36], [62, 36], [58, 41], [38, 41]], { round: 0.5 }), metal, { tone: 0.6 });
}

// 챙 넓은 전립과 깃털
function felt(p, team, feather = INK.leaf) {
  hairline(p, 35);
  p.paint(ellipse(66, 13, 5, 17, 38), feather, { tone: 0.5, detail: strands }).paint(ellipse(73, 6, 3, 4), INK.qi, { tone: 0.9 });
  p.paint(ellipse(48, 30, 43, 7.5), INK.black, { tone: 0.8 });
  p.paint(ellipse(48, 20, 23, 17), INK.black, { clip: (x, y) => y < 29, tone: 0.7 });
  p.paint(limb(26, 27, 2.6, 70, 27, 2.6), team, { tone: 0.7 }).paint(ellipse(48, 5, 4, 4.4), INK.bronze, { tone: 0.8 });
  for (const y of [70, 77, 84]) p.paint(ellipse(26 + (y - 70) * 0.5, y, 2.6, 2.8), INK.bronze, { tone: 0.8 });
}

// 양옆에 날개가 달린 사모
function samo(p) {
  hairline(p, 35);
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 34, 28, 12, 4.6, side * 6), INK.black, { tone: 0.9 });
  p.paint(curve([[25, 33], [26, 21], [36, 15], [38, 4], [48, 0], [58, 4], [60, 15], [70, 21], [71, 33], [48, 30]], { round: 0.8 }), INK.black, { tone: 0.8 });
  p.line(INK.black, 4, 28, 31, 68, 31);
}

// ---- 왜

export function laced(p, team, metal = INK.black) {
  p.paint(curve([[8, 104], [14, 82], [36, 73], [60, 73], [82, 82], [88, 104]]), metal, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 7 < 2 ? 1.2 : 0) });
  for (const side of [-1, 1]) {
    p.paint(shape([[48 + side * 26, 76], [48 + side * 44, 80], [48 + side * 48, 104], [48 + side * 26, 104]], { round: 0.5 }), team, { tone: side < 0 ? 0.3 : -0.2, detail: (x, y) => (Math.floor(y) % 6 < 1 ? -1.4 : Math.floor(x) % 4 === 0 ? -0.5 : 0.2) });
  }
  p.paint(limb(34, 76, 3.2, 62, 76, 3.2), INK.cream, { tone: 0.3 });
}

// front: 이마에 단 장식을 그리는 함수
export function kabuto(p, team, metal, front) {
  for (const [side, tone] of [[-1, 0.2], [1, -0.4]]) {
    p.paint(curve([[48 + side * 22, 30], [48 + side * 36, 34], [48 + side * 41, 58], [48 + side * 29, 64], [48 + side * 25, 46]]), metal, { tone, detail: (x, y) => (Math.floor(y) % 6 < 1 ? -1.4 : 0.2) });
    p.paint(curve([[48 + side * 26, 32], [48 + side * 40, 24], [48 + side * 43, 34], [48 + side * 30, 40]]), team, { tone: tone + 0.3 });
  }
  p.paint(ellipse(48, 32, 27, 25), metal, { clip: (x, y) => y < 35, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.1) });
  front(p);
  p.paint(curve([[21, 35], [48, 29], [75, 35], [72, 41], [48, 36], [24, 41]], { round: 0.6 }), metal, { tone: 0.9 });
}

export const crescent = (p) => p.paint(curve([[20, -2], [27, 14], [40, 24], [56, 24], [69, 14], [76, -2], [66, 8], [48, 15], [30, 8]], { round: 0.6 }), INK.bronze, { tone: 0.9 });
export const horns = (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 5, 26], [48 + side * 12, 12], [48 + side * 24, -4], [48 + side * 30, -2], [48 + side * 20, 14], [48 + side * 10, 28]], { round: 0.6 }), INK.bronze, { tone: 0.8 });
  p.paint(ellipse(48, 22, 5, 5), INK.bronze, { tone: 1 });
};

// 삭발한 승려
export function monk(p, team) {
  robe(p, INK.stone);
  p.paint(curve([[12, 104], [18, 82], [32, 74], [72, 98], [70, 104]]), team, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 12 === 0 ? -1 : 0) });
  for (let i = 0; i < 9; i += 1) p.paint(ellipse(28 + i * 5, 78 + Math.sin((i / 8) * Math.PI) * 18, 3, 3), INK.leather, { tone: 0.8 });
}

export const JOSEON = {
  gwonyul(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:23,chin:77,jaw:13});
    features(p,INK.skin,{brow:0.9,open:3,thick:3,nose:14});
    goatee(p,INK.silver,14);
    moustache(p,5);
    joseonHelmet(p,INK.rome,INK.iron);
  },
  gwonyulGuard(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:22,chin:76,jaw:15});
    features(p,INK.skin,{brow:1.8,open:4,thick:3,nose:13});
    goatee(p,INK.hair,5);
    moustache(p,4);
    joseonHelmet(p,INK.iron,INK.bronze);
  },
  gwonyulBow(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:20,chin:75,jaw:10});
    features(p,INK.skin,{brow:1.6,open:5,thick:3,nose:12});
    goatee(p,INK.hair,4);
    moustache(p,1);
    felt(p,team,INK.cream);
  },
  gwonyulScout(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:21,chin:74,jaw:11});
    features(p,INK.skin,{brow:2,open:3,thick:3,nose:11});
    goatee(p,INK.hair,2);
    moustache(p,2);
    felt(p,INK.leather,INK.rome);
  },
  gwonyulAid(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:19,chin:73,jaw:12});
    features(p,INK.skin,{brow:0.8,open:4,thick:3,nose:10});
    goatee(p,INK.silver,11);
    moustache(p,6);
    felt(p,INK.leaf,INK.cream);
  },

  kimsimin(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:22,chin:76,jaw:13});
    features(p,INK.skin,{brow:1.7,open:3,thick:3,nose:14});
    goatee(p,INK.hair,9);
    moustache(p,5);
    joseonHelmet(p,team,INK.steel);
  },
  kimsiminGuard(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:23,chin:75,jaw:15});
    features(p,INK.skin,{brow:2.1,open:4,thick:3,nose:13});
    goatee(p,INK.hair,6);
    moustache(p,4);
    joseonHelmet(p,INK.iron,INK.bronze);
  },
  kimsiminBow(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:19,chin:74,jaw:10});
    features(p,INK.skin,{brow:1.2,open:5,thick:3,nose:12});
    goatee(p,INK.hair,2);
    moustache(p,1);
    felt(p,team,INK.cream);
  },
  kimsiminScout(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:20,chin:73,jaw:11});
    features(p,INK.skin,{brow:1.5,open:3,thick:3,nose:11});
    goatee(p,INK.hair,4);
    moustache(p,2);
    felt(p,INK.leather,INK.rome);
  },
  kimsiminAid(p,team) {
    studded(p,team);
    head(p,INK.skin,{wide:21,chin:72,jaw:12});
    features(p,INK.skin,{brow:0.6,open:4,thick:3,nose:10});
    goatee(p,INK.silver,14);
    moustache(p,6);
    felt(p,INK.leaf,INK.cream);
  },

  // 단아하고 조심스러운 얼굴 (『징비록』)
  yisunsin(p, team) {
    p.paint(curve([[2, 104], [6, 70], [20, 60], [76, 60], [90, 70], [94, 104]]), INK.rome, { tone: -0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) });
    studded(p, team);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 10 });
    features(p, INK.skin, { brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    goatee(p, INK.hair, 13);
    moustache(p, 6);
    joseonHelmet(p, team, INK.iron);
    p.paint(ellipse(38, 24, 5, 3, -24), INK.bronze, { tone: 1 }).paint(ellipse(58, 24, 5, 3, 24), INK.bronze, { tone: 0.8 });
  },
  yigyeongrok(p, team) {
    studded(p, INK.rome);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    fullBeard(p, INK.hair, 2);
    features(p, INK.tan, { brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 11 });
    moustache(p, 3);
    felt(p, team, INK.cream);
  },
  yiunryong(p, team) {
    p.paint(limb(82, 20, 2.6, 74, 100, 2.6), INK.bronze).line(INK.cream, 4, 88, 22, 82, 98);
    studded(p, team);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.skin, { brow: 2, open: 4, thick: 3, mouth: 'smile', nose: 12 });
    moustache(p, 0);
    felt(p, INK.rome, INK.leaf);
  },
  yimongseo(p, team) {
    studded(p, INK.leather, INK.iron);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 4, mouth: 'shout', nose: 10 });
    hairline(p, 34);
    p.paint(ellipse(48, 8, 7, 7), INK.hair, { tone: 0.5 }).paint(limb(25, 31, 4, 71, 31, 4), team, { tone: 0.6 });
    p.line(INK.tan, 0, 31, 52, 37, 59).line(INK.tan, 4, 32, 52, 38, 59);
  },
  imgyeongbeon(p, team) {
    studded(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.skin, { brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 11 });
    goatee(p, INK.hair, 5);
    joseonHelmet(p, INK.leather, INK.leather, INK.cream);
  },
  // 물길을 잘 알던 늙은 현감
  eoyeongdam(p, team) {
    court(p, team);
    head(p, INK.tan, { wide: 20, chin: 73, jaw: 9 });
    fullBeard(p, INK.silver, 14);
    features(p, INK.tan, { brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, 40, x + 10, 40, 2);
    moustache(p, 8, INK.silver);
    samo(p);
  },
  jeongun(p, team) {
    studded(p, INK.rome);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 14 });
    fullBeard(p, INK.hair, 5);
    features(p, INK.tan, { brow: 3, open: 5, thick: 4, mouth: 'shout', nose: 11 });
    moustache(p, 2);
    joseonHelmet(p, INK.rome, INK.iron, INK.cream);
  },
  gwonjun(p, team) {
    court(p, INK.rome);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.skin, { brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    goatee(p, INK.hair, 9);
    moustache(p, 4);
    samo(p);
    p.paint(ellipse(48, 24, 4, 4), team, { tone: 0.9 });
  },
  // 거북선을 만든 군관
  nadaeyong(p, team) {
    studded(p, INK.leaf, INK.iron);
    p.paint(limb(12, 70, 3, 30, 100, 3), INK.bamboo, { tone: 0.8 }).paint(limb(12, 70, 3, 22, 62, 3), INK.bamboo, { tone: 1 });
    head(p, INK.skin, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.skin, { brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 11 });
    goatee(p, INK.hair, 4);
    hairline(p, 34);
    p.paint(ellipse(48, 8, 7, 8), INK.hair, { tone: 0.5 }).paint(limb(25, 30, 3.4, 71, 30, 3.4), team, { tone: 0.7 }).paint(ellipse(48, 30, 4, 4), INK.bronze, { tone: 1 });
  },
  // 거북선을 이끈 돌격장
  yieonryang(p, team) {
    studded(p, INK.black, INK.steel);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 13 });
    features(p, INK.tan, { brow: 2.6, open: 4, thick: 4, mouth: 'frown', nose: 11 });
    moustache(p, -1);
    joseonHelmet(p, INK.black, INK.steel, team);
    p.paint(curve([[36, 25], [48, 13], [60, 25], [54, 30], [48, 27], [42, 30]]), INK.leaf, { tone: 0.9 });
  },
  yieokgi(p, team) {
    studded(p, team);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.pale, { brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 12 });
    moustache(p, 1);
    joseonHelmet(p, INK.rome, INK.bronze, INK.rome);
  },
  wongyun(p, team) {
    studded(p, INK.rome, INK.iron);
    head(p, INK.tan, { wide: 24, chin: 76, jaw: 16 });
    fullBeard(p, INK.hair, 7);
    features(p, INK.tan, { brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 11 });
    moustache(p, 3);
    felt(p, team, INK.rome);
  },
  songhuirip(p, team) {
    p.paint(ellipse(14, 78, 15, 19), INK.rome, { tone: 0.3 }).paint(ellipse(14, 78, 11, 15), INK.cream, { tone: 0.4 }).paint(limb(26, 40, 2, 10, 74, 2), INK.leather, { tone: 0.9 }).paint(ellipse(27, 39, 4, 4), INK.cream, { tone: 0.8 });
    studded(p, team);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 12 });
    features(p, INK.tan, { brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 11 });
    goatee(p, INK.hair, 3);
    joseonHelmet(p, team, INK.leather, INK.dawn);
  },
  // 배를 타고 싸운 승려
  uineung(p, team) {
    monk(p, team);
    head(p, INK.skin, { wide: 21, chin: 73, jaw: 11 });
    p.paint(curve([[27, 42], [27, 27], [35, 16], [48, 12], [61, 16], [69, 27], [69, 42], [62, 32], [48, 29], [34, 32]]), INK.skin, { tone: 0.3, edge: false });
    for (const x of [44, 48, 52]) p.dot(INK.skin, 0, x, 21, 2, 2);
    features(p, INK.skin, { brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 11 });
  },
  anwi(p, team) {
    studded(p, team, INK.steel);
    head(p, INK.skin, { wide: 21, chin: 73, jaw: 12 });
    features(p, INK.skin, { brow: 2.4, open: 6, thick: 3, mouth: 'shout', nose: 10 });
    p.paint(curve([[42, 67], [48, 66], [54, 67], [51, 74], [45, 74]]), INK.hair, { tone: 0.6 });
    joseonHelmet(p, INK.leaf, INK.iron, INK.leaf);
  },
  gimeungham(p, team) {
    studded(p, INK.leaf);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 11 });
    fullBeard(p, INK.hair, -2);
    features(p, INK.tan, { brow: -0.4, open: 4, thick: 3, mouth: 'frown', nose: 12 });
    moustache(p, 5);
    joseonHelmet(p, team, INK.bronze, INK.cream);
  },
  songyeojong(p, team) {
    studded(p, INK.stone, INK.bronze);
    head(p, INK.tan, { wide: 19, chin: 73, jaw: 9 });
    features(p, INK.tan, { brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 7);
    felt(p, team, INK.dawn);
  },
  yuhyeong(p, team) {
    studded(p, INK.rome, INK.steel);
    head(p, INK.pale, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.pale, { brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 11 });
    joseonHelmet(p, INK.rome, INK.steel, team);
    p.line(INK.cream, 4, 26, 45, 32, 40, 2);
  },
  // 바다 한가운데서 왜선을 통째로 잡은 사도첨사
  gimwan(p, team) {
    p.paint(curve([[80, 8], [94, 26], [90, 54], [94, 80], [82, 98], [87, 76], [84, 54], [88, 28]]), INK.leather, { tone: 0.6 });
    studded(p, INK.leaf);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 12 });
    fullBeard(p, INK.hair, -2);
    features(p, INK.tan, { brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 11 });
    moustache(p, 2);
    felt(p, team, INK.rome);
  },
  sinho(p, team) {
    studded(p, INK.stone, INK.steel);
    head(p, INK.pale, { wide: 20, chin: 74, jaw: 9 });
    features(p, INK.pale, { brow: 0.8, open: 3, thick: 2, mouth: 'calm', nose: 13 });
    goatee(p, INK.silver, 9);
    moustache(p, 5, INK.silver);
    joseonHelmet(p, team, INK.bronze, INK.cream);
  },
  yimonggu(p, team) {
    studded(p, team, INK.steel);
    head(p, INK.tan, { wide: 22, chin: 73, jaw: 14 });
    features(p, INK.tan, { brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 11 });
    moustache(p, -1);
    joseonHelmet(p, INK.leather, INK.iron, INK.leaf);
  },
  // 일흔이 넘은 조방장
  jeonggeol(p, team) {
    studded(p, INK.leather, INK.bronze);
    head(p, INK.tan, { wide: 19, chin: 74, jaw: 8 });
    fullBeard(p, INK.silver, 18);
    features(p, INK.tan, { brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, 40, x + 10, 40, 3);
    for (const x of [33, 56]) p.line(INK.tan, 1, x, 54, x + 7, 56);
    moustache(p, 9, INK.silver);
    felt(p, team, INK.silver);
  },
  // 붉은 옷을 입은 의병장
  gwakjaeu(p, team) {
    p.paint(curve([[2, 104], [6, 72], [20, 62], [76, 62], [90, 72], [94, 104]]), INK.rome, { tone: -0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) });
    robe(p, INK.rome);
    p.paint(limb(30, 78, 3.4, 66, 78, 3.4), team, { tone: 0.6 });
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.skin, { brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 12 });
    goatee(p, INK.hair, 10);
    moustache(p, 5);
    felt(p, INK.rome, INK.cream);
  },
  gimdeongnyeong(p, team) {
    p.paint(limb(14, 6, 3, 22, 100, 3), INK.leather, { tone: 0.5 }).paint(ellipse(13, 8, 8, 10), INK.iron, { tone: 0.6 });
    studded(p, INK.iron, INK.silver);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 15 });
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 5, mouth: 'frown', nose: 11 });
    hairline(p, 33);
    p.paint(ellipse(48, 8, 8, 8), INK.hair, { tone: 0.5 }).paint(limb(25, 30, 4.2, 71, 30, 4.2), team, { tone: 0.6 }).paint(ellipse(48, 30, 4, 4), INK.bronze, { tone: 0.9 });
  },
  hwangsedeuk(p, team) {
    studded(p, INK.sea, INK.bronze);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 12 });
    fullBeard(p, INK.hair, 5);
    features(p, INK.skin, { brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 5);
    joseonHelmet(p, INK.sea, INK.steel, team);
  },
  // 명나라 수군 도독
  jinrin(p, team) {
    p.paint(curve([[2, 104], [6, 72], [22, 62], [74, 62], [90, 72], [94, 104]]), INK.rome, { tone: -0.6 });
    p.paint(curve([[10, 104], [14, 82], [36, 73], [60, 73], [82, 82], [86, 104]]), INK.bronze, { detail: scales });
    p.paint(limb(32, 78, 5, 64, 78, 5), INK.leaf, { tone: 0.4 });
    head(p, INK.skin, { wide: 22, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 12);
    features(p, INK.skin, { brow: 2.4, open: 4, thick: 4, mouth: 'smile', nose: 12 });
    moustache(p, 7);
    p.paint(curve([[23, 38], [22, 58], [28, 70], [34, 66], [32, 46]]), INK.rome, { tone: 0.2 }).paint(curve([[73, 38], [74, 58], [68, 70], [62, 66], [64, 46]]), INK.rome, { tone: -0.3 });
    p.paint(shape([[24, 37], [34, 14], [48, 4], [62, 14], [72, 37]], { round: 0.8 }), INK.bronze, { tone: 0.3, detail: (x) => (Math.floor(x) % 10 === 0 ? -1 : 0) });
    p.paint(ellipse(48, -1, 5, 9), INK.rome, { tone: 0.6, detail: strands }).paint(limb(18, 38, 3, 78, 38, 3), INK.iron, { tone: 0.6 });
  },
  // 일흔이 넘은 명나라 장수
  deungjaryong(p, team) {
    p.paint(curve([[10, 104], [14, 82], [36, 73], [60, 73], [82, 82], [86, 104]]), INK.iron, { detail: scales });
    p.paint(limb(32, 78, 5, 64, 78, 5), INK.rome, { tone: 0.4 });
    head(p, INK.tan, { wide: 20, chin: 73, jaw: 10 });
    fullBeard(p, INK.silver, 16);
    features(p, INK.tan, { brow: 2, open: 4, thick: 2, mouth: 'shout', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, 39, x + 10, 39, 3);
    moustache(p, 9, INK.silver);
    p.paint(shape([[24, 37], [32, 16], [48, 8], [64, 16], [72, 37]], { round: 0.8 }), INK.iron, { tone: 0.3 });
    p.paint(ellipse(48, 4, 4, 8), team, { tone: 0.6, detail: strands }).paint(limb(18, 38, 3, 78, 38, 3), INK.bronze, { tone: 0.6 });
  },
  // 『징비록』을 쓴 재상
  yuseongryong(p) {
    court(p, INK.rome);
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 8 });
    features(p, INK.pale, { brow: 0.2, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    goatee(p, INK.hair, 16);
    moustache(p, 8);
    samo(p);
  },
  // 맏아들
  yihoe(p, team) {
    robe(p, INK.cream);
    p.paint(limb(30, 78, 3.4, 66, 78, 3.4), team, { tone: 0.6 });
    head(p, INK.pale, { wide: 19, chin: 71, jaw: 8 });
    features(p, INK.pale, { brow: -0.4, open: 5, thick: 2, mouth: 'frown', nose: 10 });
    hairline(p, 34);
    p.paint(ellipse(48, 7, 7, 8), INK.hair, { tone: 0.5 }).paint(limb(25, 30, 2.6, 71, 30, 2.6), INK.cream, { tone: 0.6 });
  },
  // 조선에 항복한 왜인
  junsa(p, team) {
    robe(p, team);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.tan, { brow: 1, open: 6, thick: 3, mouth: 'shout', nose: 10 });
    p.paint(curve([[25, 48], [24, 30], [30, 22], [34, 30], [31, 40]]), INK.hair, { tone: 0.5 }).paint(curve([[71, 48], [72, 30], [66, 22], [62, 30], [65, 40]]), INK.hair, { tone: 0.3 });
    p.paint(limb(48, 10, 3, 48, 20, 4), INK.hair, { tone: 0.5 }).paint(limb(28, 33, 2.6, 68, 33, 2.6), INK.cream, { tone: 0.6 });
  },
  niungeuggae(p, team) {
    furCoat(p, team);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    fullBeard(p, INK.hair, 1);
    features(p, INK.tan, { brow: 2.8, open: 4, thick: 4, mouth: 'shout', nose: 10 });
    moustache(p, 6);
    furHat(p, team);
  },
  // 변방을 괴롭힌 여진 추장
  ulginae(p, team) {
    furCoat(p, INK.leather);
    head(p, INK.tan, { wide: 20, chin: 75, jaw: 10 });
    features(p, INK.tan, { brow: 2.4, open: 3, thick: 3, mouth: 'smile', nose: 13 });
    moustache(p, 9);
    goatee(p, INK.hair, 5);
    p.line(INK.tan, 0, 60, 50, 66, 60, 2).line(INK.tan, 4, 62, 50, 68, 60);
    furHat(p, INK.black);
    p.paint(ellipse(48, 24, 5, 5), team, { tone: 0.9 });
  },
  sijeonChief(p, team) {
    furCoat(p, INK.stone);
    for (let i = 0; i < 7; i += 1) p.paint(ellipse(30 + i * 6, 80 + Math.sin((i / 6) * Math.PI) * 10, 3, 3.4), i % 2 ? INK.cream : team, { tone: 0.8 });
    head(p, INK.tan, { wide: 23, chin: 74, jaw: 15 });
    fullBeard(p, INK.silver, 4);
    features(p, INK.tan, { brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 6, INK.silver);
    furHat(p, INK.leather);
  },
  // 금관을 쓰고 누런 비단옷을 입은 당포의 왜장 (장계)
  dangpoCaptain(p, team) {
    laced(p, INK.bronze, INK.bronze);
    head(p, INK.pale, { wide: 20, chin: 74, jaw: 11 });
    features(p, INK.pale, { brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 3);
    hairline(p, 35);
    p.paint(shape([[25, 32], [24, 8], [35, 18], [48, 2], [61, 18], [72, 8], [71, 32]], { round: 0.5 }), INK.bronze, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
    p.paint(limb(25, 32, 3, 71, 32, 3), INK.bronze, { tone: 1 }).paint(ellipse(48, 20, 4.4, 5), team, { tone: 0.9 });
  },
  // 검은 휘장을 두른 삼층 누각의 왜장
  danghangCaptain(p, team) {
    laced(p, INK.black, INK.iron);
    head(p, INK.skin, { wide: 22, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 1);
    features(p, INK.skin, { brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 6);
    kabuto(p, team, INK.black, (q) => { for (const side of [-1, 1]) q.paint(curve([[48 + side * 4, 28], [48 + side * 8, 4], [48 + side * 16, -8], [48 + side * 18, 6], [48 + side * 12, 28]], { round: 0.6 }), INK.cream, { tone: 0.7 }); q.paint(ellipse(48, 22, 5, 5), team, { tone: 0.8 }); });
  },
  // 금투구에 붉은 갑옷 (장계)
  ungpoCaptain(p) {
    laced(p, INK.rome, INK.rome);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 13 });
    features(p, INK.tan, { brow: 3, open: 5, thick: 4, mouth: 'shout', nose: 11 });
    moustache(p, 0);
    kabuto(p, INK.rome, INK.bronze, (q) => q.paint(ellipse(48, 10, 12, 12), INK.bronze, { tone: 1 }).paint(ellipse(48, 10, 7, 7), INK.rome, { tone: 0.6 }));
  },
  // 이름이 전하지 않는 포구의 왜장
  waCaptain(p, team) {
    laced(p, team);
    head(p, INK.skin, { wide: 21, chin: 73, jaw: 12 });
    features(p, INK.skin, { brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 11 });
    moustache(p, 0);
    kabuto(p, team, INK.iron, (q) => q.paint(ellipse(48, 14, 10, 10), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 14, 5, 5), team, { tone: 0.6 }));
  },
  todo(p, team) {
    laced(p, team, INK.iron);
    head(p, INK.skin, { wide: 23, chin: 75, jaw: 14 });
    features(p, INK.skin, { brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    goatee(p, INK.hair, 3);
    moustache(p, 2);
    kabuto(p, team, INK.black, (q) => {
      for (const side of [-1, 1]) q.paint(curve([[48 + side * 18, 16], [48 + side * 36, 6], [48 + side * 47, 14], [48 + side * 40, 20], [48 + side * 24, 26]]), INK.black, { tone: 1.2 });
      q.paint(ellipse(48, 20, 6, 6), INK.bronze, { tone: 0.8 });
    });
  },
  wakizaka(p, team) {
    laced(p, team, INK.leather);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 12 });
    fullBeard(p, INK.hair, -4);
    features(p, INK.tan, { brow: 3, open: 5, thick: 4, mouth: 'shout', nose: 11 });
    kabuto(p, team, INK.leather, horns);
  },
  kuki(p, team) {
    laced(p, team, INK.sea);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 10 });
    features(p, INK.tan, { brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 6, INK.silver);
    goatee(p, INK.silver, 8);
    kabuto(p, team, INK.sea, crescent);
  },
  katoyoshiaki(p, team) {
    laced(p, team, INK.silver);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.pale, { brow: 1.6, open: 4, thick: 3, mouth: 'frown', nose: 12 });
    moustache(p, 1);
    kabuto(p, team, INK.silver, (q) => q.paint(curve([[34, 28], [30, 6], [42, -6], [58, -6], [68, 8], [62, 28]]), INK.silver, { tone: 0.5 }).paint(ellipse(48, 20, 5, 5), team, { tone: 0.6 }));
  },
  kurushima(p, team) {
    laced(p, team, INK.rome);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 13 });
    features(p, INK.tan, { brow: 2.4, open: 4, thick: 4, mouth: 'smile', nose: 11 });
    moustache(p, -1);
    kabuto(p, INK.bronze, INK.wa, (q) => {
      crescent(q);
      q.paint(ellipse(48, 10, 6, 6), INK.cream, { tone: 0.8 });
    });
  },
  shimazu(p, team) {
    laced(p, team, INK.black);
    head(p, INK.tan, { wide: 23, chin: 76, jaw: 15 });
    fullBeard(p, INK.silver, 3);
    features(p, INK.tan, { brow: 2.2, open: 3, thick: 4, mouth: 'frown', nose: 13 });
    moustache(p, 5, INK.silver);
    kabuto(p, team, INK.black, (q) => {
      q.paint(ellipse(48, 16, 11, 11), INK.cream, { tone: 0.6 }).paint(ellipse(48, 16, 8, 8), INK.black, { tone: 0.6 });
      q.paint(limb(40, 16, 1.8, 56, 16, 1.8), INK.cream, { tone: 0.6 }).paint(limb(48, 8, 1.8, 48, 24, 1.8), INK.cream, { tone: 0.6 });
    });
  },
  // 순천에 갇힌 왜장
  konishi(p, team) {
    laced(p, INK.cream, INK.iron);
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 9 });
    features(p, INK.pale, { brow: 0.2, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    goatee(p, INK.hair, 6);
    moustache(p, 2);
    kabuto(p, team, INK.steel, (q) => q.paint(limb(48, 2, 2.2, 48, 26, 2.2), INK.bronze, { tone: 0.9 }).paint(limb(39, 11, 2.2, 57, 11, 2.2), INK.bronze, { tone: 0.9 }));
  },
  // 이름 없는 왜선
  soldierSeki(p, team) {
    laced(p, team, INK.leather);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 12 });
    features(p, INK.tan, { brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 10 });
    p.paint(shape([[48, 4], [88, 36], [76, 42], [20, 42], [8, 36]], { round: 0.8 }), INK.black, { tone: 0.9 }).paint(ellipse(48, 28, 6, 6), team, { tone: 0.7 });
  },
  soldierAtake(p, team) {
    laced(p, team, INK.iron);
    head(p, INK.skin, { wide: 22, chin: 74, jaw: 13 });
    features(p, INK.skin, { brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 11 });
    moustache(p, 2);
    p.paint(limb(82, 60, 3, 58, 98, 4), INK.iron, { tone: 0.5 });
    kabuto(p, team, INK.iron, (q) => q.paint(ellipse(48, 21, 6, 6), INK.bronze, { tone: 0.8 }));
  },
};
