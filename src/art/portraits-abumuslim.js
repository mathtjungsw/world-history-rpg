import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { banner, both, caftan, cloak, desert, fringe, furs, jar, kulah, lamellae, linen, patch, purse, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { flowing, hood, mop, turban } from './portraits-cyrus.js';
import { person } from './portraits-goryeo.js';
import { book, bow, coif, scarred, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { coat, drum, khud, plated, wound } from './portraits-timur.js';
import { hairline, strands } from './portrait-parts.js';
import { folds } from './portraits-west.js';

// 아부 무슬림 편의 인물. 아부 무슬림의 키 작고 가무잡잡한 모습, 큰 눈과 넓은 이마, 숱 많은 수염과 긴 머리, 웃지 않는 얼굴은 이븐 할리칸의 인명사전에 나온다.
// 아바스 사람들의 검은 옷은 타바리에 나온다. 다른 사람들의 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, E = INK.silver, Y = INK.yellow, K = INK.skin;
const M = INK.abbasid, O = INK.umayyad, Q = INK.sogd, Z = INK.syria, J = INK.arab;

// ---- 손에 든 것

// 이름과 마을을 적은 장부와 갈대 붓
const ledger = (p) => {
  p.paint(shape([[64, 72], [81, 76], [82, 102], [66, 99]], { round: 0.08 }), C, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 4 === 0 && x > 67 && x < 79 ? -2 : 0.2) }).paint(shape([[81, 76], [99, 70], [100, 97], [82, 102]], { round: 0.08 }), C, { tone: 1.1, detail: (x, y) => (Math.floor(y + x * 0.3) % 4 === 0 && x > 84 && x < 96 ? -2 : 0.2) });
  p.paint(limb(81, 76, 1.2, 82, 102, 1.2), L, { tone: 0.6 }).paint(limb(90, 80, 1.3, 98, 54, 1.5), D, { tone: 0.9 }).paint(ellipse(89.6, 82, 1.4, 1.8), B, { tone: 0.4 });
};
const saddle = (p) => {
  p.paint(curve([[62, 90], [64, 70], [72, 62], [77, 76], [87, 78], [92, 62], [99, 66], [101, 92], [90, 101], [72, 101]]), L, { tone: 0.8, detail: folds }).paint(curve([[70, 82], [94, 82], [92, 92], [74, 92]]), R, { tone: 0.6 });
  for (const [x, y] of [[70, 66], [95, 66]]) p.paint(ellipse(x, y, 3, 3.4), G, { tone: 1.2 });
  p.paint(ellipse(82, 100, 5, 5.6), S, { tone: 1 }).paint(ellipse(82, 101, 2.6, 3), L, { tone: 0.1 });
};
const torchAm = (p) => {
  p.paint(limb(82, 52, 2.8, 78, 104, 2.6), L, { tone: 0.7 }).paint(curve([[74, 54], [70, 34], [78, 40], [82, 18], [88, 34], [96, 28], [92, 52]]), R, { tone: 1 }).paint(curve([[77, 54], [76, 42], [82, 32], [88, 44], [88, 54]]), Y, { tone: 1.2 }).paint(ellipse(82, 48, 3.4, 5), W, { edge: false, tone: 1 });
};
// 도장을 반만 찍은 편지
const sealed = (half) => (p) => {
  p.paint(shape([[66, 70], [96, 66], [99, 96], [69, 100]], { round: 0.08 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.14) % 5 === 0 && y < 86 && x > 71 && x < 93 ? -2 : 0.2) });
  p.paint(ellipse(84, 90, 6, 6), R, { tone: 0.9, clip: half ? (x) => x < 84 : () => true }).paint(ellipse(84, 90, 2.6, 2.8), G, { tone: 1.2, clip: half ? (x) => x < 84 : () => true });
};
const balanceAm = (p) => {
  p.paint(limb(83, 54, 1.8, 83, 62, 1.8), G, { tone: 1 }).paint(limb(68, 62, 1.6, 98, 61, 1.6), G, { tone: 1.2 });
  for (const [x, y] of [[70, 86], [96, 80]]) { for (const dx of [-5, 5]) p.line(G, 3, x, y - 22, x + dx, y, 1); p.paint(curve([[x - 8, y], [x + 8, y], [x + 4, y + 6], [x - 4, y + 6]]), G, { tone: 0.8 }); }
  for (const [x, y] of [[67, 84], [72, 84], [70, 81]]) p.paint(ellipse(x, y, 2.8, 2.2), E, { tone: 1.3 });
};
const pigeon = (p) => {
  p.paint(curve([[66, 88], [72, 76], [86, 72], [98, 80], [102, 90], [90, 97], [74, 97]]), I, { tone: 0.9, detail: strands }).paint(ellipse(72, 72, 6.4, 6.6), I, { tone: 1.1 }).paint(shape([[61, 73], [67, 70], [67, 75]], { round: 0.2 }), D, { tone: 0.8 }).paint(ellipse(74, 79, 6, 3), INK.byzantium, { tone: 0.9 });
  p.paint(curve([[80, 80], [94, 80], [101, 92], [86, 91]]), E, { tone: 0.8, detail: strands }).dot(B, 0, 70, 71, 2, 2);
};
const hen = (p) => {
  p.paint(curve([[68, 88], [72, 76], [84, 80], [96, 70], [101, 84], [93, 98], [76, 99]]), H, { tone: 0.9, detail: strands }).paint(ellipse(74, 72, 6, 6.6), H, { tone: 1 }).paint(curve([[70, 66], [72, 60], [75, 64], [78, 60], [79, 67]]), R, { tone: 1 }).paint(shape([[64, 73], [69, 71], [69, 75]], { round: 0.2 }), Y, { tone: 0.9 }).paint(ellipse(70, 79, 2, 3), R, { tone: 0.9 }).dot(B, 0, 72, 71, 2, 2);
};
const shield = shieldB(M, E);
const teaBowl = (p) => p.paint(curve([[70, 76], [97, 76], [92, 91], [75, 91]]), A, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? 1 : 0) }).paint(ellipse(83.5, 76, 13.6, 4), W, { tone: 0.9 }).paint(ellipse(83.5, 76.6, 11, 2.8), L, { tone: 0.6 });
const reins = (p) => { p.paint(limb(70, 104, 2, 80, 80, 2), L, { tone: 0.8 }).paint(limb(80, 80, 2, 98, 70, 2), L, { tone: 0.8 }).paint(ellipse(80, 82, 6, 5.4), T, { tone: 0.6 }); };
// 겉옷을 들추면 보이는 새 베 수의
const shroud = (p) => p.paint(curve([[36, 74], [48, 82], [60, 74], [66, 104], [30, 104]]), W, { tone: 1.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? -0.7 : 0.2) }).paint(limb(35, 74, 2, 29, 104, 2.4), M, { tone: 1.2 }).paint(limb(61, 74, 2, 67, 104, 2.4), M, { tone: 1.2 });
const veins = (p) => { p.line(U, 1, 34, 37, 38, 36, 1).line(U, 1, 58, 36, 62, 37, 1); };
const bandaged = (p) => p.paint(curve([[23, 36], [22, 24], [36, 15], [60, 15], [74, 24], [73, 36], [60, 28], [36, 28]]), C, { tone: 0.7, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.3) });
const oud = (p) => {
  p.paint(curve([[66, 98], [66, 82], [76, 72], [90, 78], [96, 92], [88, 104], [72, 104]]), L, { tone: 1, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.3) }).paint(ellipse(81, 89, 4.6, 4.6), B, { tone: 0.2 }).paint(limb(86, 77, 3, 97, 52, 2.4), L, { tone: 0.6 }).paint(limb(97, 53, 2.2, 90, 45, 2), L, { tone: 0.8 });
  for (const d of [-1.6, 0, 1.6]) p.line(C, 4, 78 + d, 98, 95 + d, 54, 1);
};

// ---- 쓰개와 옷

const black = (more) => wound({ cloth: M, peak: I, tail: true, ...more });
const plainWrap = (cloth) => (p) => turban(cloth)(p);
const mailUnder = (hat) => (p, team, skin) => { coif(p, I); hat(p, team, skin); };
const blackMail = plated(I, M, E);

const par = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: B, beard: 5, lip: 6, wear: coat(M, I, E), hat: black(), ...more });
const guard = (more) => par({ wear: blackMail, hat: mailUnder(khud({ metal: S, trim: E, pennon: M })), ...more });
const nasri = (more) => par({ wear: plated(S, O, G), hat: khud({ metal: S, trim: G, pennon: W }), ...more });
const syrian = (more) => par({ wear: plated(S, Z, G), hat: mailUnder(khud({ metal: G, trim: Z, plume: Z, nasal: true })), ...more });
const sogdian = (more) => par({ wear: caftan(Q, G), hat: kulah({ cloth: Q, band: G, hair: B, mark: W }), ...more });

export const ABUMUSLIM = {
  // 큰 눈과 넓은 이마, 숱 많은 수염과 어깨까지 내린 머리. 검은 터번과 검은 옷, 웃지 않는 입
  abumuslim: person({ skin: T, frame: [20, 74, 11], brow: 0.8, open: 6, thick: 3, mouth: 'calm', nose: 13, hair: B, beard: 9, lip: 7, under: flowing(B), wear: cloak(M, E, coat(N, M, E)), hat: both(flowing(B), wound({ cloth: M, peak: N, gem: E, tail: true })), over: sealed(true) }),
  malikAm: guard({ skin: U, frame: [23, 75, 14], brow: 1.4, thick: 4, beard: 7, under: spear, over: scarred(60, 52) }),
  sulaymanAm: par({ skin: T, frame: [20, 76, 10], brow: -0.4, open: 3, thick: 3, mouth: 'smile', beard: 12, hair: W, lip: 7, wear: cloak(M, G), hat: both(black({ cloth: I, peak: M }), wrinkles), over: teaBowl }),
  qasimAm: par({ skin: K, frame: [21, 76, 11], brow: 0.2, open: 4, mouth: 'calm', beard: 10, hair: E, lip: 7, wear: coat(M, C, G), hat: black({ peak: V }), over: book }),
  lahizAm: par({ skin: T, frame: [19, 75, 10], brow: -1, open: 5, thick: 2, mouth: 'calm', beard: 4, lip: 4, wear: coat(I, M, G), hat: black({ cloth: I }), over: reins }),
  shiblAm: guard({ skin: T, frame: [24, 74, 16], brow: 2, thick: 5, mouth: 'smile', beard: 5, hat: spangen({ metal: I, band: M, plume: B }), under: scimitar }),
  asidAm: guard({ skin: U, frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'shout', beard: 4, hat: khud({ metal: I, trim: E, plume: B, pennon: M }), under: banner(M) }),
  abuIshaqAm: par({ skin: T, frame: [22, 74, 13], brow: -1.6, open: 6, thick: 3, mouth: 'calm', beard: 6, hair: I, wear: both(coat(M, I, E), shroud), hat: khud({ metal: S, trim: E }) }),
  kamilAm: par({ skin: F, frame: [18, 74, 8], brow: -0.4, open: 5, thick: 1, mouth: 'smile', nose: 14, beard: 2, hair: L, lip: 3, wear: linen(I), hat: black({ tail: false }), over: ledger }),
  muhrizAm: par({ skin: U, frame: [23, 74, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', beard: 8, wear: furs(L, H), hat: plainWrap(M), under(p) { p.paint(limb(88, 20, 2.4, 82, 104, 2.4), L, { tone: 0.7 }).paint(curve([[80, 4], [98, 6], [97, 24], [89, 32], [80, 22]]), I, { tone: 0.8 }); } }),
  taiAm: guard({ skin: T, frame: [22, 73, 14], brow: 2.4, thick: 5, mouth: 'shout', beard: 3, wear: lamellae(I, L), hat: both(mop(B), scarred(32, 52)), under: scimitar }),
  abuDawudAm: guard({ skin: K, frame: [22, 76, 13], brow: 0.4, open: 4, mouth: 'smile', beard: 8, hair: I, wear: cloak(M, G, lamellae(S, M)), hat: black({ peak: S, gem: A }), over: scarred(33, 53) }),
  nizakAm: par({ skin: F, frame: [20, 77, 10], brow: 0.2, open: 3, thick: 2, mouth: 'calm', nose: 16, beard: 6, hair: L, lip: 9, wear: caftan(M, G), hat: kulah({ cloth: M, band: G, ball: E, hair: L }), over: reins }),
  hasanAm: guard({ skin: T, frame: [23, 75, 14], brow: 1, open: 4, mouth: 'smile', beard: 6, hat: spangen({ metal: S, band: E, plume: M }), over: shield }),
  humaydAm: guard({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 3, mouth: 'smile', beard: 3, lip: 5, wear: lamellae(S, M), hat: khud({ metal: S, trim: M, plume: E }), over: sealed(false) }),
  khazimAm: guard({ skin: U, frame: [24, 75, 16], brow: 2, open: 3, thick: 5, mouth: 'frown', beard: 9, hair: B, under: spear, hat: mailUnder(spangen({ metal: I, band: E, plume: null })) }),
  beaconAm: par({ skin: K, frame: [18, 72, 9], brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 11, beard: null, lip: null, hair: L, wear: linen(M), hat: both(mop(L), (p) => p.paint(limb(24, 30, 2.2, 72, 29, 2.2), M, { tone: 1.2 })), over: torchAm }),
  drummerAm: par({ skin: U, frame: [22, 73, 13], brow: 0.6, open: 4, thick: 4, mouth: 'smile', beard: 3, wear: linen(I), hat: plainWrap(I), over: drum(M) }),
  healerAm: par({ skin: T, frame: [19, 74, 9], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 11, beard: null, lip: null, hair: I, lash: true, wear: linen(C), hat: hood(M), over: jar }),
  aliKirmani: par({ skin: T, frame: [21, 74, 12], brow: 2.2, open: 4, mouth: 'frown', beard: 4, wear: lamellae(I, J), hat: both(desert(J, R), patch), under: spear }),
  // ---- 나스르의 사람들
  nasrAm: par({ skin: F, frame: [20, 77, 9], brow: 0.4, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 14, hair: W, lip: 8, wear: cloak(O, G, coat(W, O, G)), hat: both(wound({ cloth: W, peak: G, gem: R }), wrinkles), over: (p) => p.paint(shape([[68, 70], [94, 66], [96, 94], [70, 98]], { round: 0.1 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.14) % 6 === 0 && x > 73 && x < 91 ? -2 : 0.2) }).paint(limb(88, 74, 1.4, 99, 48, 1.6), D, { tone: 1 }) }),
  yazidAm: nasri({ skin: U, frame: [22, 74, 13], brow: 0.8, open: 5, beard: 3, wear: lamellae(S, O), hat: both((p) => hairline(p, 30, B), bandaged), under: scimitar }),
  dhayyalAm: nasri({ skin: T, frame: [25, 75, 17], brow: 1.4, open: 3, thick: 5, mouth: 'smile', beard: 6, hair: L, hat: khud({ metal: G, trim: O, plume: W }), over: hen }),
  maymunAm: nasri({ skin: K, frame: [19, 73, 10], brow: 0.2, open: 4, mouth: 'smile', beard: 1, hair: INK.ginger, wear: furs(O, H), hat: shaggy(O, H), under: bow, over: pigeon }),
  salmAm: nasri({ skin: T, frame: [23, 75, 14], brow: 2, open: 3, thick: 4, mouth: 'frown', beard: 7, hat: mailUnder(khud({ metal: S, trim: G, pennon: W })), under: spear }),
  aqilAm: nasri({ skin: F, frame: [20, 76, 10], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 15, beard: 6, hair: L, wear: cloak(W, G, coat(O, W, G)), hat: wound({ cloth: O, peak: R }) }),
  gateMervAm: nasri({ skin: U, frame: [24, 74, 16], brow: 2.4, open: 4, thick: 4, mouth: 'shout', beard: 4, hat: spangen({ metal: I, band: O }), over: shieldB(O, G) }),
  hakamAm: nasri({ skin: T, frame: [21, 74, 12], brow: 1.6, open: 5, thick: 3, beard: 4, hair: I, hat: khud({ metal: S, trim: W, pennon: O }), under: scimitar, over: scarred(32, 53) }),
  tamimAm: nasri({ skin: F, frame: [19, 74, 10], brow: 0.8, open: 5, thick: 2, mouth: 'calm', nose: 14, beard: 1, lip: 3, wear: cloak(O, G, lamellae(S, O)), hat: wound({ cloth: W, peak: S, gem: A }), under: bow }),
  // ---- 강 건너의 사람들
  dihqanAm: sogdian({ skin: F, frame: [20, 75, 10], brow: 0.6, open: 3, thick: 2, mouth: 'smile', beard: 6, hair: L, under: bow, hat: kulah({ cloth: Q, band: W, ball: G, hair: L, mark: G }) }),
  gateSogdAm: sogdian({ skin: K, frame: [23, 74, 14], brow: 1.8, thick: 4, mouth: 'shout', beard: 5, hair: INK.ginger, wear: lamellae(S, Q), hat: spangen({ metal: S, band: Q, plume: W }), under: spear }),
  ziyadAm: par({ skin: T, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'smile', beard: 8, hair: B, wear: cloak(Q, G, lamellae(S, Q)), hat: wound({ cloth: M, peak: G, gem: INK.byzantium }), over: sealed(false) }),
  ferryAm: sogdian({ skin: U, frame: [21, 73, 12], brow: 0.6, open: 5, mouth: 'shout', beard: 2, wear: linen(A), hat: plainWrap(Q), under: bow }),
  barkathAm: sogdian({ skin: F, frame: [21, 75, 13], brow: -0.2, open: 3, thick: 3, mouth: 'smile', beard: 9, hair: E, lip: 6, wear: caftan(INK.byzantium, G), hat: both(kulah({ cloth: INK.byzantium, band: G, hair: E }), wrinkles), over: (p) => p.paint(ellipse(82, 82, 8, 9), G, { tone: 0.6 }).paint(curve([[74, 72], [90, 72], [92, 90], [72, 90]]), Y, { tone: 1.2 }).paint(ellipse(82, 80, 3, 5.6), W, { edge: false, tone: 1 }).paint(limb(74, 71, 2, 90, 71, 2), G, { tone: 1 }).paint(limb(71, 91, 2.6, 93, 91, 2.6), G, { tone: 0.8 }) }),
  // ---- 시리아군
  abdallahAm: syrian({ skin: T, frame: [23, 76, 14], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 9, hair: B, wear: cloak(Z, G, lamellae(G, Z)), hat: wound({ cloth: M, peak: G, gem: R }), under: scimitar }),
  samadAm: syrian({ skin: T, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 5, wear: lamellae(S, Z), hat: khud({ metal: G, trim: Z, plume: W }) }),
  bakkarAm: syrian({ skin: U, frame: [22, 75, 13], brow: 1.6, beard: 7, mouth: 'shout', hat: spangen({ metal: G, band: Z, plume: Z }), under: spear }),
  habibAm: syrian({ skin: K, frame: [22, 74, 14], brow: -0.8, open: 6, thick: 3, mouth: 'frown', beard: 5, hair: L, hat: mailUnder(spangen({ metal: S, band: Z })), over: shieldB(Z, G) }),
  suraqaAm: syrian({ skin: F, frame: [18, 76, 8], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 16, beard: 8, hair: E, lip: 5, wear: coat(Z, W, G), hat: wound({ cloth: W, peak: Z }), over: book }),
  hayyashAm: syrian({ skin: U, frame: [24, 75, 17], brow: 2.6, open: 3, thick: 5, mouth: 'frown', beard: 3, wear: lamellae(I, Z), hat: both(mailUnder(khud({ metal: I, trim: Z })), scarred(59, 51)), under: scimitar }),
  campSyAm: syrian({ skin: T, frame: [21, 73, 12], brow: -1.2, open: 7, thick: 3, mouth: 'shout', beard: 4, hat: khud({ metal: I, trim: Z }), under: spear }),
  archerSyAm: syrian({ skin: U, frame: [20, 74, 11], brow: 1, open: 3, thick: 3, mouth: 'frown', beard: 3, wear: linen(Z), hat: desert(Z, C), under: bow }),
  // ---- 이야기 인물
  imamAm: par({ skin: F, frame: [20, 77, 9], brow: -0.2, open: 4, thick: 2, mouth: 'calm', beard: 11, hair: E, lip: 7, wear: cloak(V, W, linen(W)), hat: both(wound({ cloth: V, peak: W }), wrinkles) }),
  saffahAm: par({ skin: F, frame: [19, 75, 9], brow: 0.2, open: 4, thick: 2, mouth: 'calm', nose: 15, beard: 6, hair: B, wear: cloak(M, G, coat(M, G, G)), hat: wound({ cloth: M, peak: G, gem: R }) }),
  mansurAm: par({ skin: T, frame: [20, 78, 8], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 16, beard: 7, hair: I, lip: 5, wear: cloak(N, G, coat(M, N, G)), hat: wound({ cloth: M, peak: N, gem: Y }), over: scimitar }),
  isaAm: par({ skin: K, frame: [21, 74, 12], brow: -1, open: 5, thick: 2, mouth: 'smile', beard: 5, hair: L, wear: coat(M, A, G), hat: black({ peak: A }) }),
  yaqtinAm: par({ skin: T, frame: [21, 74, 12], brow: -0.6, open: 5, thick: 3, mouth: 'calm', beard: 4, hair: L, wear: coat(I, G, E), hat: black({ cloth: I, tail: false }), over: balanceAm }),
  humaydMarwAm: par({ skin: U, frame: [22, 75, 13], brow: 0.4, open: 4, mouth: 'calm', beard: 7, hair: I, wear: cloak(M, E, coat(D, M, G)), hat: black({ peak: D }), over: sealed(false) }),
  ayyubAm: par({ skin: F, frame: [19, 74, 9], brow: 0.6, open: 3, thick: 1, mouth: 'smile', nose: 15, beard: 3, hair: B, lip: 4, wear: coat(INK.byzantium, M, G), hat: black({ peak: INK.byzantium, tail: false }), over: ledger }),
  jafarAm: par({ skin: T, frame: [21, 75, 12], brow: -0.2, open: 3, thick: 3, mouth: 'smile', beard: 10, hair: W, wear: coat(V, M, G), hat: both(black({ peak: V }), wrinkles), over: purse }),
  saddlerAm: par({ skin: K, frame: [23, 74, 15], brow: -0.4, open: 4, thick: 4, mouth: 'smile', beard: 6, hair: I, wear: linen(D), hat: both(fringe(I, L), wrinkles), over: saddle }),
  prisonIsaAm: par({ skin: T, frame: [20, 75, 11], brow: -0.8, open: 4, thick: 3, mouth: 'smile', beard: 9, hair: I, lip: 7, wear: linen(H), hat: both(mop(I), veins), over(p) { for (const [x, y] of [[66, 90], [74, 93], [82, 94], [90, 92], [97, 88]]) p.paint(ellipse(x, y, 5.4, 4), I, { tone: 1 }).paint(ellipse(x, y, 2.6, 1.6), B, { tone: 0.2 }); } }),
  scholarAm: par({ skin: K, frame: [18, 73, 9], brow: 0.4, open: 6, thick: 1, mouth: 'calm', nose: 12, beard: null, lip: 2, wear: linen(W), hat: wound({ cloth: W, peak: C, tail: false }), over: book }),
  bedouinAm: par({ skin: U, frame: [19, 76, 9], brow: -0.4, open: 4, thick: 3, mouth: 'smile', beard: 6, wear: linen(J), hat: desert(C, B), over: jar }),
  sibaAm: par({ skin: F, frame: [19, 75, 9], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 15, beard: 3, lip: 5, wear: cloak(M, G), hat: black({ peak: R }), over: (p) => p.paint(curve([[64, 84], [84, 76], [100, 82], [101, 104], [66, 104]]), M, { tone: 0.9, detail: folds }).paint(limb(80, 82, 1.6, 76, 66, 1.2), S, { tone: 1.3 }).paint(limb(76, 80, 1.8, 85, 83, 1.8), G, { tone: 1 }) }),
  sunbadhAm: par({ skin: F, frame: [22, 75, 13], brow: 1.6, open: 5, thick: 4, mouth: 'shout', beard: 8, hair: INK.ginger, wear: furs(W, H), hat: kulah({ cloth: W, band: R, hair: INK.ginger }), over: torchAm }),
  storyAm: par({ skin: T, frame: [20, 74, 11], brow: -1, open: 6, thick: 3, mouth: 'smile', nose: 13, beard: 7, hair: W, lip: 7, wear: coat(A, R, G), hat: both(wound({ cloth: R, peak: Y }), wrinkles), over: oud }),
};
