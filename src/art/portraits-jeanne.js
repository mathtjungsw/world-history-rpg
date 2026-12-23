import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { armor, hairline, robe, strands } from './portrait-parts.js';
import { bow, coif, cross0, gown, hairs, locks, mail, scarred, sleeve, spear, sword, veil, veils, wrinkles } from './portraits-saladin.js';

// 잔 다르크 편의 인물. 짧게 자른 검은 머리의 잔(재판 기록과 연대기), 애꾸눈의 뤽상부르 말고는 거의 모두 게임용 각색이다.

const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);

// ---- 투구와 모자

// 목에 쇠그물을 늘어뜨린 뾰족 투구. up이면 들어 올린 얼굴 가리개가 보인다.
function bascinet(p, metal, { up = true, plume = null } = {}) {
  coif(p, INK.iron);
  p.paint(curve([[24, 34], [26, 16], [36, 4], [49, -5], [60, 5], [70, 17], [72, 34], [62, 29], [48, 27], [34, 29]]), metal, { tone: 0.5, detail: (x) => (Math.abs(x - 49) < 1.2 ? 1 : 0) });
  p.paint(limb(25, 35, 1.8, 30, 62, 1.6), INK.bronze, { tone: 0.6 }).paint(limb(71, 35, 1.8, 66, 62, 1.6), INK.bronze, { tone: 0.3 });
  if (up) {
    p.paint(curve([[23, 26], [27, 10], [40, -1], [56, -7], [68, 6], [73, 25], [60, 16], [48, 13], [36, 16]]), metal, { tone: 0.9 });
    p.paint(limb(34, 11, 1.1, 65, 8, 1.1), INK.black, { tone: 0 });
    for (const [x, y] of [[43, 4], [48, 3], [53, 2]]) p.dot(INK.black, 0, x, y, 2, 2);
    for (const x of [25, 71]) p.paint(ellipse(x, 28, 2.8, 2.8), INK.bronze, { tone: 1 });
  }
  if (plume) p.paint(curve([[50, -2], [44, -12], [58, -18], [76, -10], [86, 8], [82, 26], [76, 10], [64, 0]]), plume, { tone: 0.5, detail: strands });
}
// 뒤가 길게 뻗은 둥근 투구
function sallet(p, metal, band) {
  p.paint(curve([[66, 26], [80, 38], [90, 56], [74, 54], [70, 44]]), metal, { tone: -0.2 }).paint(curve([[30, 26], [16, 38], [8, 55], [22, 54], [26, 44]]), metal, { tone: 0.1 });
  p.paint(curve([[23, 37], [24, 18], [35, 6], [48, 2], [61, 6], [72, 18], [73, 37], [60, 33], [48, 31], [36, 33]]), metal, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1.4 ? 1 : 0) });
  p.paint(limb(24, 32, 2.2, 72, 32, 2.2), band, { tone: 0.7 });
}
// 챙이 넓은 쇠모자
function kettle(p, metal, band) {
  coif(p, INK.iron);
  p.paint(curve([[27, 28], [30, 11], [48, 3], [66, 11], [69, 28], [48, 24]]), metal, { tone: 0.7, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -0.8 : 0.1) });
  p.paint(ellipse(48, 29, 34, 6.6), metal, { tone: 0.5 }).paint(limb(28, 24, 1.8, 68, 24, 1.8), band, { tone: 0.8 });
}
// 천을 감아 한쪽으로 늘어뜨린 모자, 샤프롱
function chaperon(p, cloth, trim = null) {
  p.paint(curve([[66, 20], [82, 26], [86, 50], [84, 80], [74, 82], [74, 54], [68, 36]]), cloth, { tone: -0.3, detail: strands });
  p.paint(curve([[30, 18], [36, 4], [52, -4], [70, 0], [76, 14], [60, 18]]), cloth, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.6) % 7 === 0 ? -1 : 0.2) });
  p.paint(ellipse(48, 24, 31, 9), cloth, { tone: 0.6, detail: (x) => (Math.floor(x * 0.9) % 8 === 0 ? -1.1 : 0.2) });
  if (trim) p.paint(ellipse(33, 23, 4, 4), INK.bronze, { tone: 1 }).paint(ellipse(33, 23, 2.2, 2.2), trim, { tone: 1 });
}
// 귀 위에서 둥글게 자른 머리
function bowl(p, hair) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 16], [48 + side * 25, 24], [48 + side * 25, 42], [48 + side * 20, 46], [48 + side * 18, 32]]), hair, { tone: side < 0 ? 0.3 : -0.1, detail: strands });
  p.paint(shape([[22, 42], [23, 22], [33, 9], [48, 5], [63, 9], [73, 22], [74, 42], [69, 35], [65, 40], [60, 34], [55, 39], [50, 34], [44, 39], [39, 34], [33, 40], [28, 35]], { round: 0.35 }), hair, { tone: 0.4, detail: (x, y) => ((Math.floor(x - (x - 48) * (y - 6) * 0.012) % 5 === 0 ? -1 : 0.15) + (y > 15 && y < 21 ? 0.7 : 0)) });
}
// 정수리를 민 수도사의 머리
function tonsure(p, hair, skin) {
  p.paint(curve([[26, 42], [23, 28], [30, 18], [66, 18], [73, 28], [70, 42], [64, 32], [48, 29], [32, 32]]), hair, { tone: 0.4, detail: strands });
  p.paint(ellipse(48, 17, 18, 7), skin, { tone: 0.8 });
}
// 주교의 모자
export function mitre(p, cloth, trim = INK.bronze) {
  for (const x of [28, 68]) p.paint(shape([[x - 4, 30], [x + 4, 30], [x + 6, 70], [x - 6, 70]], { round: 0.2 }), cloth, { tone: -0.3 });
  p.paint(shape([[24, 34], [21, 16], [48, 1], [75, 16], [72, 34], [48, 30]], { round: 0.3 }), cloth, { tone: 0.6 });
  p.paint(limb(24, 31, 3, 72, 31, 3), trim, { tone: 0.9 }).paint(limb(48, 5, 2.4, 48, 30, 2.4), trim, { tone: 0.8 }).paint(ellipse(48, 16, 3.6, 4), INK.rome, { tone: 1 });
}
// 넓은 챙을 접은 털모자
function beaver(p, felt, trim, hair) {
  if (hair) bowl(p, hair);
  p.paint(curve([[27, 24], [30, 4], [48, -3], [66, 4], [69, 24]]), felt, { tone: 0.5 }).paint(ellipse(48, 24, 33, 7), felt, { tone: 0.9 }).paint(limb(28, 18, 2, 68, 18, 2), trim, { tone: 0.8 });
}
export function coronal(p, gem) {
  p.paint(shape([[25, 28], [25, 12], [31, 18], [37, 8], [43, 17], [48, 5], [53, 17], [59, 8], [65, 18], [71, 12], [71, 28], [48, 25]], { round: 0.2 }), INK.bronze, { tone: 0.9 });
  for (const x of [34, 48, 62]) p.paint(ellipse(x, 21, 2.3, 2.6), gem, { tone: 1 });
}
// 흰 두건과 턱끈
export function wimple(p, cloth, over) {
  p.paint(curve([[26, 34], [24, 60], [30, 78], [48, 88], [66, 78], [72, 60], [70, 34], [64, 58], [56, 74], [48, 77], [40, 74], [32, 58]]), cloth, { tone: 0.5, detail: strands });
  veil(p, over);
  p.paint(curve([[28, 32], [36, 23], [48, 20], [60, 23], [68, 32], [58, 28], [48, 26], [38, 28]]), cloth, { tone: 0.8 });
}

// ---- 옷과 갑옷

// 몸을 다 덮는 판금 갑옷
const plates = (metal, mark = null) => (p, team) => {
  armor(p, team, metal);
  p.paint(curve([[26, 80], [38, 74], [58, 74], [70, 80], [70, 96], [60, 104], [36, 104], [26, 96]]), metal, { tone: 0.7, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1 : 0) });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 31, 88, 11, 9), metal, { tone: side < 0 ? 0.8 : 0.3 }).paint(ellipse(48 + side * 27, 97, 5, 5), metal, { tone: 0.2 });
  if (mark) p.paint(limb(31, 78, 2.2, 66, 101, 2.2), mark, { tone: 0.6 });
};
// 갑옷 위에 문장을 수놓은 겉옷
export const tabard = (left, right, mark = null) => (p, team) => {
  p.paint(curve([[4, 104], [9, 85], [30, 74], [66, 74], [87, 85], [92, 104]]), INK.steel, { tone: 0.2, detail: rings });
  p.paint(shape([[18, 80], [36, 77], [48, 88], [48, 104], [16, 104]], { round: 0.3 }), left ?? team, { tone: 0.4 }).paint(shape([[78, 80], [60, 77], [48, 88], [48, 104], [80, 104]], { round: 0.3 }), right ?? left ?? team, { tone: 0.2 });
  if (mark) for (const [x, y] of [[28, 86], [68, 86], [37, 96], [59, 96]]) lily(p, mark, x, y);
};
const lily = (p, ink, x, y) => p.paint(ellipse(x, y, 1.5, 3.4), ink, { tone: 1 }).paint(ellipse(x - 2.8, y + 0.4, 1.4, 2, -30), ink, { tone: 0.9 }).paint(ellipse(x + 2.8, y + 0.4, 1.4, 2, 30), ink, { tone: 0.7 });
// 붉은 십자를 단 잉글랜드 군의 흰 겉옷
const george = (p) => {
  p.paint(curve([[6, 104], [11, 84], [32, 74], [64, 74], [85, 84], [90, 104]]), INK.steel, { detail: rings });
  p.paint(shape([[17, 80], [36, 77], [48, 86], [60, 77], [79, 80], [81, 104], [15, 104]], { round: 0.3 }), INK.snow, { tone: 0.5 });
  p.paint(limb(48, 86, 3.4, 48, 104, 3.4), INK.england, { tone: 0.6 }).paint(limb(18, 94, 3.4, 78, 94, 3.4), INK.england, { tone: 0.6 });
};
// 붉은 빗금 십자를 단 부르고뉴 군의 겉옷
const andrew = (cloth) => (p, team) => {
  p.paint(curve([[6, 104], [11, 84], [32, 74], [64, 74], [85, 84], [90, 104]]), INK.steel, { detail: rings });
  p.paint(shape([[17, 80], [36, 77], [48, 86], [60, 77], [79, 80], [81, 104], [15, 104]], { round: 0.3 }), cloth ?? team, { tone: 0.3 });
  p.paint(limb(30, 82, 2.6, 62, 104, 2.6), INK.rome, { tone: 0.6 }).paint(limb(66, 82, 2.6, 34, 104, 2.6), INK.rome, { tone: 0.4 });
};
// 솜을 누빈 병사의 웃옷
export const jack = (cloth) => (p, team) => {
  robe(p, cloth ?? team);
  for (let x = 20; x < 80; x += 7) p.line(cloth ?? team, 1, x, 82, x, 96, 1);
};
// 털을 댄 귀족의 겉옷
export const fur = (cloth, trim = INK.hide) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(curve([[24, 80], [40, 73], [48, 88], [56, 73], [72, 80], [58, 90], [52, 104], [44, 104], [38, 90]]), trim, { tone: 0.6, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 9 === 0 ? -1.4 : 0.2) });
};
// 수도사의 옷과 두건
export const habit = (cloth, over = null) => (p) => {
  robe(p, cloth);
  p.paint(curve([[22, 82], [34, 70], [48, 80], [62, 70], [74, 82], [60, 94], [48, 97], [36, 94]]), over ?? cloth, { tone: 0.4 });
};
export const bodice = (cloth, laces = INK.cream) => (p) => {
  robe(p, cloth);
  p.paint(shape([[38, 76], [58, 76], [54, 104], [42, 104]], { round: 0.2 }), laces, { tone: 0.3 });
  for (const y of [84, 91, 98]) p.paint(limb(41, y, 1, 55, y, 1), INK.leather, { tone: 0.8 });
};

const bascinets = (metal, more) => (p, team) => bascinet(p, metal, { ...more, plume: more?.plume === true ? team : more?.plume });
const sallets = (metal, band) => (p, team) => sallet(p, metal, band ?? team);
export const kettles = (metal, band) => (p, team) => kettle(p, metal, band ?? team);
export const chaperons = (cloth, trim) => (p, team) => chaperon(p, cloth ?? team, trim);
export const bowls = (hair) => (p) => bowl(p, hair);
export const shaved = (hair, skin) => (p) => tonsure(p, hair, skin);
export const beavers = (felt, trim, hair) => (p, team) => beaver(p, felt, trim ?? team, hair);

// ---- 손에 든 것
export const axe = (p) => p.paint(limb(84, 14, 2, 80, 102, 2), INK.leather, { tone: 0.6 }).paint(curve([[84, 14], [96, 6], [99, 22], [95, 36], [84, 28]]), INK.steel, { tone: 0.8 }).paint(shape([[82, 16], [72, 20], [82, 25]], { round: 0.2 }), INK.steel, { tone: 0.6 });
export const quill = (p) => p.paint(curve([[82, 90], [78, 66], [84, 42], [95, 28], [93, 52], [87, 74]]), INK.snow, { tone: 0.7, detail: strands }).paint(limb(82, 72, 0.9, 80, 98, 0.9), INK.leather, { tone: 0.8 });
const barrel = (p) => p.paint(limb(70, 88, 8, 96, 66, 7), INK.iron, { tone: 0.6 }).paint(limb(74, 84, 8.6, 77, 82, 8.6), INK.bronze, { tone: 0.6 }).paint(ellipse(96, 66, 5, 6, -40), INK.black, { tone: -0.6 });
// 백합 깃발의 자락
const whiteFlag = (p) => {
  p.paint(limb(88, -4, 1.8, 84, 104, 1.8), INK.leather, { tone: 0.8 }).paint(shape([[88, -14], [91, -5], [88, 1], [85, -5]], { round: 0.6 }), INK.steel, { tone: 0.8 });
  p.paint(curve([[87, 2], [74, 0], [62, 6], [66, 20], [60, 36], [72, 38], [85, 34]], { round: 0.5 }), INK.snow, { tone: 0.6 });
  for (const [x, y] of [[80, 9], [81, 24]]) lily(p, INK.bronze, x, y);
};

export const JEANNE = {
  // 귀 위에서 둥글게 자른 검은 머리, 흰 갑옷, 백합 깃발
  jeanne: person({ skin: INK.skin, frame: [18, 69, 8], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 9, lash: true, hair: INK.black, under: whiteFlag, wear: plates(INK.silver), hat: bowls(INK.hair) }),
  metz: person({ skin: INK.tan, frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 1, hair: INK.leather, lip: 3, under: sword, wear: tabard(null, INK.cream), hat: bascinets(INK.steel, { up: false }) }),
  poulengy: person({ skin: INK.tan, frame: [22, 75, 13], brow: 0.4, open: 3, thick: 3, nose: 13, beard: 4, hair: INK.silver, lip: 4, wear: tabard(INK.leaf), hat: kettles(INK.iron, INK.leaf), over: wrinkles }),
  colet: person({ frame: [20, 73, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 14, hair: INK.leather, lip: 2, wear: tabard(INK.france, INK.france, INK.yellow), hat: beavers(INK.leather, INK.bronze, INK.leather) }),
  richardArcher: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1, open: 4, thick: 3, nose: 11, chin: 2, hair: INK.ginger, under: bow, wear: jack(INK.leather), hat: hairs(INK.ginger) }),
  dunois: person({ skin: INK.pale, frame: [21, 73, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: INK.leather, under: sword, wear: tabard(INK.valois, INK.valois, INK.silver), hat: bowls(INK.leather) }),
  // 욕을 입에 달고 살던 라 이르
  laHire: person({ skin: INK.tan, frame: [24, 76, 15], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 5, hair: INK.hair, lip: 4, under: axe, wear: plates(INK.iron, INK.rome), hat: bascinets(INK.iron, { plume: INK.rome }), over: scarred(60, 50) }),
  aulon: person({ frame: [20, 74, 10], brow: 0.2, open: 4, thick: 3, nose: 13, beard: 2, hair: INK.leather, lip: 3, wear: plates(INK.steel, INK.valois), hat: chaperons(null, INK.snow) }),
  pasquerel: person({ skin: INK.pale, frame: [20, 74, 10], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 12, under: cross0, wear: habit(INK.black, INK.black), hat: shaved(INK.leather, INK.pale) }),
  boussac: person({ frame: [23, 75, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 3, hair: INK.black, lip: 3, wear: tabard(INK.bronze, INK.valois), hat: bascinets(INK.steel, { plume: INK.yellow }) }),
  gaucourt: person({ frame: [22, 75, 12], brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 6, hair: INK.silver, lip: 4, wear: plates(INK.steel), hat: chaperons(INK.rome, INK.leaf), over: wrinkles }),
  villars: person({ skin: INK.tan, frame: [21, 74, 13], brow: 1.6, open: 4, thick: 3, nose: 11, chin: 4, hair: INK.black, lip: 4, under: spear, wear: tabard(INK.rome, INK.snow), hat: sallets(INK.steel) }),
  termes: person({ skin: INK.tan, frame: [22, 73, 13], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 2, wear: tabard(INK.leaf, INK.cream), hat: sallets(INK.iron, INK.bronze) }),
  florent: person({ skin: INK.pale, frame: [20, 72, 10], brow: 1.2, open: 5, thick: 3, nose: 12, hair: INK.xiongnu, lip: 1, wear: plates(INK.silver, INK.leaf), hat: bascinets(INK.silver, { up: true }) }),
  xaintrailles: person({ skin: INK.tan, frame: [21, 73, 12], brow: 2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 0, hair: INK.black, lip: 4, under: axe, wear: tabard(INK.snow, INK.rome), hat: sallets(INK.steel, INK.rome) }),
  partada: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 7, hair: INK.black, lip: 6, under: spear, wear: tabard(INK.spain, INK.yellow), hat: kettles(INK.steel, INK.spain) }),
  basque: person({ skin: INK.tan, frame: [23, 73, 15], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 0, hair: INK.black, under: axe, wear: mail, hat(p) { hairline(p, 35); p.paint(ellipse(46, 19, 27, 9, -8), INK.black, { tone: 1 }).paint(limb(26, 27, 2, 69, 25, 2), INK.black, { tone: 0.4 }); } }),
  // 오를레앙의 이름난 포수
  maitreJean: person({ skin: INK.tan, frame: [23, 74, 14], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: INK.leather, lip: 3, under: barrel, wear: jack(INK.stone), hat: chaperons(INK.leather), over(p) { p.dot(INK.black, 1, 31, 55, 6, 2).dot(INK.black, 1, 60, 57, 4, 2); } }),
  cousinot: person({ skin: INK.pale, frame: [19, 74, 9], brow: 0, open: 4, nose: 14, under: quill, wear: fur(INK.rome), hat: beavers(INK.black, INK.rome, INK.silver), over: wrinkles }),
  pierreArc: person({ skin: INK.skin, frame: [20, 71, 11], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, under: spear, wear: jack(INK.water), hat: bowls(INK.hair) }),
  // 잔이 ‘멋진 공작님’이라고 부른 젊은 공작
  alencon: person({ skin: INK.pale, frame: [19, 71, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: INK.ginger, wear: tabard(INK.valois, INK.valois, INK.yellow), hat(p, team) { bowl(p, INK.ginger); coronal(p, team); } }),
  vendome: person({ skin: INK.pale, frame: [21, 75, 11], brow: -0.2, open: 3, thick: 2, nose: 13, chin: 8, hair: INK.silver, lip: 3, wear: fur(INK.valois, INK.snow), hat: chaperons(INK.black, INK.water) }),
  // 두툼한 입술의 브르타뉴 사람
  richemont: person({ skin: INK.tan, frame: [23, 74, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 11, hair: INK.leather, under: sword, wear: tabard(INK.snow, INK.black), hat: bowls(INK.leather), over: scarred(28, 50) }),
  guyLaval: person({ skin: INK.pale, frame: [18, 70, 8], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 10, hair: INK.xiongnu, wear: tabard(INK.yellow, INK.rome), hat: bowls(INK.xiongnu) }),
  lore: person({ frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, nose: 13, beard: 2, hair: INK.ginger, lip: 3, wear: tabard(INK.france, INK.cream), hat: bascinets(INK.steel, { up: false }) }),
  regnault: person({ skin: INK.pale, frame: [21, 75, 11], brow: 0.6, open: 3, thick: 2, mouth: 'frown', nose: 14, hair: INK.silver, wear: gown(INK.khwarezm), hat(p) { hairline(p, 36, INK.silver); mitre(p, INK.snow); }, over: wrinkles }),
  albret: person({ skin: INK.pale, frame: [22, 73, 13], brow: 0.8, open: 4, thick: 3, nose: 12, hair: INK.black, lip: 2, wear: tabard(INK.rome), hat: beavers(INK.rome, INK.bronze, INK.black) }),
  foucault: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 3, hair: INK.leather, wear: tabard(INK.water, INK.yellow), hat: sallets(INK.iron) }),
  // 스코틀랜드에서 온 대장
  kennedy: person({ skin: INK.pale, frame: [22, 75, 13], brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 7, hair: INK.ginger, lip: 5, under: bow, wear: tabard(INK.france), hat(p) { locks(p, INK.ginger); p.paint(ellipse(46, 17, 28, 10, -10), INK.france, { tone: 0.6 }).paint(ellipse(68, 8, 4, 7, 20), INK.snow, { tone: 0.8 }); } }),
  baretta: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 3, hair: INK.black, lip: 4, under: spear, wear: tabard(INK.rome, INK.leaf), hat: sallets(INK.bronze, INK.leaf) }),
  chabannes: person({ frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, nose: 12, beard: 2, hair: INK.black, lip: 3, wear: plates(INK.steel, INK.rome), hat: bascinets(INK.steel, { plume: INK.leaf }) }),
  flavy: person({ skin: INK.pale, frame: [23, 75, 14], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 13, chin: 6, hair: INK.leather, lip: 3, wear: plates(INK.iron), hat: chaperons(INK.qin, INK.yellow) }),

  // ---- 잉글랜드
  guerard: person({ frame: [22, 74, 13], brow: 1.6, open: 4, thick: 3, mouth: 'frown', beard: 2, hair: INK.leather, lip: 2, wear: george, hat: kettles(INK.iron) }),
  moleyns: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1.2, open: 4, thick: 2, mouth: 'frown', nose: 13, hair: INK.xiongnu, wear: tabard(INK.england, INK.black), hat: bascinets(INK.steel) }),
  poynings: person({ skin: INK.pale, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, nose: 12, lip: 4, hair: INK.ginger, wear: tabard(INK.yellow, INK.england), hat: sallets(INK.steel) }),
  // 아우구스탱 앞을 막아선 몸집 큰 병사
  tallEnglish: person({ frame: [25, 78, 18], brow: 2.2, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 3, hair: INK.ginger, lip: 3, under: axe, wear: george, hat: kettles(INK.steel) }),
  glasdale: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2.8, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 4, hair: INK.black, lip: 3, under: sword, wear: plates(INK.iron, INK.england), hat: bascinets(INK.iron, { plume: true }), over: scarred(28, 50) }),
  suffolk: person({ skin: INK.pale, frame: [21, 74, 11], brow: 0.4, open: 4, thick: 2, nose: 14, chin: 3, hair: INK.leather, lip: 3, wear: tabard(INK.water, INK.yellow), hat: beavers(INK.water, INK.yellow, INK.leather) }),
  johnPole: person({ skin: INK.pale, frame: [20, 72, 10], brow: 1, open: 5, thick: 3, nose: 13, hair: INK.leather, wear: tabard(INK.water, INK.england), hat: bowls(INK.leather) }),
  alexPole: person({ skin: INK.pale, frame: [19, 71, 9], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, hair: INK.leather, under: sword, wear: tabard(INK.water, INK.snow), hat: bascinets(INK.steel, { up: false }) }),
  scales: person({ frame: [22, 74, 13], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 1, hair: INK.black, lip: 4, wear: tabard(INK.england, INK.england, INK.snow), hat: bascinets(INK.steel, { plume: INK.england }) }),
  warwickChild: person({ skin: INK.pale, frame: [18, 70, 8], brow: 0.8, open: 5, thick: 2, nose: 11, hair: INK.xiongnu, wear: tabard(INK.rome, INK.yellow), hat: bowls(INK.xiongnu) }),
  gethyn: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 12, beard: 6, hair: INK.leather, lip: 5, under: bow, wear: george, hat: hairs(INK.leather) }),
  gough: person({ skin: INK.tan, frame: [21, 73, 12], brow: 2, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 3, hair: INK.black, lip: 4, under: spear, wear: tabard(INK.england, INK.leaf), hat: sallets(INK.iron) }),
  // 이름만으로 두려움을 샀던 늙은 장수
  talbot: person({ skin: INK.tan, frame: [23, 76, 13], brow: 2.6, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 5, hair: INK.silver, lip: 4, under: sword, wear: tabard(INK.england, INK.england, INK.yellow), hat: bascinets(INK.steel, { plume: INK.england }), over: wrinkles }),
  fastolf: person({ skin: INK.pale, frame: [24, 76, 16], brow: 0.2, open: 3, thick: 3, nose: 12, beard: 1, hair: INK.leather, lip: 3, wear: plates(INK.steel, INK.yellow), hat: chaperons(INK.england, INK.snow) }),
  hungerford: person({ frame: [21, 73, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: INK.black, lip: 2, wear: tabard(INK.black, INK.england), hat: kettles(INK.steel, INK.bronze) }),
  bedford: person({ skin: INK.pale, frame: [22, 74, 12], brow: 0.8, open: 3, thick: 2, mouth: 'frown', nose: 17, hair: INK.leather, wear: fur(INK.england, INK.snow), hat(p) { bowl(p, INK.leather); coronal(p, INK.water); } }),
  montgomery: person({ skin: INK.pale, frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, nose: 12, beard: 0, hair: INK.ginger, lip: 3, under: bow, wear: george, hat: sallets(INK.steel) }),

  // ---- 부르고뉴와 그 편
  roadPatrol: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 1, hair: INK.black, lip: 1, under: spear, wear: andrew(INK.stone), hat: kettles(INK.iron) }),
  saintPol: person({ skin: INK.pale, frame: [21, 73, 12], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: INK.black, lip: 3, wear: tabard(INK.rome, INK.snow), hat: bascinets(INK.steel, { plume: INK.snow }) }),
  rochefort: person({ skin: INK.pale, frame: [21, 75, 11], brow: 0.2, open: 4, thick: 2, mouth: 'frown', nose: 14, chin: 4, hair: INK.silver, wear: fur(null), hat: chaperons(INK.burgundy, INK.rome) }),
  moslant: person({ frame: [22, 74, 13], brow: 1.4, open: 4, thick: 3, nose: 12, beard: 2, hair: INK.ginger, lip: 3, under: barrel, wear: andrew(null), hat: sallets(INK.iron) }),
  isleAdam: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 3, hair: INK.leather, lip: 5, under: axe, wear: andrew(INK.black), hat: bascinets(INK.steel, { plume: true }) }),
  morhier: person({ skin: INK.pale, frame: [20, 74, 10], brow: 1.2, open: 4, thick: 2, mouth: 'frown', nose: 15, chin: 2, hair: INK.black, wear: tabard(INK.rome, INK.france), hat: kettles(INK.steel, INK.rome) }),
  stPierreCaptain: person({ frame: [22, 74, 14], brow: 1.6, open: 4, thick: 3, mouth: 'shout', beard: 0, hair: INK.leather, wear: andrew(INK.leaf), hat: kettles(INK.iron, INK.leaf) }),
  // 벽돌장이 출신으로 제 성을 가진 용병 대장
  gressart: person({ skin: INK.tan, frame: [24, 76, 16], brow: 1, open: 3, thick: 5, mouth: 'smile', nose: 12, beard: 4, hair: INK.silver, lip: 4, under: axe, wear: mail, hat: chaperons(INK.tribe, INK.bronze) }),
  melunCaptain: person({ frame: [21, 73, 12], brow: 1.4, open: 4, thick: 3, nose: 12, hair: INK.black, lip: 2, wear: andrew(null), hat: bascinets(INK.steel) }),
  franquet: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2.6, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 5, under: sword, wear: jack(INK.black), hat: sallets(INK.black, INK.rome), over: scarred(60, 48) }),
  brimeu: person({ skin: INK.pale, frame: [21, 74, 11], brow: 0.8, open: 4, thick: 3, nose: 13, hair: INK.leather, lip: 3, wear: tabard(INK.burgundy, INK.water), hat: bascinets(INK.steel, { plume: INK.water }) }),
  noyelles: person({ frame: [22, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 2, hair: INK.ginger, lip: 2, wear: tabard(INK.snow, INK.burgundy), hat: sallets(INK.steel) }),
  // 싸움에서 한쪽 눈을 잃었다.
  luxembourg: person({
    skin: INK.tan, frame: [23, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 14, chin: 3, hair: INK.black, lip: 3, under: sword, wear: tabard(INK.snow, INK.rome), hat: chaperons(INK.black, INK.rome),
    over(p) { p.paint(limb(26, 36, 1.2, 70, 56, 1.2), INK.black, { tone: 0.4 }).paint(ellipse(58, 49, 7, 6), INK.black, { tone: 0.6 }); },
  }),
  crequy: person({ skin: INK.pale, frame: [21, 73, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: INK.xiongnu, lip: 3, wear: tabard(INK.yellow, INK.rome), hat: beavers(INK.black, INK.yellow, INK.xiongnu) }),
  lyonnel: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 0, hair: INK.leather, lip: 0, under: bow, wear: jack(INK.burgundy), hat: bowls(INK.leather) }),
  wandomme: person({ frame: [22, 74, 13], brow: 1.8, open: 3, thick: 4, nose: 13, beard: 3, hair: INK.black, lip: 3, under: spear, wear: andrew(INK.snow), hat: sallets(INK.steel, INK.black) }),

  // ---- 이야기에만 나오는 사람
  isabelle: person({ skin: INK.tan, frame: [20, 71, 10], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 10, wear: bodice(INK.tribe), hat: veils(INK.cream), over: wrinkles }),
  jacquesArc: person({ skin: INK.tan, frame: [23, 75, 14], brow: 0.4, open: 3, thick: 4, nose: 12, beard: 4, hair: INK.hair, lip: 3, wear: jack(INK.bamboo), hat: chaperons(INK.stone), over: wrinkles }),
  hauviette: person({ skin: INK.skin, frame: [19, 69, 9], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 9, lash: true, wear: bodice(INK.leaf), hat(p) { locks(p, INK.xiongnu); for (let i = 0; i < 7; i += 1) p.paint(ellipse(26 + i * 7.4, 20 - Math.sin((i / 6) * Math.PI) * 7, 3.4, 3.2), i % 2 ? INK.rome : INK.snow, { tone: 0.9 }); } }),
  baudricourt: person({ skin: INK.tan, frame: [24, 76, 16], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, hair: INK.leather, lip: 5, wear: tabard(INK.black, INK.yellow), hat: beavers(INK.rome, INK.bronze, INK.leather) }),
  laxart: person({ skin: INK.tan, frame: [21, 73, 12], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 0, hair: INK.leather, wear: jack(INK.sand), hat: chaperons(INK.leather) }),
  // 푸케의 초상처럼 챙을 접은 큰 모자를 쓴 샤를
  charles7: person({ skin: INK.pale, frame: [19, 74, 9], brow: -0.8, open: 3, thick: 2, mouth: 'frown', nose: 17, wear: fur(INK.rome), hat(p) { p.paint(curve([[24, 24], [22, 2], [48, -6], [74, 2], [72, 24]]), INK.valois, { tone: 0.2 }).paint(ellipse(48, 24, 32, 7.5), INK.valois, { tone: 0.6 }); for (const x of [28, 41, 55, 68]) p.paint(limb(x - 5, 21, 1.2, x, 26, 1.2), INK.bronze, { tone: 1 }).paint(limb(x, 26, 1.2, x + 5, 21, 1.2), INK.bronze, { tone: 1 }); } }),
  erault: person({ skin: INK.pale, frame: [20, 75, 9], brow: -0.2, open: 3, thick: 3, nose: 14, beard: 5, hair: INK.silver, lip: 4, under: quill, wear: habit(INK.black, INK.rome), hat: beavers(INK.black, INK.black), over: wrinkles }),
  louisPage: person({ skin: INK.pale, frame: [18, 67, 9], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 8, under: whiteFlag, wear: tabard(INK.valois, INK.snow), hat: bowls(INK.ginger) }),
  boucher: person({ skin: INK.pale, frame: [23, 75, 14], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 3, hair: INK.leather, wear: fur(INK.leaf), hat: chaperons(INK.rome, INK.yellow) }),
  harcourt: person({ skin: INK.pale, frame: [20, 74, 10], brow: 0, open: 4, nose: 14, hair: INK.black, wear: fur(INK.khwarezm, INK.snow), hat: chaperons(INK.black, INK.snow) }),
  friarRichard: person({ skin: INK.tan, frame: [19, 75, 8], brow: -0.6, open: 6, thick: 3, mouth: 'shout', nose: 14, chin: 4, hair: INK.leather, under: cross0, wear: habit(INK.stone, INK.stone), hat: shaved(INK.leather, INK.tan) }),
  marguerite: person({ skin: INK.pale, frame: [21, 71, 11], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: fur(INK.rome), hat(p) { wimple(p, INK.snow, INK.leaf); } }),
  laRochelle: person({ skin: INK.pale, frame: [19, 70, 9], brow: -0.2, open: 6, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: bodice(INK.sea), hat: veils(INK.silver) }),
  demoiselle: person({ skin: INK.pale, frame: [20, 72, 9], brow: -0.8, open: 3, thick: 1, mouth: 'smile', nose: 12, wear: gown(INK.black), hat(p) { wimple(p, INK.snow, INK.black); }, over: wrinkles }),
  warwickEarl: person({ skin: INK.pale, frame: [22, 75, 13], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 5, hair: INK.silver, lip: 3, wear: tabard(INK.rome, INK.england, INK.yellow), hat(p) { hairline(p, 35, INK.silver); coronal(p, INK.rome); } }),
  cauchon: person({ skin: INK.pale, frame: [24, 76, 16], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 13, under: cross0, wear: sleeve(INK.khwarezm), hat(p) { mitre(p, INK.cream, INK.bronze); }, over: wrinkles }),
  beaupere: person({ skin: INK.pale, frame: [19, 75, 8], brow: 1.4, open: 3, thick: 2, nose: 15, wear: habit(INK.black, INK.england), hat: beavers(INK.england, INK.black), over: wrinkles }),
  massieu: person({ frame: [20, 73, 10], brow: -0.8, open: 4, thick: 2, mouth: 'frown', nose: 12, under: quill, wear: habit(INK.black, INK.snow), hat: shaved(INK.hair, INK.skin) }),
  // 도미니코회의 흰 옷과 검은 겉옷
  isambart: person({ skin: INK.pale, frame: [19, 73, 9], brow: -1, open: 4, thick: 2, nose: 12, under: cross0, wear: habit(INK.snow, INK.black), hat: shaved(INK.leather, INK.pale) }),
};
