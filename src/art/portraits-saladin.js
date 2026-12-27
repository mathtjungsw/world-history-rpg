import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { braids, lamellar, scar } from './portraits-mongol.js';
import { armor, hairline, robe, strands } from './portrait-parts.js';

// 살라딘 편의 인물. 살라딘이 늘 입던 누비 갑옷과 흰 수염(이븐 샤다드), 병을 앓던 보두앵 4세 말고는
// 거의 모두 게임용 각색이다. 보두앵의 가면은 영화로 널리 알려진 모습이고 당시 기록에는 없다.

const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);

// ---- 모자와 투구

// 머리에 두른 터번. cap을 주면 가운데로 모자나 뾰족한 투구가 솟는다.
function wind(p, cloth, { cap = null, jewel = null, tail = false, high = 0 } = {}) {
  if (tail) p.paint(curve([[66, 26], [78, 32], [82, 48], [80, 72], [73, 74], [73, 52], [68, 38]]), cloth, { tone: -0.3, detail: strands });
  if (cap) p.paint(curve([[34, 14], [38, 2 - high], [48, -5 - high], [58, 2 - high], [62, 14], [48, 18]]), cap, { tone: 0.5 }).paint(limb(48, -3 - high, 1.8, 48, -8 - high, 1.2), cap, { tone: 1 });
  p.paint(curve([[21, 37], [20, 22], [30, 10], [48, 6], [66, 10], [76, 22], [75, 37], [60, 31], [48, 30], [36, 31]]), cloth, { tone: 0.4, detail: folds });
  p.paint(curve([[23, 34], [34, 18], [56, 9], [70, 15], [58, 22], [40, 32], [28, 38]]), cloth, { tone: 0.9, edge: false, detail: folds });
  p.paint(curve([[73, 34], [64, 20], [50, 14], [58, 25], [68, 36]]), cloth, { tone: -0.1, edge: false, detail: folds });
  if (jewel) p.paint(ellipse(48, 25, 4, 4.6), INK.bronze, { tone: 1 }).paint(ellipse(48, 25, 2.2, 2.6), jewel, { tone: 0.9 });
}
// 얼굴을 감싸는 쇠그물
export function coif(p, metal = INK.steel) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 30], [48 + side * 27, 36], [48 + side * 29, 62], [48 + side * 34, 80], [48 + side * 17, 84], [48 + side * 10, 76], [48 + side * 19, 64], [48 + side * 21, 46]]), metal, { tone: side < 0 ? 0 : -0.4, detail: rings });
  p.paint(curve([[24, 38], [24, 22], [34, 11], [48, 7], [62, 11], [72, 22], [72, 38], [62, 32], [48, 30], [34, 32]]), metal, { tone: 0.4, detail: rings });
}
// 터번 밑으로 쇠그물을 늘어뜨린 뾰족 투구
function spired(p, metal, cloth) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 34], [48 + side * 29, 40], [48 + side * 31, 70], [48 + side * 20, 76], [48 + side * 22, 52]]), INK.iron, { tone: side < 0 ? 0.1 : -0.3, detail: rings });
  p.paint(curve([[24, 33], [27, 17], [38, 5], [48, -5], [58, 5], [69, 17], [72, 33], [48, 29]]), metal, { tone: 0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -1 : 0.1) }).paint(limb(48, -4, 1.8, 48, -11, 1.2), INK.bronze, { tone: 1 });
  p.paint(curve([[21, 37], [22, 27], [34, 21], [48, 20], [62, 21], [74, 27], [75, 37], [60, 32], [48, 31], [36, 32]]), cloth, { tone: 0.6, detail: folds });
}
// 코가리개가 달린 프랑크 투구
function nasal(p, metal, band = INK.bronze) {
  coif(p, INK.iron);
  p.paint(curve([[24, 34], [26, 18], [37, 6], [48, 0], [59, 6], [70, 18], [72, 34], [48, 30]]), metal, { tone: 0.4, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1 : 0) });
  p.paint(limb(24, 33, 2.8, 72, 33, 2.8), band, { tone: 0.6 }).paint(shape([[45, 30], [51, 30], [51.6, 52], [48, 56], [44.4, 52]], { round: 0.4 }), metal, { tone: 0.8 });
}
// 얼굴을 다 덮는 통투구
function great(p, metal, cross = INK.bronze) {
  p.paint(shape([[25, 14], [71, 14], [74, 40], [71, 70], [58, 78], [38, 78], [25, 70], [22, 40]], { round: 0.5 }), metal, { tone: 0.3, detail: (x, y) => (Math.floor(y) === 24 ? -1.2 : 0) });
  p.paint(shape([[27, 6], [69, 6], [72, 16], [24, 16]], { round: 0.5 }), metal, { tone: 0.9 });
  p.paint(limb(48, 14, 2.4, 48, 76, 2.4), cross, { tone: 0.8 }).paint(limb(23, 43, 5, 73, 43, 5), cross, { tone: 0.5 });
  p.paint(limb(28, 43, 1.9, 44, 43, 1.9), INK.black, { tone: -1 }).paint(limb(52, 43, 1.9, 68, 43, 1.9), INK.black, { tone: -1 });
  for (const [x, y] of [[32, 56], [38, 56], [32, 62], [38, 62], [58, 56], [64, 56], [58, 62], [64, 62]]) p.dot(INK.black, 0, x, y, 2, 2);
}
export function coronet(p, y = 24, gem = INK.rome) {
  p.paint(shape([[23, y + 8], [23, y - 12], [30, y - 3], [36, y - 15], [42, y - 4], [48, y - 18], [54, y - 4], [60, y - 15], [66, y - 3], [73, y - 12], [73, y + 8], [48, y + 5]], { round: 0.2 }), INK.bronze, { tone: 0.9 });
  for (const [x, dy] of [[33, 1], [48, -1], [63, 1]]) p.paint(ellipse(x, y + dy, 2.6, 3), x === 48 ? gem : INK.water, { tone: 0.9 });
}
export function locks(p, ink) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 20], [48 + side * 27, 30], [48 + side * 27, 56], [48 + side * 30, 70], [48 + side * 21, 72], [48 + side * 20, 50]]), ink, { tone: side < 0 ? 0.2 : -0.2, detail: strands });
  hairline(p, 35, ink);
}
// 머리끝부터 감싸 내린 천
export function veil(p, cloth) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 10], [48 + side * 29, 24], [48 + side * 31, 60], [48 + side * 38, 96], [48 + side * 16, 98], [48 + side * 21, 66], [48 + side * 21, 36]]), cloth, { tone: side < 0 ? 0.2 : -0.3, detail: strands });
  p.paint(curve([[23, 44], [21, 24], [32, 8], [48, 3], [64, 8], [75, 24], [73, 44], [66, 30], [48, 24], [30, 30]]), cloth, { tone: 0.5 });
}

// ---- 옷과 갑옷

// 비단 속에 쇠그물을 누빈 카자간드
export const quilt = (cloth, trim = INK.bronze) => (p, team) => {
  p.paint(curve([[6, 104], [11, 83], [30, 74], [48, 72], [66, 74], [85, 83], [90, 104]]), cloth ?? team, { tone: 0.3, detail: (x, y) => ((Math.floor(x + y) % 11 === 0 || Math.floor(x - y + 200) % 11 === 0) ? -1 : 0.1) });
  for (const [x, y] of [[20, 86], [31, 86], [65, 86], [76, 86], [25, 96], [36, 96], [60, 96], [71, 96]]) p.paint(ellipse(x, y, 1.7, 1.7), trim, { tone: 1.2 });
  p.paint(limb(33, 75, 3.4, 48, 86, 3.4), trim, { tone: 0.6 }).paint(limb(63, 75, 3.4, 48, 86, 3.4), trim, { tone: 0.3 }).paint(limb(48, 88, 1.8, 48, 104, 1.8), trim, { tone: 0.8 });
};
// 쇠그물 위에 십자를 단 겉옷
export const cross = (cloth, mark) => (p, team) => {
  p.paint(curve([[6, 104], [11, 84], [32, 73], [64, 73], [85, 84], [90, 104]]), INK.steel, { detail: rings });
  p.paint(shape([[17, 80], [36, 78], [48, 88], [60, 78], [79, 80], [81, 104], [15, 104]], { round: 0.4 }), cloth ?? team, { tone: 0.4 });
  p.paint(limb(69, 82, 1.9, 69, 94, 1.9), mark ?? team, { tone: 0.8 }).paint(limb(63, 87, 1.9, 75, 87, 1.9), mark ?? team, { tone: 0.8 });
};
const lion = (p, team) => {
  cross(INK.rome, INK.rome)(p, team);
  // 가슴에 금빛 사자
  p.paint(curve([[59, 88], [63, 83], [70, 85], [76, 82], [79, 86], [77, 90], [78, 96], [74, 93], [66, 93], [62, 97], [61, 91]]), INK.bronze, { tone: 1.2 }).paint(limb(60, 88, 1.3, 57, 82, 1.2), INK.bronze, { tone: 1 });
  p.paint(curve([[18, 88], [22, 83], [29, 85], [35, 82], [38, 86], [36, 90], [37, 96], [33, 93], [25, 93], [21, 97], [20, 91]]), INK.bronze, { tone: 1 }).paint(limb(19, 88, 1.3, 16, 82, 1.2), INK.bronze, { tone: 0.8 });
};
export const plate = (metal) => (p, team) => armor(p, team, metal);
export const scaled = (metal) => (p, team) => lamellar(p, team, metal, INK.leather);
export const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
// 금띠 글씨를 두른 겉옷
export const sleeve = (cloth, band = INK.bronze) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(limb(9, 88, 2.6, 24, 94, 2.6), band, { tone: 0.8 }).paint(limb(72, 94, 2.6, 87, 88, 2.6), band, { tone: 0.6 });
};
export const mail = (p) => p.paint(curve([[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]]), INK.steel, { detail: rings });

export const winds = (cloth, more) => (p, team) => wind(p, cloth ?? team, more);
export const spires = (metal, cloth) => (p, team) => spired(p, metal, cloth ?? team);
export const nasals = (metal, band) => (p, team) => nasal(p, metal, band ?? team);
export const greats = (metal, mark) => (p, team) => great(p, metal, mark ?? team);
export const mailed = (metal) => (p) => coif(p, metal);
export const hairs = (ink) => (p) => locks(p, ink);
export const crowned = (ink, gem) => (p) => { locks(p, ink); coronet(p, 22, gem); };
export const veils = (cloth) => (p, team) => veil(p, cloth ?? team);
export const scarred = (x, y) => (p, team, skin) => scar(p, skin, x, y);
export const wrinkles = (p, team, skin) => { p.line(skin, 1, 40, 38, 56, 38); for (const x of [33, 56]) p.line(skin, 1, x, 54, x + 7, 55); };

// ---- 손에 든 것
export const spear = (p, team) => p.paint(limb(84, 14, 1.8, 80, 100, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, -6], [90, 8], [85, 22], [80, 8]], { round: 0.8 }), INK.steel, { tone: 0.6 }).paint(shape([[83, 24], [96, 28], [83, 36]], { round: 0.3 }), team, { tone: 0.8 });
export const bow = (p) => p.paint(curve([[82, 6], [95, 26], [91, 54], [95, 80], [83, 98], [88, 76], [85, 54], [89, 28]]), INK.leather, { tone: 0.6 });
export const book = (p) => p.paint(shape([[70, 76], [90, 72], [93, 94], [73, 98]], { round: 0.2 }), INK.rome, { tone: 0.6 }).paint(shape([[74, 80], [87, 77], [89, 90], [76, 93]], { round: 0.2 }), INK.bronze, { tone: 0.7 }).paint(ellipse(81.5, 85, 3, 3.4), INK.rome, { tone: 0.8 });
export const cross0 = (p) => p.paint(limb(84, 26, 2.2, 82, 100, 2.2), INK.bronze, { tone: 0.8 }).paint(limb(74, 40, 2.2, 94, 41, 2.2), INK.bronze, { tone: 1 }).paint(ellipse(84, 41, 3, 3), INK.rome, { tone: 1 });
const jar = (p) => { p.paint(curve([[84, 48], [79, 36], [84, 22], [87, 32], [92, 26], [94, 40], [90, 50]]), INK.xiongnu, { tone: 1 }).paint(curve([[85, 48], [83, 40], [87, 34], [90, 42], [89, 49]]), INK.yellow, { tone: 1.2 }); p.paint(curve([[80, 52], [96, 52], [97, 70], [91, 80], [83, 80], [78, 68]]), INK.stone, { tone: 0.5 }).paint(limb(80, 51, 2.4, 96, 51, 2.4), INK.bronze, { tone: 0.8 }); };
export const sword = (p) => p.paint(limb(10, 6, 2.6, 22, 94, 3.2), INK.steel, { tone: 0.8 }).paint(limb(10, 70, 2.4, 28, 67, 2.4), INK.bronze, { tone: 0.9 });
export const scimitar = (p) => p.paint(curve([[92, 2], [86, 24], [84, 50], [88, 76], [82, 78], [77, 50], [80, 24]]), INK.steel, { tone: 0.8 }).paint(limb(76, 78, 2.2, 92, 76, 2.2), INK.bronze, { tone: 0.9 });

export const SALADIN = {
  alpArslan: person({skin:INK.tan,frame:[23,77,14],brow:1.8,open:4,nose:13,beard:7,lip:6,wear:scaled(INK.iron),hat:spires(INK.bronze,INK.water)}),
  alpArslanGuard: person({skin:INK.tan,frame:[21,76,11],brow:1.1,open:4,nose:12,beard:4,under:spear,wear:scaled(INK.steel),hat:spires(INK.iron,INK.cream)}),
  alpArslanBow: person({skin:INK.tan,frame:[20,73,11],brow:1.6,open:5,nose:10,under:bow,wear:sleeve(INK.leaf),hat:winds(INK.cream,{cap:INK.water})}),
  alpArslanScout: person({skin:INK.tan,frame:[22,74,12],brow:1.4,open:3,nose:14,lip:5,wear:sleeve(INK.water),hat:spires(INK.steel,INK.leaf)}),
  alpArslanAid: person({frame:[19,76,10],brow:.8,open:3,nose:12,beard:7,hair:INK.silver,under:book,wear:gown(INK.leather),hat:winds(INK.leaf,{cap:INK.cream})}),

  // 노란 터번 밑의 쇠그물, 누비 갑옷, 차분하고 슬픈 눈
  saladin: person({
    skin: INK.tan, frame: [20, 74, 9], brow: -0.3, open: 4, thick: 3, nose: 13, beard: 3, lip: 3, under: scimitar, wear: quilt(INK.yellow),
    hat(p, team) { wind(p, INK.snow, { cap: INK.yellow, jewel: team, tail: true, high: 2 }); },
  }),
  // 키가 작고 한쪽 눈이 흐린 산사자
  shirkuh: person({ skin: INK.tan, frame: [24, 75, 16], brow: 2, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 6, hair: INK.silver, lip: 5, under: spear, wear: scaled(INK.iron), hat: spires(INK.steel, INK.rome), over(p, team, skin) { p.dot(INK.snow, 3, 56, 46, 4, 4); scar(p, skin, 60, 50); } }),
  turanshah: person({ skin: INK.tan, frame: [22, 74, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 2, lip: 4, wear: sleeve(INK.rome), hat: winds(INK.cream, { cap: INK.rome, jewel: INK.leaf }) }),
  harimi: person({ skin: INK.tan, frame: [21, 75, 11], brow: 0.6, open: 3, thick: 3, nose: 14, beard: 4, hair: INK.silver, lip: 4, wear: plate(INK.bronze), hat: spires(INK.bronze, INK.cream), over: wrinkles }),
  barghash: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', beard: 4, lip: 2, under: spear, wear: plate(INK.iron), hat: spires(INK.iron) }),
  // 병사의 옷에 법학자의 터번
  isaHakkari: person({ skin: INK.tan, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 7, lip: 4, under: book, wear: mail, hat: winds(INK.snow, { tail: true }) }),
  qaraqush: person({ skin: INK.pale, frame: [23, 74, 14], brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 12, wear: sleeve(INK.qin), hat: winds(INK.qin, { cap: INK.bronze, jewel: INK.rome }) }),
  jurdik: person({ skin: INK.tan, frame: [22, 73, 13], brow: 1.8, open: 3, thick: 3, nose: 11, lip: 5, under(p) { braids(p, INK.rome); bow(p); }, wear: scaled(INK.steel), hat: spires(INK.steel, INK.sea) }),
  taqi: person({ skin: INK.tan, frame: [20, 73, 11], brow: 2.4, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 0, lip: 3, under: spear, wear: quilt(INK.rome, INK.steel), hat: spires(INK.steel, INK.yellow) }),
  farrukhshah: person({ skin: INK.tan, frame: [19, 72, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 4, lip: 3, under: bow, wear: sleeve(INK.egypt), hat: winds(INK.egypt, { cap: INK.steel, jewel: INK.cream }) }),
  aladil: person({ skin: INK.tan, frame: [22, 74, 12], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 4, wear: quilt(INK.water), hat: winds(INK.cream, { cap: INK.water, jewel: INK.rome, tail: true }) }),
  // 등이 굽은 문장가
  fadil: person({ skin: INK.pale, frame: [18, 74, 7], brow: -0.6, open: 4, nose: 14, chin: 13, hair: INK.silver, lip: 5, under(p) { p.paint(ellipse(74, 76, 18, 15), INK.fatimid, { tone: -0.4 }); book(p); }, wear: gown(INK.fatimid), hat: winds(INK.snow, { cap: INK.fatimid }), over: wrinkles }),
  isfahani: person({ skin: INK.pale, frame: [21, 74, 10], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 5, lip: 4, under: book, wear: sleeve(INK.persia), hat: winds(INK.persia, { cap: INK.cream, jewel: INK.leaf }) }),
  kukburi: person({ skin: INK.tan, frame: [21, 73, 11], brow: 1.6, open: 4, thick: 3, nose: 12, lip: 6, chin: 3, under: braidsWith(INK.bronze), wear: scaled(INK.bronze), hat: spires(INK.bronze, INK.zengid) }),
  mashtub: person({ skin: INK.tan, frame: [25, 76, 16], brow: 1.4, open: 4, thick: 5, nose: 12, beard: 5, lip: 5, under: scimitar, wear: plate(INK.iron), hat: winds(INK.dong, { cap: INK.iron, tail: true }), over(p, team, skin) { scar(p, skin, 60, 50); scar(p, skin, 34, 34); } }),
  qaymaz: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.8, open: 3, thick: 3, mouth: 'frown', lip: 4, chin: 2, wear: scaled(INK.black), hat: spires(INK.iron, INK.cream) }),
  dildirim: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1, open: 4, thick: 3, mouth: 'smile', lip: 6, under: bow, wear: quilt(INK.leaf), hat: winds(INK.leaf, { cap: INK.iron }) }),
  yazkush: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2.2, open: 3, thick: 4, nose: 11, lip: 7, under(p, team) { braids(p, INK.leaf); spear(p, team); }, wear: plate(INK.leather), hat: spires(INK.iron, INK.leaf), over: scarred(28, 50) }),
  jawali: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.2, open: 5, thick: 3, beard: 1, lip: 2, wear: plate(INK.steel), hat: spires(INK.steel, INK.jin) }),
  ibnMuqaddam: person({ skin: INK.tan, frame: [21, 75, 11], brow: 0.6, open: 3, thick: 3, nose: 13, beard: 5, hair: INK.silver, lip: 5, wear: quilt(INK.sand), hat: winds(INK.sand, { cap: INK.steel, tail: true }), over: wrinkles }),
  buri: person({ skin: INK.tan, frame: [18, 71, 8], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 11, lip: 0, under: bow, wear: sleeve(INK.sea), hat: winds(INK.cream, { cap: INK.sea, jewel: INK.bronze }) }),
  afdal: person({ skin: INK.tan, frame: [19, 72, 9], brow: 0, open: 5, thick: 2, nose: 12, chin: 1, lip: 1, wear: quilt(INK.cream), hat: winds(INK.yellow, { cap: INK.cream, jewel: INK.leaf }) }),
  zahir: person({ skin: INK.tan, frame: [18, 71, 8], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 0, under: bow, wear: quilt(INK.leaf), hat: spires(INK.bronze, INK.yellow) }),
  ibnShaddad: person({ skin: INK.pale, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 2, nose: 12, beard: 5, lip: 4, under: book, wear: gown(INK.black), hat: winds(INK.snow, { tail: true }) }),
  coppersmith: person({ skin: INK.tan, frame: [19, 71, 10], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 10, lip: 0, under: jar, wear: gown(INK.leather), hat: winds(INK.stone), over(p) { p.dot(INK.black, 1, 32, 56, 5, 2).dot(INK.black, 1, 60, 64, 4, 2); } }),
  ayyub: person({ skin: INK.tan, frame: [21, 75, 10], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 8, hair: INK.snow, lip: 5, wear: sleeve(INK.leaf), hat: winds(INK.snow, { cap: INK.leaf }), over: wrinkles }),

  // ---- 이집트
  amalric: person({ skin: INK.pale, frame: [24, 74, 14], brow: 1, open: 4, thick: 3, nose: 13, beard: 3, hair: INK.ginger, lip: 3, wear: cross(INK.cream, INK.bronze), hat: crowned(INK.ginger, INK.rome) }),
  hughCaesarea: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1.2, open: 4, nose: 13, chin: 3, hair: INK.leather, lip: 2, wear: cross(INK.frank, INK.cream), hat: nasals(INK.steel, INK.bronze) }),
  shawar: person({ skin: INK.tan, frame: [20, 75, 9], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 12, lip: 6, wear: sleeve(INK.fatimid), hat: winds(INK.fatimid, { cap: INK.bronze, jewel: INK.leaf }) }),
  sudanChief: person({ skin: INK.leather, frame: [22, 74, 13], brow: 1.8, open: 5, thick: 3, nose: 11, chin: 2, under: spear, wear: sleeve(INK.snow), hat: winds(INK.fatimid, { jewel: INK.rome }) }),
  romanAdmiral: person({ frame: [21, 74, 11], brow: 1, open: 4, thick: 3, nose: 14, beard: 4, lip: 3, wear: scaled(INK.bronze), hat(p) { nasal(p, INK.bronze, INK.rome); p.paint(curve([[48, -2], [38, -10], [48, -14], [60, -10], [52, -2]]), INK.rome, { tone: 0.6, detail: strands }); } }),
  darumCaptain: person({ frame: [22, 74, 13], brow: 1.6, open: 4, thick: 3, mouth: 'frown', beard: 2, hair: INK.leather, lip: 2, wear: cross(INK.snow, INK.rome), hat: nasals(INK.iron) }),
  gazaKnight: person({ skin: INK.pale, frame: [21, 74, 12], brow: 1, wear: cross(INK.snow, INK.rome), hat: mailed(INK.steel), over: greats(INK.iron, INK.bronze) }),
  ailaLord: person({ frame: [21, 73, 12], brow: 0.6, open: 4, beard: 1, hair: INK.ginger, lip: 3, wear: mail, hat: mailed(INK.iron) }),
  shawbakLord: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 5, hair: INK.leather, lip: 4, wear: cross(INK.bronze, INK.black), hat: nasals(INK.steel) }),
  sicilyCommander: person({ frame: [20, 73, 10], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 14, lip: 4, chin: 2, wear: cross(INK.water, INK.bronze), hat: nasals(INK.bronze, INK.rome) }),
  sicilyKnight: person({ frame: [21, 73, 11], wear: cross(INK.water, INK.snow), hat: mailed(INK.steel), over: greats(INK.steel, INK.water) }),

  // ---- 시리아와 자지라
  homsCaptain: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 3, mouth: 'frown', beard: 3, lip: 3, wear: plate(INK.iron), hat: spires(INK.iron) }),
  zulfandar: person({ skin: INK.tan, frame: [21, 74, 12], brow: 2, open: 4, thick: 3, nose: 12, lip: 6, chin: 4, under: braidsWith(INK.zengid), wear: scaled(INK.iron), hat: spires(INK.bronze) }),
  izzMasud: person({ skin: INK.tan, frame: [20, 74, 10], brow: 0.8, open: 3, thick: 3, nose: 13, beard: 2, lip: 4, wear: quilt(INK.zengid), hat: winds(INK.zengid, { cap: INK.bronze, jewel: INK.leaf }) }),
  // 싸움터에 새장을 가져온 임금
  sayfGhazi: person({ skin: INK.pale, frame: [19, 72, 9], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 3, lip: 3, under(p) { p.paint(curve([[74, 62], [76, 44], [84, 36], [92, 44], [94, 62]]), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? 0.8 : -1.6) }).paint(ellipse(84, 54, 4, 3.4), INK.leaf, { tone: 1 }).paint(ellipse(87, 51, 2.4, 2.2), INK.yellow, { tone: 1 }); }, wear: sleeve(INK.zengid), hat: winds(INK.cream, { cap: INK.zengid, jewel: INK.rome }) }),
  inal: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 4, lip: 6, wear: quilt(INK.dong), hat: spires(INK.bronze, INK.dong) }),
  azazCaptain: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'shout', beard: 1, lip: 1, under: spear, wear: plate(INK.leather), hat: spires(INK.steel) }),
  sharafSinjar: person({ skin: INK.tan, frame: [19, 72, 9], brow: 1, open: 4, thick: 3, nose: 12, lip: 2, chin: 1, wear: quilt(INK.sui), hat: winds(INK.sui, { cap: INK.steel }) }),
  ibnNisan: person({ skin: INK.pale, frame: [22, 74, 12], brow: -0.8, open: 4, mouth: 'frown', nose: 13, beard: 6, hair: INK.silver, lip: 4, wear: sleeve(INK.black), hat: winds(INK.black, { cap: INK.bronze }) }),
  imadZengi: person({ skin: INK.tan, frame: [22, 73, 13], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 5, wear: sleeve(INK.sea), hat: winds(INK.zengid, { cap: INK.sea, jewel: INK.rome }) }),
  yarnaqash: person({ skin: INK.tan, frame: [20, 74, 11], brow: 2, open: 3, thick: 3, mouth: 'frown', lip: 6, under: braidsWith(INK.rome), wear: scaled(INK.steel), hat: spires(INK.black) }),

  // ---- 산의 암살단
  fidaiChief: person({ skin: INK.tan, frame: [19, 73, 9], brow: 2.6, open: 4, thick: 3, under: scimitar, wear: gown(INK.snow), hat(p, team) { wind(p, INK.snow); p.paint(curve([[25, 52], [36, 56], [48, 54], [60, 56], [71, 52], [70, 70], [58, 80], [48, 82], [38, 80], [26, 70]]), INK.snow, { tone: 0, detail: folds }); p.paint(limb(24, 35, 2.4, 72, 35, 2.4), INK.rome, { tone: 0.6 }); } }),
  sinan: person({ skin: INK.tan, frame: [20, 76, 9], brow: 1.6, open: 5, thick: 4, nose: 15, beard: 10, hair: INK.snow, lip: 7, wear: sleeve(INK.snow, INK.nizari), hat: winds(INK.snow, { cap: INK.nizari, tail: true, high: 3 }), over: wrinkles }),
  masyafCaptain: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', beard: 3, lip: 2, under: spear, wear: plate(INK.iron), hat: spires(INK.iron, INK.snow) }),

  // ---- 예루살렘 왕국
  baldwin4: person({
    skin: INK.pale, frame: [18, 71, 8], brow: 0, open: 4, wear: cross(INK.snow, INK.bronze), hat: crowned(INK.xiongnu, INK.water),
    over(p) {
      p.paint(curve([[29, 36], [40, 33], [48, 34], [56, 33], [67, 36], [67, 54], [59, 68], [48, 74], [37, 68], [29, 54]]), INK.silver, { tone: 0.8 });
      for (const x of [38, 58]) p.paint(ellipse(x, 47, 5, 2.6), INK.black, { tone: -1 }).dot(INK.water, 4, x - 1, 46, 2, 2);
      p.line(INK.silver, 2, 48, 42, 48, 58, 1).line(INK.silver, 1, 43, 64, 53, 64, 1);
    },
  }),
  reynald: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2.6, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 5, hair: INK.ginger, lip: 4, under: sword, wear: cross(INK.rome, INK.black), hat: mailed(INK.iron), over: scarred(28, 50) }),
  odoTemplar: person({ frame: [22, 75, 13], brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 7, hair: INK.leather, lip: 4, wear: cross(INK.snow, INK.rome), hat: mailed(INK.steel) }),
  baldwinIbelin: person({ skin: INK.pale, frame: [22, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, beard: 2, hair: INK.leather, lip: 3, wear: cross(INK.bronze, INK.rome), hat: nasals(INK.steel) }),
  hughTiberias: person({ skin: INK.pale, frame: [18, 71, 8], brow: 1, open: 5, mouth: 'smile', nose: 11, wear: cross(INK.leaf, INK.cream), hat: nasals(INK.bronze) }),
  raymond: person({ skin: INK.tan, frame: [19, 75, 9], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 15, chin: 5, lip: 3, wear: cross(INK.bronze, INK.frank), hat: hairs(INK.black) }),
  fordMaster: person({ frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, beard: 6, hair: INK.silver, lip: 3, under: sword, wear: cross(INK.snow, INK.rome), hat: nasals(INK.iron) }),
  guy: person({ skin: INK.pale, frame: [19, 72, 8], brow: -0.8, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 2, hair: INK.xiongnu, lip: 2, wear: cross(INK.frank, INK.bronze), hat: crowned(INK.xiongnu, INK.leaf) }),
  balian: person({ frame: [20, 73, 11], brow: 0.8, open: 4, thick: 3, nose: 13, beard: 1, hair: INK.leather, lip: 3, under: sword, wear: cross(INK.bronze, INK.rome), hat: hairs(INK.leather) }),
  gerardTemplar: person({ frame: [21, 74, 12], brow: 3, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 4, hair: INK.black, lip: 3, wear: cross(INK.snow, INK.rome), hat: mailed(INK.steel) }),
  humphrey: person({ skin: INK.pale, frame: [17, 70, 7], brow: -0.4, open: 5, nose: 10, lash: true, wear: cross(INK.sea, INK.snow), hat: hairs(INK.xiongnu) }),
  beirutCaptain: person({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, beard: 2, hair: INK.black, lip: 2, wear: cross(null, INK.snow), hat: nasals(INK.iron) }),
  // 신앙을 바꾸고 살라딘에게 온 사람
  mujahid: person({ frame: [21, 73, 12], brow: 1.2, open: 3, mouth: 'frown', nose: 13, chin: 5, hair: INK.ginger, lip: 4, wear: mail, hat: hairs(INK.ginger) }),
  tiberiasCaptain: person({ frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'frown', beard: 0, hair: INK.leather, wear: cross(INK.leaf, INK.bronze), hat: nasals(INK.steel) }),
  acreCaptain: person({ skin: INK.pale, frame: [21, 74, 11], brow: -0.4, open: 4, mouth: 'frown', nose: 13, chin: 6, hair: INK.silver, lip: 3, wear: cross(null, INK.bronze), hat: mailed(INK.iron) }),
  tibninLord: person({ frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, beard: 4, hair: INK.ginger, lip: 4, wear: cross(INK.sea, INK.bronze), hat: nasals(INK.bronze) }),
  ascalonCaptain: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, mouth: 'shout', beard: 2, lip: 2, under: spear, wear: cross(null, INK.yellow), hat: nasals(INK.steel) }),
  jerusalemKnight: person({ frame: [21, 73, 11], wear: cross(INK.snow, INK.yellow), hat: mailed(INK.steel), over: greats(INK.steel, INK.bronze) }),
  // 티레를 지킨 콘라트
  conrad: person({ skin: INK.pale, frame: [21, 74, 12], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 1, hair: INK.leather, lip: 5, under: sword, wear: cross(INK.rome, INK.snow), hat: hairs(INK.leather) }),
  latakiaLord: person({ frame: [22, 74, 12], brow: 0.4, open: 4, beard: 3, hair: INK.silver, lip: 3, wear: cross(INK.water, INK.rome), hat: mailed(INK.steel) }),
  sahyunLord: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 4, hair: INK.black, lip: 3, wear: cross(INK.black, INK.bronze), hat: nasals(INK.black) }),
  burzeyLord: person({ frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'frown', chin: 7, hair: INK.leather, lip: 4, wear: cross(INK.stone, INK.rome), hat: mailed(INK.iron) }),
  baghrasTemplar: person({ frame: [22, 74, 12], wear: cross(INK.snow, INK.rome), hat: mailed(INK.steel), over: greats(INK.steel, INK.rome) }),
  safadTemplar: person({ skin: INK.tan, frame: [21, 75, 12], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 8, hair: INK.black, lip: 3, wear: cross(INK.snow, INK.rome), hat: nasals(INK.steel) }),
  // 구호기사는 검은 옷에 흰 십자
  kawkabKnight: person({ frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, beard: 5, hair: INK.leather, lip: 3, under: spear, wear: cross(INK.black, INK.snow), hat: mailed(INK.steel) }),

  // ---- 바다를 건너온 십자군
  geoffrey: person({ skin: INK.pale, frame: [22, 75, 14], brow: 2, open: 4, thick: 4, nose: 13, beard: 2, hair: INK.xiongnu, lip: 3, under: sword, wear: cross(INK.water, INK.bronze), hat: nasals(INK.steel, INK.water) }),
  towerMaster: person({ skin: INK.tan, frame: [22, 73, 14], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 11, beard: 0, hair: INK.leather, lip: 1, wear: mail, hat(p) { hairline(p, 35, INK.leather); p.paint(ellipse(48, 28, 33, 7), INK.iron, { tone: 0.6 }).paint(curve([[29, 27], [33, 10], [48, 4], [63, 10], [67, 27], [48, 30]]), INK.iron, { tone: 0.8 }); } }),
  henry: person({ skin: INK.pale, frame: [20, 72, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: INK.xiongnu, lip: 1, wear: cross(INK.sea, INK.silver), hat: hairs(INK.xiongnu) }),
  frankKnight: person({ frame: [21, 73, 11], wear: cross(null, INK.snow), hat: mailed(INK.steel), over: greats(INK.steel, INK.bronze) }),
  philippe: person({ skin: INK.pale, frame: [21, 73, 11], brow: 1.4, open: 3, thick: 2, mouth: 'frown', nose: 13, hair: INK.leather, lip: null, wear: cross(INK.france, INK.yellow), hat: crowned(INK.leather, INK.water) }),
  // 붉은 머리의 사자심왕
  richard: person({
    skin: INK.pale, frame: [22, 75, 13], brow: 2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 4, hair: INK.ginger, lip: 3, under: sword, wear: lion,
    hat(p) { coif(p, INK.steel); p.paint(curve([[31, 36], [36, 28], [48, 25], [60, 28], [65, 36], [56, 31], [48, 32], [40, 31]]), INK.ginger, { tone: 0.6, detail: strands }); coronet(p, 21, INK.rome); },
  }),
  jacques: person({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, beard: 3, hair: INK.silver, lip: 4, under: sword, wear: cross(INK.bronze, INK.black), hat: nasals(INK.steel) }),
  hughBurgundy: person({ skin: INK.pale, frame: [24, 75, 15], brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 12, beard: 1, hair: INK.black, lip: 4, wear: cross(INK.france, INK.yellow), hat: hairs(INK.black) }),
  jaffaCaptain: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', beard: 1, hair: INK.leather, lip: 1, under: spear, wear: cross(null, INK.snow), hat: nasals(INK.iron) }),

  // ---- 이야기에만 나오는 사람
  nurDaughter: person({ skin: INK.pale, frame: [19, 68, 9], brow: -0.4, open: 6, thick: 1, mouth: 'smile', nose: 9, lash: true, wear: gown(INK.persia), hat(p) { veil(p, INK.khwarezm); p.paint(limb(29, 27, 1.8, 67, 27, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(48, 27, 2.6, 3), INK.leaf, { tone: 1 }); } }),
  tutor: person({ skin: INK.tan, frame: [19, 75, 8], brow: -1, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 9, hair: INK.snow, lip: 6, under: book, wear: gown(INK.stone), hat: winds(INK.cream), over: wrinkles }),
  lulu: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: sleeve(INK.sea), hat: winds(INK.sea, { cap: INK.rome, tail: true }) }),
  sidonLord: person({ skin: INK.pale, frame: [20, 74, 9], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 16, chin: 8, hair: INK.silver, lip: 5, under: cross0, wear: sleeve(INK.frank), hat: hairs(INK.silver) }),
  merchantUmar: person({ skin: INK.tan, frame: [20, 75, 9], brow: -0.6, open: 4, thick: 3, nose: 14, beard: 8, hair: INK.silver, lip: 4, wear: sleeve(INK.xiongnu), hat: winds(INK.xiongnu, { cap: INK.rome }), over: wrinkles }),
  swimmer: person({ skin: INK.tan, frame: [20, 72, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 0, wear(p) { p.paint(curve([[8, 104], [13, 84], [34, 74], [62, 74], [83, 84], [88, 104]]), INK.tan, { tone: 0.3 }); p.paint(limb(20, 80, 2.6, 70, 104, 2.6), INK.leather, { tone: 0.8 }).paint(ellipse(56, 97, 6, 5), INK.sand, { tone: 0.8 }); }, hat(p) { hairline(p, 35); p.paint(limb(27, 31, 3, 69, 31, 3), INK.sea, { tone: 0.8 }); } }),
  frankMother: person({ skin: INK.pale, frame: [18, 70, 8], brow: -1.4, open: 5, thick: 1, mouth: 'frown', nose: 10, lash: true, wear: gown(INK.stone), hat: veils(INK.cream), over(p) { p.dot(INK.water, 4, 36, 53, 2, 5).dot(INK.water, 4, 58, 53, 2, 4); } }),
};

function braidsWith(tie) {
  return (p) => braids(p, tie);
}
