import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow, cap, folded, gown, iron, plate, pole, scarred, worn } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';

// 관우 편에서 처음 나오는 인물. 거의 『삼국지연의』에만 나오는 사람이라 생김새는 모두 게임용 각색이다. 변희의 유성추와 맹탄의 쌍칼, 보정의 계도는 연의를 따랐다.

// 사슬에 매단 유성추
const meteor = (p) => {
  for (let i = 0; i < 9; i += 1) p.paint(ellipse(82 + Math.sin(i * 0.8) * 5, 96 - i * 8, 1.8, 2.4), INK.iron, { tone: 0.8 });
  p.paint(ellipse(84, 20, 8, 8), INK.iron, { tone: 0.6 });
  for (const [x, y] of [[84, 9], [95, 20], [73, 20], [84, 31]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.steel, { tone: 1 });
};
// 등 뒤로 엇갈려 멘 쌍칼
const sabers = (p) => {
  for (const side of [-1, 1]) {
    p.paint(limb(48 + side * 42, 16, 2.4, 48 + side * 30, 60, 3.4), INK.steel, { tone: side < 0 ? 0.8 : 0.4 });
    p.paint(limb(48 + side * 45, 8, 2.2, 48 + side * 42, 17, 2.2), INK.rome, { tone: 0.6 }).paint(limb(48 + side * 48, 19, 1.8, 48 + side * 36, 16, 1.8), INK.bronze, { tone: 1 });
  }
};
const lit = (p) => p.paint(limb(82, 100, 2.4, 84, 36, 2.2), INK.leather, { tone: 0.6 }).paint(curve([[76, 36], [74, 22], [83, 4], [91, 18], [92, 34], [84, 40]]), INK.dawn, { tone: 1.6 }).paint(curve([[80, 34], [80, 26], [84, 16], [88, 28], [86, 36]]), INK.yellow, { tone: 2 });
// 머리를 민 스님과 목에 건 염주, 허리의 계도
const shaved = (p) => p.paint(curve([[29, 38], [30, 22], [38, 12], [48, 9], [58, 12], [66, 22], [67, 38], [60, 28], [48, 25], [36, 28]]), INK.skin, { tone: 0.5 }).dot(INK.iron, 2, 42, 18, 2, 2).dot(INK.iron, 2, 48, 16, 2, 2).dot(INK.iron, 2, 54, 18, 2, 2);
const rosary = (p) => {
  for (let i = 0; i < 11; i += 1) { const t = (i / 10) * Math.PI; p.paint(ellipse(48 - Math.cos(t) * 21, 76 + Math.sin(t) * 16, 2.8, 2.8), INK.leather, { tone: 0.9 }); }
  p.paint(limb(76, 98, 2.2, 82, 72, 2.2), INK.black, { tone: 0.6 }).paint(shape([[78, 72], [86, 74], [92, 52], [87, 48]], { round: 0.4 }), INK.steel, { tone: 0.9 }).paint(limb(76, 71, 1.8, 88, 75, 1.8), INK.bronze, { tone: 1 });
};
// 한쪽 어깨에 둘러맨 가사
const kasaya = (p) => { gown(INK.yellow)(p, INK.yellow); p.paint(curve([[20, 78], [40, 84], [66, 96], [78, 104], [2, 104], [6, 88]]), INK.rome, { tone: 0.5, detail: (x, y) => (Math.floor(x + y) % 12 < 1.4 || Math.floor(x - y + 200) % 12 < 1.4 ? -1 : 0.1) }); };

export const GUANYU = {
  huaxiong: person({ skin: INK.tan, frame: [25, 77, 16], brow: 2.8, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 4, under: pole, wear: plate(INK.black), hat: iron(INK.black, INK.rome, INK.bronze), over: scarred(58, 52) }),
  lisu: person({ skin: INK.pale, frame: [19, 73, 9], brow: 1.4, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 5, lip: 6, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.dong) }),
  kongxiu: person({ frame: [22, 74, 13], brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 11, chin: 4, lip: 4, under: pole, wear: plate(INK.iron), hat: iron(INK.iron, INK.water) }),
  hanfuLuo: person({ frame: [20, 74, 10], brow: 2, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 10, lip: 5, hair: INK.iron, under: bow, wear: plate(INK.steel), hat: cap(INK.rome) }),
  mengtan: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2.4, open: 5, thick: 4, mouth: 'smile', beard: 2, lip: 1, under: sabers, wear: plate(INK.leather), hat: worn('leather') }),
  bianxi: person({ skin: INK.tan, frame: [22, 75, 12], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 12, lip: 7, chin: 4, under: meteor, wear: plate(INK.iron), hat: worn('band'), over: scarred(36, 52) }),
  wangzhi: person({ skin: INK.pale, frame: [22, 74, 13], brow: 0.2, open: 3, thick: 2, mouth: 'smile', nose: 12, chin: 6, lip: 7, under: lit, wear: gown(INK.black), hat: cap(INK.black, INK.steel) }),
  qinqi: person({ frame: [21, 72, 12], brow: 2.6, open: 6, thick: 4, mouth: 'shout', nose: 10, lip: 1, under: pole, wear: plate(INK.steel), hat: iron(INK.steel, INK.yellow) }),
  huhua: person({ skin: INK.pale, frame: [19, 74, 9], brow: -0.8, open: 3, thick: 4, mouth: 'smile', nose: 12, chin: 18, lip: 9, hair: INK.snow, wear: gown(INK.stone), hat: folded(INK.leather) }),
  huban: person({ frame: [20, 72, 10], brow: -0.4, open: 6, thick: 3, mouth: 'calm', nose: 10, under: bow, wear: gown(INK.water), hat: folded(INK.black) }),
  pujing: person({ frame: [21, 75, 12], brow: -0.6, open: 3, thick: 4, mouth: 'calm', nose: 12, hair: INK.silver, wear: kasaya, hat: shaved, over: rosary }),
  feishi: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 4, wear: gown(INK.shu), hat: cap(INK.leaf) }),
  shiren: person({ skin: INK.pale, frame: [22, 72, 14], brow: -1.2, open: 5, thick: 3, mouth: 'frown', nose: 11, lip: 3, chin: 2, wear: plate(INK.leather), hat: iron(INK.iron, INK.shu) }),
};
