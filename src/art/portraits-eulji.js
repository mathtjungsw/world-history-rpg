import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bokdu, person, topknot } from './portraits-goryeo.js';
import { banded, blaze, both, iron, plate, scaled, strap, wing } from './portraits-gimyusin.js';
import { black, jacket, plumes, quiver, whiteCrown } from './portraits-gwanggaeto.js';
import { monk } from './portraits-joseon.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { armor, hairline, strands } from './portrait-parts.js';

// 을지문덕 편에서 처음 나오는 인물. 생김새는 모두 게임용 각색이다.
// 고구려의 높은 벼슬아치가 자줏빛 비단 관에 새 깃과 금은을 꾸몄다는 옛 기록과 고분 벽화를 떠올려 그렸다.

// 어깨에 세운 큰 붓
const brush = (p) => p.paint(limb(82, 104, 2.2, 80, 38, 2.2), INK.bamboo, { tone: 0.6 }).paint(limb(80, 38, 3, 80, 33, 3), INK.bronze, { tone: 1 }).paint(curve([[76, 34], [74, 25], [79, 12], [85, 25], [84, 34]]), INK.black, { tone: 0.9 });
// 황제의 면류관. 구슬 줄이 앞뒤로 드리운다.
const beaded = (p) => {
  hairline(p, 34);
  p.paint(shape([[32, 28], [34, 8], [62, 8], [64, 28]], { round: 0.2 }), INK.black, { tone: 0.8, detail: strands }).paint(shape([[14, 3], [82, 3], [78, 10], [18, 10]], { round: 0.1 }), INK.black, { tone: 1 }).paint(limb(16, 10, 1.4, 80, 10, 1.4), INK.bronze, { tone: 1 }).paint(limb(29, 28, 2.4, 67, 28, 2.4), INK.bronze, { tone: 1 });
  for (let x = 20; x <= 76; x += 8) if (x < 36 || x > 60) for (let y = 14; y < 36; y += 5) p.paint(ellipse(x, y, 1.5, 1.7), y % 2 ? INK.rome : INK.cream, { tone: 1.1 });
};
// 수나라 관리의 관. 가운데가 솟고 비녀를 꽂는다.
const ridged = (cloth, pin = INK.bronze) => (p) => { hairline(p, 35); p.paint(curve([[30, 30], [32, 12], [42, 2], [56, 0], [64, 10], [66, 30], [48, 27]]), cloth, { tone: 0.7, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2) }).paint(limb(22, 16, 1.6, 74, 16, 1.6), pin, { tone: 1 }).paint(limb(29, 30, 2.4, 67, 30, 2.4), pin, { tone: 0.8 }); };
// 짧게 자른 머리
const cropped = (p) => p.paint(curve([[27, 38], [26, 24], [36, 12], [52, 10], [66, 18], [70, 38], [64, 30], [52, 25], [38, 27], [31, 32]]), INK.hair, { tone: 0.6, detail: strands });

const T = INK.tan, F = INK.pale, V = INK.macedon, B = INK.black, I = INK.iron, W = INK.snow, G = INK.bronze;

export const EULJI = {
  eulji: person({ frame: [20, 76, 10], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 17, lip: 8, under: brush, wear: jacket(INK.night, INK.rome, true), hat: plumes(V, W) }),
  youngEulji: person({ skin: F, frame: [19, 70, 9], brow: 0.6, open: 6, thick: 3, mouth: 'smile', nose: 10, under: scroll, wear: jacket(INK.sand, INK.night), hat: (p) => topknot(p) }),
  yeongyang: person({ skin: F, frame: [21, 76, 11], brow: 0.6, open: 4, thick: 3, nose: 14, chin: 10, lip: 6, wear: jacket(INK.rome, G, true), hat: whiteCrown }),
  geonmu: person({ frame: [21, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 13, chin: 5, lip: 5, under: sword, wear: both(scaled(G, INK.rome)), hat: wing(G, INK.rome) }),
  goseung: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 4, under: spear, wear: scaled(I, INK.goguryeo), hat: strap(I, W), over: scarred(60, 47) }),
  gangisik: person({ frame: [23, 77, 14], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 8, lip: 6, hair: INK.silver, under: sword, wear: plate(B), hat: blaze(B, INK.rome), over: wrinkles }),
  yeontaejo: person({ frame: [21, 76, 12], brow: 2, open: 3, thick: 4, mouth: 'calm', nose: 14, chin: 7, lip: 6, under: (p) => { for (const x of [12, 18, 78, 84]) p.paint(limb(x, 104, 1.6, x + (x < 48 ? -4 : 4), 52, 1.6), INK.leather, { tone: 0.5 }).paint(ellipse(x + (x < 48 ? -4 : 4), 50, 2.2, 3), G, { tone: 1 }); }, wear: mirror(I, G), hat: iron(I, INK.water) }),
  gojeongui: person({ skin: F, frame: [20, 75, 10], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 9, lip: 5, under: both(bow, quiver), wear: jacket(INK.leaf, B, true), hat: plumes(B, G) }),
  eulmil: person({ skin: T, frame: [19, 73, 9], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, under: both(bow, quiver), wear: scaled(INK.leather, W), hat: plumes(INK.rome, W) }),
  imunjin: person({ skin: F, frame: [20, 75, 10], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 13, lip: 6, hair: INK.silver, under: scroll, wear: jacket(W, INK.water), hat: black(INK.water), over: wrinkles }),
  sevenMonk: person({ skin: F, frame: [21, 73, 12], brow: -0.8, open: 2, thick: 2, mouth: 'smile', nose: 12, wear: (p) => monk(p, INK.stone), hat: (p) => p.paint(ellipse(48, 24, 38, 8), INK.sand, { tone: 0.6, detail: (x, y) => (Math.floor(Math.hypot(x - 48, (y - 24) * 4)) % 6 === 0 ? -1 : 0.1) }).paint(curve([[20, 23], [34, 8], [48, -4], [62, 8], [76, 23], [48, 20]]), INK.sand, { tone: 0.9, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? -1 : 0.1) }) }),
  // 수나라
  yangdi: person({ skin: F, frame: [21, 75, 12], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 8, lip: 6, wear: jacket(B, G), hat: beaded }),
  yuwenshu: person({ frame: [23, 77, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 9, lip: 7, hair: INK.silver, under: sword, wear: mirror(I, G), hat: wing(I, V), over: wrinkles }),
  yuzhongwen: person({ skin: F, frame: [20, 77, 10], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 15, chin: 14, lip: 7, hair: INK.silver, under: scroll, wear: both(mirror(V, INK.steel)), hat: ridged(V), over: wrinkles }),
  liushilong: person({ skin: F, frame: [21, 73, 12], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 9, lip: 5, under: scroll, wear: round(INK.leaf), hat: ridged(B) }),
  peiju: person({ skin: F, frame: [19, 75, 9], brow: 0, open: 2, thick: 2, mouth: 'smile', nose: 14, chin: 12, lip: 6, under: scroll, wear: round(V), hat: black(G) }),
  maitiezhang: person({ skin: T, frame: [23, 74, 15], brow: 1.8, open: 5, thick: 5, mouth: 'smile', nose: 12, beard: 6, lip: 4, under: spear, wear: (p, team) => armor(p, team, INK.yellow), hat: banded(INK.yellow) }),
  jingyuanheng: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 4, lip: 4, under: spear, wear: scaled(I, V), hat: iron(I, V) }),
  zhangjin: person({ skin: T, frame: [23, 73, 14], brow: 1, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 3, lip: 3, under: sword, wear: plate(INK.leather), hat: strap(INK.leather, V) }),
  cuihongsheng: person({ skin: F, frame: [19, 76, 9], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 6, lip: 5, under: both(bow, quiver), wear: scaled(INK.steel, INK.water), hat: iron(INK.steel, INK.water) }),
  zhaoxiaocai: person({ skin: T, frame: [22, 74, 14], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 11, beard: 5, lip: 3, under: sword, wear: plate(I), hat: strap(I, INK.rome), over: scarred(34, 48) }),
  yangyichen: person({ frame: [22, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 6, lip: 5, under: spear, wear: mirror(INK.rome, G), hat: wing(G, INK.rome) }),
  xinshixiong: person({ frame: [22, 77, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 6, lip: 5, under: spear, wear: mirror(INK.steel, W), hat: blaze(INK.steel, V) }),
  xueshixiong: person({ skin: T, frame: [20, 77, 11], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 15, chin: 12, lip: 6, hair: INK.silver, under: sword, wear: scaled(B, G), hat: iron(B, W) }),
  wangrengong: person({ frame: [23, 75, 14], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 7, lip: 6, under: spear, wear: plate(G), hat: strap(G, V) }),
  // 뒷날 사람
  gimbusik: person({ frame: [21, 76, 11], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 12, lip: 6, hair: INK.silver, under: scroll, wear: round(INK.goryeo), hat: bokdu, over: wrinkles }),
  sinchaeho: person({ skin: F, frame: [19, 76, 9], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 13, lip: 4, under: scroll, wear: jacket(W, B), hat: cropped }),
};
