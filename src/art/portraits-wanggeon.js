import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { HAT } from './portraits-chuhan.js';
import { bokdu, brim, helm, lady, person, topknot, wrapCap } from './portraits-goryeo.js';
import { monk, studded } from './portraits-joseon.js';
import { braids, deel, flaps, lamellar, spike } from './portraits-mongol.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { armor, furCoat, hairline, robe, strands } from './portrait-parts.js';

// 왕건 편의 인물. 왕건의 넓은 얼굴(『고려사』 총서의 "용의 얼굴에 턱이 넓었다")과 궁예의 먼 한쪽 눈,
// 금빛 관(『삼국사기』) 말고는 거의 모두 게임용 각색이다.

// ---- 모자와 투구

// 후백제 장수의 투구. 쇠모자 위로 불꽃 같은 금장식이 솟는다.
export function flame(p, metal, trim = INK.bronze) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 33], [48 + side * 31, 44], [48 + side * 31, 66], [48 + side * 22, 72], [48 + side * 21, 52]]), metal, { tone: side < 0 ? 0.4 : 0, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.1 : 0.2) });
  for (const [x, tip, top, tone] of [[34, 22, -2, 0.3], [62, 74, -2, 0.4], [48, 48, -10, 0.9]]) p.paint(curve([[x - 6, 16], [x - 8, 5], [tip, top], [x + 7, 4], [x + 6, 16]]), trim, { tone });
  p.paint(curve([[23, 36], [25, 20], [36, 11], [60, 11], [71, 20], [73, 36], [48, 32]]), metal, { tone: 0.6, detail: (x) => (Math.floor(x) % 10 === 0 ? -1.2 : 0.2) });
  p.paint(limb(22, 35, 3, 74, 35, 3), trim, { tone: 0.6 });
}
// 이마에 천을 질끈 맨 머리
export function headband(p, cloth, hair = INK.hair) {
  hairline(p, 33, hair);
  p.paint(curve([[24, 36], [23, 20], [34, 8], [48, 4], [62, 8], [73, 20], [72, 36], [62, 26], [48, 23], [34, 26]]), hair, { tone: 0.4, detail: strands });
  p.paint(limb(24, 31, 3.4, 72, 31, 3.4), cloth, { tone: 0.6 }).paint(curve([[71, 29], [84, 32], [92, 44], [83, 42], [73, 36]]), cloth, { tone: 0.2 });
}
// 금실로 짠 관
function goldCap(p, jewel) {
  hairline(p, 34);
  p.paint(curve([[25, 34], [28, 14], [40, 0], [56, 0], [68, 14], [71, 34], [48, 28]]), INK.bronze, { tone: 0.7, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -1 : 0.5) });
  p.paint(limb(24, 33, 3, 72, 33, 3), INK.bronze, { tone: 1 }).paint(ellipse(48, 22, 5, 6), jewel, { tone: 0.9 });
}
// 출 자 모양 금관을 떠올린 신라 임금의 관
function sillaCrown(p) {
  hairline(p, 35);
  for (const [x, top] of [[33, 2], [48, -6], [63, 2]]) {
    p.paint(limb(x, 28, 1.8, x, top, 1.6), INK.bronze, { tone: 1 });
    for (const y of [top + 6, top + 14]) p.paint(limb(x - 6, y - 4, 1.3, x - 6, y, 1.3), INK.bronze, { tone: 0.9 }).paint(limb(x - 6, y, 1.3, x + 6, y, 1.3), INK.bronze, { tone: 0.9 }).paint(limb(x + 6, y - 4, 1.3, x + 6, y, 1.3), INK.bronze, { tone: 0.7 });
    p.paint(ellipse(x, top, 2.4, 2.8), INK.leaf, { tone: 1.4 });
  }
  p.paint(limb(24, 31, 3.4, 72, 31, 3.4), INK.bronze, { tone: 0.8 });
  for (const x of [32, 40, 56, 64]) p.paint(ellipse(x, 31, 1.8, 2), INK.leaf, { tone: 1.4 });
}

const plate = (metal) => (p, team) => armor(p, team, metal);
const scaled = (metal, collar = INK.leather) => (p, team) => lamellar(p, team, metal, collar);
const nails = (coat, trim) => (p, team) => studded(p, coat ?? team, trim);
const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
const fur = (coat) => (p, team) => furCoat(p, coat ?? team);
const tribal = (trim, collar = INK.hide) => (p, team) => deel(p, team, trim ?? INK.bronze, collar);
const habit = (cloth) => (p) => monk(p, cloth);
const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
const wing = (metal, plume, trim) => (p, team) => wingHelm(p, metal, plume ?? team, trim);
const strap = (metal, plume) => (p, team) => strapHelm(p, metal, plume ?? team);
const blaze = (metal, trim) => (p) => flame(p, metal, trim);
const spiked = (metal, plume, trim) => (p, team) => spike(p, metal, plume ?? team, trim);
const flapped = (crown, trim) => (p, team) => flaps(p, crown ?? team, trim);
const wrapped = (cloth) => (p, team) => wrapCap(p, cloth ?? team);
const banded = (cloth, hair) => (p, team) => headband(p, cloth ?? team, hair);
const worn = (name, metal = INK.iron) => (p, team) => HAT[name](p, team, metal, INK.hair);
const black = (band) => (p) => putou(p, INK.black, band);
const hatted = (crown, bead) => (p, team) => brim(p, crown ?? team, bead);
const bald = () => {};
const wraps = (ink) => (p) => topknot(p, ink);
const beads = (p) => { for (let i = 0; i < 9; i += 1) p.paint(ellipse(30 + i * 4.5, 80 + Math.sin((i / 8) * Math.PI) * 14, 2.6, 2.6), INK.leather, { tone: 0.8 }); };
export const oar = (p) => p.paint(limb(86, 30, 2, 80, 100, 2), INK.bamboo, { tone: 0.5 }).paint(curve([[83, 30], [82, 10], [88, 0], [94, 10], [91, 31]]), INK.bamboo, { tone: 0.8 });
export const brush = (p) => p.paint(limb(80, 98, 1.6, 88, 58, 1.6), INK.bamboo, { tone: 0.8 }).paint(curve([[85, 58], [86, 48], [90, 42], [92, 50], [91, 59]]), INK.black, { tone: 0.6 });
const both = (...list) => (p, team, skin) => list.forEach((draw) => draw(p, team, skin));

const T = INK.tan, F = INK.pale;

export const WANGGEON = {
  // 이마에 해를 새긴 금빛 투구와 흰 깃, 넓은 턱
  wanggeon: person({
    frame: [23, 74, 14], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 5, lip: 4,
    under: (p) => p.paint(curve([[14, 70], [4, 78], [0, 104], [96, 104], [92, 78], [82, 70], [48, 80]]), INK.snow, { tone: 0.2 }),
    wear(p, team) {
      lamellar(p, team, INK.bronze, INK.snow);
      p.paint(curve([[25, 75], [48, 84], [71, 75], [78, 84], [48, 94], [18, 84]]), INK.snow, { tone: 0.5 });
    },
    hat(p, team) {
      helm(p, INK.bronze, INK.snow, INK.cream);
      p.paint(limb(22, 35, 3, 74, 35, 3), team, { tone: 0.6 });
      for (let i = 0; i < 4; i += 1) p.paint(ellipse(48, 22, 1.7, 10, i * 45), INK.cream, { tone: 1, edge: false });
      p.paint(ellipse(48, 22, 4.6, 4.8), INK.rome, { tone: 1 });
    },
  }),
  // 수군과 함께한 장수
  geomsik: person({ skin: T, frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, nose: 12, beard: 3, lip: 4, wear: scaled(INK.iron), hat: iron(INK.iron) }),
  jonghui: person({ skin: T, frame: [20, 72, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 2, under: bow, wear: plate(INK.leather), hat: wrapped() }),
  gimeon: person({ skin: F, frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 6, lip: 4, wear: mirror(INK.steel), hat: wing(INK.steel) }),
  gangseonhil: person({ skin: T, frame: [22, 73, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 10, beard: 1, under: spear, wear: plate(INK.leather), hat: banded() }),
  heuksang: person({ skin: T, frame: [24, 76, 16], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 12, beard: 6, lip: 4, wear: scaled(INK.black), hat: iron(INK.black, INK.black) }),
  gimjaewon: person({ frame: [19, 72, 9], brow: 1, open: 5, thick: 2, nose: 12, chin: 3, under: bow, wear: plate(INK.iron), hat: black(INK.goryeo) }),
  taepyeong: person({ skin: F, frame: [19, 74, 8], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 10, lip: 5, under: scroll, wear: round(INK.qin), hat: black() }),
  // 임금을 세운 네 장수
  hongyu: person({ frame: [21, 74, 12], brow: 1.6, open: 4, thick: 3, nose: 12, chin: 5, lip: 4, wear: mirror(INK.bronze, INK.steel), hat: iron(INK.bronze, INK.rome) }),
  baehyeongyeong: person({ skin: T, frame: [24, 76, 15], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 4, lip: 3, wear: plate(INK.iron), hat: worn('helmet', INK.iron) }),
  sinsunggyeom: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 4, under: bow, wear: scaled(INK.steel), hat: iron(INK.steel, INK.cream) }),
  bokjigyeom: person({ skin: F, frame: [20, 73, 10], brow: 0.6, open: 4, thick: 3, nose: 13, chin: 8, lip: 5, under: spear, wear: nails(INK.qin), hat: iron(INK.iron, INK.qin) }),
  // 왕건 다음가는 장수
  yugeumpil: person({ skin: T, frame: [22, 75, 12], brow: 2.2, open: 4, thick: 4, nose: 14, beard: 5, lip: 5, under: spear, wear: both(mirror(INK.black, INK.bronze), (p) => p.paint(curve([[26, 76], [48, 84], [70, 76], [74, 83], [48, 92], [22, 83]]), INK.hide, { tone: 0.7 })), hat: wing(INK.black, INK.rome, INK.bronze) }),
  baksulhui: person({ skin: T, frame: [24, 74, 16], brow: 1.2, open: 5, thick: 5, mouth: 'smile', nose: 10, beard: 8, lip: 2, wear: fur(INK.leather), hat: worn('leather') }),
  wangsingnyeom: person({ frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, nose: 12, chin: 4, lip: 3, wear: scaled(INK.bronze), hat: strap(INK.bronze) }),
  gimnak: person({ skin: F, frame: [20, 73, 10], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 3, under: spear, wear: mirror(INK.steel, INK.goryeo), hat: wing(INK.steel, INK.snow) }),
  gimcheol: person({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 12, beard: 3, lip: 3, wear: mirror(INK.iron, INK.goryeo), hat: wing(INK.iron, INK.goryeo) }),
  baksugyeong: person({ frame: [20, 75, 10], brow: 1, open: 3, thick: 3, nose: 14, chin: 9, lip: 5, under: sword, wear: scaled(INK.black), hat: iron(INK.steel, INK.leaf) }),
  baksumun: person({ frame: [20, 72, 11], brow: 1.2, open: 4, thick: 3, nose: 12, chin: 4, lip: 3, under: bow, wear: nails(INK.leaf), hat: iron(INK.iron, INK.leaf) }),
  gyeongwon: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 0, lip: 3, under: bow, wear: scaled(INK.leather), hat: flapped(INK.leather, INK.hide) }),
  // 스물 몇 살의 학사
  choieung: person({ skin: F, frame: [17, 71, 7], brow: 0.2, open: 5, thick: 2, nose: 11, under: brush, wear: round(INK.cream), hat: black() }),
  choijimong: person({ skin: F, frame: [18, 72, 8], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 5, under: scroll, wear: round(INK.night), hat: black(INK.yellow) }),
  ieom: person({ frame: [21, 75, 11], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 12, wear: habit(INK.bamboo), hat: bald, over: both(beads, wrinkles) }),
  heowol: person({ skin: T, frame: [22, 74, 13], brow: 1, open: 3, thick: 3, nose: 13, beard: 1, hair: INK.silver, wear: habit(INK.stone), hat: bald, over: beads }),
  gonghwon: person({ skin: T, frame: [23, 75, 15], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 5, lip: 4, wear: nails(INK.black, INK.steel), hat: iron(INK.iron, INK.steel) }),
  wangchung: person({ skin: T, frame: [20, 73, 11], brow: 2, open: 4, thick: 4, nose: 12, chin: 5, lip: 3, under: bow, wear: scaled(INK.iron), hat: strap(INK.iron, INK.cream) }),
  aeseon: person({ skin: T, frame: [21, 72, 13], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 5, under: sword, wear: plate(INK.bronze), hat: spiked(INK.bronze) }),
  jaechung: person({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 11, chin: 6, under: spear, wear: plate(INK.iron), hat: iron(INK.iron, INK.qi) }),
  yeongchang: person({ skin: T, frame: [22, 73, 14], brow: 0.6, open: 3, thick: 3, mouth: 'smile', nose: 11, beard: 2, under: oar, wear: plate(INK.leather), hat: wrapped(INK.cream) }),
  neungsik: person({ skin: T, frame: [19, 73, 9], brow: 1.8, open: 5, thick: 3, nose: 13, lip: 4, under: both(oar, bow), wear: nails(INK.leather), hat: hatted(INK.leather) }),
  hongsul: person({ frame: [22, 75, 12], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 7, lip: 5, under: spear, wear: mirror(INK.leather, INK.bronze), hat: iron(INK.bronze, INK.goryeo) }),
  wangsunsik: person({ skin: T, frame: [23, 76, 13], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 9, lip: 6, wear: scaled(INK.steel, INK.hide), hat: worn('pheasant', INK.steel) }),
  geungjun: person({ frame: [23, 74, 15], brow: 0.6, open: 3, thick: 3, nose: 11, chin: 7, lip: 4, wear: mirror(INK.bronze), hat: strap(INK.iron, INK.rome) }),
  gimseonpyeong: person({ frame: [20, 74, 10], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, under: spear, wear: nails(INK.qin, INK.steel), hat: black(INK.bronze) }),
  gwonhaeng: person({ skin: F, frame: [20, 73, 10], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 6, lip: 4, under: bow, wear: mirror(INK.steel), hat: iron(INK.steel, INK.qin) }),
  janggil: person({ skin: T, frame: [23, 75, 14], brow: 2, open: 4, thick: 5, nose: 12, beard: 4, lip: 4, wear: plate(INK.black), hat: worn('band') }),
  wonbong: person({ frame: [20, 72, 12], brow: 0.8, open: 5, thick: 3, nose: 11, lip: 2, wear: plate(INK.steel), hat: iron(INK.steel, INK.silla) }),
  seonpil: person({ frame: [19, 74, 8], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 13, lip: 6, hair: INK.silver, under: scroll, wear: round(INK.silla), hat: bokdu }),
  gongjik: person({ frame: [22, 76, 12], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 6, lip: 5, hair: INK.silver, under: sword, wear: scaled(INK.iron), hat: blaze(INK.iron, INK.steel) }),
  manse: person({ skin: T, frame: [21, 73, 13], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 10, beard: 1, lip: 3, under: oar, wear: mirror(INK.leather), hat: iron(INK.iron, INK.sea) }),
  // 왕건을 닮은 턱의 태자
  wangmu: person({ frame: [21, 72, 12], brow: 1.2, open: 5, thick: 3, nose: 12, wear: both(plate(INK.steel), (p) => p.paint(curve([[27, 75], [48, 82], [69, 75], [74, 82], [48, 90], [22, 82]]), INK.snow, { tone: 0.5 })), hat: iron(INK.steel, INK.snow, INK.rome) }),
  iyeong: person({ skin: T, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 3, mouth: 'shout', nose: 11, chin: 3, lip: 2, under: spear, wear: plate(INK.iron), hat: banded(INK.cream) }),
  saeksang: person({ skin: T, frame: [22, 75, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 3, wear: scaled(INK.leather), hat: wrapped(INK.leather) }),
  yunseon: person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 6, lip: 4, under: bow, wear: fur(INK.steppe), hat: flapped(INK.steppe, INK.hide) }),
  neungdal: person({ frame: [21, 74, 13], brow: 1.4, open: 3, thick: 3, nose: 11, beard: 2, lip: 3, wear: nails(INK.stone), hat: iron(INK.iron, INK.stone) }),
  yeomsang: person({ frame: [20, 74, 10], brow: 1.6, open: 4, thick: 3, nose: 13, chin: 7, lip: 5, under: sword, wear: mirror(INK.iron), hat: iron(INK.black, INK.goryeo) }),
  // 범 가죽을 두른 후백제의 임금. 뒤에 고려로 온다.
  gyeonhwon: person({ skin: T, frame: [24, 77, 14], brow: 2.4, open: 4, thick: 5, nose: 14, beard: 10, lip: 6, hair: INK.silver, wear: both(scaled(INK.black, INK.bronze), (p) => p.paint(curve([[14, 78], [30, 72], [48, 84], [66, 72], [82, 78], [70, 92], [48, 96], [26, 92]]), INK.dawn, { tone: 0.8, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.6) * 3) % 8 < 2 ? -3.4 : 0.2) })), hat: blaze(INK.black) }),
  // ---- 맞선 사람들
  yangjuChief: person({ frame: [22, 74, 13], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 6, lip: 4, wear: plate(INK.iron), hat: worn('square') }),
  cheongjuChief: person({ skin: T, frame: [21, 75, 12], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 3, lip: 4, under: spear, wear: nails(INK.leather), hat: iron(INK.leather, INK.bandit) }),
  geumseongChief: person({ skin: T, frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, nose: 13, chin: 4, lip: 3, under: bow, wear: scaled(INK.iron), hat: blaze(INK.iron) }),
  yangsanRaider: person({ skin: T, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 10, beard: 2, under: sword, wear: fur(INK.hide), hat: banded(INK.rome) }),
  baekjeVanguard: person({ frame: [21, 73, 12], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, lip: 4, under: spear, wear: mirror(INK.bronze, INK.hubaekje), hat: blaze(INK.bronze, INK.steel) }),
  envoyCaptain: person({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 8, lip: 6, under: oar, wear: round(INK.hubaekje), hat: black(INK.hubaekje) }),
  jindoChief: person({ skin: T, frame: [22, 75, 12], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 3, under: bow, wear: plate(INK.leather), hat: wrapped(INK.warlord) }),
  // 물귀신이라 불린 해적
  neungchang: person({ skin: INK.umber, frame: [22, 74, 14], brow: 2.6, open: 6, thick: 4, mouth: 'smile', nose: 11, beard: 0, lip: 5, under: oar, wear: gown(INK.sea), hat: banded(INK.cream), over: scarred(30, 50) }),
  hwanseongil: person({ skin: T, frame: [23, 75, 15], brow: 2.8, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 4, under: sword, wear: mirror(INK.black, INK.rome), hat: iron(INK.black, INK.rome) }),
  hwanhyangsik: person({ skin: T, frame: [21, 73, 13], brow: 2.2, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 0, lip: 3, wear: plate(INK.black), hat: worn('leather') }),
  dalgoChief: person({ skin: T, frame: [23, 74, 15], brow: 1.8, open: 3, thick: 4, nose: 10, lip: 6, under: both(bow, (p) => braids(p, INK.jurchen)), wear: tribal(INK.bronze), hat: flapped(INK.jurchen, INK.hide) }),
  sumigang: person({ frame: [20, 74, 10], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 5, lip: 4, wear: scaled(INK.bronze), hat: blaze(INK.black, INK.steel) }),
  gilhwan: person({ skin: T, frame: [22, 73, 14], brow: 1.2, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 1, lip: 2, wear: plate(INK.leather), hat: worn('helmet', INK.leather) }),
  hyeongjeok: person({ skin: T, frame: [21, 74, 13], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 4, under: spear, wear: fur(INK.bandit), hat: wrapped(INK.bandit) }),
  yongjuChief: person({ frame: [21, 75, 11], brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 9, lip: 4, under: spear, wear: nails(INK.iron), hat: iron(INK.iron, INK.hubaekje) }),
  geunpumChief: person({ skin: T, frame: [20, 72, 11], brow: 1.6, open: 5, thick: 3, nose: 12, beard: 1, lip: 3, under: bow, wear: plate(INK.iron), hat: blaze(INK.steel) }),
  yunbin: person({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 13, chin: 7, lip: 5, under: oar, wear: mirror(INK.iron, INK.sea), hat: wrapped(INK.sea) }),
  ungjuChief: person({ skin: T, frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 8, lip: 4, wear: scaled(INK.black), hat: strap(INK.black) }),
  chuheojo: person({ skin: T, frame: [24, 75, 16], brow: 2.2, open: 5, thick: 5, mouth: 'smile', nose: 11, beard: 3, lip: 5, under: sword, wear: plate(INK.steel), hat: blaze(INK.steel, INK.steel) }),
  suo: person({ frame: [19, 72, 9], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 1, under: bow, wear: nails(), hat: hatted(INK.black, INK.hubaekje) }),
  samnyeonChief: person({ skin: T, frame: [23, 75, 15], brow: 1, open: 3, thick: 4, nose: 11, beard: 6, lip: 3, under: spear, wear: mirror(INK.leather), hat: worn('helmet', INK.iron) }),
  gimhwon: person({ skin: F, frame: [20, 73, 10], brow: 1.6, open: 4, thick: 3, nose: 13, chin: 4, lip: 5, wear: mirror(INK.steel, INK.hubaekje), hat: wing(INK.steel, INK.hubaekje) }),
  aesik: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 11, beard: 1, lip: 3, wear: scaled(INK.leather), hat: blaze(INK.leather) }),
  hanjang: person({ skin: T, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 2, under: spear, wear: plate(INK.iron), hat: iron(INK.iron, INK.cream) }),
  gwanheun: person({ frame: [21, 75, 11], brow: 1.8, open: 3, thick: 4, nose: 14, beard: 4, lip: 5, under: sword, wear: scaled(INK.steel, INK.hubaekje), hat: blaze(INK.iron, INK.steel) }),
  gimak: person({ skin: F, frame: [19, 73, 9], brow: 1.2, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 9, lip: 5, under: brush, wear: round(), hat: black() }),
  ilmosanChief: person({ skin: T, frame: [22, 75, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 5, lip: 3, wear: nails(INK.black), hat: strap(INK.iron, INK.hubaekje) }),
  sanggwi: person({ skin: T, frame: [21, 74, 12], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 5, under: oar, wear: mirror(INK.black, INK.hubaekje), hat: blaze(INK.black) }),
  sangae: person({ skin: T, frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, nose: 12, chin: 4, lip: 3, under: oar, wear: plate(INK.leather), hat: wrapped(INK.hubaekje) }),
  // 견훤의 세 아들. 맏이는 수염이 짙고, 둘째는 날렵하고, 셋째는 몸집이 크다.
  singeom: person({ frame: [22, 76, 12], brow: 0.6, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 4, lip: 5, wear: scaled(INK.bronze, INK.black), hat: both(blaze(INK.black), (p) => p.paint(ellipse(48, 24, 4.6, 5), INK.rome, { tone: 1 })) }),
  yanggeom: person({ frame: [20, 73, 10], brow: 2.2, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 5, under: sword, wear: mirror(INK.steel, INK.hubaekje), hat: blaze(INK.steel) }),
  yonggeom: person({ skin: T, frame: [24, 74, 16], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 3, wear: mirror(INK.iron, INK.bronze), hat: blaze(INK.iron) }),
  geumdal: person({ frame: [20, 72, 11], brow: 1.2, open: 5, thick: 3, nose: 12, lip: 3, under: spear, wear: plate(INK.bronze), hat: wing(INK.bronze, INK.hubaekje) }),
  hwangung: person({ skin: T, frame: [20, 74, 11], brow: 1.4, open: 3, thick: 3, nose: 12, chin: 5, lip: 3, under: bow, wear: scaled(INK.leather), hat: flapped(INK.hubaekje, INK.hide) }),
  sangdal: person({ skin: T, frame: [23, 75, 14], brow: 2.8, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 0, lip: 5, under: spear, wear: mirror(INK.black, INK.steel), hat: spiked(INK.black, INK.hubaekje), over: scarred(58, 52) }),
  choipil: person({ skin: T, frame: [24, 75, 16], brow: 2, open: 4, thick: 5, mouth: 'smile', nose: 10, beard: 5, lip: 2, under: sword, wear: fur(INK.black), hat: banded() }),
  jonghun: person({ skin: F, frame: [18, 75, 7], brow: 1.4, open: 3, thick: 2, nose: 15, chin: 14, lip: 7, hair: INK.silver, under: scroll, wear: gown(INK.black), hat: worn('square'), over: wrinkles }),
  hungyeom: person({ skin: F, frame: [20, 74, 10], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 7, wear: gown(INK.bamboo), hat: wrapped(INK.cream) }),
  hyobong: person({ frame: [22, 74, 13], brow: 1.2, open: 4, thick: 4, nose: 12, beard: 3, lip: 4, wear: plate(INK.iron), hat: blaze(INK.iron, INK.hubaekje) }),
  deoksul: person({ skin: T, frame: [20, 74, 11], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 8, lip: 3, under: spear, wear: nails(INK.leather), hat: iron(INK.black, INK.hubaekje) }),
  aesul: person({ frame: [21, 73, 12], brow: 0.8, open: 5, thick: 3, nose: 11, lip: 4, under: bow, wear: mirror(INK.leather, INK.steel), hat: wrapped() }),
  myeonggil: person({ skin: T, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 2, lip: 4, wear: scaled(INK.steel), hat: worn('pheasant', INK.steel) }),
  heungang: person({ skin: T, frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 7, lip: 5, wear: plate(INK.black), hat: blaze(INK.black, INK.hubaekje) }),
  gyeondal: person({ frame: [19, 73, 9], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 2, under: bow, wear: plate(INK.leather), hat: banded() }),
  budal: person({ skin: T, frame: [22, 74, 13], brow: 1, open: 3, thick: 4, nose: 11, beard: 2, lip: 2, under: spear, wear: scaled(INK.iron), hat: iron(INK.steel, INK.hubaekje) }),
  sodal: person({ frame: [19, 72, 10], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 3, under: bow, wear: plate(INK.iron), hat: hatted(INK.iron, INK.hubaekje) }),
  ubong: person({ skin: T, frame: [22, 75, 13], brow: 2.2, open: 4, thick: 4, nose: 13, beard: 4, lip: 4, under: sword, wear: mirror(INK.iron, INK.hubaekje), hat: spiked(INK.iron) }),
  neunghwan: person({ skin: F, frame: [19, 75, 8], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 10, lip: 7, under: brush, wear: round(INK.hubaekje), hat: bokdu }),
  // ---- 이야기에만 나오는 사람
  doseon: person({ frame: [19, 76, 9], brow: -0.2, open: 3, thick: 2, mouth: 'smile', nose: 13, beard: 2, hair: INK.snow, wear: habit(INK.stone), hat: hatted(INK.bamboo, INK.leather), over: both(beads, wrinkles) }),
  wangryung: person({ skin: T, frame: [22, 75, 13], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 5, lip: 5, wear: gown(INK.qin), hat: black(INK.goryeo) }),
  // 한쪽 눈이 먼 태봉의 임금
  gungye: person({ skin: F, frame: [21, 76, 10], brow: 2, open: 6, thick: 3, mouth: 'frown', nose: 14, lip: 3, wear: both(gown(INK.black), (p) => p.paint(curve([[24, 74], [48, 88], [72, 74], [80, 82], [48, 104], [16, 82]]), INK.bronze, { tone: 0.5 })), hat: (p) => goldCap(p, INK.rome), over: (p) => p.paint(limb(25, 34, 1.4, 70, 54, 1.4), INK.black, { tone: 0.8 }).paint(ellipse(60, 47, 8, 6.4), INK.black, { tone: 1 }) }),
  yussi: person({ skin: F, frame: [18, 71, 7], brow: 0.4, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.leaf), hat: lady }),
  ossi: person({ frame: [18, 70, 8], brow: 0.2, open: 6, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.water), hat: (p) => lady(p, INK.cream) }),
  ajitae: person({ skin: F, frame: [18, 73, 8], brow: 2.2, open: 3, thick: 2, mouth: 'smile', nose: 14, lip: 6, under: scroll, wear: round(INK.xia), hat: black(INK.xia) }),
  changgeun: person({ frame: [21, 74, 11], brow: -0.6, open: 5, thick: 2, nose: 13, chin: 9, lip: 5, wear: round(INK.tang), hat: black(INK.tang) }),
  gungyeKang: person({ skin: F, frame: [19, 72, 7], brow: 0.8, open: 4, thick: 1, nose: 11, lash: true, wear: gown(INK.rome), hat: (p) => { lady(p, INK.rome); p.paint(shape([[32, 12], [38, -2], [48, -8], [58, -2], [64, 12], [48, 8]], { round: 0.4 }), INK.bronze, { tone: 1 }); } }),
  hamhong: person({ frame: [20, 75, 9], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 12, lip: 5, hair: INK.silver, under: scroll, wear: round(INK.stone), hat: black(), over: wrinkles }),
  gyeongeum: person({ skin: T, frame: [21, 73, 13], brow: 1, open: 5, thick: 3, nose: 11, beard: 1, lip: 2, wear: plate(INK.leather), hat: worn('wrap') }),
  gwonyeol: person({ frame: [20, 74, 10], brow: 0.6, open: 3, thick: 3, nose: 13, chin: 6, lip: 4, under: scroll, wear: round(INK.leaf), hat: bokdu }),
  wangsin: person({ frame: [20, 71, 11], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 11, wear: nails(INK.cream), hat: black(INK.cream) }),
  heungdal: person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 3, lip: 4, wear: nails(INK.stone), hat: iron(INK.leather, INK.hubaekje) }),
  gimbu: person({ skin: F, frame: [20, 73, 9], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: both(gown(INK.silla), (p) => { for (const x of [34, 62]) p.paint(ellipse(x, 90, 5, 5), INK.bronze, { tone: 0.8 }); }), hat: (p) => sillaCrown(p) }),
  maui: person({ skin: F, frame: [19, 71, 8], brow: 1.6, open: 5, thick: 2, mouth: 'frown', nose: 12, wear: gown(INK.bamboo), hat: banded(INK.cream) }),
  jikdal: person({ frame: [19, 71, 9], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 11, wear: gown(INK.cream), hat: wraps(INK.hair) }),
  gwanghyeon: person({ frame: [21, 74, 11], brow: 1, open: 4, thick: 3, nose: 13, chin: 6, lip: 5, wear: both(scaled(INK.black, INK.hide), (p) => p.paint(curve([[18, 78], [48, 88], [78, 78], [80, 86], [48, 97], [16, 86]]), INK.hide, { tone: 0.6 })), hat: worn('pheasant', INK.bronze) }),
  yeonggyu: person({ frame: [21, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 7, lip: 5, under: sword, wear: mirror(INK.bronze, INK.hubaekje), hat: black(INK.bronze) }),
  yeonggyuWife: person({ skin: F, frame: [19, 71, 8], brow: 0.6, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(), hat: (p) => lady(p, INK.hubaekje) }),
  soldierNuseon: person({ skin: T, frame: [20, 72, 11], brow: 0.6, open: 5, thick: 2, nose: 11, under: oar, wear: plate(INK.leather), hat: hatted(INK.bamboo) }),
  soldierKwaeseon: person({ skin: T, frame: [21, 72, 13], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 10, under: sword, wear: gown(INK.stone), hat: wrapped() }),
};
