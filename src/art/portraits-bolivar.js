import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { strands } from './portrait-parts.js';
import { EXTRA, HAT, WEAR, man } from './portraits-napoleon.js';
import './portraits-washington.js';
import './portraits-wellington.js';

// 시몬 볼리바르 편의 인물. 볼리바르의 주름진 높은 이마와 짙은 눈썹, 긴 코와 야윈 뺨은 밀러와 오리어리가 적은 모습이다.
// 나머지 얼굴과 차림은 거의 모두 게임용 각색이다. 바탕은 나폴레옹·조지 워싱턴·웰링턴 편의 것을 함께 쓴다.

Object.assign(HAT, {
  // 초원 사람의 밀짚모자
  llanero(p, tag) {
    p.paint(curve([[30, 23], [32, 6], [48, 1], [64, 6], [66, 23]]), INK.sand, { tone: 1, detail: (x, y) => (Math.floor(y + x * 0.2) % 5 === 0 ? -1 : 0.2) });
    p.paint(curve([[1, 27], [22, 18], [48, 15], [74, 18], [95, 27], [74, 31], [48, 28], [22, 31]]), INK.sand, { tone: 1.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.1) });
    p.paint(limb(31, 18, 2.2, 65, 18, 2.2), INK[tag], { tone: 0.8 });
  },
  // 앞이 높은 군모
  kepi(p, tag, team) {
    p.paint(curve([[24, 30], [21, 9], [34, 1], [62, 1], [75, 9], [72, 30], [48, 23]]), INK[tag] ?? team, { tone: 0.4 });
    p.paint(limb(24, 26, 2.8, 72, 26, 2.8), INK.bronze, { tone: 0.9 }).paint(curve([[26, 28], [48, 25], [70, 28], [64, 35], [48, 32], [32, 35]]), INK.black, { tone: 1.2 });
    for (const [i, ink] of [INK.yellow, INK.france, INK.rome].entries()) p.paint(ellipse(48, 12, 6 - i * 2, 6 - i * 2), ink, { tone: 1, edge: i === 0 });
  },
  // 이마에 묶은 붉은 띠. 파스토의 산사람
  band(p, tag) {
    p.paint(curve([[20, 70], [21, 28], [32, 10], [48, 5], [64, 10], [75, 28], [76, 70], [69, 62], [68, 34], [48, 24], [28, 34], [27, 62]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(limb(26, 30, 3, 70, 30, 3), INK[tag], { tone: 0.8 });
  },
});

Object.assign(WEAR, {
  // 어깨에 걸친 줄무늬 루아나
  ruana(p, main, trim) {
    p.paint(curve([[2, 104], [6, 86], [24, 75], [40, 70], [56, 70], [72, 75], [90, 86], [94, 104]]), main, { tone: 0.3, detail: (x) => (Math.floor(x) % 12 < 2 ? 1.6 : Math.floor(x) % 12 < 4 ? -1.4 : 0) });
    p.paint(curve([[36, 71], [60, 71], [48, 86]]), INK.cream, { tone: 0.6 }).paint(limb(8, 101, 2, 88, 101, 2), trim, { tone: 0.8 });
  },
});

Object.assign(EXTRA, {
  // 등 뒤로 비스듬히 든 야네로의 창
  lance(p) { p.paint(limb(82, 104, 2, 88, 14, 1.8), INK.leather, { tone: 0.9 }).paint(curve([[84, 16], [88, -2], [93, 16], [88, 22]]), INK.steel, { tone: 1 }); },
  medal(p) { p.paint(limb(40, 78, 1.4, 48, 90, 1.4), INK.yellow, { tone: 1 }).paint(limb(56, 78, 1.4, 48, 90, 1.4), INK.rome, { tone: 1 }).paint(ellipse(48, 93, 4.6, 4.6), INK.bronze, { tone: 1.4 }).paint(ellipse(48, 93, 2, 2), INK.france, { tone: 1 }); },
  goldLace(p) { for (const side of [-1, 1]) p.line(INK.bronze, 4, 48 + side * 6, 74, 48 + side * 20, 80, 2); },
});

const T = INK.tan, F = INK.pale;
const col = 'coat:colombia:rome', yel = 'coat:colombia:yellow', roy = 'coat:spain:cream', old = 'coat:snow:rome';

export const BOLIVAR = {
  bolivar: man({ skin: T, frame: [18, 76, 7], brow: 0.8, open: 5, thick: 4, nose: 15, hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: col, extra: 'old goldLace medal' }),
  // 첫 번째와 두 번째 공화국
  ribas: man({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'cap:rome', wear: col }),
  girardot: man({ skin: F, frame: [19, 73, 9], brow: 0.2, open: 5, thick: 2, nose: 10, mouth: 'smile', hair: 'hazel', hat: 'bare:mane', wear: yel }),
  urdaneta: man({ frame: [20, 74, 11], brow: 1.2, open: 3, thick: 3, nose: 13, hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: col }),
  elhuyar: man({ skin: F, frame: [19, 75, 9], brow: 0.8, open: 4, thick: 2, nose: 12, hair: 'copper', whisker: 'w', hat: 'shako:rome', wear: yel }),
  ricaurte: man({ skin: F, frame: [18, 74, 9], brow: 0, open: 5, thick: 2, nose: 11, mouth: 'smile', hair: 'hair', hat: 'bare:short', wear: yel, extra: 'belts' }),
  carabano: man({ skin: T, frame: [22, 73, 13], brow: 0.6, open: 4, thick: 3, nose: 11, hair: 'hair', whisker: 'm', hat: 'slouch', wear: 'shirt:colombia' }),
  montillaM: man({ skin: F, frame: [19, 74, 10], brow: 1.4, open: 3, thick: 2, nose: 13, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bicorne:tri', wear: col }),
  villapol: man({ frame: [21, 74, 12], brow: 0.4, open: 3, thick: 3, nose: 12, extra: 'old', hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'coat:qin:rome' }),
  campoElias: man({ skin: T, frame: [20, 75, 11], brow: 2, open: 5, thick: 4, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'f', hat: 'llanero:rome', wear: 'shirt:colombia', extra: 'lance' }),
  marino: man({ skin: F, frame: [20, 73, 10], brow: 0.4, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'M', hat: 'bare:curl', wear: 'hussar:colombia' }),
  bermudez: man({ skin: T, frame: [23, 75, 15], brow: 2, open: 5, thick: 4, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'bare:mane', wear: 'shirt:rome' }),
  palacios: man({ skin: INK.mahogany, frame: [21, 74, 12], brow: -0.4, open: 4, thick: 3, nose: 11, mouth: 'smile', hair: 'hair', hat: 'bare:short', wear: 'vest:leather', extra: 'scarf' }),
  briceno: man({ skin: F, frame: [18, 74, 8], brow: 0.4, open: 4, thick: 2, nose: 12, extra: 'glasses', hair: 'hair', hat: 'bare:short', wear: 'suit:qin:black' }),
  arismendi: man({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'kerchief:rome', wear: 'shirt:colombia', extra: 'scar' }),
  // 초원과 안데스
  soublette: man({ skin: F, frame: [18, 75, 8], brow: 0.2, open: 4, thick: 2, nose: 13, hair: 'straw', whisker: 'w', hat: 'kepi:colombia', wear: yel }),
  lara: man({ frame: [21, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'bicorne:tri', wear: yel }),
  torresP: man({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 5, thick: 3, nose: 11, hair: 'hair', whisker: 'w', hat: 'bare:short', wear: col, extra: 'belts' }),
  valdesM: man({ frame: [20, 74, 11], brow: 1.6, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'hazel', whisker: 'M', hat: 'shako:leaf', wear: 'coat:leaf:rome' }),
  paez: man({ skin: T, frame: [23, 73, 15], brow: 0.8, open: 5, thick: 4, nose: 11, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'bare:curl', wear: 'ruana:snow:rome', extra: 'lance' }),
  aramendi: man({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'llanero:colombia', wear: 'shirt:leaf', extra: 'lance' }),
  cedeno: man({ skin: T, frame: [20, 75, 11], brow: 1, open: 4, thick: 4, nose: 13, extra: 'scar lance', hair: 'hair', whisker: 'M', hat: 'llanero:rome', wear: 'ruana:colombia:yellow' }),
  infante: man({ skin: INK.mahogany, frame: [22, 74, 13], brow: 0.6, open: 5, thick: 3, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'kerchief:yellow', wear: 'coat:rome:yellow' }),
  santander: man({ skin: F, frame: [21, 73, 13], brow: 1, open: 3, thick: 3, nose: 13, hair: 'hair', whisker: 'M', hat: 'bare:short', wear: col, extra: 'medal' }),
  anzoategui: man({ frame: [21, 75, 12], brow: 2.2, open: 3, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: yel }),
  cordova: man({ skin: F, frame: [18, 73, 9], brow: 0.8, open: 5, thick: 2, nose: 10, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bare:curl', wear: 'hussar:colombia' }),
  rondon: man({ skin: INK.mahogany, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'llanero:yellow', wear: 'coat:colombia:rome', extra: 'lance' }),
  rook: man({ skin: F, frame: [23, 73, 14], brow: -0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:leaf' }),
  paris: man({ frame: [19, 74, 10], brow: 0.6, open: 4, thick: 2, nose: 12, hair: 'hazel', whisker: 'm', hat: 'shako:rome', wear: yel }),
  foley: man({ skin: F, frame: [20, 74, 10], brow: -0.2, open: 3, thick: 2, nose: 12, extra: 'glasses', hair: 'copper', hat: 'bare:bald', wear: 'suit:leaf:cream' }),
  olearyD: man({ skin: F, frame: [19, 72, 9], brow: 0.4, open: 5, thick: 2, nose: 11, mouth: 'smile', hair: 'copper', hat: 'bare:mane', wear: col, extra: 'feather' }),
  // 카라보보에서 후닌까지
  plaza: man({ skin: F, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 2, nose: 12, hair: 'hair', whisker: 'w', hat: 'bicorne:tri', wear: col }),
  ferrier: man({ skin: F, frame: [19, 75, 10], brow: 1, open: 3, thick: 2, nose: 14, hair: 'hazel', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:france' }),
  silva: man({ skin: INK.mahogany, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 12, hair: 'hair', whisker: 'M', hat: 'helmet:bronze', wear: 'hussar:rome' }),
  sandes: man({ skin: F, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'shako:leaf', wear: 'coat:leaf:black' }),
  barreto: man({ skin: T, frame: [20, 74, 12], brow: 0.8, open: 3, thick: 3, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'helmet:steel', wear: 'hussar:colombia' }),
  salom: man({ frame: [21, 74, 12], brow: 0.2, open: 3, thick: 3, nose: 13, extra: 'old', hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'coat:qin:yellow' }),
  flores: man({ skin: T, frame: [20, 72, 11], brow: 0.8, open: 4, thick: 2, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'bare:curl', wear: 'hussar:colombia' }),
  sucre: man({ skin: F, frame: [18, 73, 8], brow: 0, open: 5, thick: 2, nose: 12, hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:colombia:rome', extra: 'medal goldLace' }),
  necochea: man({ skin: F, frame: [20, 75, 10], brow: 1.4, open: 4, thick: 3, nose: 13, extra: 'scar', hair: 'hazel', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:turk' }),
  millerW: man({ skin: F, frame: [19, 75, 10], brow: 0.4, open: 4, thick: 3, nose: 14, extra: 'bandhand', hair: 'straw', whisker: 'w', hat: 'bare:short', wear: 'hussar:rome' }),
  suarezI: man({ skin: F, frame: [19, 74, 9], brow: 1.2, open: 5, thick: 2, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'czapka:rome', wear: 'hussar:rome' }),
  braun: man({ skin: F, frame: [21, 74, 13], brow: 1, open: 3, thick: 3, nose: 11, hair: 'straw', whisker: 'M', hat: 'bearskin', wear: 'hussar:qin' }),
  carvajal: man({ skin: T, frame: [21, 73, 12], brow: 1.6, open: 4, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'f', hat: 'llanero:rome', wear: 'hussar:leaf', extra: 'lance' }),
  saenzM: man({ frame: [17, 72, 7], brow: 0.4, open: 6, thick: 2, nose: 10, mouth: 'smile', lash: true, hair: 'hair', hat: 'bare:long', wear: 'hussar:rome' }),
  // 왕의 군대
  magdalenaCaptain: man({ skin: T, frame: [22, 74, 14], brow: 1, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'round', wear: roy }),
  correa: man({ frame: [20, 74, 11], brow: 0.4, open: 4, thick: 3, nose: 13, hair: 'silver', whisker: 'w', hat: 'bicorne:rome', wear: old }),
  izquierdo: man({ frame: [19, 75, 10], brow: 1.4, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'shako:snow', wear: roy }),
  monteverde: man({ skin: F, frame: [21, 74, 12], brow: 1.8, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:pompey:rome', extra: 'fleece' }),
  salomon: man({ skin: F, frame: [19, 74, 9], brow: 0.2, open: 4, thick: 2, nose: 12, hair: 'snow', hat: 'bare:tail', wear: old }),
  ceballos: man({ frame: [21, 75, 13], brow: 1, open: 3, thick: 3, nose: 12, hair: 'silver', whisker: 'm', hat: 'bicorne:rome', wear: roy }),
  yanez: man({ skin: T, frame: [20, 75, 12], brow: 2.2, open: 4, thick: 4, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'llanero:spain', wear: 'ruana:spain:cream', extra: 'lance' }),
  boves: man({ skin: F, frame: [23, 74, 15], brow: 2.4, open: 5, thick: 4, nose: 12, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'bare:mane', wear: 'shirt:black', extra: 'lance' }),
  moralesF: man({ skin: T, frame: [22, 73, 15], brow: 2.2, open: 3, thick: 4, nose: 11, mouth: 'frown', hair: 'hair', whisker: 'f', hat: 'round', wear: 'coat:leather:rome', extra: 'scar' }),
  cajigal: man({ skin: F, frame: [20, 74, 10], brow: 0, open: 3, thick: 2, nose: 13, extra: 'old', hair: 'snow', hat: 'bicorne:rome', wear: 'coat:pompey:snow' }),
  calzada: man({ skin: T, frame: [21, 74, 13], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'shako:rome', wear: roy }),
  marineCaptain: man({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'bicorne:none', wear: 'coat:turk:snow' }),
  renovales: man({ skin: F, frame: [18, 75, 8], brow: 1, open: 3, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'slouch', wear: 'suit:black:leather' }),
  lopezR: man({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'llanero:rome', wear: roy }),
  barreiro: man({ skin: F, frame: [18, 73, 8], brow: 0.4, open: 5, thick: 2, nose: 11, hair: 'hazel', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  jimenezF: man({ frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'shako:snow', wear: roy }),
  latorre: man({ frame: [20, 73, 11], brow: 0.8, open: 4, thick: 3, nose: 12, hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:pompey:rome', extra: 'star' }),
  garciaT: man({ skin: T, frame: [21, 75, 13], brow: 2, open: 3, thick: 4, nose: 13, mouth: 'frown', hair: 'silver', whisker: 'M', hat: 'bearskin', wear: old, extra: 'belts' }),
  garciaB: man({ skin: T, frame: [22, 74, 13], brow: 1, open: 3, thick: 3, nose: 13, extra: 'old', hair: 'silver', whisker: 'f', hat: 'round', wear: 'coat:qin:rome' }),
  agualongo: man({ skin: T, frame: [22, 73, 13], brow: 1.2, open: 4, thick: 3, nose: 11, hair: 'hair', hat: 'band:rome', wear: 'ruana:spain:bronze' }),
  merchancano: man({ frame: [19, 75, 9], brow: 1, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'slouch', wear: 'ruana:leather:rome' }),
  canterac: man({ skin: F, frame: [19, 75, 10], brow: 1.4, open: 3, thick: 2, nose: 14, hair: 'hazel', whisker: 'M', hat: 'plume', wear: 'hussar:pompey' }),
  bedoya: man({ frame: [21, 74, 12], brow: 1.6, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'helmet:steel', wear: 'breast:spain' }),
  // 이야기에만 나오는 사람
  rodriguezS: man({ skin: F, frame: [21, 75, 11], brow: -0.4, open: 4, thick: 4, nose: 14, mouth: 'smile', extra: 'glasses old', hair: 'silver', hat: 'bare:bald', wear: 'suit:leather:cream' }),
  petion: man({ skin: INK.mahogany, frame: [20, 74, 10], brow: 0.2, open: 4, thick: 3, nose: 12, hair: 'hair', hat: 'bare:short', wear: 'coat:qin:rome', extra: 'medal' }),
  sanMartin: man({ frame: [19, 74, 10], brow: 1.4, open: 5, thick: 5, nose: 15, hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:qin:rome', extra: 'sash' }),
};
