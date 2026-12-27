import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { both, desert, furs, jar, linen, shaggy, shieldB, topknot, whip } from './portraits-belisarius.js';
import { axe, habit, quill } from './portraits-jeanne.js';
import { book, bow, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { kaftan, kavuk, mace, mirror } from './portraits-suleiman.js';
import { ankus, bandana, bare, boqta, brigandine, capOf, coat, drum, felt, flapsOf, flask, goatHorn, jewelled, khud, pagri, plated, scarf, tear, tug, wild, wine, wound } from './portraits-timur.js';

// 바부르 편의 인물. 바부르의 눈 밑 흉터를 비롯해 생김새는 거의 모두 각색이다.
// 뾰족한 속모자에 감은 터번과 백로 깃, 앞을 여민 긴 겉옷은 악바르 때 그린 『바부르나마』의 그림을 따랐다.

// ---- 손에 든 것

const melon = (p) => {
  p.paint(ellipse(82, 82, 17, 13, -8), INK.yellow, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 82 + (y - 82) * 0.2)) % 5 === 0 ? -1.4 : 0.3) });
  p.paint(curve([[80, 71], [82, 64], [90, 60], [87, 66], [85, 72]]), INK.leaf, { tone: 0.6 });
};
// 대나무 붓과 펼친 책
const memoir = (p) => {
  p.place(0.82, 17, -10);
  p.paint(shape([[62, 78], [82, 72], [100, 78], [100, 102], [82, 96], [62, 102]], { round: 0.1 }), INK.leather, { tone: 0.3 });
  p.paint(shape([[65, 77], [82, 71], [82, 94], [65, 99]], { round: 0.1 }), INK.cream, { tone: 0.8, detail: (x, y) => (Math.floor(y - (82 - x) * 0.3) % 4 === 0 && x > 67 && x < 80 ? -2 : 0.2) });
  p.paint(shape([[82, 71], [98, 77], [98, 99], [82, 94]], { round: 0.1 }), INK.cream, { tone: 0.5, detail: (x, y) => (Math.floor(y + (82 - x) * 0.3) % 4 === 0 && x > 84 && x < 94 ? -2 : 0.2) });
  p.paint(limb(76, 88, 1.2, 94, 58, 1.4), INK.bamboo, { tone: 0.8 });
  p.place();
};
// 불심지를 물린 긴 총
const matchlock = (p) => {
  p.paint(limb(88, -8, 2, 80, 70, 2.6), INK.iron, { tone: 0.7 }).paint(limb(81, 60, 3.4, 76, 104, 5), INK.leather, { tone: 0.5 });
  for (const y of [10, 32, 54]) p.paint(limb(84.6 - y * 0.1, y, 3, 88.6 - y * 0.1, y, 3), INK.bronze, { tone: 0.9 });
  p.paint(curve([[82, 66], [92, 62], [93, 69], [88, 74], [82, 74]]), INK.bronze, { tone: 0.8 }).paint(ellipse(92, 61, 2, 2), INK.rome, { tone: 1.2 });
};
// 돌 포탄과 화약 뿔
const stoneShot = (p) => p.paint(ellipse(83, 86, 16, 16), INK.rock, { tone: 0.5, detail: (x, y) => (Math.sin(x * 1.7) + Math.cos(y * 1.9) > 1.3 ? -1 : 0.2) }).paint(curve([[68, 66], [80, 56], [94, 58], [92, 64], [81, 64], [73, 71]]), INK.hide, { tone: 0.7 });
const beads = (p) => { for (let k = 0; k < 12; k++) p.paint(ellipse(82 + Math.sin(k * 0.56) * 11, 82 - Math.cos(k * 0.56) * 13, 2.3, 2.3), INK.leather, { tone: 0.9 }); p.paint(curve([[80, 95], [84, 95], [86, 103], [78, 103]]), INK.rome, { tone: 0.6, detail: strands }); };
// 온 세상이 이틀 반을 먹는다는 돌
const diamond = (p) => p.paint(shape([[74, 60], [79, 52], [91, 52], [96, 60], [85, 78]], { round: 0.05 }), INK.goth, { tone: 1, detail: (x, y) => (Math.abs(y - 60) < 0.9 || Math.abs((x - 85) * 1.4 + (y - 69) * 0.7) < 1 ? 1.4 : -0.1) });
const poison = (p) => p.paint(ellipse(83, 88, 16, 7), INK.bronze, { tone: 0.6 }).paint(ellipse(83, 86, 12, 4.4), INK.cream, { tone: 0.8 }).paint(shape([[74, 66], [90, 64], [88, 78], [76, 78]], { round: 0.1 }), INK.cream, { tone: 0.7 }).paint(limb(75, 70, 1, 90, 72, 1), INK.rome, { tone: 0.8 });
const goose = (p) => p.paint(ellipse(83, 92, 17, 6), INK.steel, { tone: 0.8 }).paint(ellipse(84, 82, 12, 9), INK.adobe, { tone: 0.7, detail: strands }).paint(limb(74, 80, 3, 68, 72, 2.2), INK.adobe, { tone: 0.8 }).paint(ellipse(67, 71, 2.6, 2.6), INK.cream, { tone: 0.8 });
const staffStick = (p) => p.paint(curve([[80, 104], [81, 40], [78, 26], [83, 18], [88, 28], [85, 42], [85, 104]]), INK.leather, { tone: 0.6 });
const lute = (p) => p.paint(ellipse(84, 88, 12, 14), INK.leather, { tone: 0.8 }).paint(limb(84, 76, 2, 88, 28, 1.8), INK.leather, { tone: 0.6 }).paint(ellipse(84, 88, 3, 3), INK.black, { tone: 0 }).paint(limb(83, 98, 0.8, 88, 30, 0.8), INK.cream, { tone: 0.9 });
const katar = (p) => p.paint(shape([[84, 34], [92, 66], [76, 66]], { round: 0.1 }), INK.steel, { tone: 0.9, detail: (x) => (Math.abs(x - 84) < 1 ? 1.4 : 0) }).paint(limb(76, 68, 2, 92, 68, 2), INK.bronze, { tone: 0.9 }).paint(limb(76, 68, 1.8, 76, 92, 1.8), INK.bronze, { tone: 0.7 }).paint(limb(92, 68, 1.8, 92, 92, 1.8), INK.bronze, { tone: 0.7 }).paint(limb(76, 80, 1.8, 92, 80, 1.8), INK.bronze, { tone: 0.8 });
const trident = (p) => { p.paint(limb(84, 14, 1.8, 82, 104, 2), INK.leather, { tone: 0.6 }); for (const x of [74, 84, 94]) p.paint(limb(x, 14, 1.8, x, -4, 0.9), INK.steel, { tone: 0.9 }); p.paint(limb(74, 15, 1.9, 94, 15, 1.9), INK.steel, { tone: 0.7 }); };
const rose = (p) => { p.paint(limb(84, 78, 1.4, 80, 104, 1.6), INK.leaf, { tone: 0.5 }); for (const [x, y, r] of [[84, 70, 8], [80, 72, 5], [88, 73, 5], [84, 68, 4]]) p.paint(ellipse(x, y, r, r * 0.9), INK.rome, { tone: 0.4 + (8 - r) * 0.15 }); };

// ---- 모자

// 백로 깃을 꽂은 터번. 가운데 보석이 빛난다.
const royal = ({ cloth = INK.snow, peak = INK.babur, gem = INK.rome } = {}) => (p) => {
  for (const [k, tone] of [[8, 0.2], [0, 0.9]]) p.paint(curve([[56, 14], [58, -4 + k * 0.4], [66, -17 + k], [80, -20 + k], [90 + k * 0.4, -10 + k], [80, -10 + k], [68, -2 + k], [62, 16]]), INK.snow, { tone, detail: strands });
  wound({ cloth, peak, gem })(p);
  for (let x = 30; x < 70; x += 5) p.paint(ellipse(x, 31.5 - Math.abs(x - 48) * 0.06, 1.4, 1.5), INK.bronze, { tone: 1 });
};
// 두건으로 머리를 묶고 밀짚모자를 뒤로 넘긴 정원지기
const strawBack = (band) => (p) => {
  p.paint(ellipse(48, 16, 39, 24), INK.bamboo, { tone: 0.3, detail: (x, y) => (Math.floor(Math.hypot(x - 48, (y - 16) * 1.6)) % 5 === 0 ? -1.2 : Math.floor(x + y) % 4 === 0 ? -0.4 : 0.2) });
  p.paint(curve([[24, 44], [20, 26], [30, 11], [48, 7], [66, 11], [76, 26], [72, 44], [69, 32], [58, 24], [48, 26], [36, 24], [27, 33]]), INK.black, { tone: 0.6, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 23, 36], [48 + side * 30, 52], [48 + side * 29, 78], [48 + side * 24, 90], [48 + side * 20, 76], [48 + side * 22, 54]]), INK.black, { tone: 0.6, detail: (x, y) => (Math.floor(y + side * (x - 48) * 0.6) % 6 === 0 ? -1.4 : 0.4) }).paint(ellipse(48 + side * 24, 88, 3, 3), band, { tone: 1 });
  p.paint(curve([[23, 29], [32, 18], [48, 14], [64, 18], [73, 29], [62, 23], [48, 21], [34, 23]]), band, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 === 0 ? 1.4 : 0) });
};
const nashtar = (p) => { p.paint(shape([[68, 72], [100, 72], [100, 100], [68, 100]], { round: 0.1 }), INK.leather, { tone: 0.5 }).paint(shape([[71, 75], [97, 75], [97, 97], [71, 97]], { round: 0.1 }), INK.cream, { tone: 0.5 }); for (const [x, h] of [[76, 14], [82, 17], [88, 12], [94, 16]]) p.paint(limb(x, 79, 1.2, x, 79 + h, 1.5), INK.steel, { tone: 0.9 }); };

const M = { frame: [22, 73, 14], nose: 10, skin: INK.tan, hair: INK.black };
const T = { frame: [21, 74, 12], nose: 12, skin: INK.tan, hair: INK.black };
const D = { frame: [21, 74, 12], nose: 13, skin: INK.tan, hair: INK.black };
const G = INK.babur, U = INK.uzbek, R = INK.rajput;

export const BABUR = {
  // ---- 바부르와 식구들
  nader: person({...T,skin:INK.tan,frame:[23,76,14],brow:1.8,open:4,thick:4,nose:15,beard:8,lip:5,wear:plated(INK.iron,G),hat:felt({crown:INK.rome,brim:INK.black,gem:G,plume:INK.cream})}),
  naderGuard: person({...M,frame:[23,75,12],brow:1.2,open:4,nose:12,lip:4,wear:mirror(INK.iron),hat:khud({metal:INK.iron,trim:G})}),
  naderBow: person({...T,frame:[20,75,11],brow:1.5,open:3,nose:11,beard:4,wear:coat(INK.rome,G),hat:felt({crown:INK.iron,brim:INK.hide})}),
  naderScout: person({...M,frame:[19,73,10],brow:2,open:4,nose:12,lip:3,wear:coat(INK.iron,G),hat:felt({crown:INK.rome,brim:INK.iron})}),
  naderAid: person({...T,frame:[21,76,12],brow:.4,open:4,nose:14,beard:6,hair:INK.silver,under:flask,wear:coat(INK.leaf,G),hat:royal({cloth:INK.cream,peak:INK.leaf})}),
  babur: person({ ...T, skin: INK.skin, frame: [21, 75, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', chin: 11, lip: 6, under: memoir, wear: plated(INK.bronze, G), hat: royal(), over: scarred(35, 52) }),
  gulnarB: person({ ...T, frame: [19, 71, 9], brow: 0, open: 6, thick: 1, mouth: 'smile', nose: 9, lash: true, under: melon, wear: linen(INK.adobe), hat: strawBack(G) }),
  aisanD: person({ ...M, frame: [20, 74, 11], brow: 1.4, open: 3, thick: 2, mouth: 'calm', hair: INK.silver, lash: true, under: staffStick, wear: furs(INK.rome, INK.hide), hat: boqta(INK.rome, INK.water), over: wrinkles }),
  jahangirB: person({ ...T, skin: INK.skin, frame: [20, 72, 10], brow: 0.4, open: 4, thick: 2, mouth: 'frown', lip: 3, under: wine, wear: coat(INK.yellow, G), hat: felt({ crown: INK.yellow, brim: INK.hide, gem: G, plume: INK.black }) }),
  nasirB: person({ ...T, skin: INK.skin, frame: [20, 72, 11], brow: 0.8, open: 5, thick: 2, mouth: 'smile', chin: 3, under: scimitar, wear: mirror(INK.water), hat: khud({ metal: INK.steel, trim: INK.water, pennon: G }) }),
  khanMirzaB: person({ ...M, skin: INK.skin, frame: [20, 72, 10], brow: -0.8, open: 5, thick: 2, mouth: 'frown', lip: 3, under: flask, wear: coat(INK.leaf, INK.sand), hat: felt({ crown: INK.leaf, brim: INK.sand, plume: INK.rome }) }),
  humayunB: person({ ...T, skin: INK.skin, frame: [19, 72, 9], brow: 0.2, open: 6, thick: 2, nose: 11, chin: 4, lip: 3, under: diamond, wear: plated(INK.steel, INK.goth), hat: royal({ cloth: INK.cream, peak: INK.goth, gem: INK.water }) }),
  askariB: person({ ...T, skin: INK.skin, frame: [18, 69, 9], brow: 0.8, open: 6, thick: 2, mouth: 'smile', nose: 9, under: bow, wear: brigandine(G, INK.bronze), hat: khud({ metal: INK.bronze, trim: G, gems: INK.leaf }) }),
  khanzadaB: person({ ...T, skin: INK.skin, frame: [19, 74, 8], brow: 0.4, open: 4, thick: 1, lash: true, under: book, wear: jewelled(U), hat: scarf(INK.snow, U) }),
  mahimB: person({ ...T, skin: INK.pale, frame: [19, 72, 8], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, under: rose, wear: jewelled(G), hat: scarf(G, INK.rome) }),
  gulbadanB: person({ ...T, skin: INK.skin, frame: [18, 67, 9], brow: 0.2, open: 7, thick: 1, mouth: 'smile', nose: 7, lash: true, under: quill, wear: jewelled(INK.persia), hat: scarf(INK.persia, INK.yellow) }),
  // ---- 스승과 신하
  khwajaQazi: person({ ...T, frame: [19, 76, 8], brow: -0.2, open: 4, thick: 2, beard: 13, lip: 5, hair: INK.silver, under: beads, wear: habit(INK.leaf, INK.cream), hat: wound({ cloth: INK.snow, peak: INK.leaf, tail: false }), over: wrinkles }),
  ahrarK: person({ ...T, frame: [18, 77, 8], brow: -0.6, open: 3, thick: 2, mouth: 'smile', beard: 15, lip: 4, hair: INK.snow, under: staffStick, wear: habit(INK.snow, INK.sand), hat: wound({ cloth: INK.snow, peak: INK.water, tail: true }), over: wrinkles }),
  atakaB: person({ ...M, brow: 0.2, open: 4, thick: 2, mouth: 'smile', chin: 10, lip: 5, hair: INK.iron, under: nashtar, wear: furs(INK.water, INK.cream), hat: capOf(INK.water, INK.cream) }),
  qasimQ: person({ ...M, brow: 1, open: 3, thick: 4, chin: 9, lip: 9, hair: INK.iron, under: scimitar, wear: plated(INK.iron, G), hat: khud({ metal: INK.steel, trim: G, plume: INK.snow }), over: wrinkles }),
  nuyanK: person({ ...M, frame: [20, 71, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', chin: 2, under: sword, wear: brigandine(INK.rome), hat: felt({ crown: INK.rome, brim: INK.hide, plume: INK.snow, hair: INK.black }) }),
  sayyidQasimB: person({ ...T, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 3, beard: 4, lip: 6, under: axe, wear: plated(INK.leather, INK.cream), hat: khud({ metal: INK.iron, trim: INK.leather, nasal: true }) }),
  qambarAliB: person({ ...M, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 4, mouth: 'shout', beard: 2, lip: 5, under: goatHorn, wear: furs(INK.hide, INK.black), hat: shaggy(INK.black, INK.leather) }),
  waisL: person({ ...T, brow: -0.4, open: 3, thick: 3, mouth: 'smile', beard: 6, lip: 5, hair: INK.leather, under: spear, wear: coat(INK.adobe, INK.water), hat: wound({ cloth: INK.cream, peak: INK.adobe, gem: INK.leaf }) }),
  kuchB: person({ ...M, brow: 2, open: 5, thick: 4, mouth: 'shout', lip: 6, under: shieldB(INK.yellow), wear: brigandine(INK.leather, INK.yellow), hat: khud({ metal: INK.iron, trim: INK.yellow, pennon: INK.yellow }) }),
  shirimT: person({ ...M, brow: -1, open: 5, thick: 3, mouth: 'frown', chin: 7, lip: 7, hair: INK.iron, under: whip, wear: furs(INK.leaf, INK.hide), hat: flapsOf(INK.leaf, INK.hide) }),
  dostB: person({ ...M, frame: [22, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'smile', beard: 3, lip: 8, under: spear, wear: plated(INK.steel, INK.rome), hat: khud({ metal: INK.steel, trim: INK.rome, plume: INK.rome }), over: scarred(57, 50) }),
  kichikB: person({ ...T, frame: [20, 72, 11], brow: 1.2, open: 5, thick: 3, mouth: 'smile', lip: 4, under: scimitar, wear: mirror(INK.leaf), hat: khud({ metal: INK.bronze, trim: INK.leaf, pennon: INK.leaf }) }),
  aliMubashirB: person({ ...M, brow: 1.2, open: 3, thick: 3, lip: 6, chin: 4, under: bow, wear: coat(INK.leather, INK.bronze), hat: capOf(INK.rome, INK.hide) }),
  babaSherzad: person({ ...T, frame: [23, 74, 15], brow: 2.2, open: 4, thick: 5, mouth: 'shout', beard: 5, lip: 7, hair: INK.ginger, under: sword, wear: bare(INK.tan, INK.yellow), hat: shaggy(INK.yellow, INK.black), over: scarred(35, 50) }),
  ibrahimSaru: person({ ...M, frame: [21, 73, 12], brow: 0.6, open: 4, thick: 3, chin: 6, lip: 5, hair: INK.sand, under: bow, wear: brigandine(INK.water), hat: shaggy(INK.sand, INK.leather) }),
  baqiC: person({ ...T, frame: [20, 75, 10], brow: 1.2, open: 3, thick: 2, mouth: 'smile', beard: 7, lip: 6, hair: INK.leather, under: jar, wear: kaftan(INK.persia, INK.bronze), hat: wound({ cloth: INK.sand, peak: INK.persia, gem: INK.water }) }),
  ahmadYusufB: person({ ...T, brow: 0.6, open: 5, thick: 3, chin: 5, lip: 4, under: bow, wear: plated(INK.leather, INK.leaf), hat: wound({ cloth: INK.cream, peak: INK.leaf }) }),
  tingriB: person({ ...M, brow: 1.8, open: 4, thick: 4, mouth: 'frown', lip: 8, under: mace, wear: plated(INK.iron, null, INK.leaf), hat: khud({ metal: INK.iron, trim: INK.leaf, plume: INK.black }) }),
  khwajaKalanB: person({ ...T, frame: [21, 75, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', beard: 6, lip: 6, under: lute, wear: coat(INK.goth, INK.cream), hat: wound({ cloth: INK.cream, peak: INK.goth, gem: INK.leaf }) }),
  nizamK: person({ ...T, frame: [20, 76, 10], brow: 0.6, open: 3, thick: 3, beard: 10, lip: 5, hair: INK.iron, under: quill, wear: kaftan(G, INK.snow), hat: wound({ cloth: INK.snow, peak: G, gem: INK.yellow }) }),
  aliquliU: person({ ...T, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', beard: 8, lip: 8, hair: INK.iron, under: matchlock, wear: linen(INK.leather), hat: bandana(INK.rome), over: wrinkles }),
  mustafaRumi: person({ ...T, skin: INK.skin, brow: 1.2, open: 4, thick: 3, nose: 14, lip: 10, under: stoneShot, wear: kaftan(INK.osman, INK.bronze), hat: kavuk({ cap: INK.osman, gem: INK.leaf }) }),
  chinTimurB: person({ ...M, skin: INK.skin, brow: 1.2, open: 3, thick: 3, mouth: 'smile', chin: 5, lip: 6, under: bow, wear: plated(INK.bronze, INK.steppe), hat: felt({ crown: INK.steppe, brim: INK.snow, plume: INK.black, gem: INK.water, hair: INK.black }) }),
  mahdiKhwajaB: person({ ...T, frame: [22, 75, 13], brow: 0.8, open: 4, thick: 3, beard: 9, lip: 6, under: shieldB(U), wear: plated(INK.steel, U), hat: wound({ cloth: INK.cream, peak: U, gem: INK.rome }) }),
  malikQasimB: person({ ...M, frame: [22, 73, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', lip: 9, chin: 3, under: tug, wear: furs(INK.steppe, INK.black), hat: topknot(INK.black, G) }),
  jangjangB: person({ ...M, frame: [23, 74, 15], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 1, under: axe, wear: brigandine(INK.rome, INK.steel), hat: khud({ metal: INK.steel, trim: INK.rome, nasal: true }), over: both(scarred(56, 50), scarred(36, 60)) }),
  abdulazizB: person({ ...T, frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', lip: 5, under: whip, wear: mirror(INK.yellow), hat: khud({ metal: INK.steel, trim: INK.yellow, plume: INK.yellow }) }),
  yunusAliB: person({ ...T, frame: [21, 74, 13], brow: 0.4, open: 4, thick: 3, chin: 8, lip: 7, under: shieldB(INK.leaf), wear: plated(INK.leather, INK.leaf), hat: khud({ metal: INK.steel, trim: INK.leaf, gems: INK.water }) }),
  junaidB: person({ ...T, frame: [22, 74, 13], brow: 1, open: 3, thick: 4, beard: 5, lip: 9, hair: INK.leather, under: spear, wear: brigandine(INK.goth), hat: khud({ metal: INK.bronze, trim: INK.goth, pennon: INK.goth }) }),
  aisanTimurB: person({ ...M, brow: 1.2, open: 4, thick: 3, mouth: 'smile', lip: 7, under: bow, wear: furs(INK.water, INK.hide), hat: hairs(INK.black) }),
  oldWomanB: person({ ...T, frame: [18, 73, 8], brow: -0.8, open: 3, thick: 1, mouth: 'smile', nose: 12, hair: INK.snow, under: staffStick, wear: linen(INK.sand), hat: scarf(INK.adobe, INK.cream), over: wrinkles }),
  // ---- 페르가나와 사마르칸트의 적
  uzunHasanB: person({ ...M, frame: [19, 76, 9], brow: 1.4, open: 3, thick: 3, chin: 11, lip: 7, under: scimitar, wear: coat(INK.steppe, INK.black), hat: felt({ crown: INK.black, brim: INK.steppe, gem: INK.rome }) }),
  tambalB: person({ ...M, frame: [23, 74, 15], brow: 2, open: 3, thick: 5, mouth: 'smile', beard: 3, lip: 9, under: tug, wear: plated(INK.leather, INK.steppe), hat: khud({ metal: INK.iron, trim: INK.steppe, plume: INK.black }), over: scarred(34, 48) }),
  galpukS: person({ ...M, brow: 1.6, open: 4, thick: 4, mouth: 'frown', lip: 6, hair: INK.ginger, under: mace, wear: furs(INK.steppe, INK.hide), hat: flapsOf(INK.steppe, INK.hide) }),
  bayazidTB: person({ ...M, frame: [21, 73, 12], brow: 0.6, open: 3, thick: 3, mouth: 'smile', chin: 6, lip: 5, under: whip, wear: coat(INK.sand, INK.steppe), hat: capOf(INK.steppe, INK.sand) }),
  khalilTB: person({ ...M, frame: [21, 72, 12], brow: 1.2, open: 5, thick: 3, mouth: 'shout', chin: 3, under: bow, wear: brigandine(INK.steppe), hat: capOf(INK.leather, INK.black) }),
  samarkandB: person({ ...T, brow: 1, open: 4, thick: 3, beard: 5, lip: 6, under: shieldB(INK.timur), wear: plated(INK.steel, INK.timur), hat: khud({ metal: INK.steel, trim: INK.timur, gems: INK.water }) }),
  husainDughlat: person({ ...M, skin: INK.skin, brow: -0.8, open: 4, thick: 2, mouth: 'frown', chin: 7, lip: 4, under: bow, wear: coat(INK.timur, INK.hide), hat: felt({ crown: INK.cream, brim: INK.timur, gem: INK.yellow }) }),
  abdurrazzaqM: person({ ...T, skin: INK.skin, brow: 1.4, open: 4, thick: 3, mouth: 'smile', chin: 5, lip: 5, under: scimitar, wear: mirror(INK.timur), hat: khud({ metal: INK.bronze, trim: INK.timur, plume: INK.timur }) }),
  aliShabkur: person({ ...T, frame: [22, 74, 13], brow: 1.8, open: 2, thick: 4, mouth: 'frown', beard: 2, lip: 7, under: spear, wear: brigandine(INK.black, INK.steel), hat: khud({ metal: INK.iron, trim: INK.black, nasal: true }) }),
  nazarU: person({ ...M, brow: 1.8, open: 3, thick: 4, mouth: 'shout', lip: 8, chin: 6, under: bow, wear: furs(U, INK.hide), hat: hairs(INK.leather) }),
  yaqubTJ: person({ ...T, frame: [23, 74, 15], brow: 2.2, open: 4, thick: 5, mouth: 'shout', beard: 4, lip: 6, under: sword, wear: linen(INK.timur), hat: bandana(INK.black), over: scarred(57, 48) }),
  badiK: person({ ...T, skin: INK.skin, frame: [21, 74, 12], brow: 0, open: 4, thick: 2, mouth: 'smile', chin: 7, lip: 5, under: goose, wear: coat(INK.persia, INK.snow), hat: wound({ cloth: INK.snow, peak: INK.persia, gem: INK.rome }) }),
  // ---- 우즈베크
  fazilT: person({ ...T, brow: 1, open: 5, thick: 3, mouth: 'shout', beard: 6, lip: 5, hair: INK.leather, under: shieldB(U), wear: coat(INK.sand, U), hat: wound({ cloth: INK.sand, peak: U }) }),
  shaibaniK: person({ ...M, frame: [22, 75, 14], brow: 1.8, open: 3, thick: 4, chin: 13, lip: 9, under: tug, wear: plated(INK.iron, U), hat: felt({ crown: U, brim: INK.snow, plume: INK.black, gem: INK.rome }) }),
  timurSultanU: person({ ...M, brow: 1.6, open: 4, thick: 4, mouth: 'smile', chin: 4, lip: 7, under: scimitar, wear: mirror(U), hat: khud({ metal: INK.steel, trim: U, plume: U }) }),
  hamzaS: person({ ...M, frame: [23, 74, 15], brow: 1.4, open: 3, thick: 4, mouth: 'frown', beard: 4, lip: 9, hair: INK.iron, under: mace, wear: furs(U, INK.black), hat: capOf(INK.black, U) }),
  mahdiS: person({ ...M, frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, chin: 9, lip: 6, under: bow, wear: coat(U, INK.cream), hat: flapsOf(U, INK.cream) }),
  ubaidU: person({ ...M, skin: INK.skin, frame: [20, 73, 11], brow: 1.2, open: 4, thick: 3, mouth: 'smile', chin: 8, lip: 5, under: book, wear: plated(INK.steel, U), hat: wound({ cloth: INK.snow, peak: U, gem: U }) }),
  // ---- 카불과 칸다하르의 아르군, 산골짜기
  sherakA: person({ ...M, brow: 1.4, open: 4, thick: 4, mouth: 'frown', lip: 7, under: spear, wear: brigandine(INK.iran, INK.steel), hat: khud({ metal: INK.iron, trim: INK.iran, pennon: INK.iran }) }),
  muqimA: person({ ...M, brow: 0.2, open: 4, thick: 3, mouth: 'frown', beard: 3, lip: 5, under: wine, wear: coat(INK.iran, INK.rome), hat: felt({ crown: INK.iran, brim: INK.leather, gem: INK.rome, plume: INK.snow }) }),
  shahBegA: person({ ...M, frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, beard: 7, lip: 8, under: scimitar, wear: plated(INK.steel, INK.iran), hat: khud({ metal: INK.bronze, trim: INK.iran, plume: INK.iran, gems: INK.leaf }) }),
  farrukhA: person({ ...M, brow: 0.8, open: 5, thick: 3, mouth: 'shout', chin: 5, lip: 6, under: shieldB(INK.iran), wear: plated(INK.leather, null, INK.iran), hat: khud({ metal: INK.steel, trim: INK.iran }) }),
  hanguM: person({ ...D, frame: [20, 75, 11], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 9, lip: 6, under: bow, wear: linen(INK.sand), hat: desert(INK.cream, INK.tribe) }),
  hazaraC: person({ ...M, frame: [23, 73, 15], brow: 1.4, open: 3, thick: 4, lip: 6, chin: 3, under: bow, wear: furs(INK.hide, INK.leather), hat: shaggy(INK.tribe, INK.hide) }),
  haidarAliB: person({ ...D, skin: INK.skin, frame: [21, 75, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 14, beard: 8, lip: 7, under: spear, wear: coat(INK.tribe, INK.black), hat: wound({ cloth: INK.black, peak: INK.tribe }) }),
  hatiK: person({ ...D, frame: [22, 75, 14], brow: 2, open: 3, thick: 5, mouth: 'smile', lip: 11, under: sword, wear: bare(INK.tan, INK.water), hat: wild(INK.black, INK.tribe) }),
  // ---- 인도
  biharKhanL: person({ ...D, brow: 1.2, open: 4, thick: 4, nose: 14, beard: 5, lip: 6, under: scimitar, wear: plated(INK.leather, INK.india), hat: wound({ cloth: INK.india, peak: INK.cream }) }),
  ibrahimL: person({ ...D, frame: [21, 74, 13], brow: 0.6, open: 5, thick: 3, nose: 14, chin: 6, lip: 7, under: ankus, wear: plated(INK.bronze, INK.india), hat: pagri({ cloth: INK.india, gem: INK.leaf, plume: INK.snow }) }),
  dawudKhanL: person({ ...D, frame: [23, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'shout', beard: 4, lip: 7, under: ankus, wear: brigandine(INK.india, INK.steel), hat: khud({ metal: INK.steel, trim: INK.india, plume: INK.india }) }),
  bibanA: person({ ...D, brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 15, beard: 7, lip: 7, hair: INK.leather, under: shieldB(INK.india), wear: mirror(INK.india), hat: wound({ cloth: INK.sand, peak: INK.india }) }),
  marufF: person({ ...D, frame: [20, 76, 10], brow: 0.8, open: 3, thick: 3, nose: 14, beard: 10, lip: 5, hair: INK.silver, under: spear, wear: coat(INK.india, INK.snow), hat: wound({ cloth: INK.snow, peak: INK.india, gem: INK.india }), over: wrinkles }),
  makhdumB: person({ ...D, frame: [22, 74, 13], brow: 0.4, open: 4, thick: 3, mouth: 'smile', lip: 8, under: drum(INK.india), wear: jewelled(INK.water), hat: pagri({ cloth: INK.water, gem: INK.yellow }) }),
  basantR: person({ ...D, frame: [22, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'shout', lip: 12, under: trident, wear: bare(INK.tan, INK.rome), hat: pagri({ cloth: INK.yellow, plume: INK.india }) }),
  buaI: person({ ...D, frame: [20, 74, 9], brow: 1, open: 4, thick: 1, mouth: 'frown', hair: INK.iron, lash: true, under: poison, wear: linen(INK.black), hat: scarf(INK.snow, INK.india), over: both(wrinkles, tear) }),
  // 한 눈과 한 팔을 잃었다고 전하는 메와르의 왕
  sangaR: person({ ...D, frame: [23, 75, 15], brow: 1.8, open: 4, thick: 5, lip: 13, under: katar, wear: plated(INK.steel, R), hat: pagri({ cloth: R, gem: INK.leaf, plume: INK.snow }), over: both(scarred(58, 50), (p) => p.paint(ellipse(59, 43, 8, 6), INK.black, { tone: 0.3 }).paint(limb(28, 30, 1.2, 74, 45, 1.2), INK.black, { tone: 0.3 })) }),
  hasanMewati: person({ ...D, brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 6, lip: 8, under: scimitar, wear: mirror(R), hat: wound({ cloth: R, peak: INK.yellow, gem: INK.water }) }),
  silhadi: person({ ...D, brow: 0.6, open: 3, thick: 4, mouth: 'smile', lip: 11, under: spear, wear: brigandine(R), hat: pagri({ cloth: INK.yellow, gem: INK.rome }) }),
  mediniR: person({ ...D, frame: [22, 75, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', lip: 14, hair: INK.iron, under: sword, wear: plated(INK.iron, null, R), hat: pagri({ cloth: INK.snow, gem: R }), over: wrinkles }),
};
