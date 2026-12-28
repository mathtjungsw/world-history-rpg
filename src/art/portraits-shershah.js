import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { both, furs, linen, purse, shaggy, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { book, bow, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { flatcap, kaftan, mace, mirror, morion, musket } from './portraits-suleiman.js';
import { ankus, bandana, bare, brigandine, coat, flask, jewelled, khud, pagri, plated, scarf, tear, tug, wound } from './portraits-timur.js';

// 셰르 샤 편의 인물. 살아 있을 때 그린 초상이 전하지 않아 얼굴은 모두 각색이다.
// 뾰족한 속모자에 감아 끝을 어깨로 늘어뜨린 터번과 앞을 여민 긴 겉옷은 16세기 북인도와 아프간의 차림을 참고했다.

const S = INK.sur, B = INK.babur, R = INK.rajput, G = INK.india, W = INK.tribe, P = INK.portugal;

// ---- 손에 든 것과 쓴 것

// 흙이 묻은 삽
const spade = (p) => {
  p.paint(limb(86, 30, 2.2, 82, 104, 2.4), INK.leather, { tone: 0.7 }).paint(limb(79, 30, 2, 93, 30, 2), INK.leather, { tone: 0.9 });
  p.paint(shape([[74, 2], [98, 2], [97, 22], [86, 32], [75, 22]], { round: 0.25 }), INK.iron, { tone: 0.7, detail: (x) => (Math.abs(x - 86) < 1 ? 1.4 : 0.1) }).paint(curve([[74, 2], [98, 2], [96, 9], [87, 7], [80, 11], [75, 8]]), INK.leather, { tone: 0.4 });
};
// 손바닥에 놓인 기장
const milletHand = (p) => {
  p.paint(curve([[66, 100], [66, 86], [76, 78], [92, 78], [100, 86], [98, 102]]), INK.umber, { tone: 0.6 });
  for (let k = 0; k < 16; k += 1) p.paint(ellipse(72 + (k * 7) % 22, 78 + ((k * 5) % 9), 2, 1.8), INK.yellow, { tone: 0.9 + (k % 3) * 0.2 });
  p.paint(limb(70, 90, 1, 94, 89, 1), INK.umber, { tone: -0.5 });
};
// 매듭을 지은 측량줄
const cord = (p) => {
  for (const r of [16, 11, 6]) p.paint(ellipse(83, 84, r, r * 0.9), INK.sand, { tone: 0.3 + r * 0.03, detail: (x, y) => (Math.floor(Math.atan2(y - 84, x - 83) * 7) % 2 ? -0.9 : 0.4) }).paint(ellipse(83, 84, r - 2.6, (r - 2.6) * 0.9), INK.leather, { tone: -0.4 });
  p.paint(limb(97, 82, 1.4, 99, 104, 1.4), INK.sand, { tone: 0.8 });
};
const herbs = (p) => { for (const [x, y, t] of [[76, 74, -30], [84, 66, 0], [93, 74, 30], [80, 86, -14], [90, 86, 16]]) p.paint(ellipse(x, y, 4, 9, t), INK.leaf, { tone: 0.8, detail: (a, b) => (Math.floor(a + b) % 5 === 0 ? -1 : 0.3) }); p.paint(limb(84, 72, 1.4, 84, 104, 1.8), INK.leather, { tone: 0.6 }); };
// 모래를 담은 자루
const sandbag = (p) => p.paint(curve([[64, 104], [66, 84], [76, 76], [94, 77], [101, 88], [100, 104]]), INK.sand, { tone: 0.3, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 5 === 0 ? -0.9 : 0.3) }).paint(limb(77, 77, 2.4, 91, 77, 2.4), INK.leather, { tone: 0.7 }).paint(curve([[76, 76], [73, 66], [84, 70], [95, 66], [92, 77]]), INK.sand, { tone: 0.7 });
// 심지를 문 둥근 화약통
const powder = (p) => p.paint(ellipse(84, 88, 15, 14), INK.iron, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -1 : 0.2) }).paint(limb(84, 74, 3, 84, 70, 2.6), INK.bronze, { tone: 0.9 }).paint(curve([[83, 70], [88, 62], [84, 54], [88, 60], [90, 66], [86, 71]]), INK.sand, { tone: 0.8 });
const keys = (p) => { p.paint(ellipse(84, 68, 9, 9), INK.bronze, { tone: 1 }).paint(ellipse(84, 68, 6.4, 6.4), INK.leather, { tone: -0.6 }); for (const [x, t] of [[78, 0], [85, 0.4], [92, 0.2]]) p.paint(limb(x, 78, 1.6, x + 1, 100, 1.6), INK.iron, { tone: 0.8 + t }).paint(limb(x + 1, 94, 1.4, x + 6, 94, 1.4), INK.iron, { tone: 0.9 }).paint(limb(x + 1, 99, 1.4, x + 5, 99, 1.4), INK.iron, { tone: 0.9 }); };
const beads = (p) => { for (let k = 0; k < 13; k += 1) p.paint(ellipse(83 + Math.sin(k * 0.52) * 12, 80 - Math.cos(k * 0.52) * 14, 2.4, 2.4), INK.leather, { tone: 1 }); p.paint(curve([[81, 94], [85, 94], [88, 104], [78, 104]]), INK.leaf, { tone: 0.6, detail: strands }); };
const loaf = (p) => p.paint(ellipse(83, 88, 17, 9, -8), INK.sand, { tone: 0.4, detail: (x, y) => (Math.sin(x * 1.1) + Math.cos(y * 1.6) > 1.1 ? -1.2 : 0.3) }).paint(ellipse(82, 85, 11, 4.4, -8), INK.cream, { tone: 0.3 });
// 끝을 어깨로 늘어뜨린 아프간 터번
const lungi = ({ cloth = INK.snow, peak = S, gem = null } = {}) => (p) => {
  p.paint(curve([[70, 24], [78, 34], [82, 56], [84, 82], [76, 86], [73, 60], [68, 38]]), cloth, { tone: 0.1, detail: (x, y) => (Math.floor(x + y * 0.1) % 4 === 0 ? -1 : 0.2) }).paint(limb(76, 82, 1.6, 84, 80, 1.6), peak, { tone: 0.6 });
  wound({ cloth, peak, gem })(p);
};
// 왕의 터번. 겹겹이 감고 깃 하나와 호랑이 눈 빛깔의 보석을 단다.
const crown = (p) => {
  for (const [k, tone] of [[7, 0.2], [0, 0.9]]) p.paint(curve([[44, 12], [42, -4 + k * 0.4], [48, -17 + k], [60, -21 + k], [56, -11 + k], [51, -2 + k], [50, 14]]), INK.black, { tone: tone + 0.4, detail: strands });
  lungi({ cloth: INK.snow, peak: S, gem: INK.yellow })(p);
  for (let x = 30; x < 70; x += 5) p.paint(ellipse(x, 31.5 - Math.abs(x - 48) * 0.06, 1.4, 1.5), INK.bronze, { tone: 1 });
};
const boyCap = (p) => { hairs(INK.black)(p); p.paint(curve([[25, 32], [28, 14], [40, 6], [56, 6], [68, 14], [72, 32], [60, 26], [48, 24], [36, 26]]), S, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? 1.4 : 0) }).paint(limb(26, 31, 1.8, 71, 31, 1.8), INK.bronze, { tone: 0.8 }); };

const T = { skin: INK.tan, hair: INK.black };
const U = { skin: INK.umber, hair: INK.black };
const helm = (trim, plume = null, metal = INK.steel) => khud({ metal, trim, plume });

export const SHERSHAH = {
  // 검은 깃을 꽂은 흰 터번, 짧고 넓은 수염, 어깨에 멘 삽
  shershah: person({ ...T, frame: [23, 75, 14], brow: 1.1, open: 4, thick: 4, nose: 14, beard: 7, lip: 8, hair: INK.hair, under: spade, wear: plated(INK.steel, S, INK.bronze), hat: crown }),
  // ---- 셰르 샤의 사람들
  nizamSS: person({ ...T, frame: [21, 74, 12], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 4, lip: 6, under: spear, wear: brigandine(S), hat: lungi({ cloth: INK.cream }) }),
  khawasSS: person({ ...T, frame: [22, 74, 13], brow: 1.7, open: 5, thick: 4, mouth: 'smile', nose: 14, chin: 5, lip: 10, under: scimitar, wear: mirror(S), hat: helm(INK.bronze, INK.snow), over: scarred(35, 53) }),
  jalalSS: person({ ...T, frame: [21, 73, 12], brow: 1.3, open: 5, thick: 3, nose: 14, chin: 3, lip: 6, under: sword, wear: plated(INK.steel, S), hat: lungi({ gem: INK.rome }) }),
  adilSS: person({ ...T, frame: [20, 74, 11], brow: 0.2, open: 5, thick: 2, nose: 14, beard: 3, lip: 4, under: scimitar, wear: jewelled(S), hat: lungi({ cloth: INK.sand, gem: INK.water }) }),
  qutbSonSS: person({ ...T, frame: [20, 71, 10], brow: 0.8, open: 6, thick: 2, mouth: 'smile', nose: 12, lip: 3, under: bow, wear: brigandine(INK.leaf), hat: helm(S, INK.rome) }),
  haibatSS: person({ ...T, frame: [24, 75, 16], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 15, beard: 8, lip: 9, under: mace, wear: mirror(INK.leaf), hat: helm(INK.leaf, INK.black) }),
  isaNiaziSS: person({ ...T, frame: [21, 76, 11], brow: 1.2, open: 3, thick: 3, nose: 16, beard: 6, lip: 5, under: spear, wear: plated(INK.iron, INK.leaf), hat: lungi({ cloth: INK.sand, peak: INK.leaf }) }),
  isaHajibSS: person({ ...T, frame: [22, 75, 13], brow: 0.6, open: 4, thick: 3, nose: 13, beard: 9, lip: 6, hair: INK.iron, under: tug, wear: kaftan(S, INK.bronze), hat: lungi({ cloth: INK.snow, peak: INK.rome }), over: wrinkles }),
  shujaatSS: person({ ...T, frame: [23, 73, 14], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 11, under: scimitar, wear: mirror(INK.rome), hat: helm(INK.rome, INK.snow) }),
  habibSS: person({ ...T, frame: [20, 73, 10], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 7, lip: 5, under: bow, wear: furs(S, INK.hide), hat: lungi({ cloth: INK.hide, peak: INK.leather }) }),
  qutbLodiSS: person({ ...T, frame: [21, 76, 12], brow: 0.4, open: 3, thick: 3, nose: 15, beard: 11, lip: 6, hair: INK.silver, under: sword, wear: plated(INK.bronze, INK.india), hat: lungi({ cloth: INK.snow, peak: INK.india, gem: INK.leaf }), over: wrinkles }),
  sarmastSS: person({ ...T, frame: [25, 74, 16], brow: 1.8, open: 5, thick: 5, mouth: 'shout', nose: 14, beard: 5, lip: 9, under: spear, wear: brigandine(INK.leather, INK.steel), hat: helm(S, null, INK.iron) }),
  azamSS: person({ ...T, frame: [23, 77, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 15, beard: 12, lip: 7, hair: INK.silver, under: shieldB(S), wear: furs(INK.rome, INK.hide), hat: lungi({ cloth: INK.cream, peak: INK.rome, gem: INK.yellow }), over: wrinkles }),
  jalalJaluSS: person({ ...T, frame: [20, 74, 11], brow: 1.4, open: 3, thick: 3, nose: 15, chin: 9, lip: 7, under: bow, wear: brigandine(INK.sand), hat: helm(INK.leather, S, INK.bronze) }),
  hajiSS: person({ ...T, frame: [22, 73, 13], brow: 0.7, open: 4, thick: 4, nose: 13, beard: 6, lip: 8, hair: INK.leather, under: mace, wear: mirror(INK.water), hat: lungi({ cloth: INK.water, peak: INK.bronze }) }),
  husainJSS: person({ ...U, frame: [21, 74, 12], brow: 0.9, open: 5, thick: 4, mouth: 'smile', nose: 13, lip: 12, under: scimitar, wear: plated(INK.steel, INK.yellow), hat: pagri({ cloth: INK.yellow, gem: S }) }),
  barmazidSS: person({ ...U, frame: [22, 74, 13], brow: 1.5, open: 5, thick: 5, mouth: 'frown', nose: 14, lip: 14, under: sword, wear: brigandine(S, INK.bronze), hat: pagri({ cloth: INK.rome, gem: INK.snow, plume: INK.snow }), over: scarred(60, 54) }),
  daryaSS: person({ ...U, frame: [22, 73, 14], brow: 0.5, open: 5, thick: 3, mouth: 'smile', nose: 14, chin: 4, lip: 6, under: powder, wear: linen(S), hat: bandana(INK.rome) }),
  khalilSS: person({ ...T, frame: [19, 77, 9], brow: 0.3, open: 4, thick: 2, nose: 14, beard: 13, lip: 4, hair: INK.snow, under: beads, wear: linen(INK.cream), hat: wound({ cloth: INK.leaf, peak: INK.leaf }), over: wrinkles }),
  mahmudGSS: person({ ...T, frame: [21, 70, 9], brow: 0.3, open: 6, thick: 1, mouth: 'smile', nose: 9, under: sandbag, wear: coat(S, INK.snow, INK.bronze), hat: boyCap }),
  healerSS: person({ ...U, frame: [19, 73, 9], brow: 0.4, open: 5, thick: 1, mouth: 'smile', nose: 11, lash: true, under: herbs, wear: linen(INK.leaf), hat: scarf(INK.cream, INK.leather) }),
  hunterSS: person({ ...U, frame: [20, 74, 10], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, under: bow, wear: bare(INK.umber, INK.leaf), hat: bandana(INK.leaf), over: scarred(36, 55) }),
  diggerSS: person({ ...U, frame: [24, 73, 16], brow: 0.6, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 2, lip: 7, under: spade, wear: bare(INK.umber, INK.leather), hat: pagri({ cloth: INK.sand }) }),
  scribeSS: person({ ...U, frame: [18, 75, 8], brow: 0.5, open: 5, thick: 2, nose: 13, lip: 5, under: both(quill, cord), wear: linen(INK.snow), hat: pagri({ cloth: INK.snow, gem: S }) }),
  maheshSS: person({ ...U, frame: [21, 75, 12], brow: 0.3, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 11, hair: INK.silver, under: milletHand, wear: linen(INK.cream), hat: pagri({ cloth: INK.dawn }), over: wrinkles }),
  // ---- 맞선 사람들
  headmanSS: person({ ...U, frame: [23, 74, 15], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 13, lip: 13, under: sword, wear: bare(INK.umber, INK.bronze), hat: pagri({ cloth: W }), over: scarred(35, 52) }),
  kutbBSS: person({ ...T, frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 7, lip: 8, under: mace, wear: jewelled(G), hat: wound({ cloth: INK.snow, peak: G, gem: INK.rome }) }),
  ibrahimBSS: person({ ...T, frame: [21, 73, 12], brow: 1.7, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 4, lip: 7, under: scimitar, wear: plated(INK.bronze, G), hat: khud({ metal: INK.bronze, trim: G, plume: INK.snow }) }),
  vilhalobosSS: person({ skin: INK.skin, frame: [21, 75, 12], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 6, lip: 8, hair: INK.leather, under: musket, wear: plated(INK.steel, P), hat: morion(INK.steel, P) }),
  correaSS: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.8, open: 5, thick: 2, nose: 14, chin: 5, lip: 7, hair: INK.ginger, under: musket, wear: coat(P, INK.snow, INK.bronze), hat: flatcap(P, INK.bronze, INK.ginger) }),
  rohtasSS: person({ ...U, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 14, lip: 12, hair: INK.iron, under: both(spear, keys), wear: brigandine(R), hat: pagri({ cloth: R }), over: wrinkles }),
  fazliSS: person({ ...T, frame: [20, 75, 11], brow: 0.7, open: 4, thick: 2, mouth: 'frown', nose: 14, beard: 8, lip: 5, hair: INK.iron, under: spear, wear: plated(INK.iron, B), hat: wound({ cloth: INK.snow, peak: B }) }),
  babaBegSS: person({ skin: INK.skin, frame: [22, 74, 14], brow: 1.3, open: 3, thick: 4, mouth: 'smile', nose: 12, chin: 8, lip: 9, hair: INK.iron, under: quill, wear: brigandine(B), hat: khud({ metal: INK.steel, trim: B }), over: wrinkles }),
  zamanSS: person({ skin: INK.skin, frame: [21, 74, 12], brow: 1.5, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 5, lip: 10, under: scimitar, wear: jewelled(INK.goth), hat: wound({ cloth: INK.sand, peak: INK.goth, gem: INK.rome }) }),
  convoySS: person({ skin: INK.skin, frame: [23, 73, 14], brow: 0.5, open: 4, thick: 4, nose: 12, beard: 4, lip: 7, under: tug, wear: furs(B, INK.hide), hat: shaggy(INK.leather, INK.hide) }),
  haidarSS: person({ skin: INK.skin, frame: [20, 74, 11], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 6, lip: 6, under: both(bow, book), wear: plated(INK.steel, B), hat: khud({ metal: INK.steel, trim: INK.bronze, plume: B }) }),
  hindalSS: person({ skin: INK.skin, frame: [20, 72, 10], brow: 1, open: 5, thick: 2, nose: 12, lip: 5, under: sword, wear: mirror(B), hat: khud({ metal: INK.bronze, trim: B, plume: INK.snow }) }),
  sarangSS: person({ ...T, frame: [22, 76, 13], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 15, beard: 9, lip: 10, hair: INK.iron, under: bow, wear: furs(W, INK.leather), hat: wound({ cloth: INK.hide, peak: W }), over: scarred(60, 52) }),
  adamSS: person({ ...T, frame: [21, 74, 12], brow: 1, open: 4, thick: 4, nose: 14, beard: 4, lip: 7, under: spear, wear: furs(INK.leaf, INK.hide), hat: wound({ cloth: W, peak: INK.hide }) }),
  puranSS: person({ ...U, frame: [22, 74, 13], brow: 1.3, open: 5, thick: 4, nose: 14, lip: 13, under: scimitar, wear: jewelled(R), hat: pagri({ cloth: R, gem: INK.yellow, plume: INK.snow }) }),
  jaitaSS: person({ ...U, frame: [23, 75, 14], brow: 1.7, open: 4, thick: 5, mouth: 'frown', nose: 15, beard: 5, lip: 15, hair: INK.iron, under: spear, wear: mirror(R), hat: pagri({ cloth: INK.india }), over: scarred(34, 54) }),
  kumpaSS: person({ ...U, frame: [22, 73, 13], brow: 1.9, open: 5, thick: 4, mouth: 'shout', nose: 14, lip: 14, under: sword, wear: plated(INK.steel, R), hat: pagri({ cloth: INK.yellow, plume: R }) }),
  kiratSS: person({ ...U, frame: [21, 76, 12], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 8, lip: 12, hair: INK.silver, under: bow, wear: jewelled(INK.leather), hat: pagri({ cloth: INK.snow, gem: R, plume: INK.india }), over: wrinkles }),
  // ---- 이야기 속의 사람들
  hasanSS: person({ ...T, frame: [23, 76, 14], brow: 1.1, open: 3, thick: 4, mouth: 'frown', nose: 15, beard: 10, lip: 7, hair: INK.silver, wear: kaftan(INK.rome, INK.bronze), hat: lungi({ cloth: INK.snow, peak: INK.rome }), over: wrinkles }),
  lohaniSS: person({ ...T, frame: [21, 70, 9], brow: 0.3, open: 6, thick: 1, nose: 9, under: book, wear: jewelled(G), hat: wound({ cloth: INK.snow, peak: G, gem: INK.leaf }) }),
  malikaSS: person({ ...T, frame: [19, 73, 8], brow: 0.8, open: 5, thick: 1, mouth: 'smile', nose: 12, lash: true, under: keys, wear: jewelled(INK.water), hat: scarf(INK.rome, INK.bronze) }),
  churamanSS: person({ ...U, frame: [21, 75, 12], brow: 0.4, open: 3, thick: 2, nose: 14, lip: 7, hair: INK.iron, under: purse, wear: linen(INK.yellow), hat: pagri({ cloth: INK.cream, gem: R }), over: wrinkles }),
  begaSS: person({ skin: INK.skin, frame: [19, 73, 8], brow: 0.6, open: 5, thick: 1, mouth: 'frown', nose: 11, lash: true, wear: jewelled(B), hat: scarf(INK.snow, INK.bronze), over: tear }),
  travelerSS: person({ ...T, frame: [22, 74, 14], brow: 0.3, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 5, lip: 5, under: both(flask, loaf), wear: coat(INK.leaf, INK.sand), hat: wound({ cloth: INK.sand, peak: INK.leaf }) }),
};
