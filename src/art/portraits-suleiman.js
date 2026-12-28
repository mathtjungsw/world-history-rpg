import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { armor, robe, strands, tuft } from './portrait-parts.js';
import { axe, bowls, fur, habit, quill, shaved } from './portraits-jeanne.js';
import { book, bow, coronet, cross, cross0, hairs, locks, mail, plate, scarred, scimitar, spear, sword, veil, wrinkles } from './portraits-saladin.js';

// 술레이만 대제 편의 인물. 긴 목과 매부리코, 얇은 수염의 젊은 술탄(베네치아 사신의 글)과 이름난 초상화가 남은 몇 사람 말고는
// 거의 모두 게임용 각색이다. 예니체리의 흰 모자, 재상의 높은 터번, 붉은 막대를 감은 키질바시 두건, 깃털 꽂은 용병의 모자는 그때의 차림을 따랐다.

const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const slits = (x, y) => (Math.floor(x + y * 0.3) % 8 < 1.6 ? -1.6 : 0.2);

// ---- 오스만의 모자

// 왜가리 깃과 보석
export const aigrette = (p, x, y, gem = INK.rome, plume = INK.snow) => {
  p.paint(curve([[x - 1, y - 3], [x - 5, y - 11], [x - 3, y - 19], [x + 8, y - 24], [x + 4, y - 14], [x + 3, y - 4]]), plume, { tone: 0.8, detail: strands });
  p.paint(ellipse(x, y, 4.4, 5), INK.bronze, { tone: 1 }).paint(ellipse(x, y, 2.3, 2.8), gem, { tone: 1 });
};
// 호박처럼 크고 둥글게 감은 터번. 가운데로 속모자가 조금 보인다.
export const kavuk = ({ cloth = INK.snow, cap = INK.rome, gem = null, plume = INK.snow } = {}) => (p) => {
  p.paint(ellipse(48, 7, 15, 9), cap, { tone: 0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.1) });
  p.paint(curve([[20, 38], [10, 29], [12, 16], [27, 7], [48, 5], [69, 7], [84, 16], [86, 29], [76, 38], [62, 32], [48, 30], [34, 32]]), cloth, { tone: 0.5, detail: (x, y) => { const u = (x - 48) * (1 + (30 - y) * 0.006); return Math.floor(Math.abs(u) + y * 0.45 + 40) % 7 === 0 ? -1.2 : 0.2; } });
  p.paint(curve([[21, 35], [36, 24], [58, 16], [75, 18], [60, 25], [42, 33], [30, 37]]), cloth, { tone: 1, edge: false, detail: folds });
  if (gem) aigrette(p, 48, 20, gem, plume);
};
// 재상들이 쓴 높은 원통 터번, 뮈제베제
const tower = ({ cloth = INK.snow, cap = INK.rome, band = INK.bronze, gem = null } = {}) => (p) => {
  p.paint(ellipse(48, 3, 20, 5.4), cap, { tone: 0.7 });
  p.paint(shape([[27, 32], [25, 5], [71, 5], [69, 32], [48, 29]], { round: 0.3 }), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.7) % 8 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[22, 37], [21, 27], [34, 22], [62, 22], [75, 27], [74, 37], [60, 32], [48, 31], [36, 32]]), cloth, { tone: 0.9, detail: folds });
  p.paint(limb(29, 21, 1.5, 67, 8, 1.5), band, { tone: 0.9 });
  if (gem) p.paint(ellipse(48, 20, 3.6, 4), INK.bronze, { tone: 1 }).paint(ellipse(48, 20, 2, 2.4), gem, { tone: 1 });
};
// 뒤로 접혀 늘어진 예니체리의 흰 펠트 모자. 이마에 숟가락 꽂이가 달렸다.
export const bork = ({ felt = INK.snow, band = INK.bronze, plume = null } = {}) => (p) => {
  p.paint(curve([[60, -4], [78, 2], [87, 20], [88, 50], [84, 76], [72, 78], [73, 48], [68, 24]]), felt, { tone: 0, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[25, 32], [27, 8], [38, -7], [56, -10], [72, -2], [76, 14], [72, 32], [48, 27]]), felt, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.8 - y * 0.2) % 11 === 0 ? -0.8 : 0.2) });
  p.paint(limb(24, 32, 3.8, 73, 32, 3.8), band, { tone: 0.7, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.3) });
  p.paint(shape([[43, 32], [44, 4], [52, 4], [53, 32]], { round: 0.4 }), band, { tone: 1 }).paint(ellipse(48, 27, 2.4, 2.8), INK.water, { tone: 1 });
  if (plume) p.paint(curve([[47, 6], [38, -6], [30, -10], [44, -12], [56, -12], [70, -6], [58, -6], [50, 6]]), plume, { tone: 0.7, detail: strands });
};
// 챙과 코가리개, 귀덮개가 달린 골진 투구
export const chichak = ({ metal = INK.steel, trim = INK.bronze, plume = null } = {}) => (p, team) => {
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 19, 32], [48 + side * 28, 36], [48 + side * 30, 66], [48 + side * 19, 74], [48 + side * 21, 52]]), INK.iron, { tone: side < 0 ? 0 : -0.4, detail: rings });
    p.paint(curve([[48 + side * 18, 34], [48 + side * 25, 36], [48 + side * 24, 56], [48 + side * 19, 60]]), metal, { tone: side < 0 ? 0.7 : 0.2 }).paint(ellipse(48 + side * 21.6, 44, 1.8, 2.4), trim, { tone: 1 });
  }
  p.paint(curve([[24, 32], [27, 14], [38, 2], [48, -9], [58, 2], [69, 14], [72, 32], [48, 28]]), metal, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 48) * (1 + y * 0.012) + 1) % 6 === 0 ? -1.2 : 0.3) });
  p.paint(limb(48, -8, 1.8, 48, -13, 1.4), trim, { tone: 1 }).paint(limb(24, 30, 2.6, 72, 30, 2.6), trim, { tone: 0.8 });
  p.paint(curve([[26, 33], [36, 27], [48, 25], [60, 27], [70, 33], [60, 35], [48, 34], [36, 35]]), metal, { tone: 0.9 }).paint(limb(48, 25, 1.5, 48, 52, 1.3), metal, { tone: 1 }).paint(ellipse(48, 24, 2.8, 2.4), trim, { tone: 1 });
  if (plume) p.paint(curve([[34, 20], [26, 4], [28, -12], [36, -16], [35, 2], [38, 18]]), plume, { tone: 0.7, detail: strands });
};
// 앞서 달리는 기병의 표범 가죽 모자와 매의 깃
const spots = (x, y) => (Math.hypot((x % 9) - 4.5, (y % 8) - 4) < 2 ? -2.4 : 0.3);
const deli = (feather = INK.leather) => (p) => {
  for (const [dx, turn] of [[-20, -28], [-10, -14], [14, 16], [24, 30]]) p.paint(ellipse(48 + dx * 1.3, 8, 4, 15, turn * 1.5), feather, { tone: 0.6, detail: (x, y) => (Math.floor(y * 0.8 + Math.abs(x - 48 - dx * 1.3)) % 6 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[22, 40], [22, 24], [34, 13], [48, 11], [62, 13], [74, 24], [74, 40], [62, 32], [48, 30], [34, 32]]), INK.sand, { tone: 0.5, detail: spots });
  p.paint(curve([[70, 24], [82, 34], [84, 60], [76, 64], [72, 44]]), INK.sand, { tone: -0.1, detail: spots });
};
// 키질바시의 두건. 가운데로 붉은 막대가 높이 솟는다.
export const baton = ({ cloth = INK.snow, gem = null } = {}) => (p) => {
  p.paint(shape([[42.6, 20], [44.4, 1], [51.6, 1], [53.4, 20]], { round: 0.4 }), INK.rome, { tone: 0.8, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[20, 38], [15, 28], [23, 18], [38, 13], [58, 13], [73, 18], [81, 28], [76, 38], [62, 32], [48, 31], [34, 32]]), cloth, { tone: 0.5, detail: folds });
  p.paint(curve([[21, 35], [38, 22], [62, 15], [73, 20], [56, 25], [38, 33], [28, 37]]), cloth, { tone: 1, edge: false, detail: folds });
  p.paint(limb(30, 31, 1.6, 66, 17, 1.6), INK.rome, { tone: 0.7 });
  if (gem) aigrette(p, 63, 25, gem);
};

// ---- 헝가리와 서쪽의 모자

// 털을 두른 헝가리의 모자와 두루미 깃
export const suveg = (felt, brim = INK.leather, feather = INK.snow, hair = null) => (p, team) => {
  if (hair) locks(p, hair);
  if (feather) p.paint(curve([[63, 20], [70, 4], [70, -14], [78, -16], [79, 2], [70, 22]]), feather, { tone: 0.7, detail: strands });
  p.paint(curve([[27, 24], [31, 2], [44, -8], [60, -8], [68, 2], [69, 24], [48, 20]]), felt ?? team, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 0.8 ? -1.2 : 0.1) });
  p.paint(curve([[21, 36], [21, 22], [34, 16], [62, 16], [75, 22], [75, 36], [48, 30]]), brim, { tone: 0.5, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.4) });
  if (feather) p.paint(ellipse(66, 22, 3.2, 3.2), INK.bronze, { tone: 1 });
};
// 정수리에 볏이 서고 앞에 챙이 달린 투구
export const burgonet = (metal = INK.steel, plume = null, trim = INK.bronze) => (p) => {
  if (plume) p.paint(curve([[52, 0], [60, -12], [78, -12], [90, 4], [92, 28], [86, 44], [82, 24], [72, 8], [60, 4]]), plume, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 32], [48 + side * 27, 34], [48 + side * 27, 60], [48 + side * 16, 74], [48 + side * 20, 54]]), metal, { tone: side < 0 ? 0.5 : -0.1 }).paint(ellipse(48 + side * 24, 40, 2.2, 2.2), trim, { tone: 1 });
  p.paint(curve([[23, 34], [25, 16], [36, 4], [48, 0], [60, 4], [71, 16], [73, 34], [48, 28]]), metal, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 12 === 0 ? -0.8 : 0.1) });
  p.paint(curve([[43, 27], [42, 4], [48, -10], [54, 4], [53, 27]]), metal, { tone: 1.1 }).paint(limb(24, 31, 2, 72, 31, 2), trim, { tone: 0.7 });
  p.paint(curve([[27, 34], [36, 26], [48, 24], [60, 26], [69, 34], [58, 35], [48, 33], [38, 35]]), metal, { tone: 1.1 });
};
// 배처럼 양 끝이 솟은 에스파냐의 투구
export const morion = (metal = INK.steel, plume = INK.rome) => (p) => {
  p.paint(curve([[58, 16], [68, 2], [84, 0], [93, 16], [92, 38], [84, 22], [70, 18]]), plume, { tone: 0.6, detail: strands });
  // 볏은 높고, 챙은 이마 앞에서 뾰족하게 솟아 귀 쪽으로 내려간다
  p.paint(curve([[26, 32], [28, 15], [40, 6], [56, 6], [68, 15], [70, 32], [48, 26]]), metal, { tone: 0.4 }).paint(curve([[41, 24], [40, 8], [48, -2], [56, 8], [55, 24]]), metal, { tone: 0.9, detail: (x) => (Math.abs(x - 48) < 1.1 ? 1.2 : 0) });
  p.paint(curve([[11, 43], [18, 33], [32, 27], [42, 21], [48, 12], [54, 21], [64, 27], [78, 33], [85, 43], [72, 38], [60, 35], [48, 31], [36, 35], [24, 38]]), metal, { tone: 1, detail: (x) => (Math.abs(x - 48) < 0.9 ? -1.2 : 0) });
  for (const [x, y] of [[27, 31], [37, 26.5], [59, 26.5], [69, 31]]) p.paint(ellipse(x, y, 1.5, 1.5), INK.bronze, { tone: 1.2 });
  for (const side of [-1, 1]) p.line(INK.leather, 1, 48 + side * 21, 34, 48 + side * 17, 66, 1.4);
};
// 칼자국을 낸 넓은 모자와 타조 깃. 독일 용병의 멋이다.
export const beret = (cloth, plume = INK.snow, hair = INK.leather, second = null) => (p, team) => {
  bowls(hair)(p);
  if (second) p.paint(curve([[62, 10], [74, -6], [92, -4], [98, 16], [92, 34], [86, 14], [74, 8]]), second, { tone: 0.4, detail: strands });
  p.paint(curve([[30, 12], [18, -6], [2, -4], [-4, 16], [2, 36], [10, 16], [22, 10]]), plume, { tone: 0.7, detail: strands });
  p.paint(curve([[14, 24], [16, 8], [34, -4], [60, -6], [80, 4], [84, 20], [70, 26], [48, 23], [28, 28]]), cloth ?? team, { tone: 0.5, detail: slits });
  p.paint(limb(22, 25, 2.4, 74, 22, 2.4), INK.bronze, { tone: 0.6 });
};
// 납작한 검은 모자
export const flatcap = (cloth, trim, hair) => (p, team) => {
  if (hair) bowls(hair)(p);
  p.paint(ellipse(48, 13, 29, 11, -4), cloth ?? team, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) }).paint(limb(25, 23, 2.8, 71, 21, 2.8), cloth ?? team, { tone: 0.9 });
  p.paint(ellipse(31, 19, 3.2, 3.2), trim, { tone: 1 });
};

// ---- 옷과 갑옷

// 세 점과 물결무늬를 놓은 비단 카프탄. 앞섶에 매듭 단추가 줄지어 있다.
export const kaftan = (cloth, motif = INK.bronze, lining = null) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(shape([[37, 71], [59, 71], [55, 104], [41, 104]], { round: 0.2 }), cloth ?? team, { tone: 0.6 });
  if (lining) for (const side of [-1, 1]) p.paint(curve([[48 + side * 9, 71], [48 + side * 21, 77], [48 + side * 23, 104], [48 + side * 13, 104], [48 + side * 11, 86]]), lining, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 9 === 0 ? -1.4 : 0.2) });
  for (let y = 77; y < 100; y += 6) p.paint(limb(42.5, y, 1, 53.5, y, 1), motif, { tone: 0.7 }).paint(ellipse(48, y, 1.6, 1.6), motif, { tone: 1.3 });
  for (const [x, y] of [[16, 90], [27, 97], [78, 90], [69, 97]]) for (const [dx, dy] of [[0, -2.8], [-3, 1.8], [3, 1.8]]) p.paint(ellipse(x + dx, y + dy, 1.7, 1.7), motif, { tone: 1 });
};
// 쇠그물 위에 둥근 거울 판을 댄 갑옷
export const mirror = (cloth) => (p, team) => {
  mail(p);
  p.paint(curve([[10, 104], [14, 86], [28, 80], [30, 104]]), cloth ?? team, { tone: 0.3 }).paint(curve([[86, 104], [82, 86], [68, 80], [66, 104]]), cloth ?? team, { tone: 0 });
  p.paint(ellipse(48, 95, 15, 14), INK.steel, { tone: 0.6, detail: (x, y) => (Math.abs(Math.hypot(x - 48, y - 95) - 10) < 0.9 ? -1.3 : 0.2) }).paint(ellipse(48, 95, 4, 4), INK.bronze, { tone: 1.1 });
  for (const [x, y] of [[36, 86], [60, 86], [35, 101], [61, 101]]) p.paint(ellipse(x, y, 1.6, 1.6), INK.bronze, { tone: 1 });
};
// 끈 단추를 가로로 단 헝가리의 웃옷, 어깨에 걸친 털 외투
export const dolman = (cloth, over = null, braid = INK.bronze) => (p, team) => {
  robe(p, cloth ?? team);
  p.paint(shape([[33, 72], [63, 72], [60, 104], [36, 104]], { round: 0.2 }), cloth ?? team, { tone: 0.5 });
  for (let y = 78; y < 104; y += 6) p.paint(limb(36, y, 1.2, 60, y, 1.2), braid, { tone: 0.9 }).paint(ellipse(36, y, 1.9, 1.9), braid, { tone: 1.2 }).paint(ellipse(48, y, 1.9, 1.9), braid, { tone: 1.4 }).paint(ellipse(60, y, 1.9, 1.9), braid, { tone: 0.9 });
  if (over) p.paint(curve([[0, 104], [2, 84], [18, 75], [32, 72], [30, 86], [26, 104]]), over, { tone: 0.2 }).paint(curve([[25, 74], [35, 71], [34, 88], [30, 104], [24, 104], [28, 88]]), INK.hide, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.4) });
};
// 소매를 부풀리고 칼자국을 낸 용병의 옷
export const slashed = (cloth, inside = INK.yellow, breast = null) => (p, team) => {
  robe(p, cloth ?? team);
  for (const side of [-1, 1]) {
    p.paint(ellipse(48 + side * 34, 91, 15, 15), cloth ?? team, { tone: side < 0 ? 0.5 : 0.1 });
    for (const dx of [-8, -1, 6]) p.paint(ellipse(48 + side * 34 + dx, 91, 1.7, 9, dx * 1.5), inside, { tone: 0.8 });
  }
  if (breast) p.paint(curve([[29, 82], [38, 74], [58, 74], [67, 82], [67, 98], [48, 106], [29, 98]]), breast, { tone: 0.8, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1 : 0) });
  else p.paint(limb(34, 77, 3.2, 62, 77, 3.2), INK.snow, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.1 : 0.2) });
};
// 주름 목깃을 세운 판금 갑옷
export const cuirass = (metal = INK.steel, sash = null, ruff = true) => (p, team) => {
  armor(p, team, metal);
  p.paint(curve([[25, 82], [38, 75], [58, 75], [71, 82], [70, 97], [58, 105], [38, 105], [26, 97]]), metal, { tone: 0.8, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1 : 0) });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 31, 88, 11, 9), metal, { tone: side < 0 ? 0.8 : 0.3 }).line(INK.bronze, 3, 48 + side * 22, 92, 48 + side * 40, 92, 1);
  if (sash) p.paint(limb(29, 80, 2.8, 68, 103, 2.8), sash, { tone: 0.6 });
  if (ruff) p.paint(ellipse(48, 75, 19, 5), INK.snow, { tone: 0.8, detail: (x) => (Math.floor(x * 0.9) % 4 === 0 ? -1.4 : 0.3) });
};

// ---- 손에 든 것
export const musket = (p) => p.paint(limb(86, 2, 1.8, 82, 78, 2.2), INK.iron, { tone: 0.8 }).paint(limb(82, 58, 2.8, 78, 104, 4), INK.leather, { tone: 0.6 }).paint(limb(80, 68, 1.2, 88, 66, 1.2), INK.bronze, { tone: 1 });
export const halberd = (p) => p.paint(limb(86, 4, 1.9, 82, 104, 2), INK.leather, { tone: 0.6 }).paint(shape([[86, -14], [89, 6], [84, 6]], { round: 0.3 }), INK.steel, { tone: 1 }).paint(curve([[86, 8], [97, 4], [98, 24], [86, 20]]), INK.steel, { tone: 0.7 }).paint(shape([[85, 10], [75, 15], [85, 18]], { round: 0.2 }), INK.steel, { tone: 0.4 });
export const mace = (p) => { p.paint(limb(86, 32, 2.2, 82, 104, 2.4), INK.leather, { tone: 0.6 }).paint(ellipse(86, 23, 8, 9), INK.bronze, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.4) }).paint(limb(86, 14, 1.6, 86, 10, 1.4), INK.bronze, { tone: 1 }); };
export const ensign = (cloth, mark) => (p, team) => {
  p.paint(limb(87, -6, 1.8, 84, 104, 1.8), INK.leather, { tone: 0.6 }).paint(curve([[86, -4], [66, -8], [44, -2], [22, -8], [4, -2], [6, 30], [24, 26], [46, 32], [68, 26], [85, 30]]), cloth ?? team, { tone: 0.2, detail: (x) => Math.sin(x * 0.18) * 0.7 });
  p.paint(limb(6, 13, 2.6, 85, 13, 2.6), mark, { tone: 0.6 });
};
// 돌을 재는 컴퍼스와 도면
const compass = (p) => {
  p.paint(shape([[64, 74], [94, 70], [97, 96], [68, 101]], { round: 0.1 }), INK.cream, { tone: 0.7 });
  p.paint(ellipse(81, 88, 7, 6), INK.cream, { tone: 0.2 }).line(INK.water, 2, 74, 94, 89, 92, 1).line(INK.water, 2, 74, 86, 74, 94, 1).line(INK.water, 2, 89, 84, 89, 92, 1);
  p.paint(limb(84, 44, 1.6, 77, 82, 1.2), INK.bronze, { tone: 1 }).paint(limb(84, 44, 1.6, 91, 82, 1.2), INK.bronze, { tone: 0.7 }).paint(ellipse(84, 43, 3, 3), INK.bronze, { tone: 1.2 });
};
// 도시를 그린 그림과 가는 붓
const cityscape = (p) => {
  p.paint(shape([[62, 74], [96, 70], [98, 99], [66, 103]], { round: 0.1 }), INK.cream, { tone: 0.8 }).paint(limb(66, 92, 2, 96, 86, 2), INK.water, { tone: 0.8 });
  for (const [x, y] of [[71, 83], [79, 80], [88, 80]]) p.paint(ellipse(x, y, 3, 3), INK.water, { tone: 0.3 }).dot(INK.rome, 2, x - 3, y + 2, 6, 4);
  p.paint(limb(92, 40, 1.2, 86, 74, 1.6), INK.leather, { tone: 0.9 }).paint(ellipse(86, 76, 1.8, 3), INK.black, { tone: 0.5 });
};
export const vial = (p) => p.paint(curve([[82, 62], [90, 62], [91, 74], [97, 86], [92, 98], [80, 98], [75, 86], [81, 74]]), INK.water, { tone: 0.9 }).paint(ellipse(86, 90, 8, 6), INK.leaf, { tone: 0.6 }).paint(limb(82, 61, 2, 90, 61, 2), INK.leather, { tone: 0.9 });
const tulip = (p) => { p.paint(limb(84, 60, 1.2, 82, 104, 1.4), INK.leaf, { tone: 0.8 }).paint(curve([[82, 100], [92, 84], [97, 72], [92, 92]]), INK.leaf, { tone: 0.5 }); for (const [dx, t] of [[-4, 0.5], [4, 0.1], [0, 0.9]]) p.paint(ellipse(84 + dx, 48, 4, 12, dx * 3), INK.rome, { tone: t }); };
const both = (...draw) => (p, team, skin) => draw.forEach((one) => one(p, team, skin));
const patch = (p) => p.paint(ellipse(58, 47, 6.4, 5), INK.black, { tone: 0.6 }).line(INK.black, 1, 30, 36, 56, 44, 1.6).line(INK.black, 1, 62, 45, 70, 42, 1.6);
const jug = (p) => { for (const [x, h] of [[13, 34], [84, 30]]) p.paint(limb(x, h, 2.4, x + (x < 48 ? 3 : -3), 104, 2.6), INK.leather, { tone: 0.5 }).paint(ellipse(x, h - 8, 8, 9), INK.iron, { tone: 0.6 }); };

export const SULEIMAN = {
  // ---- 술탄과 그의 사람
  // 긴 얼굴에 매부리코, 큰 터번과 왜가리 깃
  mehmedII: person({skin:INK.tan,frame:[22,76,13],brow:1.3,open:3,thick:4,nose:15,beard:4,lip:4,wear:kaftan(INK.rome,INK.cream,INK.hide),hat:kavuk({cap:INK.iron,gem:INK.rome})}),
  mehmedIIGuard: person({skin:INK.tan,frame:[23,75,14],brow:1.6,open:4,nose:11,beard:5,wear:mirror(INK.iron),hat:tower({cap:INK.rome})}),
  mehmedIIBow: person({skin:INK.pale,frame:[19,74,11],brow:1,open:3,nose:12,lip:4,under:musket,wear:kaftan(INK.leaf,INK.bronze),hat:bork()}),
  mehmedIIScout: person({skin:INK.tan,frame:[21,74,11],brow:2,open:4,nose:13,lip:4,under:scimitar,wear:mirror(INK.leaf),hat:tower({cap:INK.leaf})}),
  mehmedIIAid: person({skin:INK.tan,frame:[20,76,12],brow:0.6,open:3,nose:12,beard:8,hair:INK.iron,under:book,wear:kaftan(INK.sea,INK.bronze),hat:kavuk({cap:INK.sea})}),
  suleiman: person({ skin: INK.tan, frame: [20, 75, 9], brow: 0.8, open: 4, thick: 3, nose: 14, beard: 5, lip: 3, under: scimitar, wear: kaftan(INK.rome, INK.bronze, INK.hide), hat: kavuk({ gem: INK.leaf }) }),
  piriM: person({ skin: INK.tan, frame: [21, 75, 10], brow: 0, open: 3, thick: 3, nose: 14, beard: 12, hair: INK.snow, lip: 5, under: book, wear: kaftan(INK.leaf, INK.bronze), hat: tower({ cap: INK.leaf }), over: wrinkles }),
  ahmedH: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 4, under: mace, wear: mirror(INK.jin), hat: tower({ cap: INK.jin, gem: INK.rome }) }),
  mustafaC: person({ skin: INK.pale, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 5, hair: INK.leather, lip: 4, wear: kaftan(INK.sea, INK.cream, INK.leather), hat: tower({ cap: INK.sea }) }),
  ayasP: person({ skin: INK.pale, frame: [24, 74, 15], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 7, hair: INK.ginger, lip: 5, wear: kaftan(INK.sand, INK.rome, INK.hide), hat: tower({ cap: INK.rome, gem: INK.water }) }),
  kasimP: person({ skin: INK.tan, frame: [20, 73, 11], brow: 0.6, open: 3, thick: 2, nose: 13, beard: 6, hair: INK.iron, lip: 4, under: book, wear: kaftan(INK.pompey, INK.bronze), hat: kavuk({ cap: INK.pompey }) }),
  baliAga: person({ skin: INK.tan, frame: [23, 74, 15], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: null, lip: 8, under: axe, wear: kaftan(INK.water, INK.bronze), hat: bork({ plume: INK.snow }) }),
  ilyasY: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 5, under: musket, wear: kaftan(INK.rome, INK.cream), hat: bork(), over: scarred(56, 50) }),
  sinanM: person({ skin: INK.tan, frame: [20, 74, 10], brow: 0.2, open: 4, thick: 3, nose: 13, beard: 9, hair: INK.leather, lip: 4, under: compass, wear: kaftan(INK.adobe, INK.cream), hat: kavuk({ cap: INK.adobe }) }),
  hamonM: person({ skin: INK.tan, frame: [20, 75, 9], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 11, hair: INK.silver, lip: 5, under: vial, wear: kaftan(INK.black, INK.silver), hat: tower({ cloth: INK.rome, cap: INK.rome, band: INK.cream }), over: wrinkles }),
  kurtogluM: person({ skin: INK.umber, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: INK.black, lip: 6, under: scimitar, wear: mirror(INK.sea), hat: kavuk({ cloth: INK.water, cap: INK.bronze }), over: scarred(30, 50) }),
  // 짙은 눈썹의 마른 얼굴, 금실 옷
  ibrahimP: person({ skin: INK.pale, frame: [19, 73, 8], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 5, lip: 3, wear: kaftan(INK.bronze, INK.rome, INK.snow), hat: kavuk({ cap: INK.leaf, gem: INK.rome, plume: INK.black }) }),
  behramP: person({ skin: INK.tan, frame: [24, 75, 15], brow: 1, open: 4, thick: 4, nose: 13, beard: 8, hair: INK.silver, lip: 6, under: spear, wear: mirror(INK.leaf), hat: chichak({ metal: INK.bronze, trim: INK.steel, plume: INK.leaf }), over: wrinkles }),
  baliBey: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 14, lip: 9, hair: INK.leather, under: scimitar, wear: mirror(INK.sand), hat: deli(INK.leather) }),
  husrevB: person({ skin: INK.pale, frame: [21, 74, 11], brow: 0.6, open: 4, thick: 3, nose: 14, beard: 6, hair: INK.leather, lip: 4, under: spear, wear: mirror(INK.egypt), hat: chichak({ plume: INK.snow }) }),
  mihaloglu: person({ skin: INK.tan, frame: [21, 73, 12], brow: 2.6, open: 5, thick: 4, mouth: 'shout', nose: 12, lip: 10, hair: INK.black, under: bow, wear: scarredHide, hat: deli(INK.black) }),
  skenderC: person({ skin: INK.pale, frame: [23, 74, 13], brow: 0.2, open: 3, thick: 2, mouth: 'smile', nose: 13, beard: 5, hair: INK.black, lip: 3, under: quill, wear: kaftan(INK.sui, INK.yellow, INK.black), hat: kavuk({ cap: INK.sui, gem: INK.water }) }),
  nasuhM: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, beard: 1, hair: INK.leather, lip: 3, under: cityscape, wear: kaftan(INK.xia, INK.cream), hat: kavuk({ cap: INK.xia }) }),
  rustemP: person({ skin: INK.tan, frame: [23, 73, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 6, hair: INK.black, lip: 5, wear: kaftan(INK.dong, INK.silver, INK.leather), hat: tower({ cap: INK.dong, band: INK.silver }) }),
  hadimSP: person({ skin: INK.pale, frame: [25, 76, 15], brow: 0, open: 3, thick: 2, mouth: 'frown', nose: 12, wear: kaftan(INK.cream, INK.leaf, INK.hide), hat: tower({ cap: INK.leaf, gem: INK.leaf }), over: wrinkles }),
  yahyaoglu: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 9, hair: INK.silver, lip: 7, under: mace, wear: mirror(INK.rome), hat: chichak({ metal: INK.steel, plume: INK.rome }), over: scarred(32, 50) }),
  // 키가 크고 매부리코인 재상
  sokolluM: person({ skin: INK.pale, frame: [20, 77, 10], brow: 1, open: 4, thick: 3, nose: 15, beard: 12, hair: INK.hair, lip: 5, wear: kaftan(INK.leaf, INK.bronze, INK.black), hat: tower({ gem: INK.rome }) }),
  ulamaP: person({ skin: INK.umber, frame: [21, 74, 11], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 4, hair: INK.black, lip: 7, under: bow, wear: mirror(INK.turk), hat: chichak({ metal: INK.iron, plume: INK.turk }) }),
  karaAhmed: person({ skin: INK.umber, frame: [23, 75, 15], brow: 1.6, open: 4, thick: 4, nose: 12, beard: 7, hair: INK.black, lip: 5, under: axe, wear: mirror(INK.black), hat: bork({ band: INK.rome, plume: INK.black }) }),
  elkasM: person({ skin: INK.pale, frame: [19, 72, 9], brow: 1, open: 5, thick: 3, mouth: 'frown', nose: 13, lip: 6, hair: INK.black, wear: kaftan(INK.safavid, INK.cream), hat: baton({ gem: INK.leaf }) }),
  orhanT: person({ skin: INK.umber, frame: [23, 73, 14], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 6, under: jug, wear: kaftan(INK.leather, INK.iron), hat: bork({ felt: INK.rome, band: INK.iron }) }),
  feridunB: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0, open: 4, thick: 2, nose: 13, beard: 3, hair: INK.leather, lip: 3, under: quill, wear: kaftan(INK.qin, INK.cream), hat: kavuk({ cap: INK.qin }) }),
  kaysuniB: person({ skin: INK.umber, frame: [20, 75, 9], brow: -0.4, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 13, hair: INK.snow, lip: 6, under: vial, wear: kaftan(INK.cream, INK.leather), hat: kavuk({ cap: INK.leather }), over: wrinkles }),
  semsiA: person({ skin: INK.tan, frame: [21, 73, 11], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 14, beard: 4, hair: INK.silver, lip: 5, under: bow, wear: kaftan(INK.jin, INK.rome, INK.hide), hat: kavuk({ cap: INK.jin, gem: INK.water }) }),
  zalM: person({ skin: INK.tan, frame: [27, 76, 20], brow: 1.4, open: 4, thick: 5, nose: 12, beard: 4, hair: INK.black, lip: 8, under: mace, wear: mirror(INK.yuan), hat: chichak({ trim: INK.rome }) }),
  portukA: person({ skin: INK.umber, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 9, hair: INK.silver, lip: 5, under: jug, wear: kaftan(INK.sea, INK.bronze), hat: kavuk({ cloth: INK.cream, cap: INK.sea }), over: scarred(58, 50) }),

  // ---- 헝가리와 크로아티아
  olahB: person({ frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, nose: 13, beard: null, hair: INK.leather, lip: 8, under: halberd, wear: dolman(INK.leaf, INK.leather), hat: suveg(INK.leaf, INK.leather, INK.snow) }),
  moreM: person({ skin: INK.pale, frame: [22, 73, 13], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 12, beard: 3, hair: INK.black, lip: 6, under: sword, wear: dolman(INK.adobe, null, INK.silver), hat: suveg(INK.black, INK.hide, null, INK.black) }),
  // 갑옷 위에 수도사의 두건을 걸친 대주교
  tomori: person({ skin: INK.pale, frame: [21, 76, 12], brow: 1, open: 4, thick: 3, nose: 14, hair: INK.iron, beard: 3, lip: 4, under: cross0, wear: both(plate(INK.steel), cowl), hat: shaved(INK.iron, INK.pale), over: wrinkles }),
  perenyi: person({ frame: [23, 74, 14], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 5, hair: INK.leather, lip: 6, under: mace, wear: dolman(INK.jin, INK.black), hat: suveg(INK.jin, INK.hide, INK.rome, INK.leather) }),
  batthyany: person({ skin: INK.tan, frame: [22, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: INK.black, lip: 9, under: spear, wear: both(plate(INK.steel), fleeceOver), hat: burgonet(INK.steel, INK.leaf) }),
  // 스무 살에 이미 머리가 세었다는 왕
  lajos2: person({ skin: INK.pale, frame: [19, 71, 9], brow: -0.4, open: 5, thick: 2, nose: 11, hair: INK.yellow, beard: 0, lip: 2, wear: cuirass(INK.steel, INK.rome, false), hat: (p) => { locks(p, INK.yellow); coronet(p, 21, INK.leaf); } }),
  nadasdy: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.4, open: 4, thick: 3, nose: 13, beard: 1, hair: INK.ginger, lip: 6, under: book, wear: dolman(INK.pompey, INK.sand), hat: suveg(INK.pompey, INK.leather, INK.silver, INK.ginger) }),
  jurisics: person({ skin: INK.tan, frame: [21, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 8, hair: INK.silver, lip: 7, under: sword, wear: cuirass(INK.iron, INK.yellow, false), hat: suveg(INK.rome, INK.black, INK.snow, INK.silver), over: wrinkles }),
  varkocs: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 13, hair: INK.black, lip: 10, under: axe, wear: dolman(INK.rome, INK.leaf, INK.silver), hat: suveg(INK.rome, INK.leather, INK.black) }),
  // 비단옷과 금 사슬, 두루미 깃. 마지막 날의 차림이다.
  zrinyi: person({ frame: [22, 75, 12], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 10, hair: INK.hair, lip: 7, under: sword, wear: chain(dolman(INK.france, INK.black)), hat: suveg(INK.black, INK.hide, INK.snow) }),
  alapicG: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: INK.leather, lip: 7, under: spear, wear: dolman(INK.sea, INK.adobe), hat: suveg(INK.sea, INK.leather, INK.bronze) }),
  patacicP: person({ frame: [24, 75, 16], brow: 1.2, open: 4, thick: 4, nose: 13, beard: 5, hair: INK.ginger, lip: 8, under: musket, wear: cuirass(INK.iron, INK.leaf, false), hat: burgonet(INK.iron) }),
  juranicL: person({ skin: INK.pale, frame: [19, 71, 9], brow: 0.6, open: 5, thick: 3, mouth: 'shout', nose: 11, hair: INK.leather, lip: 1, under: ensign(INK.rome, INK.snow), wear: dolman(INK.leaf, INK.rome, INK.cream), hat: suveg(INK.rome, INK.hide, null, INK.leather) }),

  // ---- 로도스의 기사단
  lisleAdam: person({ skin: INK.pale, frame: [20, 76, 10], brow: 0.4, open: 3, thick: 3, nose: 15, beard: 18, hair: INK.snow, lip: 6, under: sword, wear: order(INK.black), hat: flatcap(INK.black, INK.snow, INK.snow), over: wrinkles }),
  // 한쪽 눈을 잃은 성벽 기술자
  martinengo: person({ skin: INK.tan, frame: [21, 74, 11], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 4, hair: INK.black, lip: 4, under: compass, wear: order(INK.iron), hat: flatcap(INK.rome, INK.bronze, INK.black), over: patch }),
  bastionKnight: person({ skin: INK.pale, frame: [22, 74, 14], brow: 1.4, open: 4, thick: 3, nose: 12, beard: 2, hair: INK.ginger, lip: 4, under: halberd, wear: cross(INK.rome, INK.snow), hat: burgonet(INK.steel, INK.snow) }),
  spanishKnight: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.8, open: 4, thick: 3, mouth: 'shout', nose: 14, chin: 8, hair: INK.black, lip: 4, under: sword, wear: cross(INK.rome, INK.snow), hat: morion(INK.steel, INK.black) }),

  // ---- 합스부르크
  salm: person({ skin: INK.pale, frame: [22, 76, 12], brow: 0.6, open: 3, thick: 4, nose: 14, beard: 14, hair: INK.snow, lip: 6, under: halberd, wear: cuirass(INK.steel, INK.rome), hat: flatcap(INK.black, INK.bronze, INK.snow), over: wrinkles }),
  eckR: person({ frame: [24, 75, 15], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: INK.ginger, lip: 6, under: halberd, wear: slashed(INK.rome, INK.yellow, INK.steel), hat: beret(INK.rome, INK.snow, INK.ginger, INK.yellow) }),
  hagenW: person({ skin: INK.pale, frame: [22, 74, 14], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 13, beard: 3, hair: INK.yellow, lip: 5, under: sword, wear: slashed(INK.water, INK.snow, INK.iron), hat: beret(INK.black, INK.water, INK.yellow) }),
  avalosL: person({ skin: INK.tan, frame: [20, 73, 9], brow: 1.4, open: 4, thick: 3, nose: 14, chin: 6, hair: INK.black, lip: 5, under: musket, wear: cuirass(INK.iron, INK.rome), hat: morion(INK.iron, INK.rome) }),
  katzianer: person({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 7, hair: INK.leather, lip: 5, under: spear, wear: cuirass(INK.steel, null, false), hat: burgonet(INK.steel, INK.yellow) }),
  rogendorf: person({ skin: INK.pale, frame: [23, 76, 13], brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 11, hair: INK.silver, lip: 6, wear: fur(INK.black, INK.leather), hat: beret(INK.leather, INK.silver, INK.silver), over: wrinkles }),
  fieldGunner: person({ frame: [24, 73, 15], brow: 0.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 4, hair: INK.black, lip: 5, under: jug, wear: slashed(INK.leather, INK.cream), hat: beret(INK.yellow, INK.rome, INK.black) }),
  salamancaF: person({ skin: INK.tan, frame: [21, 74, 10], brow: 0.8, open: 3, thick: 3, nose: 15, beard: 3, hair: INK.silver, lip: 5, under: sword, wear: cuirass(INK.bronze, INK.black), hat: morion(INK.steel, INK.yellow), over: scarred(56, 50) }),

  // ---- 사파비
  mountainKhan: person({ skin: INK.umber, frame: [21, 74, 11], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: INK.black, lip: 11, under: bow, wear: mirror(INK.safavid), hat: baton() }),
  vanWarden: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1, open: 4, thick: 4, nose: 13, beard: 6, hair: INK.black, lip: 8, under: spear, wear: kaftan(INK.jin, INK.yellow, INK.leather), hat: baton({ cloth: INK.cream, gem: INK.rome }) }),

  // ---- 이야기 속의 사람
  // 붉은빛 머리에 높은 관과 얇은 천
  hurrem: person({
    skin: INK.pale, frame: [18, 71, 7], brow: -0.2, open: 5, thick: 1.6, mouth: 'smile', nose: 11, lash: true, hair: INK.ginger, wear: kaftan(INK.water, INK.bronze, INK.snow),
    hat(p) {
      veil(p, INK.cream); locks(p, INK.ginger);
      p.paint(shape([[29, 20], [33, 1], [63, 1], [67, 20], [48, 16]], { round: 0.3 }), INK.water, { tone: 0.6 }).paint(limb(29, 19, 3, 67, 19, 3), INK.bronze, { tone: 0.9 });
      for (const [x, y] of [[39, 9], [48, 6], [57, 9], [48, 12]]) p.paint(ellipse(x, y, 1.8, 1.8), INK.cream, { tone: 1.2 });
      p.paint(ellipse(48, 19, 3.4, 4), INK.rome, { tone: 1 }).paint(ellipse(48, 28, 2.2, 2.8), INK.cream, { tone: 1.2 });
    },
  }),
  mustafaS: person({ skin: INK.tan, frame: [20, 73, 10], brow: 0.8, open: 5, thick: 3, nose: 13, beard: 2, lip: 4, wear: kaftan(INK.snow, INK.rome), hat: kavuk({ gem: INK.water }) }),
  barbarossa: person({ skin: INK.umber, frame: [25, 75, 16], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 12, hair: INK.ginger, lip: 7, under: scimitar, wear: kaftan(INK.sea, INK.bronze, INK.leather), hat: kavuk({ cap: INK.sea, gem: INK.rome }) }),
  isabella: person({ skin: INK.pale, frame: [18, 71, 7], brow: -0.4, open: 5, thick: 1.6, nose: 11, lash: true, wear: fur(INK.jin, INK.snow), hat: (p) => { veil(p, INK.black); locks(p, INK.leather); coronet(p, 18, INK.leaf); } }),
  martinuzzi: person({ skin: INK.pale, frame: [21, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 8, hair: INK.iron, lip: 5, under: cross0, wear: habit(INK.snow, INK.black), hat: shaved(INK.iron, INK.pale) }),
  zedlitz: person({ skin: INK.pale, frame: [21, 73, 12], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: INK.yellow, lip: 4, under: ensign(INK.yellow, INK.black), wear: cuirass(INK.steel, null, false), hat: hairs(INK.yellow) }),
  busbecq: person({ skin: INK.pale, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 14, beard: 5, hair: INK.leather, lip: 4, under: tulip, wear: both(fur(INK.black, INK.leather), ruffle), hat: flatcap(INK.black, INK.bronze, INK.leather) }),
};

// 표범 가죽을 걸친 어깨
function scarredHide(p, team) {
  mirror(INK.black)(p, team);
  p.paint(curve([[2, 104], [6, 84], [24, 74], [40, 76], [32, 90], [22, 104]]), INK.sand, { tone: 0.4, detail: spots });
}
// 한쪽 어깨에 걸친 털 외투
function fleeceOver(p) {
  p.paint(curve([[0, 104], [2, 84], [20, 74], [34, 74], [30, 90], [24, 104]]), INK.leaf, { tone: 0.2 }).paint(curve([[24, 75], [36, 73], [34, 90], [29, 104], [22, 104], [27, 90]]), INK.hide, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.4) });
}
function cowl(p) {
  p.paint(curve([[20, 84], [32, 70], [48, 80], [64, 70], [76, 84], [62, 95], [48, 99], [34, 95]]), INK.leather, { tone: 0.4 }).paint(limb(48, 88, 1.4, 48, 100, 1.4), INK.bronze, { tone: 1 }).paint(limb(43, 92, 1.4, 53, 92, 1.4), INK.bronze, { tone: 1 });
}
export function ruffle(p) {
  p.paint(ellipse(48, 75, 18, 4.8), INK.snow, { tone: 0.8, detail: (x) => (Math.floor(x * 0.9) % 4 === 0 ? -1.4 : 0.3) });
}
// 가슴에 늘어뜨린 굵은 금 사슬
export function chain(wear) {
  return (p, team) => { wear(p, team); for (let i = 0; i <= 12; i += 1) { const t = i / 6 - 1; p.paint(ellipse(48 + t * 21, 99 - t * t * 22, 2.1, 2.1), INK.bronze, { tone: 1.2 }); } };
}
// 흰 십자를 단 기사단의 망토
export function order(cloth) {
  return (p, team) => {
    plate(INK.steel)(p, team);
    p.paint(curve([[2, 104], [8, 83], [28, 73], [40, 76], [36, 104]]), cloth, { tone: 0.3 }).paint(curve([[94, 104], [88, 83], [68, 73], [56, 76], [60, 104]]), cloth, { tone: 0 });
    // 끝이 갈라진 여덟 모서리의 흰 십자
    for (const [dx, dy] of [[0, -7], [0, 7], [-7, 0], [7, 0]]) p.paint(shape([[22, 91], [22 + dx - dy * 0.45, 91 + dy - dx * 0.45], [22 + dx * 0.72, 91 + dy * 0.72], [22 + dx + dy * 0.45, 91 + dy + dx * 0.45]], { round: 0 }), INK.snow, { tone: 0.9 });
  };
}
