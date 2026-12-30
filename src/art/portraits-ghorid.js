import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, both, linen, purse, shaggy, trumpet } from './portraits-belisarius.js';
import { buffalo, cap as crop, chestBare, cord, discs, draped, flowers, goad, hang, jewel, mark, parted, rags, sari, turban, veil } from './portraits-chandragupta.js';
import { person } from './portraits-goryeo.js';
import { mukuta } from './portraits-jayavarman.js';
import { book, bow, gown, hairs, mail, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { ankus, brigandine, coat, felt, flask, hammer, jewelled, khud, pagri, plated, scarf, tear, wound } from './portraits-timur.js';
import { cap, herbs, hooded, key, robe, scroll, shovel, staff } from './portraits-yusuf.js';
import { hairline, strands, tuft } from './portrait-parts.js';

// 고르의 무함마드 편의 인물. 고르의 깃발이 붉고 튀르크 노예 부대의 깃발이 검었다는 말, 솜을 채운 큰 가죽 방패 카르와는 『나시르 연대기』에 나온다.
// 얼굴 생김새와 옷의 색, 손에 쥔 석류는 모두 게임용 각색이다. 왕비와 인도의 왕들은 그 시대의 조각에 보이는 관과 귀걸이를 참고했다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.skin, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver;
const O = INK.ghorid, Z = INK.ghaznavid, X = INK.chauhan, Q = INK.solanki, M = INK.gahadavala, KH = INK.khokhar, OG = INK.oguz, KW = INK.khwarezm, KT = INK.khitan, NZ = INK.nizari, FT = INK.fatimid, IR = INK.iran;
const grey = { hair: I }, white = { hair: E };
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);

// ---- 손에 든 것과 걸친 것

// 갈라진 틈으로 알이 보이는 석류
const fruit = (x = 82, y = 84, s = 1, open = true) => (p) => {
  p.paint(ellipse(x, y, 13 * s, 12.6 * s), O, { tone: 0.9 }).paint(shape([[x - 4 * s, y - 11 * s], [x - 6 * s, y - 19 * s], [x - 1.6 * s, y - 15 * s], [x + 0.6 * s, y - 20 * s], [x + 2.4 * s, y - 15 * s], [x + 6.4 * s, y - 18.6 * s], [x + 4 * s, y - 11 * s]], { round: 0.1 }), O, { tone: 0.2 });
  if (!open) return;
  p.paint(curve([[x - 1 * s, y - 8 * s], [x + 7 * s, y - 3 * s], [x + 6 * s, y + 6 * s], [x - 2 * s, y + 9 * s], [x - 6 * s, y + 1 * s]]), C, { tone: 0.6 });
  for (const [u, v] of [[0, -4], [4, -1], [-3, 0], [1, 2], [4.4, 4], [-1.6, 5.4]]) p.paint(ellipse(x + u * s, y + v * s, 1.9 * s, 2.1 * s), R, { tone: 1.4 });
};
// 소가죽에 솜을 채운 방패 카르와
const karwah = (p) => p.paint(shape([[62, 52], [98, 48], [100, 104], [60, 104]], { round: 0.12 }), L, { tone: 0.7, detail: (x, y) => (mod(x + y * 0.4, 9) < 1 || mod(y - x * 0.3, 11) < 1 ? -1.3 : 0.3) }).paint(curve([[62, 52], [70, 46], [82, 50], [92, 44], [99, 49], [98, 55], [80, 56], [64, 58]]), W, { tone: 0.9, detail: pelt });
const pennant = (cloth, dot) => (p) => p.paint(limb(86, -4, 1.7, 82, 104, 1.7), L, { tone: 0.6 }).paint(shape([[85, 0], [58, 4], [66, 14], [58, 26], [84, 28]], { round: 0.1 }), cloth, { tone: 0.8 }).paint(ellipse(75, 14, 4.4, 4.6), dot, { tone: 1.3 });
const bridle = (p) => { p.paint(limb(66, 104, 2, 90, 70, 1.8), L, { tone: 0.8 }).paint(limb(74, 104, 2, 92, 72, 1.8), L, { tone: 0.5 }).paint(ellipse(91, 69, 5, 5), G, { tone: 1 }).paint(ellipse(91, 69, 2.8, 2.8), L, { tone: -0.6 }); };
const shackle = (p) => { for (const [x, y] of [[70, 98], [76, 94], [82, 91], [88, 88]]) p.paint(ellipse(x, y, 4, 3), I, { tone: 1 }).paint(ellipse(x, y, 2, 1.2), B, { tone: 0.3 }); p.paint(ellipse(92, 82, 6.4, 7), I, { tone: 0.8 }).paint(ellipse(92, 82, 3.8, 4.4), B, { tone: 0.2 }); };
const die = (p) => { p.paint(ellipse(82, 82, 13, 13), G, { tone: 1.2 }).paint(ellipse(82, 82, 10.4, 10.4), Y, { tone: 0.7 }).paint(ellipse(82, 77, 2.6, 2.8), G, { tone: -0.4 }).paint(curve([[77, 91], [79, 81], [85, 81], [87, 91]]), G, { tone: -0.4 }); };
const pepper = (p) => { p.paint(curve([[64, 104], [66, 84], [74, 74], [92, 75], [101, 86], [101, 104]]), D, { tone: 0.5, detail: (x, y) => (mod(x + y, 6) === 0 ? -0.9 : 0.2) }).paint(ellipse(83, 75, 10, 3.6), B, { tone: 0.8, detail: (x, y) => (mod(x * 1.7 + y, 3) === 0 ? 1 : -0.4) }); };
const box = (p) => p.paint(shape([[66, 80], [98, 77], [99, 100], [67, 103]], { round: 0.05 }), L, { tone: 0.8, detail: (x, y) => (mod(y, 7) === 0 ? -1 : 0.2) }).paint(ellipse(83, 88, 3, 3.4), G, { tone: 1.2 });
const brick = (p) => { for (const [x, y] of [[70, 88], [84, 86], [77, 78]]) p.paint(shape([[x - 7, y], [x + 7, y - 1], [x + 7, y + 8], [x - 7, y + 9]], { round: 0.08 }), INK.jujube, { tone: 1 }); };
const flower = (p) => { p.paint(limb(84, 104, 1.6, 84, 74, 1.4), V, { tone: 0.8 }).paint(ellipse(76, 90, 7, 2.8, -28), V, { tone: 1 }); for (const [u, v] of [[-6, -2], [6, -2], [0, -7], [-3, 4], [4, 4]]) p.paint(ellipse(84 + u, 70 + v, 5, 4.6), R, { tone: 1.2 }); p.paint(ellipse(84, 70, 3, 3), Y, { tone: 1.2 }); };
const twoGone = (p) => p.paint(shape([[44, 63], [52, 63], [51, 67], [45, 67]], { round: 0.2 }), B, { tone: 0.2 });
const goldTooth = (p) => p.paint(shape([[46, 63.4], [50, 63.4], [50, 66.4], [46, 66.4]], { round: 0.1 }), Y, { tone: 1.6 });
const tooth = (p) => p.paint(shape([[45, 62.6], [51, 62.6], [50, 65], [46, 65]], { round: 0.1 }), W, { tone: 1 });
const childIn = (p) => { p.paint(ellipse(80, 80, 11, 12), T, { tone: 0.7 }).paint(curve([[69, 80], [69, 70], [80, 65], [91, 70], [91, 80], [80, 73]]), B, { tone: 0.6 }).paint(limb(80, 66, 1.6, 80, 60, 1.4), G, { tone: 1.2 }); for (const x of [76, 84]) p.paint(ellipse(x, 81, 1.4, 1.8), B, { tone: 0 }); p.paint(curve([[62, 104], [66, 92], [80, 90], [96, 93], [99, 104]]), Y, { tone: 0.6 }); };

// ---- 머리에 쓴 것

// 뾰족한 쇠투구에 석류빛 천을 두른 고르의 투구
export const ghurHelm = (cloth = O, metal = S, gem = G) => (p) => {
  hairline(p, 34, B);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 29, 34], [48 + side * 31, 58], [48 + side * 28, 76], [48 + side * 22, 66]]), metal, { tone: side < 0 ? 0.3 : 0, detail: (x, y) => (mod(x + mod(y, 6) * 1.4, 5) === 0 || mod(y, 4) === 0 ? -1 : 0.4) });
  p.paint(curve([[29, 26], [33, 10], [43, 0], [48, -10], [53, 0], [63, 10], [67, 26], [48, 21]]), metal, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 48), 8) === 7 ? -1.2 : 0.2) }).paint(ellipse(48, -8, 2.6, 4), G, { tone: 1.2 });
  p.paint(curve([[20, 38], [18, 26], [28, 17], [48, 14], [68, 17], [78, 26], [76, 38], [62, 30], [48, 28], [34, 30]]), cloth, { tone: 0.9, detail: (x, y) => (mod(y + (x - 48) * 0.35, 6) === 0 ? -1.3 : 0.3) }).paint(ellipse(48, 21, 4.6, 5), gem, { tone: 1.3 }).paint(ellipse(48, 21, 2.2, 2.6), R, { tone: 1.3 });
};
const bareTop = (p) => { hang(B)(p); crop(B)(p); p.paint(limb(24, 31, 1.8, 72, 31, 1.8), X, { tone: 0.8 }); };
const child = (ink = O) => (p) => { hairs(B)(p); p.paint(curve([[26, 30], [28, 15], [40, 7], [56, 7], [68, 15], [70, 30], [48, 25]]), ink, { tone: 0.9, detail: (x, y) => (mod(x + y, 9) === 0 ? 1.4 : 0.1) }); };
const kurta = (ink) => (p) => { linen(ink)(p); p.paint(limb(48, 80, 1.4, 48, 104, 1.4), G, { tone: 0.8 }); };

// ---- 묶음

const ghur = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1, open: 4, thick: 4, nose: 14, hair: B, beard: 4, lip: 5, wear: brigandine(O, G), hat: ghurHelm(), ...more });
const turk = (more) => person({ skin: F, frame: [23, 74, 14], brow: 0.8, open: 3, thick: 3, nose: 12, hair: B, chin: 4, lip: 4, wear: plated(S, B, G), hat: khud({ metal: S, trim: O, plume: B }), ...more });
const ghaz = (more) => person({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 14, hair: B, beard: 5, lip: 5, wear: plated(S, Z, G), hat: khud({ metal: S, trim: Z, plume: Z }), ...more });
const raj = (more) => person({ skin: U, frame: [21, 75, 12], brow: 1.2, open: 5, thick: 4, nose: 13, hair: B, lip: 11, wear: draped(U, X, G), hat: both(turban(X, X, G), discs()), ...more });
const wester = (more) => person({ skin: F, frame: [21, 75, 12], brow: 1, open: 4, thick: 4, nose: 14, hair: B, beard: 4, lip: 5, wear: plated(I, KW, G), hat: khud({ metal: I, trim: G, plume: KW }), ...more });
const learned = (more) => person({ skin: T, frame: [20, 76, 10], brow: 0, open: 4, thick: 2, nose: 14, hair: B, beard: 8, lip: 5, wear: robe(C, G), hat: wound({ cloth: W, peak: O }), ...more });

export const GHORID = {
  // 뾰족한 투구에 두른 석류빛 천, 금빛 못을 박은 겉옷, 손에 쥔 갈라진 석류
  ghorid: person({ skin: T, frame: [20, 74, 11], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 14, hair: B, beard: 2, lip: 4, under: spear, wear(p, team) { brigandine(O, G)(p, team); p.paint(curve([[26, 82], [34, 73], [48, 82], [62, 73], [70, 82], [48, 93]]), G, { tone: 0.9, detail: (x) => (mod(x, 5) === 0 ? -1.2 : 0.4) }); }, hat: ghurHelm(), over: fruit(82, 88, 0.9) }),
  ghiyathGH: person({ skin: T, frame: [23, 76, 14], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: B, beard: 7, lip: 6, wear: coat(O, W, G), hat: wound({ cloth: W, peak: O, gem: R }), over: fruit(82, 86, 0.9, false) }),
  oathGH: ghur({ skin: U, frame: [24, 74, 15], brow: 1.6, mouth: 'frown', beard: 6, wear: mail, hat: ghurHelm(L, I, S), over: both(scarred(60, 50), sword) }),
  karwahGH: ghur({ skin: J, frame: [24, 73, 16], brow: 0.2, open: 5, mouth: 'smile', nose: 12, beard: 3, wear: gown(D), hat: turban(O, O), over: karwah }),
  doctorGH: person({ skin: T, frame: [20, 73, 10], brow: 0.2, open: 5, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: B, wear: robe(V, G), hat: scarf(C, G), over: herbs }),
  guideGH: person({ skin: U, frame: [20, 76, 10], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 8, lip: 5, ...grey, wear: hooded(D, C), hat: both(turban(C), wrinkles), under: bow, over: flask }),
  standardGH: ghur({ frame: [20, 72, 11], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 12, beard: null, lip: 1, wear: brigandine(O, S), hat: ghurHelm(R, S, S), over: pennant(O, Y) }),
  kharnakGH: ghur({ skin: J, frame: [25, 75, 16], brow: 1.8, open: 4, thick: 5, mouth: 'shout', beard: 8, lip: 9, wear: plated(I, O, G), hat: khud({ metal: I, trim: G, plume: R }), over: hammer }),
  kharmilGH: ghur({ skin: F, frame: [20, 76, 10], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 16, beard: 5, wear: plated(S, L, G), hat: ghurHelm(N, S), over: brick }),
  yildizGH: turk({ skin: J, frame: [22, 75, 13], brow: 0.8, mouth: 'calm', chin: 7, lip: 6, wear: coat(N, B, G), hat: felt({ crown: B, brim: H, gem: G }), over: die }),
  mahoutGH: person({ skin: U, frame: [19, 74, 9], brow: -0.6, open: 6, thick: 2, mouth: 'smile', nose: 12, hair: B, lip: 6, wear: draped(U, V, G, 1), hat: pagri({ cloth: V }), over: ankus }),
  sirajGH: learned({ brow: 0.2, mouth: 'smile', beard: 10, wear: robe(C, O), hat: wound({ cloth: W, peak: V }), over: book }),
  tughrilGH: turk({ skin: F, frame: [24, 74, 15], brow: 0, open: 4, mouth: 'smile', chin: 5, wear: coat(V, H, G), hat: felt({ crown: V, brim: H, plume: W }), over: shovel }),
  aibakGH: turk({ skin: J, frame: [23, 73, 14], brow: -0.2, open: 4, thick: 4, mouth: 'smile', nose: 11, chin: 5, lip: 5, wear: plated(S, O, G), hat: khud({ metal: S, trim: G, plume: B }), over: purse }),
  tulakiGH: learned({ skin: J, frame: [21, 77, 12], brow: 1, open: 3, thick: 4, mouth: 'calm', beard: 11, ...grey, wear: both(mail, (p) => p.paint(curve([[14, 104], [18, 84], [32, 74], [40, 90], [42, 104]]), O, { tone: 0.6 })), hat: both(wound({ cloth: W, peak: I }), wrinkles), over: key }),
  qiwamGH: learned({ skin: F, frame: [19, 75, 9], brow: -0.4, mouth: 'calm', beard: 5, wear: robe(O, G), hat: wound({ cloth: C, peak: O, gem: G }), over: scroll }),
  khaljGH: person({ skin: T, frame: [20, 71, 11], brow: 0.4, open: 6, thick: 3, mouth: 'smile', nose: 12, hair: B, lip: 1, wear: coat(D, H, L), hat: shaggy(L), over: bridle }),
  ayyahGH: turk({ skin: T, frame: [22, 73, 13], brow: 1, open: 5, mouth: 'shout', chin: null, lip: 3, wear: plated(I, B, O), hat: khud({ metal: I, trim: O, plume: O }), over: bridle }),
  qubachaGH: turk({ skin: F, frame: [21, 75, 11], brow: 0.2, open: 3, mouth: 'calm', chin: 6, lip: 5, wear: coat(A, B, G), hat: felt({ crown: A, brim: B, gem: R }), under: bow, over: arrow }),
  iltutmishGH: turk({ skin: F, frame: [20, 73, 10], brow: 0.6, open: 5, thick: 2, mouth: 'calm', nose: 13, chin: null, lip: 2, wear: brigandine(N, G), hat: khud({ metal: S, trim: N, plume: W }), over: scimitar }),

  // ---- 초상만 있는 사람들
  uncleGH: person({ skin: T, frame: [23, 77, 14], brow: 1, open: 3, thick: 5, mouth: 'frown', nose: 16, beard: 11, lip: 8, ...grey, wear: coat(L, W, G), hat: both(wound({ cloth: D, peak: L, gem: G }), wrinkles) }),
  wardenGH: ghur({ skin: J, frame: [22, 74, 14], brow: -0.8, open: 4, mouth: 'frown', beard: 5, ...grey, wear: gown(K), hat: shaggy(K), over: both(wrinkles, key) }),
  uchDaughterGH: person({ skin: T, frame: [19, 72, 9], brow: -0.8, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, hair: B, wear: sari(A, G, T), hat: both(parted, discs(E, A), mark()) }),
  mulrajGH: person({ skin: T, frame: [21, 69, 13], brow: 0.2, open: 7, thick: 1, mouth: 'smile', nose: 9, hair: B, wear: draped(T, Y, G), hat: both(mukuta(R, 2), discs()) }),
  merchantGH: person({ skin: U, frame: [23, 73, 15], brow: -1, open: 6, thick: 2, mouth: 'frown', nose: 14, hair: B, lip: 7, wear: kurta(C), hat: both(pagri({ cloth: Q, gem: G }), discs()), over: pepper }),
  malikshahGH: person({ skin: T, frame: [21, 70, 12], brow: 0, open: 7, thick: 1, mouth: 'smile', nose: 9, hair: B, wear: coat(Z, C, G), hat: child(Z), over: tooth }),
  mintGH: person({ skin: U, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 9, ...grey, wear: rags(L, U), hat: both(turban(X), wrinkles), over: die }),
  raziGH: learned({ skin: F, frame: [20, 77, 9], brow: 0.8, open: 4, thick: 3, mouth: 'calm', beard: 12, ...white, wear: robe(N, G), hat: both(wound({ cloth: W, peak: N }), wrinkles), over: book }),
  treasurerGH: learned({ skin: J, frame: [23, 74, 15], brow: -0.4, open: 5, mouth: 'smile', beard: 4, ...grey, wear: robe(O, G), hat: wound({ cloth: O, peak: G }), over: key }),
  daughterGH: person({ skin: T, frame: [19, 73, 10], brow: -0.2, open: 5, thick: 2, mouth: 'calm', nose: 13, lash: true, hair: B, wear: robe(O, G), hat: scarf(W, O), over: box }),
  oldmanGH: person({ skin: U, frame: [21, 76, 11], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 9, lip: 6, ...white, wear: kurta(W), hat: both(cap(C, E), wrinkles), over: staff }),
  visitorGH: person({ skin: T, frame: [22, 70, 14], brow: 0.4, open: 7, thick: 1, mouth: 'smile', nose: 9, lash: true, hair: B, wear: kurta(A), hat: parted, over: flower }),

  // ---- 맞선 사람들
  yalduzHeratGH: wester({ skin: J, frame: [25, 75, 17], brow: 1.6, mouth: 'smile', beard: 6, lip: 8, wear: coat(IR, H, G), hat: khud({ metal: G, trim: IR, plume: W }), over: scimitar }),
  heratFlagGH: wester({ skin: F, frame: [19, 73, 9], brow: -1, open: 6, thick: 2, mouth: 'frown', beard: null, lip: 3, wear: brigandine(IR, S), hat: khud({ metal: S, trim: IR }), over: pennant(IR, W) }),
  ghuzzChiefGH: turk({ skin: T, frame: [24, 75, 15], brow: 1.6, mouth: 'frown', chin: 9, lip: 8, ...grey, wear: coat(OG, H, L), hat: felt({ crown: OG, brim: H }), over: both(wrinkles, shovel) }),
  ghuzzBannerGH: turk({ skin: J, frame: [22, 72, 14], brow: 0.4, open: 5, mouth: 'shout', chin: null, lip: 3, wear: coat(L, H, OG), hat: shaggy(H), over: pennant(O, Y) }),
  gardezGH: ghaz({ skin: J, frame: [22, 77, 12], brow: 0.8, mouth: 'frown', beard: 9, ...grey, wear: gown(L), hat: both(wound({ cloth: D, peak: Z }), wrinkles), over: brick }),
  gardezBowGH: ghaz({ frame: [20, 73, 11], brow: -0.8, open: 6, thick: 2, mouth: 'frown', beard: 1, wear: brigandine(Z, S), hat: turban(L), under: bow, over: arrow }),
  multanGH: learned({ skin: U, frame: [21, 76, 11], brow: 1, open: 4, thick: 4, mouth: 'calm', beard: 7, wear: plated(S, FT, G), hat: wound({ cloth: FT, peak: G, gem: W }), over: sword }),
  canalGH: person({ skin: U, frame: [23, 74, 14], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: B, beard: 3, lip: 6, wear: rags(FT, U), hat: turban(D), over: shovel }),
  uchRajaGH: raj({ skin: T, frame: [22, 75, 13], brow: 1.4, mouth: 'frown', lip: 13, wear: jewelled(X), hat: both(turban(R, R, G), discs()), over: sword }),
  uchGateGH: raj({ frame: [24, 74, 16], brow: 1.6, mouth: 'shout', beard: 3, lip: 10, wear: brigandine(X, G), hat: khud({ metal: S, trim: X }), over: buffalo }),
  sankuranGH: turk({ skin: T, frame: [21, 76, 12], brow: 1, mouth: 'calm', chin: 10, lip: 6, ...grey, wear: coat(D, H, OG), hat: both(felt({ crown: W, brim: H }), wrinkles), over: spear }),
  sankuranAuntGH: person({ skin: T, frame: [23, 74, 14], brow: 1, open: 4, thick: 3, mouth: 'shout', nose: 13, lash: true, ...grey, wear: coat(OG, W, G), hat: both(scarf(W, OG), wrinkles), over: staff }),
  // 아들을 안은 왕비
  naikiGH: person({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 5, thick: 3, mouth: 'calm', nose: 12, lash: true, hair: B, wear: sari(Q, G, T), hat: both(veil(Q, G), jewel(R), discs()), over: childIn }),
  solankiGH: raj({ skin: U, frame: [22, 75, 13], brow: 1.4, mouth: 'frown', beard: 2, lip: 12, wear: brigandine(Q, G), hat: both(turban(Q, W, G), discs()), over: spear }),
  peshawarGH: ghaz({ skin: F, frame: [20, 75, 10], brow: -0.6, mouth: 'frown', beard: 4, wear: plated(S, Z, S), hat: khud({ metal: S, trim: Z, plume: W }), over: scroll }),
  peshawarOldGH: ghaz({ skin: J, frame: [21, 77, 11], brow: 1.2, open: 3, mouth: 'frown', beard: 12, lip: 8, ...white, wear: mail, hat: both(khud({ metal: I, trim: Z }), wrinkles), over: bridle }),
  khusrauGH: ghaz({ skin: F, frame: [20, 76, 10], brow: -0.8, open: 4, thick: 2, mouth: 'calm', beard: 5, wear: jewelled(Z), hat: wound({ cloth: W, peak: Z, gem: G }), over: scroll }),
  lahoreEleGH: person({ skin: U, frame: [22, 74, 14], brow: -0.8, open: 6, thick: 3, mouth: 'frown', nose: 13, hair: B, lip: 9, wear: draped(U, Z, G, 1), hat: pagri({ cloth: Z, gem: G }), over: goad }),
  lahoreGeneralGH: ghaz({ skin: T, frame: [24, 75, 15], brow: 1.6, open: 5, thick: 5, mouth: 'shout', beard: 7, lip: 9, wear: plated(I, Z, G), hat: khud({ metal: I, trim: G, plume: Z }), over: both(scarred(36, 52), scimitar) }),
  debalGH: person({ skin: U, frame: [22, 76, 12], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: B, beard: 6, lip: 5, wear: brigandine(FT, G), hat: wound({ cloth: A, peak: FT }), over: spear }),
  shipmanGH: person({ skin: U, frame: [24, 73, 16], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 14, hair: B, beard: 4, lip: 7, wear: rags(A, U), hat: turban(R), over: pepper }),
  sultanshahGH: wester({ skin: F, frame: [20, 74, 11], brow: 1.4, open: 5, mouth: 'smile', beard: 3, wear: jewelled(KW), hat: khud({ metal: G, trim: KW, plume: W }), over: scimitar }),
  heratOldGH: wester({ skin: J, frame: [22, 77, 13], brow: -0.4, open: 3, mouth: 'frown', beard: 10, ...grey, wear: coat(I, H, G), hat: both(felt({ crown: KW, brim: H }), wrinkles), over: sword }),
  bhatindaGH: raj({ frame: [23, 76, 14], brow: 1, mouth: 'frown', lip: 14, ...grey, wear: brigandine(X, S), hat: both(turban(W, X, G), discs()), over: brick }),
  bhatindaBowGH: raj({ frame: [19, 73, 10], brow: -0.6, open: 6, thick: 2, mouth: 'calm', lip: 4, wear: draped(U, L, G, 1), hat: both(turban(L), discs()), under: bow, over: arrow }),
  prithviGH: raj({ skin: T, frame: [21, 74, 12], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 13, lip: 12, wear: jewelled(X), hat: both(turban(X, R, G, 48), discs()), under: bow, over: arrow }),
  // 이 두 개가 없는 델리의 라이
  govindGH: raj({ skin: U, frame: [25, 75, 17], brow: 2, open: 5, thick: 5, mouth: 'shout', beard: 4, lip: 14, wear: plated(G, X, G), hat: khud({ metal: G, trim: X, plume: R }), over: both(twoGone, goad) }),
  jaichandGH: raj({ skin: T, frame: [23, 77, 14], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 14, lip: 11, ...grey, wear: jewelled(M), hat: both(mukuta(R, 3), discs()), over: goldTooth }),
  whiteElephantGH: person({ skin: U, frame: [20, 74, 10], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: B, lip: 5, wear: draped(U, M, G, 1), hat: both(pagri({ cloth: W, gem: M }), flowers(W)), over: ankus }),
  kumarpalGH: raj({ skin: U, frame: [22, 78, 12], brow: 0.8, open: 3, mouth: 'frown', nose: 15, beard: 8, lip: 12, ...white, wear: jewelled(L), hat: both(turban(X, W, G), wrinkles), over: staff }),
  thangirGH: raj({ skin: U, frame: [25, 74, 17], brow: 1.8, mouth: 'frown', beard: 3, wear: plated(I, X, S), hat: khud({ metal: I, trim: X }), over: both(key, scarred(60, 52)) }),
  alishahGH: wester({ skin: F, frame: [19, 73, 10], brow: -0.8, open: 5, thick: 2, mouth: 'frown', beard: 1, lip: 3, wear: jewelled(KW), hat: wound({ cloth: KW, peak: G, gem: R }), over: sword }),
  surtashGH: wester({ skin: J, frame: [24, 75, 16], brow: 0.6, open: 5, mouth: 'frown', beard: 5, wear: plated(S, KW, G), hat: khud({ metal: S, trim: KW, plume: R }), over: spear }),
  muhtashamGH: learned({ skin: F, frame: [20, 77, 10], brow: 0.4, mouth: 'smile', beard: 9, ...grey, wear: robe(NZ, W), hat: both(wound({ cloth: W, peak: NZ }), wrinkles), over: book }),
  fidaiGH: person({ skin: T, frame: [20, 74, 10], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: B, beard: 1, lip: 2, wear: hooded(NZ, C), hat: turban(NZ) }),
  khwarazmGH: wester({ skin: F, frame: [22, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', beard: 7, lip: 7, wear: jewelled(KW), hat: wound({ cloth: B, peak: KW, gem: G }), over: scimitar }),
  gateCanalGH: wester({ skin: J, frame: [23, 74, 15], brow: 1.2, mouth: 'shout', beard: 6, ...grey, wear: gown(D), hat: shaggy(H, H), over: shovel }),
  hornGH: wester({ frame: [23, 73, 15], brow: 0.4, open: 5, mouth: 'smile', beard: null, lip: 6, wear: brigandine(KW, S), hat: khud({ metal: S, trim: KW }), over: trumpet }),
  tayangguGH: person({ skin: J, frame: [22, 77, 13], brow: 0.6, open: 3, thick: 3, mouth: 'calm', nose: 12, chin: 13, lip: 9, ...white, wear: plated(B, KT, G), hat: both(felt({ crown: KT, brim: B, plume: W }), wrinkles), under: bow }),
  uthmanGH: wester({ skin: F, frame: [20, 73, 10], brow: 0, open: 4, thick: 3, mouth: 'smile', beard: 3, wear: jewelled(A), hat: wound({ cloth: W, peak: A, gem: R }), over: scroll }),
  bakanGH: person({ skin: T, frame: [24, 76, 15], brow: 1.4, open: 4, thick: 5, mouth: 'smile', nose: 14, hair: B, beard: 8, lip: 11, wear: both(chestBare(T), (p) => p.paint(curve([[14, 104], [18, 82], [34, 73], [44, 92], [46, 104]]), KH, { tone: 0.6, detail: strands })), hat: turban(KH, KH), over: spear }),
  sarkaGH: person({ skin: U, frame: [25, 74, 17], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 14, hair: B, beard: 6, lip: 9, wear: rags(KH, U), hat: bareTop, over: both(scarred(37, 52), hammer) }),
  raisalGH: person({ skin: T, frame: [22, 77, 12], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 14, lip: 13, ...white, wear: both(draped(T, W, G, 1), cord), hat: both(turban(W), wrinkles) }),
  khokharSonGH: person({ skin: T, frame: [20, 72, 11], brow: 0.6, open: 6, thick: 3, mouth: 'frown', nose: 12, hair: B, lip: 2, wear: both(linen(KH), cord), hat: both(turban(KH), tear), over: sword }),
};
