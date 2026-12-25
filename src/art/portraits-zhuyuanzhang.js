import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both, jar, lamellae, topknot } from './portraits-belisarius.js';
import { bow, fan, pole } from './portraits-caocao.js';
import { iron, plate, scaled, strap, wand } from './portraits-gimyusin.js';
import { brim, person } from './portraits-goryeo.js';
import { axe, bowls, quill } from './portraits-jeanne.js';
import { braids, cap, deel, flaps, spike } from './portraits-mongol.js';
import { book, hairs, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { hairline, strands } from './portrait-parts.js';

// 주원장 편의 인물. 주원장의 우뚝한 이마뼈와 큰 턱(『명사』 태조 본기 ‘기골관정’), 화운의 검은 얼굴, 유기의 굽은 구레나룻(열전),
// 상우춘의 긴 팔, 진우인의 한쪽 눈 말고는 거의 모두 게임용 각색이다.
// 붉은 머릿수건은 홍건군의 이름에서, 날개관(익선관)과 둥근 용무늬 옷, 양 날개를 단 검은 관(오사모)은 명나라 초상화에서 떠올렸다.

const wide = [[6, 104], [10, 84], [31, 73], [65, 73], [86, 84], [90, 104]];
const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const weave = (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.9 : 0.5);

// ---- 머리에 쓴 것

// 이마를 두르고 옆에서 매듭지어 두 끝을 늘인 머릿수건
export const turban = (cloth = null, hair = INK.hair) => (p, team) => {
  p.paint(curve([[25, 42], [24, 26], [34, 12], [48, 8], [62, 12], [72, 26], [71, 42], [62, 31], [48, 28], [34, 31]]), hair, { tone: 0.3, detail: strands }).paint(ellipse(48, 5, 7, 7), hair, { tone: 0.6, detail: strands });
  p.paint(limb(42, 10, 1.8, 54, 10, 1.8), cloth ?? team, { tone: 0.9 });
  p.paint(curve([[70, 24], [80, 30], [86, 46], [92, 62], [84, 64], [78, 48], [70, 34]]), cloth ?? team, { tone: 0.2, detail: strands }).paint(curve([[70, 25], [84, 24], [96, 32], [98, 42], [88, 36], [72, 33]]), cloth ?? team, { tone: 0.7, detail: strands });
  p.paint(curve([[22, 34], [23, 22], [36, 16], [48, 15], [60, 16], [73, 22], [74, 34], [60, 29], [48, 28], [36, 29]]), cloth ?? team, { tone: 0.5, detail: folds }).paint(ellipse(72, 27, 4.4, 5), cloth ?? team, { tone: 1 });
};
// 머리를 통째로 싸맨 수건
export const wrapped = (cloth = null) => (p, team) => {
  p.paint(curve([[23, 40], [22, 24], [32, 8], [48, 2], [64, 8], [74, 24], [73, 40], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.4, detail: folds });
  p.paint(ellipse(48, 11, 7, 5), cloth ?? team, { tone: 0.9 }).paint(curve([[44, 10], [35, 1], [29, 7], [42, 14]]), cloth ?? team, { tone: 0.8 }).paint(curve([[52, 10], [61, 1], [67, 7], [54, 14]]), cloth ?? team, { tone: 0.6 });
  p.paint(limb(24, 33, 2.4, 72, 33, 2.4), cloth ?? team, { tone: 1 });
};
// 붉은 술을 단 높은 투구와 볼을 덮는 드림
export const crested = ({ metal = INK.steel, plume = null, trim = INK.bronze, wing = false } = {}) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 30, 38], [48 + side * 33, 64], [48 + side * 22, 76], [48 + side * 22, 52]]), team, { tone: side < 0 ? 0.3 : -0.2, detail: (x, y) => (Math.hypot((x % 7) - 3.5, (y % 7) - 3.5) < 1.6 ? 1.6 : -0.2) });
  if (wing) for (const side of [-1, 1]) for (const [k, tone] of [[2, 0], [1, 0.5], [0, 1]]) p.paint(curve([[48 + side * 22, 32], [48 + side * (33 + k * 2), 30 + k * 2], [48 + side * (42 + k), 17 + k * 7], [48 + side * (45 + k * 0.6), 3 + k * 9], [48 + side * (37 + k), 9 + k * 7], [48 + side * (30 + k), 14 + k * 4], [48 + side * 22, 20]]), trim, { tone, detail: (x, y) => (Math.floor(Math.abs(x - 48) * 0.8 + y * 0.5) % 6 === 0 ? -1 : 0.2) });
  p.paint(curve([[48, 5], [40, 8], [31, 17], [27, 14], [33, 5], [42, 1], [48, 0], [54, 1], [63, 5], [69, 14], [65, 17], [56, 8]]), plume ?? INK.rome, { tone: 0.8, detail: strands });
  p.paint(curve([[24, 34], [26, 22], [36, 13], [48, 9], [60, 13], [70, 22], [72, 34], [48, 29]]), metal, { tone: 0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 8 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[40, 13], [38, 6], [43, 2], [48, 5], [53, 2], [58, 6], [56, 13], [48, 10]]), plume ?? INK.rome, { tone: 1.1, detail: strands }).paint(ellipse(48, 2.6, 2.4, 2.6), trim, { tone: 1.3 }).paint(curve([[20, 36], [28, 29], [48, 26], [68, 29], [76, 36], [48, 33]]), trim, { tone: 0.8 }).paint(shape([[48, 14], [54, 21], [48, 28], [42, 21]], { round: 0.4 }), trim, { tone: 1.2 }).paint(ellipse(48, 21, 2.6, 3), INK.rome, { tone: 1.1 });
};
// 물결 모양 귀를 단 한나라(진우량)의 투구
export const wavy = ({ metal = INK.steel, plume = null, trim = INK.bronze } = {}) => (p, team) => {
  hairs(INK.hair)(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 32, 34], [48 + side * 40, 28], [48 + side * 38, 20], [48 + side * 33, 24], [48 + side * 28, 16], [48 + side * 22, 20]]), trim, { tone: side < 0 ? 0.9 : 0.5 });
  if (plume !== false) p.paint(curve([[46, 11], [44, 2], [54, 0], [68, 3], [79, 13], [82, 27], [73, 18], [60, 10]]), plume ?? team, { tone: 0.6, detail: strands });
  p.paint(curve([[24, 33], [26, 20], [36, 11], [48, 7], [60, 11], [70, 20], [72, 33], [48, 28]]), metal, { tone: 0.4 });
  p.paint(limb(24, 32, 3, 72, 32, 3), team, { tone: 0.6, detail: weave }).paint(limb(48, 7, 1.8, 48, 28, 2), trim, { tone: 0.9 }).paint(ellipse(48, 24, 4, 4.4), INK.water, { tone: 1.2 });
};
// 긴 꿩 깃을 꽂은 소주의 투구
export const pheasant = ({ metal = INK.bronze } = {}) => (p, team) => {
  hairs(INK.hair)(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 14], [48 + side * 24, 2], [48 + side * 38, 1], [48 + side * 47, 14], [48 + side * 47, 32], [48 + side * 41, 18], [48 + side * 34, 9], [48 + side * 27, 10], [48 + side * 20, 18]]), INK.sand, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(x * 0.9 + y * 0.6) % 6 === 0 ? -1.8 : 0.3) });
  p.paint(curve([[24, 33], [26, 20], [36, 11], [48, 7], [60, 11], [70, 20], [72, 33], [48, 28]]), metal, { tone: 0.4 }).paint(limb(23, 32, 3.2, 73, 32, 3.2), team, { tone: 0.8 }).paint(ellipse(48, 17, 4.4, 5), INK.rome, { tone: 1 });
};
// 양옆으로 날개를 뻗은 검은 비단 관
export const winged = (cloth = INK.black) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 20], [48 + side * 34, 13], [48 + side * 52, 13], [48 + side * 53, 21], [48 + side * 36, 24], [48 + side * 22, 25]]), cloth, { tone: 1.1, detail: weave });
  p.paint(curve([[32, 18], [33, 6], [48, 1], [63, 6], [64, 18]]), cloth, { tone: 0.8 });
  p.paint(curve([[24, 32], [25, 18], [36, 11], [48, 9], [60, 11], [71, 18], [72, 32], [48, 29]]), cloth, { tone: 1.2, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.1) % 9 === 0 ? -0.8 : 0.1) });
};
// 두 날개가 위로 솟은 황제의 관
export const imperial = (hair = INK.hair) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 15, 20], [48 + side * 19, 8], [48 + side * 26, 1], [48 + side * 32, 5], [48 + side * 31, 17], [48 + side * 22, 25]]), INK.black, { tone: side < 0 ? 1.3 : 0.9, detail: weave }).line(INK.bronze, 3, 48 + side * 19, 19, 48 + side * 27, 4, 1.2);
  p.paint(curve([[32, 19], [33, 7], [48, 1], [63, 7], [64, 19]]), INK.black, { tone: 0.9 }).paint(curve([[24, 32], [25, 21], [36, 15], [48, 13], [60, 15], [71, 21], [72, 32], [48, 29]]), INK.black, { tone: 1.3 });
  p.paint(limb(24, 31, 1.6, 72, 31, 1.6), INK.bronze, { tone: 1 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 6, 19], [48 + side * 13, 13], [48 + side * 21, 18], [48 + side * 17, 22], [48 + side * 13, 18], [48 + side * 9, 24]]), INK.yellow, { tone: 1 });
  p.paint(ellipse(48, 20, 4, 4.4), INK.rome, { tone: 1.2 }).paint(ellipse(48, 20, 1.6, 1.8), INK.snow, { tone: 1.2 });
};
// 네모난 선비의 두건
export const square = (cloth = INK.black) => (p) => {
  hairline(p, 34);
  p.paint(shape([[26, 31], [22, 7], [74, 7], [70, 31]], { round: 0.15 }), cloth, { tone: 0.8, detail: (x) => (Math.abs(x - 48) < 1 ? -1.2 : 0.1) }).paint(shape([[22, 7], [48, 1], [74, 7], [48, 13]], { round: 0.1 }), cloth, { tone: 1.4 }).paint(limb(26, 30, 2, 70, 30, 2), cloth, { tone: 1.4 });
};
// 뒤로 띠를 늘어뜨린 부드러운 두건
export const soft = (cloth = INK.black) => (p) => {
  hairline(p, 35);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 26], [48 + side * 32, 40], [48 + side * 34, 74], [48 + side * 27, 76], [48 + side * 25, 48]]), cloth, { tone: side < 0 ? 0.6 : 0.2, detail: strands });
  p.paint(curve([[24, 33], [24, 17], [33, 4], [48, 0], [63, 4], [72, 17], [72, 33], [48, 28]]), cloth, { tone: 0.7, detail: folds }).paint(limb(24, 31, 2, 72, 31, 2), cloth, { tone: 1.4 });
};
// 살을 엮은 삿갓
export const bamboo = (straw = INK.bamboo) => (p, team) => {
  hairs(INK.hair)(p);
  for (const side of [-1, 1]) p.line(team, 3, 48 + side * 24, 32, 48 + side * 9, 74, 2);
  p.paint(curve([[2, 33], [20, 18], [40, 2], [48, -4], [56, 2], [76, 18], [94, 33], [72, 37], [48, 38], [24, 37]], { round: 0.4 }), straw, { tone: 0.4, detail: (x, y) => (Math.abs(((Math.abs(x - 48) / Math.max(4, (y + 8) * 1.12)) * 7) % 1) < 0.16 ? -0.9 : Math.floor(y + Math.abs(x - 48) * 0.12) % 6 === 0 ? -0.5 : 0.3) }).paint(limb(24, 37, 1.6, 72, 37, 1.6), team, { tone: 0.9 });
};
// 두 갈래로 묶은 아이 머리
export const tufts = (tie = INK.rome) => (p) => {
  p.paint(curve([[24, 48], [23, 27], [33, 13], [48, 9], [63, 13], [73, 27], [72, 48], [68, 35], [59, 30], [48, 33], [37, 30], [28, 35]]), INK.hair, { tone: 0.4, detail: strands });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 20, 8, 9, 9), INK.hair, { tone: side < 0 ? 0.8 : 0.4, detail: strands }).paint(limb(48 + side * 14, 14, 2, 48 + side * 20, 18, 2), tie, { tone: 1 });
};
export const messy = (p) => {
  p.paint(curve([[22, 50], [19, 30], [28, 12], [36, 14], [44, 3], [52, 10], [62, 6], [66, 16], [76, 24], [75, 48], [69, 36], [61, 40], [55, 31], [46, 37], [39, 31], [31, 40], [27, 38]]), INK.hair, { tone: 0.3, detail: strands });
};
// 막 깎아 푸르스름한 머리
const shaven = (p, team, skin) => p.paint(curve([[27, 40], [27, 25], [35, 13], [48, 9], [61, 13], [69, 25], [69, 40], [62, 28], [48, 24], [34, 28]]), skin, { tone: -0.6, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 3 === 0 ? -0.7 : 0) });
// 얼굴을 덮지 않는 몽골의 투구와 모자
export const spiked = (metal, plume, fur = INK.hide) => (p) => spike(p, metal, plume, fur);
export const furry = (crown, fur = INK.hide, tie = INK.rome) => (p) => { braids(p, tie); flaps(p, crown, fur); };
export const capped = (crown, fur = INK.hide, knob = INK.rome) => (p) => { braids(p, INK.leather); cap(p, crown, fur, knob); };
export const brimmed = (crown, bead = INK.bronze) => (p) => { braids(p, INK.leather); brim(p, crown, bead); };
// 쪽 찐 머리. high면 높이 틀어 올린다
export const bun = ({ high = false, cloth = null, pin = INK.bronze, flower = null } = {}) => (p) => {
  p.paint(curve([[23, 52], [22, 28], [34, 12], [48, 8], [62, 12], [74, 28], [73, 52], [67, 37], [57, 27], [48, 24], [39, 27], [29, 37]]), INK.hair, { tone: 0.4, detail: strands });
  p.paint(high ? ellipse(48, 7, 14, 9) : ellipse(60, 7, 11, 9), INK.hair, { tone: 0.7, detail: (x, y) => (Math.floor(Math.hypot(x - 48, y) + Math.atan2(y, x - 48) * 2) % 5 === 0 ? -1 : 0.2) });
  if (cloth) p.paint(curve([[22, 34], [26, 17], [48, 10], [70, 17], [74, 34], [60, 23], [48, 20], [36, 23]]), cloth, { tone: 0.6, detail: folds });
  p.paint(limb(high ? 28 : 48, 13, 1.4, high ? 70 : 76, 4, 1.4), pin, { tone: 1.1 }).paint(ellipse(high ? 71 : 77, 4, 2.8, 2.8), pin, { tone: 1.3 });
  if (flower) { for (let k = 0; k < 5; k += 1) p.paint(ellipse(31 + Math.cos(k * 1.257) * 4, 14 + Math.sin(k * 1.257) * 4, 3, 3), flower, { tone: 0.9 }); p.paint(ellipse(31, 14, 2, 2), INK.yellow, { tone: 1 }); }
};

// ---- 옷

const cloth = (ink) => (p, team) => { p.paint(curve(wide), ink ?? team, { tone: 0.2, detail: pleats }); };
// 앞에서 겹쳐 여민 베옷
export const hemp = (ink = INK.sand, collar = INK.cream) => (p, team) => {
  cloth(ink)(p, team);
  p.paint(curve([[33, 73], [62, 104], [48, 104], [26, 77]]), collar ?? team, { tone: 0.5 }).paint(curve([[63, 73], [51, 89], [45, 83], [54, 73]]), collar ?? team, { tone: 0.3 });
};
export const patched = (ink = INK.stone) => (p, team) => {
  hemp(ink, INK.sand)(p, team);
  for (const [x, y, w, c] of [[20, 86, 9, INK.leather], [72, 92, 10, INK.sand], [64, 80, 6, INK.steel]]) { p.paint(shape([[x - w / 2, y], [x + w / 2, y - 1], [x + w / 2 + 1, y + w], [x - w / 2, y + w]], { round: 0.1 }), c, { tone: 0.2, detail: weave }); for (let k = 0; k < w; k += 3) p.dot(INK.cream, 3, x - w / 2 + k, y, 1, 1); }
};
// 승려의 잿빛 옷과 어깨에 두른 천
const monk = (ink = INK.stone, sash = INK.leather) => (p, team) => {
  hemp(ink, INK.snow)(p, team);
  p.paint(curve([[8, 104], [14, 84], [34, 73], [72, 104]]), sash, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.5) % 12 === 0 || Math.floor(y - x * 0.5 + 60) % 12 === 0 ? -1.3 : 0.2) });
};
export const beads = (p) => { for (let k = 0; k <= 12; k += 1) p.paint(ellipse(48 + Math.cos((k / 12) * Math.PI) * 17, 76 + Math.sin((k / 12) * Math.PI) * 21, 2.5, 2.5), INK.leather, { tone: 1.1 }); };
// 가슴과 어깨에 둥근 용무늬를 수놓은 옷
export const dragon = (ink = INK.yellow, thread = INK.bronze) => (p, team) => {
  p.paint(curve(wide), ink ?? team, { tone: 0.4, detail: pleats }).paint(curve([[33, 73], [48, 83], [63, 73], [60, 71], [48, 77], [36, 71]]), INK.snow, { tone: 0.8 }).paint(curve([[30, 75], [48, 88], [66, 75], [63, 73], [48, 83], [33, 73]]), INK.rome, { tone: 0.8 });
  for (const [x, y, r] of [[48, 98, 10], [15, 90, 7], [81, 90, 7]]) {
    p.paint(ellipse(x, y, r, r), INK.rome, { tone: 0.6 }).paint(ellipse(x, y, r - 1.6, r - 1.6), ink ?? team, { tone: 0.9 });
    p.line(thread, 1, x - r * 0.5, y - r * 0.4, x + r * 0.4, y - r * 0.5, 1.6).line(thread, 1, x + r * 0.4, y - r * 0.5, x + r * 0.1, y + r * 0.1, 1.6).line(thread, 1, x + r * 0.1, y + r * 0.1, x - r * 0.4, y + r * 0.4, 1.6).line(thread, 1, x - r * 0.4, y + r * 0.4, x + r * 0.5, y + r * 0.6, 1.6);
  }
};
// 벼슬아치의 둥근 깃 옷과 가슴의 새무늬 네모 판
export const officer = (ink, bird = INK.snow) => (p, team) => {
  round(ink)(p, team);
  p.paint(shape([[34, 86], [62, 86], [63, 104], [33, 104]], { round: 0.05 }), INK.bronze, { tone: 0.8 }).paint(shape([[36, 88], [60, 88], [61, 104], [35, 104]], { round: 0.05 }), INK.water, { tone: -0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.6) * 1.4) % 5 === 0 ? 1.4 : 0) });
  p.paint(curve([[40, 98], [46, 92], [50, 94], [58, 89], [54, 97], [50, 101], [44, 102]]), bird, { tone: 1 });
};
// 어깨에 짐승 얼굴을 단 갑옷과 목수건
export const maned = (metal = INK.steel, scarfInk = null) => (p, team) => {
  scaled(metal, INK.leather)(p, team);
  for (const side of [-1, 1]) {
    p.paint(ellipse(48 + side * 32, 84, 12, 11), INK.bronze, { tone: side < 0 ? 0.8 : 0.4 }).paint(ellipse(48 + side * 32, 90, 6, 3), INK.black, { tone: 0.6 });
    for (const dx of [-4, 4]) p.paint(ellipse(48 + side * 32 + dx, 82, 1.8, 1.8), INK.black);
    p.paint(shape([[48 + side * 32 - 3, 88], [48 + side * 32 - 1, 88], [48 + side * 32 - 2, 92]]), INK.snow).paint(shape([[48 + side * 32 + 1, 88], [48 + side * 32 + 3, 88], [48 + side * 32 + 2, 92]]), INK.snow);
  }
  p.paint(curve([[28, 74], [48, 80], [68, 74], [72, 80], [48, 92], [24, 80]]), scarfInk ?? team, { tone: 0.7, detail: folds });
};
export const quilted = (ink = null) => (p, team) => {
  p.paint(curve(wide), ink ?? team, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 9 === 0 || Math.floor(x - y + 120) % 9 === 0 ? -1.2 : Math.hypot(((x + y) % 9) - 4.5, ((x - y + 120) % 9) - 4.5) < 1.4 ? 1.4 : 0.2) });
  p.paint(curve([[30, 74], [48, 82], [66, 74], [70, 79], [48, 92], [26, 79]]), INK.leather, { tone: 0.6 });
};
const apron = (p) => { hemp(INK.water, INK.cream)(p); p.paint(shape([[32, 86], [64, 86], [70, 104], [26, 104]], { round: 0.15 }), INK.cream, { tone: 0.3 }); };
export const vest = (p, team, skin) => p.paint(curve(wide), skin, { tone: 0.3 }).paint(curve([[22, 104], [20, 80], [35, 73], [45, 90], [47, 104]]), INK.leather, { tone: 0.4, detail: folds }).paint(curve([[74, 104], [76, 80], [61, 73], [51, 90], [49, 104]]), INK.leather, { tone: 0.1, detail: folds });
export const coatY = (ink, trim = INK.bronze, collar = INK.hide) => (p) => deel(p, ink, trim, collar);

// ---- 손에 든 것

export const medicine = (p) => { bowls(p); };
const alms = (p) => p.paint(ellipse(80, 78, 12, 4), INK.black, { tone: 0.7 }).paint(curve([[68, 78], [92, 78], [89, 92], [80, 98], [71, 92]]), INK.horse, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.2) % 6 === 0 ? -0.9 : 0.2) }).line(INK.horse, 0, 74, 82, 78, 92, 1);
const cake = (p) => { p.paint(ellipse(78, 88, 12, 9), INK.sand, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.8 + y * 1.3) % 5 === 0 ? -0.9 : 0.2) }).paint(ellipse(78, 86, 7, 4.6), INK.leather, { tone: 0.8 }); for (const x of [72, 78, 84]) p.line(INK.snow, 3, x, 74, x + 2, 68, 1.6).line(INK.snow, 4, x + 2, 68, x, 61, 1.4); };
export const crossbow = (p) => p.paint(limb(74, 100, 2.4, 88, 40, 2.4), INK.leather, { tone: 0.8 }).paint(curve([[66, 52], [76, 40], [90, 38], [104, 50], [100, 53], [90, 44], [78, 46], [69, 56]]), INK.leather, { tone: 0.5 }).line(INK.cream, 3, 68, 54, 82, 66, 1).line(INK.cream, 3, 82, 66, 102, 51, 1);
const spade = (p) => p.paint(limb(84, 34, 2, 80, 104, 2), INK.leather, { tone: 0.7 }).paint(shape([[76, 8], [92, 8], [94, 28], [85, 38], [75, 28]], { round: 0.3 }), INK.iron, { tone: 0.8 });
export const staff = (p) => p.paint(limb(84, 2, 2.4, 80, 104, 2.6), INK.leather, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 17 === 0 ? -1.4 : 0.2) });
export const torch = (p) => p.paint(limb(84, 40, 2.4, 80, 102, 2.6), INK.leather, { tone: 0.5 }).paint(curve([[76, 40], [74, 26], [82, 20], [82, 6], [92, 18], [95, 32], [91, 42]]), INK.rome, { tone: 1 }).paint(curve([[80, 40], [79, 30], [85, 24], [90, 32], [88, 41]]), INK.yellow, { tone: 1.2 });
export const abacus = (p) => { p.paint(shape([[68, 78], [97, 74], [98, 98], [70, 102]], { round: 0.08 }), INK.leather, { tone: 0.6 }).paint(shape([[71, 80], [94, 77], [95, 95], [73, 98]], { round: 0.05 }), INK.black, { tone: 0.6 }); for (let k = 0; k < 5; k += 1) for (const y of [82, 88, 91, 94]) p.paint(ellipse(75 + k * 4.6, y - k * 0.5, 1.8, 1.4), INK.bamboo, { tone: 0.9 }); };
export const ledger = (p) => { p.paint(shape([[66, 80], [82, 76], [98, 80], [98, 100], [82, 96], [66, 100]], { round: 0.05 }), INK.cream, { tone: 0.7 }).line(INK.leather, 1, 82, 77, 82, 96, 1.4); for (let k = 0; k < 5; k += 1) p.line(INK.black, 1, 70 + k * 2.4, 83 - k * 0.5, 70 + k * 2.4, 95 - k * 0.5, 0.9).line(INK.black, 1, 85 + k * 2.4, 81 + k * 0.4, 85 + k * 2.4, 92 + k * 0.4, 0.9); };
export const letter = (p) => p.paint(shape([[72, 72], [90, 68], [94, 92], [77, 97]], { round: 0.05 }), INK.cream, { tone: 0.8 }).paint(shape([[79, 72], [85, 71], [89, 92], [83, 94]], { round: 0.05 }), INK.rome, { tone: 0.8 });
export const ropes = (p) => { for (const [a, b] of [[80, 90], [90, 100]]) p.paint(limb(12, a, 2.4, 84, b, 2.4), INK.sand, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.4 : 0.2) }); };
const patch = (p) => p.paint(ellipse(58, 47, 6, 5), INK.black, { tone: 1 }).line(INK.black, 3, 28, 34, 56, 45, 1.6).line(INK.black, 3, 62, 45, 70, 38, 1.6);
const salt = (p) => p.paint(curve([[66, 104], [68, 88], [76, 80], [90, 80], [98, 90], [99, 104]]), INK.cream, { tone: 0.2, detail: weave }).paint(ellipse(83, 81, 9, 5), INK.snow, { tone: 1.2 }).paint(limb(72, 85, 1.6, 95, 85, 1.6), INK.leather, { tone: 0.6 });
export const tears = (p) => { for (const [x, y] of [[38, 56], [59, 57]]) p.paint(ellipse(x, y, 1.6, 3), INK.water, { tone: 1.3 }); };
export const lanternS = (p) => p.paint(limb(84, 54, 1.2, 84, 66, 1.2), INK.leather, { tone: 0.8 }).paint(ellipse(84, 80, 11, 13), INK.yellow, { tone: 1, detail: (x) => (Math.floor(Math.abs(x - 84)) % 4 === 0 ? -0.8 : 0.5) }).paint(limb(77, 67, 2, 91, 67, 2), INK.rome, { tone: 0.8 }).paint(limb(77, 93, 2, 91, 93, 2), INK.rome, { tone: 0.8 });
const clothBolt = (p) => p.paint(shape([[68, 84], [92, 72], [99, 84], [76, 98]], { round: 0.3 }), INK.water, { tone: 0.5, detail: folds }).paint(ellipse(72, 91, 5, 7), INK.water, { tone: 1.1 }).paint(ellipse(72, 91, 2.4, 3.4), INK.water, { tone: -0.6 });
const kite = (p) => p.paint(shape([[82, 50], [94, 66], [82, 86], [70, 66]], { round: 0.05 }), INK.rome, { tone: 0.8 }).line(INK.cream, 3, 82, 50, 82, 86, 1).line(INK.cream, 3, 70, 66, 94, 66, 1).line(INK.cream, 3, 82, 86, 78, 102, 1.2);
export const halberd = (p) => p.paint(limb(84, 14, 2, 80, 104, 2), INK.leather, { tone: 0.6 }).paint(shape([[85, -6], [90, 8], [85, 20], [80, 8]], { round: 0.6 }), INK.steel, { tone: 0.8 }).paint(curve([[88, 14], [98, 10], [97, 32], [88, 28], [91, 20]]), INK.steel, { tone: 0.6 });
export const flag = (ink) => (p, team) => p.paint(limb(86, -4, 1.8, 82, 104, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, 0], [58, 4], [64, 14], [57, 26], [84, 24]], { round: 0.1 }), ink ?? team, { tone: 0.7, detail: folds });

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, Y = INK.yuan;
const grey = { hair: INK.iron }, white = { hair: INK.silver };
const steppe = { skin: T, frame: [22, 73, 14], nose: 11 };

export const ZHUYUANZHANG = {
  // 우두머리와 그 식구
  zhuyuanzhang: person({ skin: T, frame: [21, 79, 13], brow: 1.5, open: 4, thick: 4, mouth: 'calm', nose: 14, chin: 6, lip: 5, wear: maned(G, INK.ming), hat: crested({ metal: G, wing: true, trim: INK.yellow }), over: sword }),
  boyZhongba: person({ skin: T, frame: [20, 75, 12], brow: -0.4, open: 6, thick: 3, mouth: 'frown', nose: 11, wear: patched(INK.sand), hat: messy, over: tears }),
  guozixing: person({ skin: T, frame: [22, 74, 12], brow: 2, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 8, lip: 7, ...grey, wear: maned(I), hat: turban(), over: axe }),
  mashi: person({ skin: F, frame: [20, 72, 11], brow: 0.2, open: 5, mouth: 'smile', nose: 10, lash: true, wear: hemp(INK.ming, INK.cream), hat: bun({ cloth: INK.leaf }), over: cake }),
  zhubiao: person({ skin: F, frame: [20, 73, 11], brow: -0.2, open: 4, mouth: 'smile', nose: 11, lip: 3, chin: 3, wear: dragon(INK.rome, G), hat: winged(), over: ledger }),
  zhuyunwen: person({ skin: F, frame: [19, 71, 10], brow: -0.6, open: 5, mouth: 'calm', nose: 9, wear: dragon(INK.water, INK.bronze), hat: winged(), over: medicine }),
  // 고향과 절
  liujizu: person({ skin: T, frame: [20, 75, 10], brow: -0.4, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: 8, lip: 6, ...grey, wear: hemp(INK.leather, INK.sand), hat: turban(INK.cream, INK.iron), over: spade }),
  haoElder: person({ skin: T, frame: [19, 75, 9], brow: -0.6, open: 3, mouth: 'smile', nose: 13, chin: 13, lip: 7, ...white, wear: hemp(INK.sand, INK.snow), hat: both(topknot(INK.silver), wrinkles), over: staff }),
  templeAbbot: person({ skin: F, frame: [22, 74, 14], brow: 0.4, open: 3, thick: 4, mouth: 'frown', nose: 12, ...white, wear: both(monk(INK.jin, R), beads), hat: shaven }),
  gateGuard: person({ skin: T, frame: [23, 73, 15], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 2, wear: quilted(), hat: turban(), over: spear }),
  // 함께한 장수들
  tanghe: person({ skin: T, frame: [22, 76, 12], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, wear: maned(S), hat: turban(), over: jar }),
  zhoudexing: person({ skin: T, frame: [23, 74, 14], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 11, beard: 3, lip: 3, under: pole, wear: plate(L), hat: turban() }),
  feiju: person({ skin: T, frame: [20, 74, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, wear: scaled(I, INK.ming), hat: turban(), over: scarred(60, 54) }),
  pengda: person({ skin: INK.jujube, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 8, lip: 5, wear: plate(I), hat: wrapped(), over: axe }),
  xuda: person({ skin: F, frame: [21, 77, 11], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: maned(S), hat: crested(), over: scroll }),
  huayun: person({ skin: U, frame: [23, 74, 14], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 3, wear: maned(I), hat: crested({ metal: I, trim: S }), over: sword }),
  fengguoyong: person({ skin: F, frame: [19, 74, 10], brow: 0.6, open: 4, mouth: 'calm', nose: 13, chin: 5, lip: 4, wear: scaled(S, INK.ming), hat: soft(INK.black), over: scroll }),
  fengsheng: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 4, chin: 3, wear: maned(G), hat: crested({ metal: G, trim: S, plume: INK.black }), over: halberd }),
  lishanchang: person({ skin: F, frame: [20, 76, 10], brow: 0, open: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, ...grey, wear: officer(INK.ming), hat: winged(), over: abacus }),
  gengzaicheng: person({ skin: T, frame: [21, 73, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 1, lip: 3, under: pole, wear: scaled(S, L), hat: strap(S) }),
  zhaodesheng: person({ skin: INK.jujube, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 5, wear: maned(L), hat: iron(I, INK.ming, G), over: spear }),
  dengyu: person({ skin: F, frame: [20, 72, 11], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: mirror(S), hat: crested({ metal: S, plume: W }), over: flag(INK.ming) }),
  changyuchun: person({ skin: T, frame: [23, 76, 14], brow: 2.4, open: 5, thick: 5, mouth: 'smile', nose: 12, beard: 2, lip: 4, under: bow, wear: maned(I, INK.ming), hat: crested({ metal: S, plume: INK.ming, trim: G }) }),
  liaoyongan: person({ skin: T, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: quilted(A), hat: turban(INK.cream), over: oar }),
  liaoyongzhong: person({ skin: T, frame: [20, 72, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: scaled(S, A), hat: turban(), over: torch }),
  yutonghai: person({ skin: T, frame: [22, 75, 12], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 3, wear: lamellae(S), hat: bamboo(), over: oar }),
  zhangdesheng: person({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, lip: 5, wear: plate(A), hat: strap(I), over: halberd }),
  taoan: person({ skin: F, frame: [19, 75, 9], brow: -0.4, open: 3, mouth: 'smile', nose: 13, chin: 9, lip: 5, wear: hemp(INK.leaf, W), hat: square(), over: jar }),
  hudahai: person({ skin: U, frame: [24, 75, 16], brow: 0.6, open: 4, thick: 5, mouth: 'calm', nose: 13, beard: 6, lip: 5, wear: maned(I), hat: iron(I, INK.ming, S), over: axe }),
  hudeji: person({ skin: T, frame: [20, 72, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 10, under: bow, wear: scaled(L, INK.ming), hat: turban() }),
  guoying: person({ skin: F, frame: [21, 73, 12], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 11, lip: 2, wear: mirror(G), hat: crested({ metal: G, plume: INK.ming }), over: spear }),
  liuji: person({ skin: F, frame: [19, 77, 9], brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 8, chin: 9, lip: 7, wear: hemp(INK.night, W), hat: soft(B), over: fan }),
  fuyoude: person({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 4, lip: 5, wear: maned(S, INK.water), hat: crested({ metal: I, plume: W }), over: scarred(36, 55) }),
  dingpulang: person({ skin: T, frame: [22, 74, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 3, lip: 3, wear: plate(I), hat: wavy(), over: halberd }),
  hancheng: person({ skin: F, frame: [21, 76, 12], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 4, chin: 4, wear: maned(G, INK.yellow), hat: turban(), over: sword }),
  miaodaheng: person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 5, lip: 4, under: pole, wear: quilted(INK.leaf), hat: turban(INK.leaf) }),
  zhuliangzu: person({ skin: INK.jujube, frame: [24, 74, 15], brow: 2.2, open: 5, thick: 5, mouth: 'smile', nose: 12, beard: 4, lip: 4, wear: maned(I, INK.yuan), hat: iron(S, INK.yuan, G), over: spear }),
  kangmaocai: person({ skin: F, frame: [20, 75, 10], brow: 0.2, open: 4, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: scaled(S, A), hat: strap(S, INK.ming), over: letter }),
  zhusheng: person({ skin: F, frame: [18, 76, 8], brow: -0.4, open: 3, mouth: 'smile', nose: 14, chin: 15, lip: 8, ...white, wear: hemp(INK.stone, W), hat: both(soft(INK.leather), wrinkles), over: book }),
  songlian: person({ skin: F, frame: [19, 75, 9], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 10, lip: 6, ...grey, wear: officer(A), hat: winged(), over: brush }),
  zhangziming: person({ skin: T, frame: [19, 73, 10], brow: 1.4, open: 6, thick: 3, mouth: 'shout', nose: 11, wear: both(hemp(INK.leather, INK.cream), ropes), hat: turban() }),
  huweiyong: person({ skin: F, frame: [19, 73, 9], brow: 1.8, open: 3, mouth: 'smile', nose: 13, chin: 4, lip: 3, wear: officer(INK.ming), hat: winged(), over: quill }),
  lanyu: person({ skin: INK.jujube, frame: [23, 76, 14], brow: 2.4, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 3, lip: 5, wear: maned(G), hat: crested({ metal: S, plume: INK.ming, trim: G }), over: halberd }),
  // 홍건군의 다른 사람들
  sundeya: person({ skin: T, frame: [24, 73, 16], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 5, lip: 4, wear: hemp(INK.leather, INK.redturban), hat: turban(), over: sword }),
  xushouhui: person({ skin: F, frame: [23, 76, 14], brow: -0.6, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 6, lip: 5, wear: dragon(INK.redturban, G), hat: wrapped(), over: clothBolt }),
  hanliner: person({ skin: F, frame: [19, 71, 10], brow: -1, open: 5, mouth: 'frown', nose: 9, wear: dragon(INK.redturban, G), hat: imperial() }),
  lupaizhai: person({ skin: T, frame: [23, 73, 15], brow: -1, open: 6, thick: 4, mouth: 'shout', nose: 11, beard: 3, lip: 3, wear: both(vest, ropes), hat: wrapped(INK.leaf) }),
  // 원나라
  jialu: person({ skin: F, frame: [20, 75, 10], brow: 0.8, open: 3, mouth: 'frown', nose: 13, chin: 9, lip: 6, ...grey, wear: coatY(Y, G), hat: brimmed(Y), over: spade }),
  zhangzhiyuan: person({ skin: T, frame: [21, 75, 12], brow: 0.4, open: 3, mouth: 'frown', nose: 13, chin: 7, lip: 6, ...grey, wear: scaled(L, H), hat: iron(I, Y, G), over: bow }),
  chuKeeper: person({ ...steppe, brow: 1.6, open: 4, thick: 4, mouth: 'shout', beard: 2, under: pole, wear: scaled(I, H), hat: spiked(I, Y) }),
  tuotuoVan: person({ ...steppe, frame: [23, 74, 15], brow: 2, open: 3, thick: 4, mouth: 'frown', beard: 4, lip: 5, under: bow, wear: scaled(S, INK.hide), hat: spiked(S, W) }),
  tujian: person({ skin: F, frame: [22, 72, 14], brow: 1, open: 3, mouth: 'smile', nose: 10, lip: 5, wear: coatY(R, G, W), hat: capped(R, W, INK.water) }),
  banzhuma: person({ ...steppe, brow: 1.2, open: 3, thick: 3, mouth: 'calm', chin: 6, lip: 6, wear: scaled(G, H), hat: furry(Y), over: wand }),
  chenyexian: person({ skin: T, frame: [19, 75, 9], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 5, lip: 4, wear: maned(I, Y), hat: iron(I, B, Y), over: sword }),
  manzihaiya: person({ ...steppe, frame: [23, 75, 15], brow: 1.4, open: 3, thick: 3, mouth: 'frown', beard: 6, lip: 7, wear: coatY(A, G), hat: brimmed(B, INK.water), over: oar }),
  caishiKeeper: person({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 3, wear: quilted(Y), hat: strap(I, Y), over: crossbow }),
  chenzhaoxian: person({ skin: T, frame: [21, 72, 12], brow: 1.6, open: 5, thick: 4, mouth: 'frown', nose: 11, wear: maned(S, Y), hat: strap(S, R), over: halberd }),
  fushou: person({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 12, chin: 11, lip: 7, ...grey, wear: coatY(INK.rome, G, W), hat: capped(B, W, G), over: scroll }),
  yangzhongying: person({ skin: T, frame: [22, 74, 12], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 3, lip: 4, under: pole, wear: plate(I), hat: iron(I, Y, S) }),
  biebuhua: person({ ...steppe, skin: F, brow: 0.4, open: 3, mouth: 'frown', lip: 6, wear: coatY(Y, W), hat: brimmed(INK.cream, R), over: scroll }),
  simohousun: person({ skin: F, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 4, chin: 3, wear: scaled(S, W), hat: spiked(G, R), over: sword }),
  jimizhang: person({ skin: T, frame: [22, 73, 13], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 2, wear: quilted(INK.leaf), hat: furry(L), over: torch }),
  // 진우량의 한
  chenyouliang: person({ skin: T, frame: [21, 77, 12], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 2, chin: 5, lip: 5, wear: dragon(INK.chenhan, INK.yellow), hat: imperial(), over: sword }),
  zhangdingbian: person({ skin: INK.jujube, frame: [23, 76, 14], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 13, beard: 9, lip: 6, wear: maned(S), hat: wavy({ metal: S }), over: halberd }),
  zhangzhixiong: person({ skin: T, frame: [18, 78, 8], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, lip: 4, wear: quilted(), hat: wrapped(), over: both(ropes, scarred(38, 55)) }),
  chenyouren: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, lip: 4, wear: maned(G), hat: wavy({ metal: G, trim: S }), over: patch }),
  chenyougui: person({ skin: T, frame: [20, 72, 11], brow: 1.4, open: 5, thick: 3, mouth: 'frown', nose: 11, wear: scaled(S, INK.chenhan), hat: wavy({ metal: S, plume: W }), over: spear }),
  zhangbixian: person({ skin: T, frame: [24, 74, 16], brow: 2.8, open: 6, thick: 5, mouth: 'shout', nose: 12, beard: 6, lip: 4, wear: plate(I), hat: wavy({ metal: I, plume: R }), over: axe }),
  chentongqian: person({ skin: T, frame: [21, 73, 12], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 11, lip: 2, wear: maned(L), hat: wrapped(), over: spear }),
  chenliBoy: person({ skin: F, frame: [22, 69, 14], brow: -1.2, open: 7, mouth: 'frown', nose: 7, wear: dragon(INK.chenhan, INK.yellow), hat: tufts(INK.yellow), over: tears }),
  // 장사성의 오
  zhangshicheng: person({ skin: F, frame: [23, 75, 14], brow: 0.2, open: 3, thick: 3, mouth: 'calm', nose: 12, chin: 6, lip: 5, wear: dragon(INK.zhangwu, INK.bronze), hat: imperial(), over: salt }),
  liushiZ: person({ skin: F, frame: [20, 72, 10], brow: 0.4, open: 5, mouth: 'calm', nose: 10, lash: true, wear: hemp(INK.zhangwu, INK.rome), hat: bun({ high: true, flower: R }), over: lanternS }),
  luzhen: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 4, wear: maned(G), hat: pheasant(), over: spear }),
  zuojunbi: person({ skin: T, frame: [21, 74, 12], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 4, under: bow, wear: scaled(L, INK.zhangwu), hat: bamboo() }),
};
