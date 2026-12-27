import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { strands } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';
import { axe, beavers, bodice, bowls, coronal, fur, habit, jack, kettles, mitre, quill, shaved, tabard, wimple } from './portraits-jeanne.js';
import { book, bow, coronet, cross, cross0, crowned, gown, hairs, locks, mailed, nasals, plate, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, veils, winds, wrinkles } from './portraits-saladin.js';

// 사자심왕 리처드 편의 인물. 리처드의 초상화는 살라딘 편의 것을 함께 쓴다. 프라이팬을 든 쇠뇌수, 갑옷 입은 보베 주교,
// 류트를 든 블롱델과 베르트랑처럼 기록과 전설에 남은 특징 말고는 거의 모두 게임용 각색이다.

const lute = (p) => {
  p.paint(limb(78, 74, 2, 94, 40, 1.8), INK.leather, { tone: 0.5 }).paint(shape([[90, 34], [98, 36], [96, 44], [90, 42]], { round: 0.3 }), INK.leather, { tone: 0.9 });
  p.paint(ellipse(74, 86, 13, 15, 25), INK.bronze, { tone: 0.4, detail: strands }).paint(ellipse(76, 83, 3.6, 3.6), INK.black, { tone: 0 });
};
// 한 손의 쇠뇌
const crossbow = (p) => p.paint(limb(80, 46, 2.4, 82, 102, 2.4), INK.leather, { tone: 0.6 }).paint(curve([[64, 56], [72, 46], [80, 42], [89, 46], [97, 56], [89, 51], [80, 48], [72, 51]]), INK.steel, { tone: 0.8 });
// 다른 손의 프라이팬
const pan = (p) => {
  p.paint(limb(16, 74, 2.4, 22, 102, 2.4), INK.iron, { tone: 0.6 }).paint(ellipse(14, 60, 14, 15), INK.iron, { tone: 0.5 }).paint(ellipse(14, 60, 10, 11), INK.black, { tone: 0.6 });
  p.line(INK.steel, 3, 8, 56, 12, 53);
};
const mace = (p) => p.paint(limb(84, 30, 2.4, 82, 102, 2.6), INK.leather, { tone: 0.5 }).paint(ellipse(84, 24, 8, 9), INK.iron, { tone: 0.7 }).paint(limb(76, 18, 1.6, 92, 30, 1.6), INK.steel, { tone: 1 }).paint(limb(92, 18, 1.6, 76, 30, 1.6), INK.steel, { tone: 0.8 });
const mitres = (cloth) => (p, team) => mitre(p, cloth ?? team);
const diadem = (hair, gem) => (p) => { locks(p, hair); coronal(p, gem); };
const queen = (over, gem) => (p) => { wimple(p, INK.snow, over); coronet(p, 20, gem); };
const both = (...draw) => (p, team, skin) => draw.forEach((one) => one(p, team, skin));

export const RICHARD = {
  bruce: person({skin:INK.pale,frame:[23,75,14],brow:1.4,open:4,nose:14,beard:5,hair:INK.leather,lip:3,wear:tabard(INK.water,INK.cream),hat:crowned(INK.leather,INK.cream)}),
  bruceGuard: person({frame:[22,74,11],brow:1.5,open:3,nose:11,beard:4,wear:tabard(INK.iron,INK.water),hat:nasals(INK.steel,INK.rome)}),
  bruceBow: person({frame:[20,76,12],brow:1.4,open:4,nose:10,under:bow,wear:tabard(INK.rome,INK.cream),hat:nasals(INK.iron,INK.leaf)}),
  bruceScout: person({frame:[21,76,12],brow:2,open:5,nose:11,under:spear,wear:fur(INK.water),hat:nasals(INK.bronze,INK.iron)}),
  bruceAid: person({frame:[23,74,14],brow:.5,open:3,nose:14,beard:6,hair:INK.silver,under:book,wear:gown(INK.leaf),hat:mitres(INK.cream)}),

  alfred: person({skin:INK.pale,frame:[21,76,12],brow:1.4,open:4,nose:14,beard:4,hair:INK.leather,lip:3,wear:fur(INK.leaf),hat:crowned(INK.leather,INK.leaf)}),
  alfredGuard: person({frame:[21,76,13],brow:1.5,open:3,nose:11,beard:4,wear:tabard(INK.iron,INK.rome),hat:nasals(INK.steel,INK.rome)}),
  alfredBow: person({frame:[19,75,12],brow:1.4,open:4,nose:10,under:bow,wear:tabard(INK.rome,INK.cream),hat:nasals(INK.iron,INK.leaf)}),
  alfredScout: person({frame:[20,74,12],brow:2,open:5,nose:11,under:spear,wear:fur(INK.water),hat:nasals(INK.bronze,INK.iron)}),
  alfredAid: person({frame:[21,76,13],brow:.8,open:4,nose:11,beard:4,hair:INK.leather,under:book,wear:gown(INK.water),hat:hairs(INK.leather)}),

  staufen: person({skin:INK.pale,frame:[22,77,14],brow:1.4,open:4,nose:14,beard:7,hair:INK.leather,lip:3,wear:tabard(INK.bronze,INK.iron),hat:crowned(INK.bronze,INK.rome)}),
  staufenGuard: person({frame:[22,74,12],brow:1.5,open:3,nose:11,beard:4,wear:tabard(INK.iron,INK.rome),hat:nasals(INK.steel,INK.rome)}),
  staufenBow: person({frame:[20,74,11],brow:1.4,open:4,nose:10,under:bow,wear:tabard(INK.rome,INK.cream),hat:nasals(INK.iron,INK.leaf)}),
  staufenScout: person({frame:[22,74,13],brow:2,open:5,nose:11,under:spear,wear:fur(INK.rome),hat:nasals(INK.bronze,INK.iron)}),
  staufenAid: person({frame:[20,76,11],brow:.5,open:3,nose:14,beard:6,hair:INK.silver,under:book,wear:gown(INK.leaf),hat:mitres(INK.cream)}),

  edwardI: person({skin:INK.pale,frame:[20,78,11],brow:1.4,open:4,nose:14,beard:3,hair:INK.leather,lip:3,wear:tabard(INK.rome,INK.bronze),hat:crowned(INK.leather,INK.water)}),
  edwardIGuard: person({frame:[23,75,13],brow:1.5,open:3,nose:11,beard:4,wear:tabard(INK.iron,INK.rome),hat:nasals(INK.steel,INK.rome)}),
  edwardIBow: person({frame:[19,73,10],brow:1.4,open:4,nose:10,under:bow,wear:tabard(INK.rome,INK.cream),hat:nasals(INK.iron,INK.leaf)}),
  edwardIScout: person({frame:[21,72,11],brow:2,open:5,nose:11,under:spear,wear:fur(INK.rome),hat:nasals(INK.bronze,INK.iron)}),
  edwardIAid: person({frame:[22,75,12],brow:.5,open:3,nose:14,beard:6,hair:INK.silver,under:book,wear:gown(INK.leaf),hat:mitres(INK.cream)}),

  // ---- 리처드와 함께한 사람
  chabot: person({ frame: [21, 74, 12], brow: 1.2, open: 3, thick: 3, nose: 14, beard: 4, hair: INK.silver, lip: 4, wear: tabard(INK.bronze, INK.rome), hat: nasals(INK.iron, INK.rome), over: wrinkles }),
  johnPoitiers: person({ skin: INK.pale, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 13, hair: INK.silver, lip: null, under: cross0, wear: gown(INK.qin), hat: mitres(INK.snow), over: wrinkles }),
  bertinP: person({ frame: [20, 74, 13], brow: 0.8, open: 3, thick: 4, mouth: 'shout', nose: 11, beard: 2, hair: INK.silver, lip: 4, wear: fur(INK.jin), hat: nasals(INK.steel, INK.egypt), over: wrinkles }),
  mauleonR: person({ skin: INK.pale, frame: [23, 75, 12], brow: 1.2, open: 5, thick: 3, mouth: 'frown', nose: 13, hair: INK.leather, lip: 4, wear: tabard(INK.pompey, INK.cream), hat: hairs(INK.leather) }),
  chauvigny: person({ frame: [22, 73, 13], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: INK.leather, lip: 3, under: spear, wear: cross(INK.snow, INK.rome), hat: nasals(INK.steel, INK.bronze) }),
  blondelN: person({ skin: INK.pale, frame: [19, 71, 9], brow: -0.2, open: 5, thick: 2, mouth: 'smile', nose: 11, hair: INK.yellow, under: lute, wear: sleeve(INK.leaf), hat: bowls(INK.yellow) }),
  poitouBowman: person({ skin: INK.pale, frame: [24, 76, 14], brow: 1.6, open: 4, thick: 3, nose: 14, beard: 6, hair: INK.leather, lip: 4, under: crossbow, wear: fur(INK.pompey), hat: beavers(INK.pompey, INK.leather, INK.leather) }),
  youngHenry: person({ skin: INK.pale, frame: [18, 71, 8], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 11, hair: INK.yellow, wear: fur(INK.rome, INK.snow), hat: crowned(INK.yellow, INK.water) }),
  mercadier: person({ skin: INK.tan, frame: [24, 76, 16], brow: 2.2, open: 3, thick: 4, nose: 12, beard: 6, hair: INK.black, lip: 4, under: axe, wear: scaled(INK.iron), hat: kettles(INK.iron, INK.rome), over: scarred(28, 50) }),
  mandevilleW: person({ skin: INK.tan, frame: [24, 72, 12], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: INK.leather, lip: 3, under: spear, wear: tabard(INK.leather, INK.leaf), hat: nasals(INK.steel, INK.leaf) }),
  alfonsoAragon: person({ skin: INK.tan, frame: [21, 73, 10], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 2, hair: INK.leather, lip: 3, wear: tabard(INK.yellow, INK.rome), hat: crowned(INK.leather, INK.rome) }),
  john: person({ skin: INK.pale, frame: [21, 72, 12], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 3, wear: fur(INK.egypt, INK.snow), hat: diadem(INK.black, INK.rome) }),
  preaux: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 1, hair: INK.xiongnu, lip: 3, wear: cross(INK.rome, INK.snow), hat: hairs(INK.xiongnu) }),
  turnhamS: person({ skin: INK.pale, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 2, nose: 13, beard: 2, hair: INK.leather, lip: 3, under: crossbow, wear: cross(INK.leaf, INK.cream), hat: kettles(INK.steel, INK.leaf) }),
  turnhamR: person({ skin: INK.pale, frame: [23, 72, 11], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 1, hair: INK.yellow, lip: 3, wear: cross(INK.qin, INK.cream), hat: kettles(INK.steel, INK.qin) }),
  hubertW: person({ skin: INK.pale, frame: [22, 75, 12], brow: 0.6, open: 4, thick: 2, mouth: 'smile', nose: 12, hair: INK.leather, lip: null, under: cross0, wear: gown(INK.rome), hat: mitres(INK.cream) }),
  leicesterR: person({ skin: INK.tan, frame: [20, 73, 12], brow: 1.2, open: 3, thick: 2, mouth: 'smile', nose: 14, beard: 3, hair: INK.yellow, lip: 3, under: spear, wear: cross(INK.sand, INK.leaf), hat: hairs(INK.yellow) }),
  harcourtR: person({ frame: [21, 73, 9], brow: 1.6, open: 4, thick: 2, mouth: 'shout', nose: 15, beard: 5, hair: INK.black, lip: 3, under: sword, wear: cross(INK.black, INK.stone), hat: nasals(INK.steel, INK.black) }),
  duBoisW: person({ frame: [20, 73, 15], brow: 2, open: 3, thick: 2, mouth: 'shout', nose: 13, beard: 4, hair: INK.leather, lip: 5, under: crossbow, wear: cross(INK.qin, INK.france), hat: kettles(INK.iron, INK.qin) }),
  hughMare: person({ frame: [20, 75, 13], brow: 0.4, open: 5, thick: 3, mouth: 'shout', nose: 14, beard: 5, hair: INK.yellow, lip: 4, under: spear, wear: cross(INK.black, INK.sea), hat: nasals(INK.steel, INK.black) }),
  hughBrun: person({ skin: INK.pale, frame: [20, 74, 10], brow: 1.2, open: 3, thick: 3, mouth: 'shout', nose: 14, beard: 4, hair: INK.black, lip: 2, wear: cross(INK.rome, INK.bronze), hat: beavers(INK.rome, INK.bronze, INK.black) }),
  barresP: person({ skin: INK.pale, frame: [21, 74, 15], brow: 0.4, open: 5, thick: 2, nose: 13, beard: 4, hair: INK.silver, lip: 3, under: bow, wear: cross(INK.stone, INK.sand), hat: nasals(INK.steel, INK.sand), over: wrinkles }),
  sableR: person({ skin: INK.tan, frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, nose: 14, beard: 7, hair: INK.leather, lip: 5, wear: cross(INK.snow, INK.rome), hat: hairs(INK.leather) }),
  garnierN: person({ skin: INK.tan, frame: [22, 75, 12], brow: 0.4, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 7, hair: INK.silver, lip: 5, wear: cross(INK.black, INK.snow), hat: mailed(INK.steel), over: wrinkles }),
  besace: person({ skin: INK.pale, frame: [20, 75, 9], brow: 0, open: 4, thick: 2, nose: 14, beard: 5, hair: INK.silver, lip: 4, under: book, wear: gown(INK.sea), hat: beavers(INK.black, INK.sea, INK.silver) }),
  desBarres: person({ frame: [25, 76, 17], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 2, hair: INK.black, lip: 4, under: sword, wear: tabard(INK.yellow, INK.france), hat: mailed(INK.iron) }),
  carronB: person({ frame: [23, 74, 14], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: INK.xiongnu, lip: 4, wear: cross(INK.leaf, INK.snow), hat: nasals(INK.iron, INK.leaf), over: scarred(60, 50) }),
  stpolH: person({ frame: [19, 76, 11], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 2, hair: INK.silver, lip: 3, under: spear, wear: cross(INK.france, INK.stone), hat: kettles(INK.iron, INK.france), over: wrinkles }),
  borrelW: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', beard: 4, hair: INK.black, lip: 3, under: spear, wear: cross(INK.black, INK.snow), hat: nasals(INK.iron, INK.snow) }),
  evrardS: person({ skin: INK.tan, frame: [21, 75, 11], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 2, hair: INK.black, lip: 3, under: spear, wear: cross(INK.stone, INK.bronze), hat: bowls(INK.black) }),
  pisanCaptain: person({ skin: INK.tan, frame: [22, 74, 12], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 3, hair: INK.black, lip: 3, under: crossbow, wear: cross(INK.rome, INK.snow), hat: kettles(INK.steel, INK.rome) }),
  tosnyR: person({ frame: [21, 72, 12], brow: 0.4, open: 5, thick: 4, mouth: 'frown', nose: 14, beard: 3, hair: INK.silver, lip: 3, under: sword, wear: cross(INK.leaf, INK.egypt), hat: nasals(INK.iron, INK.egypt), over: wrinkles }),
  brugesR: person({ skin: INK.pale, frame: [21, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: INK.yellow, lip: 3, under: spear, wear: cross(INK.black, INK.snow), hat: hairs(INK.yellow) }),
  glanvilleR: person({ skin: INK.tan, frame: [21, 73, 11], brow: 0.8, open: 3, thick: 2, mouth: 'frown', nose: 15, hair: INK.yellow, lip: 5, under: spear, wear: cross(INK.dong, INK.sand), hat: nasals(INK.steel, INK.sand) }),
  marshalW: person({ skin: INK.tan, frame: [22, 76, 13], brow: 0.8, open: 4, thick: 3, nose: 14, beard: 2, hair: INK.leather, lip: 4, under: sword, wear: tabard(INK.yellow, INK.leaf), hat: mailed(INK.steel) }),
  desRoches: person({ skin: INK.pale, frame: [21, 76, 10], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 5, hair: INK.leather, lip: 2, under: spear, wear: tabard(INK.france, INK.qin), hat: nasals(INK.steel, INK.france) }),
  longchampW: person({ skin: INK.tan, frame: [21, 72, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, hair: INK.black, under: quill, wear: habit(INK.pompey, INK.snow), hat: shaved(INK.black, INK.tan) }),
  miloPin: person({ frame: [22, 74, 14], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, hair: INK.silver, under: book, wear: habit(INK.snow), hat: shaved(INK.silver, INK.skin) }),
  welshCaptain: person({ skin: INK.tan, frame: [19, 73, 10], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 4, under: bow, wear: jack(INK.leaf), hat: bowls(INK.black) }),
  chesterR: person({ skin: INK.pale, frame: [23, 76, 12], brow: 2, open: 5, thick: 2, mouth: 'frown', nose: 13, beard: 2, hair: INK.xiongnu, lip: 3, under: spear, wear: tabard(INK.leather, INK.cream), hat: beavers(INK.leather, INK.cream, INK.xiongnu) }),
  davidH: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1.6, open: 3, thick: 4, nose: 11, hair: INK.leather, lip: 2, under: sword, wear: fur(INK.leather), hat: bowls(INK.leather) }),
  sanchoN: person({ skin: INK.tan, frame: [25, 77, 17], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 3, hair: INK.black, lip: 4, wear: tabard(INK.rome, INK.rome, INK.yellow), hat: diadem(INK.black, INK.leaf) }),
  ottoB: person({ skin: INK.pale, frame: [21, 76, 14], brow: 0.8, open: 3, thick: 4, nose: 14, beard: 2, hair: INK.xiongnu, lip: 2, wear: plate(INK.steel), hat: beavers(INK.rome, INK.jin, INK.xiongnu) }),
  baldwinF: person({ skin: INK.pale, frame: [22, 75, 11], brow: 1.6, open: 3, thick: 4, nose: 14, beard: 5, hair: INK.xiongnu, lip: 3, wear: tabard(INK.stone, INK.leaf), hat: bowls(INK.xiongnu) }),

  // ---- 맞선 영주와 수비대장
  henry2: person({ skin: INK.tan, frame: [24, 75, 16], brow: 1.6, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 3, hair: INK.xiongnu, lip: 4, wear: fur(INK.pompey, INK.hide), hat: crowned(INK.xiongnu, INK.rome), over: wrinkles }),
  arnaldBonville: person({ skin: INK.tan, frame: [24, 76, 13], brow: 0.4, open: 4, thick: 4, nose: 14, beard: 1, hair: INK.silver, lip: 5, wear: fur(INK.bronze), hat: beavers(INK.bronze, INK.sea, INK.silver), over: wrinkles }),
  vulgrin: person({ skin: INK.tan, frame: [24, 75, 11], brow: 2, open: 5, thick: 2, mouth: 'smile', nose: 12, beard: 1, hair: INK.leather, lip: 2, under: spear, wear: tabard(INK.qin, INK.sand), hat: nasals(INK.iron, INK.sand) }),
  brabantCaptain: person({ skin: INK.tan, frame: [24, 76, 14], brow: 1.2, open: 3, thick: 2, mouth: 'frown', nose: 15, beard: 6, hair: INK.yellow, lip: 3, wear: tabard(INK.stone, INK.france), hat: mailed(INK.steel) }),
  aixeCaptain: person({ frame: [21, 76, 10], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 1, hair: INK.silver, lip: 5, wear: tabard(INK.dong, INK.france), hat: hairs(INK.silver), over: wrinkles }),
  aimarLimoges: person({ skin: INK.pale, frame: [24, 76, 15], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 11, beard: 3, hair: INK.silver, lip: 3, under: sword, wear: fur(INK.france), hat: mailed(INK.iron), over: wrinkles }),
  chateauneufCaptain: person({ frame: [23, 75, 15], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 5, hair: INK.silver, lip: 2, wear: tabard(INK.pompey, INK.leather), hat: bowls(INK.silver), over: wrinkles }),
  moulineufCaptain: person({ skin: INK.pale, frame: [20, 72, 15], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 15, hair: INK.black, lip: 4, under: bow, wear: tabard(INK.dong, INK.qin), hat: nasals(INK.iron, INK.dong) }),
  taillefer: person({ skin: INK.pale, frame: [19, 76, 12], brow: 1.6, open: 3, thick: 4, nose: 15, beard: 1, hair: INK.yellow, lip: 4, wear: plate(INK.steel), hat: hairs(INK.yellow) }),
  ventadour: person({ skin: INK.tan, frame: [21, 73, 10], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 15, beard: 1, hair: INK.xiongnu, lip: 3, under: spear, wear: tabard(INK.pompey, INK.egypt), hat: kettles(INK.iron, INK.pompey) }),
  chabanais: person({ frame: [22, 74, 13], brow: 1.2, open: 4, thick: 4, nose: 13, beard: 2, hair: INK.yellow, lip: 4, wear: tabard(INK.sand, INK.bronze), hat: bowls(INK.yellow) }),
  daxViscount: person({ skin: INK.pale, frame: [23, 75, 10], brow: 1.2, open: 4, thick: 2, mouth: 'shout', nose: 11, hair: INK.black, lip: 2, under: spear, wear: plate(INK.steel), hat: bowls(INK.black) }),
  bayonneBertrand: person({ frame: [22, 75, 15], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 15, beard: 3, hair: INK.leather, lip: 3, under: spear, wear: fur(INK.sea), hat: bowls(INK.leather) }),
  cizeRobber: person({ skin: INK.tan, frame: [19, 73, 10], brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12, beard: 6, hair: INK.silver, lip: 5, under: crossbow, wear: tabard(INK.egypt, INK.stone), hat: bowls(INK.silver), over: wrinkles }),
  centolBigorre: person({ skin: INK.pale, frame: [21, 74, 13], brow: 1.2, open: 5, thick: 2, mouth: 'frown', nose: 13, beard: 5, hair: INK.leather, lip: 2, wear: fur(INK.sand), hat: kettles(INK.iron, INK.sand) }),
  ponsCaptain: person({ frame: [22, 72, 14], brow: 0.8, open: 4, thick: 2, mouth: 'shout', nose: 15, beard: 6, hair: INK.leather, lip: 5, wear: plate(INK.iron), hat: beavers(INK.sea, INK.jin, INK.leather) }),
  richemontCaptain: person({ skin: INK.tan, frame: [19, 72, 10], brow: 0.8, open: 4, thick: 2, nose: 12, beard: 3, hair: INK.yellow, lip: 4, wear: tabard(INK.dong, INK.leather), hat: kettles(INK.steel, INK.dong) }),
  genzacCaptain: person({ skin: INK.pale, frame: [19, 74, 14], brow: 1.2, open: 5, thick: 2, nose: 12, beard: 4, hair: INK.xiongnu, lip: 5, under: crossbow, wear: fur(INK.france), hat: nasals(INK.steel, INK.cream) }),
  taillebourgCaptain: person({ skin: INK.pale, frame: [23, 75, 9], brow: 2, open: 3, thick: 3, mouth: 'shout', nose: 15, hair: INK.xiongnu, lip: 5, under: sword, wear: fur(INK.stone), hat: nasals(INK.steel, INK.sea) }),
  rancogne: person({ skin: INK.tan, frame: [22, 76, 12], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 5, hair: INK.silver, lip: 5, wear: tabard(INK.leaf, INK.black), hat: mailed(INK.iron), over: wrinkles }),
  vezian: person({ skin: INK.pale, frame: [23, 73, 12], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 6, hair: INK.silver, lip: 5, under: sword, wear: fur(INK.jin), hat: mailed(INK.iron), over: wrinkles }),
  eliasPerigord: person({ skin: INK.tan, frame: [21, 76, 13], brow: 2, open: 4, thick: 3, nose: 11, beard: 2, hair: INK.leather, lip: 5, under: spear, wear: tabard(INK.leaf, INK.sand), hat: bowls(INK.leather) }),
  buffiereLord: person({ skin: INK.pale, frame: [24, 76, 12], brow: 0.4, open: 4, thick: 3, nose: 15, beard: 4, hair: INK.silver, lip: 2, under: sword, wear: tabard(INK.sea, INK.leaf), hat: hairs(INK.silver), over: wrinkles }),
  guilhemAngouleme: person({ frame: [24, 72, 13], brow: 0.4, open: 4, thick: 3, nose: 12, hair: INK.silver, lip: 5, under: sword, wear: plate(INK.steel), hat: nasals(INK.iron, INK.sea), over: wrinkles }),
  raymondBrun: person({ skin: INK.pale, frame: [21, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 2, hair: INK.xiongnu, lip: 5, wear: tabard(INK.dong, INK.france), hat: kettles(INK.steel, INK.dong) }),
  geoffreyBrittany: person({ skin: INK.pale, frame: [19, 72, 8], brow: 1.2, open: 3, thick: 2, mouth: 'smile', nose: 14, hair: INK.leather, lip: 2, wear: tabard(INK.black, INK.snow), hat: bowls(INK.leather) }),
  curbaran: person({ skin: INK.tan, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 6, hair: INK.black, lip: 4, under: axe, wear: scaled(INK.leather), hat: kettles(INK.iron, INK.black), over: scarred(28, 48) }),
  bertranBorn: person({ skin: INK.tan, frame: [20, 75, 9], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 15, chin: 6, hair: INK.black, lip: 4, under: lute, wear: tabard(INK.rome, INK.yellow), hat: beavers(INK.dong, INK.bronze, INK.black) }),
  excideuilCaptain: person({ skin: INK.pale, frame: [23, 74, 14], brow: 1.6, open: 3, thick: 3, mouth: 'shout', nose: 15, hair: INK.silver, lip: 2, under: sword, wear: plate(INK.steel), hat: mailed(INK.iron), over: wrinkles }),
  raymondToulouse: person({ skin: INK.pale, frame: [24, 73, 12], brow: 0.8, open: 3, thick: 2, mouth: 'shout', nose: 11, beard: 3, hair: INK.leather, lip: 3, wear: fur(INK.sea), hat: beavers(INK.sea, INK.qin, INK.leather) }),
  seilhun: person({ skin: INK.pale, frame: [20, 74, 14], brow: 1.6, open: 3, thick: 2, nose: 14, hair: INK.black, lip: 3, wear: fur(INK.egypt), hat: kettles(INK.steel, INK.egypt) }),
  rochesCaptain: person({ skin: INK.tan, frame: [23, 75, 11], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 13, beard: 2, hair: INK.leather, lip: 4, wear: plate(INK.iron), hat: hairs(INK.leather) }),
  drogoMello: person({ skin: INK.pale, frame: [24, 72, 14], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 6, hair: INK.silver, lip: 3, wear: tabard(INK.bronze, INK.leaf), hat: beavers(INK.bronze, INK.leaf, INK.silver), over: wrinkles }),
  ferteConstable: person({ skin: INK.pale, frame: [22, 75, 15], brow: 1.2, open: 3, thick: 3, nose: 13, beard: 5, hair: INK.leather, lip: 4, under: spear, wear: tabard(INK.qin, INK.leather), hat: kettles(INK.iron, INK.qin) }),
  toursCaptain: person({ skin: INK.pale, frame: [20, 73, 15], brow: 0.8, open: 5, thick: 2, mouth: 'frown', nose: 14, hair: INK.leather, lip: 4, wear: fur(INK.cream), hat: beavers(INK.cream, INK.dong, INK.leather) }),
  murdoc: person({ skin: INK.tan, frame: [20, 74, 10], brow: 0.8, open: 3, thick: 2, nose: 14, beard: 1, hair: INK.xiongnu, lip: 2, under: sword, wear: tabard(INK.qin, INK.sea), hat: nasals(INK.iron, INK.sea) }),
  wendeval: person({ frame: [20, 74, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: INK.yellow, lip: 3, under: spear, wear: fur(INK.black), hat: bowls(INK.yellow) }),
  beaumontLord: person({ skin: INK.pale, frame: [24, 74, 13], brow: 1.2, open: 3, thick: 2, nose: 11, hair: INK.silver, lip: 3, under: sword, wear: tabard(INK.rome, INK.qin), hat: nasals(INK.steel, INK.rome), over: wrinkles }),
  lochesCaptain: person({ skin: INK.pale, frame: [19, 75, 12], brow: 2, open: 3, thick: 2, mouth: 'frown', nose: 12, hair: INK.yellow, lip: 5, under: spear, wear: tabard(INK.pompey, INK.cream), hat: mailed(INK.iron) }),
  aimarAngouleme: person({ skin: INK.pale, frame: [20, 74, 13], brow: 2, open: 3, thick: 2, mouth: 'frown', nose: 13, hair: INK.xiongnu, lip: 5, wear: plate(INK.iron), hat: kettles(INK.iron, INK.bronze) }),
  beauvais: person({ frame: [25, 76, 17], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 3, hair: INK.black, lip: 3, under: mace, wear: cross(INK.dong, INK.yellow), hat: mitres(INK.dong) }),
  andreVitre: person({ skin: INK.pale, frame: [22, 72, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, beard: 2, hair: INK.leather, lip: 5, under: sword, wear: fur(INK.leather), hat: hairs(INK.leather) }),
  cadoc: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 1, hair: INK.black, lip: 4, under: crossbow, wear: jack(INK.leather), hat: kettles(INK.iron, INK.france), over: scarred(60, 52) }),
  valeryCaptain: person({ skin: INK.tan, frame: [23, 73, 11], brow: 0.4, open: 3, thick: 3, nose: 12, beard: 4, hair: INK.yellow, lip: 5, wear: plate(INK.iron), hat: nasals(INK.iron, INK.leaf) }),
  danguLord: person({ frame: [19, 74, 15], brow: 1.6, open: 5, thick: 3, mouth: 'frown', nose: 15, beard: 6, hair: INK.black, lip: 5, under: sword, wear: fur(INK.jin), hat: kettles(INK.steel, INK.jin) }),
  courcellesLord: person({ skin: INK.pale, frame: [22, 75, 10], brow: 2, open: 3, thick: 4, nose: 15, hair: INK.leather, lip: 2, under: spear, wear: fur(INK.sand), hat: nasals(INK.iron, INK.leather) }),
  montmorency: person({ frame: [19, 75, 15], brow: 0.4, open: 4, thick: 4, nose: 13, beard: 3, hair: INK.black, lip: 2, wear: tabard(INK.egypt, INK.jin), hat: hairs(INK.black) }),
  pierreBrun: person({ skin: INK.tan, frame: [24, 75, 10], brow: 0.4, open: 4, thick: 3, nose: 15, beard: 1, hair: INK.yellow, lip: 5, under: sword, wear: tabard(INK.pompey, INK.leather), hat: kettles(INK.steel, INK.pompey) }),
  basileP: person({ skin: INK.pale, frame: [19, 72, 9], brow: 1.2, open: 6, thick: 3, mouth: 'frown', nose: 12, hair: INK.leather, under: crossbow, wear: jack(INK.stone), hat: bowls(INK.leather), over: pan }),

  // ---- 섬과 바다의 사람
  minsterKeeper: person({ skin: INK.tan, frame: [20, 74, 11], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 11, beard: 4, hair: INK.black, lip: 2, under: spear, wear: jack(INK.france), hat: kettles(INK.iron, INK.sand) }),
  lombardChief: person({ skin: INK.tan, frame: [22, 74, 9], brow: 2, open: 5, thick: 2, mouth: 'shout', nose: 13, beard: 2, hair: INK.leather, lip: 4, under: spear, wear: jack(INK.sand), hat: winds(INK.bronze) }),
  jordanPin: person({ skin: INK.tan, frame: [22, 76, 13], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: INK.black, lip: 5, under: spear, wear: jack(INK.jin), hat: kettles(INK.iron, INK.bronze) }),
  margarito: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 5, hair: INK.black, lip: 5, wear: scaled(INK.bronze), hat: winds(INK.sea), over: scarred(30, 50) }),
  limassolCaptain: person({ skin: INK.tan, frame: [22, 73, 15], brow: 1.2, open: 4, thick: 4, nose: 11, beard: 4, hair: INK.leather, lip: 5, under: spear, wear: scaled(INK.steel), hat: winds(INK.bronze) }),
  isaac: person({ skin: INK.tan, frame: [22, 75, 12], brow: 1.8, open: 5, thick: 4, mouth: 'frown', nose: 15, beard: 6, hair: INK.black, lip: 5, wear: sleeve(INK.dong), hat: diadem(INK.black, INK.sea) }),
  kyreniaKeeper: person({ skin: INK.tan, frame: [24, 76, 13], brow: 2, open: 3, thick: 3, nose: 13, beard: 1, hair: INK.leather, lip: 3, under: sword, wear: scaled(INK.iron), hat: winds(INK.black) }),
  didemusKeeper: person({ skin: INK.tan, frame: [22, 74, 10], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 4, hair: INK.leather, lip: 3, under: bow, wear: jack(INK.rome), hat: kettles(INK.iron, INK.leaf) }),
  buffaventoKeeper: person({ skin: INK.tan, frame: [19, 73, 10], brow: 2, open: 3, thick: 3, mouth: 'shout', nose: 12, hair: INK.black, lip: 4, under: bow, wear: scaled(INK.bronze), hat: spires(INK.bronze, INK.sand) }),

  // ---- 이슬람의 장수
  bigShipEmir: person({ skin: INK.tan, frame: [21, 72, 15], brow: 2, open: 3, thick: 2, nose: 12, beard: 4, lip: 5, under: bow, wear: quilt(INK.cream), hat: winds(INK.stone, { cap: INK.cream }) }),
  ayazTawil: person({ skin: INK.tan, frame: [23, 76, 13], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 2, lip: 6, under: spear, wear: scaled(INK.bronze), hat: spires(INK.bronze, INK.yellow) }),
  darumEmir: person({ skin: INK.tan, frame: [19, 73, 9], brow: 1.2, open: 3, thick: 2, mouth: 'smile', nose: 14, beard: 2, lip: 3, under: scimitar, wear: sleeve(INK.leather), hat: spires(INK.iron, INK.pompey) }),
  mirabelEmir: person({ skin: INK.tan, frame: [23, 75, 9], brow: 2, open: 3, thick: 2, mouth: 'frown', nose: 15, beard: 2, lip: 3, under: bow, wear: sleeve(INK.black), hat: spires(INK.steel, INK.leather) }),
  bedouinSheikh: person({ skin: INK.tan, frame: [20, 73, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 4, lip: 2, under: bow, wear: quilt(INK.sand), hat: winds(INK.egypt, { tail: true }) }),
  gateEmir: person({ skin: INK.tan, frame: [20, 76, 10], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 0, lip: 4, under: bow, wear: scaled(INK.bronze), hat: winds(INK.rome, { tail: true }) }),
  furbiaEmir: person({ skin: INK.tan, frame: [21, 74, 10], brow: 1.2, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 0, lip: 4, under: scimitar, wear: scaled(INK.steel), hat: winds(INK.bronze, { tail: true }) }),
  qaysac: person({ skin: INK.tan, frame: [20, 76, 15], brow: 0.4, open: 3, thick: 2, nose: 15, beard: 4, lip: 3, under: spear, wear: scaled(INK.black), hat: winds(INK.stone, { tail: true }) }),
  ambushEmir: person({ skin: INK.tan, frame: [22, 76, 11], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 4, lip: 3, under: spear, wear: sleeve(INK.sand), hat: winds(INK.dong, { tail: true }) }),
  aslam: person({ skin: INK.tan, frame: [22, 74, 12], brow: 1.2, open: 5, thick: 3, nose: 14, beard: 2, lip: 4, under: spear, wear: sleeve(INK.sand), hat: winds(INK.qin, { cap: INK.sand }) }),
  falakDin: person({ skin: INK.tan, frame: [24, 76, 13], brow: 1.2, open: 5, thick: 3, mouth: 'frown', nose: 12, beard: 2, lip: 3, under: bow, wear: sleeve(INK.stone), hat: winds(INK.france, { cap: INK.stone }) }),
  jaffaEmir: person({ skin: INK.tan, frame: [22, 73, 11], brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12, beard: 0, lip: 2, under: spear, wear: quilt(INK.sand), hat: spires(INK.steel, INK.stone) }),

  // ---- 이야기의 사람
  eleanor: person({ skin: INK.pale, frame: [20, 74, 9], brow: 0.8, open: 4, thick: 1, nose: 14, lash: true, wear: fur(INK.pompey, INK.snow), hat: queen(INK.pompey, INK.rome), over: wrinkles }),
  hodierna: person({ skin: INK.pale, frame: [22, 72, 13], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: bodice(INK.leather), hat(p) { wimple(p, INK.snow, INK.cream); } }),
  berengaria: person({ skin: INK.pale, frame: [19, 71, 8], brow: -0.4, open: 6, thick: 1, mouth: 'smile', nose: 11, lash: true, wear: sleeve(INK.snow), hat: both(veils(INK.leaf), diadem(INK.hair, INK.leaf)) }),
  joanna: person({ skin: INK.pale, frame: [20, 72, 9], brow: 0.8, open: 6, thick: 2, mouth: 'smile', nose: 12, lash: true, wear: fur(INK.rome, INK.snow), hat: both(veils(INK.cream), diadem(INK.xiongnu, INK.rome)) }),
  tancred: person({ skin: INK.tan, frame: [21, 69, 13], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 3, hair: INK.black, lip: 3, wear: sleeve(INK.leaf), hat: crowned(INK.black, INK.leaf) }),
  leopold: person({ skin: INK.pale, frame: [23, 74, 14], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 13, beard: 2, hair: INK.yellow, lip: 3, wear: tabard(INK.rome, INK.snow), hat: beavers(INK.rome, INK.snow, INK.yellow) }),
  henryVI: person({ skin: INK.pale, frame: [18, 74, 8], brow: 1, open: 3, thick: 2, mouth: 'frown', nose: 15, hair: INK.leather, lip: 2, wear: fur(INK.yellow, INK.black), hat: crowned(INK.leather, INK.france) }),
};
