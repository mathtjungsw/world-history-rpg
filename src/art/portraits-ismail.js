import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { furs, linen, pick, purse, shaggy, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { book, bow, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { baton, chichak, kaftan, kavuk, mace, mirror, musket } from './portraits-suleiman.js';
import { brigandine, coat, felt, flask, jewelled, khud, plated, scarf, tug, wound } from './portraits-timur.js';

// 이스마일 1세 편의 인물. 흰 살갗과 붉은 머리, 수염을 깎고 콧수염만 기른 왕의 모습은 그를 직접 본 상인과 안졸렐로의 글을 따랐고 나머지는 거의 모두 각색이다.
// 붉은 막대에 흰 천을 감은 두건, 쇠그물 위의 거울 갑옷, 깃 달린 높은 투구는 16세기 초 이란 그림의 차림이다.

const S = INK.safavid;

// ---- 모자와 손에 든 것

// 열두 주름을 잡은 붉은 막대 모자. 보석과 백로 깃을 꽂는다.
const crown = (gem = INK.water) => (p) => {
  for (const [k, tone] of [[7, 0.2], [0, 0.9]]) p.paint(curve([[62, 18], [66, 0 + k * 0.4], [76, -12 + k], [88, -14 + k], [84, -5 + k], [74, 2 + k], [68, 19]]), INK.snow, { tone, detail: strands });
  baton({ gem })(p);
  for (let x = 30; x < 70; x += 5) p.paint(ellipse(x, 32.5 - Math.abs(x - 48) * 0.05, 1.4, 1.5), INK.bronze, { tone: 1 });
};
// 아이의 귀까지 내려온 큰 붉은 모자
const bigHat = (p) => {
  p.paint(shape([[40, 18], [43, -12], [53, -12], [56, 18]], { round: 0.4 }), INK.rome, { tone: 0.7, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[17, 46], [16, 28], [28, 14], [48, 9], [68, 14], [80, 28], [79, 46], [66, 38], [48, 35], [30, 38]]), INK.rome, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 6 === 0 ? -1.1 : 0.2) });
};
// 불 붙은 심지와 화약 자루
const fuse = (p) => {
  p.paint(curve([[70, 104], [70, 84], [78, 74], [92, 76], [98, 90], [96, 104]]), INK.leather, { tone: 0.5 }).paint(limb(83, 76, 1.4, 88, 56, 1.1), INK.sand, { tone: 0.8 }).paint(ellipse(88, 52, 3, 4.6), INK.dawn, { tone: 2.6 });
};
const loaf = (p) => { p.paint(ellipse(82, 88, 17, 10, -8), INK.sand, { tone: 0.4, detail: (x, y) => (Math.floor(x - y * 0.6) % 7 === 0 ? -1.4 : 0.3) }).paint(ellipse(82, 86, 12, 5, -8), INK.cream, { tone: 0.4 }); };
const hornBugle = (p) => p.paint(curve([[74, 96], [70, 78], [80, 60], [97, 54], [99, 66], [88, 74], [84, 96]]), INK.bronze, { tone: 0.7, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -1 : 0.2) });
// 목걸이를 만드는 금세공인의 고리들
const rings = (p) => { for (const [x, y, r] of [[78, 78, 6], [88, 86, 7], [77, 93, 6]]) p.paint(ellipse(x, y, r, r), INK.bronze, { tone: 1 }).paint(ellipse(x, y, r - 2.4, r - 2.4), INK.leather, { tone: -0.6 }); p.paint(ellipse(88, 78, 2.6, 2.6), INK.rome, { tone: 1.2 }); };
const scales = (p) => { p.paint(limb(84, 56, 1.4, 84, 96, 1.6), INK.bronze, { tone: 0.8 }).paint(limb(70, 62, 1.2, 98, 60, 1.2), INK.bronze, { tone: 0.9 }); for (const x of [71, 97]) p.paint(limb(x, 62, 0.6, x, 78, 0.6), INK.leather, { tone: 0.6 }).paint(ellipse(x, 80, 6, 2.6), INK.bronze, { tone: 0.9 }); };

const T = { skin: INK.tan };

export const ISMAIL = {
  // 흰 살갗과 붉은 콧수염, 두건 위로 솟은 붉은 막대, 왼손에 든 활
  ismail: person({ skin: INK.pale, frame: [21, 73, 11], brow: 0.7, open: 5, thick: 3, nose: 12, lip: 9, hair: INK.ginger, under: bow, wear: kaftan(S, INK.bronze, INK.hide), hat: crown() }),
  // ---- 붉은 모자의 사람들
  husaynLalaIS: person({ ...T, frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, nose: 14, beard: 9, lip: 7, hair: INK.silver, under: spear, wear: coat(S, INK.sand), hat: baton(), over: wrinkles }),
  abdalIS: person({ ...T, frame: [23, 74, 15], brow: 0.8, open: 4, thick: 5, mouth: 'smile', beard: 12, lip: 7, under: shieldB(INK.rome), wear: furs(INK.hide, INK.leather), hat: baton({ cloth: INK.sand }) }),
  khadimIS: person({ ...T, frame: [19, 75, 9], brow: 0.5, open: 4, thick: 2, nose: 14, beard: 8, lip: 5, under: book, wear: kaftan(INK.leaf, INK.snow), hat: baton({ gem: INK.leaf }) }),
  bayramIS: person({ ...T, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 4, lip: 9, under: scimitar, wear: mirror(S), hat: khud({ metal: INK.steel, trim: INK.bronze, plume: INK.rome }) }),
  qarachaIS: person({ ...T, frame: [21, 73, 13], brow: 1, open: 3, thick: 3, nose: 13, chin: 7, lip: 8, under: bow, wear: furs(INK.tribe, INK.hide), hat: baton({ cloth: INK.hide }) }),
  muhammadUIS: person({ ...T, frame: [22, 75, 14], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 13, lip: 13, under: mace, wear: mirror(INK.rome), hat: khud({ metal: INK.bronze, trim: INK.rome, plume: INK.snow }) }),
  iliasIS: person({ ...T, frame: [23, 74, 14], brow: 0.4, open: 4, thick: 3, mouth: 'smile', beard: 5, lip: 6, hair: INK.leather, under: shieldB(S), wear: brigandine(S), hat: baton({ cloth: INK.cream }) }),
  abdiIS: person({ ...T, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 3, nose: 13, chin: 6, lip: 7, under: tug, wear: plated(INK.steel, S), hat: khud({ metal: INK.steel, trim: S, pennon: INK.rome }) }),
  piriIS: person({ ...T, frame: [22, 72, 13], brow: 1.4, open: 5, thick: 5, mouth: 'smile', lip: 12, under: scimitar, wear: brigandine(INK.rome, INK.steel), hat: baton({ gem: INK.rome }), over: scarred(60, 52) }),
  saruAliIS: person({ ...T, frame: [20, 76, 10], brow: 0.8, open: 3, thick: 2, nose: 14, beard: 7, lip: 4, hair: INK.ginger, under: purse, wear: kaftan(INK.sand, S), hat: baton({ gem: INK.yellow }) }),
  mansurIS: person({ frame: [23, 72, 14], brow: 1, open: 3, thick: 3, nose: 11, chin: 4, lip: 7, under: bow, wear: plated(INK.leather, S), hat: felt({ crown: S, brim: INK.hide, plume: INK.snow }) }),
  mahmudQIS: person({ ...T, frame: [22, 73, 15], brow: 2, open: 5, thick: 4, mouth: 'shout', beard: 3, lip: 6, under: sword, wear: mirror(S), hat: khud({ metal: INK.iron, trim: INK.bronze }), over: scarred(36, 55) }),
  najmGoldIS: person({ ...T, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 6, lip: 5, hair: INK.iron, under: rings, wear: kaftan(INK.water, INK.bronze), hat: wound({ cloth: INK.snow, peak: INK.yellow, gem: INK.leaf }), over: wrinkles }),
  amirBegIS: person({ ...T, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 8, under: spear, wear: brigandine(INK.water), hat: khud({ metal: INK.steel, trim: INK.water, plume: INK.water }) }),
  divIS: person({ ...T, frame: [25, 77, 17], brow: 1.8, open: 4, thick: 6, mouth: 'frown', nose: 15, beard: 11, lip: 11, under: mace, wear: furs(INK.leather, INK.black), hat: baton({ cloth: INK.snow }) }),
  chayanIS: person({ ...T, frame: [19, 73, 9], brow: 1.6, open: 3, thick: 3, nose: 13, chin: 9, lip: 6, under: scimitar, wear: plated(INK.iron, INK.rome), hat: khud({ metal: INK.iron, trim: INK.rome, plume: INK.black }) }),
  zaynalIS: person({ ...T, frame: [21, 74, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', lip: 10, under: spear, wear: mirror(INK.leaf), hat: baton({ cloth: INK.snow, gem: INK.leaf }) }),
  badinjanIS: person({ ...T, frame: [24, 74, 16], brow: 0.8, open: 3, thick: 4, nose: 16, beard: 4, lip: 7, under: shieldB(S), wear: brigandine(S, INK.steel), hat: baton({ cloth: INK.far }) }),
  talishIS: person({ ...T, frame: [21, 73, 11], brow: 0.3, open: 5, thick: 2, nose: 12, beard: 3, lip: 5, hair: INK.leather, under: bow, wear: coat(INK.leaf, INK.hide), hat: shaggy(INK.leather, INK.hide) }),
  najmSaniIS: person({ ...T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 5, lip: 6, under: quill, wear: jewelled(INK.rome), hat: wound({ cloth: INK.snow, peak: S, gem: INK.rome }) }),
  nurAliIS: person({ ...T, frame: [21, 74, 12], brow: 1.8, open: 5, thick: 4, mouth: 'frown', nose: 13, chin: 5, lip: 10, under: fuse, wear: mirror(INK.black), hat: baton({ cloth: INK.sand, gem: INK.rome }) }),
  durmishIS: person({ ...T, frame: [20, 73, 10], brow: 1.6, open: 4, thick: 3, mouth: 'smile', lip: 9, hair: INK.leather, under: scimitar, wear: kaftan(INK.rome, INK.bronze, INK.hide), hat: baton({ cloth: INK.snow, gem: INK.rome }) }),
  khalilIS: person({ ...T, frame: [22, 74, 13], brow: 1, open: 3, thick: 4, nose: 14, chin: 8, lip: 7, under: bow, wear: brigandine(INK.sand), hat: khud({ metal: INK.bronze, trim: INK.leather }) }),
  mantashaIS: person({ ...T, frame: [23, 73, 14], brow: 1.4, open: 4, thick: 5, mouth: 'shout', beard: 5, lip: 9, under: spear, wear: plated(INK.steel, INK.rome), hat: khud({ metal: INK.steel, trim: INK.rome, gems: INK.rome }) }),
  khizrIS: person({ ...T, frame: [21, 73, 11], brow: 0.4, open: 5, thick: 3, nose: 12, chin: 4, lip: 6, under: hornBugle, wear: coat(S, INK.snow), hat: baton({ cloth: INK.cream }) }),
  aliAfsharIS: person({ ...T, skin: INK.pale, frame: [21, 73, 11], brow: 0.6, open: 4, thick: 3, nose: 12, lip: 9, hair: INK.leather, under: sword, wear: mirror(S), hat: baton({ gem: INK.water }) }),
  hunterIS: person({ ...T, frame: [20, 74, 10], brow: 0.6, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 7, lip: 6, hair: INK.iron, under: bow, wear: furs(INK.leaf, INK.leather), hat: shaggy(INK.tribe, INK.leather), over: scarred(35, 52) }),
  healerIS: person({ ...T, frame: [19, 76, 9], brow: 0.3, open: 4, thick: 2, nose: 13, beard: 10, lip: 4, hair: INK.silver, under: flask, wear: linen(INK.cream), hat: wound({ cloth: INK.snow, peak: INK.leaf }), over: wrinkles }),
  scribeIS: person({ ...T, frame: [18, 75, 8], brow: 0.4, open: 4, thick: 1, nose: 14, beard: 7, lip: 4, under: book, wear: kaftan(INK.night, INK.sand), hat: wound({ cloth: INK.cream, peak: INK.night }) }),
  minerIS: person({ ...T, frame: [23, 73, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', beard: 2, lip: 5, under: pick, wear: linen(INK.sand), hat: wound({ cloth: INK.leather, peak: INK.rome, tail: false }) }),
  // ---- 맞선 사람들
  deputyIS: person({ ...T, frame: [22, 74, 14], brow: 1.4, open: 3, thick: 4, mouth: 'smile', beard: 4, lip: 7, under: scimitar, wear: furs(INK.iran, INK.hide), hat: shaggy(INK.hide, INK.leather) }),
  shakiIS: person({ ...T, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, chin: 6, lip: 8, under: spear, wear: brigandine(INK.iran), hat: khud({ metal: INK.steel, trim: INK.iran }) }),
  farrukhIS: person({ ...T, frame: [22, 76, 13], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 10, lip: 6, hair: INK.silver, under: mace, wear: jewelled(INK.iran), hat: wound({ cloth: INK.snow, peak: INK.iran, gem: INK.rome }), over: wrinkles }),
  bakuIS: person({ ...T, frame: [19, 73, 8], brow: 1.4, open: 5, thick: 2, mouth: 'frown', nose: 11, lash: true, under: bow, wear: plated(INK.steel, INK.iran), hat: scarf(INK.water, INK.bronze) }),
  alwandIS: person({ ...T, frame: [21, 73, 11], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 5, lip: 7, under: scimitar, wear: mirror(INK.steppe), hat: chichak({ trim: INK.bronze, plume: INK.snow }) }),
  qarchaghayIS: person({ frame: [23, 73, 15], brow: 1.8, open: 3, thick: 5, mouth: 'shout', lip: 9, chin: 3, under: mace, wear: plated(INK.iron, INK.steppe), hat: khud({ metal: INK.iron, trim: INK.steppe }) }),
  muradIS: person({ ...T, frame: [20, 73, 10], brow: 0.3, open: 5, thick: 2, nose: 13, chin: 3, lip: 5, under: bow, wear: jewelled(INK.steppe), hat: wound({ cloth: INK.cream, peak: INK.steppe, gem: INK.water }) }),
  islamishIS: person({ ...T, frame: [23, 75, 14], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 13, beard: 3, lip: 12, under: scimitar, wear: mirror(INK.black), hat: khud({ metal: INK.steel, trim: INK.bronze, plume: INK.steppe, nasal: true }) }),
  aliTurkmanIS: person({ ...T, frame: [22, 74, 13], brow: 1, open: 3, thick: 4, nose: 14, beard: 6, lip: 7, under: spear, wear: furs(INK.steppe, INK.hide), hat: chichak({ trim: INK.steppe }) }),
  gulLordIS: person({ ...T, frame: [21, 75, 12], brow: 1.2, open: 3, thick: 3, mouth: 'frown', beard: 8, lip: 5, hair: INK.iron, under: spear, wear: brigandine(INK.leather), hat: khud({ metal: INK.iron, trim: INK.iran }) }),
  aliKiyaIS: person({ ...T, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'frown', beard: 6, lip: 8, under: shieldB(INK.iran), wear: plated(INK.steel, INK.iran), hat: khud({ metal: INK.steel, trim: INK.bronze, gems: INK.leaf }) }),
  muradJahanIS: person({ ...T, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 3, mouth: 'smile', lip: 11, under: scimitar, wear: mirror(INK.iran), hat: chichak({ trim: INK.leaf, plume: INK.iran }) }),
  satilmishIS: person({ ...T, frame: [23, 72, 15], brow: 1, open: 3, thick: 4, nose: 12, beard: 2, lip: 5, under: shieldB(INK.leather), wear: furs(INK.leather, INK.hide), hat: shaggy(INK.iran, INK.hide) }),
  karraIS: person({ ...T, frame: [20, 75, 10], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 15, chin: 10, lip: 6, under: bow, wear: coat(INK.black, INK.iran), hat: wound({ cloth: INK.black, peak: INK.iran }) }),
  beqarIS: person({ ...T, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, chin: 6, lip: 9, hair: INK.leather, under: spear, wear: furs(INK.steppe, INK.black), hat: chichak({ metal: INK.bronze, trim: INK.steppe }) }),
  yarAhmadIS: person({ ...T, frame: [22, 76, 13], brow: 1, open: 3, thick: 3, nose: 14, beard: 9, lip: 6, hair: INK.silver, under: sword, wear: plated(INK.iron, INK.iran), hat: khud({ metal: INK.iron, trim: INK.bronze }), over: wrinkles }),
  muhammadDarIS: person({ ...T, frame: [21, 73, 11], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 4, lip: 7, under: bow, wear: furs(INK.iran, INK.sand), hat: shaggy(INK.black, INK.hide) }),
  janWafaIS: person({ frame: [21, 75, 12], brow: 1.4, open: 3, thick: 3, mouth: 'frown', chin: 7, lip: 7, under: scimitar, wear: plated(INK.steel, INK.uzbek), hat: khud({ metal: INK.steel, trim: INK.uzbek, plume: INK.uzbek }) }),
  qambarUIS: person({ frame: [24, 73, 15], brow: 0.8, open: 3, thick: 4, nose: 11, chin: 5, lip: 9, under: bow, wear: furs(INK.uzbek, INK.hide), hat: felt({ crown: INK.uzbek, brim: INK.hide }) }),
  // 콧수염을 길게 기르고 수염은 깎은 술탄
  selimIS: person({ ...T, frame: [22, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'frown', nose: 15, lip: 14, under: musket, wear: kaftan(INK.osman, INK.bronze, INK.black), hat: kavuk({ gem: INK.rome, plume: INK.black }) }),
  malkocIS: person({ ...T, frame: [22, 73, 13], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 13, lip: 12, under: spear, wear: mirror(INK.osman), hat: chichak({ metal: INK.steel, trim: INK.bronze, plume: INK.snow }) }),
  mahalIS: person({ ...T, frame: [21, 75, 12], brow: 1.2, open: 3, thick: 3, nose: 14, beard: 5, lip: 9, under: scimitar, wear: plated(INK.steel, INK.osman), hat: chichak({ trim: INK.osman, plume: INK.rome }) }),
  // ---- 이야기 속의 사람들
  sultanAliIS: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.5, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 4, hair: INK.leather, under: sword, wear: mirror(S), hat: khud({ metal: INK.steel, trim: INK.rome }) }),
  abaIS: person({ ...T, frame: [20, 73, 9], brow: 0.4, open: 4, thick: 1, mouth: 'smile', nose: 12, hair: INK.iron, lash: true, wear: linen(INK.leather), hat: scarf(INK.cream, INK.leaf), over: wrinkles }),
  auntIS: person({ skin: INK.pale, frame: [19, 74, 8], brow: 0.5, open: 4, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: INK.leather, under: loaf, wear: jewelled(INK.water), hat: scarf(INK.snow, INK.rome) }),
  baraniIS: person({ ...T, frame: [25, 74, 17], brow: 0.6, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 5, lip: 9, under: flask, wear: jewelled(INK.steppe), hat: wound({ cloth: INK.yellow, peak: INK.rome, gem: INK.leaf }) }),
  envoyIS: person({ skin: INK.umber, frame: [21, 74, 11], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 4, lip: 4, hair: INK.iron, under: quill, wear: kaftan(S, INK.sand), hat: baton({ cloth: INK.sand }) }),
  merchantIS: person({ ...T, frame: [23, 74, 14], brow: 0.3, open: 5, thick: 3, mouth: 'smile', beard: 5, lip: 7, under: scales, wear: linen(INK.water), hat: kavuk({ cloth: INK.sand, cap: INK.water }) }),
  tahmaspIS: person({ skin: INK.pale, frame: [22, 70, 9], brow: 0.3, open: 6, thick: 1, nose: 8, hair: INK.leather, wear: coat(S, INK.snow, INK.bronze), hat: bigHat }),
};
