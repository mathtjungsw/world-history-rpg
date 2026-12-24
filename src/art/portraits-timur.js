import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { armor, strands, tuft } from './portrait-parts.js';
import { bald, both, desert, furs, jar, lamellae, linen, shaggy, shieldB, topknot, whip } from './portraits-belisarius.js';
import { axe, bowls, habit, quill } from './portraits-jeanne.js';
import { braids, cap, flaps } from './portraits-mongol.js';
import { book, bow, coif, cross, cross0, crowned, hairs, locks, mail, scarred, scimitar, spear, sword, veil, wrinkles } from './portraits-saladin.js';
import { bork, chichak, ensign, kaftan, kavuk, mace, mirror } from './portraits-suleiman.js';

// 티무르 편의 인물. 티무르의 붉은빛 도는 수염과 큰 머리(1941년 무덤 조사), 흰 모자의 붉은 보석(클라비호) 말고는 거의 모두 게임용 각색이다.
// 골이 진 높은 투구, 구름 모양으로 수놓은 옷깃, 깃을 꽂은 펠트 모자, 왕비의 높은 보크타는 15세기 『승리의 책』 그림과 클라비호의 글을 따랐다.

const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);

// ---- 투구와 모자

// 골이 진 높은 투구. 꼭대기에 깃 대롱을 달고 볼과 목은 쇠그물로 가린다.
export const khud = ({ metal = INK.steel, trim = INK.bronze, plume = null, gems = null, pennon = null, nasal = false } = {}) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 31], [48 + side * 28, 36], [48 + side * 31, 66], [48 + side * 21, 77], [48 + side * 22, 52]]), INK.iron, { tone: side < 0 ? 0.1 : -0.3, detail: rings });
  if (plume) for (const [k, tone] of [[7, 0.2], [0, 0.8]]) p.paint(curve([[50, -4], [64, -6 + k * 0.4], [79 + k, 3 + k], [87 + k, 20 + k], [84 + k, 40 + k], [79, 26 + k], [70, 12 + k], [54, 6]]), plume, { tone, detail: strands });
  if (pennon) p.paint(limb(48, -2, 1.2, 48, -16, 1), INK.leather, { tone: 0.5 }).paint(shape([[48, -16], [66, -12], [58, -8], [66, -4], [48, -4]], { round: 0.1 }), pennon, { tone: 0.6 });
  p.paint(curve([[23, 33], [25, 18], [34, 8], [43, 1], [48, -8], [53, 1], [62, 8], [71, 18], [73, 33], [48, 29]]), metal, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 48) * (1 + (30 - y) * 0.012)) % 5 === 0 ? -1.3 : 0.3) });
  p.paint(limb(48, -3, 2.2, 48, -9, 1.6), trim, { tone: 1 });
  p.paint(limb(23, 31, 3.4, 73, 31, 3.4), trim, { tone: 0.7 }).line(trim, 4, 25, 29, 71, 29, 1);
  if (gems) for (const x of [30, 39, 48, 57, 66]) p.paint(ellipse(x, 31, x === 48 ? 3 : 2, x === 48 ? 3.4 : 2.2), x === 48 ? gems : INK.snow, { tone: 1 });
  if (nasal) p.paint(limb(48, 24, 1.6, 48, 53, 1.4), trim, { tone: 0.9 }).paint(ellipse(48, 25, 3, 4), trim, { tone: 1 });
};
// 챙을 갈라 접어 올린 높은 펠트 모자와 깃
export const felt = ({ crown = INK.snow, brim = INK.hide, plume = null, gem = null, hair = null } = {}) => (p) => {
  if (hair) braids(p, hair);
  if (plume) p.paint(curve([[50, 10], [56, -8], [68, -18], [80, -14], [72, -8], [62, 2], [56, 14]]), plume, { tone: 0.7, detail: strands });
  p.paint(curve([[27, 30], [33, 6], [42, -6], [48, -10], [54, -6], [63, 6], [70, 33], [48, 28], [26, 33]]), crown, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 48) * (1 + y * 0.01)) % 9 === 0 ? -0.9 : 0.1) });
  for (const side of [-1, 1]) p.paint(curve([[48, 33], [48 + side * 14, 31], [48 + side * 27, 36], [48 + side * 30, 24], [48 + side * 23, 13], [48 + side * 10, 18], [48, 27]]), brim, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.4) });
  if (gem) p.paint(ellipse(48, 10, 4.6, 5.4), INK.bronze, { tone: 1 }).paint(ellipse(48, 10, 2.8, 3.4), gem, { tone: 1 });
};
// 뾰족한 속모자에 감은 터번. 끝자락이 어깨로 내려온다.
export const wound = ({ cloth = INK.snow, peak = INK.water, gem = null, tail = true } = {}) => (p) => {
  if (tail) p.paint(curve([[70, 30], [80, 36], [84, 58], [82, 80], [74, 80], [75, 56]]), cloth, { tone: -0.1, detail: strands });
  p.paint(curve([[38, 18], [42, 2], [48, -8], [54, 2], [58, 18]]), peak, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 5 === 0 ? -1 : 0.2) });
  p.paint(curve([[22, 38], [16, 27], [24, 16], [38, 11], [58, 11], [72, 16], [80, 27], [74, 38], [62, 32], [48, 30], [34, 32]]), cloth, { tone: 0.5, detail: folds });
  p.paint(curve([[23, 34], [38, 20], [60, 13], [73, 19], [56, 25], [38, 33], [29, 36]]), cloth, { tone: 1, edge: false, detail: folds });
  if (gem) p.paint(ellipse(48, 23, 4, 4.6), INK.bronze, { tone: 1 }).paint(ellipse(48, 23, 2.2, 2.6), gem, { tone: 1 });
};
// 왕비의 높은 보크타. 나무 기둥을 비단으로 싸고 진주와 깃을 단다.
export const boqta = (cloth, gem) => (p) => {
  veil(p, INK.snow);
  for (const dx of [-7, 0, 7]) p.paint(ellipse(50 + dx, -14, 3, 8, dx * 3), INK.snow, { tone: 0.8, detail: strands });
  p.paint(shape([[36, 26], [38, 4], [32, -7], [64, -7], [58, 4], [60, 26]], { round: 0.3 }), cloth, { tone: 0.5, detail: (x, y) => (Math.hypot((x % 8) - 4, (y + 20) % 9 - 4.5) < 1.7 ? 1.6 : 0) });
  p.paint(limb(33, -4, 2, 63, -4, 2), INK.bronze, { tone: 1 }).paint(limb(25, 28, 2.8, 71, 28, 2.8), INK.bronze, { tone: 0.9 });
  p.paint(ellipse(48, 12, 5, 6), INK.bronze, { tone: 1 }).paint(ellipse(48, 12, 3, 4), gem, { tone: 1 });
  for (let x = 27; x < 72; x += 5) p.paint(ellipse(x, 28, 1.6, 1.8), INK.snow, { tone: 1 });
  for (const side of [-1, 1]) for (let y = 38; y < 72; y += 5) p.paint(ellipse(48 + side * 26, y, 1.7, 2), y % 2 ? INK.snow : gem, { tone: 1 });
};
// 이마에 보석 띠를 두르고 천을 늘어뜨린 여인
export const scarf = (cloth, gem = INK.rome) => (p) => { veil(p, cloth); p.paint(limb(27, 28, 1.8, 69, 28, 1.8), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 30, 2.8, 3.4), gem, { tone: 1 }); };
// 상투 쪽으로 솟게 감은 인도의 터번
export const pagri = ({ cloth = INK.india, gem = null, plume = null } = {}) => (p, team) => {
  if (plume) p.paint(curve([[60, 10], [64, -8], [74, -16], [78, -8], [70, 6], [64, 16]]), plume, { tone: 0.7, detail: strands });
  p.paint(ellipse(36, 6, 15, 11, -18), cloth ?? team, { tone: 0.6, detail: folds });
  p.paint(curve([[21, 38], [17, 26], [28, 13], [48, 9], [68, 13], [79, 26], [75, 38], [62, 31], [48, 29], [34, 31]]), cloth ?? team, { tone: 0.4, detail: (x, y) => (Math.floor(y - x * 0.4 + 60) % 6 === 0 ? -1.3 : 0.2) });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 58, 2.2, 3), INK.bronze, { tone: 1 });
  if (gem) p.paint(ellipse(56, 20, 4, 5), INK.bronze, { tone: 1 }).paint(ellipse(56, 20, 2.2, 3), gem, { tone: 1 });
};
// 이마가 뾰족하게 솟은 조지아 투구와 얼굴을 두른 쇠그물
const kartli = ({ metal = INK.steel, trim = INK.bronze, top = false } = {}) => (p) => {
  coif(p, INK.iron);
  p.paint(curve([[24, 33], [28, 15], [39, 3], [48, -9], [57, 3], [68, 15], [72, 33], [48, 28]]), metal, { tone: 0.5 }).paint(curve([[44.6, 0], [48, -9], [51.4, 0], [53, 30], [43, 30]]), trim, { tone: 0.8 });
  p.paint(limb(24, 31, 2.8, 72, 31, 2.8), trim, { tone: 0.8 });
  if (top) p.paint(limb(48, -8, 1.4, 48, -18, 1.4), INK.bronze, { tone: 1 }).paint(limb(43, -14, 1.4, 53, -14, 1.4), INK.bronze, { tone: 1 });
};
// 뾰족한 배시넷. 14세기 말 서쪽 기사의 투구
const bascinet = (metal = INK.steel, trim = INK.bronze) => (p) => {
  coif(p, INK.iron);
  p.paint(curve([[23, 46], [23, 22], [33, 6], [50, -8], [64, 6], [73, 22], [73, 46], [68, 34], [48, 27], [28, 34]]), metal, { tone: 0.5, detail: (x) => (Math.abs(x - 49) < 1.2 ? 1.1 : 0) });
  p.line(trim, 4, 25, 44, 30, 34, 1).line(trim, 4, 71, 44, 66, 34, 1).line(trim, 3, 30, 34, 48, 28, 1).line(trim, 3, 48, 28, 66, 34, 1);
};
// 풀어 헤친 검은 머리에 풀잎 띠를 두른 산사람
export const wild = (hair, band) => (p) => {
  p.paint(curve([[24, 40], [14, 30], [20, 8], [40, -2], [62, 0], [80, 14], [82, 36], [88, 62], [78, 70], [72, 46], [62, 30], [44, 27], [30, 32], [22, 66], [12, 62], [16, 44]]), hair, { tone: 0.3, detail: strands });
  p.paint(limb(24, 28, 2.6, 72, 29, 2.6), band, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
};

// ---- 옷과 갑옷

const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];
// 어깨를 두른 구름 모양 옷깃
export const cloud = (cloth, trim = INK.bronze) => (p) => {
  p.paint(curve([[12, 88], [20, 78], [34, 73], [48, 80], [62, 73], [76, 78], [84, 88], [74, 90], [66, 98], [58, 90], [48, 103], [38, 90], [30, 98], [22, 90]]), trim, { tone: 0.7 });
  p.paint(curve([[17, 87], [23, 80], [35, 76], [48, 84], [61, 76], [73, 80], [79, 87], [72, 87], [66, 93], [57, 86], [48, 97], [39, 86], [30, 93], [24, 87]]), cloth, { tone: 0.6, detail: (x, y) => (Math.sin(x * 0.9) + Math.cos(y * 1.1 + x * 0.3) > 1.2 ? 1.4 : -0.1) });
};
export const coat = (cloth, collar, trim) => (p, team) => {
  p.paint(curve(chest), cloth ?? team, { tone: 0.2, detail: pleats }).paint(curve([[38, 73], [47, 88], [58, 104], [50, 104], [42, 90], [33, 75]]), trim ?? INK.bronze, { tone: 0.7 });
  if (collar) cloud(collar, trim)(p);
};
// 쇳조각을 엮은 갑옷 위에 구름 옷깃
export const plated = (metal, collar, trim = INK.bronze) => (p) => { lamellae(metal, trim)(p); if (collar) cloud(collar, trim)(p); };
export const brigandine = (cloth, stud = INK.bronze) => (p, team) => {
  armor(p, team, INK.steel);
  p.paint(curve([[24, 84], [36, 74], [60, 74], [72, 84], [71, 104], [25, 104]]), cloth ?? team, { tone: 0.4 });
  for (let y = 82; y < 104; y += 6) for (let x = 29; x < 70; x += 7) p.paint(ellipse(x + (y % 4), y, 1.1, 1.1), stud, { tone: 1 });
};
export const bare = (skin, beads) => (p) => {
  p.paint(curve(chest), skin, { tone: 0.2 }).paint(curve([[4, 104], [10, 82], [30, 73], [40, 84], [34, 104]]), INK.hide, { tone: 0.3, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.3) });
  for (let k = 0; k < 9; k++) p.paint(ellipse(32 + k * 4.4, 78 + Math.sin((k / 8) * Math.PI) * 10, 2, 2.4), k % 2 ? beads : INK.cream, { tone: 1 });
};
export const jewelled = (cloth) => (p, team) => {
  p.paint(curve(chest), cloth ?? team, { tone: 0.3, detail: (x, y) => (Math.hypot((x % 10) - 5, (y % 9) - 4.5) < 1.7 ? 1.5 : 0) });
  for (const [r, ink] of [[9, INK.snow], [16, INK.bronze]]) for (let k = 0; k < 11; k++) p.paint(ellipse(24 + k * 4.8, 75 + Math.sin((k / 10) * Math.PI) * r, 1.8, 2), k % 3 === 1 ? INK.rome : ink, { tone: 1 });
};

// ---- 손에 든 것

export const drum = (cloth) => (p) => { p.paint(ellipse(83, 86, 16, 15), INK.bronze, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.2) }).paint(ellipse(83, 74, 16, 5), INK.cream, { tone: 0.9 }); p.paint(limb(68, 80, 1.4, 97, 88, 1.4), cloth, { tone: 0.6 }); };
export const melonDish = (p) => p.paint(ellipse(82, 84, 14, 9), INK.yellow, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 82)) % 4 === 0 ? -1.3 : 0.3) }).paint(curve([[63, 91], [82, 96], [101, 91], [92, 101], [72, 101]]), INK.bronze, { tone: 1 });
export const hammer = (p) => p.paint(limb(84, 34, 2.2, 80, 104, 2.4), INK.leather, { tone: 0.6 }).paint(shape([[68, 20], [99, 22], [99, 38], [68, 36]], { round: 0.2 }), INK.iron, { tone: 0.8 });
export const tug = (p) => { p.paint(limb(86, -6, 1.8, 82, 104, 1.8), INK.leather, { tone: 0.6 }).paint(curve([[80, 4], [92, 4], [96, 24], [94, 46], [88, 34], [84, 50], [80, 34], [76, 44], [76, 22]]), INK.black, { tone: 0.8, detail: strands }).paint(ellipse(86, 1, 6, 4), INK.bronze, { tone: 1 }); };
export const wine = (p) => p.paint(curve([[74, 66], [96, 66], [93, 82], [86, 87], [86, 96], [92, 100], [78, 100], [84, 96], [84, 87], [77, 82]]), INK.bronze, { tone: 0.9 }).paint(ellipse(85, 66, 11, 3.4), INK.rome, { tone: 0.6 });
export const flask = (p) => p.paint(curve([[80, 60], [88, 60], [88, 72], [98, 88], [92, 100], [76, 100], [70, 88], [80, 72]]), INK.water, { tone: 0.7, detail: (x, y) => (y > 86 ? -0.6 : 0.6) }).paint(limb(79, 59, 2, 89, 59, 2), INK.leather, { tone: 0.8 });
export const goatHorn = (p) => p.paint(curve([[76, 98], [74, 76], [82, 58], [96, 50], [99, 56], [88, 66], [84, 80], [86, 98]]), INK.hide, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.3 : 0.2) });
export const ankus = (p) => p.paint(limb(84, 16, 1.8, 80, 104, 2), INK.leather, { tone: 0.6 }).paint(curve([[84, 20], [94, 18], [98, 30], [92, 36], [93, 28], [85, 27]]), INK.steel, { tone: 0.9 }).paint(shape([[84, 0], [88, 16], [80, 16]], { round: 0.3 }), INK.steel, { tone: 1 });
export const astrolabe = (p) => { p.paint(ellipse(84, 80, 15, 16), INK.bronze, { tone: 0.8 }).paint(ellipse(84, 80, 11, 12), INK.sand, { tone: 0.5 }); p.line(INK.leather, 1, 74, 74, 94, 87, 1.4).paint(ellipse(84, 80, 2.4, 2.4), INK.bronze, { tone: 1.2 }).paint(ellipse(84, 62, 4, 4), INK.bronze, { tone: 1 }); };
export const tear = (p) => { for (const x of [39, 58]) p.paint(ellipse(x, 58, 1.4, 2.6), INK.water, { tone: 1.2 }); };

const mongol = { frame: [22, 73, 14], nose: 10 };

export const TIMUR = {
  // ---- 티무르와 식구들
  timur: person({ skin: INK.tan, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: 8, hair: INK.ginger, lip: 7, under: tug, wear: plated(INK.steel, INK.timur), hat: khud({ metal: INK.bronze, trim: INK.timur, plume: INK.snow, gems: INK.rome }) }),
  tollun: person({ ...mongol, skin: INK.tan, brow: -0.6, open: 4, thick: 3, mouth: 'calm', chin: 6, lip: 4, hair: INK.black, under: whip, wear: furs(INK.sand, INK.leather), hat: flapsOf(INK.leaf, INK.leather) }),
  husaynM: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 3, lip: 6, hair: INK.black, under: scimitar, wear: coat(INK.rome, INK.yellow), hat: felt({ crown: INK.rome, brim: INK.hide, plume: INK.snow, gem: INK.leaf }) }),
  aljaiT: person({ skin: INK.tan, frame: [19, 72, 8], brow: 0.2, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, hair: INK.black, under: jar, wear: jewelled(INK.water), hat: scarf(INK.rome, INK.water) }),
  umarShaykhT: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.2, open: 5, thick: 3, nose: 11, lip: 4, hair: INK.black, under: shieldB(INK.timur), wear: plated(INK.iron, INK.water), hat: khud({ metal: INK.steel, trim: INK.water, plume: INK.water }) }),
  miranshahT: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, open: 3, thick: 3, mouth: 'frown', nose: 11, chin: 6, lip: 6, hair: INK.black, under: mace, wear: plated(INK.leather, INK.yellow), hat: felt({ crown: INK.yellow, brim: INK.leather, plume: INK.black, gem: INK.rome }) }),
  shahrukhT: person({ skin: INK.skin, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 2, nose: 12, lip: 3, hair: INK.black, under: book, wear: coat(INK.leaf, INK.snow), hat: felt({ crown: INK.leaf, brim: INK.snow, gem: INK.water, plume: INK.snow }) }),
  muhammadSultanT: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1.2, open: 5, thick: 2, mouth: 'smile', nose: 11, hair: INK.black, under: ensign(INK.rome, INK.bronze), wear: plated(INK.steel, INK.rome), hat: khud({ metal: INK.steel, trim: INK.rome, gems: INK.rome, plume: INK.rome }) }),
  pirMuhammadJ: person({ skin: INK.tan, frame: [21, 72, 11], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 11, lip: 3, hair: INK.black, under: ankus, wear: coat(INK.india, INK.leaf), hat: wound({ cloth: INK.cream, peak: INK.india, gem: INK.leaf }) }),
  khalilSultanT: person({ skin: INK.tan, frame: [19, 71, 9], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 10, hair: INK.black, under: ankus, wear: plated(INK.bronze, INK.leaf), hat: khud({ metal: INK.steel, trim: INK.leaf, pennon: INK.leaf }) }),
  abuBakrT: person({ skin: INK.tan, frame: [22, 73, 13], brow: 2.4, open: 4, thick: 4, mouth: 'shout', nose: 11, hair: INK.black, lip: 3, under: scimitar, wear: mirror(INK.black), hat: khud({ metal: INK.iron, trim: INK.steel, plume: INK.black, nasal: true }) }),
  rustamT: person({ skin: INK.skin, frame: [20, 72, 11], brow: 0.8, open: 4, thick: 2, nose: 11, hair: INK.leather, under: bow, wear: coat(INK.water, INK.cream), hat: felt({ crown: INK.water, brim: INK.hide, plume: INK.leather }) }),
  husaynG: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 12, lip: 4, hair: INK.black, under: wine, wear: coat(INK.byzantium, INK.bronze), hat: khud({ metal: INK.bronze, trim: INK.byzantium, pennon: INK.byzantium }) }),
  sarayMulk: person({ skin: INK.pale, frame: [20, 73, 9], brow: 0.2, open: 4, thick: 1, mouth: 'calm', nose: 11, lash: true, hair: INK.black, under: flask, wear: jewelled(INK.rome), hat: boqta(INK.rome, INK.leaf) }),
  khanzada: person({ skin: INK.skin, frame: [19, 73, 8], brow: -1.2, open: 5, thick: 1, mouth: 'frown', nose: 11, lash: true, hair: INK.black, wear: jewelled(INK.black), hat: scarf(INK.black, INK.water), over: tear }),
  qutlughT: person({ skin: INK.tan, frame: [21, 73, 11], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, hair: INK.black, under: jar, wear: linen(INK.leaf), hat: scarf(INK.cream, INK.leaf) }),
  ulughB: person({ skin: INK.skin, frame: [19, 69, 9], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 9, hair: INK.black, under: astrolabe, wear: coat(INK.water, INK.bronze), hat: wound({ cloth: INK.snow, peak: INK.water, gem: INK.yellow, tail: false }) }),

  // ---- 티무르의 장수
  ilchiB: person({ ...mongol, skin: INK.tan, brow: 1.6, open: 4, thick: 4, mouth: 'shout', beard: 1, hair: INK.black, lip: 6, under: bow, wear: furs(INK.adobe, INK.hide), hat: flapsOf(INK.rome, INK.hide), over: scarred(33, 50) }),
  jakuB: person({ ...mongol, skin: INK.tan, brow: 0.8, open: 3, thick: 4, chin: 9, lip: 8, hair: INK.iron, under: scimitar, wear: plated(INK.iron, INK.leaf), hat: khud({ metal: INK.iron, trim: INK.leaf }) }),
  muayyadA: person({ skin: INK.tan, frame: [22, 74, 14], brow: 0.8, open: 4, thick: 3, nose: 11, beard: 5, lip: 5, hair: INK.black, under: spear, wear: plated(INK.leather, null, INK.steel), hat: khud({ metal: INK.steel, trim: INK.leather, pennon: INK.rome }) }),
  sayfuddinT: person({ skin: INK.tan, frame: [21, 75, 12], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, beard: 9, lip: 6, hair: INK.iron, under: scimitar, wear: plated(INK.steel, null), hat: wound({ cloth: INK.snow, peak: INK.steel }), over: wrinkles }),
  akbughaT: person({ ...mongol, skin: INK.tan, brow: 1, open: 3, thick: 4, mouth: 'frown', beard: 2, hair: INK.black, under: shieldB(INK.rome), wear: plated(INK.iron, null, INK.leather), hat: shaggy(INK.adobe, INK.leather) }),
  // 뺨에 화살 자국
  mubashirB: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 1, lip: 7, hair: INK.black, under: sword, wear: brigandine(INK.leaf), hat: khud({ metal: INK.iron, trim: INK.bronze }), over: both(scarred(56, 56), scarred(36, 62)) }),
  aqtimurB: person({ ...mongol, skin: INK.tan, brow: 1.8, open: 4, thick: 4, mouth: 'shout', lip: 6, chin: 5, hair: INK.black, under: axe, wear: plated(INK.steel, INK.snow), hat: khud({ metal: INK.steel, trim: INK.snow, pennon: INK.snow }) }),
  shaykhAliB: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 5, hair: INK.leather, under: shieldB(INK.water), wear: brigandine(INK.water), hat: khud({ metal: INK.steel, trim: INK.water, nasal: true }) }),
  khitayB: person({ ...mongol, skin: INK.skin, brow: 1, open: 3, thick: 3, chin: 11, lip: 9, hair: INK.black, under: bow, wear: furs(INK.water, INK.snow), hat: capOf(INK.water, INK.snow) }),
  barakaS: person({ skin: INK.tan, frame: [19, 76, 8], brow: -0.6, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 13, lip: 5, hair: INK.silver, under: drum(INK.leaf), wear: habit(INK.leaf, INK.snow), hat: wound({ cloth: INK.leaf, peak: INK.snow }), over: wrinkles }),
  nuruddinT: person({ ...mongol, skin: INK.tan, brow: 1.4, open: 5, thick: 3, mouth: 'calm', chin: 6, lip: 5, hair: INK.black, under: tug, wear: plated(INK.steel, INK.leaf), hat: khud({ metal: INK.steel, trim: INK.bronze, plume: INK.leaf }) }),
  shahMalikT: person({ skin: INK.tan, frame: [20, 74, 11], brow: 0.6, open: 4, thick: 3, nose: 13, beard: 5, lip: 4, hair: INK.black, under: spear, wear: plated(INK.leather, INK.water), hat: wound({ cloth: INK.cream, peak: INK.rome, gem: INK.water }) }),
  allahdadT: person({ ...mongol, skin: INK.tan, brow: 0.4, open: 4, thick: 3, mouth: 'smile', chin: 7, lip: 6, hair: INK.leather, under: quill, wear: coat(INK.adobe, INK.cream), hat: capOf(INK.adobe, INK.hide) }),
  jahanshahB: person({ ...mongol, skin: INK.tan, brow: 1.6, open: 3, thick: 4, mouth: 'frown', beard: 3, lip: 7, hair: INK.black, under: mace, wear: plated(INK.bronze, null, INK.rome), hat: khud({ metal: INK.bronze, trim: INK.rome, pennon: INK.bronze }) }),
  sulaymanShahT: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 6, lip: 6, hair: INK.black, under: scimitar, wear: mirror(INK.leaf), hat: felt({ crown: INK.black, brim: INK.leaf, gem: INK.yellow, plume: INK.leaf }) }),
  osmanAbbas: person({ ...mongol, skin: INK.tan, brow: 2, open: 4, thick: 4, mouth: 'frown', lip: 9, hair: INK.black, under: sword, wear: brigandine(INK.rome, INK.steel), hat: khud({ metal: INK.iron, trim: INK.rome, plume: INK.hide }), over: scarred(35, 48) }),
  aqbughaC: person({ skin: INK.tan, frame: [20, 72, 11], brow: 0.2, open: 6, thick: 3, mouth: 'smile', nose: 11, chin: 3, hair: INK.black, under: bow, wear: linen(INK.sand), hat: shaggy(INK.leather, INK.hide) }),
  bikijekG: person({ ...mongol, skin: INK.tan, brow: 0.8, open: 4, thick: 3, mouth: 'smile', lip: 5, hair: INK.ginger, under: goatHorn, wear: furs(INK.leaf, INK.hide), hat: hairs(INK.ginger) }),
  karaOsman: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 8, lip: 8, hair: INK.black, under: scimitar, wear: plated(INK.iron, INK.snow, INK.steel), hat: wound({ cloth: INK.black, peak: INK.snow, gem: INK.leaf }) }),
  fazlullahT: person({ skin: INK.tan, frame: [19, 75, 8], brow: -0.8, open: 4, thick: 2, mouth: 'calm', nose: 14, beard: 9, lip: 3, hair: INK.iron, under: flask, wear: linen(INK.water), hat: wound({ cloth: INK.snow, peak: INK.cream, tail: false }), over: wrinkles }),
  // ---- 떠돌이 시절의 적과 모굴
  tekelT: person({ ...mongol, skin: INK.tan, brow: 2, open: 3, thick: 4, mouth: 'frown', beard: 2, lip: 8, hair: INK.black, under: spear, wear: furs(INK.iran, INK.leather), hat: shaggy(INK.iran, INK.black), over: scarred(56, 50) }),
  sistanA: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 4, lip: 6, hair: INK.black, under: bow, wear: linen(INK.sand), hat: desert(INK.sand, INK.rome) }),
  bikichekM: person({ ...mongol, skin: INK.tan, brow: 1.4, open: 3, thick: 4, mouth: 'shout', lip: 9, chin: 7, hair: INK.black, under: mace, wear: plated(INK.leather, null, INK.iron), hat: capOf(INK.steppe, INK.hide) }),
  ilyasKhoja: person({ ...mongol, skin: INK.skin, frame: [20, 72, 11], brow: 1, open: 4, thick: 2, mouth: 'smile', hair: INK.black, lip: 3, under: bow, wear: coat(INK.steppe, INK.bronze), hat: felt({ crown: INK.steppe, brim: INK.hide, gem: INK.water, plume: INK.snow }) }),
  musaK: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 2, lip: 7, hair: INK.black, under: scimitar, wear: plated(INK.iron, INK.adobe), hat: khud({ metal: INK.iron, trim: INK.adobe }) }),
  malikBa: person({ ...mongol, skin: INK.tan, brow: 1.4, open: 4, thick: 4, mouth: 'frown', beard: 6, hair: INK.leather, under: axe, wear: brigandine(INK.steppe), hat: khud({ metal: INK.steel, trim: INK.steppe, pennon: INK.steppe }) }),
  qamarAD: person({ ...mongol, skin: INK.tan, brow: 2.2, open: 3, thick: 4, mouth: 'calm', chin: 12, lip: 11, hair: INK.black, under: bow, wear: furs(INK.black, INK.hide), hat: topknot(INK.black, INK.rome), over: scarred(34, 48) }),
  yusufSufi: person({ skin: INK.tan, frame: [19, 75, 8], brow: 1, open: 3, thick: 2, mouth: 'frown', nose: 14, beard: 5, lip: 4, hair: INK.black, under: melonDish, wear: kaftan(INK.khwarezm), hat: wound({ cloth: INK.khwarezm, peak: INK.bronze, gem: INK.snow }) }),
  urganchG: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 1, lip: 5, hair: INK.black, under: shieldB(INK.khwarezm), wear: plated(INK.steel, null), hat: khud({ metal: INK.steel, trim: INK.khwarezm }) }),
  // ---- 이란의 제후들
  ghorC: person({ skin: INK.tan, frame: [23, 75, 15], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 14, beard: 7, lip: 7, hair: INK.black, under: sword, wear: furs(INK.iran, INK.hide), hat: wound({ cloth: INK.iran, peak: INK.iron }) }),
  ghiyathK: person({ skin: INK.skin, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 7, lip: 4, hair: INK.black, wear: kaftan(INK.iran), hat: wound({ cloth: INK.snow, peak: INK.iran, gem: INK.rome }) }),
  qutbuddinS: person({ skin: INK.tan, frame: [20, 74, 10], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 14, beard: 3, hair: INK.black, under: scimitar, wear: coat(INK.sand, INK.iran), hat: wound({ cloth: INK.sand, peak: INK.rome, gem: INK.iran }) }),
  waliE: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 4, lip: 6, hair: INK.black, under: axe, wear: brigandine(INK.leaf, INK.steel), hat: shaggy(INK.leaf, INK.leather) }),
  saadatW: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 8, hair: INK.iron, under: shieldB(INK.snow, INK.iran), wear: plated(INK.iron, null, INK.snow), hat: khud({ metal: INK.iron, trim: INK.snow }) }),
  shahMansur: person({ skin: INK.tan, frame: [21, 74, 12], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 14, beard: 3, lip: 6, hair: INK.black, under: scimitar, wear: mirror(INK.iran), hat: khud({ metal: INK.bronze, trim: INK.iran, plume: INK.rome, nasal: true }), over: (p) => p.paint(ellipse(62, 60, 1.8, 1.8), INK.black, { tone: 0 }) }),
  hasanTk: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 2, lip: 8, hair: INK.black, under: scimitar, wear: linen(INK.adobe), hat: desert(INK.rome, INK.black), over: scarred(57, 48) }),
  farrujB: person({ skin: INK.tan, frame: [21, 75, 11], brow: -0.4, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 5, hair: INK.black, under: spear, wear: plated(INK.steel, INK.iran), hat: wound({ cloth: INK.snow, peak: INK.steel, gem: INK.water }) }),
  aliKuchapa: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 1, lip: 4, hair: INK.black, under: hammer, wear: linen(INK.leather), hat: bandana(INK.iran) }),
  hafizS: person({ skin: INK.tan, frame: [19, 75, 8], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 14, beard: 10, lip: 4, hair: INK.silver, under: wine, wear: linen(INK.iran), hat: wound({ cloth: INK.cream, peak: INK.leaf }), over: wrinkles }),
  // ---- 킵차크와 조지아
  toqtamysh: person({ ...mongol, skin: INK.tan, frame: [21, 73, 13], brow: 1.6, open: 4, thick: 3, mouth: 'smile', chin: 4, lip: 6, hair: INK.leather, under: bow, wear: plated(INK.bronze, INK.jochi), hat: khud({ metal: INK.bronze, trim: INK.jochi, plume: INK.leather, gems: INK.water }) }),
  bekYaruq: person({ ...mongol, skin: INK.tan, brow: 1, open: 3, thick: 3, lip: 8, chin: 5, hair: INK.black, under: scimitar, wear: furs(INK.jochi, INK.hide), hat: capOf(INK.jochi, INK.leather) }),
  yaghlibi: person({ ...mongol, skin: INK.tan, frame: [23, 74, 15], brow: 2.4, open: 4, thick: 5, mouth: 'shout', lip: 9, hair: INK.black, under: sword, wear: plated(INK.iron, null, INK.jochi), hat: khud({ metal: INK.iron, trim: INK.jochi, pennon: INK.jochi }), over: scarred(56, 47) }),
  aqtau: person({ ...mongol, skin: INK.skin, brow: 0.8, open: 3, thick: 3, mouth: 'calm', chin: 9, lip: 8, hair: INK.ginger, under: bow, wear: furs(INK.cream, INK.leather), hat: flapsOf(INK.jochi, INK.snow) }),
  bagratV: person({ skin: INK.pale, frame: [21, 75, 12], brow: 0.8, open: 5, thick: 4, mouth: 'calm', nose: 14, beard: 9, lip: 6, hair: INK.black, under: cross0, wear: plated(INK.steel, INK.georgia), hat: crowned(INK.black, INK.georgia) }),
  tralG: person({ skin: INK.skin, frame: [22, 75, 14], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 15, beard: 7, lip: 8, hair: INK.leather, under: shieldB(INK.georgia, INK.snow), wear: mail, hat: kartli({ metal: INK.steel, trim: INK.georgia, top: true }) }),
  // ---- 눈 산과 인도
  odashuh: person({ skin: INK.skin, frame: [22, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 3, hair: INK.black, under: spear, wear: bare(INK.skin, INK.water), hat: wild(INK.black, INK.rome) }),
  dulchand: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.2, open: 5, thick: 4, mouth: 'frown', nose: 13, lip: 11, hair: INK.black, under: scimitar, wear: plated(INK.leather, null, INK.india), hat: pagri({ cloth: INK.rome, gem: INK.leaf }) }),
  malluK: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 6, hair: INK.black, under: ankus, wear: mirror(INK.india), hat: pagri({ cloth: INK.india, gem: INK.rome, plume: INK.black }) }),
  mahmudTq: person({ skin: INK.tan, frame: [20, 73, 10], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 4, lip: 3, hair: INK.black, wear: jewelled(INK.india), hat: pagri({ cloth: INK.snow, gem: INK.rome, plume: INK.snow }) }),
  taghiK: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 1, lip: 6, hair: INK.black, under: spear, wear: brigandine(INK.india), hat: khud({ metal: INK.steel, trim: INK.india }) }),
  mubarakKh: person({ skin: INK.tan, frame: [23, 75, 15], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, beard: 6, lip: 7, hair: INK.black, under: scimitar, wear: coat(INK.india, INK.water), hat: wound({ cloth: INK.india, peak: INK.water }) }),
  malikShaykha: person({ skin: INK.tan, frame: [20, 74, 11], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 14, beard: 2, lip: 5, hair: INK.black, under: sword, wear: plated(INK.iron, null, INK.india), hat: pagri({ cloth: INK.leaf, plume: INK.leaf }) }),
  nasirOmar: person({ skin: INK.tan, frame: [19, 76, 8], brow: -1.4, open: 5, thick: 2, mouth: 'frown', nose: 14, beard: 11, lip: 3, hair: INK.iron, under: book, wear: habit(INK.sand, INK.snow), hat: wound({ cloth: INK.snow, peak: INK.sand }), over: both(wrinkles, tear) }),
  // ---- 서쪽
  mustafaSv: person({ skin: INK.tan, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 7, lip: 6, hair: INK.black, under: scimitar, wear: mirror(INK.osman), hat: chichak({ trim: INK.osman }) }),
  bayezidY: person({ skin: INK.skin, frame: [22, 75, 13], brow: 2, open: 5, thick: 4, mouth: 'frown', nose: 15, beard: 8, lip: 7, hair: INK.ginger, under: mace, wear: kaftan(INK.osman, INK.bronze, INK.hide), hat: kavuk({ cap: INK.osman, gem: INK.water }) }),
  suleymanCh: person({ skin: INK.skin, frame: [21, 74, 12], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, beard: 3, lip: 5, hair: INK.leather, under: wine, wear: kaftan(INK.water, INK.snow), hat: kavuk({ cap: INK.water, gem: INK.rome }) }),
  mehmedCh: person({ skin: INK.skin, frame: [19, 73, 9], brow: 0.6, open: 5, thick: 2, nose: 13, lip: 3, hair: INK.leather, under: scimitar, wear: mirror(INK.leaf), hat: chichak({ metal: INK.bronze, plume: INK.leaf }) }),
  janissaryC: person({ skin: INK.skin, frame: [22, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 13, lip: 11, hair: INK.leather, under: axe, wear: kaftan(INK.osman, INK.snow), hat: bork({ plume: INK.osman }) }),
  stefanL: person({ skin: INK.pale, frame: [20, 74, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 14, beard: 3, lip: 4, hair: INK.leather, under: sword, wear: brigandine(INK.black, INK.steel), hat: bascinet(INK.steel, INK.bronze) }),
  schiltbergerH: person({ skin: INK.pale, frame: [20, 72, 11], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 11, chin: 2, hair: INK.sand, under: quill, wear: linen(INK.osman), hat: bowls(INK.sand) }),
  timurtashA: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 6, hair: INK.black, under: scimitar, wear: coat(INK.ayyubid, INK.yellow), hat: felt({ crown: INK.rome, brim: INK.leather, gem: INK.leaf }) }),
  sudunD: person({ skin: INK.skin, frame: [22, 75, 14], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 6, lip: 5, hair: INK.ginger, under: mace, wear: mirror(INK.yellow), hat: khud({ metal: INK.bronze, trim: INK.ayyubid, plume: INK.yellow }) }),
  syrianG: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 14, beard: 1, lip: 6, hair: INK.black, under: spear, wear: brigandine(INK.ayyubid), hat: khud({ metal: INK.steel, trim: INK.ayyubid, nasal: true }) }),
  ibnShihna: person({ skin: INK.tan, frame: [20, 75, 9], brow: -0.2, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 9, lip: 4, hair: INK.black, under: book, wear: habit(INK.ayyubid, INK.black), hat: wound({ cloth: INK.snow, peak: INK.ayyubid, tail: false }) }),
  // 다른 이들과 옷차림이 달라 티무르가 알아보았다는 북아프리카의 두건 달린 겉옷
  khaldunI: person({ skin: INK.tan, frame: [20, 76, 10], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 11, lip: 5, hair: INK.silver, under: quill, wear: burnous(INK.snow, INK.black), hat: wound({ cloth: INK.cream, peak: INK.snow, tail: false }), over: wrinkles }),
  arabshahI: person({ skin: INK.tan, frame: [19, 75, 9], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 5, lip: 4, hair: INK.black, under: quill, wear: habit(INK.black, INK.ayyubid), hat: wound({ cloth: INK.snow, peak: INK.black }) }),
  smyrnaM: person({ skin: INK.pale, frame: [21, 75, 12], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 7, lip: 7, hair: INK.iron, under: sword, wear: cross(INK.black, INK.snow), hat: bascinet(INK.iron, INK.snow) }),
  clavijoG: person({ skin: INK.skin, frame: [20, 74, 10], brow: -0.2, open: 5, thick: 2, mouth: 'smile', nose: 13, beard: 3, lip: 4, hair: INK.leather, under: quill, wear: coat(INK.spain, null, INK.leather), hat: chaperon(INK.spain, INK.black) }),
  yazdiS: person({ skin: INK.tan, frame: [20, 75, 10], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 9, lip: 5, hair: INK.iron, under: quill, wear: coat(INK.timur, INK.snow), hat: wound({ cloth: INK.snow, peak: INK.timur }) }),
  mawlanazada: person({ skin: INK.tan, frame: [19, 73, 9], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, chin: 3, hair: INK.black, under: bow, wear: habit(INK.sand, INK.water), hat: wound({ cloth: INK.sand, peak: INK.water, tail: false }) }),
};

// 짧은 이름으로 쓰는 모자들
export function flapsOf(crown, trim) { return (p) => { braids(p); flaps(p, crown, trim); }; }
export function capOf(crown, trim) { return (p) => { braids(p); cap(p, crown, trim); }; }
export function bandana(cloth) {
  return (p) => {
    bald(INK.black)(p);
    p.paint(curve([[70, 32], [84, 30], [92, 42], [82, 42], [74, 38]]), cloth, { tone: 0.1 });
    p.paint(curve([[23, 37], [24, 20], [36, 9], [48, 6], [60, 9], [72, 20], [73, 37], [48, 30]]), cloth, { tone: 0.5, detail: folds });
  };
}
function burnous(cloth, inner) {
  return (p) => {
    p.paint(curve(chest), inner, { tone: 0.4, detail: pleats });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 7, 104], [48 + side * 9, 90], [48 + side * 12, 76], [48 + side * 20, 66], [48 + side * 30, 76], [48 + side * 41, 84], [48 + side * 48, 104]]), cloth, { tone: side < 0 ? 0.5 : 0.1, detail: pleats });
  };
}
function chaperon(cloth, trim) {
  return (p) => {
    locks(p, INK.leather);
    p.paint(curve([[70, 14], [84, 22], [88, 48], [84, 78], [76, 78], [78, 48], [70, 28]]), cloth, { tone: 0, detail: strands });
    p.paint(curve([[20, 30], [18, 18], [32, 8], [48, 5], [64, 7], [78, 18], [76, 30], [62, 25], [48, 23], [34, 25]]), cloth, { tone: 0.5, detail: folds }).paint(limb(23, 27, 2.4, 73, 27, 2.4), trim, { tone: 0.6 });
  };
}
