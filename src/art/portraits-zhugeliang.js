import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow, cap, coat, folded, gown, iron, plate, pole, scarred, twin, worn, bare } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';
import { spike } from './portraits-mongol.js';
import { armor, hairline, robe, strands } from './portrait-parts.js';

// 제갈량 편에서 처음 나오는 인물. 남중 사람들의 굽은 상투와 나무 귀고리는 『화양국지』, 맹획의 금관과 축융부인의 비도, 등나무 갑옷과 목록대왕의 구슬은
// 『삼국지연의』, 황승언의 딸의 노란 머리와 검은 낯빛은 『양양기』에 있다. 나머지는 모두 게임용 각색이다.

const weave = (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? 0.6 : -0.7) + (Math.floor(x) % 3 === 0 || Math.floor(y) % 3 === 0 ? -0.6 : 0);
const stripes = (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.5) % 9 < 2 ? 1.2 : Math.floor(y + Math.abs(x - 48) * 0.5) % 9 < 4 ? -1 : 0);

// 굽혀 묶은 상투에 쇠테를 두르고 나무 귀고리를 건다
const earrings = (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 27, 64, 4.4, 4.6), INK.leather, { tone: 1 }).paint(ellipse(48 + side * 27, 64, 1.8, 2), INK.black, { edge: false }); };
const knot = (band, ring = INK.iron) => (p) => {
  p.paint(curve([[24, 40], [25, 22], [36, 10], [60, 10], [71, 22], [72, 40], [62, 28], [48, 25], [34, 28]]), INK.hair, { tone: 0.4, detail: strands });
  p.paint(curve([[42, 12], [40, 0], [50, -8], [64, -4], [66, 6], [58, 3], [54, 12]]), INK.hair, { tone: 0.7, detail: strands }).paint(limb(41, 9, 2.4, 56, 9, 2.4), ring, { tone: 0.9 });
  p.paint(limb(25, 30, 3.4, 71, 30, 3.4), band, { tone: 0.5 });
  earrings(p);
};
// 머리띠에 꽂은 긴 새 깃털
const plumes = (band, feather, count = 5) => (p) => {
  for (let i = 0; i < count; i += 1) {
    const t = (i / (count - 1)) * 2 - 1;
    p.paint(curve([[48 + t * 14, 26], [48 + t * 26 - 4, 6 + Math.abs(t) * 6], [48 + t * 38, -10 + Math.abs(t) * 16], [48 + t * 30 + 5, 10 + Math.abs(t) * 6], [48 + t * 17 + 3, 27]]), i % 2 ? INK.cream : feather, { tone: 0.5, detail: strands });
  }
  p.paint(curve([[24, 40], [26, 24], [36, 15], [60, 15], [70, 24], [72, 40], [62, 29], [48, 26], [34, 29]]), INK.hair, { tone: 0.4, detail: strands });
  p.paint(limb(25, 30, 4, 71, 30, 4), band, { tone: 0.5 }).paint(ellipse(48, 30, 4.4, 4.4), INK.bronze, { tone: 1 });
  earrings(p);
};
// 무늬를 넣어 짠 어깨걸이
const woven = (cloth, trim) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(curve([[14, 84], [34, 76], [48, 84], [62, 76], [82, 84], [94, 104], [2, 104]]), trim ?? team, { tone: 0.3, detail: stripes });
};
// 기름 먹인 등나무 갑옷
const rattan = (p) => {
  p.paint(curve([[4, 104], [8, 88], [26, 80], [48, 88], [70, 80], [88, 88], [92, 104]]), INK.bamboo, { tone: 0.3, detail: weave });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 34, 88, 13, 9, side * 18), INK.bamboo, { tone: side < 0 ? 0.8 : 0.3, detail: weave });
};
const rattanCap = (p) => {
  p.paint(curve([[20, 38], [24, 18], [38, 4], [58, 4], [72, 18], [76, 38], [60, 30], [48, 28], [36, 30]]), INK.bamboo, { tone: 0.5, detail: weave });
  p.paint(limb(22, 35, 3, 74, 35, 3), INK.leather, { tone: 0.6 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 16, 12], [48 + side * 28, 2], [48 + side * 32, -8], [48 + side * 36, 6], [48 + side * 24, 18]]), INK.cream, { tone: 0.6 });
  earrings(p);
};
// 보석을 박은 자줏빛 금관
const goldCrown = (p) => {
  hairline(p, 34);
  p.paint(shape([[26, 28], [22, 6], [34, 14], [40, -4], [48, 10], [56, -4], [62, 14], [74, 6], [70, 28]], { round: 0.4 }), INK.bronze, { tone: 0.8 });
  p.paint(limb(26, 27, 3, 70, 27, 3), INK.carthage, { tone: 0.8 });
  for (const [x, ink] of [[34, INK.rome], [48, INK.leaf], [62, INK.rome]]) p.paint(ellipse(x, 19, 3.2, 3.6), ink, { tone: 1 });
  earrings(p);
};
// 등에 꽂은 다섯 자루 비도
const knives = (p) => {
  for (let i = 0; i < 5; i += 1) {
    const x = 74 + i * 5; const y = 50 - i * 9;
    p.paint(limb(66 + i * 2, 84, 1.6, x, y + 16, 1.6), INK.leather, { tone: 0.6 }).paint(shape([[x - 2, y + 16], [x + 4, y + 15], [x + 5, y - 4]], { round: 0.5 }), INK.steel, { tone: 0.8 });
    p.paint(ellipse(66 + i * 2, 84, 2, 2.4), INK.rome, { tone: 0.8 });
  }
};
const flameHair = (p) => {
  p.paint(curve([[22, 62], [18, 30], [30, 10], [48, 4], [66, 10], [78, 30], [74, 62], [69, 40], [60, 28], [48, 25], [36, 28], [27, 40]]), INK.hair, { tone: 0.5, detail: strands });
  for (const [x, h] of [[34, 6], [48, -6], [62, 6]]) p.paint(curve([[x - 7, 20], [x - 8, h + 10], [x, h - 4], [x + 8, h + 10], [x + 7, 20]]), INK.dawn, { tone: 1.2 }).paint(curve([[x - 3, 19], [x - 3, h + 12], [x, h + 5], [x + 3, h + 12], [x + 3, 19]]), INK.yellow, { tone: 1, edge: false });
  p.paint(limb(27, 25, 3, 69, 25, 3), INK.bronze, { tone: 0.8 });
  earrings(p);
};
const beadStrings = (p) => { for (const r of [16, 23]) for (let i = 0; i < 11; i += 1) { const t = (i / 10) * Math.PI; p.paint(ellipse(48 - Math.cos(t) * (r + 4), 76 + Math.sin(t) * (r - 4), 2.4, 2.4), i % 3 ? INK.bronze : INK.cream, { tone: 0.9 }); } };
const handBell = (p) => p.paint(limb(82, 100, 2.2, 82, 78, 2.2), INK.leather, { tone: 0.6 }).paint(curve([[73, 80], [76, 62], [82, 56], [88, 62], [92, 80]]), INK.bronze, { tone: 0.8 }).paint(ellipse(82, 82, 3, 3), INK.black, { tone: 0.8 });
const hammer = (p) => p.paint(limb(84, 100, 2.2, 84, 34, 2.2), INK.leather, { tone: 0.6 }).paint(shape([[73, 14], [95, 14], [97, 36], [71, 36]], { round: 0.7 }), INK.iron, { tone: 0.5 }).paint(limb(72, 25, 2, 96, 25, 2), INK.steel, { tone: 0.9 });
const stars = (p) => { for (const [x, y] of [[84, 14], [92, 34], [82, 52]]) { p.paint(limb(80, 96, 1, x, y + 6, 1), INK.iron, { tone: 0.8 }).paint(ellipse(x, y, 6.4, 6.4), INK.bronze, { tone: 0.5 }); for (const [a, b] of [[0, -8], [8, 0], [-8, 0], [0, 8]]) p.paint(ellipse(x + a, y + b, 1.8, 1.8), INK.steel, { tone: 0.8 }); } };
const scroll = (p) => p.paint(shape([[72, 70], [94, 66], [96, 92], [75, 95]], { round: 0.4 }), INK.cream, { tone: 0.6 }).line(INK.leather, 1, 78, 75, 90, 73, 1).line(INK.leather, 1, 79, 81, 91, 79, 1).line(INK.water, 1, 79, 87, 90, 84, 2).paint(limb(71, 70, 2, 95, 65, 2), INK.leather, { tone: 0.8 });
const slips = (p) => { for (let i = 0; i < 5; i += 1) p.paint(limb(74 + i * 4.4, 72 - i, 1.9, 76 + i * 4.4, 96 - i, 1.9), INK.bamboo, { tone: i % 2 ? 0.8 : 0.3 }); p.paint(limb(72, 82, 1.2, 96, 78, 1.2), INK.rome, { tone: 0.6 }); };
const herbs = (p) => { p.paint(limb(82, 98, 1.8, 84, 60, 1.8), INK.leather, { tone: 0.6 }); for (const [x, y, t] of [[76, 58, -40], [84, 48, 0], [92, 58, 40], [78, 70, -60], [90, 72, 60]]) p.paint(ellipse(x, y, 4, 9, t), INK.leaf, { tone: 0.8 }); };
const boyHair = (p) => { hairline(p, 32); for (const side of [-1, 1]) p.paint(ellipse(48 + side * 17, 9, 8, 7), INK.hair, { tone: 0.6 }).paint(limb(48 + side * 12, 14, 1.8, 48 + side * 21, 15, 1.8), INK.rome, { tone: 0.8 }); };
// 노랑머리를 낮게 묶고 나무 비녀를 꽂은 여인
const fairHair = (p) => {
  p.paint(curve([[23, 58], [21, 28], [33, 11], [48, 7], [63, 11], [75, 28], [73, 58], [68, 38], [58, 28], [46, 26], [34, 30], [28, 40]]), INK.ginger, { tone: 0.8, detail: strands });
  p.paint(ellipse(52, 7, 13, 9, 8), INK.ginger, { tone: 1, detail: strands }).paint(limb(34, 9, 1.6, 73, 3, 1.6), INK.leather, { tone: 0.9 }).paint(ellipse(75, 2, 3, 3), INK.leaf, { tone: 0.9 });
};
const straw = (p) => p.paint(curve([[8, 32], [30, 16], [48, 0], [66, 16], [88, 32], [66, 31], [48, 28], [30, 31]]), INK.bamboo, { tone: 0.5, detail: (x, y) => (Math.floor(Math.atan2(y - 2, x - 48) * 14) % 2 ? -0.8 : 0.4) }).paint(limb(26, 31, 1.4, 34, 62, 1.2), INK.leather).paint(limb(70, 31, 1.4, 62, 62, 1.2), INK.leather);
const greyWrap = (p) => p.paint(curve([[24, 38], [26, 20], [38, 9], [58, 9], [70, 20], [72, 38], [48, 30]]), INK.stone, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.4) % 7 === 0 ? -1 : 0.1) }).paint(curve([[69, 30], [84, 34], [86, 48], [78, 42]]), INK.stone, { tone: 0.2 });
const blade = (p) => p.paint(limb(86, 100, 2, 84, 36, 2), INK.leather, { tone: 0.6 }).paint(curve([[80, 38], [80, 16], [90, -6], [96, 10], [94, 28], [90, 40]]), INK.steel, { tone: 0.8 }).paint(limb(78, 38, 2.4, 92, 38, 2.4), INK.bronze, { tone: 0.9 });
const serpent = (p) => p.paint(limb(84, 100, 2, 84, 34, 2), INK.leather, { tone: 0.5 }).paint(curve([[81, 36], [77, 26], [86, 18], [78, 8], [86, -6], [90, 8], [84, 14], [92, 24], [88, 36]]), INK.steel, { tone: 0.8 }).paint(ellipse(84, 38, 4.4, 3), INK.rome, { tone: 0.7 });
const crescent = (p) => p.paint(limb(86, 100, 2, 86, 6, 2), INK.leather, { tone: 0.6 }).paint(shape([[86, -8], [91, 6], [86, 14], [81, 6]], { round: 0.6 }), INK.steel, { tone: 0.8 }).paint(curve([[88, 14], [97, 8], [97, 36], [88, 30], [93, 22]]), INK.steel, { tone: 0.5 }).paint(curve([[84, 14], [73, 8], [73, 36], [84, 30], [79, 22]]), INK.steel, { tone: 0.8 });
const spiked = (metal, plume) => (p, team) => spike(p, metal, plume ?? team, INK.bronze);
const furHat = (p, team) => { p.paint(ellipse(48, 14, 20, 14), team, { tone: 0.4 }).paint(limb(22, 28, 8, 74, 28, 8), INK.hide, { tone: 0.7, detail: strands }); for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 28], [48 + side * 34, 40], [48 + side * 30, 62], [48 + side * 24, 48]]), INK.hide, { tone: 0.3, detail: strands }); };

export const ZHUGELIANG = {
  // 촉한
  wangping: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 4, mouth: 'calm', nose: 11, beard: 2, lip: 3, under: pole, wear: plate(INK.iron), hat: iron(INK.iron, INK.leaf, INK.bronze) }),
  zhangyiBoqi: person({ frame: [20, 73, 10], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 3, wear: plate(INK.leather), hat: worn('helmet', INK.bronze), over: scarred(62, 50) }),
  jiangwei: person({ skin: INK.pale, frame: [19, 73, 9], brow: 1.6, open: 5, thick: 3, mouth: 'calm', nose: 13, lip: 1, under: pole, wear: plate(INK.steel), hat: iron(INK.steel, INK.shu, INK.bronze) }),
  masu: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 3, lip: 3, wear: gown(INK.leaf), hat: cap(INK.black, INK.bronze), over: slips }),
  feiyi: person({ skin: INK.pale, frame: [21, 73, 12], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 11, chin: 5, lip: 4, wear: gown(INK.water), hat: cap(INK.leather) }),
  yangyi: person({ frame: [18, 74, 7], brow: 1.8, open: 3, thick: 2, mouth: 'frown', nose: 14, chin: 6, lip: 5, wear: gown(INK.bamboo), hat: folded(INK.black), over: slips }),
  guanxing: person({ frame: [20, 73, 10], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 13, chin: 6, lip: 2, under: blade, wear: plate(INK.leaf), hat: worn('band') }),
  zhangbao: person({ skin: INK.tan, frame: [22, 73, 13], brow: 2.4, open: 6, thick: 5, mouth: 'shout', nose: 11, beard: 1, under: serpent, wear: plate(INK.black), hat: worn('band') }),
  mengyan: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 11, lip: 3, wear: plate(INK.shu), hat: plumes(INK.shu, INK.leaf, 3) }),
  lvkai: person({ skin: INK.tan, frame: [19, 74, 9], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 8, lip: 4, wear: gown(INK.leather), hat: folded(INK.shu), over: scroll }),
  lihui: person({ skin: INK.tan, frame: [20, 74, 11], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 12, lip: 6, chin: 3, under: bow, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.shu) }),
  mengjie: person({ skin: INK.tan, frame: [21, 76, 12], brow: -0.8, open: 3, thick: 4, mouth: 'smile', nose: 12, hair: INK.snow, beard: 9, lip: 5, wear: gown(INK.cream), hat: bare(INK.snow), over: herbs }),
  jiangwan: person({ frame: [21, 74, 12], brow: 0, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 9, lip: 5, wear: gown(INK.shu), hat: cap(INK.black, INK.steel) }),
  dengzhi: person({ skin: INK.tan, frame: [20, 75, 10], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 5, hair: INK.iron, wear: gown(INK.rome), hat: cap(INK.black, INK.bronze) }),
  yangyong: person({ frame: [18, 73, 8], brow: -0.6, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 4, lip: 3, wear: gown(INK.stone), hat: folded(INK.water) }),
  huangchengyan: person({ skin: INK.pale, frame: [20, 74, 10], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 15, lip: 7, hair: INK.silver, wear: gown(INK.dawn), hat: folded(INK.leather) }),
  huangyueying: person({ skin: INK.tan, frame: [19, 71, 8], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.leaf), hat: fairHair }),
  zhugezhan: person({ skin: INK.pale, frame: [22, 68, 13], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 7, wear: gown(INK.water), hat: boyHair }),
  shiftSoldier: person({ skin: INK.tan, frame: [21, 72, 12], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 10, beard: 0, wear: plate(INK.leather), hat: worn('leather') }),
  // 남중
  menghuo: person({ skin: INK.tan, frame: [25, 76, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 4, under: twin, wear: woven(INK.rome, INK.bronze), hat: goldCrown }),
  mengyou: person({ skin: INK.tan, frame: [23, 74, 14], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 1, wear: woven(INK.leather), hat: plumes(INK.rome, INK.leaf, 3) }),
  zhurong: person({ skin: INK.tan, frame: [19, 72, 9], brow: 1.6, open: 5, thick: 2, mouth: 'smile', nose: 11, lash: true, under: knives, wear(p, team) { armor(p, team, INK.bronze); p.paint(curve([[14, 84], [32, 78], [48, 88], [64, 78], [82, 84], [94, 104], [70, 104], [48, 96], [26, 104], [2, 104]]), INK.rome, { tone: 0.5, detail: stripes }); }, hat: flameHair }),
  jinhuan: person({ skin: INK.tan, frame: [24, 75, 15], brow: 2.8, open: 5, thick: 5, mouth: 'frown', nose: 11, lip: 2, wear: woven(INK.black, INK.bronze), hat: knot(INK.bronze, INK.bronze), over: scarred(34, 50) }),
  dongtuna: person({ skin: INK.tan, frame: [21, 74, 12], brow: -0.4, open: 4, thick: 4, mouth: 'calm', nose: 12, chin: 5, lip: 4, under: pole, wear: woven(INK.water), hat: knot(INK.water) }),
  ahuinan: person({ skin: INK.tan, frame: [20, 73, 11], brow: 0.6, open: 5, thick: 3, mouth: 'frown', nose: 11, lip: 3, wear: woven(INK.leaf, INK.cream), hat: plumes(INK.leaf, INK.dawn, 4) }),
  mangya: person({ skin: INK.tan, frame: [23, 73, 15], brow: 2, open: 6, thick: 5, mouth: 'shout', nose: 9, beard: 0, under: bow, wear: coat, hat: knot(INK.leather) }),
  ehuan: person({ skin: INK.tan, frame: [24, 77, 15], brow: 2.2, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 2, lip: 2, under: crescent, wear: plate(INK.iron), hat: plumes(INK.iron, INK.rome, 2) }),
  yongkai: person({ frame: [22, 74, 13], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 6, lip: 6, wear: plate(INK.bronze), hat: cap(INK.nanzhong, INK.bronze) }),
  zhubao: person({ frame: [19, 74, 9], brow: 1.8, open: 3, thick: 2, mouth: 'frown', nose: 14, chin: 4, lip: 4, under: bow, wear: plate(INK.leather), hat: folded(INK.nanzhong) }),
  duosi: person({ skin: INK.tan, frame: [19, 76, 8], brow: 1.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 13, lip: 6, hair: INK.iron, wear: woven(INK.carthage, INK.leaf), hat: plumes(INK.carthage, INK.leaf, 5), over: beadStrings }),
  dailai: person({ skin: INK.tan, frame: [20, 73, 10], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 4, under: pole, wear: woven(INK.dawn, INK.rome), hat: knot(INK.rome, INK.bronze) }),
  mulu: person({ skin: INK.tan, frame: [22, 76, 12], brow: 1.8, open: 6, thick: 3, mouth: 'calm', nose: 13, lip: 8, chin: 9, wear: woven(INK.snow, INK.bronze), hat: plumes(INK.bronze, INK.snow, 7), over(p) { beadStrings(p); handBell(p); } }),
  wutugu: person({ skin: INK.tan, frame: [27, 78, 18], brow: 2.6, open: 4, thick: 6, mouth: 'frown', nose: 12, beard: 1, wear: rattan, hat: rattanCap }),
  lushuiElder: person({ skin: INK.tan, frame: [19, 75, 9], brow: -1, open: 3, thick: 4, mouth: 'calm', nose: 13, chin: 10, lip: 5, hair: INK.snow, wear: woven(INK.stone, INK.nanzhong), hat: greyWrap }),
  // 서강
  yueji: person({ skin: INK.tan, frame: [24, 75, 15], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 4, lip: 4, under: hammer, wear: coat, hat: spiked(INK.iron, INK.rome) }),
  yadan: person({ frame: [20, 75, 10], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 9, lip: 7, wear: coat, hat: furHat }),
  // 위
  haozhao: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 4, lip: 4, hair: INK.iron, under: bow, wear: plate(INK.steel), hat: iron(INK.iron, INK.wei, INK.steel) }),
  wangshuang: person({ skin: INK.leather, frame: [25, 78, 15], brow: 2.8, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 2, under: stars, wear: plate(INK.bronze), hat: iron(INK.black, INK.yellow, INK.bronze) }),
  mazun: person({ skin: INK.pale, frame: [22, 72, 14], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 11, chin: 3, lip: 5, wear: gown(INK.wei), hat: cap(INK.black, INK.bronze) }),
  sunli: person({ skin: INK.tan, frame: [22, 74, 12], brow: 1.8, open: 5, thick: 4, mouth: 'calm', nose: 12, lip: 4, chin: 2, under: pole, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.wei) }),
  feiyao: person({ frame: [23, 74, 14], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 11, beard: 3, lip: 3, wear: plate(INK.iron), hat: worn('helmet', INK.steel) }),
  dailing: person({ skin: INK.tan, frame: [20, 73, 11], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 3, wear: plate(INK.black), hat: iron(INK.steel, INK.water) }),
  zhanghu: person({ frame: [20, 72, 10], brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, under: pole, wear: plate(INK.steel), hat: iron(INK.steel, INK.rome, INK.bronze) }),
  yuechen: person({ skin: INK.tan, frame: [21, 70, 12], brow: 2.4, open: 5, thick: 4, mouth: 'frown', nose: 9, under: bow, wear: plate(INK.leather), hat: worn('leather') }),
  simashi: person({ skin: INK.pale, frame: [20, 74, 10], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 13, lip: 3, chin: 2, under: pole, wear: plate(INK.black), hat: iron(INK.black, INK.wei, INK.steel), over: (p) => p.paint(ellipse(35, 57, 2, 1.6), INK.skin, { tone: -0.8 }) }),
  simazhao: person({ skin: INK.pale, frame: [19, 72, 9], brow: 1.6, open: 4, thick: 2, mouth: 'smile', nose: 12, lip: 2, under: bow, wear: plate(INK.black), hat: worn('band') }),
  northFarmer: person({ skin: INK.tan, frame: [21, 73, 12], brow: -0.8, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 2, hair: INK.iron, wear: gown(INK.leather), hat: straw }),
  badongCaptain: person({ frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 1, lip: 4, under: pole, wear: plate(INK.iron), hat: iron(INK.iron, INK.warlord) }),
};
