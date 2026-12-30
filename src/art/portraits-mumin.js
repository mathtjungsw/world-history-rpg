import { INK } from './palette.js';
import { bald, both, cloak, desert, furs, javelins, linen, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { person } from './portraits-goryeo.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { strands } from './portrait-parts.js';
import { book, bow, coronet, gown, hairs, mail, mailed, nasals, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, veils, winds as wrap, wrinkles } from './portraits-saladin.js';
import { axeL, cap, collar, crest, herbs, hideShield, hood, hooded, key, kite, plaits, robe, scroll, shovel, staff } from './portraits-yusuf.js';

// 압드 알무민 편의 인물. 압드 알무민의 흰 얼굴과 새까만 머리, 다부진 몸은 마라쿠시의 글을 따랐다.
// 유수프의 금빛 수염은 『루드 알키르타스』, 어린 임금의 나이는 이븐 알아시르를 따랐고, 그 밖의 얼굴과 옷의 색, 손에 든 것은 모두 게임용 각색이다.

const { bronze: G, steel: S, iron: I, leather: L, rome: R, cream: C, snow: W, leaf: V, water: A, hide: H, black: B, sand: D, ginger: Y, silver: E, adobe: J, sea: Q, umber: U, tan: T, skin: N, pale: F, night: K } = INK;
const O = INK.muwahhid, M = INK.murabit, Z = INK.zenata, X = INK.ghomara, P = INK.sanhaja, SB = INK.sebta, BG = INK.barghawata, TN = INK.tunis, NR = INK.normans;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.3, 6) === 0 ? -1.2 : 0.2);

// ---- 덧그림

// 세 줄 칼집을 낸 둥근 빵
const bread = (p) => { p.paint(ellipse(81, 90, 18, 12, -8), Y, { tone: 0.7 }).paint(ellipse(79, 86, 11, 5, -8), D, { tone: 0.9, edge: false }); for (const x of [73, 81, 89]) p.paint(limb(x - 2, 86, 1.2, x + 2, 95, 1.2), C, { tone: 0.8, edge: false }); };
// 깃펜을 깎는 작은 칼과 필통
const penknife = (p) => p.paint(shape([[66, 84], [96, 80], [98, 92], [68, 97]], { round: 0.25 }), L, { tone: 0.6 }).paint(limb(68, 89, 1, 96, 85.4, 1), G, { tone: 1 }).paint(limb(88, 82, 2.4, 91, 66, 2.2), G, { tone: 0.9 }).paint(curve([[88.6, 66], [87, 54], [91, 44], [95, 54], [94, 67]]), S, { tone: 1.2 });
const drum = (p) => { p.paint(shape([[63, 78], [100, 74], [98, 101], [66, 104]], { round: 0.15 }), R, { tone: 0.3 }).paint(ellipse(81.5, 77, 18.5, 7, -6), C, { tone: 0.9 }); for (let k = 0; k < 5; k += 1) p.line(D, 4, 65 + k * 8, 84 - k * 0.6, 69 + k * 7, 100 - k * 0.5, 1); p.paint(limb(70, 70, 1.8, 90, 44, 1.8), L, { tone: 0.9 }).paint(ellipse(70, 71, 4.4, 4), C, { tone: 1 }); };
const oar = (p) => p.paint(limb(84, 40, 2.2, 78, 104, 2.4), L, { tone: 0.8 }).paint(curve([[80, 42], [80, 14], [86, 4], [93, 14], [90, 44]]), L, { tone: 1 });
const branch = (p) => { p.paint(limb(80, 30, 1.8, 78, 104, 2.2), L, { tone: 0.7 }); for (const [x, y, t] of [[72, 40, -40], [89, 38, 40], [80, 22, 0], [70, 58, -50], [90, 56, 50]]) p.paint(ellipse(x, y, 4, 10, t), X, { tone: 0.8 }); for (const [x, y] of [[74, 50], [87, 47], [76, 68], [86, 66]]) p.paint(ellipse(x, y, 3.2, 4), K, { tone: 0.8 }); };
const hive = (p) => { p.paint(curve([[66, 100], [66, 84], [74, 73], [82, 70], [91, 73], [98, 84], [98, 100]]), D, { tone: 0.6, detail: (x, y) => (mod(y, 6) < 1.6 ? -1 : 0.3) }).paint(ellipse(82, 93, 4, 4), B, { tone: 0.2 }); for (const [x, y] of [[68, 60], [90, 56], [80, 48]]) p.paint(ellipse(x, y, 3, 2.2), INK.yellow, { tone: 1.2 }).paint(limb(x, y - 2, 0.7, x, y + 2, 0.7), B, { tone: 0, edge: false }).paint(ellipse(x - 1, y - 3, 2.4, 1.4, -20), W, { tone: 1.2, edge: false }); };
const vat = (p) => { p.paint(shape([[64, 82], [100, 80], [96, 104], [68, 104]], { round: 0.12 }), L, { tone: 0.6 }).paint(ellipse(82, 81, 18, 6), INK.rome, { tone: 0.8 }).paint(curve([[72, 60], [78, 40], [86, 44], [90, 80], [80, 81]]), R, { tone: 0.7, detail: strands }); };
const jarEar = (p) => p.paint(curve([[70, 102], [65, 86], [70, 74], [75, 68], [75, 62], [90, 62], [90, 68], [95, 74], [100, 86], [95, 102]]), INK.terracotta, { tone: 0.6 }).paint(limb(95, 74, 2, 103, 68, 1.8), INK.terracotta, { tone: 0.9 }).paint(limb(103, 68, 1.8, 92, 64, 1.8), INK.terracotta, { tone: 0.9 }).paint(limb(74, 63, 1.4, 91, 63, 1.4), INK.terracotta, { tone: 1.2 });
const rock = (p) => p.paint(shape([[64, 100], [62, 86], [72, 76], [88, 74], [99, 84], [98, 100], [80, 104]], { round: 0.15 }), INK.stone, { tone: 0.6 });
const ledger = (p) => p.paint(shape([[62, 78], [80, 82], [98, 76], [100, 98], [81, 103], [64, 99]], { round: 0.05 }), C, { tone: 0.9 }).paint(limb(81, 82, 1, 82, 103, 1), L, { tone: 0.4 }).line(B, 0, 67, 85, 77, 87, 1).line(B, 0, 67, 90, 77, 92, 1).line(B, 0, 85, 87, 95, 84, 1).line(R, 3, 85, 92, 95, 89, 1.2);
const reedsQ = (p) => { for (const [x, h, t] of [[72, 40, -4], [79, 20, 0], [86, 30, 3], [93, 46, 6]]) p.paint(limb(x, 104, 1.4, x + t, h, 1.1), V, { tone: 0.5 }).paint(ellipse(x + t, h, 3, 9, t), L, { tone: 0.8 }); };
const wheatQ = (p) => { for (const [x, h, t] of [[73, 50, -6], [81, 38, 0], [89, 48, 6]]) { p.paint(limb(x, 104, 1.2, x + t, h, 1), D, { tone: 0.5 }); for (let k = 0; k < 4; k += 1) for (const d of [-1, 1]) p.paint(ellipse(x + t + d * 3, h + k * 6, 2.2, 4, d * 30), INK.yellow, { tone: 0.9 }); } };
const trowel = (p) => p.paint(limb(82, 104, 2.2, 84, 80, 2.2), L, { tone: 0.8 }).paint(shape([[72, 78], [84, 46], [96, 78]], { round: 0.1 }), S, { tone: 0.9 });
const scales = (p) => { p.paint(limb(82, 40, 1.6, 82, 104, 1.6), G, { tone: 0.8 }).paint(limb(66, 46, 1.4, 98, 46, 1.4), G, { tone: 1 }); for (const x of [67, 97]) p.line(G, 3, x, 46, x - 5, 64, 0.8).line(G, 3, x, 46, x + 5, 64, 0.8).paint(ellipse(x, 65, 7, 3), G, { tone: 1 }); };
const longbowQ = (p) => { bow(p); p.line(C, 4, 83, 8, 84, 97, 0.8); };
const prow = (p) => { p.paint(curve([[62, 104], [66, 80], [80, 62], [98, 46], [94, 74], [100, 104]]), L, { tone: 0.6, detail: (x, y) => (mod(y + x * 0.4, 8) === 0 ? -1.1 : 0.2) }).paint(ellipse(92, 58, 3.4, 3.4), W, { tone: 1.3 }).paint(ellipse(92.6, 58, 1.6, 1.6), B, { tone: 0 }); };
const crossed = (cloth, mark) => both(mail, (p) => p.paint(curve([[24, 104], [26, 84], [38, 76], [58, 76], [70, 84], [72, 104]]), cloth, { tone: 0.4, detail: folds }).paint(limb(48, 82, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(38, 90, 2.4, 58, 90, 2.4), mark, { tone: 0.8 }));
const necklace = (p) => { for (let k = 0; k < 7; k += 1) p.paint(ellipse(32 + k * 5.4, 80 + 8 * Math.sin((k + 0.5) * 0.45), 2.6, 2.8), k % 2 ? E : R, { tone: 1 }); };
const litham = (cloth) => (p) => p.paint(curve([[23, 46], [34, 51], [48, 48], [62, 51], [73, 46], [76, 64], [70, 79], [48, 86], [26, 79], [20, 64]]), cloth, { tone: 0.5, detail: folds });
const mopHair = (hair) => (p) => p.paint(curve([[24, 46], [20, 26], [32, 10], [50, 5], [66, 11], [76, 26], [72, 46], [66, 30], [58, 34], [50, 27], [42, 34], [32, 30]]), hair, { tone: 0.6, detail: strands });
const flour = (p) => { for (const [x, y] of [[33, 52], [62, 58], [38, 30]]) p.paint(ellipse(x, y, 4, 2.4), W, { tone: 1.2, edge: false }); };

const berber = (more) => person({ skin: T, frame: [21, 75, 11], hair: B, ...more });
const fair = (more) => person({ skin: N, frame: [21, 75, 12], hair: L, ...more });

// 압드 알무민. 흰 얼굴, 새까만 머리, 다부진 몸. 허리에는 늘 필통과 작은 칼
const hero = (more) => person({ skin: F, frame: [22, 74, 13], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 13, hair: B, ...more });
const young = hero({ frame: [21, 73, 11], open: 6, thick: 3, wear: hooded(L, D), under: null, hat: cap(W, B, null), over: bread });
const grown = hero({ beard: 2, lip: 5, wear: cloak(O, G, linen(W)), under: spear, hat: wrap(W, { cap: O, jewel: X, high: 1 }), over: penknife });
const elder = hero({ beard: 5, lip: 6, hair: E, brow: 0, open: 4, wear: cloak(O, G, linen(W)), under: spear, hat: wrap(W, { cap: O, jewel: X, high: 1, tail: true }), over: both(wrinkles, penknife) });

export const MUMIN = {
  mumin: (p, team) => ({ young, elder }[p.age] ?? grown)(p, team),
  // ---- 함께한 사람들
  hafsQM: berber({ frame: [24, 75, 16], brow: 1, open: 4, thick: 5, nose: 13, beard: 6, lip: 7, under: scimitar, wear: quilt(O, X), hat: wrap(X, { tail: true }) }),
  bashirQM: berber({ skin: U, frame: [18, 75, 8], brow: -0.4, open: 6, thick: 2, nose: 14, beard: 3, lip: 2, under: null, wear: robe(W, K), hat: wrap(K, { high: 1 }), over: book }),
  ismailQM: berber({ frame: [21, 73, 12], brow: -0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 4, under: hideShield(W), wear: scaled(L), hat: wrap(D, { tail: true }) }),
  aznajQM: berber({ frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 4, lip: 5, under: spear, wear: hooded(Y, O), hat: wrap(L, { jewel: G }) }),
  wahidQM: berber({ skin: N, frame: [18, 76, 7], brow: -0.6, open: 4, thick: 3, nose: 16, hair: E, chin: 7, lip: 3, under: quill, wear: gown(A), hat: wrap(C, { high: 0 }), over: both(wrinkles, ledger) }),
  jamiQM: berber({ skin: U, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, nose: 12, beard: 2, lip: 6, under: axeL, wear: scaled(I), hat: wrap(O, { cap: S }) }),
  yaghmurQM: berber({ frame: [22, 74, 14], brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 3, lip: 7, under: sword, wear: quilt(R, G), hat: spires(S, O), over: scarred(58, 52) }),
  wanudinQM: berber({ frame: [20, 74, 10], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 0, lip: 4, under: javelins, wear: furs(O, H), hat: wrap(Y, { tail: true }) }),
  barrazQM: berber({ skin: U, frame: [21, 74, 11], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, lip: 3, under: key, wear: quilt(M, E), hat: wrap(O, { tail: true }) }),
  anmarQM: berber({ skin: U, frame: [23, 75, 13], brow: 1.2, open: 4, thick: 4, nose: 13, hair: E, beard: 4, lip: 5, under: spear, wear: robe(D, M), hat: wrap(W, { cap: M }), over: wrinkles }),
  makhukhQM: berber({ frame: [19, 72, 9], brow: 0, open: 6, thick: 3, nose: 11, under: spear, wear: furs(Z, D), hat: wrap(Z) }),
  atiyyaQM: fair({ frame: [19, 74, 8], brow: -0.2, open: 5, thick: 3, nose: 14, hair: B, beard: 0, lip: 3, under: longbowQ, wear: sleeve(Q, G), hat: wrap(W, { cap: Q }), over: scroll }),
  hasanQM: fair({ skin: T, frame: [20, 74, 10], brow: -0.6, open: 4, thick: 3, nose: 13, hair: E, beard: 3, lip: 5, under: scimitar, wear: sleeve(TN, G), hat: wrap(C, { cap: G, jewel: R, tail: true }), over: wrinkles }),
  abdullahQM: hero({ frame: [21, 73, 11], brow: 1.2, thick: 3, beard: 0, lip: 3, under: sword, wear: cloak(O, G, mail), hat: spires(G, W) }),
  fadmaQM: person({ skin: T, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: B, lash: true, under: staff, wear: both(hooded(X, C), necklace), hat: both(plaits(B), (p) => p.paint(limb(25, 27, 2.6, 71, 27, 2.6), X, { tone: 0.9 })) }),
  izriQM: berber({ frame: [18, 74, 8], brow: 0.8, open: 3, thick: 3, nose: 14, lip: 2, under: longbowQ, wear: robe(V, L, null), hat: hood(V) }),
  wasQM: berber({ skin: U, frame: [22, 72, 13], brow: -0.8, open: 7, thick: 3, mouth: 'shout', nose: 10, under: null, wear: collar(robe(Y, null, null)), hat: cap(O, B, R), over: drum }),
  ziriQM: berber({ frame: [24, 74, 17], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 5, under: null, wear: linen(C), hat: cap(C, B, Y), over: both(flour, bread) }),
  titritQM: person({ skin: T, frame: [19, 73, 9], brow: 0.8, open: 5, thick: 2, mouth: 'calm', nose: 11, hair: B, lash: true, under: herbs, wear: both(robe(Q, null, null), necklace), hat: veils(C) }),

  // ---- 무라비트
  beggouQM: berber({ skin: U, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, under: spear, wear: robe(M, C), hat: wrap(M, { tail: true, high: 1 }), over: litham(M) }),
  taabbastQM: berber({ skin: U, frame: [20, 74, 10], brow: 2, open: 5, thick: 3, under: scimitar, wear: scaled(S), hat: wrap(C, { cap: M }), over: litham(C) }),
  zubayrQM: berber({ skin: U, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 5, under: hideShield(C), wear: quilt(M, G), hat: spires(S, M), over: litham(B) }),
  sijilQM: berber({ skin: U, frame: [21, 75, 11], brow: 1, open: 4, thick: 3, under: javelins, wear: robe(Y, M), hat: desert(D, M), over: litham(D) }),
  tadlaQM: berber({ frame: [23, 75, 15], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 6, under: spear, wear: hooded(M, C), hat: wrap(R) }),
  millQM: berber({ frame: [24, 73, 17], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 6, under: shovel, wear: linen(D), hat: cap(D, B, M), over: flour }),
  tashfinQM: berber({ frame: [19, 74, 9], brow: 0, open: 5, thick: 3, nose: 13, under: spear, wear: cloak(M, G, mail), hat: both(wrap(W, { cap: M, jewel: R, high: 1 }), (p) => coronet(p, 18, A)), over: litham(W) }),
  reverterQM: person({ skin: F, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: Y, beard: 3, lip: 6, under: kite(M, G), wear: crossed(M, W), hat: nasals(S, G) }),
  filuQM: berber({ skin: U, frame: [18, 73, 8], brow: -0.4, open: 6, thick: 3, under: sword, wear: robe(A, M), hat: wrap(A, { jewel: E }), over: litham(A) }),
  sahrawiQM: berber({ frame: [21, 74, 11], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 1, lip: 5, under: scimitar, wear: quilt(D, M), hat: wrap(M, { cap: G, tail: true }), over: scarred(34, 54) }),
  dyerQM: berber({ frame: [22, 73, 13], brow: -0.6, open: 7, thick: 3, mouth: 'shout', nose: 11, beard: 0, lip: 4, under: null, wear: linen(A), hat: cap(R, B, A), over: vat }),
  miknasQM: berber({ frame: [21, 76, 11], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 15, hair: E, beard: 6, lip: 5, under: spear, wear: scaled(I), hat: wrap(M, { cap: S }), over: wrinkles }),
  oliveQM: berber({ frame: [23, 74, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 6, under: branch, wear: hooded(V, C), hat: cap(L, B, V) }),
  salaQM: berber({ skin: N, frame: [20, 75, 10], brow: 0.6, open: 4, thick: 3, nose: 14, beard: 3, lip: 4, under: sword, wear: sleeve(M, E), hat: wrap(W, { cap: M }) }),
  ferryQM: berber({ frame: [24, 75, 16], brow: 1.4, open: 3, thick: 5, mouth: 'smile', nose: 15, hair: E, beard: 4, lip: 8, under: oar, wear: linen(L), hat: cap(A, E, null), over: wrinkles }),
  sirQM: berber({ skin: U, frame: [22, 74, 13], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 13, hair: E, beard: 3, lip: 6, under: scimitar, wear: scaled(G), hat: wrap(M, { cap: G, jewel: R, tail: true }) }),
  frankQM: person({ skin: F, frame: [23, 74, 15], brow: 0.6, open: 3, thick: 4, mouth: 'frown', nose: 13, hair: L, beard: 1, lip: 7, under: kite(W, M), wear: mail, hat: mailed(S), over: scarred(33, 56) }),

  // ---- 산지 부족
  mezerualQM: berber({ skin: N, frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 15, hair: E, beard: 8, lip: 7, under: spear, wear: furs(X, D), hat: wrap(X, { jewel: G }), over: wrinkles }),
  stoneQM: berber({ skin: N, frame: [24, 73, 17], brow: 1.8, open: 5, thick: 5, mouth: 'shout', nose: 11, hair: Y, beard: 3, lip: 6, under: null, wear: hooded(H, X), hat: cap(X, Y, L), over: rock }),
  ghiyataQM: berber({ frame: [21, 75, 11], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 4, lip: 5, under: axeL, wear: quilt(X, L), hat: hood(L) }),
  beeQM: berber({ skin: N, frame: [20, 74, 11], brow: 0.4, open: 6, thick: 3, mouth: 'shout', nose: 12, hair: L, beard: 1, lip: 3, under: null, wear: robe(INK.yellow, X, null), hat: veils(D), over: hive }),

  // ---- 세우타
  iyadQM: berber({ skin: N, frame: [20, 76, 9], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 15, hair: W, beard: 8, lip: 5, under: scroll, wear: gown(SB), hat: wrap(W, { high: 1, tail: true }), over: wrinkles }),
  harborQM: berber({ frame: [23, 74, 15], brow: 1.4, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 0, lip: 7, under: prow, wear: linen(W), hat: cap(SB, B, W), over: scarred(60, 54) }),

  // ---- 제나타
  muluyaQM: berber({ frame: [22, 75, 12], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 5, lip: 5, under: shieldB(Z, C), wear: mail, hat: wrap(Z, { cap: S }) }),
  reedQM: berber({ frame: [19, 73, 9], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 4, under: reedsQ, wear: hooded(V, Z), hat: cap(Z, B, V) }),
  hammamaQM: berber({ frame: [23, 74, 14], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 14, beard: 7, lip: 7, under: spear, wear: furs(Z, B), hat: wrap(B, { jewel: Z }) }),
  sayyidQM: berber({ frame: [20, 74, 10], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 13, beard: 2, lip: 4, under: scimitar, wear: quilt(Z, W), hat: wrap(W, { tail: true, jewel: Z }) }),

  // ---- 산하자
  tahirQM: berber({ frame: [24, 74, 15], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 8, under: scimitar, wear: cloak(P, G, scaled(G)), hat: both(spires(G, P), (p) => p.paint(curve([[48, 0], [54, -14], [66, -14], [60, -4], [52, 4]]), R, { tone: 0.7 })) }),
  boastQM: berber({ frame: [18, 73, 8], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 14, lip: 1, under: null, wear: sleeve(P, C), hat: wrap(C, { cap: P }), over: ledger }),
  maymunQM: berber({ frame: [21, 75, 12], brow: 0.8, open: 4, thick: 4, nose: 14, hair: E, beard: 4, lip: 5, under: spear, wear: quilt(P, G), hat: wrap(P, { cap: S, high: 1 }), over: wrinkles }),
  hunterQM: berber({ frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, mouth: 'shout', nose: 12, beard: 0, lip: 5, under: longbowQ, wear: furs(L, P), hat: hood(P) }),

  // ---- 바르가와타
  berghaQM: berber({ frame: [23, 75, 14], brow: 1.8, open: 4, thick: 5, mouth: 'shout', nose: 13, beard: 6, lip: 6, under: javelins, wear: furs(BG, H), hat: wrap(BG, { tail: true, jewel: C }) }),

  // ---- 튀니스
  khurasanQM: berber({ skin: N, frame: [20, 74, 9], brow: 0.6, open: 4, thick: 3, nose: 14, beard: 1, lip: 4, under: sword, wear: sleeve(TN, W), hat: wrap(TN, { cap: G, jewel: W }) }),
  souqQM: berber({ frame: [24, 73, 16], brow: 0.8, open: 6, thick: 4, mouth: 'shout', nose: 11, beard: 1, lip: 6, under: scales, wear: linen(TN), hat: cap(Y, B, TN) }),

  // ---- 시칠리아의 노르만
  princeQM: person({ skin: F, frame: [20, 73, 10], brow: 0.8, open: 5, thick: 3, nose: 13, hair: Y, under: sword, wear: cloak(NR, G, mail), hat: crest(Y, R) }),
  raidQM: person({ skin: F, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 13, hair: Y, beard: 0, lip: 5, under: spear, wear: crossed(NR, C), hat: nasals(I, NR) }),
  fleetQM: person({ skin: N, frame: [21, 75, 11], brow: 0.4, open: 4, thick: 3, nose: 14, hair: L, beard: 2, lip: 4, under: prow, wear: quilt(NR, C), hat: cap(NR, L, G) }),

  // ---- 이야기에만 나오는 사람
  fatherQM: berber({ skin: N, frame: [22, 75, 13], brow: -0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: E, beard: 2, lip: 6, under: null, wear: linen(J), hat: cap(L, E, null), over: both(wrinkles, jarEar) }),
  teacherQM: berber({ frame: [19, 76, 8], brow: -0.8, open: 6, thick: 4, nose: 15, hair: W, beard: 7, lip: 5, under: staff, wear: gown(L), hat: wrap(D), over: wrinkles }),
  tumartQM: berber({ skin: U, frame: [19, 75, 8], brow: 1.6, open: 5, thick: 4, mouth: 'frown', nose: 14, beard: 4, lip: 3, under: staff, wear: robe(I, C, null), hat: hood(I) }),
  bakerQM: berber({ frame: [23, 74, 16], brow: -1, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: E, beard: 0, lip: 6, under: null, wear: linen(W), hat: cap(W, E, R), over: both(both(wrinkles, flour), bread) }),
  nameQM: berber({ frame: [22, 73, 13], brow: -0.6, open: 7, thick: 3, mouth: 'smile', nose: 11, lip: 2, under: spear, wear: furs(O, L), hat: cap(D, B, X) }),
  zaynabQM: person({ skin: U, frame: [19, 74, 9], brow: 0, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: B, lash: true, wear: robe(K, null, null), hat: both(veils(I), (p) => p.paint(limb(32, 28, 1.4, 64, 28, 1.4), E, { tone: 1 })), over: wrinkles }),
  isqahQM: person({ skin: U, frame: [20, 68, 11], brow: -1.8, open: 7, thick: 2, mouth: 'frown', nose: 8, hair: B, wear: sleeve(M, G), hat: wrap(W, { cap: M, jewel: G }) }),
  shopboyQM: person({ skin: T, frame: [20, 69, 11], brow: -1, open: 7, thick: 2, mouth: 'smile', nose: 9, hair: B, under: null, wear: linen(A), hat: mopHair(B), over: bread }),
  yahyaQM: fair({ skin: N, frame: [23, 74, 16], brow: -1.4, open: 6, thick: 3, mouth: 'frown', nose: 13, hair: E, beard: 1, lip: 5, wear: sleeve(P, G), hat: wrap(P, { cap: G, tail: true }), over: wrinkles }),
  oldwomanQM: person({ skin: T, frame: [20, 74, 10], brow: -0.8, open: 3, thick: 2, mouth: 'smile', nose: 14, hair: W, under: null, wear: both(robe(R, null, null), necklace), hat: veils(D), over: both(wrinkles, jarEar) }),
  arabQM: berber({ frame: [21, 76, 11], brow: 1, open: 3, thick: 4, nose: 16, hair: E, beard: 3, lip: 5, under: scimitar, wear: robe(C, L), hat: desert(R, B), over: wrinkles }),
  aytQM: berber({ skin: U, frame: [21, 75, 11], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 14, beard: 3, lip: 4, under: sword, wear: robe(I, R, null), hat: wrap(I) }),
  builderQM: berber({ skin: N, frame: [22, 74, 13], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: L, beard: 1, lip: 4, under: trowel, wear: linen(D), hat: both(bald(L), (p) => p.paint(limb(25, 28, 2.8, 71, 28, 2.8), W, { tone: 0.8 })) }),
  yusufQM: hero({ frame: [20, 73, 10], brow: 0, thick: 3, hair: Y, beard: 1, lip: 3, under: null, wear: sleeve(O, G), hat: wrap(W, { cap: Q, jewel: X, tail: true }), over: book }),
  muhammadQM: hero({ frame: [20, 72, 11], brow: -1, open: 4, thick: 3, mouth: 'frown', beard: 0, lip: 4, under: null, wear: sleeve(R, G), hat: wrap(D, { cap: R }) }),
};
