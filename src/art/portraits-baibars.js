import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, banded, both, desert, fringe, linen, purse, shaggy } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { beavers, bowls, fur, habit, jack, kettles, quill } from './portraits-jeanne.js';
import { braids, cap, flaps, spike } from './portraits-mongol.js';
import { book, bow, coronet, cross, cross0, crowned, gown, greats, hairs, mail, mailed, nasals, plate, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, veils, winds, wrinkles } from './portraits-saladin.js';
import { kaftan, mace, vial } from './portraits-suleiman.js';
import { coat, felt, khud, tug, wound } from './portraits-timur.js';
import { strands } from './portrait-parts.js';

// 바이바르스 편의 인물. 바이바르스의 큰 키와 갈색 얼굴, 파란 눈과 눈 속의 흰 점은 마크리지의 글을, 손코르 알아슈카르의 붉은 머리는 그의 별명을,
// 칼리프의 검은 살빛과 검은 옷은 기록을 따랐다. 맘루크의 노란 모자와 기사단의 옷은 13세기 책 그림과 규칙에서 떠올렸고, 나머지 생김새는 모두 게임용 각색이다.

const { pale: F, tan: T, umber: U, skin: N, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sand: D, hide: X } = INK;
const white = { hair: W, over: wrinkles };
const grey = { hair: V, over: wrinkles };

// ---- 머리에 쓴 것
// 흰 천을 한 번 감은 노란 모자(칼라우타)와 그 아래로 내린 긴 머리
const kalauta = ({ cloth = Y, band = W, hair = H, gem = null, plume = null } = {}) => (p) => {
  hairs(hair)(p);
  if (plume) p.paint(curve([[56, 18], [55, 2], [64, -10], [73, -7], [72, 6], [64, 18]]), plume, { tone: 0.8, detail: strands });
  p.paint(curve([[24, 28], [26, 13], [37, 4], [48, 1], [59, 4], [70, 13], [72, 28], [48, 23]]), cloth, { tone: 0.7, detail: (x) => (Math.floor(Math.abs(x - 48)) % 8 === 0 ? -1 : 0.1) }).paint(ellipse(48, 1, 3.4, 2.8), R, { tone: 1 });
  p.paint(curve([[20, 36], [21, 26], [34, 20], [48, 19], [62, 20], [75, 26], [76, 36], [62, 31], [48, 29], [34, 31]]), band, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2) });
  if (gem) p.paint(ellipse(48, 25, 4, 4.4), B, { tone: 1.1 }).paint(ellipse(48, 25, 2.2, 2.6), gem, { tone: 1.2 });
};
// 모피를 두르고 이마에 금패를 붙인 높은 모자(샤르부시)
const sharbush = (cloth = Y, trim = K, hair = H) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[28, 24], [30, 10], [40, 1], [48, -7], [56, 1], [66, 10], [68, 24], [48, 20]]), cloth, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -1 : 0.1) });
  p.paint(curve([[19, 35], [21, 22], [34, 17], [48, 16], [62, 17], [75, 22], [77, 35], [62, 30], [48, 28], [34, 30]]), trim, { tone: 0.7, detail: strands });
  p.paint(shape([[48, 5], [58, 24], [48, 28], [38, 24]], { round: 0.3 }), B, { tone: 1 }).paint(ellipse(48, 19, 2.6, 3), R, { tone: 1.1 });
};
// 돌돌 감은 두건에 고리 땋은 머리를 내린 몽골의 모자
const noyan = (cloth, trim, feather) => (p) => {
  braids(p, INK.ilkhan);
  p.paint(curve([[60, 16], [64, 0], [76, -8], [82, -2], [78, 8], [68, 20]]), feather, { tone: 0.7, detail: strands });
  cap(p, cloth, trim);
};
const flapped = (cloth, trim) => (p) => { braids(p, INK.ilkhan); flaps(p, cloth, trim); };
const spiked = (metal, plume, trim = X) => (p) => { braids(p, INK.ilkhan); spike(p, metal, plume, trim); };
// 어린아이의 짧은 머리
const cropped = (hair) => (p) => p.paint(curve([[25, 42], [23, 26], [33, 13], [48, 9], [63, 13], [73, 26], [71, 42], [64, 31], [54, 27], [44, 29], [34, 31]]), hair, { tone: 0.5, detail: strands });
// 아르메니아 사람의 높은 모자
const kamelauk = (cloth, trim = X, hair = H) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[28, 26], [27, 6], [38, -5], [54, -6], [68, 4], [69, 26], [48, 22]]), cloth, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) }).paint(limb(25, 29, 4.6, 71, 29, 4.6), trim, { tone: 0.6, detail: strands }).paint(ellipse(48, 11, 4.4, 5), B, { tone: 1.1 });
};
const hood = (cloth) => (p) => p.paint(curve([[13, 94], [15, 42], [25, 14], [48, 0], [71, 14], [81, 42], [83, 94], [71, 84], [71, 46], [62, 29], [48, 24], [34, 29], [25, 46], [25, 84]]), cloth, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.2) % 9 === 0 ? -0.9 : 0.1) });

// ---- 얼굴에 더하는 것
// 파란 눈과 한쪽 눈 속의 작은 흰 점
const blue = (open, speck = false) => (p) => {
  const mid = 46 + open * 0.52;
  for (const x of [38, 58]) p.paint(ellipse(x, mid, 2.5, open * 0.46), Q, { tone: 0.5, edge: false }).paint(ellipse(x, mid, 1.2, open * 0.3), K, { tone: -1, edge: false }).dot(W, 4, x - 1, mid - 1.4, 1, 1);
  if (speck) p.dot(W, 4, 59, mid + 0.2, 1.6, 1.6);
};
// 한쪽 눈을 감은 상처
const blinded = (p, team, skin) => { scarred(56, 38)(p, team, skin); p.paint(ellipse(58, 48, 5.6, 3), skin, { tone: 0.6 }).line(skin, 0, 53, 49, 63, 49, 1.4); };
const bandage = (p) => p.paint(limb(24, 34, 3.6, 72, 28, 3.6), C, { tone: 0.8 }).paint(ellipse(61, 30, 3, 2.4), R, { tone: 0.8 });

// ---- 옷
// 가슴에 원형 문장을 단 맘루크의 겉옷. 진영의 노랑과 다른 색을 섞어 입는다.
const blazon = (cloth, mark) => (p, team) => {
  sleeve(cloth)(p, team);
  p.paint(ellipse(70, 91, 8.4, 8), B, { tone: 0.8 }).paint(ellipse(70, 91, 6.4, 6), W, { tone: 0.7 }).paint(shape([[70, 86], [74, 91], [70, 96], [66, 91]], { round: 0.2 }), mark, { tone: 0.9 });
};
// 걸어가는 사자를 수놓은 술탄의 옷
const lionCoat = (cloth) => (p, team) => {
  quilt(cloth, B)(p, team);
  for (const [dx, tone] of [[0, 1], [44, 0.7]]) p.paint(curve([[13 + dx, 91], [18 + dx, 86], [28 + dx, 87], [35 + dx, 84], [39 + dx, 88], [36 + dx, 93], [37 + dx, 99], [33 + dx, 96], [22 + dx, 95], [18 + dx, 100], [15 + dx, 98]]), R, { tone }).paint(limb(14 + dx, 90, 1.2, 9 + dx, 84, 1.1), R, { tone });
};
const templar = cross(W, R);
const hospital = cross(K, W);
const teuton = cross(W, K);
const lilies = (p, team) => { cross(INK.lily, B)(p, team); for (const [x, y] of [[24, 88], [34, 96], [58, 98]]) p.paint(ellipse(x, y, 1.6, 3.2), B, { tone: 1.3 }).paint(limb(x - 3, y + 1, 1, x + 3, y + 1, 1), B, { tone: 1.1 }); };

// ---- 손에 든 것
const crossbow = (p) => p.paint(limb(80, 46, 2.4, 82, 102, 2.4), L, { tone: 0.6 }).paint(curve([[64, 56], [72, 47], [84, 44], [95, 48], [100, 57], [93, 53], [82, 50], [73, 53]]), INK.umber, { tone: 1 }).line(C, 4, 65, 56, 81, 66).line(C, 4, 81, 66, 99, 57);
const pigeon = (p) => {
  p.paint(curve([[74, 40], [82, 30], [94, 28], [103, 36], [96, 46], [82, 48]]), INK.silver, { tone: 0.8, detail: strands }).paint(curve([[84, 34], [88, 16], [99, 8], [100, 24], [95, 36]]), INK.silver, { tone: 1.1, detail: strands });
  p.paint(ellipse(78, 30, 5.4, 5), INK.silver, { tone: 0.9 }).paint(shape([[73, 29], [68, 32], [74, 33]]), INK.dawn, { tone: 0.6 }).dot(K, 0, 76, 28, 2, 2).paint(limb(88, 48, 2, 92, 52, 2), C, { tone: 1.3 }).paint(limb(89, 50, 1, 86, 50, 1), R, { tone: 1 });
};
const torch = (p) => p.paint(limb(84, 40, 2.4, 80, 104, 2.4), L, { tone: 0.7 }).paint(curve([[76, 40], [74, 26], [80, 18], [83, 4], [89, 16], [95, 26], [92, 40]]), INK.dawn, { tone: 0.8 }).paint(curve([[80, 39], [80, 29], [84, 17], [89, 29], [88, 39]]), INK.dawn, { tone: 2.4, edge: false });
const candles = (p) => { for (const [x, y] of [[74, 72], [83, 66], [92, 74]]) p.paint(limb(x, y, 2.6, x, 102, 2.6), C, { tone: 0.9 }).paint(curve([[x - 2.4, y - 3], [x, y - 12], [x + 2.4, y - 3], [x, y - 1]]), INK.dawn, { tone: 1.6 }); };
const cup = (p) => p.paint(curve([[70, 74], [95, 74], [92, 86], [85, 92], [79, 92], [73, 86]]), B, { tone: 0.8 }).paint(ellipse(82.5, 74, 12.4, 3.6), W, { tone: 1 }).paint(limb(82, 92, 2.4, 82, 100, 3.6), B, { tone: 0.5 });
const letter = (p) => { p.paint(shape([[66, 64], [95, 61], [98, 97], [68, 100]], { round: 0.05 }), C, { tone: 0.9 }); for (let y = 70; y < 94; y += 6) p.line(H, 1, 71, y, 92, y - 2, 1.2); };
const rod = (p) => p.paint(limb(84, 8, 2, 80, 104, 2), L, { tone: 0.7 }).paint(curve([[84, 12], [78, 2], [86, -6], [94, 0], [90, 4], [86, 0], [82, 4], [86, 12]]), L, { tone: 0.9 });
const spade = (p) => p.paint(limb(86, 26, 2, 82, 104, 2.2), L, { tone: 0.6 }).paint(shape([[78, 0], [95, 2], [95, 20], [87, 29], [78, 20]], { round: 0.4 }), I, { tone: 0.8 });
const oar = (p) => p.paint(limb(88, 18, 2.2, 78, 104, 2.4), INK.umber, { tone: 0.8 }).paint(shape([[84, -8], [96, -6], [94, 20], [84, 20]], { round: 0.6 }), INK.umber, { tone: 1 });
const rasp = (p) => p.paint(limb(16, 44, 2, 12, 96, 2.4), I, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -1.2 : 0.3) });

const man = (o) => person({ skin: T, ...o });
const frank = (o) => person({ skin: F, ...o });
const mongol = (o) => person({ skin: N, ...o });

export const BAIBARS = {
  baibars: person({ skin: U, frame: [22, 75, 11], brow: 1.7, open: 5, thick: 4, nose: 13, beard: 3, lip: 4, under: both(scimitar, (p) => p.paint(limb(10, 20, 1.6, 14, 100, 1.8), L, { tone: 0.7 })), wear: lionCoat(INK.bahri), hat: wound({ cloth: W, peak: Y, gem: R }), over: blue(5, true) }),

  // ---- 바흐리의 사람들
  aktayBB: man({ frame: [24, 75, 15], brow: 2.2, open: 4, thick: 5, mouth: 'smile', nose: 13, lip: 7, chin: 5, under: mace, wear: blazon(R, K), hat: sharbush(R, X) }),
  qalawunBB: man({ skin: N, frame: [23, 74, 13], brow: 0.6, open: 4, thick: 3, nose: 11, chin: 8, lip: 5, under: spear, wear: blazon(INK.jin, R), hat: kalauta({ gem: Q }) }),
  sunqurBB: person({ skin: F, frame: [22, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 5, hair: G, lip: 5, under: bow, wear: scaled(B), hat: kalauta({ hair: G, plume: W }), over: blue(5) }),
  baysariBB: man({ skin: N, frame: [21, 73, 12], brow: 1.2, open: 3, thick: 3, nose: 11, lip: 6, chin: 3, under: bow, wear: blazon(INK.sea, B), hat: kalauta({ cloth: INK.sea, band: Y }) }),
  bektashBB: man({ skin: N, frame: [23, 75, 13], brow: 0.8, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: V, lip: 5, under: spear, wear: scaled(E), hat: spires(E, Y), over: wrinkles }),
  balabanBB: man({ frame: [25, 75, 17], brow: 1.4, open: 3, thick: 5, mouth: 'frown', nose: 12, lip: 7, under: mace, wear: plate(I), hat: spires(I, INK.bahri), over: scarred(31, 50) }),
  aidekinBB: man({ skin: N, frame: [21, 75, 11], brow: 0.4, open: 4, thick: 3, nose: 13, beard: 4, lip: 4, under: crossbow, wear: quilt(INK.umber), hat: winds(Y, { cap: K, jewel: B }), ...grey }),
  medicBB: man({ frame: [19, 73, 9], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, beard: 2, lip: 2, under: vial, wear: gown(C), hat: winds(W, { cap: A }) }),
  sanjarBB: man({ skin: N, frame: [22, 74, 12], brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 6, lip: 6, under: spear, wear: blazon(INK.qi, Y), hat: sharbush(INK.qi, K) }),
  clerkBB: man({ frame: [18, 74, 8], brow: -0.2, open: 4, nose: 14, chin: 12, lip: 4, hair: V, under: quill, wear: sleeve(INK.water), hat: winds(W, { cap: Q, tail: true }), over: wrinkles }),
  taybarsBB: man({ skin: N, frame: [22, 73, 13], brow: 1, open: 4, thick: 3, nose: 11, lip: 4, under: sword, wear: scaled(Y), hat: khud({ metal: E, trim: B, plume: R }) }),
  qutuzBB: person({ skin: F, frame: [22, 75, 12], brow: 1.9, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 7, hair: INK.sand, lip: 5, under: scimitar, wear: blazon(INK.cairo, B), hat: hairs(INK.sand), over: bandage }),
  atabegBB: man({ frame: [21, 76, 10], brow: 0.2, open: 3, thick: 4, nose: 13, beard: 11, lip: 5, under: rod, wear: sleeve(K), hat: winds(W, { cap: K, jewel: R, high: 3 }), ...white }),
  mansurBB: man({ frame: [20, 73, 10], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 13, beard: 2, lip: 3, under: scimitar, wear: sleeve(INK.ayyubid), hat: winds(INK.ayyubid, { cap: Y, jewel: R, tail: true }) }),
  bilikBB: man({ skin: N, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 3, nose: 11, chin: 3, lip: 3, under: purse, wear: blazon(R, INK.sea), hat: kalauta({ cloth: R, band: W, gem: Q }) }),
  rumiBB: person({ skin: F, frame: [21, 74, 11], brow: 0.8, open: 4, thick: 3, nose: 12, beard: 1, hair: L, lip: 4, under: sword, wear: quilt(Q), hat: kalauta({ cloth: Q, band: C, hair: L }) }),
  aframBB: man({ frame: [23, 74, 14], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 4, lip: 5, under: spade, wear: jack(INK.bamboo), hat: kalauta({ cloth: L, band: Y }) }),
  nafisBB: man({ frame: [18, 75, 8], brow: -0.4, open: 4, nose: 14, chin: 14, lip: 4, under: vial, wear: gown(INK.sea), hat: winds(W, { cap: R, high: 3 }), ...white }),
  hannaBB: man({ frame: [23, 74, 13], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 13, beard: 6, lip: 4, under: purse, wear: kaftan(INK.wei), hat: winds(C, { cap: INK.wei, jewel: A, high: 4 }), ...grey }),
  isaBB: man({ skin: U, frame: [19, 74, 9], brow: 1.6, open: 4, thick: 3, nose: 15, chin: 9, lip: 5, under: spear, wear: linen(C), hat: desert(W, K) }),
  abdzahirBB: man({ frame: [19, 73, 9], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 6, lip: 4, under: both(quill, letter), wear: sleeve(INK.fatimid), hat: winds(INK.cream, { cap: INK.fatimid, tail: true }) }),
  khadirBB: man({ skin: U, frame: [18, 77, 7], brow: 2.4, open: 6, thick: 4, mouth: 'smile', nose: 14, beard: 10, hair: V, lip: 6, under: rod, wear: jack(INK.hide), hat: both(hairs(V), banded(V, R)), over: wrinkles }),

  // ---- 프랑스 십자군
  artoisBB: frank({ frame: [20, 73, 11], brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: INK.sand, under: sword, wear: lilies, hat: crowned(INK.sand, R) }),
  sonnacBB: frank({ frame: [23, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 9, hair: V, lip: 6, under: sword, wear: templar, hat: mailed(E), over: both(wrinkles, blinded) }),
  longswordBB: frank({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 13, lip: 4, hair: G, under: both(sword, cross0), wear: cross(INK.angevin, B), hat: nasals(E, R) }),
  chatillonBB: frank({ frame: [21, 74, 11], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, chin: 3, hair: L, under: spear, wear: cross(R, INK.jin), hat: mailed(E), over: scarred(60, 50) }),

  sandBB: man({ frame: [22, 74, 12], brow: 1.8, open: 4, thick: 4, nose: 12, lip: 6, chin: 2, under: spear, wear: scaled(I), hat: spires(I, INK.cairo) }),

  // ---- 일 칸국의 사람들
  baydaraBB: mongol({ frame: [23, 73, 15], brow: 1.6, open: 3, thick: 3, nose: 10, lip: 5, under: bow, wear: scaled(L), hat: noyan(INK.ilkhan, L, INK.umber) }),
  kitbugaBB: mongol({ skin: T, frame: [23, 76, 13], brow: 1.8, open: 3, thick: 4, nose: 11, chin: 15, lip: 9, hair: V, under: tug, wear: scaled(B), hat: spiked(E, R), over: wrinkles }),
  banyasBB: man({ frame: [20, 73, 10], brow: 1, open: 3, thick: 2, mouth: 'smile', nose: 14, beard: 1, lip: 3, under: scimitar, wear: sleeve(INK.xiongnu), hat: winds(INK.ilkhan, { cap: B, jewel: C }) }),
  thunderBB: mongol({ frame: [24, 73, 16], brow: 2.6, open: 4, thick: 4, mouth: 'shout', nose: 10, lip: 4, under: bow, wear: scaled(I), hat: spiked(I, INK.ilkhan, L) }),
  ridgeBB: mongol({ skin: T, frame: [22, 74, 14], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 11, chin: 5, lip: 6, under: bow, wear: coat(INK.ilkhan, X), hat: flapped(L, X), over: scarred(30, 50) }),
  darbayBB: mongol({ frame: [25, 75, 16], brow: 0.8, open: 3, thick: 4, nose: 11, lip: 8, chin: 4, under: mace, wear: scaled(E), hat: noyan(R, X, W) }),
  bankBB: mongol({ skin: T, frame: [22, 73, 14], brow: 2, open: 3, thick: 3, nose: 10, lip: 3, under: spear, wear: scaled(L), hat: flapped(INK.ilkhan, L) }),
  tudaunBB: mongol({ frame: [22, 75, 13], brow: 2.2, open: 4, thick: 4, mouth: 'frown', nose: 11, chin: 9, lip: 7, under: sword, wear: scaled(INK.ilkhan), hat: spiked(B, W) }),
  tokuBB: mongol({ frame: [21, 73, 12], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 10, lip: 3, under: tug, wear: coat(R, X, B), hat: noyan(INK.jin, K, R) }),
  georgianBB: person({ skin: F, frame: [23, 75, 14], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 13, beard: 6, lip: 6, under: sword, wear: scaled(E), hat: khud({ metal: E, trim: B, plume: INK.ilkhan }) }),

  // ---- 아크레와 바닷가의 프랑크 사람들
  sarginesBB: frank({ frame: [21, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 13, beard: 7, lip: 5, under: spear, wear: cross(INK.frank, W), hat: mailed(E), ...grey }),
  orchardBB: person({ skin: N, frame: [22, 73, 13], brow: 1.2, open: 4, thick: 3, nose: 11, lip: 4, under: crossbow, wear: jack(A), hat: kettles(I, A) }),
  caesareaBB: frank({ frame: [23, 75, 14], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 4, hair: L, lip: 4, under: sword, wear: cross(INK.frank, B), hat: nasals(E, B) }),
  greenBB: frank({ frame: [21, 74, 12], brow: 1.4, open: 3, thick: 3, nose: 12, chin: 4, hair: G, under: crossbow, wear: jack(INK.sea), hat: kettles(E, INK.sea) }),
  plainBB: frank({ frame: [21, 74, 12], under: spear, wear: cross(INK.frank, W), hat: greats(E, B) }),
  millBB: person({ skin: T, frame: [24, 74, 15], brow: 1, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 5, under: spear, wear: mail, hat: kettles(I, INK.frank) }),
  crezequeBB: frank({ frame: [20, 74, 10], brow: 0.4, open: 5, thick: 2, nose: 13, chin: 5, lip: 3, hair: L, under: cross0, wear: cross(Q, W), hat: bowls(L) }),
  baldwinBB: frank({ frame: [21, 73, 12], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, hair: INK.sand, under: sword, wear: cross(W, INK.frank), hat: mailed(E), over: scarred(32, 50) }),

  // ---- 기사단
  arsufBB: frank({ frame: [22, 75, 12], brow: 1, open: 4, thick: 3, nose: 13, beard: 8, hair: L, lip: 5, under: sword, wear: hospital, hat: mailed(E), over: wrinkles }),
  tunnelBB: frank({ frame: [22, 73, 13], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: G, lip: 4, under: torch, wear: hospital, hat: kettles(I, R), over: (p) => p.paint(ellipse(33, 58, 4, 2.4, 20), K, { tone: 0.8, edge: false }).paint(ellipse(63, 54, 3, 2, -20), K, { tone: 0.8, edge: false }) }),
  krakBB: frank({ frame: [22, 76, 12], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 11, lip: 6, under: cross0, wear: hospital, hat: mailed(I), ...white }),
  outerBB: frank({ frame: [22, 74, 12], under: sword, wear: hospital, hat: greats(E, W) }),
  safedBB: frank({ frame: [21, 76, 11], brow: 1.2, open: 4, thick: 3, nose: 13, beard: 10, hair: L, lip: 5, under: sword, wear: templar, hat: mailed(E) }),
  sallyBB: frank({ frame: [22, 74, 12], under: spear, wear: templar, hat: greats(E, R) }),
  beaufortBB: frank({ frame: [23, 75, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 7, lip: 6, under: mace, wear: templar, hat: nasals(E, R), ...grey }),
  outworkBB: frank({ frame: [20, 74, 11], brow: 1.8, open: 5, thick: 3, nose: 12, beard: 5, hair: G, lip: 4, under: spear, wear: templar, hat: kettles(E, R) }),
  montfortBB: frank({ frame: [23, 76, 14], brow: 1.2, open: 4, thick: 4, nose: 12, beard: 9, hair: INK.sand, lip: 6, under: sword, wear: teuton, hat: mailed(E) }),
  pigeonBB: frank({ frame: [20, 73, 11], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 12, beard: 1, hair: INK.sand, lip: 2, under: pigeon, wear: teuton, hat: kettles(E, K) }),
  manselBB: frank({ frame: [22, 74, 12], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 3, lip: 4, under: sword, wear: cross(INK.antioch, B), hat: beavers(INK.antioch, B, H) }),
  silpiusBB: person({ skin: N, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, nose: 12, beard: 3, lip: 5, under: spear, wear: plate(I), hat: nasals(I, INK.antioch) }),
  gateLordBB: man({ frame: [22, 75, 12], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 6, lip: 6, under: mace, wear: cross(INK.cilicia, Y), hat: kamelauk(INK.cilicia, X) }),
  rockBB: man({ frame: [24, 74, 16], brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 4, lip: 7, under: spear, wear: scaled(L), hat: kamelauk(INK.umber, L), over: scarred(60, 50) }),

  // ---- 이야기의 사람들
  sellerBB: man({ frame: [24, 74, 15], brow: 0.2, open: 3, thick: 2, mouth: 'smile', nose: 14, lip: 6, chin: 8, under: purse, wear: kaftan(INK.wei, Y), hat: winds(INK.dawn, { cap: B, jewel: A }) }),
  turanBB: man({ frame: [19, 72, 9], brow: 2, open: 5, thick: 2, mouth: 'frown', nose: 12, lip: 2, chin: 2, under: scimitar, wear: kaftan(R, Y), hat: winds(W, { cap: INK.cairo, jewel: R, high: 4, tail: true }) }),
  hafiziBB: man({ frame: [19, 74, 9], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 9, lip: 4, under: letter, wear: sleeve(INK.fatimid), hat: winds(INK.cairo, { cap: C }), over: wrinkles }),
  nasirBB: man({ frame: [21, 73, 11], brow: -0.8, open: 4, thick: 2, nose: 13, beard: 2, lip: 2, under: book, wear: kaftan(INK.ayyubid), hat: winds(Y, { cap: INK.ayyubid, jewel: Q, high: 3 }) }),
  bektutBB: man({ skin: N, frame: [23, 73, 15], brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 11, lip: 6, under: sword, wear: scaled(K), hat: kalauta({ cloth: K, band: Y }), over: scarred(32, 50) }),
  caliphBB: person({ skin: INK.mahogany, frame: [20, 75, 10], brow: 0.4, open: 5, thick: 3, nose: 12, beard: 6, lip: 4, under: rod, wear: sleeve(K), hat: winds(K, { cap: K, jewel: B, high: 3, tail: true }) }),
  motherBB: man({ frame: [18, 72, 8], brow: -0.8, open: 4, nose: 12, mouth: 'frown', lash: true, wear: gown(INK.fatimid), hat: veils(K), over: wrinkles }),
  mughithBB: man({ frame: [21, 73, 11], brow: -0.4, open: 5, thick: 3, nose: 13, beard: 3, lip: 4, under: scimitar, wear: sleeve(INK.cairo), hat: winds(R, { cap: INK.cairo, jewel: C }) }),
  envoyBB: frank({ frame: [19, 74, 9], brow: -0.4, open: 4, thick: 2, nose: 14, chin: 6, hair: L, under: letter, wear: fur(INK.frank, W), hat: beavers(INK.frank, B, L) }),
  berkeBB: mongol({ skin: T, frame: [24, 75, 15], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 2, lip: 6, under: cup, wear: coat(A, X, B), hat: felt({ crown: A, brim: W, gem: Y }) }),
  candleBB: man({ frame: [18, 72, 8], brow: -0.6, open: 4, nose: 12, lash: true, under: candles, wear: gown(L), hat: veils(C), over: wrinkles }),
  leoBB: man({ frame: [18, 74, 8], brow: -0.8, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 5, lip: 3, under: letter, wear: habit(INK.umber, null), hat: hood(L) }),
  bridgeBB: man({ frame: [23, 74, 14], brow: 0.6, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 3, lip: 5, under: spade, wear: jack(INK.sand), hat: winds(C, { cap: L }) }),
  fieldBB: man({ skin: U, frame: [21, 74, 12], brow: -0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 2, lip: 3, hair: V, under: rod, wear: linen(INK.bamboo), hat: winds(D, {}), over: wrinkles }),
  bohemondBB: frank({ frame: [20, 74, 10], brow: 1, open: 5, thick: 3, mouth: 'frown', nose: 13, chin: 4, hair: H, lip: 3, under: letter, wear: fur(INK.antioch, W), hat: crowned(H, INK.rome) }),
  pilgrimBB: person({ skin: U, frame: [18, 73, 8], brow: -0.6, open: 4, mouth: 'smile', nose: 12, lash: true, wear: gown(W), hat: veils(W), over: wrinkles }),
  boyBB: frank({ frame: [21, 70, 13], brow: -0.4, open: 6, thick: 1, nose: 8, wear: cross(Q, W), hat: cropped(L) }),
  oliverBB: frank({ frame: [21, 75, 11], brow: 0.4, open: 3, thick: 3, nose: 14, beard: 3, lip: 5, under: sword, wear: cross(INK.sand, R), hat: bald(V), ...grey }),
  sailorBB: man({ skin: U, frame: [22, 73, 13], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 3, under: both(oar, rasp), wear: linen(C), hat: winds(INK.sea, {}) }),
  edwardBB: frank({ frame: [20, 77, 10], brow: 1.6, open: 4, thick: 3, nose: 14, hair: INK.sand, wear: cross(R, INK.jin), hat: (p) => { fringe(INK.sand)(p); coronet(p, 20, Q); }, over: (p) => { p.paint(ellipse(38, 45, 6.4, 2), F, { tone: 0.9, edge: false }).line(H, 0, 33, 46, 43, 47, 1.4); } }),
  dimyatiBB: man({ frame: [20, 76, 10], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 12, lip: 7, under: cup, wear: blazon(L, Y), hat: shaggy(Y, X), ...white }),
  saidBB: person({ skin: U, frame: [19, 72, 9], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 11, lip: 0, under: bow, wear: lionCoat(INK.jin), hat: kalauta({ cloth: R, band: Y, gem: Q, plume: W }) }),
};
