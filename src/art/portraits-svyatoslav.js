import { INK } from './palette.js';
import { bald, banded, banner, both, caftan, cloak, curled, fringe, furs, javelins, knit, lamellae, linen, pearls, purse, ridge, roll, shaggy, shieldB, spangen, topknot, trumpet, whip } from './portraits-belisarius.js';
import { braids, crozier, jewel, long, peaked, plain, sack, scales, scarf, stole, woven } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, quill } from './portraits-jeanne.js';
import { book, bow, hairs, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 스뱌토슬라프 편의 인물. 스뱌토슬라프의 민머리와 한 가닥 머리, 긴 콧수염, 진주 둘과 붉은 돌의 귀고리, 깨끗한 흰 옷은 레온 디아코노스의 글을 따랐다.
// 뾰족투구와 사슬 옷, 관자놀이 고리는 그 무렵의 유물을 참고했고, 나머지 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night;
const O = INK.rusi, K = INK.khazar, M = INK.alania, F = INK.vyatich, U = INK.preslav, Z = INK.pecheneg, P = INK.romaioi;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 머리

// 한쪽으로 늘어뜨린 머리 한 가닥만 남긴 민머리와 귀고리
const sidelock = (hair = D) => (p) => {
  p.paint(curve([[44, 19], [52, 10], [66, 9], [77, 18], [83, 36], [84, 56], [79, 67], [76, 53], [73, 35], [65, 22], [54, 20]]), hair, { tone: 0.6, detail: strands }).paint(limb(77, 56, 1.8, 84, 55, 1.8), R, { tone: 0.9 });
  p.paint(ellipse(23, 59, 4.2, 4.6), Q, { tone: 1 }).paint(ellipse(23, 59, 2, 2.4), INK.pale, { tone: 0 });
  p.paint(ellipse(19, 65, 2.4, 2.4), W, { tone: 1.2 }).paint(ellipse(27, 65, 2.4, 2.4), W, { tone: 1.2 }).paint(ellipse(23, 67, 2.5, 3), R, { tone: 1.3 });
};
const cone = (metal = S, band = null, nasal = true) => (p, team) => spangen({ metal, band: band ?? team, nasal })(p, team);
export const coned = (metal, band, plume) => spangen({ metal, band, plume, nasal: true });
// 관자놀이에 매단 일곱 잎 고리
const temple = (p) => { for (const x of [21, 75]) { p.paint(ellipse(x, 50, 5.4, 5.4), E, { tone: 1 }).paint(ellipse(x, 49, 2.6, 2.6), INK.pale, { tone: 0.2 }); for (const t of [-1, 0, 1]) p.paint(ellipse(x + t * 4.4, 56 - Math.abs(t) * 2, 1.8, 2.6), E, { tone: 0.8 }); } };
// 챙을 접어 올린 높은 펠트 모자
const felt = (cloth = C, brim = null) => (p, team) => {
  hairs(B)(p);
  p.paint(curve([[27, 30], [31, 8], [40, -8], [56, -9], [65, 6], [70, 28], [48, 25]]), cloth, { tone: 0.6, detail: (x, y) => (mod(y * 0.7 + x * 0.2, 7) === 0 ? -1 : 0.2) });
  p.paint(curve([[18, 34], [22, 16], [36, 23], [48, 25], [60, 23], [74, 16], [78, 34], [64, 31], [48, 32], [32, 31]]), brim ?? team, { tone: 0.8 }).paint(limb(23, 18, 1.4, 37, 24, 1.4), G, { tone: 1 }).paint(limb(59, 24, 1.4, 73, 18, 1.4), G, { tone: 1 });
};
// 양털로 만든 둥근 모자
const fleece = (wool = H, top = null) => (p, team) => {
  p.paint(curve([[20, 36], [17, 18], [26, 3], [42, -4], [56, -4], [71, 3], [79, 18], [76, 36], [62, 31], [48, 29], [34, 31]]), wool, { tone: 0.5, detail: (x, y) => (Math.hypot(mod(x + mod(y / 5, 2) * 3, 6) - 3, mod(y, 5) - 2) < 1.7 ? 0.8 : -0.7) }).paint(curve([[34, 0], [48, -6], [62, 0], [56, 5], [40, 5]]), top ?? team, { tone: 0.8 });
};
// 투구에 감은 천
const wound = (metal = S, cloth = null) => (p, team) => {
  spangen({ metal, band: G })(p, team);
  p.paint(curve([[18, 36], [20, 24], [34, 19], [62, 19], [76, 24], [78, 36], [62, 31], [48, 30], [34, 31]]), cloth ?? team, { tone: 0.7, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.4, 6) === 0 ? -1.2 : 0.3) });
};
// 황제의 관. 십자가와 늘어뜨린 진주
const imperial = (p) => {
  fringe(Y)(p);
  p.paint(shape([[22, 32], [22, 16], [48, 11], [74, 16], [74, 32], [48, 28]], { round: 0.15 }), Q, { tone: 0.9 }).paint(limb(48, 11, 1.6, 48, 0, 1.6), Q, { tone: 1.2 }).paint(limb(43, 4, 1.6, 53, 4, 1.6), Q, { tone: 1.2 });
  for (const [x, ink] of [[29, A], [38, R], [48, V], [58, R], [67, A]]) p.paint(ellipse(x, 22, 2.8, 3.2), ink, { tone: 1 });
  for (const x of [21, 75]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(x, 38 + k * 5, 2, 2.2), W, { tone: 1.1 });
};
const cowl = (cloth) => (p) => p.paint(curve([[16, 84], [16, 34], [28, 8], [48, 0], [68, 8], [80, 34], [80, 84], [73, 72], [72, 42], [64, 27], [48, 22], [32, 27], [24, 42], [23, 72]]), cloth, { tone: 0.3, detail: (x, y) => (mod(x + y * 0.3, 9) === 0 ? -1 : 0.2) });
const vine = (p) => { p.paint(limb(24, 30, 2.4, 72, 30, 2.4), L, { tone: 0.8 }); for (let k = 0; k < 6; k += 1) p.paint(ellipse(28 + k * 8, 27, 3, 5.4, k % 2 ? 24 : -24), V, { tone: k % 2 ? 0.6 : 1 }); };

// ---- 입은 것과 든 것

// 깨끗한 흰 옷. 목둘레에만 붉은 띠
const white = (p, team) => { linen(W)(p, team); p.paint(curve([[34, 73], [48, 87], [62, 73], [66, 76], [48, 93], [30, 76]]), O, { tone: 0.8, detail: (x) => (mod(x, 5) === 0 ? 1.4 : 0) }); };
export const chain = (over) => both(mail, (p, team) => p.paint(curve([[2, 104], [8, 84], [28, 74], [42, 78], [34, 92], [28, 104]]), over ?? team, { tone: 0.4, detail: (x, y) => (mod(x + y * 0.3, 8) === 0 ? -1 : 0.2) }).paint(ellipse(38, 79, 4.4, 4.4), G, { tone: 1.1 }));
const bridle = (p) => {
  p.paint(ellipse(82, 82, 13, 13), L, { tone: 0.9 }).paint(ellipse(82, 82, 9.4, 9.4), INK.night, { tone: 0.4 }).paint(limb(70, 90, 2, 56, 104, 2), L, { tone: 0.8 }).paint(limb(92, 90, 2, 98, 104, 2), L, { tone: 0.6 });
  for (const [x, y] of [[69, 82], [95, 82]]) p.paint(ellipse(x, y, 4, 4), I, { tone: 1.4 }).paint(ellipse(x, y, 1.8, 1.8), B, { tone: 0.4 });
};
const oar = (p) => p.paint(limb(80, 104, 2.2, 85, 36, 2), L, { tone: 0.9 }).paint(curve([[86, 40], [78, 26], [79, 6], [87, -4], [95, 6], [95, 26]]), D, { tone: 0.9, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) });
const mace = (p) => { p.paint(limb(78, 104, 2.4, 86, 34, 2.2), L, { tone: 0.8 }).paint(ellipse(87, 24, 10, 11), I, { tone: 1 }); for (const t of [-1, 0, 1]) p.paint(limb(87 + t * 7, 15, 1.8, 87 + t * 7, 33, 1.8), S, { tone: 1.1 }); };
const skewer = (p) => { p.paint(limb(72, 104, 1.4, 90, 40, 1.2), I, { tone: 1 }); for (const [x, y] of [[80, 76], [83, 66], [86, 56], [88.6, 47]]) p.paint(curve([[x - 8, y - 2], [x + 6, y - 5], [x + 9, y + 1], [x - 5, y + 5]]), INK.mahogany, { tone: 0.8, detail: (u, v) => (mod(u - v, 5) === 0 ? 1.4 : 0) }); };
const herb = (p) => { p.paint(limb(80, 104, 1.6, 84, 66, 1.4), V, { tone: 0.4 }); for (const [x, y, t] of [[78, 72, -40], [90, 70, 40], [80, 60, -24], [89, 58, 28], [84, 50, 0]]) p.paint(ellipse(x, y, 3.6, 8, t), V, { tone: 0.9 }); };
const pigeon = (p) => p.paint(curve([[62, 92], [70, 80], [82, 77], [90, 70], [96, 74], [94, 82], [90, 94], [76, 100], [58, 101]]), E, { tone: 0.6, detail: strands }).paint(ellipse(92, 73, 5, 4.8), E, { tone: 0.9 }).paint(shape([[96, 72], [101, 74], [96, 76]]), Q, { tone: 0.8 }).dot(B, 0, 92, 72, 2, 2);
const ploughs = (p) => p.paint(limb(98, 44, 2.4, 70, 96, 3), L, { tone: 0.8 }).paint(limb(80, 58, 2, 92, 70, 2), L, { tone: 0.8 }).paint(shape([[72, 88], [80, 98], [62, 105], [60, 98]], { round: 0.1 }), I, { tone: 1.1 });
const letter = (p) => p.paint(shape([[62, 76], [98, 72], [101, 100], [66, 104]], { round: 0.06 }), D, { tone: 0.9, detail: (x, y) => (mod(y * 1.0 + x * 0.1, 6) === 0 ? -1.4 : 0.2) });
const swordGift = (p) => { p.paint(curve([[56, 92], [78, 82], [101, 86], [101, 104], [58, 104]]), P, { tone: 0.8 }); p.paint(limb(60, 88, 2.4, 100, 78, 2.2), S, { tone: 1.2 }).paint(limb(66, 80, 2, 70, 94, 2), G, { tone: 1.2 }).paint(ellipse(58, 89, 3.6, 3.6), G, { tone: 1.2 }); };
const toy = (p) => p.paint(limb(84, 104, 1.6, 90, 58, 1.4), L, { tone: 0.8 }).paint(shape([[91, 48], [95, 58], [86, 58]], { round: 0.4 }), S, { tone: 1 });
const brickS = (p) => { for (const [x, y] of [[70, 93], [87, 92], [78, 83]]) p.paint(shape([[x - 9, y - 3], [x + 9, y - 4], [x + 9, y + 7], [x - 9, y + 8]], { round: 0.1 }), W, { tone: 0.3 }); };
const chart = (p) => p.paint(shape([[58, 80], [98, 74], [102, 102], [62, 104]], { round: 0.05 }), C, { tone: 0.8 }).paint(curve([[66, 98], [72, 90], [80, 92], [86, 82], [96, 80], [96, 83], [88, 85], [82, 95], [73, 93], [68, 100]]), A, { tone: 0.7 });
const cross = (p) => p.paint(limb(48, 84, 1.4, 48, 98, 1.4), G, { tone: 1.2 }).paint(limb(43, 89, 1.4, 53, 89, 1.4), G, { tone: 1.2 });
const camel = (cloth, trim) => caftan(cloth, trim);

// ---- 묶음

// 레온이 적은 푸른 눈
const blue = (p) => { for (const x of [38, 58]) p.paint(ellipse(x, 48.6, 2.3, 2.4), INK.sea, { tone: 0.9, edge: false }).paint(ellipse(x, 48.6, 1.2, 1.4), B, { tone: -2, edge: false }).paint(ellipse(x - 0.9, 47.6, 0.7, 0.7), W, { tone: 3, edge: false }); };

const rus = (more) => person({ skin: INK.pale, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, hair: D, ...more });
const greek = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 14, hair: B, ...more });
const nomad = (more) => person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 12, hair: B, lip: 7, ...more });
const lady = (more) => person({ skin: INK.pale, frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', hair: D, ...more });
const robeOf = (cloth) => (p) => stole(cloth)(p);

// 어린 날에는 머리를 밀지 않았고 콧수염도 귀고리도 없다
const child = rus({ frame: [21, 68, 14], brow: 0.6, open: 6, thick: 3, mouth: 'calm', nose: 8, hair: D, wear: white, hat: curled(D), over: blue });
const grown = rus({ frame: [22, 74, 14], brow: 1.4, open: 5, thick: 5, mouth: 'calm', nose: 11, lip: 11, wear: white, hat: sidelock(D), over: blue });

export const SVYATOSLAV = {
  // 루시
  svyatoslav: (p, team) => (p.age === 'young' ? child : grown)(p, team),
  sveneldRU: rus({ frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 8, hair: E, lip: 9, wear: chain(O), hat: coned(S, G, O), over: wrinkles, under: spear }),
  asmudRU: rus({ frame: [20, 76, 10], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 12, hair: W, lip: 6, wear: furs(L, H), hat: both(bald(W), jewel(A)), over: both(wrinkles, staff) }),
  preticzRU: rus({ frame: [23, 74, 15], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 5, hair: Y, lip: 7, wear: scales(L, O), hat: knit(A, L), over: trumpet }),
  ikmorRU: rus({ frame: [26, 77, 18], brow: 1.2, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 6, hair: Y, lip: 8, wear: chain(L), hat: hairs(Y), under: axe }),
  sphengelRU: rus({ frame: [24, 75, 16], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 3, hair: L, lip: 9, wear: chain(B), hat: cone(I, R), under: shieldB(O, W), over: scarred(33, 52) }),
  kalokyrRU: greek({ frame: [19, 75, 9], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 5, lip: 3, wear: both(cloak(Q, P, linen(C)), cross), hat: curled(B, G), over: purse }),
  boyRU: rus({ frame: [19, 69, 12], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 8, hair: Y, wear: plain(C), hat: curled(Y), over: bridle }),
  maidenRU: lady({ frame: [20, 73, 10], brow: 1.4, open: 5, thick: 3, mouth: 'calm', nose: 11, hair: Y, wear: chain(O), hat: braids(Y, O), under: shieldB(O, G) }),
  volkhvRU: rus({ frame: [19, 77, 9], brow: 0.6, open: 5, thick: 3, mouth: 'calm', nose: 15, beard: 13, hair: E, lip: 7, wear: furs(W, L), hat: both(hairs(E), vine), over: both(wrinkles, herb) }),
  varangRU: rus({ frame: [24, 75, 16], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 9, hair: R, lip: 9, wear: furs(N, H), hat: spangen({ metal: I, band: G, cheeks: false, nasal: true }), under: axe }),
  bowRU: rus({ frame: [19, 73, 10], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, hair: L, lip: 2, wear: furs(F, L), hat: shaggy(F, Y), under: bow }),
  oarRU: rus({ frame: [24, 74, 16], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 5, hair: L, lip: 6, wear: plain(O), hat: knit(A, W), over: oar }),
  cookRU: rus({ frame: [25, 73, 17], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 10, hair: D, lip: 4, wear: both(plain(L), (p) => p.paint(shape([[32, 82], [64, 82], [68, 104], [28, 104]], { round: 0.1 }), C, { tone: 0.6 })), hat: roll(C, D), over: skewer }),
  magyarRU: nomad({ frame: [21, 74, 12], brow: 1.2, mouth: 'smile', lip: 9, hair: L, wear: camel(R, G), hat: both(braids(L, G), peaked(L, H, L)), under: bow }),
  bulgarAllyRU: greek({ frame: [22, 74, 13], brow: 0.8, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 3, hair: L, lip: 6, wear: furs(U, C), hat: fleece(L, U), under: spear }),
  // 이야기 속 사람들
  olgaRU: lady({ frame: [20, 74, 9], brow: 0.8, open: 5, mouth: 'calm', nose: 13, hair: E, wear: both(woven(A, G, W), cross), hat: both(scarf(W, E), jewel(R), temple), over: wrinkles }),
  sparrowRU: rus({ frame: [19, 76, 9], brow: -0.6, mouth: 'smile', nose: 14, beard: 9, hair: W, lip: 5, wear: plain(F), hat: knit(L, C), over: both(wrinkles, pigeon) }),
  ploughRU: rus({ frame: [22, 74, 14], brow: -0.2, mouth: 'smile', nose: 13, beard: 6, hair: Y, lip: 6, wear: plain(C), hat: fringe(Y, F), over: ploughs }),
  kyivRU: rus({ frame: [18, 74, 8], brow: -0.8, open: 6, thick: 2, mouth: 'frown', nose: 13, hair: L, lip: 3, wear: cloak(H, null, linen(C)), hat: fringe(L), over: letter }),
  novgorodRU: rus({ frame: [23, 76, 14], brow: 1, mouth: 'calm', nose: 13, beard: 10, hair: D, lip: 8, wear: furs(N, W), hat: shaggy(N, W), over: purse }),
  dobrynyaRU: rus({ frame: [24, 75, 15], brow: 0.6, open: 3, mouth: 'smile', nose: 12, beard: 7, hair: B, lip: 9, wear: caftan(A, G), hat: shaggy(A, L) }),
  yaropolkRU: rus({ frame: [20, 71, 12], brow: 0.6, open: 5, mouth: 'calm', nose: 11, hair: D, wear: cloak(O, G, linen(W)), hat: both(fringe(D), jewel(R)) }),
  olegRU: rus({ frame: [20, 69, 13], brow: 0, open: 6, thick: 2, mouth: 'calm', nose: 9, hair: Y, wear: furs(F, H), hat: curled(Y) }),
  vladimirRU: rus({ frame: [21, 67, 14], brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 7, hair: D, wear: furs(C, H), hat: shaggy(R, H), over: toy }),
  envoyRU: greek({ frame: [19, 76, 9], brow: 1, open: 4, mouth: 'frown', nose: 15, beard: 5, lip: 3, hair: I, wear: cloak(P, G, linen(W)), hat: roll(W, I), over: letter }),
  chroniclerRU: rus({ frame: [19, 77, 8], brow: 0.4, mouth: 'calm', nose: 15, beard: 12, hair: E, lip: 6, wear: robeOf(B), hat: cowl(B), over: both(wrinkles, book) }),
  leonRU: greek({ frame: [18, 74, 8], brow: -0.4, open: 5, thick: 2, mouth: 'calm', nose: 15, beard: 3, lip: 2, wear: robeOf(P), hat: fringe(B), over: quill }),
  giftRU: greek({ frame: [22, 73, 14], brow: -0.8, open: 6, thick: 2, mouth: 'smile', nose: 11, wear: cloak(A, G, linen(W)), hat: fringe(L, G), over: swordGift }),
  scribeRU: greek({ frame: [18, 75, 8], brow: -0.2, open: 4, thick: 2, mouth: 'frown', nose: 14, chin: 3, hair: I, wear: both(linen(C), cross), hat: bald(I), over: both(wrinkles, quill) }),
  visitorRU: lady({ frame: [21, 69, 13], brow: -0.4, open: 7, nose: 8, hair: B, wear: (p) => { linen(Q)(p); for (const x of [33, 63]) p.paint(limb(x, 75, 3, x - (x < 48 ? 2 : -2), 104, 3), A, { tone: 0.8 }); }, hat: both(braids(B, R)) }),
  guideRU: rus({ frame: [22, 74, 13], brow: -0.2, mouth: 'smile', nose: 12, beard: 1, hair: I, lip: 3, wear: (p) => { linen(N)(p); p.paint(limb(48, 80, 1, 48, 104, 1), E, { tone: 1 }); }, hat: fringe(I), over: chart }),
  // 하자르
  kaganRU: nomad({ frame: [22, 76, 13], brow: 1.2, mouth: 'calm', nose: 14, beard: 7, hair: I, wear: both(cloak(K, G, scales(G, K)), pearlsOn), hat: both(hairs(I), spangen({ metal: G, band: K, plume: W })), over: wrinkles }),
  tarkhanRU: nomad({ frame: [20, 73, 11], brow: 1.8, mouth: 'smile', wear: lamellae(S, K), hat: both(braids(B, K), spangen({ metal: I, band: K })), under: bow }),
  sarkelRU: nomad({ frame: [24, 75, 16], brow: 0.8, open: 4, mouth: 'frown', nose: 13, beard: 8, hair: I, wear: furs(K, H), hat: peaked(K, H, I), over: both(wrinkles, brickS) }),
  brickRU: nomad({ frame: [19, 72, 11], brow: 0.2, open: 6, mouth: 'shout', nose: 11, lip: 3, wear: caftan(C, K), hat: shaggy(K, L), under: bow }),
  // 야시와 카소그
  yasRU: greek({ skin: INK.pale, frame: [21, 76, 11], brow: 1.6, mouth: 'calm', nose: 16, beard: 6, hair: L, lip: 7, wear: furs(M, H), hat: fleece(W, M), under: sword }),
  yasBowRU: greek({ skin: INK.pale, frame: [19, 73, 10], brow: 0.8, open: 5, mouth: 'smile', nose: 15, hair: L, lip: 4, wear: caftan(M, G), hat: peaked(M, W, L), under: bow }),
  kasogRU: greek({ frame: [23, 76, 14], brow: 2, mouth: 'frown', nose: 15, beard: 10, hair: B, lip: 9, wear: mail, hat: spangen({ metal: S, band: M, nasal: true }), under: spear, over: scarred(60, 50) }),
  kasogRiderRU: greek({ frame: [20, 73, 11], brow: 1, open: 5, mouth: 'shout', nose: 14, lip: 5, wear: cloak(B, null, mail), hat: fleece(B, M), under: whip }),
  // 뱌티치
  vyatichRU: rus({ frame: [22, 77, 12], brow: 0.8, mouth: 'frown', nose: 14, beard: 11, hair: E, lip: 8, wear: furs(F, L), hat: shaggy(F, L), over: both(wrinkles, staff) }),
  vyatichBowRU: lady({ frame: [20, 73, 10], brow: 1.2, open: 5, thick: 3, nose: 11, hair: Y, wear: plain(F), hat: both(braids(Y, C), (p, team) => p.paint(limb(24, 30, 3, 72, 30, 3), team, { tone: 0.9 }), temple), under: bow }),
  // 불가리아
  bulgarGenRU: greek({ frame: [23, 75, 14], brow: 1.6, mouth: 'frown', nose: 14, beard: 7, hair: L, lip: 8, wear: cloak(U, G, scales(S, U)), hat: spangen({ metal: S, band: U, plume: C }), under: sword }),
  bulgarShoreRU: greek({ frame: [21, 73, 13], brow: 0.6, open: 5, mouth: 'shout', nose: 12, beard: 1, hair: B, lip: 5, wear: lamellae(L, U), hat: fleece(H, U), under: spear }),
  pereyaslavRU: greek({ frame: [22, 76, 12], brow: 1.8, open: 4, mouth: 'frown', nose: 15, beard: 9, hair: I, lip: 7, wear: both(caftan(U, G), cross), hat: shaggy(U, W), over: wrinkles, under: sword }),
  pereyaslavBowRU: greek({ frame: [19, 72, 11], brow: 1, open: 5, mouth: 'calm', nose: 12, hair: L, lip: 3, wear: furs(U, L), hat: peaked(U, L, L), under: bow }),
  philipRU: greek({ frame: [21, 76, 11], brow: 0.2, mouth: 'frown', nose: 16, beard: 6, hair: E, lip: 4, wear: cloak(C, U, lamellae(S)), hat: ridge({ metal: S, crest: U }), over: wrinkles }),
  philipWallRU: greek({ frame: [18, 72, 9], brow: -0.6, open: 7, mouth: 'shout', nose: 13, wear: linen(D), hat: knit(U, C), over: trumpet }),
  // 페체네그
  pechenegRU: nomad({ frame: [23, 75, 15], brow: 0.8, mouth: 'smile', nose: 13, chin: 7, lip: 9, wear: both(caftan(Z, R), mail0), hat: felt(C, Z), under: sword }),
  pechenegRiderRU: nomad({ frame: [21, 72, 13], brow: -0.4, open: 4, mouth: 'smile', nose: 10, lip: 4, wear: furs(Z, L), hat: felt(L, Z), under: whip }),
  kuryaRU: nomad({ frame: [22, 76, 13], brow: 2.2, mouth: 'calm', nose: 14, chin: 9, hair: I, lip: 11, wear: furs(B, Z), hat: felt(B, G), under: sword, over: scarred(34, 50) }),
  kuryaBowRU: nomad({ frame: [19, 73, 11], brow: 1.2, open: 4, mouth: 'shout', nose: 11, lip: 6, wear: caftan(L, Z), hat: topknot(B, Z), under: bow }),
  // 동로마
  tzimiskesRU: greek({ skin: INK.pale, frame: [21, 73, 12], brow: 0.8, open: 5, mouth: 'calm', nose: 13, beard: 3, hair: Y, lip: 6, wear: both(lamellae(Q, P), cross), hat: imperial, under: spear }),
  sklerosRU: greek({ frame: [22, 76, 13], brow: 1.8, mouth: 'frown', nose: 16, beard: 7, hair: I, lip: 7, wear: cloak(P, null, lamellae(S, G)), hat: wound(Q, P), over: wrinkles, under: sword }),
  thraceRU: greek({ frame: [23, 74, 15], brow: 0.4, mouth: 'frown', nose: 13, beard: 4, lip: 5, wear: cloak(R, null, lamellae(I, P)), hat: wound(I, R), under: banner(P) }),
  anatolikRU: greek({ skin: INK.tan, frame: [20, 74, 11], brow: 0.8, open: 5, mouth: 'shout', nose: 15, beard: 2, lip: 4, wear: scales(S, P), hat: wound(S, A), under: long }),
  immortalRU: greek({ frame: [21, 72, 13], brow: 1.2, open: 5, mouth: 'shout', nose: 12, wear: scales(Q, P), hat: spangen({ metal: Q, band: P, plume: R }), under: mace }),
  lancerRU: greek({ frame: [22, 75, 13], brow: 1.6, mouth: 'smile', nose: 15, beard: 5, hair: L, lip: 6, wear: lamellae(S, P), hat: both(wound(S, P), veilMail), under: long }),
  slingRU: greek({ skin: INK.tan, frame: [20, 73, 12], brow: 0, open: 6, mouth: 'shout', nose: 12, beard: 0, lip: 2, wear: plain(P), hat: roll(C, B), over: sack }),
  lalakonRU: greek({ skin: INK.tan, frame: [26, 76, 18], brow: 2, thick: 5, mouth: 'smile', nose: 13, beard: 8, lip: 8, wear: lamellae(I, R), hat: wound(I, P), under: mace }),
  petrosRU: greek({ frame: [23, 73, 15], brow: 0.8, open: 4, thick: 2, mouth: 'calm', nose: 12, hair: L, wear: cloak(W, P, lamellae(Q)), hat: wound(Q, W), under: spear }),
  campRU: greek({ skin: INK.tan, frame: [23, 73, 16], brow: -0.6, open: 5, mouth: 'smile', nose: 11, beard: 2, lip: 4, wear: plain(L), hat: knit(D, L), over: sack }),
  patrolRU: greek({ frame: [20, 74, 11], brow: 1.4, open: 5, mouth: 'shout', nose: 15, chin: 4, lip: 5, wear: cloak(A, null, lamellae(L)), hat: wound(S, A), over: trumpet }),
  kourkouasRU: greek({ frame: [24, 74, 16], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 4, hair: L, lip: 6, wear: scales(Q, R), hat: spangen({ metal: Q, band: R, plume: P }), under: sword }),
  engineerRU: greek({ frame: [18, 75, 8], brow: -0.4, open: 6, thick: 2, mouth: 'frown', nose: 15, beard: 2, hair: I, lip: 2, wear: plain(D), hat: roll(P, I), over: hammer }),
  anemasRU: greek({ skin: INK.tan, frame: [20, 74, 10], brow: 1.6, open: 5, thick: 3, mouth: 'calm', nose: 15, beard: 2, lip: 4, wear: scales(S, V), hat: wound(S, V), under: sword }),
  theodorosRU: greek({ frame: [23, 74, 15], brow: 0.4, open: 5, mouth: 'smile', nose: 13, beard: 5, hair: Y, lip: 5, wear: lamellae(G, P), hat: wound(S, Q), under: spear }),
};
function pearlsOn(p) { for (let k = -4; k <= 4; k += 1) p.paint(ellipse(48 + k * 5, 90 - Math.abs(k) * 3, 2, 2.2), W, { tone: 1.1 }); }
function mail0(p) { p.paint(curve([[30, 74], [48, 88], [66, 74], [76, 80], [66, 98], [48, 102], [30, 98], [20, 80]]), S, { tone: 0.3, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) }); }
function veilMail(p) { p.paint(curve([[27, 52], [34, 57], [48, 59], [62, 57], [69, 52], [70, 72], [60, 84], [48, 87], [36, 84], [26, 72]]), I, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) }); }
function hammer(p) { p.paint(limb(76, 104, 2, 86, 58, 2), L, { tone: 0.9 }).paint(shape([[76, 50], [97, 54], [95, 65], [74, 61]], { round: 0.15 }), I, { tone: 1.1 }); }
