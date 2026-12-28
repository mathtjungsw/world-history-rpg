import { INK } from './palette.js';
import { ash, buffalo, cane, cap, chestBare, cord, discs, draped, flowers, goad, hang, highland, jaw, jewel, mark, necklace, palmBook, parted, quilted, rags, sari, shikha, sideKnot, turban, veil } from './portraits-chandragupta.js';
import { both, cloak, kulah, lamellae, linen, patch, purse, spangen } from './portraits-belisarius.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { bowls, habit, shaved } from './portraits-jeanne.js';
import { gun } from './portraits-nobunaga.js';
import { bow, coif, cross0, scarred, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { flatcap, morion } from './portraits-suleiman.js';
import { coat, drum, khud, plated, wound } from './portraits-timur.js';
import { frizz, strands } from './portrait-parts.js';

// 크리슈나데바라야 편의 인물. 왕의 마맛자국과 살집 있는 몸, 밝은 살빛, 금장미를 수놓은 흰 옷과 비단을 감은 높은 모자는 파이스의 여행기에 나온다.
// 높고 끝이 둥근 천 모자는 함피의 돋을새김에서 볼 수 있는 비자야나가르의 차림이고, 솜을 누빈 옷은 누니스의 연대기에 나온다. 다른 사람들의 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, U = INK.umber, M = INK.mahogany, K = INK.skin, F = INK.pale;
const S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, E = INK.silver, Y = INK.yellow;
const X = INK.vijaya, Q = INK.gajapati, J = INK.bijapur, Z = INK.ummattur, P = INK.portugal;

// ---- 쓰개

const brocade = (x, y) => { const [a, b] = [(((x + (Math.floor(y / 6) % 2) * 4) % 8) + 8) % 8 - 4, (((y % 6) + 6) % 6) - 3]; return Math.hypot(a, b) < 1.5 ? 1.8 : Math.abs(Math.hypot(a, b) - 3) < 0.5 ? -0.8 : 0.1; };
const wrap = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
// 비자야나가르의 높은 천 모자, 쿨라이. 끝이 뒤로 조금 숙는다.
const kullayi = ({ cloth = null, band = G, silk = null, gem = null, plain = false } = {}) => (p, team) => {
  p.paint(curve([[23, 37], [24, 20], [31, 4], [41, -8], [53, -11], [63, -4], [70, 14], [73, 37], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.6, detail: plain ? wrap : brocade });
  p.paint(curve([[50, -10], [58, -10], [70, 12], [73, 36], [66, 31], [62, 10]]), cloth ?? team, { tone: -0.2, edge: false, detail: plain ? wrap : brocade });
  if (silk) p.paint(curve([[21, 38], [21, 26], [34, 18], [62, 17], [75, 25], [75, 38], [62, 30], [48, 28], [34, 30]]), silk, { tone: 0.8, detail: wrap });
  p.paint(curve([[21, 38], [34, 30], [48, 28], [62, 30], [75, 38], [75, 33], [62, 25], [48, 23], [34, 25], [21, 33]]), band, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.3) });
  if (gem) p.paint(ellipse(48, 22, 4.6, 5.4), G, { tone: 1.2 }).paint(ellipse(48, 22, 2.6, 3.4), gem, { tone: 1.1 });
};
// 솜을 누빈 투구
const padded = (cloth = null, stud = G) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 30], [48 + side * 27, 34], [48 + side * 29, 58], [48 + side * 20, 70], [48 + side * 21, 50]]), cloth ?? team, { tone: side < 0 ? 0.3 : -0.2, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[22, 37], [22, 21], [33, 8], [48, 2], [63, 8], [74, 21], [74, 37], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.6, detail: (x, y) => (Math.floor(Math.abs(x - 48) * (1 + y * 0.01)) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(ellipse(48, 2, 4, 4), stud, { tone: 1 }).paint(limb(23, 34, 2.2, 73, 34, 2.2), stud, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
};
const knotted = (cloth, ball = W, gem = null, x = 60) => both(hang(), turban(cloth, ball, gem, x));

// ---- 얼굴과 옷

const pocks = (p, team, skin) => { for (const [x, y] of [[31, 53], [35, 60], [30, 46], [63, 57], [66, 50], [60, 64], [41, 67]]) p.dot(skin, 1, x, y, 2, 2); };
const naama = (ink = R) => (p) => { p.line(W, 4, 44, 27, 45, 38, 1).line(W, 4, 52, 27, 51, 38, 1).line(ink, 3, 48, 27, 48, 37, 1); };
// 금장미를 수놓은 왕의 흰 옷
const roses = (p) => {
  p.paint(curve([[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]]), W, { tone: 0.6, detail: (x, y) => (Math.floor(x - y * 0.5 + 60) % 12 === 0 ? -0.8 : 0.2) });
  for (const [x, y] of [[14, 90], [26, 83], [24, 98], [72, 82], [84, 91], [74, 99], [38, 101], [58, 100]]) p.paint(ellipse(x, y, 3.8, 3.6), G, { tone: 1.2 }).paint(ellipse(x, y, 1.4, 1.4), R, { tone: 1 });
  for (let k = -7; k <= 7; k += 1) { const a = (k / 7) * 1.25; for (const r of [0, 1]) p.paint(ellipse(48 + Math.sin(a) * (19 + r * 6), 70 + Math.cos(a) * (11 + r * 7), 2.4, 2.6), r ? E : G, { tone: 1.6 }); }
  p.paint(shape([[48, 87], [53, 93], [48, 100], [43, 93]], { round: 0.1 }), A, { tone: 1.6 });
};

// ---- 손에 든 것

const goat = (p) => {
  p.paint(curve([[68, 104], [69, 86], [77, 76], [90, 76], [98, 86], [100, 104]]), C, { tone: 0.6, detail: strands }).paint(curve([[70, 74], [76, 62], [86, 62], [91, 72], [86, 86], [78, 90], [73, 84]]), C, { tone: 0.9 });
  p.paint(curve([[76, 64], [72, 52], [77, 46], [79, 60]]), L, { tone: 0.8 }).paint(curve([[86, 63], [92, 52], [98, 50], [91, 66]]), L, { tone: 0.6 }).paint(ellipse(93, 71, 6, 2.6, 20), C, { tone: 0.4 }).dot(B, 0, 76, 71, 3, 2).dot(B, 0, 85, 71, 3, 2).paint(curve([[77, 88], [84, 87], [80, 98]]), W, { tone: 0.6, detail: strands });
};
const ringHand = (p) => p.paint(shape([[68, 90], [98, 82], [100, 98], [72, 104]], { round: 0.3 }), R, { tone: 0.7 }).paint(ellipse(84, 82, 8, 8), G, { tone: 1 }).paint(ellipse(84, 82, 4.8, 4.8), R, { tone: 0.2 }).paint(shape([[84, 68], [89, 74], [84, 79], [79, 74]], { round: 0.1 }), A, { tone: 1.5 });
const waterskin = (p) => { p.paint(curve([[68, 80], [76, 70], [92, 72], [100, 84], [97, 102], [78, 104], [68, 94]]), L, { tone: 0.6, detail: (x, y) => (Math.sin(x * 0.7) * Math.cos(y * 0.4) > 0.5 ? -1.2 : 0.2) }).paint(limb(77, 72, 3.4, 70, 60, 2.8), L, { tone: 0.8 }).paint(ellipse(69, 57, 3, 3.4), A, { tone: 1.2 }).paint(limb(76, 70, 1.2, 96, 78, 1.2), C, { tone: 0.8 }); };
const sledge = (p) => p.paint(limb(86, 40, 2.4, 78, 104, 2.6), L, { tone: 0.7 }).paint(shape([[70, 24], [100, 30], [98, 46], [68, 40]], { round: 0.15 }), I, { tone: 0.8 });
const anklet = (p) => { p.paint(ellipse(83, 86, 14, 11), G, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.4) }).paint(ellipse(83, 86, 9, 6.4), L, { tone: -0.2 }); for (const x of [71, 77, 83, 89, 95]) p.paint(ellipse(x, 97 - Math.abs(x - 83) * 0.4, 2.4, 2.8), Y, { tone: 1 }); };
const herb = (p) => { for (const [x, y, t] of [[76, 74, -30], [84, 66, 0], [93, 74, 30], [80, 84, -14], [89, 84, 16]]) p.paint(ellipse(x, y, 4, 9, t), V, { tone: 0.8, detail: (a, b) => (Math.floor(a + b) % 5 === 0 ? -1 : 0.3) }); p.paint(limb(84, 72, 1.4, 84, 104, 1.6), V, { tone: 0.2 }).paint(limb(77, 95, 2, 92, 94, 2), C, { tone: 0.8 }); };
const fanP = (p) => p.paint(limb(84, 74, 2, 80, 104, 2.2), G, { tone: 0.8 }).paint(ellipse(86, 58, 13, 15), V, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 74, x - 85) * 12) % 2 ? -1 : 0.4) }).paint(ellipse(86, 56, 6, 7), A, { tone: 1 }).paint(ellipse(86, 56, 2.6, 3.4), N, { tone: 0.6 });
const goldBag = (p) => { purse(p); for (const [x, y] of [[72, 100], [80, 102], [90, 100], [97, 97]]) p.paint(ellipse(x, y, 4, 2.8), G, { tone: 1.4 }); };
const garland = (p) => { for (let k = 0; k < 13; k += 1) { const a = (k / 12) * Math.PI; p.paint(ellipse(83 + Math.cos(a) * 14, 78 + Math.sin(a) * 19, 3.4, 3.4), k % 3 ? Y : R, { tone: 1.1 }); } };
const kite = (p) => { p.paint(curve([[66, 88], [74, 76], [88, 74], [100, 84], [98, 96], [82, 101], [70, 98]]), L, { tone: 0.8, detail: strands }).paint(ellipse(73, 72, 6.4, 6.4), D, { tone: 1 }).paint(shape([[62, 74], [69, 70], [69, 77]], { round: 0.4 }), Y, { tone: 0.7 }).paint(curve([[82, 80], [100, 74], [104, 92], [90, 95]]), H, { tone: 0.6, detail: strands }).dot(B, 0, 71, 71, 2, 2); };
const trowel = (p) => p.paint(shape([[72, 60], [92, 64], [88, 88], [82, 90]], { round: 0.2 }), S, { tone: 0.9 }).paint(limb(84, 88, 2, 82, 94, 2), I, { tone: 0.8 }).paint(limb(82, 94, 3.6, 80, 104, 3.6), L, { tone: 0.8 });
const letterVj = (seal = R) => (p) => p.paint(shape([[66, 72], [96, 68], [99, 95], [69, 99]], { round: 0.08 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.14) % 5 === 0 && y < 88 && x > 71 && x < 93 ? -2 : 0.2) }).paint(ellipse(89, 91, 4.4, 4.4), seal, { tone: 1 });
const roundShield = (ink, boss = G) => (p) => { p.paint(ellipse(84, 86, 18, 18), L, { tone: 0.4 }).paint(ellipse(84, 86, 15.4, 15.4), ink, { tone: 0.6 }); for (const [x, y] of [[77, 79], [91, 79], [77, 93], [91, 93]]) p.paint(ellipse(x, y, 2.6, 2.6), boss, { tone: 1.1 }); p.paint(ellipse(84, 86, 4.6, 4.6), boss, { tone: 0.9 }); };
const linstock = (p) => p.paint(limb(86, 26, 1.8, 80, 104, 2), L, { tone: 0.8 }).paint(curve([[83, 28], [82, 18], [87, 8], [92, 18], [90, 28]]), R, { tone: 1.2 }).paint(ellipse(87, 22, 2.2, 4), Y, { tone: 1.4, edge: false });

// ---- 묶음

const par = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: B, lip: 6, wear: quilted(), hat: both(hang(), kullayi()), ...more });
const odia = (more) => par({ wear: quilted(Q, E), hat: knotted(Q, W), ...more });
const south = (more) => par({ wear: quilted(Z, G), hat: knotted(Z, C), ...more });
const dakhni = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: B, beard: 6, lip: 6, wear: plated(S, J, G), hat: wound({ cloth: W, peak: J }), ...more });
const luso = (more) => person({ skin: K, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: L, beard: 5, lip: 6, wear: coat(P, W, G), hat: flatcap(P, G, L), ...more });
const lady = (more) => person({ skin: T, frame: [20, 71, 9], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: sari(X), hat: both(hang(), parted, jewel()), over: both(discs(), mark()), ...more });

export const KRISHNADEVARAYA = {
  // 마맛자국이 있는 둥글고 밝은 얼굴, 금장미를 수놓은 흰 옷, 비단을 감은 높은 금빛 모자
  krishnadevaraya: person({ skin: K, frame: [24, 75, 16], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 12, hair: B, lip: 7, wear: roses, hat: both(hang(), kullayi({ cloth: G, silk: W, gem: R })), over: both(pocks, naama(), discs(E, R)) }),
  timmarasuVj: par({ skin: T, frame: [20, 77, 9], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 15, hair: W, lip: null, wear: both(draped(T, W, X, 1), cord), hat: both(shikha(W), jaw(W, 9, strands)), over: both(wrinkles, naama(), palmBook) }),
  ramalingaVj: par({ skin: M, frame: [23, 75, 15], brow: 2, thick: 5, mouth: 'smile', lip: 8, wear: both(chestBare(M), draped(M, R, G, 1)), hat: both(hang(B, frizz), sideKnot(B, R)), under: scimitar, over: scarred(33, 52) }),
  kamaVj: par({ skin: U, frame: [25, 75, 17], brow: -0.4, open: 5, thick: 5, mouth: 'shout', lip: 9, hair: I, wear: quilted(X, S), hat: both(hang(I), padded(X)), under: spear }),
  ayyamarasuVj: par({ skin: T, frame: [20, 75, 11], brow: 0.8, nose: 14, lip: 5, wear: quilted(L), hat: both(hang(), kullayi({ cloth: L, silk: X })), over(p) { p.paint(limb(70, 104, 2, 80, 80, 2), L, { tone: 0.8 }).paint(limb(80, 80, 2, 98, 70, 2), L, { tone: 0.8 }).paint(ellipse(80, 82, 6, 5.4), T, { tone: 0.6 }); } }),
  timmapaVj: par({ skin: U, frame: [20, 74, 11], brow: 1.6, open: 3, lip: 4, wear: draped(U, V, G, 1), hat: both(hang(), kullayi({ cloth: V, band: X, plain: true })), under: bow }),
  adapaVj: par({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 5, thick: 4, mouth: 'shout', lip: 7, wear: quilted(R), hat: both(hang(), padded(R)), under: scimitar }),
  trimbakaVj: par({ skin: M, frame: [24, 75, 16], brow: 0.2, thick: 4, mouth: 'smile', lip: 8, wear: quilted(D, L), hat: both(hang(), jaw(B, 1), kullayi({ cloth: C, band: L, plain: true })), over: buffalo }),
  kondamarasuVj: par({ skin: T, frame: [21, 76, 11], brow: 0, open: 3, thick: 3, nose: 13, hair: I, lip: 5, wear: quilted(W, X), hat: both(hang(I), kullayi({ cloth: X, silk: C, gem: V })), over: (p) => { letterVj(X)(p); p.paint(limb(88, 74, 1.4, 99, 46, 1.6), D, { tone: 1 }); } }),
  gopaVj: par({ skin: T, frame: [19, 73, 9], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, lip: 2, wear: both(draped(T, C, V, 1), cord), hat: shikha(B), over: both(naama(), letterVj(G)) }),
  kumaraVj: par({ skin: U, frame: [25, 76, 18], brow: 0.8, open: 3, thick: 5, mouth: 'smile', hair: E, lip: 10, wear: draped(U, X, G, 3), hat: both(hang(E), jaw(E, 4), kullayi({ cloth: R, silk: X, gem: A })), over: both(discs(), wrinkles) }),
  peddanaVj: par({ skin: T, frame: [22, 75, 13], brow: -0.6, open: 4, mouth: 'smile', hair: E, lip: 6, wear: both(draped(T, INK.india, G, 1), cord), hat: both(cap(E), sideKnot(E, INK.india)), over: both(naama(Y), wrinkles, anklet) }),
  waterVj: par({ skin: M, frame: [22, 73, 14], brow: -0.8, open: 6, thick: 3, mouth: 'smile', lip: 3, wear: rags(C, M), hat: both(cap(B, frizz), (p) => p.paint(limb(24, 31, 3, 72, 31, 3), A, { tone: 0.9, detail: wrap })), over: waterskin }),
  herbVj: par({ skin: T, frame: [20, 74, 11], brow: -0.6, open: 4, thick: 2, nose: 11, mouth: 'calm', hair: I, lip: null, lash: true, wear: sari(V, C), hat: both(hang(I), parted), over: herb }),
  mahoutVj: par({ skin: M, frame: [21, 73, 12], brow: 1, open: 5, thick: 4, mouth: 'smile', lip: 4, wear: draped(M, X, L, 1), hat: both(cap(B, frizz), turban(X, R, null, 40)), over: goad }),
  stonecutterVj: par({ skin: M, frame: [24, 75, 17], brow: 0, thick: 4, mouth: 'frown', hair: I, lip: 8, wear: chestBare(M), hat: both(cap(I, frizz), jaw(I, -2), (p) => p.paint(limb(24, 31, 3.4, 72, 31, 3.4), D, { tone: 0.9, detail: wrap })), over: both(sledge, wrinkles) }),
  figueiredoVj: luso({ frame: [22, 75, 13], brow: 0.4, mouth: 'smile', beard: 6, wear: both(coat(P, W, G), quilted(P, G)), hat: morion(S, R), under: gun }),
  // ---- 카베리강과 카투이르
  gangaVj: south({ skin: U, frame: [24, 75, 16], brow: 2, thick: 5, mouth: 'frown', lip: 9, wear: draped(U, Z, G, 3), hat: both(hang(), jaw(B, 3), kullayi({ cloth: Z, gem: V })), under: scimitar, over: discs(G, V) }),
  gateUmVj: south({ skin: M, frame: [22, 73, 14], brow: 1.6, open: 5, mouth: 'shout', lip: 5, under: spear, hat: both(hang(), padded(Z)) }),
  catuirVj: south({ skin: U, frame: [21, 77, 12], brow: 1, open: 3, thick: 4, hair: E, nose: 14, lip: 8, wear: quilted(INK.byzantium, E), hat: both(hang(E), turban(W, Z, A)), over: wrinkles }),
  moatVj: south({ skin: M, frame: [23, 74, 15], brow: -1.2, open: 7, thick: 4, mouth: 'shout', lip: 4, wear: rags(Z, M), hat: both(cap(B, frizz), turban(Z, C, null, 36)), over: roundShield(Z) }),
  // ---- 가자파티
  prataparudraVj: odia({ skin: T, frame: [23, 77, 14], brow: 1.4, thick: 4, mouth: 'frown', nose: 14, hair: I, lip: 9, wear: draped(T, Q, G, 3), hat: both(hang(I), turban(Q, W, R, 62), (p) => { for (const [x, y, t] of [[36, 6, -20], [44, 0, -4], [52, 4, 14]]) p.paint(ellipse(x, y, 3, 8, t), V, { tone: 0.8 }).paint(ellipse(x, y - 3, 1.6, 2.4), N, { tone: 0.6 }); }), over: both(discs(G, A), naama()) }),
  raghavaVj: odia({ skin: T, frame: [21, 77, 12], brow: 0.6, open: 3, hair: W, lip: 9, wear: quilted(Q, G), hat: both(hang(W), jaw(W, 6, strands), turban(W, Q, G)), under: spear, over: wrinkles }),
  towerUdVj: odia({ skin: U, frame: [19, 73, 10], brow: 1.8, open: 6, mouth: 'shout', lip: 3, wear: draped(U, Q, L, 0), hat: both(cap(), sideKnot(B, Q)), under: bow }),
  kasavaVj: odia({ skin: T, frame: [23, 74, 14], brow: 1.8, thick: 4, mouth: 'smile', lip: 7, hat: both(hang(), padded(Q, E)), under: scimitar }),
  virabhadraVj: odia({ skin: T, frame: [20, 73, 10], brow: 1.4, open: 5, thick: 3, nose: 12, lip: 3, wear: both(quilted(W, G), necklace(1, A)), hat: knotted(Q, G, A), under: scimitar, over(p) { p.paint(limb(80, 76, 2.4, 84, 100, 3.4), S, { tone: 1 }).paint(limb(74, 77, 2, 88, 74, 2), G, { tone: 1.1 }).paint(limb(80, 74, 2.4, 79, 64, 2.4), R, { tone: 0.8 }); } }),
  narahariVj: odia({ skin: U, frame: [22, 75, 13], brow: 0.8, hair: I, lip: 7, wear: quilted(A, Q), hat: both(hang(I), turban(A, Q)), over: roundShield(Q, E) }),
  uddandaVj: dakhni({ skin: U, frame: [23, 74, 15], brow: 1.6, mouth: 'frown', wear: plated(I, Q, G), hat: wound({ cloth: Q, peak: W }), under: bow }),
  praharesvaraVj: odia({ skin: T, frame: [25, 76, 18], brow: 0.4, open: 3, thick: 3, mouth: 'frown', hair: E, lip: 6, wear: both(draped(T, W, Q, 2), cord), hat: both(shikha(E), jaw(E, 2)), over: both(naama(V), wrinkles, goldBag) }),
  bodajannaVj: odia({ skin: M, frame: [24, 74, 17], brow: 2.2, open: 4, thick: 5, mouth: 'shout', lip: 8, hat: both(hang(B, frizz), padded(I, Q)), over: goad }),
  bijiliVj: dakhni({ skin: T, frame: [20, 75, 11], brow: 1, open: 3, beard: 3, wear: quilted(Q, G), hat: khud({ metal: S, trim: G, pennon: Q }), under: bow }),
  chitapVj: odia({ skin: U, frame: [22, 76, 13], brow: 1.8, open: 3, thick: 5, mouth: 'smile', nose: 14, lip: 9, wear: highland(Q, H), hat: both(hang(B, frizz), jaw(B, 5), turban(L, Q, R)), under: bow, over: patch }),
  passVj: odia({ skin: M, frame: [20, 73, 12], brow: 1, open: 5, mouth: 'smile', lip: 4, wear: rags(H, M), hat: both(hang(B, frizz), (p) => { for (const [x, t] of [[62, 16], [70, 34]]) p.paint(ellipse(x, 6, 3.4, 13, t), Q, { tone: 0.8, detail: strands }); p.paint(limb(25, 32, 2.6, 71, 32, 2.6), L, { tone: 0.9 }); }), under: bow }),
  // ---- 비자푸르와 술탄들
  tentKhanVj: dakhni({ skin: T, frame: [24, 75, 15], brow: -0.6, open: 4, mouth: 'frown', beard: 8, wear: linen(J), hat: khud({ metal: S, trim: J, plume: W }), under: scimitar, over(p) { for (const [x, y] of [[30, 44], [65, 48], [35, 63]]) p.paint(ellipse(x, y, 1.6, 2.6), A, { tone: 1.4 }); } }),
  venkojiVj: par({ skin: T, frame: [18, 76, 8], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 15, lip: 4, wear: draped(T, J, W, 1), hat: turban(R, G, null, 66), over: both(mark(Y), letterVj(J)) }),
  trabucoVj: dakhni({ skin: U, frame: [24, 74, 17], brow: 2.2, thick: 5, mouth: 'shout', beard: 4, wear: lamellae(I, J), hat: spangen({ metal: I, band: J }), over(p) { p.paint(ellipse(83, 88, 15, 14), INK.stone, { tone: 0.8, detail: (x, y) => (Math.sin(x * 0.9) * Math.cos(y * 0.8) > 0.6 ? -1.3 : 0.2) }); } }),
  gateRaVj: dakhni({ skin: T, frame: [23, 75, 14], brow: 1.4, beard: 9, hair: I, under: spear, hat: khud({ metal: I, trim: G, pennon: J }) }),
  gunnerBjVj: dakhni({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 3, beard: 5, hair: INK.ginger, wear: coat(J, B, G), hat: kulah({ cloth: J, band: G, hair: INK.ginger }), over: linstock }),
  asadVj: dakhni({ skin: F, frame: [20, 77, 10], brow: -0.2, open: 3, thick: 2, mouth: 'smile', nose: 16, beard: 8, hair: E, lip: 5, wear: cloak(J, G, coat(W, J, G)), hat: wound({ cloth: W, peak: G, gem: V }) }),
  sallyVj: dakhni({ skin: K, frame: [21, 72, 12], brow: 0.4, open: 5, thick: 2, mouth: 'calm', beard: null, lip: null, hair: B, hat: khud({ metal: S, trim: G, plume: J }), under: spear }),
  salabatVj: dakhni({ skin: T, frame: [24, 75, 16], brow: 2.6, open: 5, thick: 5, mouth: 'shout', beard: 7, wear: plated(S, R, G), hat: (p, team, skin) => { coif(p, I); khud({ metal: S, trim: G, plume: R, nasal: true })(p, team, skin); }, under: scimitar, over: scarred(61, 52) }),
  renegadeVj: luso({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, mouth: 'smile', beard: 9, wear: plated(I, J, L), hat: wound({ cloth: J, peak: P }), under: gun, over: both(patch, scarred(62, 58)) }),
  raichurCapVj: dakhni({ skin: T, frame: [22, 76, 13], brow: 1, open: 5, mouth: 'calm', beard: 10, hair: I, wear: plated(S, J, G), hat: khud({ metal: G, trim: J, gems: R }) }),
  citadelVj: dakhni({ skin: U, frame: [25, 75, 18], brow: 1.6, open: 3, thick: 4, mouth: 'frown', beard: 5, wear: lamellae(G, J), hat: wound({ cloth: J, peak: R }), over(p) { p.paint(ellipse(84, 74, 8, 8), G, { tone: 1 }).paint(ellipse(84, 74, 4, 4), J, { tone: -0.4 }).paint(limb(84, 82, 2, 84, 103, 2), G, { tone: 1 }).paint(limb(84, 97, 1.8, 92, 97, 1.8), G, { tone: 1 }).paint(limb(84, 102, 1.8, 94, 102, 1.8), G, { tone: 1 }); } }),
  gulbargaVj: dakhni({ skin: T, frame: [23, 77, 14], brow: 0.2, mouth: 'frown', beard: 12, hair: W, wear: cloak(J, E, lamellae(S, J)), hat: wound({ cloth: C, peak: J, gem: A }), over: wrinkles }),
  gulgunVj: dakhni({ skin: U, frame: [20, 73, 11], brow: 1.8, open: 5, mouth: 'shout', beard: 2, wear: linen(I), hat: spangen({ metal: S, band: J, plume: J }), over: linstock }),
  // ---- 이야기 인물
  narasimhaVj: par({ skin: T, frame: [21, 78, 10], brow: 0.6, open: 2, thick: 3, mouth: 'frown', nose: 14, hair: E, lip: 7, wear: draped(T, C, X, 2), hat: both(hang(E), kullayi({ cloth: G, gem: V })), over: wrinkles }),
  goatBoyVj: person({ skin: U, frame: [21, 69, 12], brow: -0.6, open: 7, thick: 2, mouth: 'frown', nose: 8, hair: B, wear: rags(D, U), hat: cap(B, frizz), over: goat }),
  achyutaVj: par({ skin: K, frame: [21, 74, 11], brow: -0.8, open: 4, thick: 2, lip: 3, wear: draped(K, INK.india, G, 2), hat: both(hang(), kullayi({ cloth: INK.india, gem: A })), over: discs() }),
  tirumalaVj: lady({ frame: [21, 72, 10], brow: 0.2, thick: 2, wear: both(sari(R), necklace(2)), hat: both(hang(), parted, jewel(V), flowers(W)) }),
  chinnaVj: lady({ skin: U, frame: [19, 70, 8], open: 6, wear: both(sari(X, R), necklace(3)), hat: both(hang(), parted, jewel(), flowers(Y)), over: both(discs(G, V), mark(), fanP) }),
  timmanaVj: par({ skin: U, frame: [20, 74, 10], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 16, lip: 4, wear: both(draped(U, A, G, 1), cord), hat: both(hang(), turban(A, W, null, 34)), over: both(ash, palmBook) }),
  fencerVj: par({ skin: M, frame: [22, 73, 14], brow: -1.6, open: 7, thick: 3, mouth: 'frown', lip: 3, wear: both(chestBare(M), draped(M, X, L, 0)), hat: sideKnot(B, X), under: scimitar }),
  brahminVj: par({ skin: T, frame: [19, 77, 8], brow: 0.4, open: 3, thick: 3, nose: 15, hair: W, lip: null, wear: both(rags(W, T), cord), hat: both(shikha(W), jaw(W, 12, strands)), over: both(naama(), wrinkles, cane) }),
  drummerBoyVj: person({ skin: M, frame: [21, 69, 12], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 8, hair: B, under: drum(X), wear: rags(X, M), hat: both(cap(B, frizz), (p) => p.paint(limb(24, 31, 2.8, 72, 31, 2.8), R, { tone: 0.9 })), over: kite }),
  pageVj: person({ skin: T, frame: [20, 69, 10], brow: -0.8, open: 7, thick: 1, mouth: 'calm', nose: 8, hair: B, wear: draped(T, C, X, 1), hat: both(hang(), kullayi({ cloth: C, plain: true })), over: ringHand }),
  danayakaVj: par({ skin: T, frame: [21, 75, 11], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 14, lip: 5, wear: rags(H, T), hat: hang(B, frizz), over: both(cap(B, frizz), scarred(34, 54)) }),
  sidiVj: dakhni({ skin: T, frame: [21, 75, 12], brow: -0.6, open: 5, thick: 2, mouth: 'smile', beard: 4, wear: coat(D, R, G), hat: wound({ cloth: C, peak: R, tail: false }), over: goldBag }),
  auntVj: lady({ skin: T, frame: [21, 74, 11], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 13, wear: sari(Q, E), hat: both(hang(W), cap(W), veil(Q, E)), over: both(wrinkles, mark()) }),
  jaganVj: lady({ skin: T, frame: [19, 71, 8], brow: -0.8, open: 5, mouth: 'calm', wear: both(sari(Q, W), necklace(2, A)), hat: both(hang(), parted, veil(Q, W), jewel(A)), over: both(discs(G, A), garland) }),
  ismailVj: dakhni({ skin: F, frame: [20, 74, 10], brow: 0.2, open: 4, thick: 2, nose: 14, beard: 4, hair: L, lip: 5, wear: cloak(J, G, coat(J, W, G)), hat: wound({ cloth: W, peak: J, gem: R }), over(p) { p.paint(curve([[73, 66], [95, 66], [92, 82], [86, 87], [86, 96], [92, 101], [77, 101], [83, 96], [83, 87], [76, 82]]), G, { tone: 1.1 }).paint(ellipse(84, 66, 11, 3), R, { tone: 0.6 }); } }),
  envoyVj: dakhni({ skin: K, frame: [22, 76, 13], brow: -0.4, open: 3, mouth: 'smile', beard: 9, hair: I, wear: coat(W, J, G), hat: wound({ cloth: C, peak: J, gem: G }), over: letterVj(J) }),
  luisVj: luso({ skin: F, frame: [20, 76, 10], brow: -1, open: 4, thick: 2, nose: 14, beard: null, lip: null, hair: I, wear: habit(H), hat: shaved(I, F), over: cross0 }),
  masonVj: luso({ skin: K, frame: [24, 75, 16], brow: -0.4, open: 5, thick: 4, mouth: 'frown', beard: 8, hair: I, wear: linen(D), hat: both(bowls(I), flatcap(L, D)), over: trowel }),
};
export { anklet, brocade, garland, goldBag, herb, kullayi, letterVj, linstock, naama, padded, roundShield, sledge, waterskin };
