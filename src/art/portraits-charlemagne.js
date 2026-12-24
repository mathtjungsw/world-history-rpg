import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, banner, both, cloak, desert, furs, lamellae, linen, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { axe, bowls, fur, habit, mitre, quill, shaved } from './portraits-jeanne.js';
import { book, bow, coif, cross0, hairs, locks, mail, scarred, scimitar, spear, spires, sword, winds, wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';

// 카롤루스 편의 인물. 크고 날카로운 눈, 조금 큰 코, 아름다운 흰머리, 짧고 굵은 목, 푸른 망토의 카롤루스(아인하르트 22~23장)와
// 키가 작은 아인하르트, 잘생겼으나 등이 굽은 피핀 말고는 거의 모두 게임용 각색이다.
// 프랑크 사람의 콧수염과 챙 달린 투구, 오른쪽 어깨에서 여민 망토는 9세기의 책 그림과 말 탄 임금의 작은 청동상을 참고했다.

const wide = [[4, 104], [8, 84], [28, 74], [68, 74], [88, 84], [92, 104]];
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const braid = (x, y) => (Math.floor(y + Math.abs(((x + 400) % 8) - 4)) % 5 === 0 ? -1.4 : 0.3);

// ---- 옷

const mailed = (p) => p.paint(curve(wide), INK.steel, { tone: 0.1, detail: rings });
// 무늬를 짠 띠를 가슴과 소매에 두른 웃옷
const tunic = (cloth, trim = INK.bronze) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: pleats });
  p.paint(shape([[42, 82], [54, 82], [55, 104], [41, 104]], { round: 0.1 }), trim, { tone: 0.6, detail: (x, y) => (Math.abs(((x + 50) % 6) - 3) + Math.abs((y % 8) - 4) < 2 ? 1.6 : -0.3) });
  p.paint(curve([[30, 74], [48, 87], [66, 74], [71, 78], [48, 94], [25, 78]]), trim, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) });
};
// 오른쪽 어깨에서 둥근 고리로 여민 프랑크의 망토
const mantle = (cloth, inner = mailed, trim = INK.bronze) => (p, team, skin) => {
  inner(p, team, skin);
  p.paint(curve([[2, 104], [5, 85], [24, 72], [40, 76], [58, 80], [72, 76], [77, 82], [62, 92], [44, 98], [36, 104]]), cloth ?? team, { tone: 0.4, detail: (x, y) => (Math.floor(y + x * 0.55) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[24, 104], [44, 98], [62, 92], [77, 82], [78, 85], [64, 95], [46, 101], [38, 104]]), trim, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.3) });
  p.paint(ellipse(72, 79, 6, 6), INK.bronze, { tone: 1.1 }).paint(ellipse(72, 79, 3.4, 3.4), INK.rome, { tone: 0.8 }).paint(ellipse(72, 79, 1.4, 1.4), INK.bronze, { tone: 1.4 });
};
// 짐승 가죽을 어깨에 두른 작센과 빌치의 옷
const pelt = (cloth, hide = INK.leather) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.1, detail: pleats });
  p.paint(curve([[2, 104], [6, 82], [26, 70], [44, 80], [58, 92], [54, 98], [38, 92], [26, 104]]), hide, { tone: 0.4, detail: frizz }).paint(curve([[92, 98], [88, 82], [72, 71], [58, 80], [66, 88], [78, 98]]), hide, { tone: 0.1, detail: frizz });
  p.paint(limb(40, 78, 1.6, 60, 82, 1.6), INK.leather, { tone: 0.9 }).paint(ellipse(50, 80, 3, 3), INK.bronze, { tone: 1 });
};
// 바둑판 무늬로 짠 천
const checked = (cloth, other) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 5) + Math.floor(y / 5)) % 2 ? -0.8 : 0.4) });
  for (const y of [84, 96]) p.paint(limb(10, y + 4, 1.2, 86, y + 4, 1.2), other, { tone: 0.6 });
  p.paint(curve([[34, 74], [48, 84], [62, 74], [66, 78], [48, 90], [30, 78]]), other, { tone: 0.8 });
};
// 금실로 짠 교황의 겉옷과 십자를 놓은 긴 띠
const pallium = (cloth) => (p) => {
  p.paint(curve(wide), cloth, { tone: 0.3, detail: (x, y) => (Math.hypot((x % 14) - 7, (y % 14) - 7) < 2.4 ? 1.4 : pleats(x, y)) });
  p.paint(curve([[20, 82], [34, 72], [48, 84], [62, 72], [76, 82], [60, 91], [53, 94], [53, 104], [43, 104], [43, 94], [36, 91]]), INK.snow, { tone: 0.8 });
  for (const [x, y] of [[28, 81], [68, 81], [48, 97]]) p.paint(limb(x - 3, y, 0.9, x + 3, y, 0.9), INK.black, { tone: 0.6 }).paint(limb(x, y - 3, 0.9, x, y + 3, 0.9), INK.black, { tone: 0.6 });
};
// 초원 사람의 옷. 금판 허리띠 끝이 여러 갈래로 늘어진다.
const steppe = (cloth, trim = INK.hide) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: pleats });
  p.paint(curve([[34, 73], [60, 104], [46, 104], [26, 76]]), trim, { tone: 0.5, detail: frizz }).paint(curve([[62, 73], [54, 88], [46, 82], [50, 76]]), trim, { tone: 0.2, detail: frizz });
  for (const x of [66, 73, 80]) p.paint(shape([[x - 2, 90], [x + 2, 90], [x + 2, 104], [x - 2, 104]], { round: 0.2 }), INK.bronze, { tone: 1 });
};
const gownL = (cloth, trim = INK.bronze) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: pleats }).paint(curve([[33, 74], [48, 86], [63, 74]]), INK.pale, { tone: 0.6 });
  p.paint(curve([[24, 76], [33, 73], [48, 88], [63, 73], [72, 76], [48, 96]]), trim, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
  for (const [x, ink] of [[36, INK.rome], [48, INK.water], [60, INK.rome]]) p.paint(ellipse(x, 80 + (12 - Math.abs(x - 48)) * 0.8, 2.2, 2.4), ink, { tone: 1 });
};

// ---- 머리와 투구

// 이마에서 뾰족하게 만나는 챙을 단 프랑크의 투구
const brimmed = ({ metal = INK.steel, trim = INK.bronze, plume = null } = {}) => (p, team) => {
  coif(p, INK.iron);
  if (plume) p.paint(curve([[52, 2], [44, -9], [26, -12], [12, -2], [8, 16], [18, 6], [30, 0], [44, 4]]), plume === true ? team : plume, { tone: 0.6, detail: strands });
  p.paint(curve([[25, 32], [27, 14], [38, 3], [48, 0], [58, 3], [69, 14], [71, 32], [48, 27]]), metal, { tone: 0.5 });
  p.paint(curve([[44, 0], [52, 0], [52, 16], [51, 30], [45, 30], [44, 16]]), trim, { tone: 0.9 });
  p.paint(curve([[12, 40], [22, 31], [36, 27], [48, 21], [60, 27], [74, 31], [84, 40], [68, 36], [48, 32], [28, 36]]), metal, { tone: 0.8 }).paint(curve([[12, 40], [28, 34], [48, 29], [68, 34], [84, 40], [68, 38], [48, 34], [28, 38]]), trim, { tone: 0.7 });
  for (const x of [32, 64]) p.dot(trim, 4, x, 20, 2, 2);
};
// 멧돼지를 올린 북쪽의 투구
const boar = ({ metal = INK.iron, trim = INK.bronze, hair = INK.sand } = {}) => (p) => {
  locks(p, hair);
  p.paint(curve([[24, 33], [26, 20], [37, 13], [48, 11], [59, 13], [70, 20], [72, 33], [48, 28]]), metal, { tone: 0.4 }).paint(limb(24, 31, 3, 72, 31, 3), trim, { tone: 0.8 });
  p.paint(curve([[30, 13], [33, 6], [45, 2], [56, 3], [66, 8], [72, 11], [67, 15], [59, 15], [57, 12], [44, 12], [42, 17], [36, 16]]), trim, { tone: 1, detail: (x, y) => (y < 7 && Math.floor(x) % 3 === 0 ? -1.3 : 0.2) }).dot(INK.black, 1, 61, 8, 2, 2);
  p.paint(limb(48, 30, 1.8, 48, 50, 1.6), trim, { tone: 1 });
};
// 길게 기른 머리와 이마 띠
const flowing = (hair, band = null) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 13, 14], [48 + side * 27, 26], [48 + side * 30, 52], [48 + side * 35, 82], [48 + side * 22, 88], [48 + side * 21, 60], [48 + side * 21, 38]]), hair, { tone: side < 0 ? 0.4 : 0, detail: strands });
  p.paint(curve([[23, 48], [21, 26], [33, 10], [48, 6], [63, 10], [75, 26], [73, 48], [68, 34], [57, 26], [48, 29], [39, 25], [28, 35]]), hair, { tone: 0.5, detail: strands });
  if (band !== null) p.paint(limb(24, 30, 2.4, 72, 30, 2.4), band === true ? team : band, { tone: 0.9 });
};
// 머리 한쪽을 틀어 묶은 옛 게르만의 매듭
const suebian = (hair, band = INK.rome) => (p) => {
  flowing(hair)(p);
  p.paint(ellipse(71, 18, 10, 9), hair, { tone: 0.8, detail: (x, y) => (Math.floor(Math.hypot(x - 70, y - 17)) % 4 === 0 ? -1.2 : 0.3) }).paint(limb(64, 24, 2, 70, 28, 2), band, { tone: 0.9 });
};
// 곰 가죽을 머리부터 뒤집어쓴 모습
const bear = (hide = INK.leather) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 10], [48 + side * 29, 22], [48 + side * 34, 56], [48 + side * 38, 90], [48 + side * 20, 92], [48 + side * 22, 60], [48 + side * 21, 36]]), hide, { tone: side < 0 ? 0.3 : -0.2, detail: frizz });
  p.paint(curve([[21, 40], [18, 20], [30, 4], [48, -2], [66, 4], [78, 20], [75, 40], [64, 27], [48, 23], [32, 27]]), hide, { tone: 0.5, detail: frizz });
  for (const x of [25, 71]) p.paint(ellipse(x, 5, 7, 7), hide, { tone: 0.6 }).paint(ellipse(x, 6, 3.4, 3.6), INK.skin, { tone: -0.8 });
  p.paint(ellipse(48, 14, 9, 7), hide, { tone: 1 }).paint(ellipse(48, 17, 3.6, 2.6), INK.black);
  for (const x of [37, 59]) p.paint(ellipse(x, 11, 2.2, 2.4), INK.black);
  for (const x of [33, 40, 56, 63]) p.paint(shape([[x - 2, 25], [x + 2, 25], [x, 32]]), INK.cream, { tone: 0.8 });
};
// 끈을 넣어 땋아 앞으로 늘인 아바르의 머리
const plaits = (hair = INK.hair, tie = INK.rome) => (p) => {
  p.paint(curve([[24, 44], [22, 25], [33, 11], [48, 7], [63, 11], [74, 25], [72, 44], [66, 32], [48, 24], [30, 32]]), hair, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 32], [48 + side * 27, 40], [48 + side * 29, 66], [48 + side * 26, 88], [48 + side * 19, 88], [48 + side * 21, 62]]), hair, { tone: side < 0 ? 0.5 : 0.1, detail: braid }).paint(limb(48 + side * 19, 87, 2, 48 + side * 26, 87, 2), tie, { tone: 1 });
};
const coned = ({ metal = INK.iron, trim = INK.bronze, plume = null, tie = INK.rome } = {}) => (p) => {
  plaits(INK.hair, tie)(p);
  if (plume) p.paint(curve([[48, -7], [56, -18], [72, -16], [82, 0], [80, 18], [73, 4], [62, -5]]), plume, { tone: 0.6, detail: strands });
  p.paint(curve([[25, 32], [29, 15], [40, 4], [48, -8], [56, 4], [67, 15], [71, 32], [48, 27]]), metal, { tone: 0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(limb(24, 31, 4, 72, 31, 4), INK.hide, { tone: 0.6, detail: frizz }).paint(ellipse(48, 21, 4, 4.4), trim, { tone: 1.1 });
};
// 테를 두른 관. 앞뒤와 양옆에 판을 세우고, high면 십자와 무지개 테를 얹는다.
const plateCrown = (hair, { gem = INK.water, high = false } = {}) => (p) => {
  if (hair) locks(p, hair);
  if (high) p.paint(limb(48, 14, 1.7, 48, 1, 1.7), INK.bronze, { tone: 1.2 }).paint(limb(42.5, 6, 1.7, 53.5, 6, 1.7), INK.bronze, { tone: 1.2 });
  for (const [a, b] of [[22, 34], [36, 60], [62, 74]]) p.paint(shape([[a, 32], [a, high ? 17 : 13], [(a + b) / 2, a === 36 ? (high ? 12 : 4) : 10], [b, high ? 17 : 13], [b, 32]], { round: 0.2 }), INK.bronze, { tone: a === 36 ? 1 : 0.6 });
  for (const [x, y, ink] of [[28, 20, INK.leaf], [28, 27, INK.rome], [42, 26, INK.leaf], [48, high ? 18.6 : 15, gem], [54, 26, INK.leaf], [48, 26, INK.rome], [68, 20, INK.leaf], [68, 27, INK.rome]]) p.paint(ellipse(x, y, 2.5, 2.7), ink, { tone: 1 });
  for (let x = 25; x < 74; x += 6) p.paint(ellipse(x, 32, 1.5, 1.6), INK.snow, { tone: 1 });
};
const circlet = (hair, gem = INK.rome) => (p) => { locks(p, hair); p.paint(limb(24, 29, 2.6, 72, 29, 2.6), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.3) }).paint(ellipse(48, 28, 3.6, 4), gem, { tone: 1 }); };
const mitred = (cloth) => (p) => mitre(p, cloth);
// 교황의 흰 고깔 관
const camelaucum = (p) => {
  p.paint(curve([[24, 33], [27, 14], [38, 0], [48, -7], [58, 0], [69, 14], [72, 33], [48, 28]]), INK.snow, { tone: 0.5, detail: pleats });
  p.paint(limb(24, 31, 3.4, 72, 31, 3.4), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2) }).paint(ellipse(48, 31, 3, 3), INK.rome, { tone: 1 });
};
// 땋아 내린 머리에 얇은 천과 금띠를 두른 왕비와 공주
const maiden = (hair, cloth = null, band = INK.bronze) => (p) => {
  if (cloth) for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 8], [48 + side * 28, 20], [48 + side * 34, 56], [48 + side * 40, 92], [48 + side * 24, 94], [48 + side * 25, 60], [48 + side * 23, 36]]), cloth, { tone: side < 0 ? 0.4 : 0, detail: strands });
  p.paint(curve([[23, 48], [22, 26], [34, 12], [48, 9], [62, 12], [74, 26], [73, 48], [68, 34], [56, 26], [48, 18], [40, 26], [28, 34]]), hair, { tone: 0.6, detail: strands });
  if (cloth) p.paint(curve([[21, 36], [21, 18], [33, 5], [48, 1], [63, 5], [75, 18], [75, 36], [64, 20], [48, 13], [32, 20]]), cloth, { tone: 0.6, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 44], [48 + side * 25, 50], [48 + side * 25, 74], [48 + side * 22, 96], [48 + side * 15, 96], [48 + side * 18, 70]]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: braid }).paint(limb(48 + side * 15, 92, 1.8, 48 + side * 22, 92, 1.8), band, { tone: 1 });
  p.paint(limb(25, 27, 2, 71, 27, 2), band, { tone: 1 }).paint(ellipse(48, 26, 3, 3.4), INK.water, { tone: 1.2 });
};
const foolscap = (p) => {
  for (const [side, ink] of [[-1, INK.lombard], [1, INK.leaf]]) p.paint(curve([[48, 6], [48 + side * 16, -2], [48 + side * 32, 4], [48 + side * 42, 22], [48 + side * 38, 32], [48 + side * 30, 22], [48 + side * 25, 38], [48 + side * 12, 29], [48, 28]]), ink, { tone: 0.5 }).paint(ellipse(48 + side * 39, 33, 4.4, 4.6), INK.bronze, { tone: 1.2 }).paint(limb(48 + side * 39, 34, 0.8, 48 + side * 39, 37, 0.8), INK.black);
  p.paint(limb(25, 33, 3, 71, 33, 3), INK.bronze, { tone: 0.7 });
};
// 유대 상인의 둥근 모자와 옆머리
const envoyCap = (cloth, hair) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 30], [48 + side * 27, 36], [48 + side * 27, 62], [48 + side * 21, 60], [48 + side * 21, 44]]), hair, { tone: side < 0 ? 0.3 : 0, detail: frizz });
  p.paint(curve([[25, 33], [27, 15], [39, 5], [57, 5], [69, 15], [71, 33], [48, 28]]), cloth, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -1 : 0.2) }).paint(limb(24, 31, 3.2, 72, 31, 3.2), INK.bronze, { tone: 0.8 });
};
const stache = (hair, drop = 7) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48, 56], [48 + side * 9, 56], [48 + side * 16, 61 + drop], [48 + side * 19, 63 + drop], [48 + side * 13, 64 + drop], [48 + side * 7, 61], [48, 60]]), hair, { tone: side < 0 ? 0.7 : 0.3, detail: strands });
};

// ---- 손에 든 것

const joyeuse = (p) => p.paint(shape([[82, 60], [89, 60], [90, -2], [86, -10], [82, -2]], { round: 0.4 }), INK.steel, { tone: 1 }).line(INK.steel, 1, 86, 0, 86, 58, 1).paint(limb(76, 62, 2.6, 96, 62, 2.6), INK.bronze, { tone: 1.2 }).paint(limb(86, 64, 2.4, 86, 76, 2.4), INK.bronze, { tone: 0.7, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -1.2 : 0.2) }).paint(ellipse(86, 80, 4.6, 4.4), INK.bronze, { tone: 1.3 }).paint(ellipse(86, 80, 1.8, 1.8), INK.rome, { tone: 1 });
const olifant = (p) => p.paint(curve([[66, 100], [70, 88], [82, 78], [90, 62], [92, 46], [97, 47], [98, 64], [92, 84], [80, 98], [70, 104]]), INK.cream, { tone: 0.6, detail: (x, y) => (Math.floor(y * 0.7 - x * 0.3 + 60) % 9 < 2 ? -1 : 0.2) }).paint(limb(90, 47, 2.4, 98, 48, 2.4), INK.bronze, { tone: 1 }).paint(limb(68, 90, 2.4, 78, 97, 2.4), INK.bronze, { tone: 1 });
const seax = (p) => p.paint(shape([[80, 66], [88, 66], [89, 34], [82, 20], [80, 34]], { round: 0.15 }), INK.steel, { tone: 0.8 }).paint(limb(84, 68, 3, 84, 86, 3), INK.leather, { tone: 0.7 }).paint(limb(78, 67, 1.6, 90, 67, 1.6), INK.bronze, { tone: 1 });
const key = (p) => p.paint(ellipse(84, 58, 9, 9), INK.iron, { tone: 0.8 }).paint(ellipse(84, 58, 4.6, 4.6), INK.black, { tone: 0.4 }).paint(limb(84, 66, 2.4, 84, 100, 2.4), INK.iron, { tone: 0.7 }).paint(limb(84, 98, 2, 94, 98, 2), INK.iron, { tone: 0.9 }).paint(limb(84, 91, 2, 92, 91, 2), INK.iron, { tone: 0.9 });
const plate = (food) => (p) => { p.paint(ellipse(82, 90, 17, 7), INK.silver, { tone: 0.8 }).paint(ellipse(82, 88, 12, 4.4), INK.silver, { tone: 0.2 }); food(p); };
const roast = (p) => p.paint(ellipse(82, 82, 11, 7), INK.terracotta, { tone: 0.6, detail: strands }).paint(limb(90, 79, 1.8, 98, 73, 1.6), INK.cream, { tone: 0.9 }).paint(ellipse(98, 72, 2.6, 2.4), INK.cream, { tone: 1 });
const goblet = (p) => p.paint(curve([[74, 66], [96, 66], [93, 82], [86, 87], [86, 95], [94, 100], [76, 100], [84, 95], [84, 87], [77, 82]]), INK.bronze, { tone: 0.8 }).paint(ellipse(85, 66, 11, 3.2), INK.rome, { tone: 0 });
const fiddle = (p) => { p.paint(ellipse(82, 84, 12, 15, 20), INK.leather, { tone: 0.7 }).paint(limb(88, 72, 2, 95, 46, 1.8), INK.leather, { tone: 0.5 }); for (const d of [-2, 0, 2]) p.line(INK.cream, 4, 80 + d, 94, 94 + d * 0.5, 48, 1); };
const tablet = (p) => { p.paint(shape([[68, 72], [96, 68], [99, 94], [71, 98]], { round: 0.1 }), INK.leather, { tone: 0.6 }).paint(shape([[71, 75], [94, 71.6], [96, 91.4], [73.4, 95]], { round: 0.1 }), INK.black, { tone: 0.6 }); for (const y of [79, 84, 89]) p.line(INK.cream, 2, 75, y + 1, 90 - (y % 3) * 2, y - 1.4, 1); };
const pillarIdol = (p) => p.paint(shape([[82, 104], [82, 44], [90, 44], [90, 104]], { round: 0.6 }), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -1.2 : 0.2) }).paint(curve([[86, 46], [76, 42], [72, 30], [78, 30], [86, 36], [94, 30], [100, 30], [96, 42]]), INK.leather, { tone: 0.9 });
const horn = (p) => p.paint(curve([[72, 92], [76, 76], [88, 62], [94, 62], [96, 68], [86, 78], [80, 94]]), INK.hide, { tone: 0.6, detail: strands }).paint(limb(88, 63, 2.2, 95, 68, 2.2), INK.bronze, { tone: 1 });
const parchment = (seal = INK.rome) => (p) => p.paint(shape([[68, 68], [94, 64], [97, 94], [71, 98]], { round: 0.1 }), INK.cream, { tone: 0.7, detail: (x, y) => (y > 72 && y < 88 && Math.floor(y - x * 0.13) % 5 === 0 && Math.floor(x) % 4 ? -1.8 : 0.1) }).paint(ellipse(88, 97, 4.6, 4.6), seal, { tone: 0.7 });
const bigTusk = (p) => p.paint(curve([[64, 104], [70, 88], [84, 78], [90, 60], [88, 44], [94, 42], [99, 58], [94, 82], [80, 94], [74, 104]]), INK.cream, { tone: 0.8 });
const flowers = (p) => { for (const [x, y, ink] of [[78, 74, INK.snow], [86, 68, INK.rome], [94, 75, INK.yellow], [83, 81, INK.water], [91, 84, INK.snow]]) { p.paint(limb(x, y, 1, 84, 102, 1), INK.leaf, { tone: 0.6 }); for (let i = 0; i < 5; i += 1) p.paint(ellipse(x + Math.cos(i * 1.257) * 3, y + Math.sin(i * 1.257) * 3, 2.2, 2.2), ink, { tone: 0.9 }); p.paint(ellipse(x, y, 1.6, 1.6), INK.bronze, { tone: 1.2 }); } };
const staff = (p) => p.paint(limb(84, 20, 2, 82, 104, 2.2), INK.leather, { tone: 0.7 }).paint(ellipse(84, 16, 5, 5.4), INK.bronze, { tone: 1 });
const throwing = (p) => { for (const dx of [0, 7]) p.paint(limb(82 + dx, 14 + dx, 1.4, 76 + dx, 100, 1.4), INK.leather, { tone: 0.6 }).paint(shape([[82.6 + dx, -4 + dx], [87 + dx, 10 + dx], [79 + dx, 10 + dx]], { round: 0.4 }), INK.steel, { tone: 0.9 }); };

const P = INK.pale;
const H = { sand: INK.sand, brown: INK.leather, dark: INK.hair, red: INK.ginger, grey: INK.silver, iron: INK.iron, black: INK.black };

export const CHARLEMAGNE = {
  // ---- 프랑크
  charlemagne: person({ skin: P, frame: [23, 75, 14], brow: 0.6, open: 6, thick: 4, mouth: 'smile', nose: 15, hair: H.grey, under: joyeuse, wear: mantle(), hat: both(plateCrown(H.grey, { high: true }), stache(H.grey, 9)), over: wrinkles }),
  bernard: person({ skin: P, frame: [22, 75, 14], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: H.grey, beard: 3, under: spear, wear: mantle(INK.rome), hat: both(brimmed({ plume: INK.rome }), stache(H.grey, 4)), over: both(wrinkles, scarred(60, 48)) }),
  roland: person({ skin: P, frame: [20, 72, 12], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 11, hair: H.sand, under: olifant, wear: mantle(INK.water), hat: brimmed({ metal: INK.steel, plume: true }) }),
  eggihard: person({ skin: P, frame: [23, 74, 16], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: H.brown, wear: tunic(INK.rome), hat: both(bowls(H.brown), stache(H.brown, 5)), over: plate(roast) }),
  anselm: person({ skin: P, frame: [20, 76, 10], brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 14, hair: H.iron, beard: 5, wear: mantle(INK.black, tunic(INK.stone)), hat: bowls(H.iron), over: both(wrinkles, parchment(INK.karling)) }),
  fulrad: person({ skin: P, frame: [21, 74, 12], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: H.grey, under: cross0, wear: habit(INK.black, INK.black), hat: shaved(H.grey, P), over: wrinkles }),
  isembard: person({ skin: INK.skin, frame: [21, 73, 13], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 12, hair: H.dark, beard: 1, under: bow, wear: pelt(INK.leaf, INK.hide), hat: both(bowls(H.dark), (p) => p.paint(limb(24, 28, 2, 72, 28, 2), INK.leaf, { tone: 0.8 })), over: scarred(30, 50) }),
  wallClimber: person({ skin: INK.skin, frame: [24, 74, 17], brow: 1.8, open: 4, thick: 5, mouth: 'shout', nose: 10, hair: H.red, wear: mailed, hat: both(brimmed({ metal: INK.iron, trim: INK.leather }), stache(H.red, 3)), over: axe }),
  theodericK: person({ skin: P, frame: [21, 75, 12], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: H.brown, beard: 3, under: spear, wear: mantle(INK.leaf), hat: brimmed({ trim: INK.leaf }), over: wrinkles }),
  adalgisK: person({ skin: P, frame: [19, 72, 9], brow: 2, open: 4, thick: 2, mouth: 'smile', nose: 13, hair: H.black, wear: mantle(INK.france, tunic(INK.snow)), hat: circlet(H.black, INK.water), over: key }),
  geilo: person({ skin: INK.skin, frame: [21, 73, 11], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: H.sand, under: horn, wear: mantle(INK.jin), hat: both(brimmed({ metal: INK.iron, plume: INK.sand }), stache(H.sand, 6)) }),
  audulf: person({ skin: P, frame: [23, 75, 15], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 11, hair: H.red, beard: 6, wear: mantle(INK.wei), hat: bowls(H.red), over: goblet }),
  geroldB: person({ skin: P, frame: [21, 74, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, hair: H.sand, beard: 1, under: banner(INK.karling), wear: mantle(INK.sea), hat: brimmed({ plume: INK.snow }) }),
  kingHunter: person({ skin: INK.skin, frame: [22, 76, 13], brow: 0.2, open: 3, thick: 5, mouth: 'smile', nose: 15, hair: H.iron, beard: 5, under: bow, wear: pelt(INK.bamboo, INK.leather), hat: shaggy(INK.leaf, INK.hide), over: both(wrinkles, horn) }),
  angilbert: person({ skin: P, frame: [19, 72, 9], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: H.brown, under: quill, wear: habit(INK.karling, INK.snow), hat: bowls(H.brown), over: tablet }),
  martinDeacon: person({ skin: INK.skin, frame: [20, 74, 10], brow: 0.4, open: 5, thick: 3, mouth: 'calm', nose: 13, hair: H.dark, chin: 6, under: staff, wear: habit(INK.leather, INK.hide), hat: shaved(H.dark, INK.skin) }),
  hessi: person({ skin: P, frame: [22, 76, 14], brow: 0, open: 3, thick: 4, mouth: 'calm', nose: 13, hair: H.grey, beard: 10, wear: pelt(INK.saxon, INK.hide), hat: flowing(H.grey, INK.bronze), over: both(wrinkles, seax) }),
  witzan: person({ skin: P, frame: [23, 73, 14], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 11, hair: H.brown, lip: 7, under: bow, wear: furs(INK.pompey, INK.leather), hat: both(hairs(H.brown), shaggy(INK.rome, INK.leather)) }),
  charlesYounger: person({ skin: P, frame: [21, 73, 12], brow: 1, open: 6, thick: 3, mouth: 'calm', nose: 13, hair: H.sand, under: sword, wear: mantle(), hat: both(circlet(H.sand, INK.water), stache(H.sand, 3)) }),
  hildebold: person({ skin: P, frame: [22, 74, 14], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, hair: H.iron, under: cross0, wear: habit(INK.rome, INK.snow), hat: mitred(INK.snow), over: wrinkles }),
  naimes: person({ skin: P, frame: [20, 74, 10], brow: -0.6, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: H.grey, beard: 20, wear: fur(INK.pompey, INK.snow), hat: circlet(H.grey, INK.leaf), over: both(wrinkles, staff) }),
  ogierD: person({ skin: P, frame: [25, 76, 17], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 11, hair: H.red, beard: 8, under: axe, wear: both(mailed, pelt(INK.iron, INK.snow)), hat: spangen({ metal: INK.iron, band: INK.denmark, nasal: true }) }),
  geoffreyAnjou: person({ skin: P, frame: [21, 73, 12], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: H.brown, under: banner(INK.rome), wear: mantle(INK.angevin), hat: both(brimmed({ trim: INK.angevin }), stache(H.brown, 2)) }),
  thierryD: person({ skin: P, frame: [17, 71, 8], brow: 1.4, open: 6, thick: 3, mouth: 'calm', nose: 10, hair: H.black, under: sword, wear: mailed, hat: bowls(H.black), over: scarred(60, 50) }),
  // ---- 아키텐과 작센
  hunald: person({ skin: INK.skin, frame: [20, 76, 10], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 15, hair: H.grey, beard: 7, under: sword, wear: mantle(INK.aquitaine, habit(INK.leather)), hat: circlet(H.grey, INK.rome), over: wrinkles }),
  eresKeeper: person({ skin: P, frame: [23, 74, 16], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 11, hair: H.sand, beard: 5, under: axe, wear: checked(INK.saxon, INK.sand), hat: flowing(H.sand, INK.iron) }),
  sigiKeeper: person({ skin: P, frame: [21, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'calm', nose: 13, hair: H.brown, beard: 9, under: throwing, wear: checked(INK.leather, INK.saxon), hat: boar({ hair: H.brown }), over: scarred(30, 50) }),
  saxonPriest: person({ skin: P, frame: [19, 76, 8], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 14, hair: H.grey, beard: 18, wear: linen(INK.cream), hat: both(flowing(H.grey), (p) => { for (const [x, y, t] of [[27, 27, -60], [34, 20, -40], [42, 16, -16], [54, 16, 16], [62, 20, 40], [69, 27, 60]]) p.paint(ellipse(x, y, 3.4, 7, t), INK.leaf, { tone: 0.8 }); }), over: both(wrinkles, pillarIdol) }),
  brunoA: person({ skin: P, frame: [24, 75, 15], brow: 0.8, open: 4, thick: 5, mouth: 'smile', nose: 12, hair: H.brown, beard: 6, wear: pelt(INK.rome, INK.leather), hat: suebian(H.brown, INK.saxon), over: goblet }),
  westChief: person({ skin: INK.skin, frame: [22, 74, 14], brow: 2.4, open: 4, thick: 4, mouth: 'shout', nose: 12, hair: H.red, beard: 7, under: spear, wear: pelt(INK.saxon, INK.stone), hat: flowing(H.red, INK.leather), over: scarred(58, 48) }),
  widukind: person({ skin: P, frame: [22, 75, 12], brow: 2, open: 5, thick: 4, mouth: 'calm', nose: 13, hair: H.black, beard: 4, under: sword, wear: pelt(INK.saxon, INK.black), hat: boar({ metal: INK.steel, hair: H.black }) }),
  abbio: person({ skin: P, frame: [23, 73, 15], brow: 1.4, open: 3, thick: 5, mouth: 'frown', nose: 11, hair: H.sand, beard: 11, under: throwing, wear: checked(INK.sea, INK.cream), hat: suebian(H.sand) }),
  nordChief: person({ skin: P, frame: [21, 76, 11], brow: 0.8, open: 3, thick: 4, mouth: 'calm', nose: 14, hair: H.grey, beard: 5, wear: furs(INK.sea, INK.hide), hat: both(hairs(H.grey), shaggy(INK.saxon, INK.stone)), over: both(wrinkles, seax) }),
  // ---- 랑고바르드
  adelchis: person({ skin: INK.skin, frame: [22, 72, 12], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 13, hair: H.black, beard: 2, under: sword, wear: cloak(null, INK.bronze, lamellae(INK.steel)), hat: circlet(H.black, INK.lombard) }),
  desiderius: person({ skin: INK.skin, frame: [22, 76, 13], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: H.grey, beard: 16, wear: cloak(INK.byzantium, INK.bronze), hat: plateCrown(H.grey, { gem: INK.lombard }), over: wrinkles }),
  wallWarden: person({ skin: INK.skin, frame: [23, 75, 15], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, hair: H.dark, beard: 12, wear: lamellae(INK.iron, INK.lombard), hat: spangen({ band: INK.lombard, plume: INK.lombard }), over: shieldB(INK.lombard) }),
  rotgaud: person({ skin: INK.skin, frame: [20, 74, 10], brow: 2.2, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: H.brown, beard: 8, under: spear, wear: cloak(INK.leaf, null, lamellae(INK.bronze)), hat: spangen({ metal: INK.bronze, band: INK.steel, cheeks: false }), over: scarred(60, 50) }),
  stabilinus: person({ skin: INK.skin, frame: [23, 77, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, hair: H.grey, beard: 13, under: spear, wear: lamellae(INK.iron), hat: spangen({ metal: INK.iron, band: INK.bronze }), over: both(wrinkles, key) }),
  // ---- 롤랑의 노래의 바빌론 군대
  baligant: person({ skin: INK.tan, frame: [22, 76, 12], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 14, hair: INK.snow, beard: 18, under: spear, wear: lamellae(INK.bronze, INK.saracen), hat: spires(INK.bronze, INK.snow), over: wrinkles }),
  malprime: person({ skin: INK.tan, frame: [21, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: H.black, beard: 0, under: scimitar, wear: cloak(null, INK.bronze, mail), hat: winds(INK.cream, { jewel: INK.saracen, cap: INK.steel }) }),
  canabeus: person({ skin: INK.tan, frame: [24, 75, 15], brow: 1.2, open: 3, thick: 5, mouth: 'frown', nose: 13, hair: H.iron, beard: 9, wear: lamellae(INK.iron, INK.bronze), hat: spires(INK.steel, INK.saracen), over: scimitar }),
  jangleu: person({ skin: INK.tan, frame: [19, 76, 9], brow: -0.6, open: 3, thick: 3, mouth: 'frown', nose: 15, hair: INK.snow, beard: 14, wear: cloak(INK.sea, null, linen(INK.cream)), hat: winds(INK.snow, { tail: true }), over: both(wrinkles, staff) }),
  // ---- 빌치와 아바르
  dragowit: person({ skin: P, frame: [23, 77, 14], brow: 0.8, open: 3, thick: 5, mouth: 'calm', nose: 13, hair: H.grey, beard: 15, wear: pelt(INK.wilzi, INK.leather), hat: bear(), over: both(wrinkles, staff) }),
  kagan: person({ skin: INK.tan, frame: [23, 72, 14], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 10, lip: 7, under: bow, wear: steppe(INK.byzantium, INK.snow), hat: coned({ metal: INK.bronze, plume: INK.snow, tie: INK.avar }) }),
  kampWarden: person({ skin: INK.tan, frame: [22, 74, 15], brow: 1.8, open: 3, thick: 4, mouth: 'shout', nose: 11, lip: 5, chin: 5, under: spear, wear: lamellae(INK.iron, INK.avar), hat: coned(), over: scarred(30, 50) }),
  // ---- 이야기의 사람들
  pippinShort: person({ skin: P, frame: [22, 71, 15], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: H.brown, under: sword, wear: mantle(INK.rome, tunic(INK.cream)), hat: both(plateCrown(H.brown), stache(H.brown, 8)) }),
  bertrada: person({ skin: P, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 12, lash: true, wear: gownL(INK.sea), hat: maiden(H.iron, INK.snow), over: wrinkles }),
  boyKarl: person({ skin: P, frame: [21, 69, 12], brow: 0.2, open: 7, thick: 2, mouth: 'smile', nose: 9, wear: tunic(INK.karling, INK.cream), hat: bowls(H.sand), over: (p) => p.paint(limb(82, 60, 2, 84, 100, 2.2), INK.leather, { tone: 0.7 }).paint(shape([[79, 60], [86, 60], [84, 24], [80, 24]], { round: 0.3 }), INK.leather, { tone: 1 }).paint(limb(75, 61, 1.8, 90, 60, 1.8), INK.leather, { tone: 0.4 }) }),
  carlomanK: person({ skin: P, frame: [19, 72, 9], brow: 1.8, open: 4, thick: 2, mouth: 'frown', nose: 12, hair: H.brown, wear: mantle(INK.saracen, tunic(INK.snow)), hat: plateCrown(H.brown, { gem: INK.saracen }) }),
  lupusV: person({ skin: INK.skin, frame: [20, 74, 10], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 15, hair: H.black, beard: 2, lip: 3, under: throwing, wear: mantle(INK.yellow, tunic(INK.rome)), hat: bowls(H.black) }),
  lombardBride: person({ skin: P, frame: [19, 71, 8], brow: -0.8, open: 6, thick: 2, mouth: 'frown', nose: 9, lash: true, wear: gownL(INK.lombard), hat: maiden(H.red, INK.cream), over: null }),
  jesterL: person({ skin: INK.skin, frame: [20, 74, 9], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 16, hair: H.dark, chin: 5, wear: checked(INK.lombard, INK.leaf), hat: foolscap, over: fiddle }),
  otker: person({ skin: P, frame: [22, 74, 12], brow: -0.8, open: 6, thick: 3, mouth: 'frown', nose: 12, hair: H.sand, wear: mantle(INK.wei, mailed, INK.steel), hat: both(flowing(H.sand), stache(H.sand, 6)) }),
  hadrian: person({ skin: INK.skin, frame: [21, 74, 11], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: H.iron, beard: 3, under: cross0, wear: pallium(INK.byzantium), hat: camelaucum, over: wrinkles }),
  ibnArabi: person({ skin: INK.tan, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: H.black, beard: 4, lip: 3, wear: cloak(INK.leaf, INK.bronze), hat: desert(INK.snow, INK.bronze), over: parchment(INK.leaf) }),
  clementI: person({ skin: P, frame: [21, 75, 11], brow: -0.4, open: 5, thick: 4, mouth: 'shout', nose: 13, hair: H.red, beard: 8, wear: habit(INK.sand, INK.leather), hat: (p) => { bald(H.red)(p); p.paint(curve([[41, 20], [44, 12], [50, 9], [55, 13], [56, 20], [49, 18]]), H.red, { tone: 0.6, detail: frizz }); }, over: book }),
  poorPupil: person({ skin: P, frame: [20, 68, 10], brow: -0.8, open: 7, thick: 2, mouth: 'smile', nose: 8, wear: both(tunic(INK.hide, INK.leather), (p) => p.paint(shape([[20, 88], [32, 86], [33, 97], [21, 99]]), INK.sand, { tone: 0.4 })), hat: bowls(H.brown), over: tablet }),
  hildegard: person({ skin: P, frame: [20, 71, 10], brow: -0.2, open: 5, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: gownL(INK.karling), hat: maiden(H.sand, INK.cream), over: flowers }),
  tassilo: person({ skin: P, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 14, hair: H.brown, beard: 3, wear: fur(INK.water, INK.snow), hat: circlet(H.brown, INK.snow), over: goblet }),
  fastrada: person({ skin: P, frame: [19, 73, 8], brow: 2, open: 4, thick: 2, mouth: 'calm', nose: 12, lash: true, wear: gownL(INK.rome, INK.black), hat: both(maiden(H.black), (p) => p.paint(shape([[25, 28], [25, 16], [33, 20], [40, 11], [48, 18], [56, 11], [63, 20], [71, 16], [71, 28], [48, 24]], { round: 0.2 }), INK.bronze, { tone: 1 }).paint(ellipse(48, 22, 2.6, 3), INK.rome, { tone: 1 })) }),
  hunchback: person({ skin: P, frame: [20, 72, 10], brow: -0.4, open: 5, thick: 3, mouth: 'calm', nose: 11, hair: H.sand, under: (p) => p.paint(ellipse(24, 78, 23, 18), INK.pompey, { tone: 0.2, detail: pleats }), wear: tunic(INK.pompey), hat: flowing(H.sand) }),
  fardulf: person({ skin: INK.skin, frame: [20, 75, 9], brow: -0.8, open: 6, thick: 3, mouth: 'shout', nose: 14, hair: H.dark, beard: 7, wear: habit(INK.hide, INK.lombard), hat: shaved(H.dark, INK.skin), over: (p) => p.paint(limb(82, 78, 2.6, 82, 102, 3.4), INK.cream, { tone: 0.8 }).paint(curve([[82, 54], [88, 66], [86, 76], [78, 76], [77, 66]]), INK.dawn, { tone: 2 }) }),
  alcuin: person({ skin: P, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: H.grey, beard: 6, under: quill, wear: habit(INK.sea, INK.snow), hat: shaved(H.grey, P), over: both(wrinkles, book) }),
  einhard: person({ skin: P, frame: [18, 69, 9], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 11, hair: H.brown, under: quill, wear: tunic(INK.leaf), hat: bowls(H.brown), over: parchment() }),
  leoPope: person({ skin: INK.skin, frame: [20, 73, 12], brow: -0.6, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: H.brown, under: cross0, wear: pallium(INK.rome), hat: camelaucum, over: scarred(58, 42) }),
  isaacEnvoy: person({ skin: INK.tan, frame: [20, 75, 9], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: H.dark, beard: 12, lip: 2, wear: cloak(INK.sand, null, linen(INK.water)), hat: envoyCap(INK.water, H.dark), over: bigTusk }),
  louisPious: person({ skin: P, frame: [20, 74, 11], brow: -0.8, open: 5, thick: 2, mouth: 'calm', nose: 14, hair: H.brown, beard: 2, lip: 2, wear: mantle(INK.byzantium, tunic(INK.snow)), hat: plateCrown(H.brown, { gem: INK.karling }), over: book }),
};
