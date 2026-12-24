import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { helm, lady, person, topknot } from './portraits-goryeo.js';
import { monk } from './portraits-joseon.js';
import { braids, lamellar, spike } from './portraits-mongol.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { flame, headband } from './portraits-wanggeon.js';
import { armor, hairline, robe, strands } from './portrait-parts.js';

// 김유신 편에서 처음 나오는 인물. 생김새는 모두 게임용 각색이다. 신라의 옷과 관은 무덤에서 나온 금관과 토우를 떠올려 그렸다.
export const plate = (metal) => (p, team) => armor(p, team, metal);
export const scaled = (metal, collar = INK.leather) => (p, team) => lamellar(p, team, metal, collar);
export const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
export const wing = (metal, plume, trim) => (p, team) => wingHelm(p, metal, plume ?? team, trim);
export const strap = (metal, plume) => (p, team) => strapHelm(p, metal, plume ?? team);
export const blaze = (metal, trim) => (p) => flame(p, metal, trim);
const spiked = (metal, plume, trim) => (p, team) => spike(p, metal, plume ?? team, trim);
export const banded = (cloth, hair) => (p, team) => headband(p, cloth ?? team, hair);
const black = (band) => (p) => putou(p, INK.black, band);
export const both = (...list) => (p, team, skin) => list.forEach((draw) => draw(p, team, skin));

// 깃과 앞섶에 다른 빛의 천을 댄 저고리
export const jacket = (cloth, trim = INK.cream) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(curve([[33, 70], [40, 73], [60, 98], [58, 104], [50, 104], [30, 76]]), trim ?? team, { tone: 0.5 }).paint(curve([[63, 70], [56, 73], [42, 90], [46, 96], [66, 76]]), trim ?? team, { tone: 0.2 });
};
// 곱은옥 목걸이
export const jade = (p) => {
  for (let i = -4; i <= 4; i += 1) p.paint(ellipse(48 + i * 4.4, 86 - i * i * 0.62, 1.9, 1.9), i % 2 ? INK.bronze : INK.leaf, { tone: 1 });
  p.paint(curve([[45, 88], [51, 88], [53, 93], [49, 98], [46, 96], [49, 92]]), INK.leaf, { tone: 1.2 });
};
// 나뭇가지 모양 세움 장식을 올린 신라의 금관
const goldCrown = (full) => (p) => {
  hairline(p, 34);
  for (const x of full ? [30, 48, 66] : [48]) {
    p.paint(limb(x, 28, 1.7, x, -4, 1.5), INK.bronze, { tone: 1 });
    for (const y of [4, 13]) p.paint(limb(x - 7, y, 1.4, x + 7, y, 1.4), INK.bronze, { tone: 0.9 }).paint(limb(x - 7, y, 1.4, x - 7, y - 6, 1.2), INK.bronze, { tone: 0.9 }).paint(limb(x + 7, y, 1.4, x + 7, y - 6, 1.2), INK.bronze, { tone: 0.7 });
    p.paint(ellipse(x, -5, 2.4, 2.6), INK.leaf, { tone: 1.3 });
  }
  p.paint(limb(25, 30, 3.4, 71, 30, 3.4), INK.bronze, { tone: 0.8 });
  for (const x of [32, 40, 48, 56, 64]) p.paint(ellipse(x, 30, 1.7, 1.8), x % 16 ? INK.leaf : INK.rome, { tone: 1.3 });
  for (const side of [-1, 1]) for (const y of [38, 46, 54]) p.paint(ellipse(48 + side * 25, y, 1.9, 3), INK.bronze, { tone: 1 });
};
// 새 날개를 세운 금동 관모. 신라의 높은 벼슬아치가 쓴다.
const winged = (cloth, metal = INK.bronze) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 7, 22], [48 + side * 12, 5], [48 + side * 24, -9], [48 + side * 34, -8], [48 + side * 29, 6], [48 + side * 18, 24]]), metal, { tone: side < 0 ? 1 : 0.6, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 === 0 ? -1.1 : 0.3) });
  hairline(p, 35);
  p.paint(curve([[29, 31], [34, 13], [43, 2], [53, 2], [62, 13], [67, 31], [48, 26]]), cloth ?? team, { tone: 0.5, detail: strands });
  p.paint(limb(28, 30, 2.4, 68, 30, 2.4), metal, { tone: 0.8 });
};
// 화랑의 꿩 깃 꽂은 관과 앞머리
const flowerBoy = (cloth) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 10, 18], [48 + side * 17, -2], [48 + side * 32, -12], [48 + side * 30, 2], [48 + side * 18, 22]]), side < 0 ? INK.rome : INK.leaf, { tone: 0.7, detail: strands });
  hairline(p, 38);
  p.paint(limb(27, 30, 3.2, 69, 30, 3.2), cloth ?? team, { tone: 0.8 }).paint(shape([[42, 30], [48, 14], [54, 30]], { round: 0.6 }), INK.bronze, { tone: 1 }).paint(ellipse(48, 25, 2.4, 2.8), INK.leaf, { tone: 1.3 });
};
// 백제의 은꽃 관
export const silverFlower = (metal = INK.silver) => (p) => {
  hairline(p, 34);
  p.paint(curve([[28, 30], [30, 12], [41, 0], [56, 0], [66, 12], [68, 30], [48, 26]]), INK.black, { tone: 0.9, detail: strands });
  p.paint(limb(48, 26, 1.4, 48, 2, 1.2), metal, { tone: 1 });
  for (const [x, y] of [[41, 13], [55, 13], [48, 2], [43, 20], [53, 20]]) p.paint(ellipse(x, y, 3, 3.6), metal, { tone: 1.1 });
  p.paint(limb(28, 29, 2.4, 68, 29, 2.4), INK.baekje, { tone: 0.7 });
};
// 금동 투구. 이마에 두 별, 옆에 곱은옥, 꼭대기에 자줏빛 술
export function starHelm(p, team) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 34], [48 + side * 29, 48], [48 + side * 25, 68], [48 + side * 17, 72], [48 + side * 20, 52], [48 + side * 18, 36]]), INK.steel, { tone: side < 0 ? 0.5 : 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[48, 0], [58, -10], [72, -9], [80, 3], [68, 1], [54, 6]]), team, { tone: 0.8, detail: strands });
  p.paint(curve([[23, 36], [25, 17], [38, 5], [58, 5], [71, 17], [73, 36], [48, 31]]), INK.bronze, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.3 : 0.2) });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 16, 30], [48 + side * 20, 14], [48 + side * 33, 1], [48 + side * 34, 14], [48 + side * 25, 31]]), INK.snow, { tone: side < 0 ? 0.9 : 0.5, detail: (x, y) => (Math.floor(x * 0.6 + y) % 4 === 0 ? -1 : 0.2) });
  p.paint(limb(48, 6, 2.6, 48, -4, 1.8), INK.bronze, { tone: 1.1 }).paint(limb(23, 35, 3, 73, 35, 3), INK.steel, { tone: 0.9 });
  for (const x of [41, 55]) p.paint(shape([[x, 13], [x + 2, 18], [x + 6, 19], [x + 2, 22], [x + 3, 27], [x, 24], [x - 3, 27], [x - 2, 22], [x - 6, 19], [x - 2, 18]], { round: 0 }), INK.snow, { tone: 1.2 });
}
// 별빛이 어린 칼
const starSword = (p) => {
  p.paint(limb(10, -2, 3.4, 22, 92, 3.8), INK.steel, { tone: 1.1 }).line(INK.snow, 4, 11, 4, 20, 78).paint(limb(9, 70, 2.8, 30, 67, 2.8), INK.bronze, { tone: 1 });
  for (const [x, y] of [[6, 14], [20, 34], [8, 52]]) p.dot(INK.snow, 4, x - 2, y, 5, 1).dot(INK.snow, 4, x, y - 2, 1, 5);
};
const axe = (p) => p.paint(limb(84, 22, 2, 80, 100, 2), INK.leather, { tone: 0.6 }).paint(curve([[84, 24], [94, 14], [98, 30], [94, 46], [84, 36]]), INK.steel, { tone: 0.8 });
const needle = (p) => p.paint(limb(76, 94, 0.9, 86, 74, 0.9), INK.steel, { tone: 1.2 }).line(INK.rome, 3, 76, 94, 66, 98).line(INK.rome, 3, 66, 98, 60, 90);
export const wand = (p) => { p.paint(limb(84, 100, 1.8, 84, 40, 1.8), INK.leather, { tone: 0.6 }).paint(ellipse(84, 30, 9, 11), INK.bronze, { tone: 0.9 }).paint(ellipse(84, 30, 6, 8), INK.night, { tone: 0.4 }); for (const x of [78, 90]) p.paint(ellipse(x, 40, 2.6, 3.4), INK.bronze, { tone: 1.2 }); };
export const gourd = (p) => p.paint(ellipse(84, 84, 8, 9), INK.leather, { tone: 0.8 }).paint(ellipse(84, 70, 5, 6), INK.leather, { tone: 1 }).paint(limb(84, 64, 1.6, 86, 59, 1.6), INK.leaf, { tone: 0.6 });
// 스님의 맨머리와, 상투도 풀어 헤친 머리
export const shorn = (p) => p.paint(curve([[27, 42], [27, 27], [35, 15], [48, 11], [61, 15], [69, 27], [69, 42], [62, 32], [48, 29], [34, 32]]), INK.pale, { tone: 0.3, edge: false });
export const loose = (ink) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 8, 16], [48 + side * 24, 24], [48 + side * 28, 48], [48 + side * 26, 78], [48 + side * 18, 74], [48 + side * 20, 46]]), ink, { tone: 0.4, detail: strands }); hairline(p, 32, ink); };
// 왜의 옆머리와 각진 투구
const keeled = (metal) => (p, team) => {
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 47, 5, 11), INK.hair, { tone: 0.6, detail: strands }).paint(limb(48 + side * 20, 46, 2, 48 + side * 28, 46, 2), INK.snow, { tone: 0.6 });
  p.paint(curve([[23, 36], [25, 18], [36, 6], [48, 0], [60, 6], [71, 18], [73, 36], [48, 31]]), metal, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.3) % 8 === 0 ? -1.3 : 0.2) });
  p.paint(shape([[44, 34], [48, 0], [52, 34]], { round: 0.2 }), metal, { tone: 1.2 }).paint(limb(23, 35, 2.8, 73, 35, 2.8), team, { tone: 0.9 });
};
// 목 끝까지 올라오는 가락지 머리의 부인
export const noble = (cloth, gold = true) => (p) => { lady(p, cloth); if (gold) for (const [x, y] of [[34, 3], [62, 3], [48, -3]]) p.paint(ellipse(x, y, 2.4, 2.8), INK.bronze, { tone: 1.3 }); };

const T = INK.tan, F = INK.pale;

export const GIMYUSIN = {
  gimyusin: person({ frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 4, lip: 4, under: starSword, wear: both(scaled(INK.steel, INK.silla), jade), hat: starHelm }),
  youngYusin: person({ skin: F, frame: [19, 72, 9], brow: 1, open: 5, thick: 3, nose: 12, under: starSword, wear: jacket(null, INK.snow), hat: flowerBoy(INK.rome) }),
  // ---- 신라의 장수들
  gimseohyeon: person({ frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 10, lip: 6, hair: INK.silver, under: sword, wear: plate(INK.iron), hat: iron(INK.iron), over: wrinkles }),
  yongchun: person({ skin: F, frame: [20, 74, 11], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 7, lip: 5, under: spear, wear: scaled(INK.bronze, INK.cream), hat: winged() }),
  immalli: person({ skin: T, frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 8, lip: 6, hair: INK.silver, wear: plate(INK.steel), hat: strap(INK.steel) }),
  baengnyong: person({ frame: [19, 74, 9], brow: 1, open: 3, thick: 2, nose: 13, chin: 6, lip: 3, under: bow, wear: scaled(INK.snow, INK.silla), hat: winged(INK.snow, INK.steel) }),
  daein: person({ skin: T, frame: [22, 74, 13], brow: 0.6, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 4, under: spear, wear: plate(INK.leather), hat: iron(INK.bronze, INK.rome) }),
  heumsun: person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 3, lip: 3, under: spear, wear: scaled(INK.iron, INK.silla), hat: wing(INK.bronze) }),
  cheonjon: person({ frame: [19, 74, 9], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: 5, lip: 4, under: bow, wear: scaled(INK.leather, INK.leaf), hat: iron(INK.steel, INK.leaf) }),
  jukji: person({ skin: F, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 8, lip: 5, under: sword, wear: plate(INK.bamboo), hat: winged(INK.bamboo) }),
  jinchun: person({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 2, lip: 3, under: spear, wear: scaled(INK.steel), hat: spiked(INK.steel, INK.rome, INK.cream), over: scarred(34, 48) }),
  alcheon: person({ skin: T, frame: [24, 78, 14], brow: 0.8, open: 3, thick: 4, mouth: 'calm', nose: 14, chin: 14, lip: 8, hair: INK.snow, under: sword, wear: mirror(INK.iron, INK.bronze), hat: wing(INK.iron, INK.snow), over: wrinkles }),
  milbon: person({ skin: F, frame: [20, 74, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 13, under: wand, wear: (p) => monk(p, INK.silla), hat: shorn }),
  gimchunchu: person({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 7, lip: 4, under: scroll, wear: jacket(INK.silla, INK.bronze), hat: winged(INK.silla) }),
  muryeol: person({ skin: F, frame: [21, 75, 11], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, hair: INK.silver, wear: both(jacket(INK.silla, INK.bronze), jade), hat: goldCrown(true) }),
  binyeongja: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 13, chin: 6, lip: 5, under: spear, wear: scaled(INK.black, INK.rome), hat: iron(INK.black, INK.snow) }),
  geojin: person({ skin: F, frame: [18, 71, 8], brow: 1.6, open: 6, thick: 3, mouth: 'frown', nose: 11, under: spear, wear: scaled(INK.leather, INK.rome), hat: banded(INK.rome) }),
  hapjeol: person({ skin: INK.umber, frame: [22, 73, 14], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 2, under: spear, wear: jacket(INK.leather, INK.sand), hat: banded(INK.cream) }),
  pumil: person({ frame: [22, 76, 12], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 5, lip: 5, under: sword, wear: mirror(INK.steel, INK.bronze), hat: strap(INK.iron) }),
  gwanchang: person({ skin: F, frame: [18, 70, 7], brow: 1, open: 6, thick: 2, mouth: 'smile', nose: 10, under: spear, wear: scaled(INK.snow, INK.rome), hat: flowerBoy() }),
  bangul: person({ skin: F, frame: [19, 72, 9], brow: 1.8, open: 5, thick: 3, mouth: 'calm', nose: 12, under: spear, wear: scaled(INK.steel, INK.leaf), hat: flowerBoy(INK.leaf) }),
  inmun: person({ skin: F, frame: [19, 74, 9], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 5, lip: 3, under: scroll, wear: jacket(INK.tang, INK.cream), hat: black(INK.bronze) }),
  yangdo: person({ frame: [21, 73, 12], brow: -0.6, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 2, lip: 3, under: gourd, wear: jacket(INK.leaf, INK.cream), hat: winged(INK.leaf, INK.steel) }),
  munyeong: person({ skin: T, frame: [20, 74, 11], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 3, under: spear, wear: scaled(INK.iron), hat: iron(INK.iron, INK.cream) }),
  beopmin: person({ skin: F, frame: [19, 73, 9], brow: 1.4, open: 5, thick: 3, mouth: 'frown', nose: 13, lip: 2, under: bow, wear: both(scaled(INK.bronze, INK.silla), jade), hat: goldCrown(false) }),
  munmu: person({ frame: [20, 74, 10], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 7, lip: 4, under: bow, wear: both(scaled(INK.bronze, INK.water), jade), hat: goldCrown(true) }),
  yeolgi: person({ skin: T, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, lip: 2, under: both(bow, sword), wear: scaled(INK.leather, INK.snow), hat: spiked(INK.iron, null, INK.snow), over: scarred(60, 48) }),
  wonhyo: person({ skin: T, frame: [22, 73, 14], brow: -0.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 1, under: gourd, wear: (p) => monk(p, INK.leather), hat: shorn }),
  wonsul: person({ skin: F, frame: [19, 73, 9], brow: -1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 1, under: sword, wear: scaled(INK.stone, INK.silla), hat: loose(INK.hair) }),
  // ---- 신라의 궁궐과 마을
  manmyeong: person({ skin: F, frame: [19, 71, 8], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 11, lash: true, wear: both(jacket(INK.leaf, INK.cream), jade), hat: noble(INK.leaf) }),
  cheongwan: person({ skin: F, frame: [18, 70, 7], brow: -0.8, open: 5, thick: 1, mouth: 'calm', nose: 10, lash: true, wear: jacket(INK.dawn, INK.cream), hat: noble(INK.dawn, false) }),
  munhui: person({ skin: F, frame: [18, 70, 7], brow: 0.2, open: 6, thick: 1, mouth: 'smile', nose: 10, lash: true, under: needle, wear: jacket(INK.rome, INK.cream), hat: noble(INK.rome) }),
  nanseung: person({ skin: T, frame: [20, 77, 10], brow: -0.2, open: 2, thick: 4, mouth: 'calm', nose: 14, chin: 22, lip: 10, hair: INK.snow, wear: jacket(INK.sand, INK.leather), hat: loose(INK.snow), over: wrinkles }),
  jukjuk: person({ skin: T, frame: [21, 75, 12], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 3, under: sword, wear: scaled(INK.bamboo, INK.leaf), hat: banded(INK.bamboo), over: scarred(33, 47) }),
  seondeok: person({ skin: F, frame: [20, 72, 9], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: both(jacket(INK.silla, INK.cream), jade), hat: both((p) => lady(p, INK.silla), goldCrown(true)) }),
  jindeok: person({ skin: F, frame: [19, 73, 8], brow: 0.6, open: 5, thick: 2, mouth: 'calm', nose: 12, lash: true, wear: both(jacket(INK.water, INK.cream), jade), hat: both((p) => lady(p, INK.water), goldCrown(false)) }),
  ongunhae: person({ frame: [20, 73, 11], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 4, wear: jacket(INK.silla, INK.snow), hat: (p) => { hairline(p, 34); p.paint(shape([[31, 28], [29, 0], [38, -12], [58, -12], [67, 0], [65, 28]], { round: 0.4 }), INK.black, { tone: 1, detail: strands }).paint(limb(29, 28, 2.8, 67, 28, 2.8), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 14, 4, 5), INK.bronze, { tone: 1 }); } }),
  jomigap: person({ skin: T, frame: [20, 73, 11], brow: -1, open: 5, thick: 3, mouth: 'calm', nose: 12, beard: 1, lip: 2, wear: jacket(INK.stone, INK.sand), hat: banded(INK.sand) }),
  // ---- 비담의 난
  bidam: person({ frame: [22, 76, 12], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 14, chin: 9, lip: 6, under: sword, wear: mirror(INK.bronze, INK.steel), hat: winged() }),
  yeomjong: person({ skin: F, frame: [19, 75, 9], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 13, chin: 4, lip: 4, under: spear, wear: scaled(INK.iron), hat: iron(INK.iron) }),
  // ---- 백제 사람들
  gahyeLord: person({ skin: T, frame: [23, 74, 14], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 4, under: spear, wear: plate(INK.leather), hat: strap(INK.leather) }),
  yunchung: person({ frame: [21, 75, 12], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 14, chin: 7, lip: 5, under: spear, wear: scaled(INK.iron, INK.baekje), hat: blaze(INK.iron, INK.bronze), over: scarred(34, 47) }),
  uijik: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 4, lip: 3, under: spear, wear: plate(INK.steel), hat: wing(INK.steel) }),
  daeryangLord: person({ frame: [24, 75, 15], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 7, lip: 6, under: sword, wear: plate(INK.iron), hat: iron(INK.bronze) }),
  baekjeCaptain: person({ skin: T, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 3, under: spear, wear: scaled(INK.steel), hat: iron(INK.steel, INK.rome) }),
  akseongLord: person({ frame: [21, 77, 11], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 12, lip: 7, hair: INK.silver, under: spear, wear: mirror(INK.leather, INK.steel), hat: strap(INK.black), over: wrinkles }),
  jinryeCastle: person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: 6, lip: 5, wear: plate(INK.black), hat: blaze(INK.steel, INK.snow) }),
  eunsang: person({ frame: [20, 75, 10], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 8, lip: 6, under: sword, wear: scaled(INK.silver, INK.baekje), hat: both(silverFlower()) }),
  jeongjung: person({ skin: F, frame: [20, 73, 11], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, under: spear, wear: scaled(INK.bronze), hat: iron(INK.leather, INK.snow) }),
  jagyeon: person({ skin: INK.umber, frame: [23, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 8, lip: 4, under: axe, wear: plate(INK.iron), hat: strap(INK.iron, INK.rome) }),
  dobicheonLord: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'calm', nose: 13, beard: 3, lip: 5, hair: INK.silver, under: sword, wear: plate(INK.water), hat: iron(INK.steel, INK.water) }),
  gyebaek: person({ frame: [22, 77, 12], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 14, chin: 8, lip: 5, under: spear, wear: both(mirror(INK.black, INK.silver)), hat: wing(INK.black, INK.baekje, INK.silver) }),
  chungsang: person({ skin: F, frame: [22, 75, 12], brow: -0.2, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 9, lip: 5, wear: scaled(INK.leather, INK.baekje), hat: silverFlower(INK.bronze) }),
  sangyeong: person({ frame: [19, 74, 9], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 13, chin: 5, lip: 4, under: bow, wear: scaled(INK.steel, INK.black), hat: silverFlower() }),
  buyeotae: person({ skin: F, frame: [20, 74, 11], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 3, lip: 3, under: sword, wear: jacket(INK.baekje, INK.bronze), hat: blaze(INK.bronze, INK.rome) }),
  sabiGeneral: person({ skin: T, frame: [23, 75, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 6, lip: 5, under: spear, wear: plate(INK.black), hat: strap(INK.black, INK.baekje) }),
  imja: person({ skin: F, frame: [23, 75, 14], brow: 0, open: 2, thick: 3, mouth: 'calm', nose: 13, chin: 9, lip: 6, wear: jacket(INK.baekje, INK.black), hat: silverFlower() }),
  ongsanLord: person({ skin: INK.umber, frame: [22, 74, 13], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 7, lip: 3, under: spear, wear: scaled(INK.leather), hat: banded() }),
  jisusin: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 9, lip: 5, under: sword, wear: plate(INK.iron), hat: banded(INK.baekje), over: scarred(58, 48) }),
  chungseung: person({ skin: F, frame: [21, 74, 12], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 8, lip: 4, under: sword, wear: scaled(INK.bronze, INK.baekje), hat: silverFlower(INK.bronze) }),
  chungji: person({ skin: F, frame: [19, 73, 9], brow: 1.2, open: 5, thick: 3, nose: 12, lip: 2, under: spear, wear: scaled(INK.steel, INK.cream), hat: blaze(INK.steel, INK.bronze) }),
  // ---- 고구려와 당, 왜
  nangbiLord: person({ skin: T, frame: [23, 76, 14], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 6, lip: 6, under: spear, wear: plate(INK.black), hat: strap(INK.black, INK.rome) }),
  nangbiCaptain: person({ skin: T, frame: [20, 73, 11], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 3, under: spear, wear: scaled(INK.iron, INK.rome), hat: spiked(INK.iron, INK.snow, INK.leather) }),
  baekseok: person({ skin: F, frame: [19, 74, 8], brow: 0.8, open: 2, thick: 2, mouth: 'smile', nose: 13, lip: 1, wear: jacket(INK.stone, INK.black), hat: (p) => topknot(p) }),
  bojang: person({ skin: F, frame: [21, 74, 11], brow: 0, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 8, lip: 5, wear: jacket(INK.goguryeo, INK.bronze), hat: (p) => { hairline(p, 34); p.paint(shape([[30, 28], [29, 6], [40, -5], [57, -5], [67, 6], [66, 28]], { round: 0.6 }), INK.snow, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.2) }).paint(limb(28, 28, 3, 68, 28, 3), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 14, 5, 6), INK.bronze, { tone: 1 }); } }),
  seondohae: person({ frame: [23, 74, 14], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 7, under: gourd, wear: jacket(INK.water, INK.black), hat: (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 13, 20], [48 + side * 20, 3], [48 + side * 31, -8], [48 + side * 31, 5], [48 + side * 21, 24]]), INK.bronze, { tone: 0.7, detail: strands }); hairline(p, 35); p.paint(curve([[28, 31], [34, 14], [44, 1], [52, 1], [62, 14], [68, 31], [48, 26]]), INK.water, { tone: 0.5 }).paint(limb(28, 30, 2.4, 68, 30, 2.4), INK.bronze, { tone: 0.8 }); } }),
  ihyeonCaptain: person({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 6, lip: 5, hair: INK.silver, under: spear, wear: scaled(INK.steel, INK.hide), hat: spiked(INK.steel, null, INK.hide) }),
  noeeumsin: person({ skin: T, frame: [22, 77, 12], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 7, under: sword, wear: both(mirror(INK.iron, INK.goguryeo)), hat: wing(INK.iron, INK.rome) }),
  adalhye: person({ skin: INK.umber, frame: [20, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 3, under: bow, wear: scaled(INK.leather, INK.snow), hat: (p) => { braids(p, INK.goguryeo); headband(p, INK.goguryeo); } }),
  sojeongbang: person({ frame: [22, 77, 12], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, chin: 13, lip: 7, hair: INK.silver, under: sword, wear: mirror(INK.bronze, INK.steel), hat: wing(INK.bronze), over: wrinkles }),
  iohara: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: 3, lip: 4, under: spear, wear: plate(INK.iron), hat: keeled(INK.steel) }),
};
