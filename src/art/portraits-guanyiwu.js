import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bare, bow, cap, coat, folded, gown, pole, scarred, tribal, worn } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';
import { blade, bowl, cup, drum, kingCrown, map, slips, tall } from './portraits-hanxin.js';
import { braids, fleece, spike } from './portraits-mongol.js';
import { hairline, robe, strands } from './portrait-parts.js';

// 관중 편의 인물. 문공의 거친 베옷과 비단 관(『좌전』), 관중의 푸른 옷(『한비자』), 옻칠한 가죽 갑옷과 청동 투구 말고는 생김새가 모두 게임용 각색이다.

// ---- 옷

export const key = (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 3 === 0 ? 1.5 : -0.5);
// 깃과 앞섶에 무늬 띠를 두른 춘추시대의 긴 옷
export const deep = (cloth, trim) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(shape([[30, 73], [38, 70], [53, 97], [52, 105], [42, 105]], { round: 0.3 }), trim ?? team, { tone: 0.5, detail: key });
  p.paint(shape([[66, 73], [58, 70], [42, 96], [44, 105], [54, 105]], { round: 0.3 }), trim ?? team, { tone: 0.8, detail: key });
};
// 허리띠를 채우는 청동 고리
export const hook = (p) => p.paint(limb(24, 101, 3.4, 72, 101, 3.4), INK.black, { tone: 0.8 }).paint(curve([[36, 100], [44, 96], [57, 97], [63, 101], [58, 104], [45, 104]]), INK.bronze, { tone: 1.2 }).paint(ellipse(60, 100, 2.4, 2.2), INK.leaf, { tone: 1 });
// 네모난 가죽 조각에 옻칠을 해 엮은 갑옷
export const lacquer = (ink, lace) => (p, team) => {
  const plates = (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + (Math.floor(y / 8) % 2) * 4) % 9 === 0 ? -1.4 : Math.floor(y) % 8 === 2 && Math.floor(x + 4 + (Math.floor(y / 8) % 2) * 4) % 9 < 2 ? 1.5 : 0.2);
  p.paint(curve([[8, 104], [13, 83], [35, 73], [61, 73], [83, 83], [88, 104]]), ink ?? team, { tone: 0.3, detail: plates });
  for (const [x, tone] of [[13, 0.5], [83, 0]]) p.paint(ellipse(x, 91, 14, 13), ink ?? team, { tone, detail: plates });
  p.paint(shape([[31, 72], [65, 72], [70, 80], [48, 86], [26, 80]], { round: 0.4 }), lace ?? team, { tone: 0.6, detail: key });
};
// 거친 삼베옷
export const hemp = (ink = INK.sand) => (p) => {
  robe(p, ink);
  p.paint(curve([[2, 104], [6, 86], [22, 76], [34, 74], [44, 96], [42, 104]]), ink, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.7 : 0.1) });
};

// ---- 관과 투구

// 이마에 짐승 얼굴을 새기고 귀까지 덮는 청동 투구
export const bronze = (plume, metal = INK.bronze) => (p, team) => {
  p.paint(limb(48, 8, 2.6, 48, -2, 2.2), metal, { tone: 0.8 }).paint(curve([[47, 1], [40, -8], [28, -9], [21, 1], [30, -2], [40, 4]]), plume ?? team, { tone: 0.8, detail: strands }).paint(curve([[49, 1], [57, -8], [69, -8], [76, 2], [66, -1], [56, 4]]), plume ?? team, { tone: 0.4, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 30], [48 + side * 27, 30], [48 + side * 28, 56], [48 + side * 21, 64], [48 + side * 18, 48]]), metal, { tone: side < 0 ? 0.4 : -0.3 });
  p.paint(curve([[21, 38], [23, 18], [34, 7], [48, 4], [62, 7], [73, 18], [75, 38], [62, 31], [48, 34], [34, 31]]), metal, { tone: 0.6 });
  // 짐승의 눈썹과 눈, 코
  for (const side of [-1, 1]) p.paint(limb(48 + side * 5, 18, 1.8, 48 + side * 19, 14, 1.8), metal, { tone: 1.5 }).paint(ellipse(48 + side * 11, 22, 3.6, 2.8), INK.black, { tone: 0.8 }).paint(ellipse(48 + side * 11, 22, 1.5, 1.4), plume ?? team, { tone: 1 });
  p.paint(shape([[45, 12], [51, 12], [53, 31], [48, 34], [43, 31]], { round: 0.4 }), metal, { tone: 1.2 });
};
// 상투에 비녀를 꽂고 가죽 고깔을 덮은 변
export const hood = (cloth, bead) => (p, team) => {
  hairline(p, 34);
  p.paint(curve([[29, 27], [33, 9], [44, -3], [52, -3], [63, 9], [67, 27], [48, 21]]), cloth ?? team, { tone: 0.5, detail: (x, y) => (Math.abs(x - 48) < 0.9 || Math.abs(Math.abs(x - 48) - (y + 5) * 0.4) < 0.8 ? -1.2 : 0.1) });
  for (const [x, y] of [[48, 4], [43, 11], [53, 11], [39, 19], [48, 18], [57, 19]]) p.paint(ellipse(x, y, 1.6, 1.7), bead ?? INK.snow, { tone: 1.2 });
  p.paint(limb(23, 23, 1.6, 73, 21, 1.6), INK.cream, { tone: 1.1 });
};
// 이마를 감은 띠와 상투
export const band = (cloth) => (p, team) => {
  bare(INK.hair)(p);
  p.paint(curve([[25, 34], [27, 26], [48, 21], [69, 26], [71, 34], [48, 28]]), cloth ?? team, { tone: 0.6 });
};
// 짐승 가죽을 뒤집어쓴 북쪽 사람
const pelt = (fur, ear) => (p) => {
  p.paint(curve([[19, 50], [17, 28], [28, 9], [48, 3], [68, 9], [79, 28], [77, 50], [70, 38], [60, 27], [48, 24], [36, 27], [26, 38]]), fur, { tone: 0.4, detail: fleece });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 21, 9, 7, 8, side * 24), fur, { tone: 0.6, detail: fleece }).paint(ellipse(48 + side * 21, 10, 3.6, 4.4, side * 24), ear, { tone: 0 });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 8, 14, 2.4, 2.2), INK.black, { tone: 1 }).paint(shape([[48 + side * 14, 27], [48 + side * 18, 28], [48 + side * 15, 35]], { round: 0.3 }), INK.cream, { tone: 1 });
  p.paint(ellipse(48, 21, 4, 2.6), INK.black, { tone: 0.8 });
};
// 비녀를 여럿 꽂은 부인의 머리
export const coiffure = (cloth, tie = INK.bronze) => (p, team) => {
  p.paint(curve([[23, 56], [21, 30], [32, 13], [48, 8], [64, 13], [75, 30], [73, 56], [68, 38], [58, 27], [48, 24], [38, 27], [28, 38]]), INK.hair, { tone: 0.5, detail: strands });
  p.paint(ellipse(48, 5, 14, 9), INK.hair, { tone: 0.8, detail: strands }).paint(limb(34, 9, 2.4, 62, 9, 2.4), cloth ?? team, { tone: 0.8 });
  for (const side of [-1, 1]) p.paint(limb(48 + side * 8, 4, 1.4, 48 + side * 27, -3, 1.4), tie, { tone: 1 }).paint(ellipse(48 + side * 28, -1, 3, 3), INK.leaf, { tone: 1 }).paint(ellipse(48 + side * 28, 6, 1.6, 4), INK.snow, { tone: 0.9 });
};
export const maidHair = (p) => {
  p.paint(curve([[23, 52], [22, 28], [34, 12], [48, 8], [62, 12], [74, 28], [73, 52], [67, 37], [57, 28], [47, 26], [35, 30], [28, 39]]), INK.hair, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 17, 9, 9), INK.hair, { tone: 0.6, detail: strands }).paint(limb(48 + side * 17, 20, 2, 48 + side * 20, 25, 2), INK.rome, { tone: 0.9 });
};
export const motherHair = (p) => {
  p.paint(curve([[23, 50], [22, 28], [34, 13], [48, 9], [62, 13], [74, 28], [73, 50], [66, 36], [57, 28], [47, 26], [35, 30], [28, 38]]), INK.silver, { tone: 0.6, detail: strands }).paint(ellipse(48, 8, 10, 7), INK.silver, { tone: 0.8, detail: strands }).paint(limb(35, 9, 1.4, 63, 6, 1.4), INK.leather, { tone: 0.9 });
};

// ---- 손에 든 것

// 저울대와 두 접시
export const scale = (p) => {
  p.paint(limb(83, 48, 1.6, 83, 84, 1.8), INK.bronze, { tone: 0.8 }).paint(limb(69, 55, 1.5, 98, 52, 1.5), INK.bronze, { tone: 1.1 }).paint(ellipse(83, 47, 3, 3), INK.rome, { tone: 1 });
  for (const [x, y] of [[71, 55], [96, 52]]) p.line(INK.leather, 3, x, y, x - 5, y + 15, 1).line(INK.leather, 3, x, y, x + 5, y + 15, 1).paint(curve([[x - 7, y + 15], [x + 7, y + 15], [x + 3, y + 20], [x - 3, y + 20]]), INK.bronze, { tone: 1 });
};
// 짧은 비수
export const dagger = (p) => p.paint(shape([[82, 46], [86, 56], [85, 74], [80, 74], [79, 56]], { round: 0.5 }), INK.steel, { tone: 1 }).paint(limb(76, 75, 2, 89, 75, 2), INK.bronze, { tone: 1 }).paint(limb(82, 77, 2.4, 82, 88, 2.4), INK.rome, { tone: 0.7 });
// 과: 자루에 가로로 날을 끼운 창
export const halberd = (p) => p.paint(limb(84, 8, 1.8, 81, 102, 1.8), INK.leather, { tone: 0.6 }).paint(curve([[88, 12], [70, 13], [58, 20], [70, 20], [80, 20], [79, 32], [85, 32], [88, 20]]), INK.bronze, { tone: 1.1 }).paint(shape([[84, -4], [88, 5], [85, 12], [81, 5]], { round: 0.7 }), INK.bronze, { tone: 1.2 });
const banner = (ink) => (p) => p.paint(limb(80, 6, 1.6, 84, 102, 1.6), INK.leather, { tone: 0.7 }).paint(curve([[80, 6], [92, 2], [99, 8], [98, 36], [90, 33], [82, 37]]), ink, { tone: 0.6, detail: key });
export const axe = (p) => p.paint(limb(86, 20, 2, 80, 102, 2), INK.leather, { tone: 0.6 }).paint(curve([[84, 22], [70, 18], [66, 34], [71, 46], [83, 38]]), INK.steel, { tone: 0.7 });
const club = (p) => p.paint(limb(86, 24, 6.4, 81, 52, 4.4), INK.leather, { tone: 0.6 }).paint(limb(81, 52, 2.8, 79, 100, 2.4), INK.leather, { tone: 0.3 }).paint(limb(80, 30, 1.6, 92, 34, 1.6), INK.bronze, { tone: 1 });
// 제사 고기를 담은 굽 높은 그릇
export const dou = (p) => p.paint(ellipse(82, 64, 13, 6), INK.bronze, { tone: 0.8 }).paint(curve([[73, 62], [78, 52], [89, 52], [92, 62]]), INK.jujube, { tone: 0.9, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? 1 : -0.2) }).paint(limb(82, 68, 2.4, 82, 82, 2.4), INK.bronze, { tone: 0.6 }).paint(ellipse(82, 84, 9, 3.4), INK.bronze, { tone: 0.8 });
// 띠풀 한 묶음
export const reeds = (p) => { for (let i = 0; i < 7; i += 1) p.paint(limb(80 + (i - 3) * 1.4, 92, 1.3, 80 + (i - 3) * 4.4, 50 - (i % 3) * 5, 0.9), INK.bamboo, { tone: i % 2 ? 0.8 : 0.2 }); p.paint(limb(73, 78, 2.2, 87, 78, 2.2), INK.rome, { tone: 0.9 }); };
const lotus = (p) => { p.paint(limb(80, 98, 1.4, 84, 72, 1.4), INK.leaf, { tone: 0.5 }); for (const turn of [-44, 44, -20, 20, 0]) p.paint(ellipse(84 + turn * 0.16, 64 + Math.abs(turn) * 0.05, 4, 10, turn), INK.persia, { tone: 1.1 }); };
const crane = (p) => p.paint(curve([[78, 100], [80, 82], [90, 74], [88, 60], [80, 52], [84, 48], [93, 58], [96, 76], [92, 92]]), INK.snow, { tone: 0.8 }).paint(ellipse(81, 49, 5, 4), INK.snow, { tone: 1 }).paint(ellipse(81, 46, 3, 1.6), INK.rome, { tone: 1 }).paint(limb(77, 50, 1.4, 66, 53, 0.9), INK.leather, { tone: 0.6 }).dot(INK.black, 0, 80, 48, 2, 2);
export const salt = (p) => p.paint(shape([[66, 78], [98, 76], [94, 102], [70, 102]], { round: 0.4 }), INK.bamboo, { tone: 0.4, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) }).paint(curve([[67, 79], [74, 69], [84, 66], [92, 69], [97, 77]]), INK.snow, { tone: 1 });
export const rope = (p) => p.paint(limb(12, 92, 3, 84, 84, 3), INK.bamboo, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0.2) });

export const GUANYIWU = {
  // 제나라
  // 푸른 옷과 허리띠 고리, 젊은 날의 저울. 가늘고 길게 살피는 눈
  guanyiwu: person({ frame: [20, 74, 9], brow: 0.9, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, wear: (p, team) => { deep(INK.water, team)(p, team); hook(p); }, hat: (p, team) => cap(INK.black, team)(p, team), over: scale }),
  xiaobai: person({ skin: INK.pale, frame: [21, 71, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 10, lip: 1, wear: (p, team) => { deep(INK.cream, team)(p, team); hook(p); }, hat: hood(INK.leather, INK.bronze) }),
  qihuangong: person({ frame: [23, 73, 14], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 2, lip: 4, wear: deep(null, INK.bronze), hat: kingCrown(INK.qiguo, INK.snow) }),
  baoshuya: person({ skin: INK.tan, frame: [23, 75, 14], brow: -0.5, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 5, lip: 5, wear: lacquer(INK.leather), hat: hood(INK.leather, INK.snow) }),
  xipeng: person({ skin: INK.pale, frame: [19, 74, 9], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 8, lip: 4, wear: deep(INK.leaf, INK.bronze), hat: tall(INK.leaf), over: bowl }),
  binxuwu: person({ frame: [21, 76, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 5, hair: INK.iron, under: halberd, wear: lacquer(INK.black), hat: tall(INK.black) }),
  chengfu: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.9, open: 4, thick: 4, mouth: 'shout', nose: 11, beard: 1, lip: 2, wear: lacquer(INK.rome), hat: bronze(null), over: drum }),
  ningqi: person({ skin: INK.tan, frame: [19, 74, 10], brow: 0, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 2, under: bow, wear: hemp(INK.sand), hat: band(INK.leaf) }),
  gaoxi: person({ frame: [20, 76, 10], brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 14, lip: 7, hair: INK.silver, wear: deep(INK.black), hat: tall(INK.qiguo) }),
  guoyi: person({ skin: INK.jujube, frame: [24, 74, 15], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 4, lip: 4, under: pole, wear: lacquer(INK.bronze), hat: bronze(INK.black) }),
  yonglin: person({ skin: INK.tan, frame: [22, 72, 14], brow: 2.4, open: 5, thick: 5, mouth: 'frown', nose: 10, beard: 0, wear: lacquer(INK.leather, INK.iron), hat: band(null), over: (p, team, skin) => { axe(p); scarred(30, 50)(p, team, skin); } }),
  gaohei: person({ frame: [21, 73, 12], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 2, under: halberd, wear: lacquer(INK.iron), hat: bronze(INK.snow, INK.steel) }),
  wukui: person({ skin: INK.pale, frame: [21, 71, 12], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 10, lip: 0, wear: lacquer(null, INK.bronze), hat: bronze(INK.rome) }),
  // 노나라
  shaohu: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 2, lip: 3, wear: lacquer(INK.iron), hat: hood(INK.black, INK.steel), over: blade }),
  luzhuang: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1.5, open: 5, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 3, under: bow, wear: deep(null, INK.bronze), hat: kingCrown(INK.luguo, INK.yellow) }),
  qinziL: person({ frame: [20, 73, 11], brow: 1.2, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 1, under: banner(INK.luguo), wear: lacquer(INK.leather), hat: bronze(null) }),
  liangziL: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 1, lip: 3, under: banner(INK.luguo), wear: lacquer(INK.bronze), hat: hood(INK.luguo, INK.bronze) }),
  caomo: person({ skin: INK.jujube, frame: [22, 74, 13], brow: 2.2, open: 3, thick: 5, mouth: 'frown', nose: 12, beard: 0, lip: 2, wear: deep(INK.iron, INK.black), hat: bare(INK.hair), over: dagger }),
  gongziyan: person({ frame: [19, 72, 9], brow: 1.4, open: 4, thick: 2, mouth: 'smile', nose: 12, lip: 1, under: bow, wear: lacquer(INK.luguo, INK.yellow), hat: pelt(INK.ginger, INK.black) }),
  qingfu: person({ skin: INK.pale, frame: [18, 75, 8], brow: 2.2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 7, lip: 5, wear: deep(INK.black, INK.rome), hat: tall(INK.luguo) }),
  jiuG: person({ skin: INK.pale, frame: [19, 71, 9], brow: -0.8, open: 5, thick: 2, mouth: 'calm', nose: 10, lip: 0, wear: deep(INK.luguo, INK.cream), hat: hood(INK.black, INK.luguo) }),
  shibo: person({ skin: INK.tan, frame: [18, 77, 7], brow: 1.8, open: 3, thick: 2, mouth: 'frown', nose: 15, chin: 13, lip: 8, hair: INK.silver, wear: deep(INK.stone, INK.luguo), hat: folded(INK.black), over: slips }),
  gateWarden: person({ skin: INK.tan, frame: [21, 73, 12], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 1, wear: hemp(INK.leather), hat: band(INK.black), over: bowl }),
  carterLu: person({ skin: INK.tan, frame: [23, 73, 15], brow: 0.4, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 0, wear: hemp(INK.stone), hat: worn('wrap'), over: rope }),
  guanMother: person({ skin: INK.tan, frame: [19, 72, 10], brow: -1, open: 3, thick: 2, mouth: 'smile', nose: 11, wear: hemp(INK.cream), hat: motherHair }),
  maidG: person({ skin: INK.pale, frame: [20, 70, 10], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 8, lash: true, wear: deep(INK.leaf, INK.cream), hat: maidHair }),
  // 연나라와 제후들
  yanzhuang: person({ skin: INK.pale, frame: [22, 73, 13], brow: -0.9, open: 5, thick: 3, mouth: 'smile', nose: 11, chin: 6, lip: 3, wear: deep(null, INK.snow), hat: kingCrown(INK.yanguo, INK.snow) }),
  huerban: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'smile', nose: 11, beard: 2, lip: 3, under: club, wear: tribal, hat: pelt(INK.ginger, INK.cream) }),
  songhuan: person({ frame: [21, 75, 11], brow: 0.6, open: 3, thick: 3, mouth: 'calm', nose: 13, beard: 3, lip: 6, hair: INK.iron, wear: deep(INK.snow, INK.black), hat: kingCrown(INK.black, INK.cream) }),
  weiwen: person({ skin: INK.tan, frame: [18, 74, 8], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 3, wear: hemp(INK.cream), hat: cap(INK.snow, INK.leather) }),
  zhengwen: person({ skin: INK.pale, frame: [23, 72, 14], brow: -0.6, open: 5, thick: 2, mouth: 'frown', nose: 10, chin: 3, lip: 4, wear: deep(INK.zhuxia, INK.yellow), hat: kingCrown(INK.zhuxia, INK.yellow) }),
  yanEnvoy: person({ skin: INK.tan, frame: [20, 73, 11], brow: -1, open: 5, thick: 3, mouth: 'shout', nose: 12, beard: 0, wear: lacquer(INK.leather), hat: band(null), over: scarred(60, 50) }),
  xingEnvoy: person({ frame: [19, 74, 9], brow: -1.4, open: 4, thick: 2, mouth: 'frown', nose: 12, chin: 6, lip: 3, wear: deep(INK.stone, INK.zhuxia), hat: hood(INK.black, INK.zhuxia), over: slips }),
  weiSoldier: person({ skin: INK.tan, frame: [22, 72, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 10, wear: lacquer(INK.leather, INK.zhuxia), hat: bronze(INK.zhuxia, INK.iron), over: crane }),
  // 산융과 고죽
  rongchief: person({ skin: INK.tan, frame: [24, 75, 16], brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 12, beard: 6, lip: 4, wear: coat, hat: pelt(INK.leather, INK.jujube) }),
  sumai: person({ skin: INK.jujube, frame: [21, 73, 12], brow: 2.4, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 2, under: pole, wear: tribal, hat: (p, team) => { braids(p, INK.rome); worn('fur')(p, team); } }),
  milu: person({ skin: INK.tan, frame: [23, 72, 14], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 10, chin: 4, lip: 4, wear: coat, hat: (p, team) => spike(p, INK.bronze, team, INK.leather), over: cup }),
  huanghua: person({ skin: INK.tan, frame: [20, 75, 10], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 6, lip: 5, wear: lacquer(INK.leaf, INK.yellow), hat: bronze(INK.yellow), over: blade }),
  guzhuScout: person({ skin: INK.jujube, frame: [19, 73, 10], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 12, under: bow, wear: tribal, hat: worn('fur') }),
  dalihe: person({ frame: [25, 74, 16], brow: 0.2, open: 4, thick: 3, mouth: 'frown', nose: 11, beard: 5, lip: 4, wear: coat, hat: kingCrown(INK.guzhu, INK.cream) }),
  wulugu: person({ skin: INK.tan, frame: [17, 77, 6], brow: 2.4, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 15, lip: 9, hair: INK.silver, wear: gown(INK.guzhu), hat: folded(INK.leather), over: map }),
  // 북적
  souman: person({ skin: INK.jujube, frame: [25, 75, 17], brow: 2.6, open: 4, thick: 5, mouth: 'shout', nose: 11, beard: 7, lip: 3, under: club, wear: coat, hat: pelt(INK.iron, INK.jujube) }),
  diVan: person({ skin: INK.tan, frame: [20, 72, 12], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 11, wear: tribal, hat: (p) => braids(p, INK.chidi), over: (p, team, skin) => { axe(p); scarred(60, 50)(p, team, skin); } }),
  // 채나라
  caimu: person({ skin: INK.pale, frame: [20, 72, 10], brow: 1.8, open: 4, thick: 2, mouth: 'frown', nose: 12, chin: 3, lip: 4, wear: deep(null, INK.rome), hat: kingCrown(INK.caiguo, INK.rome) }),
  caiGeneral: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 11, beard: 2, lip: 3, under: halberd, wear: lacquer(INK.caiguo, INK.rome), hat: bronze(null, INK.iron) }),
  caiji: person({ skin: INK.pale, frame: [19, 71, 8], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 8, lash: true, wear: deep(INK.persia, INK.yellow), hat: coiffure(null), over: lotus }),
  // 초나라
  ziwen: person({ frame: [20, 76, 10], brow: 0.6, open: 3, thick: 3, mouth: 'calm', nose: 14, beard: 8, lip: 6, hair: INK.iron, wear: deep(null, INK.black), hat: tall(INK.black), over: slips }),
  douzhang: person({ skin: INK.tan, frame: [22, 73, 13], brow: 2.2, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 1, lip: 1, under: halberd, wear: lacquer(INK.chuguo, INK.black), hat: worn('pheasant', INK.bronze) }),
  doulian: person({ skin: INK.tan, frame: [22, 75, 13], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 4, lip: 5, hair: INK.iron, under: pole, wear: lacquer(INK.black, INK.chuguo), hat: bronze(INK.chuguo) }),
  quwan: person({ skin: INK.pale, frame: [19, 74, 9], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 7, lip: 4, wear: deep(INK.black, INK.chuguo), hat: cap(INK.chuguo, INK.bronze), over: reeds }),
  // 주나라 왕실과 제나라의 궁
  zaikong: person({ frame: [21, 75, 12], brow: 0, open: 3, thick: 3, mouth: 'calm', nose: 12, beard: 6, lip: 6, hair: INK.snow, wear: deep(INK.black, INK.bronze), hat: hood(INK.jujube, INK.bronze), over: dou }),
  zhouxiang: person({ skin: INK.pale, frame: [20, 73, 10], brow: -0.4, open: 5, thick: 2, mouth: 'calm', nose: 12, chin: 5, lip: 3, wear: deep(INK.zhouwang, INK.black), hat: kingCrown(INK.black, INK.rome) }),
  yiya: person({ skin: INK.pale, frame: [23, 73, 14], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 11, lip: 4, wear: (p) => { hemp(INK.cream)(p); }, hat: folded(INK.jujube), over: bowl }),
  shudiao: person({ skin: INK.pale, frame: [18, 72, 7], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 11, wear: deep(INK.iron, INK.qiguo), hat: cap(INK.iron, INK.qiguo) }),
  saltSeller: person({ skin: INK.tan, frame: [22, 72, 13], brow: -0.4, open: 5, thick: 3, mouth: 'shout', nose: 10, beard: 1, lip: 1, wear: hemp(INK.water), hat: worn('wrap'), over: salt }),
};
