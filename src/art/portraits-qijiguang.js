import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, topknot, whip } from './portraits-belisarius.js';
import { bow, pole } from './portraits-caocao.js';
import { both, plate, scaled } from './portraits-gimyusin.js';
import { person as figure } from './portraits-goryeo.js';
import { axe } from './portraits-jeanne.js';
import { bar, chon, fall, habit, jingasa, k, kamishimo, lace, plume, rays, rood, vest as haori, waves } from './portraits-nobunaga.js';
import { brick, brigandine, cannon, felt, gun, inkBadge, kettle, sheaf, winged2 } from './portraits-nurhaci.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { strands, tuft } from './portrait-parts.js';
import { bamboo, bun, capped, coatY, crested, flag, furry, halberd, hemp, letter, maned, officer, patched, quilted, ropes, soft, spiked, square, tears, torch, turban, vest, wavy, winged, wrapped } from './portraits-zhuyuanzhang.js';

// 척계광 편의 인물. 투구에 쇠뿔 모양을 달고 앞머리를 민 왜구의 차림은 『기효신서』와 『주해도편』의 글에서, 긴 칼과 낭선은 같은 책의 그림에서 떠올렸다.
// 채비령의 통사 눈에 있던 흰 점은 담륜의 상소에 나온다. 그 밖의 생김새는 거의 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.jujube, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, N = INK.night, Y = INK.yellow, E = INK.silver;
const D = INK.daming, Z = INK.wokou, P = INK.haidao, O = INK.mongol, K = INK.stone, X = INK.joseon, M = INK.bamboo;
const grey = { hair: INK.iron }, white = { hair: INK.silver };
const person = ({ hat, skin = INK.skin, ...more }) => figure({ skin, ...more, hat: (p, team) => hat(p, team, skin) });
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);

// ---- 머리

// 상투를 드러낸 맨머리에 두른 띠
export const banded = (cloth = null, hair = INK.hair) => (p, team) => {
  p.paint(curve([[25, 42], [24, 26], [33, 13], [48, 9], [63, 13], [72, 26], [71, 42], [62, 31], [48, 28], [34, 31]]), hair, { tone: 0.3, detail: strands }).paint(ellipse(48, 5, 7, 7), hair, { tone: 0.6, detail: strands });
  p.paint(limb(24, 31, 3.2, 72, 31, 3.2), cloth ?? team, { tone: 0.7 }).paint(curve([[71, 28], [84, 30], [92, 42], [82, 41], [72, 35]]), cloth ?? team, { tone: 0.3 });
};
// 금빛 은빛 쇠뿔을 단 투구와 오색 실
const oxhorn = (metal = B, horn = G) => k(metal, (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 4, 24], [48 + side * 16, 18], [48 + side * 26, 8], [48 + side * 27, -4], [48 + side * 34, 7], [48 + side * 31, 19], [48 + side * 18, 27]]), horn, { tone: side < 0 ? 1 : 0.6 });
  p.paint(ellipse(48, 21, 5, 5), R, { tone: 1 });
  for (const [x, ink] of [[27, R], [31, Y], [65, V], [69, W]]) p.line(ink, 3, x, 34, x + (x < 48 ? -3 : 3), 62, 2);
});
const shaven = (hair = INK.hair, cloth = null) => (p) => { chon(p, hair); if (cloth) p.paint(limb(25, 30, 3, 71, 30, 3), cloth, { tone: 0.6 }).paint(curve([[25, 28], [12, 32], [6, 44], [16, 42], [25, 35]]), cloth, { tone: 0.2 }); };
// 풀어 헤친 긴 머리에 띠
const loose = (tie) => (p) => { fall(p, null); p.paint(limb(26, 27, 2.6, 70, 27, 2.6), tie, { tone: 0.8 }); };

// ---- 손에 든 것

// 양손으로 쥐는 길고 휜 칼
export const odachi = (p) => { p.paint(curve([[80, 98], [88, 60], [92, 24], [90, -10], [96, 14], [96, 44], [92, 76], [86, 100]]), S, { tone: 1, detail: (x) => (x > 92 ? 1 : -0.3) }).paint(ellipse(86, 82, 6, 2.4, -14), G, { tone: 1 }); };
// 가지를 그대로 둔 긴 대나무
const langxian = (p) => {
  p.paint(limb(86, 104, 2.4, 82, -4, 1.6), M, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 13 === 0 ? -1.4 : 0.1) }).paint(shape([[82, -12], [85.6, -3], [82, 4], [78.4, -3]], { round: 0.5 }), S, { tone: 1.2 });
  for (let i = 0; i < 8; i += 1) for (const side of [-1, 1]) { const y = 6 + i * 7.4 + (side > 0 ? 3 : 0), w = 11 + (i % 3) * 2; p.line(M, 3, 83, y + 5, 83 + side * w, y - 3, 1.3); for (const q of [0.55, 0.95]) p.paint(ellipse(83 + side * w * q, y + 4 - 7.5 * q, 3.4, 1.4, side * -34), V, { tone: 0.3 + (i % 2) * 0.5 }); }
};
// 범 얼굴을 그린 둥근 등나무 방패
const rattan = (p) => {
  p.paint(ellipse(76, 90, 19, 18), M, { tone: 0.5, detail: (x, y) => (Math.floor(Math.hypot(x - 76, y - 90)) % 4 === 0 ? -1.1 : 0.2) }).paint(ellipse(76, 90, 12, 11), Y, { tone: 0.6 });
  for (const side of [-1, 1]) p.paint(ellipse(76 + side * 4.6, 87, 2.8, 2.4), W, { tone: 1 }).paint(ellipse(76 + side * 4.6, 87, 1.2, 1.4), B, { tone: 0.2 }).line(B, 1, 76 + side * 8, 81, 76 + side * 2, 83, 1.6);
  p.paint(curve([[69, 94], [76, 92], [83, 94], [80, 99], [76, 97], [72, 99]]), R, { tone: 0.7 }).paint(ellipse(76, 91, 1.8, 1.4), B, { tone: 0.6 });
};
const trident = (p) => { p.paint(limb(84, 18, 1.8, 80, 104, 1.8), L, { tone: 0.6 }); for (const [x, y] of [[75, 0], [85, -9], [95, 0]]) p.paint(limb(85, 20, 1.8, x, y + 6, 1.6), S, { tone: 0.8 }).paint(shape([[x, y - 5], [x + 3, y + 6], [x - 3, y + 6]], { round: 0.4 }), S, { tone: 1.2 }); };
const cakes = (p) => { for (let i = 0; i <= 8; i += 1) { const a = (i / 8) * Math.PI, x = 48 + Math.cos(a) * 22, y = 76 + Math.sin(a) * 17; p.paint(ellipse(x, y, 5, 5), INK.sand, { tone: 0.7 }).paint(ellipse(x, y, 1.6, 1.6), L, { tone: 0 }); } };
export const pouch = (p) => p.paint(curve([[70, 82], [84, 80], [92, 92], [84, 103], [70, 101], [64, 92]]), V, { tone: 0.5 }).paint(limb(70, 81, 2, 85, 79, 2), L, { tone: 0.8 }).paint(limb(78, 88, 1.6, 78, 97, 1.6), W, { tone: 0.8 }).paint(limb(73.6, 92.4, 1.6, 82.4, 92.4, 1.6), W, { tone: 0.8 });
export const abacus = (p) => { p.paint(shape([[64, 80], [94, 76], [96, 98], [67, 103]], { round: 0.05 }), L, { tone: 0.8 }); for (let r = 0; r < 4; r += 1) for (let i = 0; i < 6; i += 1) p.paint(ellipse(69 + i * 4.4 + r * 0.7, 84 + r * 4.6 - i * 0.7, 1.7, 1.7), (i + r) % 3 ? B : R, { tone: 1 }); };
const saw = (p) => { p.paint(limb(72, 100, 3, 78, 84, 3), L, { tone: 0.7 }).paint(shape([[75, 84], [92, 40], [98, 44], [84, 90]], { round: 0.05 }), S, { tone: 0.9, detail: (x, y) => ((Math.floor(y) % 4 < 2 && x + y * 0.36 < 108) ? -0.6 : 0.3) }); };
const pick = (p) => p.paint(limb(80, 104, 2.6, 82, 32, 2.4), L, { tone: 0.7 }).paint(curve([[62, 40], [74, 29], [84, 26], [94, 31], [99, 42], [88, 35], [76, 35]]), I, { tone: 0.9 });
const fishBasket = (p) => { p.paint(curve([[66, 82], [92, 80], [96, 104], [68, 104]]), M, { tone: 0.4, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.9 : 0.4) }).paint(limb(65, 82, 2, 93, 79.6, 2), M, { tone: 1 }); for (const [x, t] of [[73, -18], [81, 6], [88, 24]]) p.paint(ellipse(x, 76, 3, 8, t), E, { tone: 0.7 }); };
const shades = (p) => { for (const [x, y, ink] of [[24, 95, W], [36, 100, W], [60, 100, W], [72, 95, W]]) p.paint(ellipse(x, y, 3.6, 3), ink, { tone: 0.8 }); };
// 오른눈의 흰 점
const whiteSpot = (p) => p.paint(ellipse(57.6, 45.6, 2.2, 2), W, { tone: 1.6 });
// 눈 덮인 어깨의 흰옷
export const clasp = (ink) => (p) => p.paint(ellipse(48, 82, 5, 4.4), ink, { tone: 1.1 }).paint(ellipse(48, 82, 2.2, 2), W, { tone: 1.2 });
const waist = (p) => p.paint(limb(72, 104, 2.6, 94, 74, 2.4), B, { tone: 0.6 }).paint(ellipse(85, 86, 4.6, 2.2, 36), G, { tone: 1 }).paint(limb(87, 83, 2.2, 95, 72, 2), W, { tone: 0.4, detail: (x, y) => (Math.floor(x + y) % 4 < 2 ? -1 : 0.4) });
const strawCape = (p) => { for (let i = 0; i < 26; i += 1) { const x = 6 + i * 3.4; p.paint(limb(48 + (x - 48) * 0.5, 74, 1.4, x, 104, 1.8), INK.sand, { tone: i % 3 ? 0.4 : -0.4 }); } p.paint(limb(28, 76, 2.4, 68, 76, 2.4), L, { tone: 0.7 }); };
const sail = (p) => { p.paint(limb(84, 104, 1.6, 88, -8, 1.4), L, { tone: 0.6 }).paint(curve([[87, -4], [70, 6], [66, 28], [70, 52], [86, 58]]), R, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -1.4 : 0.1) }); };

// ---- 묶음

const ming = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 5, lip: 4, wear: brigandine(), hat: winged2(), ...more });
const clerk = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: officer(D), hat: winged(), ...more });
const wo = (more) => person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, lip: 3, wear: lace(B), hat: shaven(), ...more });
const sea = (more) => person({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 11, lip: 3, chin: 2, wear: vest, hat: turban(P), ...more });
const steppe = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 11, lip: 4, wear: coatY(O, G, H), hat: capped(O, H, R), ...more });

export const QIJIGUANG = {
  // 봉황 날개 투구와 푸른 안감을 댄 붉은 전포, 등 뒤에 진 긴 칼. 책을 많이 읽은 차분한 눈
  qijiguang: person({
    skin: T, frame: [20, 75, 10], brow: 1.1, open: 5, thick: 3, mouth: 'calm', nose: 13, chin: 5, lip: 4, under: odachi,
    wear(p, team) {
      brigandine(R, G)(p, team);
      for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 73], [48 + side * 26, 75], [48 + side * 44, 88], [48 + side * 48, 104], [48 + side * 36, 104], [48 + side * 32, 90], [48 + side * 18, 82]]), R, { tone: side < 0 ? 1 : 0.5, detail: (x, y) => (Math.floor(y + x * 0.4) % 9 === 0 ? -0.9 : 0.1) }).paint(limb(48 + side * 14, 76, 1.8, 48 + side * 35, 103, 1.8), A, { tone: 0.8 });
    },
    hat(p, team) { winged2(S, R)(p, team); p.paint(ellipse(48, 19, 3, 3.4), A, { tone: 1.3 }); },
  }),
  yudayou: ming({ skin: J, frame: [24, 76, 15], brow: 0.6, open: 3, beard: 9, lip: 6, chin: null, ...grey, wear: brigandine(N, S), hat: winged2(I, N), under: pole, over: wrinkles }),
  tanlun: clerk({ frame: [20, 76, 10], brow: 1.2, chin: 9, wear: both(brigandine(D, G), inkBadge), hat: winged(), over: sword }),
  lutang: ming({ frame: [22, 76, 12], brow: 0, open: 3, chin: 8, ...grey, wear: scaled(I, L), hat: kettle(I, A), over: both(wrinkles, bow) }),
  liuxian: ming({ skin: J, frame: [25, 74, 17], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 6, lip: 5, chin: null, wear: plate(I), hat: winged2(I, B), over: both(scarred(60, 50), axe) }),
  wuchengqi: ming({ skin: F, frame: [20, 74, 10], brow: 1, open: 5, mouth: 'smile', chin: 4, lip: 3, wear: mirror(S), hat: wavy({ metal: S, plume: A }), over: arrow, under: bow }),
  armySurgeon: person({ skin: T, frame: [20, 74, 11], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 8, lip: 5, ...white, wear: hemp(V, C), hat: both(soft(L), wrinkles), over: both(cakes, pouch) }),
  mudGuide: person({ skin: U, frame: [21, 73, 12], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 11, chin: 3, lip: 2, wear: strawCape, hat: bamboo(M), over: oar }),
  chendacheng: ming({ frame: [23, 75, 14], brow: 1.6, beard: 4, lip: 4, chin: null, wear: brigandine(D, S), hat: kettle(S), over: rattan }),
  dingbangyan: ming({ frame: [21, 74, 12], brow: 1.8, open: 5, mouth: 'smile', chin: 3, wear: quilted(D), hat: kettle(I), over: gun }),
  hushouren: ming({ skin: J, frame: [22, 76, 12], brow: 0.8, chin: 6, lip: 5, wear: maned(S), hat: crested({ metal: S, plume: R, trim: G }), over: spear }),
  zhangyuanxun: ming({ skin: F, frame: [20, 74, 11], brow: 2, open: 5, mouth: 'shout', chin: 2, lip: 2, wear: brigandine(W, G), hat: winged2(S, W), over: spear }),
  lounan: ming({ skin: U, frame: [22, 73, 13], brow: 0.4, open: 3, mouth: 'smile', chin: 4, wear: quilted(L), hat: kettle(I, L), over: halberd }),
  chenhao: ming({ skin: T, frame: [21, 76, 11], brow: 1.4, chin: 7, wear: scaled(S, D), hat: wavy({ metal: I, plume: D }), over: sword }),
  // 광부의 넓은 어깨와 곡괭이 흉터
  wangrulong: ming({ skin: U, frame: [25, 74, 17], brow: 2.2, open: 5, thick: 5, mouth: 'shout', beard: 3, lip: 4, chin: null, wear: quilted(R), hat: turban(R), over: both(scarred(33, 51), rattan) }),
  wuweizhong: ming({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 4, mouth: 'smile', chin: 4, lip: 4, wear: brigandine(A, S), hat: kettle(S, A), over: langxian }),
  zhaodahe: clerk({ frame: [21, 74, 11], brow: -0.4, open: 3, mouth: 'smile', chin: 6, wear: officer(A), over: brush }),
  tangyaochen: clerk({ skin: T, frame: [19, 75, 9], brow: 0.6, chin: 10, ...grey, wear: officer(N), hat: square(B), over: scroll }),
  wangdaokun: clerk({ frame: [20, 73, 11], brow: 0, open: 4, mouth: 'smile', chin: 5, lip: 4, wear: officer(V), over: book }),
  zhujiulong: ming({ skin: U, frame: [21, 75, 12], brow: 2, open: 4, mouth: 'frown', beard: 1, chin: null, wear: quilted(V), hat: turban(V), over: trident }),
  dingmao: ming({ frame: [20, 73, 11], brow: 0.8, open: 5, mouth: 'calm', chin: 2, lip: 2, wear: quilted(N), hat: kettle(I, N), over: gun }),
  lichaoM: ming({ skin: J, frame: [22, 75, 12], brow: 1.2, chin: 5, wear: mirror(G), hat: winged2(G), over: spear }),
  gengzongyuan: ming({ skin: U, frame: [23, 74, 14], brow: 1, open: 3, beard: 5, lip: 5, chin: null, wear: quilted(R), hat: kettle(I, R), over: cannon }),
  jinke: ming({ skin: F, frame: [21, 73, 12], brow: 0.4, open: 4, mouth: 'smile', chin: 3, wear: quilted(A), hat: kettle(S, A), over: gun }),
  fuyingjia: ming({ frame: [22, 76, 13], brow: 1.8, open: 4, chin: 6, wear: maned(I), hat: wavy({ metal: S, plume: V }), over: rattan }),
  shichen: ming({ skin: J, frame: [23, 75, 14], brow: 1.6, open: 3, beard: 4, lip: 5, chin: null, wear: coatY(D, S, H), hat: crested({ metal: I, plume: D, trim: S }), over: whip }),
  luoduan: ming({ skin: T, frame: [21, 74, 11], brow: 0.6, open: 4, chin: 4, wear: coatY(N, G, H), hat: spiked(S, D, H), under: bow }),
  qijimei: ming({ frame: [20, 74, 10], brow: 0.6, open: 5, mouth: 'smile', nose: 13, chin: 3, lip: 2, wear: brigandine(R, S), hat: winged2(S, A), over: arrow }),
  lichengliangM: ming({ skin: J, frame: [24, 77, 15], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 7, lip: 6, chin: null, wear: coatY(D, G, H), hat: winged2(G), over: both(whip, scarred(60, 50)) }),
  // 왜구
  maohaifeng: wo({ frame: [21, 74, 12], brow: 1.6, chin: 3, wear: coatY(Z, G, L), hat: banded(Z), over: gun }),
  shanmiao: wo({ skin: F, frame: [21, 74, 11], brow: -0.4, open: 3, thick: 2, mouth: 'calm', lip: null, wear: habit(L), hat: () => {}, over: both(wrinkles, scroll) }),
  gebuChief: wo({ skin: U, frame: [24, 73, 15], brow: 1.4, beard: 2, wear: vest, hat: shaven(INK.hair, W), over: odachi }),
  longshanFirst: wo({ brow: 2.4, open: 5, mouth: 'shout', wear: lace(I), hat: oxhorn(I, G), under: odachi }),
  longshanSecond: wo({ skin: J, frame: [24, 74, 15], brow: 1.2, beard: 5, wear: lace(L), hat: oxhorn(L, E), under: spear }),
  longshanThird: wo({ skin: F, frame: [19, 74, 9], brow: 1, open: 3, chin: 3, wear: lace(B), hat: k(B, rood), over: arrow, under: bow }),
  xinheChief: wo({ skin: U, frame: [22, 75, 13], brow: 2, open: 5, mouth: 'shout', wear: haori(R, I), hat: shaven(INK.hair, R), under: odachi }),
  huajieChief: wo({ frame: [23, 74, 14], brow: 1.6, beard: 1, wear: haori(W, B), hat: oxhorn(B, G), under: spear }),
  gualingChief: wo({ skin: T, frame: [20, 74, 11], brow: -0.8, open: 6, mouth: 'frown', wear: haori(A, L), hat: shaven(), over: scarred(58, 50) }),
  shangfengChief: wo({ skin: J, frame: [24, 75, 15], brow: 2.2, thick: 5, beard: 6, wear: lace(I), hat: k(I, plume(R)), under: odachi }),
  shangjieChief: wo({ skin: U, frame: [23, 73, 15], brow: 2, open: 5, mouth: 'shout', beard: 0, wear: vest, hat: loose(R), over: axe }),
  zhujiaChief: wo({ frame: [21, 75, 12], brow: 1.4, chin: 4, wear: haori(Y, I), hat: k(I, bar(Y)), over: torch }),
  tenglingChief: wo({ skin: F, frame: [21, 74, 12], brow: 0.8, open: 5, lip: 4, wear: haori(V, B), hat: k(B, waves(W)), over: arrow }),
  // 장사의 세 우두머리
  wulangW: wo({ skin: T, frame: [23, 75, 14], brow: 2, beard: 3, lip: 5, wear: haori(R, B), hat: oxhorn(B, G), over: ropes }),
  rulang: wo({ skin: F, frame: [20, 73, 11], brow: 0.6, open: 5, wear: haori(Z, I), hat: shaven(INK.hair, Z), over: ropes }),
  jianrulang: wo({ skin: U, frame: [22, 74, 13], brow: 1.6, mouth: 'shout', beard: 0, wear: vest, hat: shaven(), over: ropes }),
  hengyuChief: wo({ skin: J, frame: [24, 76, 15], brow: 1.8, thick: 5, beard: 7, lip: 5, wear: lace(B), hat: k(B, rays(E)), under: spear }),
  niutianChief: wo({ frame: [25, 73, 17], brow: 0.2, open: 3, mouth: 'smile', lip: 4, wear: haori(P, L), hat: shaven(), over: waist }),
  lindunChief: wo({ skin: T, frame: [21, 75, 11], brow: 1.4, open: 6, mouth: 'shout', chin: 3, wear: lace(I), hat: oxhorn(I, E), over: torch }),
  dongyingChief: wo({ skin: U, frame: [22, 73, 14], brow: 1.2, mouth: 'smile', beard: 1, wear: haori(W, I), hat: jingasa(B, R), under: odachi }),
  pinghaiRider: wo({ skin: T, frame: [21, 76, 11], brow: 2.2, open: 5, mouth: 'shout', chin: 4, wear: haori(R, S), hat: k(S, plume(W)), under: spear }),
  pinghaiChief: wo({ skin: J, frame: [25, 76, 16], brow: 1.6, thick: 5, beard: 8, lip: 6, ...grey, wear: haori(INK.osman, B), hat: oxhorn(B, G), over: both(wrinkles, waist) }),
  mabiChief: wo({ frame: [20, 74, 10], brow: -0.4, open: 5, lip: 2, wear: lace(L), hat: banded(W), under: spear }),
  yuxiChief: wo({ skin: U, frame: [23, 74, 14], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 2, wear: lace(I), hat: k(I, bar(R)), under: odachi }),
  xianyouSouth: wo({ skin: T, frame: [24, 75, 15], brow: 1.8, beard: 4, lip: 5, wear: haori(B, I), hat: oxhorn(B, W), over: flag(W) }),
  xianyouEast: wo({ skin: J, frame: [22, 74, 13], brow: 1.4, chin: 4, wear: haori(A, B), hat: k(B, rood), under: spear }),
  xianyouWest: wo({ skin: F, frame: [21, 74, 12], brow: 1, open: 5, wear: haori(Y, L), hat: k(L, waves(A)), under: odachi }),
  ladderWright: wo({ skin: T, frame: [19, 74, 9], brow: 0, open: 3, thick: 2, mouth: 'smile', chin: 6, ...grey, wear: hemp(L, C), hat: both(topknot, wrinkles), over: saw }),
  wangcangVan: wo({ skin: U, frame: [24, 74, 15], brow: 2.2, open: 4, thick: 5, mouth: 'frown', beard: 5, lip: 4, wear: lace(R), hat: k(R, rays()), under: odachi }),
  caipiChief: wo({ skin: T, frame: [22, 76, 13], brow: 1.8, beard: 3, lip: 5, wear: haori(V, B), hat: oxhorn(B, E), over: sheaf }),
  spotInterpreter: wo({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 4, lip: 3, wear: hemp(Z, W), hat: soft(B), over: both(whiteSpot, letter) }),
  yongningChief: wo({ skin: U, frame: [21, 74, 12], brow: -0.6, open: 4, mouth: 'frown', beard: 1, wear: haori(K, L), hat: shaven(INK.iron), over: scarred(33, 51) }),
  // 산적과 해적
  shangfangChief: sea({ skin: T, frame: [23, 75, 14], brow: 1.2, beard: 6, lip: 5, chin: null, wear: patched(L), hat: turban(L), over: spear }),
  wuping: sea({ frame: [23, 76, 14], brow: 1.8, open: 4, mouth: 'smile', beard: 3, lip: 5, chin: null, wear: coatY(P, G, R), hat: turban(R), over: gun, under: sail }),
  zengyiben: sea({ skin: J, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 1, chin: null, wear: vest, hat: wrapped(P), over: both(scarred(60, 50), axe) }),
  lindaoqian: sea({ skin: T, frame: [20, 75, 10], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, wear: round(P), hat: banded(Y), over: oar }),
  // 몽골
  qingshanChief: steppe({ frame: [24, 73, 16], brow: 1.8, open: 4, mouth: 'smile', beard: 1, wear: coatY(O, S, L), hat: furry(O, L, R), under: bow }),
  donghuli: steppe({ skin: T, frame: [22, 76, 12], brow: 0.8, open: 3, mouth: 'smile', nose: 13, chin: 5, lip: 5, wear: coatY(R, G, H), hat: capped(R, INK.ginger, G), over: whip }),
  changang: steppe({ skin: J, frame: [21, 73, 13], brow: 2.4, open: 5, mouth: 'shout', lip: 2, wear: plate(L), hat: spiked(I, R, H), over: spear }),
  changtu: steppe({ skin: U, frame: [22, 75, 13], brow: -0.8, open: 3, beard: 5, lip: 5, ...white, wear: coatY(O, W, H), hat: both(furry(L, H, O), wrinkles), over: ropes }),
  tumanKhan: steppe({ skin: J, frame: [25, 77, 16], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, lip: 6, wear: both(coatY(INK.osman, G, H), clasp(G)), hat: spiked(G, W, H), over: sword }),
  subahai: steppe({ skin: U, frame: [23, 74, 14], brow: 2.2, open: 4, mouth: 'frown', beard: 2, lip: 5, wear: scaled(I, O), hat: spiked(I, O, L), over: arrow, under: bow }),
  // 이야기에 나오는 사람들
  qijingtong: person({ skin: T, frame: [20, 77, 9], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: 12, lip: 7, ...white, wear: officer(K), hat: both(square(B), wrinkles), over: book }),
  ladyWang: person({ skin: F, frame: [20, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 10, lash: true, wear: coatY(R, W, A), hat: bun({ high: true, pin: G, flower: W }), over: sword }),
  wangzhiW: person({ skin: T, frame: [22, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 8, lip: 5, wear: round(INK.osman), hat: square(N), over: abacus }),
  huzongxian: clerk({ skin: F, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', chin: 8, lip: 6, wear: officer(R), over: letter }),
  northSoldier: person({ skin: U, frame: [20, 74, 11], brow: -0.8, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 4, ...white, wear: patched(D), hat: both(kettle(I, L), wrinkles), under: bow }),
  yiwuMiner: person({ skin: U, frame: [25, 73, 17], brow: 1.4, open: 4, thick: 5, mouth: 'smile', nose: 11, beard: 1, lip: 3, wear: (p, team) => vest(p, team, U), hat: turban(L), over: pick }),
  xinghuaElder: person({ skin: T, frame: [19, 75, 9], brow: -1, open: 3, thick: 2, mouth: 'frown', nose: 12, chin: 12, lip: 6, ...white, wear: patched(K), hat: both(soft(L), wrinkles), over: tears }),
  xinghuaWoman: person({ skin: F, frame: [19, 72, 10], brow: 0, open: 5, thick: 2, mouth: 'calm', nose: 10, lash: true, wear: hemp(A, W), hat: bun({ cloth: W, pin: L }), over: brush }),
  chendayou: clerk({ skin: T, frame: [20, 74, 11], brow: 1.4, open: 5, thick: 3, mouth: 'frown', chin: 4, lip: 3, wear: both(officer(N), inkBadge), over: torch }),
  zhangjuzheng: clerk({ skin: F, frame: [20, 78, 9], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 16, lip: 8, wear: both(officer(R), clasp(G)), over: scroll }),
  noin: person({ skin: F, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 7, lip: 5, wear: hemp(W, X), hat: both(topknot, (p) => p.paint(ellipse(48, 25, 35, 7), B, { tone: 0.9 }).paint(curve([[34, 25], [36, 2], [48, -2], [60, 2], [62, 25], [48, 28]]), B, { tone: 1.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.2) }).line(B, 4, 25, 34, 30, 74, 1.4).line(B, 4, 71, 34, 66, 74, 1.4)), over: brush }),
};
