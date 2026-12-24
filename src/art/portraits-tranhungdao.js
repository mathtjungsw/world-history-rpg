import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { robe, strands } from './portrait-parts.js';
import { axe, quill } from './portraits-jeanne.js';
import { bald, both, furs, jar, lamellae, linen, shaggy, shieldB, topknot, whip } from './portraits-belisarius.js';
import { bare, bow, fan, pole } from './portraits-caocao.js';
import { iron, jacket, plate, scaled, shorn, strap, wand } from './portraits-gimyusin.js';
import { black, quiver } from './portraits-gwanggaeto.js';
import { bokdu } from './portraits-goryeo.js';
import { braids, cap, deel, flaps, spike } from './portraits-mongol.js';
import { hairs, scarred, scimitar, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';

// 쩐흥다오 편의 인물. 쇠를 뽑은 나무 지팡이, 바구니, 귤, 숯장수의 풀 삿갓처럼 『대월사기전서』와 전하는 이야기에 나오는 물건 말고는 모두 게임용 각색이다.
// 연꽃잎 투구와 대나무 삿갓, 짧게 자른 머리와 먹으로 새긴 글자는 쩐 왕조의 풍속을 적은 글에서 떠올렸다.

const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];
const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const weave = (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -1 : 0.6);

// ---- 투구와 모자

// 연꽃잎을 두른 둥근 투구. 볼을 가리는 비늘 드림과 구름 모양 귀
const lotus = ({ metal = INK.bronze, petal = metal, band = null, gem = INK.rome, plume = null } = {}) => (p, team) => {
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 20, 31], [48 + side * 30, 40], [48 + side * 31, 66], [48 + side * 21, 75], [48 + side * 22, 52]]), band ?? team, { tone: side < 0 ? 0.2 : -0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : (Math.floor(x) + Math.floor(y / 5) * 2) % 5 === 0 ? -0.7 : 0.2) });
    p.paint(curve([[48 + side * 22, 32], [48 + side * 34, 28], [48 + side * 38, 18], [48 + side * 32, 20], [48 + side * 30, 12], [48 + side * 24, 22]]), metal, { tone: 0.8 });
  }
  if (plume) p.paint(curve([[48, 0], [42, -14], [48, -24], [58, -20], [66, -10], [58, -12], [52, -4]]), plume, { tone: 0.7, detail: strands });
  p.paint(curve([[23, 34], [25, 18], [35, 6], [48, 0], [61, 6], [71, 18], [73, 34], [48, 30]]), metal, { tone: 0.2 });
  for (const [x, w, top] of [[28, 6, 14], [68, 6, 14], [37, 7.5, 9], [59, 7.5, 9], [48, 8.5, 5]]) p.paint(curve([[x - w, 32], [x - w * 0.9, 21], [x, top], [x + w * 0.9, 21], [x + w, 32]]), petal, { tone: 0.8, detail: (px, py) => (Math.abs(px - x) < 0.8 && py < 28 ? -1.1 : 0.1) });
  p.paint(limb(23, 33, 3, 73, 33, 3), band ?? team, { tone: 0.7 }).paint(ellipse(48, -1, 3.4, 5), gem, { tone: 1 }).paint(ellipse(48, 32, 3.6, 4), gem, { tone: 1 });
};
// 살을 엮은 넓은 대나무 삿갓
const hat = (cord = null, straw = INK.bamboo) => (p, team) => {
  hairs(INK.hair)(p);
  for (const side of [-1, 1]) p.line(cord ?? team, 3, 48 + side * 24, 34, 48 + side * 10, 74, 2);
  p.paint(curve([[2, 33], [20, 18], [40, 0], [48, -6], [56, 0], [76, 18], [94, 33], [72, 37], [48, 38], [24, 37]], { round: 0.4 }), straw, { tone: 0.4, detail: (x, y) => { const r = (y + 8) / 41; return Math.abs((Math.abs(x - 48) / Math.max(4, r * 46) * 7) % 1) < 0.16 ? -0.9 : Math.floor(y + Math.abs(x - 48) * 0.12) % 6 === 0 ? -0.7 : 0.4; } });
  p.paint(limb(4, 33, 1.3, 48, 38, 1.3), INK.leather, { tone: 0.6 }).paint(limb(48, 38, 1.3, 92, 33, 1.3), INK.leather, { tone: 0.6 });
};
// 이마에 감은 머릿수건. 두 끝이 옆으로 솟는다.
const wrap = (cloth, hair = INK.hair) => (p, team) => {
  p.paint(curve([[25, 40], [24, 26], [34, 13], [48, 9], [62, 13], [72, 26], [71, 40], [62, 30], [48, 27], [34, 30]]), hair, { tone: 0.3, detail: strands }).paint(ellipse(48, 7, 6, 6), hair, { tone: 0.6 });
  for (const [x, y] of [[84, 14], [86, 26]]) p.paint(curve([[70, 27], [x - 4, y - 2], [x + 3, y + 1], [x, y + 6], [71, 32]]), cloth ?? team, { tone: 0.8 });
  p.paint(limb(24, 30, 4, 72, 30, 4), cloth ?? team, { tone: 0.5, detail: folds });
};
// 귀를 덮지 않는 짧은 머리
const crop = (hair = INK.hair) => (p) => p.paint(curve([[25, 44], [23, 28], [31, 14], [48, 8], [65, 14], [73, 28], [71, 44], [67, 32], [58, 27], [46, 30], [34, 28], [29, 34]]), hair, { tone: 0.3, detail: strands });
// 구슬을 늘어뜨린 임금의 관
const crown = (p, team) => {
  bare(INK.hair)(p);
  p.paint(shape([[28, 4], [68, 4], [70, 30], [26, 30]], { round: 0.4 }), team, { tone: 0.3 }).paint(limb(26, 28, 3, 70, 28, 3), INK.bronze, { tone: 1 });
  for (const x of [34, 41, 48, 55, 62]) p.paint(shape([[x - 3, 26], [x, x === 48 ? 6 : 12], [x + 3, 26]], { round: 0.4 }), INK.bronze, { tone: 1.1 });
  p.paint(shape([[16, -2], [80, -2], [76, 6], [20, 6]], { round: 0.2 }), INK.black, { tone: 1 }).paint(ellipse(48, 17, 3, 4), INK.rome, { tone: 1 });
  for (const side of [-1, 1]) for (let y = 9; y < 60; y += 5) p.paint(ellipse(48 + side * 29, y, 1.7, 2), y % 2 ? INK.snow : INK.bronze, { tone: 1 });
};
// 높이 틀어 올려 금비녀와 꽃을 꽂은 여인의 머리
const bun = ({ hair = INK.hair, flower = INK.snow, gold = INK.bronze } = {}) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 8, 14], [48 + side * 24, 22], [48 + side * 27, 48], [48 + side * 23, 66], [48 + side * 19, 48], [48 + side * 14, 28]]), hair, { tone: side < 0 ? 0.5 : 0.1, detail: strands });
  p.paint(curve([[26, 32], [30, 16], [48, 10], [66, 16], [70, 32], [58, 23], [48, 26], [38, 23]]), hair, { tone: 0.4, detail: strands });
  p.paint(ellipse(48, 0, 14, 12), hair, { tone: 0.6, detail: (x, y) => (Math.floor(Math.hypot(x - 48, y) + Math.atan2(y, x - 48) * 2) % 5 === 0 ? -1 : 0.2) });
  if (gold) p.paint(limb(28, 6, 1.4, 70, -4, 1.4), gold, { tone: 1 }).paint(ellipse(71, -4, 3, 3), gold, { tone: 1.2 });
  if (flower) for (let k = 0; k < 5; k += 1) p.paint(ellipse(33 + Math.cos(k * 1.257) * 4, 12 + Math.sin(k * 1.257) * 4, 3, 3), flower, { tone: 0.9 });
  if (flower) p.paint(ellipse(33, 12, 2, 2), INK.yellow, { tone: 1 });
};
const furry = (crownInk, fur = INK.hide, tie = INK.rome) => (p) => { braids(p, tie); flaps(p, crownInk, fur); };
const capped = (crownInk, fur = INK.hide, knob = INK.rome) => (p) => { braids(p, INK.leather); cap(p, crownInk, fur, knob); };
const spiked = (metal, plume, fur = INK.hide) => (p) => spike(p, metal, plume, fur);

// ---- 옷과 갑옷

// 가슴에 둥근 거울 쇠를 달고 연꽃잎 어깨를 두른 갑옷
const lotusMail = (metal = INK.bronze, cloth = null) => (p, team) => {
  scaled(metal, cloth ?? team)(p, team);
  for (const side of [-1, 1]) for (const [k, tone] of [[2, -0.1], [1, 0.3], [0, 0.8]]) p.paint(curve([[48 + side * (20 + k * 2), 76 + k * 5], [48 + side * (34 + k * 2), 76 + k * 6], [48 + side * (42 + k), 86 + k * 6], [48 + side * (30 + k * 2), 90 + k * 5]]), cloth ?? team, { tone });
  p.paint(ellipse(48, 92, 9, 9), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 92, 6, 6), metal, { tone: 1.2 });
};
// 소매 없는 조끼와 맨팔. 팔에는 먹으로 글자를 새겼다.
const vest = (skin, cloth, ink = true) => (p) => {
  p.paint(curve(chest), skin, { tone: 0.3 }).paint(curve([[24, 104], [22, 80], [36, 73], [46, 90], [48, 104]]), cloth, { tone: 0.4, detail: folds }).paint(curve([[72, 104], [74, 80], [60, 73], [50, 90], [48, 104]]), cloth, { tone: 0.1, detail: folds });
  if (ink) for (const [x, y] of [[15, 88], [15, 96], [81, 88]]) p.line(INK.night, 2, x - 4, y, x + 3, y - 1, 1.2).line(INK.night, 2, x, y - 3, x - 1, y + 4, 1.2);
};
const saffron = (cloth = INK.jin) => (p) => { p.paint(curve(chest), INK.tan, { tone: 0.3 }).paint(curve([[8, 104], [12, 84], [34, 73], [60, 88], [82, 104]]), cloth, { tone: 0.4, detail: folds }).paint(limb(34, 74, 2, 80, 100, 2), cloth, { tone: 1 }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(34 + k * 3.5, 78 + Math.sin((k / 8) * Math.PI) * 14, 2.4, 2.4), INK.leather, { tone: 0.9 }); };
const coat = (cloth, trim = INK.bronze, collar = INK.hide) => (p) => deel(p, cloth, trim, collar);
const lapels = (cloth, trim) => (p, team) => { robe(p, cloth ?? team); p.paint(curve([[34, 73], [48, 92], [62, 73], [68, 76], [50, 104], [44, 104], [28, 76]]), trim, { tone: 0.6 }); };

// ---- 손에 든 것

// 끝의 쇠를 뽑은 나무 지팡이
const staff = (p, team) => p.paint(limb(84, 0, 2.6, 80, 104, 2.8), INK.leather, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 17 === 0 ? -1.4 : 0.2) }).paint(ellipse(84, 0, 4, 4), INK.leather, { tone: 1.1 }).paint(limb(80, 44, 2.8, 86, 43, 2.8), team, { tone: 0.8 }).paint(curve([[84, 44], [94, 50], [92, 66], [88, 56]]), team, { tone: 0.4 });
const basket = (p) => p.paint(curve([[70, 78], [98, 74], [96, 102], [72, 104]]), INK.bamboo, { tone: 0.5, detail: weave }).paint(limb(68, 78, 2.4, 99, 74, 2.4), INK.bamboo, { tone: 1 }).line(INK.bamboo, 4, 74, 76, 68, 60, 1.6).line(INK.bamboo, 4, 86, 74, 90, 58, 1.6);
const orange = (p) => { p.paint(ellipse(82, 84, 9, 8), INK.jochi, { tone: 0.9 }).paint(curve([[82, 76], [90, 70], [94, 73], [86, 78]]), INK.leaf, { tone: 0.9 }); for (const [x, y] of [[78, 95], [84, 98], [89, 94]]) p.paint(ellipse(x, y, 1.6, 2.6), INK.jochi, { tone: 1.2 }); };
const ankus = (p) => p.paint(limb(84, 16, 1.8, 80, 104, 2), INK.leather, { tone: 0.6 }).paint(curve([[84, 20], [94, 18], [98, 30], [92, 36], [93, 28], [85, 27]]), INK.steel, { tone: 0.9 }).paint(shape([[84, 0], [88, 16], [80, 16]], { round: 0.3 }), INK.steel, { tone: 1 });
const tortoise = (p) => p.paint(ellipse(82, 86, 13, 10), INK.leaf, { tone: 0.4, detail: (x, y) => (Math.floor(x + y) % 6 === 0 || Math.floor(x - y + 90) % 6 === 0 ? -1.2 : 0.4) }).paint(ellipse(97, 82, 4, 3.4), INK.sand, { tone: 0.8 });
const charcoal = (p) => { for (const [x, y] of [[76, 88], [90, 87], [83, 78]]) p.paint(ellipse(x, y, 8, 7.6), INK.black, { tone: 0.8, detail: (px, py) => (Math.floor(px * 0.7 + py) % 5 === 0 ? -1.1 : 0.2) }); };
const flag = (cloth) => (p) => p.paint(limb(86, -4, 1.8, 82, 104, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, 0], [58, 4], [64, 14], [57, 26], [84, 24]], { round: 0.1 }), cloth, { tone: 0.7, detail: folds });
const spear = (p, team) => pole(p, team);
const trident = (p) => { p.paint(limb(84, 22, 1.8, 80, 104, 1.8), INK.leather, { tone: 0.6 }); for (const x of [76, 85, 94]) p.paint(limb(x, x === 85 ? -4 : 2, 1.3, x, 22, 1.5), INK.steel, { tone: 1 }); p.paint(limb(75, 22, 1.8, 95, 22, 1.8), INK.steel, { tone: 0.8 }); };
const crossbow = (p) => p.paint(limb(74, 100, 2.4, 88, 40, 2.4), INK.leather, { tone: 0.8 }).paint(curve([[66, 52], [76, 40], [90, 38], [104, 50], [100, 53], [90, 44], [78, 46], [69, 56]]), INK.leather, { tone: 0.5 }).line(INK.cream, 3, 68, 54, 82, 66, 1).line(INK.cream, 3, 82, 66, 102, 51, 1);
const inkArm = (p) => { p.line(INK.night, 2, 40, 86, 47, 85, 1.6).line(INK.night, 2, 44, 82, 42, 92, 1.6).line(INK.night, 2, 52, 84, 58, 90, 1.6).line(INK.night, 2, 58, 84, 52, 90, 1.6); };
const lantern = (p) => p.paint(limb(84, 54, 1.2, 84, 66, 1.2), INK.leather, { tone: 0.8 }).paint(ellipse(84, 80, 11, 14), INK.rome, { tone: 0.8, detail: (x) => (Math.floor(Math.abs(x - 84)) % 4 === 0 ? -0.9 : 0.7) }).paint(limb(77, 66, 2, 91, 66, 2), INK.bronze, { tone: 1 }).paint(limb(77, 94, 2, 91, 94, 2), INK.bronze, { tone: 1 });
const tear = (p) => p.paint(ellipse(39, 58, 1.5, 2.8), INK.water, { tone: 1.2 });
const bandage = (p) => p.paint(limb(24, 28, 3.4, 72, 22, 3.4), INK.cream, { tone: 0.6, detail: folds }).paint(ellipse(60, 24, 4, 2.6), INK.rome, { tone: 0.6 });

const T = INK.tan, F = INK.pale, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, V = INK.daiviet, R = INK.rome, H = INK.hide, L = INK.leather, Y = INK.yuan;
const steppe = { skin: T, frame: [22, 73, 14], nose: 11 };

export const TRANHUNGDAO = {
  // ---- 쩐흥다오와 식구들
  tranhungdao: person({ skin: INK.skin, frame: [21, 75, 12], brow: 1, open: 4, thick: 4, nose: 13, chin: 14, lip: 8, hair: INK.silver, under: staff, wear: lotusMail(G), hat: lotus({ metal: G, gem: R, plume: R }) }),
  nghienT: person({ frame: [21, 74, 12], brow: 0.8, open: 5, thick: 3, nose: 12, chin: 5, lip: 5, under: sword, wear: lotusMail(S), hat: lotus({ metal: S, petal: G, gem: V }) }),
  tangT: person({ skin: T, frame: [22, 73, 13], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 11, lip: 5, under: scimitar, wear: lotusMail(I, R), hat: lotus({ metal: I, petal: S, band: R, gem: R, plume: B }) }),
  hienT: person({ skin: F, frame: [20, 72, 11], brow: 1.2, open: 5, thick: 3, mouth: 'frown', nose: 11, lip: 2, under: spear, wear: lotusMail(S, INK.water), hat: lotus({ metal: G, band: INK.water, gem: INK.water }) }),
  quoctungT: person({ frame: [21, 75, 12], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 8, lip: 4, hair: INK.silver, under: wand, wear: saffron(), hat: shorn, over: wrinkles }),
  thienthanh: person({ skin: F, frame: [19, 72, 8], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, under: jar, wear: lapels(INK.water, G), hat: bun({ flower: INK.carthage }) }),
  // ---- 집안의 사람들과 장수
  yetkieu: person({ skin: T, frame: [22, 73, 14], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 11, lip: 1, under: trident, wear: vest(T, V), hat: wrap(R) }),
  datuong: person({ skin: T, frame: [24, 75, 16], brow: 0.4, open: 4, thick: 5, mouth: 'smile', nose: 11, beard: 4, lip: 4, under: ankus, wear: vest(T, L), hat: wrap(INK.jin) }),
  phamngulao: person({ skin: T, frame: [21, 73, 13], brow: 1.4, open: 5, thick: 4, nose: 12, lip: 2, wear: scaled(L, V), hat: wrap(V), over: basket }),
  dialo: person({ skin: T, frame: [20, 72, 11], brow: 1.6, open: 3, thick: 3, nose: 11, chin: 3, under: both(crossbow, quiver), wear: jacket(INK.leaf, G), hat: hat(R) }),
  khoaiN: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 4, under: flag(V), wear: mirror(I, G), hat: lotus({ metal: I, petal: I, gem: G }), over: scarred(56, 50) }),
  thucN: person({ frame: [21, 73, 12], brow: 1, open: 4, thick: 3, nose: 11, lip: 4, under: spear, wear: mirror(S, G), hat: strap(S, V) }),
  khanhduT: person({ skin: T, frame: [21, 75, 11], brow: 0.6, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 9, lip: 8, wear: jacket(INK.stone, B), hat: hat(B, INK.sand), over: charcoal }),
  quoctoanT: person({ skin: F, frame: [20, 70, 10], brow: 1.6, open: 6, thick: 3, mouth: 'frown', nose: 9, wear: lotusMail(G, R), hat: lotus({ metal: G, band: R, gem: W, plume: W }), over: orange }),
  thikien: person({ frame: [20, 75, 10], brow: -0.4, open: 3, thick: 2, mouth: 'calm', nose: 13, chin: 13, lip: 6, wear: round(INK.night), hat: black(G), over: tortoise }),
  hansieuT: person({ skin: F, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 7, lip: 5, under: brush, wear: lapels(W, V), hat: bokdu }),
  lanRung: person({ skin: T, frame: [19, 71, 9], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 9, lash: true, under: oar, wear: vest(T, INK.leather, false), hat: hat(INK.carthage) }),
  luonguat: person({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 6, lip: 5, hair: INK.silver, under: pole, wear: jacket(INK.night, INK.cream), hat: wrap(INK.night, INK.silver) }),
  hatatnang: person({ skin: T, frame: [22, 72, 14], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 10, lip: 3, under: crossbow, wear: jacket(R, INK.cream), hat: shaggy(R, L) }),
  tansam: person({ skin: T, frame: [22, 73, 13], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 1, under: shieldB(V, R), wear: scaled(I, V), hat: hat(V) }),
  doanthai: person({ skin: T, frame: [23, 75, 14], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 6, under: axe, wear: plate(I), hat: strap(I, V), over: scarred(35, 48) }),
  tranthieuT: person({ skin: T, frame: [21, 73, 12], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 3, under: sword, wear: vest(T, R), hat: wrap(W) }),
  nhantongT: person({ skin: F, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 3, mouth: 'calm', nose: 11, lip: 4, under: bow, wear: lotusMail(G, INK.jin), hat: crown }),
  // ---- 원의 장수
  sunyouY: person({ ...steppe, skin: INK.skin, brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 5, under: spear, wear: plate(I), hat: iron(I, R) }),
  libangxianY: person({ frame: [21, 76, 11], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: 9, lip: 6, under: axe, wear: mirror(L, S), hat: strap(I, Y) }),
  boroqadarY: person({ ...steppe, brow: 1.8, open: 4, thick: 4, mouth: 'frown', beard: 3, lip: 6, under: bow, wear: lamellae(I, R), hat: spiked(I, R) }),
  kuanchetY: person({ ...steppe, brow: 1, open: 3, thick: 4, mouth: 'smile', chin: 6, lip: 7, under: whip, wear: coat(INK.leaf), hat: furry(INK.leaf) }),
  nirunY: person({ ...steppe, frame: [21, 72, 13], brow: 1.6, open: 5, thick: 3, mouth: 'shout', lip: 4, under: scimitar, wear: lamellae(L, Y), hat: spiked(L, W, B) }),
  omarY: person({ ...steppe, frame: [23, 75, 15], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 8, lip: 8, under: scimitar, wear: mirror(I, G), hat: spiked(G, INK.water, H), over: scarred(35, 50) }),
  nohaiY: person({ ...steppe, brow: 1.2, open: 4, thick: 4, mouth: 'smile', chin: 4, lip: 5, under: spear, wear: furs(INK.water, H), hat: capped(INK.water) }),
  lihengY: person({ frame: [21, 76, 12], brow: 0.8, open: 4, thick: 3, nose: 14, chin: 10, lip: 7, hair: INK.silver, under: sword, wear: scaled(G, INK.night), hat: iron(G, INK.night) }),
  liushiyingY: person({ frame: [22, 75, 13], brow: 0.6, open: 3, thick: 4, mouth: 'calm', nose: 12, beard: 6, lip: 5, under: spear, wear: mirror(S, I), hat: strap(S, R) }),
  tangudaiY: person({ ...steppe, brow: 1.4, open: 4, thick: 4, mouth: 'shout', beard: 2, lip: 6, under: whip, wear: coat(R, G), hat: furry(R, B, G) }),
  toghanY: person({ skin: F, frame: [21, 72, 12], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 11, chin: 3, lip: 4, under: fan, wear: coat(Y, G, W), hat: capped(G, W, R) }),
  abachiY: person({ ...steppe, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, nose: 13, beard: 7, lip: 7, hair: INK.silver, under: both(bow, quiver), wear: lamellae(S, L), hat: spiked(S, L), over: wrinkles }),
  aoluchiY: person({ ...steppe, frame: [23, 74, 15], brow: 0.8, open: 3, thick: 4, mouth: 'calm', chin: 8, lip: 7, under: axe, wear: coat(INK.night, G), hat: furry(INK.night, H) }),
  vanguardY: person({ ...steppe, brow: 2, open: 4, thick: 5, mouth: 'shout', beard: 1, under: scimitar, wear: plate(L), hat: spiked(I, B, L) }),
  liuguiY: person({ skin: T, frame: [21, 75, 12], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 7, lip: 5, under: oar, wear: mirror(I, S), hat: iron(I, INK.water) }),
  fanjiY: person({ frame: [21, 75, 12], brow: 1.2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 5, lip: 6, under: bow, wear: scaled(S, R), hat: iron(S, R), over: scarred(36, 48) }),
  siregiY: person({ ...steppe, skin: INK.skin, frame: [21, 73, 12], brow: 1.4, open: 3, thick: 3, mouth: 'smile', chin: 5, lip: 6, under: sword, wear: coat(INK.byzantium, G), hat: capped(INK.byzantium, H, G) }),
  zhangjunY: person({ skin: T, frame: [23, 76, 14], brow: 1.4, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 4, lip: 6, under: spear, wear: mirror(B, G), hat: iron(B, W), over: scarred(57, 48) }),
  zhangyuY: person({ frame: [22, 73, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 2, lip: 4, under: sword, wear: plate(S), hat: strap(I, INK.leaf) }),
  // ---- 이야기에 나오는 사람
  ledacT: person({ skin: F, frame: [20, 76, 10], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 11, lip: 5, hair: INK.silver, under: quill, wear: round(INK.stone), hat: black(I), over: wrinkles }),
  tranlieuT: person({ skin: F, frame: [21, 76, 11], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 7, lip: 6, hair: INK.silver, wear: linen(W), hat: topknot(INK.silver, R), over: wrinkles }),
  thuyBa: person({ frame: [21, 73, 10], brow: -0.6, open: 5, thick: 2, mouth: 'frown', nose: 11, lash: true, hair: INK.silver, under: lantern, wear: lapels(R, G), hat: bun({ hair: INK.silver, flower: R }) }),
  thudoT: person({ skin: T, frame: [23, 75, 14], brow: 1.8, open: 3, thick: 5, mouth: 'smile', nose: 13, beard: 10, lip: 9, hair: W, under: sword, wear: lotusMail(I, B), hat: lotus({ metal: I, band: B, gem: G }), over: wrinkles }),
  quangkhaiT: person({ skin: F, frame: [22, 74, 13], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 9, lip: 7, under: scroll, wear: round(INK.byzantium), hat: bokdu }),
  thanhtongT: person({ frame: [21, 75, 12], brow: 0, open: 4, thick: 3, nose: 13, chin: 11, lip: 7, hair: INK.silver, wear: lapels(INK.jin, W), hat: crown, over: wrinkles }),
  khacchungT: person({ frame: [20, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 3, under: scroll, wear: vest(INK.skin, INK.night, false), hat: crop(), over: inkArm }),
  antuT: person({ skin: F, frame: [18, 71, 8], brow: -1, open: 5, thick: 1, mouth: 'calm', nose: 10, lash: true, wear: lapels(W, INK.water), hat: bun({ flower: W }), over: tear }),
  binhtrongT: person({ skin: T, frame: [22, 74, 14], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 4, wear: vest(T, L), hat: bald(INK.hair), over: both(bandage, scarred(34, 48)) }),
};
