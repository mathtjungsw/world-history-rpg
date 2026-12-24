import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { helm, lady, person, topknot } from './portraits-goryeo.js';
import { monk } from './portraits-joseon.js';
import { braids, deel, flaps, lamellar, spike } from './portraits-mongol.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { flame, headband, oar } from './portraits-wanggeon.js';
import { armor, furCoat, hairline, robe, strands } from './portrait-parts.js';

// 광개토대왕 편에서 처음 나오는 인물. 생김새는 모두 게임용 각색이다. 고구려 옷과 모자는 고분 벽화를 떠올려 그렸다.
const plate = (metal) => (p, team) => armor(p, team, metal);
const scaled = (metal, collar = INK.leather) => (p, team) => lamellar(p, team, metal, collar);
const fur = (coat) => (p, team) => furCoat(p, coat ?? team);
const tribal = (coat, trim = INK.bronze, collar = INK.hide) => (p, team) => deel(p, coat ?? team, trim, collar);
const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
const wing = (metal, plume, trim) => (p, team) => wingHelm(p, metal, plume ?? team, trim);
const strap = (metal, plume) => (p, team) => strapHelm(p, metal, plume ?? team);
const blaze = (metal, trim) => (p) => flame(p, metal, trim);
const spiked = (metal, plume, trim) => (p, team) => spike(p, metal, plume ?? team, trim);
const flapped = (crown, trim) => (p, team) => flaps(p, crown ?? team, trim);
const banded = (cloth, hair) => (p, team) => headband(p, cloth ?? team, hair);
export const black = (band) => (p) => putou(p, INK.black, band);
const both = (...list) => (p, team, skin) => list.forEach((draw) => draw(p, team, skin));

// 깃과 소매에 다른 빛의 천을 댄 고구려 저고리
export const jacket = (cloth, trim = INK.black, dots = false) => (p, team) => {
  robe(p, cloth ?? team);
  if (dots) for (const [x, y] of [[20, 90], [28, 97], [34, 87], [62, 87], [68, 97], [76, 90], [44, 99], [54, 95]]) p.paint(ellipse(x, y, 1.8, 1.8), trim, { tone: 0.8 });
  p.paint(curve([[33, 70], [40, 73], [60, 98], [58, 104], [50, 104], [30, 76]]), trim, { tone: 0.5 }).paint(curve([[63, 70], [56, 73], [42, 90], [46, 96], [66, 76]]), trim, { tone: 0.2 });
};
// 절풍에 꽂은 깃. 신분이 높으면 금으로 만든 깃을 세운다.
export const plumes = (cloth, plume = INK.snow, trim = INK.bronze) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 13, 20], [48 + side * 20, 3], [48 + side * 31, -8], [48 + side * 31, 5], [48 + side * 21, 24]]), plume, { tone: side < 0 ? 0.7 : 0.3, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  hairline(p, 35);
  p.paint(curve([[28, 31], [34, 14], [44, 1], [52, 1], [62, 14], [68, 31], [48, 26]]), cloth ?? team, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1 ? -1.4 : 0.1) });
  p.paint(limb(28, 30, 2.4, 68, 30, 2.4), trim, { tone: 0.8 });
};
// 고구려 왕의 흰 비단 관
export function whiteCrown(p) {
  hairline(p, 34);
  p.paint(shape([[30, 28], [29, 6], [40, -5], [57, -5], [67, 6], [66, 28]], { round: 0.6 }), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.2) });
  p.paint(limb(28, 28, 3, 68, 28, 3), INK.bronze, { tone: 0.9 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 4, 22], [48 + side * 9, 10], [48 + side * 16, 4], [48 + side * 15, 16], [48 + side * 9, 24]]), INK.bronze, { tone: 1 });
  p.paint(ellipse(48, 17, 3.4, 4.6), INK.rome, { tone: 0.9 });
}
// 백제 왕의 검은 비단 관과 금꽃
function flowerCrown(p) {
  hairline(p, 34);
  p.paint(curve([[28, 30], [29, 10], [40, -3], [57, -3], [67, 10], [68, 30], [48, 26]]), INK.black, { tone: 0.9, detail: strands });
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 14, 28], [48 + side * 18, 12], [48 + side * 15, -2], [48 + side * 25, -10], [48 + side * 27, 4], [48 + side * 24, 20], [48 + side * 20, 29]], { round: 0.7 }), INK.bronze, { tone: side < 0 ? 1.1 : 0.7, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -1 : 0.4) });
    p.paint(ellipse(48 + side * 21, 3, 1.8, 2.2), INK.rome, { tone: 1 });
  }
  p.paint(limb(28, 29, 2.6, 68, 29, 2.6), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 15, 3.6, 4.6), INK.bronze, { tone: 1.1 });
}
// 금동으로 빚은 가야의 관
function gayaCrown(p) {
  hairline(p, 34);
  p.paint(curve([[41, 28], [38, 12], [42, 0], [48, -8], [54, 0], [58, 12], [55, 28]]), INK.bronze, { tone: 1, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 ? 0.2 : -1.1) });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 13, 27], [48 + side * 16, 16], [48 + side * 25, 10], [48 + side * 23, 20], [48 + side * 19, 28]]), INK.bronze, { tone: 0.7 });
  p.paint(limb(25, 30, 3.2, 71, 30, 3.2), INK.bronze, { tone: 0.8 });
  for (const x of [32, 42, 54, 64]) p.paint(ellipse(x, 30, 1.7, 1.8), INK.leaf, { tone: 1.4 });
}
// 양쪽 귀에서 머리를 묶고, 앞이 각진 쇠투구를 쓴 왜의 장수
const looped = (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 46, 5, 9), INK.hair, { tone: 0.6, detail: strands }).paint(limb(48 + side * 20, 46, 2, 48 + side * 28, 46, 2), INK.snow, { tone: 0.6 }).paint(ellipse(48 + side * 24, 59, 4.4, 6), INK.hair, { tone: 0.3, detail: strands }); };
const keeled = (metal, feather) => (p, team) => {
  looped(p);
  p.paint(curve([[23, 36], [25, 18], [36, 6], [48, 0], [60, 6], [71, 18], [73, 36], [48, 31]]), metal, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.3) % 8 === 0 ? -1.3 : 0.2) });
  p.paint(shape([[44, 34], [48, 0], [52, 34]], { round: 0.2 }), metal, { tone: 1.2 }).paint(limb(23, 35, 2.8, 73, 35, 2.8), metal, { tone: 0.9 });
  if (feather) for (const side of [-0.5, 0, 0.5]) p.paint(curve([[47, 4], [48 + side * 16, -8], [48 + side * 30, -16], [48 + side * 24, -4], [50, 6]]), feather === true ? team : feather, { tone: 0.6 + side, detail: strands });
};
const looseLoops = (cloth) => (p, team) => { looped(p); headband(p, cloth ?? team); };
// 선비 사람의 걸음 따라 흔들리는 금 나뭇잎 관
const leafCap = (p) => {
  flaps(p, INK.black, INK.hide);
  p.paint(limb(48, 14, 1.8, 48, -6, 1.4), INK.bronze, { tone: 1 });
  for (const [x, y] of [[38, 0], [58, 0], [41, -7], [55, -7], [48, -11], [35, 8], [61, 8]]) p.line(INK.bronze, 3, 48, 8, x, y).paint(ellipse(x, y, 2.6, 3), INK.bronze, { tone: 1.3 });
};
// 스님의 맨머리
const shorn = (p) => p.paint(curve([[27, 42], [27, 27], [35, 15], [48, 11], [61, 15], [69, 27], [69, 42], [62, 32], [48, 29], [34, 32]]), INK.pale, { tone: 0.3, edge: false });
const chisel = (p) => p.paint(limb(80, 98, 3, 88, 62, 2.4), INK.steel, { tone: 0.6 }).paint(limb(78, 58, 4.6, 94, 64, 4.6), INK.leather, { tone: 0.6 });
export const quiver = (p) => { p.paint(limb(14, 92, 6, 22, 62, 6), INK.leather, { tone: 0.4 }); for (const [x, y] of [[17, 44], [23, 41], [29, 45]]) p.line(INK.leather, 3, 22, 62, x, y).paint(ellipse(x, y, 2.4, 5), INK.snow, { tone: 0.8 }); };
// 가슴에 단 세 발 까마귀 금장식
const crow = (p) => {
  p.paint(ellipse(48, 89, 8.4, 8.4), INK.bronze, { tone: 1 }).paint(ellipse(48, 89, 6.4, 6.4), INK.rome, { tone: 0.8 });
  p.paint(curve([[42, 85], [48, 88], [54, 85], [51, 91], [48, 93], [45, 91]]), INK.black, { tone: 0.2, edge: false });
  for (const dx of [-2, 0, 2]) p.line(INK.black, 1, 48 + dx * 0.5, 92, 48 + dx, 95);
};
// 금동 투구. 앞에 불꽃 세 갈래와 해를 세우고 양쪽에 금 깃을 꽂는다.
export function sunHelm(p, team) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 18], [48 + side * 24, 2], [48 + side * 35, -9], [48 + side * 35, 6], [48 + side * 24, 24]]), INK.snow, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 34], [48 + side * 29, 48], [48 + side * 25, 66], [48 + side * 17, 70], [48 + side * 20, 52], [48 + side * 18, 36]]), INK.bronze, { tone: side < 0 ? 0.3 : -0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(limb(48, 8, 2, 48, -4, 1.6), INK.bronze, { tone: 1 }).paint(curve([[48, -4], [40, -10], [30, -8], [24, 2], [34, -1], [44, 3]]), team, { tone: 0.8, detail: strands });
  p.paint(curve([[23, 36], [25, 18], [38, 6], [58, 6], [71, 18], [73, 36], [48, 32]]), INK.steel, { tone: 0.7, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.3 : 0.2) });
  for (const [x, top, tip] of [[37, 10, 32], [59, 10, 64], [48, 2, 48]]) p.paint(curve([[x - 5, 34], [x - 6, 22], [tip, top], [x + 6, 22], [x + 5, 34]]), INK.bronze, { tone: x === 48 ? 1.2 : 0.8 });
  p.paint(limb(23, 35, 2.8, 73, 35, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 24, 3.8, 4.2), INK.rome, { tone: 1 });
}

const T = INK.tan, F = INK.pale;

export const GWANGGAETO = {
  gwanggaeto: person({ frame: [20, 74, 11], brow: 1, open: 5, thick: 3, nose: 13, chin: 5, lip: 4, under: both(bow, quiver), wear: both(scaled(INK.bronze, INK.rome), crow), hat: sunHelm }),
  damdeok: person({ skin: F, frame: [18, 71, 8], brow: 0.8, open: 6, thick: 3, mouth: 'smile', nose: 11, under: both(bow, quiver), wear: jacket(null, INK.black, true), hat: plumes(INK.black, INK.snow) }),
  // ---- 고구려 사람들
  modulu: person({ skin: T, frame: [20, 74, 11], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 6, lip: 4, under: both(bow, quiver), wear: scaled(INK.leather, INK.snow), hat: plumes(INK.leather) }),
  yeommo: person({ skin: T, frame: [23, 76, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 6, lip: 5, hair: INK.silver, under: sword, wear: plate(INK.steel), hat: strap(INK.steel) }),
  galno: person({ skin: T, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 2, lip: 3, under: spear, wear: both(scaled(INK.iron)), hat: spiked(INK.iron, INK.rome, INK.leather), over: scarred(34, 48) }),
  maenggwang: person({ frame: [23, 76, 15], brow: 2, open: 4, thick: 4, nose: 13, beard: 4, lip: 4, under: spear, wear: plate(INK.black), hat: strap(INK.black, INK.snow) }),
  jinjasa: person({ skin: F, frame: [20, 76, 11], brow: 0, open: 3, thick: 2, mouth: 'calm', nose: 14, chin: 14, lip: 7, hair: INK.snow, under: (p) => p.paint(limb(82, 100, 1.8, 84, 66, 1.8), INK.leather).paint(curve([[84, 70], [74, 62], [72, 46], [84, 36], [96, 46], [94, 62]]), INK.black, { tone: 1.2, detail: strands }), wear: jacket(INK.leather, INK.black), hat: black(INK.snow), over: wrinkles }),
  goik: person({ skin: F, frame: [21, 74, 11], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 9, lip: 5, under: scroll, wear: jacket(INK.leaf, INK.cream), hat: plumes(INK.leaf, INK.bronze) }),
  damsi: person({ skin: F, frame: [20, 73, 12], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 12, wear: (p) => monk(p, INK.dawn), hat: shorn }),
  georyeon: person({ skin: F, frame: [18, 71, 8], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 12, under: scroll, wear: jacket(INK.snow, INK.goguryeo, true), hat: plumes(INK.goguryeo, INK.bronze) }),
  gogugyang: person({ frame: [21, 75, 11], brow: 0.4, open: 3, thick: 3, nose: 13, chin: 11, lip: 6, hair: INK.silver, wear: jacket(null, INK.bronze, true), hat: whiteCrown, over: wrinkles }),
  stoneMason: person({ skin: T, frame: [22, 74, 13], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 3, under: chisel, wear: jacket(INK.sand, INK.leather), hat: banded(INK.cream) }),
  // ---- 신라 사람들
  silseong: person({ frame: [19, 75, 9], brow: 0.8, open: 4, thick: 2, mouth: 'calm', nose: 14, lip: 1, under: bow, wear: scaled(INK.steel, INK.silla), hat: plumes(INK.silla, INK.bronze) }),
  sillaEnvoy: person({ skin: F, frame: [20, 73, 10], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 12, chin: 7, lip: 4, under: scroll, wear: jacket(null, INK.cream), hat: plumes(null, INK.snow) }),
  bokho: person({ skin: F, frame: [18, 71, 8], brow: -0.4, open: 5, thick: 2, nose: 11, wear: jacket(INK.cream, INK.silla), hat: (p) => topknot(p) }),
  // ---- 백제 사람들
  seokhyeonLord: person({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 12, beard: 3, lip: 3, under: spear, wear: plate(INK.leather), hat: iron(INK.iron) }),
  gwanmiLord: person({ frame: [21, 76, 12], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 13, chin: 8, lip: 5, under: sword, wear: mirror(INK.iron, INK.steel), hat: wing(INK.iron) }),
  jingamo: person({ skin: T, frame: [21, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 8, lip: 6, hair: INK.silver, under: spear, wear: scaled(INK.steel), hat: blaze(INK.steel, INK.bronze) }),
  jinmu: person({ frame: [21, 76, 11], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 10, lip: 6, under: sword, wear: both(mirror(INK.black, INK.bronze)), hat: blaze(INK.black, INK.baekje) }),
  sadu: person({ skin: T, frame: [20, 73, 10], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 3, under: both(bow, quiver), wear: scaled(INK.leather, INK.baekje), hat: iron(INK.bronze, INK.snow) }),
  baekjeAdmiral: person({ skin: T, frame: [22, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 4, under: oar, wear: scaled(INK.iron, INK.water), hat: banded() }),
  adanLord: person({ frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 5, lip: 4, under: spear, wear: plate(INK.steel), hat: strap(INK.steel) }),
  asin: person({ frame: [20, 75, 10], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 14, chin: 7, lip: 5, under: sword, wear: jacket(INK.silla, INK.bronze), hat: flowerCrown }),
  wangjeHong: person({ skin: F, frame: [19, 73, 9], brow: 0.8, open: 5, thick: 3, nose: 13, lip: 3, under: spear, wear: scaled(INK.bronze, INK.silla), hat: wing(INK.bronze) }),
  jinsa: person({ skin: F, frame: [23, 75, 15], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 6, lip: 5, under: bow, wear: jacket(INK.silla, INK.cream), hat: flowerCrown }),
  jeonji: person({ skin: F, frame: [18, 70, 8], brow: -0.8, open: 6, thick: 2, mouth: 'frown', nose: 11, wear: jacket(null, INK.cream), hat: black(INK.bronze) }),
  // ---- 거란과 비려
  khitanChief: person({ skin: T, frame: [23, 74, 14], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 11, beard: 3, lip: 7, under: bow, wear: tribal(null, INK.rome), hat: (p) => { braids(p, INK.rome); flaps(p, INK.leather, INK.hide); } }),
  piryeoChief: person({ skin: INK.umber, frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 7, lip: 6, under: spear, wear: fur(INK.hide), hat: flapped(INK.tribe, INK.snow), over: scarred(58, 48) }),
  // ---- 왜와 가야
  waeLord: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 4, under: sword, wear: plate(INK.iron), hat: keeled(INK.iron, true) }),
  waeVanguard: person({ skin: T, frame: [20, 73, 11], brow: 2.2, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 2, under: spear, wear: plate(INK.black), hat: keeled(INK.black), over: scarred(33, 48) }),
  waeAdmiral: person({ skin: INK.umber, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 5, lip: 4, hair: INK.hair, under: oar, wear: jacket(null, INK.cream), hat: looseLoops(INK.snow) }),
  isipum: person({ frame: [20, 76, 10], brow: 0.6, open: 3, thick: 3, nose: 14, chin: 12, lip: 6, hair: INK.silver, under: spear, wear: plate(INK.iron), hat: gayaCrown }),
  // ---- 동부여
  buyeoKing: person({ frame: [22, 76, 12], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 9, lip: 6, hair: INK.silver, under: sword, wear: fur(), hat: (p) => { flaps(p, INK.snow, INK.black); p.paint(ellipse(48, 14, 5, 6), INK.bronze, { tone: 1 }).paint(ellipse(48, 14, 2.4, 3), INK.buyeo, { tone: 1 }); } }),
  buyeoCaptain: person({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 5, lip: 4, under: bow, wear: both(scaled(INK.steel, INK.snow)), hat: spiked(INK.steel, null, INK.snow) }),
  // ---- 후연과 북연
  mosung: person({ skin: F, frame: [20, 74, 10], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 6, lip: 4, under: sword, wear: scaled(INK.black, INK.hide), hat: iron(INK.black, INK.rome) }),
  mohui: person({ skin: F, frame: [19, 72, 9], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 12, lip: 2, wear: tribal(INK.night, INK.bronze, INK.hide), hat: leafCap }),
  buhunyeong: person({ skin: F, frame: [18, 70, 7], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: jacket(INK.rome, INK.bronze), hat: (p) => { lady(p, INK.rome); for (const [x, y] of [[36, 2], [60, 2], [48, -2]]) p.paint(ellipse(x, y, 2.6, 3), INK.bronze, { tone: 1.3 }); } }),
  gounKing: person({ frame: [21, 76, 11], brow: -0.4, open: 3, thick: 3, nose: 14, chin: 9, lip: 5, wear: jacket(INK.yan, INK.black), hat: black(INK.bronze) }),
};
