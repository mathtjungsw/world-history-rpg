import { INK } from './palette.js';
import { ash, cane, cap, chestBare, cord, discs, draped, flowers, goad, hang, highland, jaw, jewel, mark, necklace, palmBook, parted, quilted, rags, sari, shikha, sideKnot, turban, veil } from './portraits-chandragupta.js';
import { both, patch } from './portraits-belisarius.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { shaved } from './portraits-jeanne.js';
import { anklet, garland, goldBag, herb, kullayi, letterVj, padded, roundShield, sledge } from './portraits-krishnadevaraya.js';
import { bow, scarred, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';

// 라젠드라 1세 편의 인물. 층층이 좁아지는 금관과 구슬 목걸이, 어깨에 걸친 천은 촐라 때의 청동상과 탄자부르 사원의 조각에서 떠올렸다.
// 실제 생김새를 전하는 그림이나 글은 없다. 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다. 이마의 세 줄 재는 시바를 모시는 사람의 표시다.

const T = INK.tan, U = INK.umber, M = INK.mahogany, K = INK.skin;
const S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, E = INK.silver, Y = INK.yellow, J = INK.adobe;
const X = INK.chola, Q = INK.kalyani, Z = INK.alupa, P = INK.pandya, O = INK.chera, N = INK.odra;
const wrap = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);

// ---- 쓰개

// 층층이 좁아지는 관. rows가 많을수록 높다.
const tiers = ({ ink = G, gem = X, rows = 4 } = {}) => (p) => {
  for (let k = 0; k < rows; k += 1) p.paint(ellipse(48, 18 - k * 8, 24 - k * 4.4, 7), ink, { tone: 0.5 + k * 0.12, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.3 : 0.3) }).paint(ellipse(48, 19 - k * 8, 2.6, 2.8), gem, { tone: 1 });
  p.paint(ellipse(48, 14 - rows * 8, 3.6, 4.6), ink, { tone: 1.4 });
  p.paint(curve([[21, 37], [21, 26], [34, 19], [48, 17], [62, 19], [75, 26], [75, 37], [62, 30], [48, 28], [34, 30]]), ink, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) }).paint(ellipse(48, 24, 4.6, 5), gem, { tone: 1.2 });
};
// 높이 틀어 묶은 머리
const topknot = (hair = B, band = X) => (p) => { cap(hair, frizz)(p); p.paint(ellipse(48, 1, 12, 10), hair, { tone: 0.7, detail: strands }).paint(limb(38, 9, 3.2, 58, 9, 3.2), band, { tone: 1 }); };
const frontKnot = (hair = B, band = C) => (p) => { cap(hair, frizz)(p); p.paint(ellipse(62, 7, 11, 9.4), hair, { tone: 0.8, detail: strands }).paint(limb(53, 14, 2.8, 69, 16, 2.8), band, { tone: 1 }); };
const pearlBand = (p) => { p.paint(limb(24, 31, 3, 72, 31, 3), P, { tone: 0.8 }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(26 + k * 5.5, 30.6, 2.3, 2.4), W, { tone: 1.2 }); };
const shells = (p) => { for (let k = 0; k < 7; k += 1) p.paint(ellipse(29 + k * 6.4, 29 - Math.sin((k / 6) * Math.PI) * 3, 2.8, 3.4), W, { tone: 1 }).line(L, 1, 29 + k * 6.4, 27 - Math.sin((k / 6) * Math.PI) * 3, 29 + k * 6.4, 31 - Math.sin((k / 6) * Math.PI) * 3, 0.9); };
const leaves = (ink = V) => (p) => { cap(B, frizz)(p); for (const [x, y, t] of [[30, 12, -34], [39, 5, -14], [48, 2, 4]]) p.paint(ellipse(x, y, 4, 13, t), ink, { tone: 0.6, detail: (a, b) => (Math.floor(a + b) % 5 === 0 ? -1.1 : 0.4) }); p.paint(limb(24, 30, 2.6, 72, 30, 2.6), L, { tone: 0.8 }); };
const flatwrap = (cloth, trim, gem = null) => (p) => { hang()(p); p.paint(curve([[16, 38], [12, 24], [26, 12], [48, 8], [70, 12], [84, 24], [80, 38], [64, 31], [48, 28], [32, 31]]), cloth, { tone: 0.6, detail: wrap }).paint(curve([[20, 30], [36, 18], [62, 13], [78, 19], [60, 24], [38, 30]]), trim, { tone: 0.9, edge: false, detail: wrap }); if (gem) p.paint(ellipse(48, 17, 5, 6), G, { tone: 1.2 }).paint(ellipse(48, 17, 2.8, 3.8), gem, { tone: 1.1 }); };
const sweat = (p) => p.paint(limb(24, 32, 3, 72, 32, 3), D, { tone: 0.8, detail: wrap });

// ---- 손에 든 것

const chisel = (p) => p.paint(shape([[64, 78], [98, 72], [100, 104], [66, 104]], { round: 0.1 }), INK.stone, { tone: 0.7, detail: (x, y) => (Math.floor(y + x * 0.17) % 7 < 2 && x > 68 && x < 95 && Math.floor(x * 1.3) % 3 ? -1.7 : 0.2) }).paint(limb(80, 86, 1.8, 90, 60, 2), I, { tone: 0.9 }).paint(limb(88, 64, 3.6, 91, 55, 3.6), L, { tone: 0.8 });
const oar = (p) => p.paint(limb(82, 104, 2.4, 87, 40, 2.2), L, { tone: 0.8 }).paint(curve([[83, 42], [79, 26], [84, 8], [92, 8], [96, 26], [91, 42]]), D, { tone: 0.7, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) });
const lampP = (p) => p.paint(curve([[68, 88], [98, 86], [92, 98], [76, 99]]), G, { tone: 1 }).paint(limb(84, 98, 2.4, 84, 104, 2.4), G, { tone: 0.7 }).paint(curve([[80, 88], [79, 78], [84, 66], [89, 78], [88, 88]]), Y, { tone: 1.6 }).paint(ellipse(84, 82, 2, 4), W, { tone: 1.4, edge: false });
const pearls = (p) => { p.paint(curve([[66, 90], [100, 88], [94, 102], [72, 103]]), L, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) }); for (const [x, y] of [[72, 88], [78, 85], [84, 84], [90, 85], [95, 87], [81, 89], [88, 89]]) p.paint(ellipse(x, y, 3.4, 3.4), W, { tone: 1.2 }); };
const jar = (p) => p.paint(curve([[76, 66], [92, 66], [90, 72], [99, 84], [95, 102], [73, 102], [68, 84], [78, 72]]), G, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -1.2 : 0.2) }).paint(ellipse(84, 66, 9, 2.6), G, { tone: 1.3 }).paint(ellipse(84, 66, 6, 1.4), A, { tone: 1 });
const bowl = (p) => p.paint(curve([[68, 84], [99, 82], [94, 98], [84, 102], [74, 99]]), B, { tone: 1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.7 : 0.2) }).paint(ellipse(83.5, 83, 15.4, 4), W, { tone: 0.9 });
const peppers = (p) => { p.paint(curve([[66, 84], [74, 76], [94, 76], [101, 84], [97, 104], [70, 104]]), D, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.6) % 5 === 0 ? -1 : 0.2) }); for (const [x, y] of [[73, 79], [78, 77], [83, 79], [88, 76], [93, 79], [80, 82], [89, 82]]) p.paint(ellipse(x, y, 2.4, 2.3), B, { tone: 0.8 }); };
const parrot = (p) => { p.paint(curve([[78, 58], [86, 56], [92, 66], [90, 84], [84, 100], [80, 84]]), V, { tone: 0.8, detail: strands }).paint(ellipse(82, 58, 7, 7), V, { tone: 1 }).paint(curve([[74, 56], [70, 61], [74, 66], [78, 62]]), R, { tone: 1 }).dot(B, 0, 80, 56, 2, 2).paint(limb(78, 65, 1.4, 88, 64, 1.4), R, { tone: 0.8 }); };
const banana = (p) => { for (const [dx, t] of [[0, -16], [6, 0], [12, 14]]) p.paint(curve([[74 + dx, 72], [78 + dx, 71], [82 + dx + t * 0.12, 88], [78 + dx + t * 0.12, 100], [74 + dx, 90]]), Y, { tone: 0.9 }); p.paint(limb(74, 71, 2.6, 91, 70, 2.6), V, { tone: 0.4 }); };
const umbrellaP = (p) => p.paint(limb(84, 104, 1.8, 84, 46, 1.6), G, { tone: 0.8 }).paint(curve([[64, 52], [70, 38], [84, 32], [98, 38], [104, 52], [84, 46]]), W, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.3) });
const thorns = (p) => { p.paint(limb(68, 104, 2, 92, 62, 1.6), L, { tone: 0.6 }); for (const [x, y, dx] of [[73, 95, -6], [78, 87, 6], [83, 78, -6], [88, 69, 6]]) p.paint(shape([[x - 1.6, y + 2], [x + dx, y - 6], [x + 1.6, y - 1]], { round: 0 }), D, { tone: 0.9 }); for (const [x, y] of [[80, 98], [90, 78], [94, 60]]) p.paint(ellipse(x, y, 4, 6, 30), V, { tone: 0.5 }); };
const tusk = (p) => p.paint(curve([[70, 104], [72, 84], [82, 66], [97, 56], [92, 72], [84, 88], [82, 104]]), C, { tone: 0.9 }).paint(limb(72, 92, 2.6, 84, 95, 2.6), G, { tone: 1.2 });
const threeLines = ash;

// ---- 묶음

const tamil = (more) => person({ skin: U, frame: [22, 75, 13], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: B, lip: 6, wear: draped(U, X, G, 1), hat: both(hang(), topknot()), ...more });
const deccan = (more) => tamil({ skin: T, wear: quilted(Q, G), hat: both(hang(), kullayi({ cloth: Q, band: G, plain: true })), ...more });
const coast = (more) => tamil({ skin: U, wear: draped(U, Z, G, 1), hat: both(hang(), turban(Z, W), shells), ...more });
const south = (more) => tamil({ skin: M, wear: draped(M, P, E, 1), hat: both(hang(), sideKnot(B, P), pearlBand), ...more });
const malai = (more) => tamil({ skin: M, wear: draped(M, O, G, 0), hat: both(hang(B, frizz), frontKnot()), ...more });
const kalinga = (more) => tamil({ skin: T, wear: quilted(N, W), hat: flatwrap(W, N), ...more });
const lady = (more) => person({ skin: T, frame: [20, 71, 9], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: sari(X), hat: both(hang(), parted, jewel()), over: both(discs(), mark()), ...more });

export const RAJENDRA = {
  // 층층의 금관과 붉은 비단, 이마의 세 줄 재, 손에 든 작은 물항아리
  rajendra: tamil({ frame: [23, 75, 14], brow: 1.2, open: 5, thick: 4, mouth: 'smile', nose: 13, lip: 8, wear: both(draped(U, X, G, 3), necklace(2, A)), hat: both(hang(), tiers()), over: both(threeLines, discs(G, X), jar) }),
  ramanRJ: tamil({ skin: T, frame: [22, 77, 12], brow: 0.8, open: 3, thick: 4, nose: 14, hair: I, lip: 7, wear: both(quilted(X, G), cord), hat: both(shikha(I), jaw(I, 3)), over: both(threeLines, wrinkles, sledge) }),
  vandiyaRJ: tamil({ frame: [22, 76, 13], brow: 0.4, open: 3, thick: 3, mouth: 'smile', hair: E, lip: 9, wear: draped(U, V, G, 2), hat: both(hang(E), turban(X, G, V, 58)), under: scimitar, over: both(discs(), wrinkles) }),
  chandranRJ: tamil({ skin: M, frame: [21, 73, 12], brow: 1.4, open: 5, thick: 4, mouth: 'calm', lip: 4, wear: both(chestBare(M), draped(M, X, L, 0)), hat: both(hang(B, frizz), topknot(B, C)), under: spear, over: both(threeLines, scarred(34, 52)) }),
  manijaRJ: tamil({ skin: T, frame: [23, 75, 15], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 13, lip: 9, wear: highland(I, H), hat: both(hang(), turban(R, G, null, 36)), under: bow, over: discs(G, V) }),
  nolambaRJ: tamil({ skin: T, frame: [21, 75, 11], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 14, lip: 6, wear: quilted(V, G), hat: both(hang(), kullayi({ cloth: V, band: G, gem: X })), under: scimitar }),
  araiyanRJ: tamil({ skin: M, frame: [25, 75, 17], brow: 1.8, open: 4, thick: 5, mouth: 'smile', lip: 10, wear: quilted(I, X), hat: both(hang(), padded(X)), over: roundShield(X) }),
  arulmoliRJ: tamil({ skin: T, frame: [20, 73, 10], brow: 0.6, open: 5, thick: 3, lip: 3, wear: both(quilted(C, X), cord), hat: both(hang(), topknot(B, G)), under: spear, over: threeLines }),
  sundaraRJ: tamil({ frame: [20, 72, 11], brow: -0.4, open: 6, thick: 3, mouth: 'smile', lip: 2, wear: both(draped(U, P, G, 2), necklace(1, W)), hat: both(hang(), tiers({ gem: P, rows: 3 })), over: both(threeLines, discs(G, P)) }),
  pallavaRJ: tamil({ skin: U, frame: [24, 76, 15], brow: 1.2, open: 3, thick: 4, mouth: 'frown', hair: I, lip: 8, wear: quilted(R, G), hat: both(hang(I), jaw(I, 1), turban(C, X, G, 60)), over: both(threeLines, tusk) }),
  kodaiRJ: lady({ skin: U, frame: [21, 73, 11], brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 11, wear: sari(V, C, U), hat: both(hang(I), parted, flowers(W)), over: herb }),
  velanRJ: tamil({ skin: M, frame: [20, 72, 12], brow: -1.2, open: 6, thick: 3, mouth: 'smile', lip: 3, wear: rags(X, M), hat: both(cap(B, frizz), sweat), over: goad }),
  marudanRJ: tamil({ skin: M, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 3, mouth: 'smile', nose: 11, hair: I, lip: 5, wear: rags(C, M), hat: both(cap(I, frizz), sweat), over: both(threeLines, wrinkles, chisel) }),
  kadalanRJ: tamil({ skin: M, frame: [22, 74, 14], brow: 0.6, open: 4, thick: 4, mouth: 'smile', lip: 7, wear: rags(A, M), hat: both(hang(B, frizz), turban(A, C, null, 62)), over: both(patch, oar) }),
  // ---- 서쪽 바닷가
  tulunadRJ: coast({ frame: [22, 75, 13], brow: 1.6, thick: 4, mouth: 'frown', lip: 8, wear: draped(U, Z, G, 2), under: scimitar, over: discs(W, Z) }),
  konkanaRJ: coast({ skin: T, frame: [21, 76, 11], brow: 0.8, open: 3, hair: I, lip: 6, hat: both(hang(I), jaw(I, 2), turban(W, Z), shells), under: spear }),
  harborRJ: coast({ skin: M, frame: [25, 74, 18], brow: -0.8, open: 6, thick: 4, mouth: 'shout', lip: 7, wear: rags(Z, M), over: peppers }),
  // ---- 서찰루키아
  doabRJ: deccan({ frame: [22, 75, 13], brow: 1.4, mouth: 'frown', lip: 7, hat: both(hang(), kullayi({ cloth: Q, gem: R })), under: scimitar }),
  fordRJ: deccan({ skin: U, frame: [24, 74, 16], brow: 1.8, open: 4, thick: 5, mouth: 'shout', lip: 6, hat: both(hang(), padded(Q)), over: roundShield(Q, E) }),
  kadambaRJ: deccan({ frame: [21, 77, 11], brow: 0.8, open: 3, hair: E, nose: 14, lip: 9, wear: draped(T, V, G, 2), hat: both(hang(E), tiers({ ink: E, gem: V, rows: 2 })), over: wrinkles }),
  gateVanRJ: deccan({ skin: U, frame: [22, 73, 14], brow: 1.2, open: 5, mouth: 'calm', lip: 4, wear: quilted(V, L), hat: both(hang(), padded(V)), under: spear }),
  hedgeRJ: deccan({ skin: M, frame: [20, 73, 11], brow: 2, open: 3, thick: 4, mouth: 'smile', lip: 3, wear: highland(V, L), hat: both(hang(B, frizz), leaves()), under: bow }),
  kulpakRJ: deccan({ frame: [24, 76, 15], brow: -0.4, open: 5, thick: 3, mouth: 'frown', hair: I, lip: 8, wear: draped(T, Q, G, 2), hat: both(hang(I), turban(Q, G, R, 48)), over: goldBag }),
  thornRJ: deccan({ skin: U, frame: [21, 74, 12], brow: 1.6, open: 5, mouth: 'shout', lip: 5, wear: quilted(L, Q), hat: both(hang(), turban(L, Q)), over: thorns }),
  mannaiRJ: deccan({ frame: [23, 76, 14], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: I, lip: 9, wear: quilted(I, Q), hat: both(hang(I), padded(I, G)), over: both(wrinkles, scimitarHilt) }),
  tuskerRJ: deccan({ skin: M, frame: [25, 74, 18], brow: 2.2, open: 4, thick: 5, mouth: 'shout', lip: 8, wear: chestBare(M), hat: both(hang(B, frizz), turban(Q, R, null, 34)), over: both(goad, scarred(62, 52)) }),
  satyashrayaRJ: deccan({ frame: [22, 77, 12], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 15, hair: I, lip: 9, wear: both(draped(T, Q, G, 3), necklace(2, W)), hat: both(hang(I), jaw(I, 4), tiers({ gem: Q })), over: discs(G, Q) }),
  chaserRJ: deccan({ frame: [20, 73, 10], brow: 1.4, open: 5, mouth: 'shout', lip: 2, hat: both(hang(), turban(W, Q, G, 64)), under: spear }),
  jayasimhaRJ: deccan({ frame: [21, 74, 12], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 13, lip: 5, wear: both(draped(T, Q, G, 3), necklace(1, R)), hat: both(hang(), tiers({ gem: R })), under: scimitar, over: discs(G, R) }),
  rattaRJ: deccan({ skin: U, frame: [24, 75, 16], brow: 0.4, open: 6, thick: 5, mouth: 'shout', lip: 10, wear: quilted(R, Q), hat: both(hang(), padded(Q, R)), over: roundShield(R, G) }),
  // ---- 판디야와 케랄라
  pandyaKingRJ: south({ skin: U, frame: [22, 76, 12], brow: -0.8, open: 6, thick: 3, mouth: 'frown', lip: 7, wear: both(draped(U, P, E, 3), necklace(3, W)), hat: both(hang(), tiers({ ink: E, gem: P }), pearlBand), over: discs(W, P) }),
  pearlRJ: south({ frame: [21, 73, 12], brow: 0.4, open: 5, mouth: 'shout', lip: 4, under: bow, over: pearls }),
  keralaRJ: malai({ skin: U, frame: [23, 75, 14], brow: 1.2, thick: 4, mouth: 'frown', lip: 8, wear: both(draped(U, O, G, 2), necklace(2, V)), hat: both(hang(), tiers({ gem: O, rows: 3 })), over: umbrellaP }),
  passRJ: malai({ frame: [20, 73, 11], brow: -0.6, open: 7, mouth: 'smile', lip: 3, hat: both(hang(B, frizz), leaves()), under: bow }),
  nairRJ: malai({ frame: [23, 74, 15], brow: 1.8, open: 4, thick: 5, mouth: 'shout', lip: 6, under: scimitar, over: roundShield(O) }),
  salaiRJ: malai({ skin: U, frame: [20, 77, 9], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: W, lip: null, wear: both(chestBare(U), draped(U, C, L, 0)), hat: both(shikha(W), jaw(W, 9, strands)), over: both(wrinkles, cane) }),
  shipRJ: malai({ frame: [24, 74, 16], brow: 1.4, open: 3, mouth: 'frown', hair: I, lip: 7, wear: rags(O, M), hat: both(hang(I, frizz), turban(O, C, null, 40)), over: oar }),
  // ---- 오타
  oddaRJ: kalinga({ frame: [23, 76, 14], brow: 1.4, thick: 4, mouth: 'frown', nose: 14, lip: 9, wear: both(draped(T, N, G, 3), necklace(1, R)), hat: flatwrap(N, W, R), over: discs(G, N) }),
  oddaBroRJ: kalinga({ frame: [20, 73, 10], brow: 1, open: 6, mouth: 'shout', lip: 3, under: spear, hat: flatwrap(W, N, V) }),
  kulutaRJ: kalinga({ skin: U, frame: [22, 75, 13], brow: 0.4, open: 3, hair: I, lip: 7, wear: draped(U, J, G, 2), hat: both(hang(I), tiers({ ink: G, gem: N, rows: 2 })), over: both(tusk, wrinkles) }),
  // ---- 이야기 인물
  fatherRJ: tamil({ frame: [23, 77, 13], brow: 0.8, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: E, lip: 8, wear: both(draped(U, W, G, 3), necklace(2, X)), hat: both(hang(E), tiers({ rows: 5 })), over: both(threeLines, wrinkles, discs(G, R)) }),
  kundavaiRJ: lady({ skin: U, frame: [21, 74, 10], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 12, wear: both(sari(W, G, U), necklace(3, X)), hat: both(hang(W), cap(W), veil(W, G)), over: both(wrinkles, discs(), garland) }),
  monkRJ: person({ skin: T, frame: [21, 74, 11], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 11, hair: I, wear: both(chestBare(T), (p) => p.paint(curve([[2, 104], [10, 82], [30, 74], [54, 86], [80, 78], [94, 90], [96, 104]]), Y, { tone: 0.4, detail: (x, y) => (Math.floor(x * 0.5 + y) % 7 === 0 ? -1 : 0.2) })), hat: shaved(I, T), over: both(wrinkles, bowl) }),
  jananathaRJ: tamil({ skin: T, frame: [20, 77, 9], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 15, hair: E, lip: 6, wear: both(draped(T, Q, X, 2), cord), hat: both(hang(E), kullayi({ cloth: C, silk: X, gem: A })), over: both(wrinkles, palmBook) }),
  araneriRJ: tamil({ skin: M, frame: [21, 72, 12], brow: -1.4, open: 7, thick: 3, mouth: 'smile', lip: 2, wear: rags(X, M), hat: both(cap(B, frizz), turban(C, X, null, 38)), over: banana }),
  mahindaRJ: tamil({ skin: U, frame: [21, 76, 11], brow: -0.8, open: 3, thick: 2, mouth: 'frown', hair: I, lip: 5, wear: draped(U, Y, L, 0), hat: both(hang(I), cap(I), jaw(I, 1)), over: both(wrinkles, anklet) }),
  rajadhirajaRJ: tamil({ frame: [22, 73, 12], brow: 1.2, open: 5, thick: 4, mouth: 'calm', lip: 3, wear: both(draped(U, X, G, 2), necklace(1, V)), hat: both(hang(), tiers({ gem: V, rows: 3 })), over: both(threeLines, umbrellaP) }),
  narayanaRJ: tamil({ skin: T, frame: [20, 76, 9], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 14, hair: I, lip: 4, wear: both(draped(T, C, X, 0), cord), hat: shikha(I, true), over: both(threeLines, letterVj(X)) }),
  narendraRJ: tamil({ skin: T, frame: [20, 73, 10], brow: -0.6, open: 5, thick: 2, mouth: 'calm', lip: 2, wear: both(draped(T, INK.india, G, 2), necklace(1, R)), hat: both(hang(), tiers({ gem: INK.india, rows: 3 })), over: both(discs(), palmBook) }),
  ammangaRJ: lady({ skin: U, frame: [20, 70, 9], open: 6, wear: both(sari(R, G, U), necklace(2, V)), hat: both(hang(), parted, jewel(V), flowers(Y)), over: both(discs(G, V), mark(), parrot) }),
  studentRJ: person({ skin: M, frame: [21, 69, 12], brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 8, hair: B, wear: rags(C, M), hat: both(cap(B, frizz), shikha(B)), over: both(threeLines, bowl) }),
};

function scimitarHilt(p) { p.paint(limb(82, 104, 2.6, 84, 78, 2.4), L, { tone: 0.8 }).paint(limb(74, 78, 2.4, 94, 76, 2.4), G, { tone: 1.1 }).paint(shape([[80, 76], [82, 44], [86, 34], [89, 44], [88, 76]], { round: 0.3 }), S, { tone: 0.9 }); }
