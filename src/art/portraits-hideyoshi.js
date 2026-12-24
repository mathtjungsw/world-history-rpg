import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person, topknot } from './portraits-goryeo.js';
import { crescent, horns } from './portraits-joseon.js';
import { antlers, bald, band, bar, beads, blaze, both, chon, disc, ears, eboshi, fall, fan, flag, forelock, gown, grey, gun, habit, jingasa, k, kamishimo, lace, petals, plume, ring, rod, rood, shaved, spade, vest, waves, wrapped } from './portraits-nobunaga.js';
import { bow, scarred, spear, sword, veils, wrinkles } from './portraits-saladin.js';
import { scroll } from './portraits-tang.js';
import { strands } from './portrait-parts.js';

// 도요토미 히데요시 편의 인물. 기요마사의 긴 에보시 투구, 마사노리의 물소 뿔, 요시쓰구의 흰 두건,
// 마사무네의 초승달과 안대, 나오마사의 붉은 갑옷처럼 이름과 함께 전하는 모습 말고는 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, B = INK.bronze, K = INK.black, I = INK.iron, S = INK.steel, L = INK.leather, W = INK.snow, R = INK.rome, V = INK.silver;

// 길게 솟은 에보시 투구
const tall = (metal, mark) => k(metal, (p) => {
  p.paint(curve([[30, 26], [29, 4], [34, -16], [48, -22], [61, -16], [66, 4], [66, 26], [48, 18]]), metal, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.2) });
  if (mark) p.paint(ellipse(48, 4, 8, 8), mark, { tone: 0.8 });
});
// 물소의 뿔
const buffalo = (ink) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 8, 24], [48 + side * 26, 20], [48 + side * 40, 4], [48 + side * 42, -14], [48 + side * 34, -2], [48 + side * 24, 8], [48 + side * 9, 14]], { round: 0.6 }), ink, { tone: 0.7 }); p.paint(ellipse(48, 20, 4, 4), B, { tone: 1 }); };
// 두 갈래로 뻗은 토끼 귀 모양의 긴 장식
const wings = (ink) => (p) => { for (const side of [-1, 1]) for (let i = 0; i < 3; i += 1) p.paint(limb(48 + side * (9 + i * 3), 24 - i * 3, 2.6, 48 + side * (26 + i * 7), 8 - i * 11, 1.4), ink, { tone: 0.8 }); };
// 넓게 펴진 물결 판. 구로다 나가마사의 투구
const cliff = (p) => p.paint(shape([[27, 24], [22, -8], [74, -8], [69, 24]], { round: 0.15 }), V, { tone: 0.8, detail: (x, y) => (Math.floor(x + y * 0.3) % 9 === 0 ? -0.6 : 0.2) });
// 비스듬히 크게 누운 초승달
const bigMoon = (p) => p.paint(curve([[14, 5], [30, 11], [48, 12], [66, 7], [84, -8], [74, 12], [60, 21], [46, 24], [28, 19]], { round: 0.6 }), B, { tone: 1 });
const patch = (p) => p.paint(limb(28, 50, 1.2, 70, 36, 1.2), K, { tone: 0.9 }).paint(ellipse(58, 45, 6, 5), K, { tone: 0.8 });
// 얼굴을 감싼 흰 두건
const hood = (cloth) => (p) => {
  p.paint(curve([[20, 60], [18, 26], [30, 6], [48, 0], [66, 6], [78, 26], [76, 60], [72, 42], [62, 35], [48, 33], [34, 35], [24, 42]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.5 + y) % 11 === 0 ? -0.8 : 0.1) });
  p.paint(curve([[23, 54], [36, 57], [48, 58], [60, 57], [73, 54], [72, 74], [60, 84], [36, 84], [24, 74]]), cloth, { tone: 0.3, detail: (x, y) => (Math.floor(y - Math.abs(x - 48) * 0.2) % 8 === 0 ? -0.8 : 0.1) });
};
const maiden = (tie) => (p) => { fall(p, tie); p.paint(curve([[30, 26], [38, 13], [48, 11], [58, 13], [66, 26], [58, 24], [48, 26], [38, 24]]), INK.hair, { tone: 0.8, detail: strands }); };
// 갓을 쓴 조선의 선비
const gat = (p) => { topknot(p); p.paint(ellipse(48, 24, 42, 7), K, { tone: 0.6 }).paint(shape([[32, 24], [35, -4], [61, -4], [64, 24]], { round: 0.2 }), K, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.6 : 0.2) }); };

export const HIDEYOSHI = {
  // ---- 나가하마에서 자란 아이들과 오래된 사람들
  kiyomasaK: person({ skin: T, frame: [21, 76, 12], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 7, lip: 4, under: spear, wear: lace(K), hat: tall(V, R) }),
  fukushimaM: person({ skin: T, frame: [23, 74, 15], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 3, lip: 4, under: spear, wear: lace(R), hat: k(K, buffalo(K)) }),
  katagiriK: person({ frame: [21, 75, 12], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 3, under: spear, wear: vest(INK.leaf, I), hat: k(I, fan(B)) }),
  kasuyaT: person({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 5, thick: 3, nose: 12, lip: 2, under: spear, wear: lace(S), hat: k(S, crescent) }),
  hiranoN: person({ skin: T, frame: [22, 73, 14], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 10, beard: 1, under: spear, wear: lace(L), hat: k(L, disc(R)) }),
  ishidaM: person({ skin: F, frame: [19, 73, 9], brow: 1, open: 4, thick: 2, mouth: 'frown', nose: 14, wear: kamishimo(INK.night, W), hat: shaved, over: rod }),
  otaniY: person({ skin: F, frame: [20, 74, 10], brow: 0.6, open: 4, thick: 2, nose: 12, wear: vest(W, K, INK.sea), hat: hood(W) }),
  miyabeK: person({ skin: T, frame: [24, 75, 15], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 2, wear: both(vest(INK.stone, I), beads), hat: bald }),
  sengokuH: person({ skin: T, frame: [21, 73, 13], brow: 2.2, open: 5, thick: 4, mouth: 'smile', nose: 12, lip: 4, under: spear, wear: vest(INK.wuhuan, K, B), hat: k(K, both(horns, disc())) }),
  maenoN: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 4, lip: 4, under: sword, wear: vest(INK.hide, L), hat: jingasa(L, B) }),
  // 부처 모스케라 불린 순한 얼굴
  horioY: person({ frame: [22, 74, 14], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 11, chin: 3, lip: 2, wear: lace(I), hat: k(I, rood) }),
  yamauchiK: person({ frame: [21, 75, 12], brow: 0.6, open: 4, thick: 3, nose: 13, chin: 5, lip: 4, under: spear, wear: lace(B), hat: k(L, bar(B)), over: scarred(62, 56) }),
  nakamuraK: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 13, lip: 4, under: gun, wear: vest(INK.qin, I), hat: k(I, spade()) }),
  asanoN: person({ skin: F, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 6, lip: 3, under: bow, wear: vest(INK.water, K), hat: k(K, petals(W)) }),
  katoM: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 3, under: sword, wear: lace(K), hat: k(K, rood) }),
  hitotsuN: person({ frame: [20, 74, 11], brow: 1.6, open: 5, thick: 3, nose: 13, lip: 3, under: spear, wear: vest(W, K), hat: k(K, waves(INK.water)) }),
  // 등에 새털 덮개를 진 사람
  watanabeK: person({ skin: T, frame: [21, 74, 13], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 0, lip: 4, under: both(spear, (p) => { for (const side of [-1, 1]) for (let i = 0; i < 4; i += 1) p.paint(limb(48 + side * 20, 84, 4, 48 + side * (44 + i), 40 + i * 16, 2), i % 2 ? W : INK.stone, { tone: 0.6 }); }), wear: lace(I), hat: k(I, plume(W)) }),
  sugiharaI: person({ skin: T, frame: [21, 75, 12], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 3, hair: V, wear: vest(INK.hide, L), hat: grey, over: wrinkles }),
  hidetsuguT: person({ skin: F, frame: [20, 72, 10], brow: 0.8, open: 5, thick: 2, mouth: 'frown', nose: 12, wear: vest(INK.toyotomi, K, B), hat: k(K, fan(INK.toyotomi)) }),
  ukitaH: person({ skin: F, frame: [18, 72, 8], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 13, wear: vest(R, B), hat: k(B, plume(R)) }),
  maedaT: person({ skin: F, frame: [20, 73, 11], brow: 1.2, open: 4, thick: 3, nose: 13, lip: 1, under: spear, wear: lace(V), hat: tall(V) }),
  kobayakawaT: person({ frame: [21, 76, 11], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 7, lip: 4, hair: V, under: scroll, wear: vest(INK.mori, K), hat: eboshi, over: wrinkles }),
  kurodaN: person({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 12, lip: 3, under: spear, wear: lace(K), hat: k(K, cliff) }),
  // 붉은 갑옷과 금빛 긴 뿔
  iiN: person({ skin: F, frame: [19, 73, 9], brow: 1.8, open: 5, thick: 2, nose: 14, under: spear, wear: lace(R), hat: k(R, wings(B)) }),
  ikedaT: person({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 12, lip: 3, under: gun, wear: vest(INK.wei, I), hat: k(S, ears(B)) }),
  // ---- 맞선 사람들
  besshoY: person({ skin: T, frame: [22, 76, 13], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 5, under: spear, wear: lace(K), hat: k(I, ring(B)) }),
  hayashiSM: person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 4, under: gun, wear: lace(I), hat: k(I, disc(INK.mori)) }),
  kikkawaM: person({ skin: T, frame: [24, 76, 15], brow: 2.2, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 8, lip: 5, hair: V, under: spear, wear: vest(INK.mori, K, B), hat: k(K, spade()) }),
  iseS: person({ skin: F, frame: [20, 74, 10], brow: 1.4, open: 5, thick: 2, mouth: 'shout', nose: 14, lip: 1, under: sword, wear: vest(INK.wuhuan, S), hat: k(S, crescent) }),
  atsujiS: person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 3, thick: 4, nose: 12, beard: 4, lip: 4, wear: lace(L), hat: k(L, fan(INK.akechi)) }),
  sajiS: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 3, lip: 4, under: gun, wear: lace(I), hat: jingasa(I, W) }),
  shibataKM: person({ skin: T, frame: [23, 74, 15], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 1, lip: 3, under: spear, wear: lace(K), hat: k(K, both(horns, disc(S))) }),
  // 주군의 금빛 고헤이를 대신 든 사람
  menjuI: person({ frame: [21, 74, 12], brow: 1, open: 5, thick: 3, nose: 13, lip: 2, under: (p) => { p.paint(limb(84, 100, 1.8, 86, 0, 1.6), L, { tone: 0.7 }); for (const [y, s] of [[2, 1], [14, -1], [26, 1], [38, -1]]) p.paint(shape([[86 - 12, y], [86 + 10, y], [86 + 8 + s * 2, y + 11], [86 - 10 + s * 2, y + 11]], { round: 0 }), B, { tone: 0.9 }); }, wear: lace(I), hat: k(I) }),
  haraN: person({ skin: T, frame: [20, 74, 11], brow: 2, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 2, lip: 4, under: spear, wear: lace(S), hat: k(I, blaze(S)) }),
  kagaiS: person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 3, lip: 4, under: sword, wear: vest(INK.oda, L), hat: k(L, disc(W)) }),
  oyaS: person({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 12, under: gun, wear: both(lace(L), beads), hat: veils(W), over: scarred(34, 52) }),
  otaSakon: person({ skin: T, frame: [23, 75, 15], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 5, lip: 4, under: flag(INK.leaf), wear: vest(INK.bamboo, L), hat: band(W) }),
  akutaA: person({ skin: T, frame: [24, 74, 16], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 10, beard: 7, lip: 3, under: spear, wear: lace(L), hat: k(K, horns) }),
  kumaiE: person({ skin: T, frame: [21, 76, 12], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 6, lip: 5, under: bow, wear: vest(INK.shimazu, I), hat: k(I, ring(W)) }),
  matsudaY: person({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 4, lip: 4, under: sword, wear: vest(INK.hojo, K), hat: k(K, waves(W)) }),
  // 흰 머리를 먹으로 물들이고 나온 노장
  mamiyaY: person({ skin: T, frame: [21, 77, 11], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 8, lip: 5, hair: K, under: spear, wear: lace(I), hat: (p) => { chon(p, K); p.paint(limb(27, 28, 2.6, 69, 28, 2.6), W, { tone: 0.8 }); }, over: wrinkles }),
  otaU: person({ skin: F, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 13, lip: 1, under: spear, wear: vest(INK.hojo, S, B), hat: k(S, spade()) }),
  hirosawaS: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 4, under: spear, wear: lace(K), hat: k(I, antlers) }),
  // ---- 이야기의 사람들
  shimizuM: person({ frame: [21, 75, 12], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 3, wear: kamishimo(W, W), hat: shaved }),
  oichiS: person({ skin: F, frame: [18, 72, 7], brow: 0.2, open: 4, thick: 1, nose: 13, lash: true, wear: gown(INK.lu), hat: maiden(INK.azai) }),
  chachaS: person({ skin: F, frame: [18, 69, 9], brow: 0.8, open: 5, thick: 1, mouth: 'frown', nose: 11, lash: true, wear: gown(INK.dawn), hat: maiden(R) }),
  sanboshi: person({ skin: F, frame: [20, 66, 13], brow: 0, open: 6, thick: 1, mouth: 'smile', nose: 7, wear: gown(INK.oda), hat: forelock }),
  omandokoro: person({ skin: T, frame: [20, 74, 11], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 11, lash: true, hair: V, wear: gown(INK.hide), hat: both((p) => fall(p, W, V), wrapped(INK.cream)), over: wrinkles }),
  asahiH: person({ skin: F, frame: [20, 72, 10], brow: -0.6, open: 3, thick: 1, mouth: 'frown', nose: 11, lash: true, wear: gown(INK.water), hat: maiden(W) }),
  yoshihisaS: person({ frame: [22, 76, 12], brow: 0.8, open: 3, thick: 4, nose: 14, chin: 3, lip: 3, wear: both(habit(K), beads), hat: bald, over: wrinkles }),
  masamuneD: person({ skin: F, frame: [20, 74, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 13, lip: 1, wear: vest(W, K, B), hat: k(K, bigMoon), over: patch }),
  keinenM: person({ frame: [21, 76, 11], brow: -0.8, open: 3, thick: 3, mouth: 'frown', nose: 13, under: scroll, wear: both(habit(INK.stone), beads), hat: bald, over: wrinkles }),
  gangHang: person({ frame: [20, 75, 10], brow: 0.8, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 7, lip: 4, under: scroll, wear: gown(W), hat: gat }),
};
