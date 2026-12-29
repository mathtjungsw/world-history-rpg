import { INK } from './palette.js';
import { banded, banner, bald, both, caftan, cloak, curled, fringe, furs, jar, javelins, knit, lamellae, linen, patch, pearls, ridge, roll, shaggy, shieldB, spangen, topknot, wheel, whip } from './portraits-belisarius.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { frizz, strands } from './portrait-parts.js';
import { axe, quill } from './portraits-jeanne.js';
import { book, bow, hairs, locks, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 테오도리크 편의 인물. 테오도리크의 단정한 앞머리와 콧수염, 수놓은 옷은 세니갈리아에서 나온 금메달의 얼굴에서 떠올렸다.
// 독수리 걸쇠와 네 조각 투구, 비늘 갑옷은 그 무렵의 유물을 따랐고, 나머지 얼굴과 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver;
const O = INK.goth, P = INK.byzantium, Z = INK.sarmatia, U = INK.bulgar, K = INK.gepid, N = INK.odoacer;
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];

// ---- 옷과 꾸미개

// 고트 사람의 독수리 걸쇠
const eagle = (inner, gem = R) => (p, team, skin) => {
  inner(p, team, skin);
  for (const [x, t] of [[27, 1], [69, -1]]) {
    p.paint(curve([[x - 6 * t, 78], [x, 74], [x + 6 * t, 80], [x + 3 * t, 92], [x, 97], [x - 4 * t, 90]]), G, { tone: 1 });
    p.paint(ellipse(x, 83, 2.4, 2.8), gem, { tone: 1 }).paint(ellipse(x + t, 90, 1.6, 2), gem, { tone: 0.6 }).dot(A, 4, x - 2 * t, 77, 1, 1);
  }
};
// 어머니가 짠 긴 옷. 목둘레와 앞자락에 마름모 무늬 띠를 둘렀다.
export const woven = (cloth, trim = G, spark = R) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.3, detail: pleats });
  p.paint(shape([[42, 82], [54, 82], [56, 104], [40, 104]], { round: 0.1 }), trim, { tone: 0.7, detail: (x, y) => (Math.abs(((x - 48 + 60) % 6) - 3) + Math.abs((y % 6) - 3) < 1.6 ? -1.6 : 0.2) });
  p.paint(curve([[30, 74], [48, 90], [66, 74], [72, 78], [48, 98], [24, 78]]), trim, { tone: 0.8 });
  for (let k = -3; k <= 3; k += 1) p.paint(ellipse(48 + k * 6.4, 91 - Math.abs(k) * 4.4, 1.9, 2.1), k % 2 ? spark : A, { tone: 1.2 });
};
export const plain = (cloth, rope = L) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.1, detail: pleats });
  p.paint(shape([[43, 74], [53, 74], [51, 92], [45, 92]], { round: 0.2 }), INK.skin, { tone: -0.2 });
  for (const y of [80, 86]) p.line(rope, 1, 43, y, 53, y + 3, 1.2);
};
const apron = (cloth, front = C) => both(plain(cloth), (p) => p.paint(shape([[34, 84], [62, 84], [66, 104], [30, 104]], { round: 0.1 }), front, { tone: 0.5, detail: pleats }));
// 로마 사람의 흰 겉옷과 자줏빛 줄
const robeR = (stripe = P) => (p) => {
  p.paint(curve(chest), W, { tone: -0.2, detail: pleats });
  p.paint(curve([[20, 78], [36, 73], [62, 92], [70, 104], [52, 104], [40, 92]]), W, { tone: 0.5, detail: (x, y) => (Math.floor(x + y) % 8 === 0 ? -1 : 0.2) }).paint(limb(28, 77, 2, 58, 102, 2), stripe, { tone: 0.6 });
};
export const stole = (cloth = P) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0, detail: pleats }).paint(curve([[26, 78], [48, 92], [70, 78], [74, 84], [52, 98], [52, 104], [44, 104], [44, 98], [22, 84]]), W, { tone: 0.6 });
  for (const [x, y] of [[31, 86], [48, 99], [65, 86]]) p.paint(limb(x, y - 3, 0.9, x, y + 3, 0.9), B, { tone: 0.8 }).paint(limb(x - 3, y, 0.9, x + 3, y, 0.9), B, { tone: 0.8 });
};
// 독수리 머리로 끝나는 허리띠와 비늘 옷
export const scales = (metal, trim) => (p) => {
  p.paint(curve(chest), metal, { tone: 0.2, detail: (x, y) => (Math.hypot(((x + (Math.floor(y / 5) % 2) * 3) % 6) - 3, (y % 5) - 1) < 1.9 ? 0.8 : -0.8) });
  p.paint(curve([[33, 74], [48, 87], [63, 74], [68, 78], [48, 94], [28, 78]]), trim, { tone: 0.7 });
};

// ---- 머리

const crown = (hair, gem = R) => (p) => {
  locks(p, hair);
  p.paint(shape([[23, 32], [23, 20], [73, 20], [73, 32], [48, 28]], { round: 0.15 }), G, { tone: 0.9 });
  for (const [x, ink] of [[29, A], [38, R], [48, gem], [58, R], [67, A]]) p.paint(ellipse(x, 25, 2.6, 3), ink, { tone: 1 });
  for (const x of [34, 48, 62]) p.paint(ellipse(x, 17, 2.4, 2.8), W, { tone: 0.9 });
};
// 두 갈래로 땋아 어깨에 늘인 머리
export const braids = (hair, tie = R) => (p) => {
  p.paint(curve([[24, 44], [20, 26], [32, 9], [48, 5], [64, 9], [76, 26], [72, 44], [66, 32], [49, 22], [30, 32]]), hair, { tone: 0.5, detail: strands }).line(hair, 0, 48, 6, 49, 22, 1.4);
  for (const x of [21, 75]) { for (let k = 0; k < 7; k += 1) p.paint(ellipse(x + (x < 48 ? -k : k) * 0.3, 42 + k * 7, 5 - k * 0.25, 4.6), hair, { tone: k % 2 ? 0.2 : 0.7, detail: strands }); p.paint(limb(x - 4, 90, 1.8, x + 4, 90, 1.8), tie, { tone: 0.8 }); }
};
export const scarf = (cloth, hair = null) => (p) => {
  if (hair) p.paint(curve([[27, 40], [30, 24], [48, 19], [66, 24], [69, 40], [58, 29], [48, 26], [38, 29]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[20, 60], [18, 30], [28, 10], [48, 4], [68, 10], [78, 30], [76, 60], [80, 82], [70, 80], [72, 44], [66, 28], [48, 21], [30, 28], [24, 44], [26, 80], [16, 82]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(x + y * 0.4) % 8 === 0 ? -1.1 : 0.2) });
};
const cowl = (hair) => (p) => p.paint(curve([[25, 40], [25, 28], [33, 22], [63, 22], [71, 28], [71, 40], [66, 33], [48, 30], [30, 33]]), hair, { tone: 0.5, detail: strands });
// 끝이 앞으로 굽은 스텝의 모자
export const peaked = (felt, trim, hair = B) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[24, 32], [28, 12], [42, 0], [52, -12], [62, -12], [60, -2], [68, 12], [72, 32], [48, 27]]), felt, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.7 + y) % 8 === 0 ? -1 : 0.2) });
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 22, 28], [48 + s * 29, 34], [48 + s * 28, 58], [48 + s * 21, 56]]), felt, { tone: s < 0 ? 0.5 : 0 });
  p.paint(limb(24, 30, 3, 72, 30, 3), trim, { tone: 0.8, detail: (x) => (Math.floor(x) % 7 < 2 ? -1.4 : 0.3) });
};
export const jewel = (gem) => (p) => p.paint(limb(25, 30, 1.8, 71, 30, 1.8), G, { tone: 1 }).paint(ellipse(48, 30, 3.4, 3.8), gem, { tone: 1.2 });

// ---- 손에 든 것

// 글자를 배우던 막대기. 해마다 금을 하나씩 그었다.
const tally = (p) => { p.paint(limb(86, 40, 2.6, 80, 104, 2.8), L, { tone: 1 }); for (let k = 0; k < 7; k += 1) p.line(L, 0, 82 - k * 0.4, 52 + k * 6, 87 - k * 0.4, 53 + k * 6, 1.4); };
const distaff = (p) => p.paint(limb(86, 30, 1.8, 80, 104, 1.8), L, { tone: 0.7 }).paint(curve([[80, 36], [84, 18], [92, 20], [95, 36], [90, 52], [82, 50]]), C, { tone: 0.7, detail: frizz }).paint(limb(80, 40, 1.4, 94, 42, 1.4), O, { tone: 0.8 });
export const sack = (p) => p.paint(curve([[70, 100], [70, 82], [80, 72], [79, 65], [91, 65], [90, 72], [99, 82], [99, 100]]), D, { tone: 0.4, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.8 : 0.2) }).paint(limb(79, 71, 1.8, 91, 71, 1.8), L, { tone: 0.6 });
export const crozier = (p) => p.paint(limb(82, 104, 2, 84, 34, 2), L, { tone: 0.9 }).paint(curve([[82, 36], [80, 20], [87, 10], [96, 16], [95, 28], [89, 29], [91, 22], [88, 17], [85, 23], [87, 36]]), G, { tone: 1 });
export const long = (p) => p.paint(limb(90, -4, 1.7, 78, 104, 1.7), L, { tone: 0.8 }).paint(shape([[91, -12], [94, 4], [90, 8], [86, 3]], { round: 0.3 }), S, { tone: 1 });
const lantern = (p) => p.paint(limb(84, 56, 1.2, 84, 66, 1.2), I, { tone: 0.6 }).paint(shape([[76, 66], [93, 66], [95, 90], [74, 90]], { round: 0.1 }), I, { tone: 0.5 }).paint(shape([[79, 70], [90, 70], [91, 86], [78, 86]], { round: 0.1 }), INK.dawn, { tone: 2 }).paint(ellipse(84.6, 79, 2.4, 5), W, { tone: 1.4 });

const goth = (more) => person({ skin: INK.pale, frame: [21, 74, 12], hair: D, ...more });
const roman = (more) => person({ frame: [20, 74, 11], hair: B, ...more });
const nomad = (more) => person({ skin: INK.tan, frame: [23, 74, 14], hair: B, thick: 4, lip: 7, ...more });
const lady = (more) => person({ skin: INK.pale, frame: [19, 72, 8], lash: true, thick: 2, nose: 10, mouth: 'smile', ...more });

export const THEODORIC = {
  // ---- 고트
  theodoric: goth({ frame: [21, 74, 12], brow: 0.8, open: 5, thick: 3, nose: 13, lip: 5, hair: D, under: sword, wear: eagle(cloak(O, G, woven(C, G)), A), hat: both(fringe(D), jewel(R)) }),
  soasTH: goth({ frame: [23, 76, 15], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 9, hair: E, lip: 8, under: long, wear: eagle(lamellae(I, O)), hat: spangen({ metal: I, band: G }), over: both(wrinkles, scarred(32, 48)) }),
  theudimundTH: goth({ frame: [20, 72, 11], brow: 0.4, open: 5, thick: 3, nose: 12, beard: 1, hair: Y, lip: 3, under: spear, wear: eagle(furs(O, L)), hat: banded(Y, G) }),
  astatTH: goth({ frame: [23, 75, 15], brow: 1.2, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 7, hair: Y, lip: 9, under: axe, wear: eagle(mail), hat: hairs(Y) }),
  inviliaTH: goth({ frame: [20, 76, 9], brow: 0.8, open: 3, thick: 3, nose: 14, beard: 4, hair: L, lip: 6, under: long, wear: eagle(lamellae(L, G)), hat: spangen({ metal: S, band: O, cheeks: false }) }),
  fredericTH: goth({ frame: [21, 73, 12], brow: 2, open: 5, thick: 4, mouth: 'frown', nose: 12, beard: 2, hair: B, lip: 5, under: sword, wear: furs(R, H), hat: banded(B, R), over: scarred(58, 50) }),
  pitziaTH: goth({ frame: [21, 73, 11], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, beard: 0, hair: D, lip: 4, under: shieldB(O, W), wear: eagle(lamellae(S, O)), hat: spangen({ metal: G, band: I, plume: O }) }),
  ibbaTH: goth({ frame: [22, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 5, hair: L, lip: 7, under: javelins, wear: eagle(scales(I, R)), hat: spangen({ metal: S, plume: W }) }),
  visigothTH: goth({ frame: [23, 75, 14], brow: 1, open: 4, thick: 4, nose: 13, beard: 10, hair: B, lip: 9, under: sword, wear: eagle(cloak(V, null, mail), V), hat: banded(B, G) }),
  leontiaTH: lady({ skin: INK.skin, frame: [18, 72, 8], brow: 0.2, open: 6, hair: B, wear: cloak(INK.sea, null, linen(C)), hat: roll(A, B), over: quill }),
  hildeTH: lady({ frame: [21, 72, 11], brow: -0.4, open: 4, hair: Y, wear: apron(V), hat: scarf(C, Y), over: jar }),
  wambaTH: goth({ frame: [24, 74, 16], brow: -0.4, open: 4, thick: 5, mouth: 'smile', nose: 11, beard: 6, hair: L, lip: 7, wear: apron(D, L), hat: both(curled(L), knit(R, L)), over: wheel }),
  ragnarisTH: goth({ frame: [19, 75, 8], brow: 0.8, open: 3, thick: 3, nose: 13, beard: 2, hair: H, lip: 3, under: bow, wear: furs(V, L), hat: shaggy(L, H) }),
  // ---- 사르마티아
  babaiTH: nomad({ frame: [24, 75, 16], brow: 2, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 9, lip: 10, under: sword, wear: both(scales(G, Z), (p) => p.paint(ellipse(48, 95, 5, 5), R, { tone: 1.2 })), hat: both(hairs(B), spangen({ metal: G, band: Z, plume: Z })) }),
  lancerTH: nomad({ frame: [21, 75, 12], brow: 1.6, open: 3, mouth: 'frown', beard: 2, under: long, wear: scales(I, Z), hat: spangen({ metal: I, band: Z, nasal: true }) }),
  cityTH: nomad({ frame: [22, 76, 13], brow: 0.8, open: 4, nose: 14, beard: 11, hair: L, lip: 8, under: shieldB(Z), wear: furs(Z, H), hat: peaked(Z, G, L), over: wrinkles }),
  gateTH: nomad({ frame: [24, 73, 17], brow: 2.4, open: 5, mouth: 'shout', beard: 5, under: axe, wear: scales(L, G), hat: peaked(L, Z) }),
  // ---- 동로마
  stobiTH: roman({ frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 1, lip: 3, under: sword, wear: cloak(P, null, lamellae(S)), hat: ridge({ metal: S, crest: P }) }),
  centurionTH: roman({ skin: INK.tan, frame: [23, 74, 15], brow: 1.8, open: 3, thick: 4, nose: 14, under: shieldB(P, G), wear: lamellae(I, P), hat: ridge({}), over: both(wrinkles, scarred(33, 52)) }),
  // ---- 불가르
  bulgarTH: nomad({ frame: [23, 73, 15], brow: 1.8, open: 3, thick: 4, nose: 12, beard: 4, lip: 10, under: bow, wear: furs(U, H), hat: topknot(B, G), over: scarred(60, 52) }),
  scoutTH: nomad({ frame: [20, 72, 11], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 10, lip: 5, under: whip, wear: caftan(U, L), hat: shaggy(U, H) }),
  // ---- 게피다이
  traustilaTH: goth({ frame: [23, 77, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 12, hair: Y, lip: 9, under: sword, wear: cloak(K, null, scales(G, R)), hat: crown(Y, V) }),
  fenTH: goth({ frame: [22, 74, 14], brow: 1.8, open: 3, thick: 4, mouth: 'frown', beard: 8, hair: B, lip: 7, under: javelins, wear: furs(K, L), hat: both(hairs(B), knit(K, L)) }),
  storeTH: goth({ frame: [24, 73, 17], brow: 0.4, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 3, hair: L, lip: 6, wear: plain(K), hat: spangen({ metal: L, band: K, cheeks: false }), over: sack }),
  // ---- 오도아케르군
  odoacerTH: goth({ frame: [23, 77, 14], brow: 1.2, open: 4, thick: 4, nose: 14, hair: E, lip: 11, under: sword, wear: cloak(N, G, lamellae(S)), hat: hairs(E), over: wrinkles }),
  bridgeTH: goth({ frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'shout', beard: 5, hair: Y, lip: 6, under: shieldB(N, W), wear: lamellae(I, N), hat: spangen({ metal: I, band: N }) }),
  kingletTH: goth({ frame: [19, 73, 9], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 3, hair: B, lip: 8, under: banner(N), wear: both(furs(INK.yellow, H), (p) => { for (let k = -3; k <= 3; k += 1) p.paint(ellipse(48 + k * 6, 90 - Math.abs(k) * 3, 2.8, 2.8), k % 2 ? G : R, { tone: 1 }); }), hat: crown(B, N) }),
  tufaTH: goth({ frame: [21, 75, 11], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 1, hair: Y, lip: 6, under: sword, wear: cloak(INK.yellow, null, lamellae(G)), hat: fringe(Y, N) }),
  onoulfTH: goth({ frame: [23, 75, 15], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 9, hair: H, lip: 10, under: axe, wear: furs(N, H), hat: spangen({ metal: S, band: G, plume: N }), over: scarred(33, 50) }),
  pieriusTH: roman({ frame: [21, 76, 11], brow: 0.8, open: 4, thick: 3, nose: 15, hair: E, under: sword, wear: cloak(N, null, lamellae(G, N)), hat: ridge({ metal: G, trim: I, crest: N }), over: wrinkles }),
  guardTH: roman({ skin: INK.tan, frame: [22, 73, 13], brow: 1.8, open: 5, thick: 4, mouth: 'shout', beard: 0, under: shieldB(N, G), wear: lamellae(S, N), hat: ridge({ metal: I, crest: R }) }),
  levilaTH: goth({ frame: [22, 74, 14], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: B, lip: 8, under: spear, wear: scales(I, N), hat: both(hairs(B), patch) }),
  herulTH: goth({ frame: [20, 72, 12], brow: 2.4, open: 5, thick: 4, mouth: 'shout', beard: 1, hair: D, lip: 5, under: spear, wear: linen(H), hat: curled(D, N), over: scarred(57, 34) }),
  // ---- 이야기 인물
  theudimirTH: goth({ frame: [23, 77, 13], brow: 0.6, open: 4, thick: 4, nose: 13, beard: 13, hair: E, lip: 9, under: tally, wear: eagle(furs(O, H)), hat: crown(E, O), over: wrinkles }),
  erelievaTH: lady({ frame: [20, 74, 9], brow: 0.2, open: 4, hair: E, wear: eagle(woven(O, C, W), O), hat: scarf(W, E), over: both(wrinkles, distaff) }),
  amalafridaTH: lady({ frame: [19, 72, 9], brow: 0.8, open: 6, hair: D, wear: eagle(woven(R, G, W), A), hat: both(braids(D, G), jewel(A)) }),
  straboTH: goth({ frame: [24, 76, 15], brow: 1.8, open: 4, thick: 5, mouth: 'shout', nose: 14, beard: 10, hair: L, lip: 9, under: whip, wear: eagle(furs(V, H), V), hat: hairs(L), over: wrinkles }),
  adamantiusTH: roman({ frame: [19, 75, 8], brow: -0.6, open: 5, thick: 2, nose: 14, hair: L, wear: cloak(W, P, linen(C)), hat: fringe(L), over: book }),
  zenoTH: roman({ skin: INK.tan, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 3, lip: 5, wear: cloak(P, G, linen(P)), hat: both(fringe(B), pearls(R)) }),
  epiphaniusTH: roman({ frame: [19, 77, 8], brow: -1, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 9, hair: W, lip: 4, wear: stole(L), hat: both(bald(W), cowl(W)), over: both(wrinkles, crozier) }),
  cassiodorusTH: roman({ frame: [19, 74, 9], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, hair: L, wear: robeR(N), hat: fringe(L), over: quill }),
  boethiusTH: roman({ skin: INK.pale, frame: [19, 76, 8], brow: -0.8, open: 5, thick: 2, nose: 14, beard: 2, hair: B, lip: 2, wear: robeR(R), hat: curled(B), over: lantern }),
};
