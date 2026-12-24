import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bare, bow, cap, coat, folded, gown, iron, plate, pole, scarred, worn } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';
import { hairline, robe, strands } from './portrait-parts.js';

// 한신 편에서 처음 나오는 인물. 장창의 큰 키와 박속처럼 흰 살결(『사기』 장승상열전), 진여가 선비였다는 것, 백직이 어리다는 말(『한서』) 말고는
// 생김새가 모두 게임용 각색이다.

export const slips = (p) => { for (let i = 0; i < 5; i += 1) p.paint(limb(73 + i * 4.4, 70 - i, 1.9, 75 + i * 4.4, 95 - i, 1.9), INK.bamboo, { tone: i % 2 ? 0.8 : 0.3 }); p.paint(limb(71, 81, 1.2, 95, 77, 1.2), INK.rome, { tone: 0.6 }); };
export const map = (p) => p.paint(shape([[70, 70], [95, 65], [97, 91], [73, 96]], { round: 0.3 }), INK.cream, { tone: 0.6 }).line(INK.water, 1, 75, 76, 84, 82, 2).line(INK.water, 1, 84, 82, 93, 78, 2).line(INK.rome, 1, 78, 90, 90, 86, 1).dot(INK.rome, 2, 82, 74, 2, 2);
// 셈대. 붉은 것은 더하고 검은 것은 뺀다
const rods = (p) => { for (let i = 0; i < 6; i += 1) p.paint(limb(72 + i * 4, 88 - (i % 2) * 3, 1.2, 76 + i * 4, 70 - (i % 3) * 3, 1.2), i % 2 ? INK.rome : INK.black, { tone: 0.9 }); };
export const drum = (p) => p.paint(ellipse(84, 78, 11, 12), INK.bamboo, { tone: 0.5 }).paint(ellipse(84, 78, 8, 9), INK.cream, { tone: 0.5 }).paint(limb(84, 90, 1.8, 82, 104, 1.8), INK.leather, { tone: 0.6 }).paint(ellipse(84, 78, 2.6, 2.6), INK.rome, { tone: 0.8 });
const shield = (p) => p.paint(curve([[68, 66], [84, 60], [97, 66], [96, 90], [84, 104], [70, 92]]), INK.leather, { tone: 0.5 }).paint(ellipse(83, 80, 6, 7), INK.bronze, { tone: 0.8 }).paint(ellipse(83, 80, 2.4, 2.8), INK.rome, { tone: 0.8 });
export const blade = (p) => p.paint(limb(88, 26, 3, 82, 76, 3), INK.steel, { tone: 0.7 }).paint(limb(75, 75, 2.4, 89, 77, 2.4), INK.bronze, { tone: 0.8 });
const cleaver = (p) => p.paint(shape([[76, 44], [92, 41], [94, 66], [79, 68]], { round: 0.3 }), INK.steel, { tone: 0.6 }).paint(ellipse(88, 46, 1.8, 1.8), INK.black).paint(limb(83, 67, 2.8, 81, 84, 2.8), INK.leather, { tone: 0.7 });
export const bowl = (p) => p.paint(ellipse(80, 74, 11, 6), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.6 : 0.2) }).paint(curve([[67, 75], [93, 75], [88, 91], [80, 94], [72, 91]]), INK.leather, { tone: 0.7 }).paint(limb(67, 76, 1.8, 93, 76, 1.8), INK.leather, { tone: 1.1 });
export const cup = (p) => p.paint(shape([[74, 66], [94, 66], [90, 80], [78, 80]], { round: 0.4 }), INK.bronze, { tone: 0.8 }).paint(limb(84, 80, 1.8, 84, 90, 1.8), INK.bronze, { tone: 0.5 }).paint(limb(76, 91, 2, 92, 91, 2), INK.bronze, { tone: 0.8 });

// 앞뒤로 구슬이 짧게 늘어진 왕관. 큰 황제의 면류관보다 작다
export const kingCrown = (cloth, bead) => (p) => {
  hairline(p, 34);
  p.paint(shape([[33, 25], [35, 8], [61, 8], [63, 25]], { round: 0.5 }), cloth, { tone: 0.7 }).paint(limb(30, 25, 2.6, 66, 25, 2.6), INK.bronze, { tone: 0.8 });
  p.paint(shape([[20, 3], [76, 3], [73, 9], [23, 9]], { round: 0.3 }), INK.black, { tone: 1 });
  for (let x = 25; x < 74; x += 8) for (let y = 12; y < 22; y += 5) p.paint(ellipse(x, y, 1.6, 1.8), bead, { tone: 0.9 });
};
// 제나라의 높고 각진 관
export const tall = (cloth) => (p) => {
  hairline(p, 33);
  p.paint(shape([[34, 25], [37, -6], [59, -6], [62, 25]], { round: 0.3 }), cloth, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.1) });
  p.paint(limb(30, 25, 2.6, 66, 25, 2.6), INK.bronze, { tone: 0.8 }).paint(limb(26, 13, 1.5, 70, 13, 1.5), INK.cream, { tone: 0.9 });
};
// 쪽 찐 머리에 수건을 두른 빨래하는 여인
const washerHair = (p) => {
  p.paint(curve([[23, 52], [22, 28], [34, 12], [48, 8], [62, 12], [74, 28], [73, 52], [67, 37], [57, 28], [47, 26], [35, 30], [28, 39]]), INK.iron, { tone: 0.4, detail: strands });
  p.paint(curve([[21, 36], [25, 17], [38, 5], [58, 5], [71, 17], [75, 36], [62, 26], [48, 23], [34, 26]]), INK.cream, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.4) % 8 === 0 ? -1 : 0.1) }).paint(curve([[70, 24], [86, 26], [88, 38], [80, 36], [72, 34]]), INK.cream, { tone: 0.1 });
};
const apron = (p) => { robe(p, INK.water); p.paint(shape([[34, 84], [62, 84], [68, 104], [28, 104]], { round: 0.2 }), INK.cream, { tone: 0.3 }); };
const greasy = (p) => { robe(p, INK.leather); p.paint(shape([[30, 82], [66, 82], [72, 104], [24, 104]], { round: 0.2 }), INK.sand, { tone: 0.2 }).paint(ellipse(42, 95, 4, 3), INK.rome, { tone: 0 }).paint(ellipse(56, 91, 2.6, 2), INK.rome, { tone: 0 }); };

export const HANXIN = {
  // 한나라
  zhanger: person({ frame: [21, 75, 11], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 12, lip: 6, hair: INK.iron, wear: gown(INK.dawn), hat: kingCrown(INK.black, INK.dawn) }),
  lizuoche: person({ skin: INK.pale, frame: [19, 74, 9], brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 11, lip: 5, hair: INK.iron, wear: gown(INK.zhao), hat: folded(INK.black), over: map }),
  kuaitong: person({ skin: INK.tan, frame: [18, 76, 7], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 9, lip: 8, wear: gown(INK.carthage), hat: cap(INK.leather, INK.bronze), over: drum }),
  zhangcang: person({ skin: INK.pale, frame: [23, 76, 14], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 11, lip: 4, wear: gown(INK.water), hat: cap(INK.black, INK.steel), over: rods }),
  fukuan: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, lip: 3, under: pole, wear: plate(INK.leather), hat: iron(INK.iron, INK.rome, INK.bronze) }),
  kongcong: person({ skin: INK.tan, frame: [24, 75, 15], brow: 0.8, open: 3, thick: 4, mouth: 'calm', nose: 11, beard: 3, lip: 4, wear: plate(INK.bronze), hat: worn('helmet', INK.bronze), over: shield }),
  chenhe: person({ frame: [19, 73, 10], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, chin: 3, under: bow, wear: plate(INK.iron), hat: worn('band') }),
  // 위나라
  weibao: person({ skin: INK.pale, frame: [20, 73, 10], brow: 2, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 6, lip: 3, wear: gown(INK.warlord), hat: kingCrown(INK.warlord, INK.snow), over: blade }),
  baizhi: person({ skin: INK.pale, frame: [22, 69, 13], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 8, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.warlord, INK.snow) }),
  fengjing: person({ frame: [20, 74, 10], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 5, lip: 3, under: pole, wear: plate(INK.black), hat: worn('pheasant', INK.black) }),
  sunsu: person({ skin: INK.tan, frame: [22, 73, 13], brow: 2.2, open: 6, thick: 4, mouth: 'shout', nose: 10, beard: 1, wear: plate(INK.leather), hat: worn('leather') }),
  wangxiang: person({ frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 11, lip: 5, chin: 4, wear: plate(INK.iron), hat: worn('helmet', INK.iron), over: blade }),
  xiangta: person({ skin: INK.tan, frame: [23, 74, 13], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 2, under: pole, wear: plate(INK.chu), hat: iron(INK.steel, INK.chu) }),
  // 조나라와 대나라
  chenyu: person({ skin: INK.pale, frame: [19, 75, 9], brow: 1, open: 4, thick: 2, mouth: 'calm', nose: 14, chin: 13, lip: 6, wear: gown(INK.cream), hat: cap(INK.zhao, INK.black), over: slips }),
  xiayue: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.6, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 3, lip: 5, hair: INK.iron, wear: plate(INK.bronze), hat: worn('square') }),
  // 초나라
  chuRaider: person({ skin: INK.tan, frame: [20, 73, 11], brow: 2.4, open: 3, thick: 4, mouth: 'smile', nose: 12, lip: 2, wear: coat, hat: worn('wrap'), over: scarred(60, 52) }),
  zhoulan: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13, lip: 4, chin: 2, under: bow, wear: plate(INK.chu), hat: worn('fur') }),
  wushe: person({ frame: [18, 74, 8], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 8, lip: 5, wear: gown(INK.chu), hat: cap(INK.black, INK.chu), over: slips }),
  piaomu: person({ skin: INK.tan, frame: [20, 72, 10], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: apron, hat: washerHair, over: bowl }),
  butcherYouth: person({ skin: INK.tan, frame: [24, 73, 16], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 10, beard: 0, wear: greasy, hat: bare(INK.hair), over: cleaver }),
  // 제나라
  tianguang: person({ skin: INK.pale, frame: [21, 72, 12], brow: 1.4, open: 5, thick: 2, mouth: 'frown', nose: 11, lip: 3, wear: gown(INK.qi), hat: kingCrown(INK.qi, INK.yellow), over: cup }),
  tianguangXiang: person({ frame: [19, 75, 9], brow: 0, open: 3, thick: 3, mouth: 'frown', nose: 13, chin: 12, lip: 7, hair: INK.silver, wear: gown(INK.qi), hat: tall(INK.black) }),
  tianheng: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 4, lip: 4, wear: plate(INK.steel), hat: tall(INK.qi), over: blade }),
  huawushang: person({ frame: [22, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 1, under: pole, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.qi, INK.snow) }),
  tianxie: person({ skin: INK.jujube, frame: [23, 74, 15], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 11, beard: 1, lip: 4, wear: plate(INK.leather), hat: worn('band'), over: cup }),
};
