import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { HAT } from './portraits-chuhan.js';
import { bokdu, brim, helm, lady, person, topknot, wrapCap } from './portraits-goryeo.js';
import { studded } from './portraits-joseon.js';
import { flaps, lamellar, spike } from './portraits-mongol.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { flame, headband, oar } from './portraits-wanggeon.js';
import { armor, furCoat, robe } from './portrait-parts.js';

// 견훤 편에서 처음 나오는 인물. 생김새는 모두 게임용 각색이다. 견훤과 왕건 편에서 만난 사람들의 얼굴은 portraits-wanggeon.js에 있다.
const plate = (metal) => (p, team) => armor(p, team, metal);
const scaled = (metal, collar = INK.leather) => (p, team) => lamellar(p, team, metal, collar);
const nails = (coat, trim) => (p, team) => studded(p, coat ?? team, trim);
const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
const fur = (coat) => (p, team) => furCoat(p, coat ?? team);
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
const knot = (ink) => (p) => topknot(p, ink);
const both = (...list) => (p, team, skin) => list.forEach((draw) => draw(p, team, skin));
// 견훤의 형제는 목에 범 가죽을 조금씩 나누어 둘렀다.
const tiger = (p) => p.paint(curve([[24, 75], [48, 85], [72, 75], [77, 82], [48, 93], [19, 82]]), INK.dawn, { tone: 0.8, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.6) * 3) % 8 < 2 ? -3.4 : 0.2) });
// 술에 취해 달아오른 두 볼
const flushed = (p) => { for (const x of [33, 62]) p.paint(ellipse(x, 56, 4.4, 2.8), INK.rome, { tone: 1.6, edge: false }); };

const T = INK.tan, F = INK.pale;

export const GYEONHWON = {
  // ---- 형제와 자식, 사위
  neungae: person({ skin: T, frame: [23, 76, 13], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 4, under: spear, wear: both(scaled(INK.iron), tiger), hat: blaze(INK.iron) }),
  yonggae: person({ skin: T, frame: [24, 75, 16], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 11, beard: 2, lip: 3, wear: both(plate(INK.black), tiger), hat: worn('helmet', INK.black) }),
  bogae: person({ skin: T, frame: [21, 75, 12], brow: 1, open: 3, thick: 4, nose: 13, chin: 6, lip: 4, under: spear, wear: both(nails(INK.leather), tiger), hat: strap(INK.iron) }),
  sogae: person({ frame: [19, 72, 9], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 12, under: bow, wear: both(plate(INK.leather), tiger), hat: banded() }),
  gimchong: person({ skin: T, frame: [21, 74, 11], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 7, lip: 5, under: bow, wear: scaled(INK.bronze), hat: wing(INK.bronze, INK.sea) }),
  jihwon: person({ frame: [21, 74, 12], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 4, under: spear, wear: mirror(INK.steel, INK.bronze), hat: blaze(INK.steel, INK.hubaekje) }),
  yeonggyu: person({ frame: [20, 74, 10], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 9, lip: 5, under: sword, wear: scaled(INK.steel, INK.cream), hat: iron(INK.steel, INK.hubaekje) }),
  geumgang: person({ frame: [20, 77, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 14, under: sword, wear: both(mirror(INK.bronze, INK.black), tiger), hat: blaze(INK.bronze, INK.steel) }),
  neungye: person({ skin: F, frame: [18, 71, 8], brow: 0.4, open: 6, thick: 2, nose: 11, under: bow, wear: gown(INK.stone), hat: knot() }),
  // ---- 후백제 사람들
  gongdal: person({ skin: F, frame: [19, 74, 9], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 8, lip: 6, under: (p) => { for (let i = -2; i <= 2; i += 1) p.paint(limb(84, 96, 1.2, 84 + i * 6, 44 + i * i * 2, 1), INK.leaf, { tone: 0.6 }).paint(ellipse(84 + i * 6, 42 + i * i * 2, 3.6, 4.6), INK.qin, { tone: 0.8 }).paint(ellipse(84 + i * 6, 42 + i * i * 2, 1.5, 2), INK.bronze, { tone: 1.2 }); }, wear: round(), hat: black(INK.hubaekje) }),
  minhap: person({ skin: F, frame: [21, 75, 11], brow: -0.2, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 11, lip: 5, hair: INK.silver, under: scroll, wear: round(INK.leaf), hat: bokdu, over: wrinkles }),
  choigyeon: person({ skin: T, frame: [22, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 4, under: oar, wear: mirror(INK.iron, INK.water), hat: strap(INK.iron, INK.sea) }),
  gudo: person({ skin: T, frame: [22, 76, 12], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 7, lip: 5, hair: INK.silver, under: spear, wear: plate(INK.steel), hat: spiked(INK.steel, INK.hubaekje) }),
  heungjong: person({ skin: T, frame: [24, 74, 16], brow: 2, open: 4, thick: 5, mouth: 'smile', nose: 11, beard: 6, lip: 2, under: spear, wear: fur(INK.hide), hat: worn('leather') }),
  // ---- 도적과 신라의 성주들
  seohaePirate: person({ skin: INK.umber, frame: [23, 74, 15], brow: 2.6, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 1, lip: 4, under: oar, wear: gown(INK.leather), hat: banded(INK.rome), over: scarred(32, 48) }),
  townCaptain: person({ frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 3, under: spear, wear: plate(INK.iron), hat: iron(INK.iron, INK.silla) }),
  mujinGovernor: person({ skin: F, frame: [22, 74, 13], brow: 0.8, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 7, lip: 5, wear: round(INK.silla), hat: bokdu }),
  seungpyeongLord: person({ skin: T, frame: [21, 75, 12], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 9, lip: 4, wear: nails(INK.leaf), hat: worn('square') }),
  coastChief: person({ skin: INK.umber, frame: [21, 73, 12], brow: 1.8, open: 4, thick: 4, nose: 12, beard: 4, lip: 3, under: bow, wear: gown(INK.sea), hat: hatted(INK.bamboo) }),
  daeyaLord: person({ frame: [22, 76, 12], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 8, lip: 6, hair: INK.silver, under: spear, wear: scaled(INK.steel, INK.silla), hat: wing(INK.steel, INK.silla), over: wrinkles }),
  daeyaCaptain: person({ skin: T, frame: [22, 74, 13], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 0, lip: 4, under: sword, wear: mirror(INK.iron, INK.silla), hat: iron(INK.black, INK.silla) }),
  ilseonLord: person({ frame: [21, 73, 13], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 11, beard: 1, lip: 3, wear: plate(INK.leather), hat: strap(INK.leather) }),
  riverLord: person({ skin: T, frame: [20, 73, 11], brow: 1.2, open: 3, thick: 3, nose: 12, chin: 5, lip: 4, under: bow, wear: nails(INK.water), hat: wrapped(INK.water) }),
  gusaLord: person({ skin: T, frame: [22, 75, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 5, lip: 3, under: spear, wear: scaled(INK.leather), hat: worn('helmet', INK.leather) }),
  jinryeLord: person({ frame: [20, 74, 10], brow: 0.6, open: 5, thick: 3, nose: 13, chin: 6, lip: 5, wear: mirror(INK.bronze), hat: iron(INK.bronze, INK.cream) }),
  geochangLord: person({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 3, under: spear, wear: fur(INK.steppe), hat: flapped(INK.leather, INK.hide) }),
  passLord: person({ skin: T, frame: [19, 75, 8], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 10, lip: 5, hair: INK.silver, under: bow, wear: plate(INK.leather), hat: hatted(INK.leather, INK.silla) }),
  neungmun: person({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 4, lip: 4, under: sword, wear: nails(INK.silla, INK.steel), hat: iron(INK.steel, INK.silla) }),
  // ---- 고려 사람들
  jegung: person({ frame: [21, 73, 12], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 4, under: sword, wear: scaled(INK.iron, INK.goryeo), hat: wing(INK.iron, INK.cream) }),
  goryeoWarden: person({ skin: T, frame: [22, 74, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 3, under: spear, wear: plate(INK.iron), hat: iron(INK.iron, INK.goryeo) }),
  ichongeon: person({ frame: [21, 77, 10], brow: 0.8, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 12, lip: 7, hair: INK.snow, under: spear, wear: mirror(INK.leather, INK.steel), hat: blaze(INK.steel, INK.goryeo), over: wrinkles }),
  gimsang: person({ frame: [20, 74, 11], brow: 1.4, open: 4, thick: 3, nose: 13, chin: 6, lip: 4, wear: mirror(INK.steel), hat: strap(INK.steel, INK.goryeo) }),
  jikryang: person({ skin: T, frame: [20, 72, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 2, under: bow, wear: plate(INK.leather), hat: banded(INK.goryeo) }),
  yumun: person({ skin: F, frame: [20, 74, 9], brow: 0, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 7, lip: 3, wear: nails(INK.goryeo), hat: black(INK.goryeo) }),
  jingyeong: person({ skin: T, frame: [22, 75, 13], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 4, lip: 4, under: spear, wear: scaled(INK.bronze), hat: iron(INK.bronze, INK.goryeo) }),
  yangji: person({ frame: [22, 75, 12], brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 13, beard: 3, lip: 5, under: spear, wear: plate(INK.steel), hat: spiked(INK.iron, INK.goryeo) }),
  myeongsik: person({ skin: F, frame: [19, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 12, chin: 3, lip: 2, under: bow, wear: scaled(INK.leather), hat: strap(INK.leather, INK.goryeo) }),
  gyeonseo: person({ skin: T, frame: [21, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 5, lip: 4, under: oar, wear: mirror(INK.iron, INK.goryeo), hat: wrapped(INK.goryeo) }),
  gwonjik: person({ frame: [21, 74, 13], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 11, chin: 8, lip: 4, under: spear, wear: nails(INK.iron), hat: iron(INK.iron, INK.qin) }),
  inil: person({ skin: T, frame: [20, 73, 10], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 4, under: sword, wear: plate(INK.bronze), hat: wing(INK.bronze, INK.goryeo) }),
  portCaptain: person({ skin: T, frame: [22, 73, 15], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 2, under: oar, wear: plate(INK.leather), hat: hatted(INK.black, INK.goryeo) }),
  horseKeeper: person({ skin: INK.umber, frame: [21, 74, 12], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 3, wear: fur(INK.horse), hat: flapped(INK.horse, INK.hide) }),
  neungjang: person({ frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 4, lip: 5, under: spear, wear: scaled(INK.steel, INK.goryeo), hat: iron(INK.steel, INK.rome) }),
  yeongjuG: person({ skin: T, frame: [23, 75, 15], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 6, wear: mirror(INK.black), hat: worn('helmet', INK.black) }),
  yeolgung: person({ frame: [19, 73, 9], brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 3, under: bow, wear: nails(INK.qin), hat: banded(INK.cream) }),
  chonghui: person({ frame: [21, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 12, chin: 8, lip: 5, under: sword, wear: plate(INK.iron), hat: strap(INK.iron, INK.cream) }),
  // ---- 신검을 따른 사람들
  padal: person({ skin: T, frame: [24, 75, 16], brow: 0, open: 2, thick: 5, mouth: 'smile', nose: 11, beard: 4, lip: 2, under: spear, wear: plate(INK.leather), hat: worn('leather'), over: flushed }),
  chaseCaptain: person({ skin: T, frame: [21, 74, 12], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 5, lip: 4, under: both(oar, bow), wear: scaled(INK.black), hat: blaze(INK.steel, INK.rome) }),
  geumsik: person({ frame: [20, 73, 11], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 12, lip: 4, under: sword, wear: mirror(INK.leather, INK.bronze), hat: wing(INK.leather, INK.hubaekje) }),
  eunsul: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 3, under: spear, wear: nails(INK.iron), hat: iron(INK.steel, INK.hubaekje) }),
  // ---- 이야기에만 나오는 사람
  ajagae: person({ skin: T, frame: [23, 77, 13], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 9, lip: 5, hair: INK.silver, wear: gown(INK.hide), hat: hatted(INK.bamboo, INK.leather), over: wrinkles }),
  jinho: person({ skin: F, frame: [18, 71, 8], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 11, wear: gown(), hat: black(INK.hubaekje) }),
  eunham: person({ skin: F, frame: [20, 74, 9], brow: -0.6, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 6, lip: 3, wear: round(INK.silla), hat: black(INK.silla) }),
  wansanBoy: person({ frame: [19, 68, 13], brow: 0.2, open: 7, thick: 2, mouth: 'smile', nose: 8, wear: gown(INK.cream), hat: banded(INK.hubaekje) }),
  gobi: person({ skin: F, frame: [18, 71, 7], brow: 0.2, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.dawn), hat: lady }),
};
