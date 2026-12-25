import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { strands } from './portrait-parts.js';
import { EXTRA, HAT, WEAR, man } from './portraits-napoleon.js';
import './portraits-washington.js';

// 수보로프 편의 인물. 수보로프의 주름진 마른 얼굴과 이마 위로 솟은 흰 머리 한 줌, 아브람 한니발의 아프리카 얼굴처럼 널리 알려진 특징 말고는 거의 모두 게임용 각색이다.
// 얼굴과 옷의 바탕은 나폴레옹·조지 워싱턴 편의 것을 함께 쓴다.

const body = [[4, 104], [8, 86], [24, 76], [40, 71], [56, 71], [72, 76], [88, 86], [92, 104]];

Object.assign(HAT, {
  // 이마 위로 한 줌 솟은 성긴 흰 머리
  tuft(p) {
    HAT.thin(p);
    p.paint(curve([[40, 26], [36, 14], [42, 5], [55, 2], [51, 8], [59, 11], [54, 17], [55, 26], [48, 22]]), INK.snow, { tone: 0.9, detail: strands });
  },
  // 옆머리만 남은 머리
  thin(p) { for (const side of [-1, 1]) p.paint(curve([[48 + side * 25, 50], [48 + side * 27, 36], [48 + side * 21, 22], [48 + side * 13, 17], [48 + side * 18, 32], [48 + side * 20, 48]]), INK.snow, { tone: 0.5, detail: strands }); },
  // 포툠킨이 만든 러시아 군모. 앞에 놋쇠 띠, 위로 가로지른 털 볏
  casque(p, tag) {
    p.paint(curve([[24, 34], [23, 16], [34, 6], [62, 6], [73, 16], [72, 34], [48, 27]]), INK.black, { tone: 0.9 });
    p.paint(curve([[14, 20], [20, 0], [34, -9], [48, -11], [62, -9], [76, 0], [82, 20], [70, 13], [48, 5], [26, 13]]), INK[tag], { tone: 0.8, detail: strands });
    p.paint(shape([[36, 28], [38, 15], [58, 15], [60, 28], [48, 25]], { round: 0.4 }), INK.bronze, { tone: 1 }).paint(ellipse(48, 21, 3, 3.6), INK.black, { tone: 1 });
    p.paint(limb(25, 32, 2, 71, 32, 2), INK.bronze, { tone: 0.5 });
  },
  // 폴란드 귀족의 네모난 털 테 모자
  konfederatka(p, tag) {
    p.paint(shape([[27, 20], [15, 6], [48, 1], [81, 6], [69, 20]], { round: 0.25 }), INK[tag], { tone: 0.6, detail: (x) => (Math.abs(x - 48) < 1 ? -1.4 : 0) });
    p.paint(curve([[22, 32], [22, 17], [48, 12], [74, 17], [74, 32], [48, 26]]), INK.leather, { tone: -0.3, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? 1.2 : 0) });
    p.paint(curve([[70, 18], [73, 5], [83, 2], [77, 19]]), INK.snow, { tone: 0.7, detail: strands });
  },
  // 크게 부푼 오스만의 투르반
  kavuk(p, tag) {
    p.paint(shape([[34, 12], [36, -10], [60, -10], [62, 12]], { round: 0.6 }), INK[tag], { tone: 0.4, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0) });
    p.paint(curve([[13, 30], [12, 13], [28, 3], [48, 0], [68, 3], [84, 13], [83, 30], [66, 34], [48, 29], [30, 34]]), INK.snow, { tone: 0.4, detail: (x, y) => (Math.floor(y * 1.2 + Math.abs(x - 48) * 0.5) % 8 < 1 ? -1.3 : 0.2) });
    p.paint(ellipse(48, 14, 4, 4.6), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 14, 1.8, 2.2), INK.rome, { tone: 1 }).paint(curve([[46, 11], [40, -9], [50, -14], [53, 10]]), INK.cream, { tone: 0.7, detail: strands });
  },
  // 예니체리의 흰 천 모자. 뒤로 길게 접힌다
  bork(p) {
    p.paint(curve([[29, 30], [27, 4], [36, -9], [60, -9], [80, 4], [88, 34], [80, 52], [76, 28], [66, 14], [67, 30], [48, 26]]), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) });
    p.paint(limb(28, 28, 3.2, 68, 28, 3.2), INK.bronze, { tone: 1 }).paint(limb(48, 26, 2.4, 47, 7, 2.4), INK.bronze, { tone: 1.2 });
  },
  // 높이 틀어 올린 머리와 작은 왕관
  crown(p, tag) {
    HAT.lady(p, tag);
    p.paint(shape([[34, 17], [31, 6], [40, 10], [48, 2], [56, 10], [65, 6], [62, 17]], { round: 0.2 }), INK.bronze, { tone: 1.1 });
    for (const [x, y] of [[40, 13], [48, 10], [56, 13]]) p.paint(ellipse(x, y, 2, 2.4), INK.rome, { tone: 1.2 });
  },
  hood(p) { p.paint(curve([[13, 92], [16, 26], [30, 6], [48, 0], [66, 6], [80, 26], [83, 92], [72, 76], [70, 36], [48, 23], [26, 36], [24, 76]]), INK.black, { tone: 0.9 }); p.paint(limb(48, 5, 1.4, 48, 17, 1.4), INK.bronze, { tone: 1 }).paint(limb(43, 10, 1.4, 53, 10, 1.4), INK.bronze, { tone: 1 }); },
});

Object.assign(WEAR, {
  // 가슴을 풀어 헤친 흰 셔츠와 목에 건 십자가, 어깨에 걸친 낡은 망토
  field(p) {
    p.paint(curve(body), INK.cream, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.4) % 12 === 0 ? -0.9 : 0) });
    p.paint(shape([[41, 72], [55, 72], [48, 90]], { round: 0.3 }), INK.pale, { tone: 0.2 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 7, 71], [48 + side * 19, 74], [48 + side * 15, 90], [48 + side * 5, 86]]), INK.snow, { tone: side < 0 ? 0.8 : 0.4 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 75], [48 + side * 38, 80], [48 + side * 45, 104], [48 + side * 30, 104]]), INK.catherine, { tone: side < 0 ? 0.2 : -0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0) });
    p.line(INK.leather, 1, 42, 73, 48, 88, 1).line(INK.leather, 1, 54, 73, 48, 88, 1).paint(limb(48, 86, 1.6, 48, 97, 1.6), INK.bronze, { tone: 1.2 }).paint(limb(44, 90, 1.6, 52, 90, 1.6), INK.bronze, { tone: 1.2 });
  },
  // 폴란드 귀족의 겉옷과 넓은 허리띠
  kontusz(p, main, trim) {
    p.paint(curve(body), main, { tone: 0.2, detail: (x) => (Math.floor(x) % 13 === 0 ? -0.8 : 0) });
    p.paint(shape([[42, 72], [54, 72], [58, 104], [38, 104]], { round: 0.3 }), trim, { tone: 0.6 });
    for (let y = 80; y < 98; y += 6) p.paint(ellipse(48, y, 2, 2), INK.bronze, { tone: 1.2 });
    p.paint(limb(26, 100, 4.4, 70, 100, 4.4), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0) });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 5, 70], [48 + side * 18, 74], [48 + side * 13, 82]]), trim, { tone: 0.9 });
  },
  // 털을 댄 오스만 장군의 겉옷
  fur(p, main) {
    p.paint(curve(body), main, { tone: 0.2, detail: (x, y) => (Math.hypot((x % 14) - 7, (y % 14) - 7) < 2.2 ? 1.5 : 0) });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 4, 70], [48 + side * 19, 74], [48 + side * 16, 104], [48 + side * 5, 104]]), INK.leather, { tone: side < 0 ? 0.2 : -0.2, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? 1.2 : 0) });
  },
});

Object.assign(EXTRA, {
  cross(p) { p.paint(limb(76, 104, 2, 76, 62, 2), INK.bronze, { tone: 1.2 }).paint(limb(67, 73, 2, 85, 73, 2), INK.bronze, { tone: 1.2 }).paint(limb(71, 66, 1.4, 81, 66, 1.4), INK.bronze, { tone: 1.2 }); },
  scythe(p) { p.paint(limb(80, 104, 1.8, 86, 18, 1.8), INK.leather, { tone: 0.9 }).paint(curve([[84, 20], [82, 2], [89, -12], [91, 4], [89, 22]]), INK.steel, { tone: 1 }); },
  whiteStar(p) { p.paint(ellipse(28, 91, 6, 6), INK.snow, { tone: 0.6 }).paint(limb(28, 87, 1.4, 28, 95, 1.4), INK.rome, { tone: 0.9 }).paint(limb(24, 91, 1.4, 32, 91, 1.4), INK.rome, { tone: 0.9 }); },
  shackle(p) { for (const x of [30, 39, 48, 57, 66]) p.paint(ellipse(x, 90, 5, 3.4), INK.iron, { tone: 0.8 }).paint(ellipse(x, 90, 2.4, 1.4), INK.black, { tone: 0.4 }); },
  tear(p) { for (const x of [35, 61]) p.paint(ellipse(x, 57, 1.8, 3), INK.water, { tone: 1.8 }); },
});

const F = INK.pale, T = INK.tan, M = INK.mahogany;
const gre = 'coat:catherine:rome', cav = 'hussar:catherine', aus = 'coat:snow:rome', fre = 'coat:france:snow';

export const SUVOROV = {
  suvorov: man({ skin: F, frame: [18, 74, 8], brow: 0.8, open: 5, thick: 2, nose: 13, mouth: 'smile', extra: 'old', hair: 'snow', hat: 'tuft', wear: 'field' }),

  // 러시아: 7년 전쟁과 첫 폴란드 전쟁
  tekely: man({ skin: T, frame: [21, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 13, hair: 'hair', whisker: 'M', hat: 'hussar:rome', wear: cav }),
  medem: man({ skin: F, frame: [20, 76, 10], brow: 0.2, open: 3, thick: 2, nose: 12, mouth: 'frown', hair: 'white', hat: 'tricorn:lace', wear: gre, extra: 'roll' }),
  durovCossack: man({ skin: T, frame: [22, 74, 14], brow: 1.2, open: 4, thick: 4, nose: 11, mouth: 'shout', hair: 'hazel', whisker: 'F', hat: 'papakha', wear: 'kaftan:pompey' }),
  taubrin: man({ skin: F, frame: [19, 72, 9], brow: 0, open: 6, thick: 2, nose: 10, mouth: 'smile', hair: 'straw', hat: 'mitre:bronze', wear: gre, extra: 'belts' }),
  svGunner: man({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 11, hair: 'copper', whisker: 'm', hat: 'casque:rome', wear: 'coat:rome:black' }),
  svJaeger: man({ skin: T, frame: [19, 75, 9], brow: 1.4, open: 3, thick: 3, nose: 13, hair: 'hazel', whisker: 'w', hat: 'casque:leaf', wear: 'coat:catherine:catherine', extra: 'belts' }),
  svSurgeon: man({ skin: F, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'grey', hat: 'bare:tail', wear: 'vest:leather', extra: 'glasses scarf' }),
  kastelli: man({ skin: T, frame: [19, 74, 10], brow: 1, open: 4, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'tricorn:snow', wear: 'breast:catherine' }),
  shepelev: man({ skin: F, frame: [23, 73, 15], brow: 0.8, open: 3, thick: 3, nose: 11, hair: 'straw', whisker: 'M', hat: 'tricorn:lace', wear: 'coat:royal:rome' }),
  ribock: man({ skin: F, frame: [21, 76, 13], brow: 1.4, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'tricorn:rome', wear: gre }),
  kiselevS: man({ frame: [22, 75, 14], brow: 1.8, open: 4, thick: 4, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'mitre:bronze', wear: gre, extra: 'scar belts' }),
  bakhul: man({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, thick: 4, nose: 13, hair: 'hair', whisker: 'F', hat: 'papakha', wear: 'kaftan:rome', extra: 'scar' }),
  // 다뉴브강과 흑해
  maurinov: man({ skin: F, frame: [19, 73, 10], brow: 0.6, open: 5, thick: 2, nose: 11, hair: 'hazel', hat: 'tricorn:black', wear: gre, extra: 'roll' }),
  motchebelov: man({ skin: T, frame: [23, 75, 15], brow: 0.4, open: 4, thick: 4, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'M', hat: 'tricorn:leaf', wear: gre }),
  rosenHussar: man({ skin: F, frame: [20, 76, 9], brow: 0.8, open: 3, thick: 2, nose: 14, hair: 'straw', whisker: 'm', hat: 'hussar:pompey', wear: cav }),
  reck: man({ skin: F, frame: [22, 74, 13], brow: 1, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'grey', whisker: 'w', hat: 'casque:snow', wear: gre }),
  orlovV: man({ skin: T, frame: [23, 74, 14], brow: 1.2, open: 4, thick: 4, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'M', hat: 'papakha', wear: 'kaftan:catherine', extra: 'star' }),
  isaevCossack: man({ skin: T, frame: [20, 76, 11], brow: 1.8, open: 3, thick: 3, nose: 14, hair: 'copper', whisker: 'F', hat: 'papakha', wear: 'kaftan:pompey' }),
  novikov: man({ frame: [21, 73, 13], brow: 0.8, open: 6, thick: 3, nose: 10, mouth: 'shout', hair: 'straw', whisker: 'm', hat: 'casque:bronze', wear: gre, extra: 'belts' }),
  derfelden: man({ skin: F, frame: [21, 77, 12], brow: 0.4, open: 3, thick: 3, nose: 14, extra: 'old whiteStar', hair: 'white', hat: 'bicorne:none', wear: gre }),
  karaczay: man({ skin: T, frame: [20, 74, 11], brow: 2, open: 5, thick: 4, nose: 14, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:snow' }),
  shakhovsky: man({ skin: F, frame: [19, 75, 9], brow: 0.8, open: 4, thick: 2, nose: 13, hair: 'white', hat: 'bicorne:rome', wear: gre, extra: 'roll' }),
  coburg: man({ skin: F, frame: [23, 74, 14], brow: 0, open: 4, thick: 3, nose: 13, mouth: 'smile', hair: 'white', hat: 'bicorne:leaf', wear: aus, extra: 'star' }),
  lacyB: man({ skin: F, frame: [19, 76, 11], brow: 1.4, open: 4, thick: 2, nose: 14, mouth: 'frown', hair: 'copper', hat: 'bicorne:snow', wear: gre, extra: 'bandhand' }),
  lvovS: man({ frame: [20, 73, 10], brow: 0.2, open: 5, thick: 2, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'casque:rome', wear: gre }),
  deRibas: man({ skin: T, frame: [20, 75, 10], brow: 1.2, open: 3, thick: 3, nose: 14, mouth: 'smile', hair: 'hair', hat: 'bicorne:snow', wear: 'coat:pompey:snow', extra: 'whiteStar' }),
  kutkinsky: man({ skin: F, frame: [20, 74, 11], brow: 1, open: 5, thick: 3, nose: 13, mouth: 'shout', hair: 'hazel', whisker: 'F', hat: 'hood', wear: 'robe:black', extra: 'cross' }),
  // 1794년과 1799년
  shevich: man({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, nose: 13, hair: 'hair', whisker: 'M', hat: 'casque:black', wear: 'breast:catherine' }),
  islenyev: man({ skin: F, frame: [20, 74, 10], brow: 0.6, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'helmet:black', wear: cav }),
  buxhoeveden: man({ skin: F, frame: [24, 74, 16], brow: 0.8, open: 3, thick: 3, nose: 12, mouth: 'frown', hair: 'white', hat: 'bicorne:none', wear: gre, extra: 'star' }),
  fersen: man({ skin: F, frame: [20, 77, 10], brow: 0.4, open: 3, thick: 2, nose: 15, hair: 'grey', hat: 'bicorne:snow', wear: gre }),
  potemkinP: man({ skin: F, frame: [22, 73, 13], brow: 1.2, open: 4, thick: 3, nose: 12, hair: 'hazel', hat: 'bare:tail', wear: gre, extra: 'star' }),
  beloposki: man({ frame: [21, 75, 11], brow: 1, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bare:bald', wear: 'vest:catherine', extra: 'glasses' }),
  denisovCossack: man({ skin: T, frame: [22, 76, 13], brow: 1, open: 4, thick: 4, nose: 13, mouth: 'smile', hair: 'hair', whisker: 'M', hat: 'papakha', wear: 'hussar:pompey', extra: 'scar' }),
  rosenbergA: man({ skin: F, frame: [21, 77, 12], brow: 1.6, open: 3, thick: 2, nose: 13, mouth: 'frown', extra: 'old', hair: 'white', hat: 'tricorn:lace', wear: gre }),
  chasteler: man({ skin: F, frame: [18, 74, 9], brow: 0.4, open: 5, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bicorne:leaf', wear: aus, extra: 'scar' }),
  schveikovski: man({ frame: [22, 74, 14], brow: 1.4, open: 4, thick: 3, nose: 11, hair: 'white', hat: 'tricorn:rome', wear: gre, extra: 'roll' }),
  fuchsE: man({ skin: F, frame: [18, 72, 8], brow: -0.4, open: 5, thick: 1, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'bare:curl', wear: 'suit:leaf:cream', extra: 'glasses' }),
  kray: man({ skin: T, frame: [21, 76, 13], brow: 1.2, open: 3, thick: 4, nose: 13, hair: 'snow', whisker: 'm', hat: 'bicorne:leaf', wear: aus, extra: 'old' }),
  rehbinder: man({ skin: F, frame: [23, 76, 13], brow: 0.6, open: 4, thick: 3, nose: 12, hair: 'white', hat: 'tricorn:black', wear: gre, extra: 'roll scarf' }),
  trubnikov: man({ skin: T, frame: [19, 75, 10], brow: 1.8, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'cap:catherine', wear: gre, extra: 'belts' }),
  trevogin: man({ frame: [21, 74, 12], brow: 1, open: 5, thick: 4, nose: 11, mouth: 'shout', hair: 'copper', whisker: 'm', hat: 'mitre:bronze', wear: gre, extra: 'belts' }),
  kamenskyN: man({ skin: F, frame: [19, 72, 9], brow: 1.4, open: 5, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bare:mane', wear: gre }),

  // 프로이센과 바르 연맹
  landsbergHussar: man({ skin: F, frame: [20, 75, 11], brow: 1.4, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'straw', whisker: 'M', hat: 'hussar:yellow', wear: 'hussar:black' }),
  gollnowCaptain: man({ skin: F, frame: [22, 74, 13], brow: 1, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'white', hat: 'tricorn:none', wear: 'coat:prussia:rome', extra: 'roll' }),
  fpulaski: man({ skin: F, frame: [19, 73, 10], brow: 1.4, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'M', hat: 'konfederatka:rome', wear: 'kontusz:poland:snow' }),
  orzeszko: man({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 3, thick: 4, nose: 12, hair: 'grey', whisker: 'M', hat: 'konfederatka:pompey', wear: 'kontusz:leaf:yellow' }),
  moszczynski: man({ skin: F, frame: [21, 76, 12], brow: 0.8, open: 3, thick: 3, nose: 14, hair: 'hair', whisker: 'M', hat: 'bare:short', wear: 'kontusz:xia:bronze' }),
  dumouriez: man({ skin: F, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 2, nose: 13, mouth: 'smile', hair: 'white', hat: 'tricorn:snow', wear: fre, extra: 'roll star' }),
  miaczynski: man({ skin: F, frame: [20, 73, 11], brow: 0.4, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'hazel', whisker: 'M', hat: 'konfederatka:snow', wear: 'kontusz:pompey:rome' }),
  sapiehaBar: man({ skin: F, frame: [19, 76, 9], brow: -0.2, open: 4, thick: 2, nose: 15, hair: 'straw', whisker: 'm', hat: 'konfederatka:poland', wear: 'breast:poland' }),
  stolowiczeGuard: man({ skin: T, frame: [22, 75, 14], brow: 1.6, open: 5, thick: 4, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'bork', wear: 'kaftan:poland' }),
  oginski: man({ skin: F, frame: [20, 74, 10], brow: -0.6, open: 4, thick: 2, nose: 13, mouth: 'smile', hair: 'white', hat: 'bare:tail', wear: 'kontusz:pompey:bronze', extra: 'star' }),
  belak: man({ skin: T, frame: [21, 75, 13], brow: 1.8, open: 3, thick: 4, nose: 13, hair: 'hair', whisker: 'F', hat: 'fez', wear: 'kaftan:poland' }),
  choisy: man({ skin: F, frame: [20, 75, 11], brow: 1.2, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'white', hat: 'tricorn:lace', wear: fre, extra: 'whiteStar' }),
  galibert: man({ skin: T, frame: [21, 73, 12], brow: 1, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'tricorn:rome', wear: fre, extra: 'scar' }),

  // 오스만
  bimPasha: man({ skin: T, frame: [22, 74, 14], brow: 1.6, open: 4, thick: 4, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'turban:snow', wear: 'fur:rome' }),
  turtukaiBey: man({ skin: T, frame: [23, 75, 15], brow: 1, open: 3, thick: 5, nose: 12, hair: 'grey', whisker: 'F', hat: 'turban:leaf', wear: 'kaftan:leather' }),
  saryMehmed: man({ skin: F, frame: [20, 74, 11], brow: 1.8, open: 5, thick: 3, nose: 14, hair: 'straw', whisker: 'M', hat: 'kavuk:bronze', wear: 'fur:yellow' }),
  hirsovaPasha: man({ skin: T, frame: [21, 77, 12], brow: 0.6, open: 3, thick: 4, nose: 15, hair: 'silver', whisker: 'F', hat: 'kavuk:rome', wear: 'fur:pompey' }),
  janissaryAga: man({ skin: T, frame: [21, 75, 13], brow: 2, open: 4, thick: 4, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'bork', wear: 'kaftan:rome' }),
  kozludzhiPasha: man({ skin: T, frame: [24, 74, 16], brow: 0.8, open: 3, thick: 4, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'F', hat: 'kavuk:leaf', wear: 'fur:leaf' }),
  kinburnAga: man({ skin: T, frame: [22, 76, 13], brow: 1.8, open: 5, thick: 5, nose: 13, mouth: 'shout', extra: 'scar', hair: 'hair', whisker: 'f', hat: 'turban:rome', wear: 'kaftan:ottoman' }),
  engineerFrench: man({ skin: F, frame: [18, 74, 9], brow: 0.2, open: 4, thick: 2, nose: 13, extra: 'glasses', hair: 'hazel', hat: 'tricorn:black', wear: 'coat:pompey:black' }),
  swordTurk: man({ skin: M, frame: [24, 73, 17], brow: 2.2, open: 5, thick: 5, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'kerchief:rome', wear: 'shirt:ottoman' }),
  ochakovPasha: man({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, nose: 15, hair: 'grey', whisker: 'F', hat: 'kavuk:pompey', wear: 'fur:xia' }),
  osmanPashaF: man({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 5, thick: 3, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'kavuk:rome', wear: 'fur:snow' }),
  fokshaniAga: man({ skin: T, frame: [23, 74, 15], brow: 1.8, open: 3, thick: 5, nose: 12, hair: 'copper', whisker: 'F', hat: 'bork', wear: 'kaftan:leaf' }),
  tirguPasha: man({ skin: F, frame: [21, 76, 12], brow: 1, open: 4, thick: 3, nose: 14, hair: 'hazel', whisker: 'f', hat: 'turban:yellow', wear: 'fur:catherine' }),
  cenazeHasan: man({ skin: F, frame: [17, 78, 7], brow: -0.4, open: 3, thick: 3, nose: 15, mouth: 'frown', extra: 'old', hair: 'silver', whisker: 'F', hat: 'kavuk:rome', wear: 'fur:bronze' }),
  izmailAgha: man({ skin: T, frame: [22, 75, 14], brow: 2, open: 4, thick: 5, nose: 13, mouth: 'frown', hair: 'grey', whisker: 'M', hat: 'bork', wear: 'kaftan:pompey', extra: 'scar' }),
  aidosMehmed: man({ skin: T, frame: [21, 77, 12], brow: 1.4, open: 3, thick: 5, nose: 15, extra: 'old', hair: 'snow', whisker: 'F', hat: 'kavuk:leaf', wear: 'fur:rome' }),
  kaplanGiray: man({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 3, thick: 4, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'M', hat: 'papakha', wear: 'fur:pompey' }),

  // 1794년의 폴란드
  kobrynCaptain: man({ skin: F, frame: [20, 73, 10], brow: 0.8, open: 6, thick: 3, nose: 11, mouth: 'shout', hair: 'straw', whisker: 'M', hat: 'czapka:poland', wear: 'coat:poland:snow' }),
  serakowski: man({ skin: F, frame: [20, 76, 10], brow: 0.8, open: 4, thick: 3, nose: 14, hair: 'hazel', whisker: 'w', hat: 'konfederatka:poland', wear: 'coat:pompey:poland' }),
  bischewski: man({ frame: [22, 74, 14], brow: 1.4, open: 3, thick: 3, nose: 12, mouth: 'frown', hair: 'grey', whisker: 'M', hat: 'konfederatka:snow', wear: 'coat:pompey:poland', extra: 'scar' }),
  zajaczek: man({ skin: F, frame: [21, 73, 12], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:poland:bronze' }),
  jasinskiJ: man({ skin: F, frame: [18, 73, 8], brow: 0.4, open: 5, thick: 2, nose: 12, mouth: 'smile', hair: 'hair', hat: 'bare:mane', wear: 'coat:pompey:poland', extra: 'scarf' }),
  berek: man({ skin: T, frame: [20, 75, 10], brow: 1, open: 4, thick: 3, nose: 14, hair: 'hair', whisker: 'F', hat: 'konfederatka:black', wear: 'hussar:pompey' }),
  // 1799년의 프랑스
  moreau: man({ skin: F, frame: [21, 74, 11], brow: 0.2, open: 4, thick: 2, nose: 13, hair: 'hair', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:bronze' }),
  dombrowski: man({ skin: F, frame: [22, 75, 13], brow: 1, open: 3, thick: 3, nose: 12, hair: 'straw', whisker: 'M', hat: 'czapka:poland', wear: 'coat:pompey:poland' }),
  salme: man({ frame: [21, 74, 12], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:france:rome' }),
  halfBrigade17: man({ skin: T, frame: [22, 76, 13], brow: 0.8, open: 3, thick: 4, nose: 13, mouth: 'frown', extra: 'scar belts', hair: 'grey', whisker: 'M', hat: 'bicorne:tri', wear: fre }),
  saintCyr: man({ skin: F, frame: [18, 76, 8], brow: 0.6, open: 3, thick: 2, nose: 15, hair: 'hair', hat: 'bare:short', wear: 'coat:france:bronze' }),
  gudin: man({ skin: F, frame: [20, 74, 12], brow: 1, open: 4, thick: 2, nose: 12, hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  lecourbe: man({ skin: T, frame: [22, 75, 14], brow: 1.8, open: 4, thick: 4, nose: 13, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:france:bronze', extra: 'scar' }),

  // 이야기 속의 사람들
  vasiliS: man({ skin: F, frame: [20, 77, 11], brow: 1.2, open: 3, thick: 3, nose: 14, mouth: 'frown', extra: 'old roll', hair: 'white', hat: 'bare:tail', wear: 'coat:catherine:cream' }),
  sashaBoy: man({ skin: F, frame: [17, 69, 7], brow: 0, open: 7, thick: 1, nose: 8, mouth: 'smile', hair: 'straw', hat: 'bare:short', wear: 'vest:catherine' }),
  hannibalA: man({ skin: M, frame: [21, 75, 11], brow: 0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', extra: 'old sash', hair: 'white', hat: 'bare:tail', wear: 'coat:catherine:rome' }),
  elizabethP: man({ skin: F, frame: [21, 72, 10], brow: -0.4, open: 5, thick: 1, nose: 9, mouth: 'smile', lash: true, hair: 'hazel', hat: 'crown:b', wear: 'gown:pompey', extra: 'beads' }),
  monkL: man({ skin: F, frame: [22, 75, 13], brow: -0.8, open: 6, thick: 3, nose: 12, mouth: 'shout', hair: 'grey', whisker: 'F', hat: 'hood', wear: 'robe:black' }),
  catherine2: man({ skin: F, frame: [23, 75, 13], brow: 0.2, open: 4, thick: 1, nose: 12, mouth: 'smile', lash: true, extra: 'sash', hair: 'white', hat: 'crown:l', wear: 'gown:catherine' }),
  potemkin: man({ frame: [24, 75, 16], brow: 0.8, open: 4, thick: 3, nose: 13, mouth: 'frown', extra: 'patch star', hair: 'hazel', hat: 'bare:mane', wear: 'coat:rome:bronze' }),
  rumyantsev: man({ skin: F, frame: [23, 76, 14], brow: 1, open: 3, thick: 3, nose: 14, extra: 'roll star', hair: 'white', hat: 'bare:tail', wear: gre }),
  kamenskyM: man({ skin: F, frame: [20, 74, 11], brow: 2, open: 4, thick: 3, nose: 11, mouth: 'shout', hair: 'white', hat: 'tricorn:lace', wear: gre }),
  varvaraS: man({ skin: F, frame: [19, 71, 8], brow: 0.8, open: 5, thick: 1, nose: 9, mouth: 'frown', lash: true, hair: 'hair', hat: 'lady:d', wear: 'gown:xia', extra: 'beads' }),
  pugachev: man({ skin: T, frame: [22, 74, 13], brow: 1, open: 4, thick: 4, nose: 12, hair: 'hair', whisker: 'F', hat: 'bare:mane', wear: 'shirt:leather', extra: 'shackle' }),
  natashaS: man({ skin: F, frame: [18, 70, 7], brow: -0.4, open: 6, thick: 1, nose: 8, mouth: 'smile', lash: true, hair: 'straw', hat: 'lady:y', wear: 'gown:snow' }),
  proshka: man({ frame: [22, 73, 14], brow: -0.4, open: 3, thick: 4, nose: 12, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'vest:leather', extra: 'scarf' }),
  veteranS: man({ skin: T, frame: [21, 76, 12], brow: 0.6, open: 3, thick: 4, nose: 13, mouth: 'smile', extra: 'old scar belts', hair: 'snow', whisker: 'M', hat: 'casque:snow', wear: gre }),
  crimeaElder: man({ skin: T, frame: [20, 76, 10], brow: -0.8, open: 3, thick: 4, nose: 14, mouth: 'frown', extra: 'old', hair: 'snow', whisker: 'F', hat: 'cap:black', wear: 'shirt:leather' }),
  nogaiElder: man({ skin: T, frame: [22, 74, 12], brow: -0.8, open: 3, thick: 3, nose: 10, mouth: 'frown', extra: 'old tear', hair: 'grey', whisker: 'f', hat: 'papakha', wear: 'kaftan:leather' }),
  widowGrin: man({ skin: F, frame: [21, 73, 12], brow: -0.4, open: 5, thick: 1, nose: 10, mouth: 'smile', lash: true, extra: 'old', hair: 'grey', hat: 'mob', wear: 'shawl:pompey' }),
  warsawEnvoy: man({ skin: F, frame: [20, 75, 11], brow: -0.8, open: 5, thick: 2, nose: 13, mouth: 'frown', hair: 'grey', whisker: 'm', hat: 'bare:short', wear: 'kontusz:black:poland' }),
  paul1: man({ skin: F, frame: [22, 71, 11], brow: 1.4, open: 6, thick: 2, nose: 7, mouth: 'frown', hair: 'white', hat: 'tricorn:lace', wear: 'coat:catherine:bronze', extra: 'roll sash' }),
  nikolev: man({ skin: F, frame: [19, 75, 9], brow: 0.8, open: 3, thick: 2, nose: 13, mouth: 'frown', hair: 'hazel', hat: 'round', wear: 'suit:black:leather' }),
  konchanBoy: man({ skin: F, frame: [18, 68, 9], brow: -0.6, open: 7, thick: 1, nose: 8, mouth: 'smile', hair: 'straw', hat: 'bare:short', wear: 'shirt:leather' }),
  gammaA: man({ skin: T, frame: [20, 76, 10], brow: -0.4, open: 3, thick: 4, nose: 14, mouth: 'smile', extra: 'old', hair: 'snow', whisker: 'f', hat: 'slouch', wear: 'vest:leaf' }),
  khvostov: man({ skin: F, frame: [21, 74, 12], brow: -0.6, open: 5, thick: 2, nose: 12, mouth: 'smile', hair: 'hazel', hat: 'bare:tail', wear: 'suit:pompey:cream', extra: 'glasses' }),
};
