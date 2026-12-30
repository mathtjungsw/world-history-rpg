import { INK } from './palette.js';
import { arrow, banner, both, cloak, curled, desert, fringe, furs, javelins, linen, purse, roll, shaggy, shieldB, trumpet } from './portraits-belisarius.js';
import { apron, beads, crossbow, folded, hammer, hood, horn, kerchief, keys, linenRoll, plate, pot } from './portraits-charlesbold.js';
import { jewel, plain } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, beavers, bodice, bowls, coronal, fur, habit, jack, kettles, quill, shaved } from './portraits-jeanne.js';
import { book, bow, gown, greats, hairs, mail, mailed, nasals, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, winds, wrinkles } from './portraits-saladin.js';
import { cap, collar, hooded, robe, scroll } from './portraits-yusuf.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 하이메 1세 편의 인물. 키가 크고 금발이었다는 왕의 모습은 데스클로트의 글을, 사슬 두건과 챙 달린 투구, 누빈 겉옷은 그 무렵의 벽화와 『행적의 책』을 참고했다.
// 나머지 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다. 팔려 간 사람들의 모습은 그리지 않는다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night;
const K = INK.aragon, O = INK.ricos, U = INK.urgell, M = INK.mayurqa, T = INK.balansiya, X = INK.xateba, Z = INK.azraq, P = INK.mursiya, F = INK.empuries;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 입은 것과 쓴 것

// 노랑과 붉은 줄의 겉옷
const pales = (p) => { mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), K, { tone: 0.8 }); for (const x of [20, 33, 46, 59, 72]) p.paint(shape([[x, 82 + Math.max(0, 5 - Math.abs(x - 45) * 0.35)], [x + 6, 82 + Math.max(0, 5 - Math.abs(x - 42) * 0.35)], [x + 6, 104], [x - 1, 104]], { round: 0 }), R, { tone: 0.6, edge: false }); };
// 사슬 옷 위의 겉옷. mark는 가슴의 무늬
export const coat = (cloth, mark = null, sign = 'cross') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (mark && sign === 'cross') p.paint(limb(48, 89, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(39, 95, 2.4, 57, 95, 2.4), mark, { tone: 0.8 });
  if (mark && sign === 'bar') p.paint(limb(18, 92, 3, 78, 92, 3), mark, { tone: 0.7 });
  if (mark && sign === 'discs') for (const [x, y] of [[26, 90], [48, 95], [70, 90], [36, 101], [60, 101]]) p.paint(ellipse(x, y, 4, 4), mark, { tone: 1 });
  if (mark && sign === 'half') p.paint(shape([[48, 87], [60, 76], [82, 80], [86, 104], [48, 104]], { round: 0.1 }), mark, { tone: 0.5 });
};
// 사슬 두건 위에 쓰는 작은 관
const crownOn = (metal) => (p, team) => { mailed(metal)(p, team); coronal(p, R); };
const bareCrown = (hair) => (p) => { hairs(hair)(p); coronal(p, R); };
const wrap = (cloth, more) => winds(cloth, more);
const swallow = (x, y, s = 1) => (p) => {
  p.paint(shape([[x - 4 * s, y], [x - 17 * s, y - 9 * s], [x - 9 * s, y + 2 * s], [x - 1 * s, y + 4 * s]], { round: 0.3 }), N, { tone: 1 }).paint(shape([[x + 3 * s, y], [x + 15 * s, y - 11 * s], [x + 9 * s, y + 1 * s], [x + 2 * s, y + 4 * s]], { round: 0.3 }), N, { tone: 0.6 });
  for (const k of [-1, 1]) p.paint(limb(x, y + 6 * s, 1.4 * s, x + k * 4 * s, y + 17 * s, 0.7 * s), N, { tone: 0.8 });
  p.paint(ellipse(x, y + 1 * s, 3.8 * s, 6.4 * s), N, { tone: 1 }).paint(ellipse(x, y + 3 * s, 2.2 * s, 3.8 * s), C, { tone: 1.2, edge: false }).paint(ellipse(x, y - 4.4 * s, 2.2 * s, 1.6 * s), R, { tone: 1, edge: false });
};
// ---- 손에 든 것

const stone = (p) => p.paint(curve([[66, 94], [68, 78], [80, 71], [95, 77], [100, 91], [90, 103], [73, 103]]), INK.stone, { tone: 0.7, detail: (x, y) => (mod(x * 0.6 + y, 9) === 0 ? -1 : 0.1) });
const torch = (p) => p.paint(limb(80, 104, 2.4, 84, 62, 2.2), L, { tone: 0.7 }).paint(curve([[76, 62], [74, 48], [82, 34], [86, 26], [92, 42], [94, 54], [90, 62]]), Y, { tone: 1.2 }).paint(curve([[80, 60], [80, 50], [85, 40], [89, 52], [88, 60]]), Q, { tone: 1.6 });
const basket = (p) => { p.paint(ellipse(82, 82, 15, 6), L, { tone: 0.2 }).paint(curve([[68, 82], [72, 72], [84, 68], [95, 74], [97, 82]]), H, { tone: 0.6, detail: strands }); p.paint(shape([[66, 82], [98, 82], [94, 104], [71, 104]], { round: 0.1 }), D, { tone: 0.5, detail: (x, y) => ((mod(x / 4, 2) + mod(y / 4, 2)) % 2 ? -0.9 : 0.4) }); };
const sticks = (p) => { for (let k = 0; k < 6; k += 1) p.paint(limb(66 + k * 4, 100 - (k % 2) * 4, 2, 72 + k * 4, 66 + (k % 3) * 4, 1.8), L, { tone: 0.3 + (k % 3) * 0.4 }); p.paint(limb(67, 86, 2, 95, 82, 2), D, { tone: 0.8 }); };
const pack = (p) => { p.paint(curve([[-4, 98], [-4, 60], [6, 48], [20, 52], [24, 74], [20, 100]]), H, { tone: 0.6, detail: (x) => (mod(x, 8) === 0 ? -0.9 : 0.1) }).paint(limb(-2, 66, 1.8, 23, 64, 1.8), L, { tone: 0.9 }).paint(ellipse(8, 46, 11, 5), D, { tone: 0.8 }).paint(ellipse(8, 46, 5, 2.4), D, { tone: -0.4 }); };
const strapOn = (p) => { for (const s of [-1, 1]) p.paint(limb(48 + s * 18, 78, 2.6, 48 + s * 14, 104, 2.6), L, { tone: 0.7 }); };
const bread = (p) => { p.paint(ellipse(82, 90, 15, 10), Y, { tone: 0.6 }).paint(ellipse(82, 86, 13, 6.4), D, { tone: 1 }); for (const x of [75, 82, 89]) p.line(L, 2, x - 2, 84, x + 2, 89, 1.2); };
const cheese = (p) => p.paint(shape([[66, 96], [98, 86], [99, 100], [67, 103]], { round: 0.1 }), Q, { tone: 0.8 }).paint(shape([[66, 96], [84, 84], [98, 86]], { round: 0.1 }), C, { tone: 1 }).paint(ellipse(80, 98, 2.4, 1.8), Y, { tone: 0.2 }).paint(ellipse(91, 94, 2, 1.6), Y, { tone: 0.2 });
const hen = (p) => p.paint(curve([[66, 98], [68, 84], [78, 84], [88, 74], [96, 78], [95, 92], [86, 102], [72, 103]]), C, { tone: 0.6, detail: strands }).paint(ellipse(92, 72, 5.4, 5.4), C, { tone: 0.9 }).paint(shape([[88, 68], [89, 61], [92, 66], [94, 60], [96, 67]], { round: 0.2 }), R, { tone: 1 }).paint(shape([[96, 72], [102, 74], [96, 76]], { round: 0.1 }), Q, { tone: 1 }).dot(B, 0, 92, 70, 2, 2);
const wheat = (p) => { for (let k = 0; k < 5; k += 1) { const x = 72 + k * 6, y = 58 + Math.abs(k - 2) * 5; p.paint(limb(82, 104, 0.9, x, y + 8, 0.9), D, { tone: 0.6 }); for (let j = 0; j < 4; j += 1) p.paint(ellipse(x + (j % 2 ? 1.6 : -1.6), y + j * 3.4, 1.8, 2.4), Q, { tone: 0.9 }); } p.paint(limb(76, 92, 2, 89, 92, 2), R, { tone: 0.8 }); };
const drum = (p) => { p.paint(ellipse(82, 86, 17, 15), T, { tone: 0.2 }).paint(ellipse(82, 78, 16, 8), C, { tone: 0.9 }); for (let k = 0; k < 5; k += 1) p.line(Q, 3, 69 + k * 6.4, 86, 72 + k * 6, 100, 1.2); p.paint(limb(72, 64, 1.7, 90, 42, 1.7), L, { tone: 0.9 }).paint(ellipse(72, 65, 3.6, 3.4), C, { tone: 0.8 }); };
const rudder = (p) => p.paint(limb(78, 104, 2.6, 88, 40, 2.4), L, { tone: 0.7 }).paint(shape([[82, 44], [98, 38], [102, 62], [88, 68]], { round: 0.15 }), L, { tone: 0.9 });
const lantern = (p) => p.paint(limb(82, 52, 1, 82, 66, 1), I, { tone: 0.8 }).paint(shape([[74, 66], [90, 66], [92, 92], [72, 92]], { round: 0.1 }), I, { tone: 0.3 }).paint(shape([[77, 70], [87, 70], [88, 88], [76, 88]], { round: 0.1 }), Q, { tone: 1.4 }).paint(ellipse(82, 81, 2.4, 4.6), W, { tone: 2, edge: false });
const fig = (p) => { for (const [x, y] of [[74, 94], [87, 96], [81, 84]]) p.paint(curve([[x - 5.4, y + 4], [x - 4, y - 3], [x, y - 9], [x + 4, y - 3], [x + 5.4, y + 4], [x, y + 8]]), P, { tone: 0.6 }).paint(limb(x, y - 8, 0.9, x + 1, y - 12, 0.9), V, { tone: 0.8 }); };
const herbs = (p) => { p.paint(curve([[68, 104], [66, 90], [74, 82], [90, 82], [98, 90], [96, 104]]), D, { tone: 0.6 }); for (const [x, y] of [[70, 74], [78, 68], [86, 70], [93, 76]]) p.paint(limb(82, 86, 1, x, y, 0.8), V, { tone: 0.6 }).paint(ellipse(x, y, 3, 4), x % 4 ? V : A, { tone: 1 }); p.paint(limb(70, 88, 1.8, 94, 88, 1.8), R, { tone: 0.8 }); };
const greenRope = (p) => { for (const r of [12, 8, 4]) p.paint(ellipse(82, 90, r, r * 0.8), D, { tone: r % 8 ? 0.2 : 0.8 }); };
const wool = (p) => { p.paint(ellipse(82, 88, 14, 12), W, { tone: 0.4, detail: (x, y) => (Math.hypot(mod(x, 6) - 3, mod(y, 6) - 3) < 1.7 ? -1 : 0.3) }).paint(ellipse(72, 76, 6.4, 7.4), H, { tone: 0.6 }).dot(B, 0, 69, 74, 2, 2).paint(ellipse(66, 73, 3.6, 1.8, -20), H, { tone: 0.3 }).paint(ellipse(78, 72, 3.6, 1.8, 20), H, { tone: 0.3 }); };

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, hair: L, ...more });
const pale = (more) => one({ skin: INK.pale, ...more });
const tan = (more) => one({ skin: INK.tan, hair: B, ...more });
const dark = (more) => one({ skin: INK.umber, hair: B, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });
const kid = (more) => pale({ frame: [21, 67, 14], brow: -0.4, open: 7, thick: 2, nose: 7, mouth: 'smile', ...more });

const youth = pale({ frame: [21, 72, 12], brow: 0.6, open: 6, thick: 3, mouth: 'smile', nose: 11, hair: Q, wear: pales, hat: both(fringe(Q), (p) => coronal(p, R)), under: sword });
const king = pale({ frame: [21, 75, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 2, lip: 4, hair: Q, wear: pales, hat: crownOn(S), under: sword, over: swallow(82, 82, 0.95) });
const elder = pale({ frame: [21, 77, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 8, lip: 6, hair: W, wear: cloak(R, Q, pales), hat: bareCrown(W), over: both(wrinkles, swallow(82, 82, 0.95)) });

export const JAUME = {
  jaume: (p, team) => ({ young: youth, elder }[p.age] ?? king)(p, team),
  // ---- 왕과 함께한 사람들
  atrosJM: one({ frame: [22, 74, 13], brow: 1, open: 5, mouth: 'smile', nose: 12, hair: L, wear: coat(V, C, 'bar'), hat: nasals(S, V), under: spear }),
  mateuJM: tan({ skin: INK.skin, frame: [24, 72, 16], brow: -0.6, open: 6, mouth: 'smile', nose: 11, hair: L, wear: both(plain(A), strapOn), hat: both(curled(L), roll(R, L)), under: pack }),
  alfaroJM: one({ frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, lip: 2, hair: B, wear: mail, hat: kettles(I, R), under: sword }),
  exemenJM: pale({ frame: [20, 77, 10], brow: -0.2, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 8, hair: W, wear: both(gown(N), jewel(Q)), hat: beavers(N, G, W), over: both(wrinkles, scroll) }),
  pomarJM: one({ frame: [24, 75, 15], brow: -0.8, open: 5, mouth: 'frown', nose: 12, beard: 4, hair: Y, wear: coat(U, W, 'discs'), hat: mailed(I), under: spear }),
  peregJM: one({ frame: [19, 74, 9], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 3, hair: B, wear: coat(B, Q, 'bar'), hat: mailed(S), over: torch }),
  peroJM: tan({ frame: [25, 74, 17], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: L, wear: jack(D), hat: hood(L), under: javelins }),
  blascoJM: one({ frame: [22, 76, 13], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 5, lip: 6, hair: E, wear: coat(R, W, 'half'), hat: mailed(S), under: sword, over: scarred(33, 52) }),
  ladroJM: pale({ frame: [23, 73, 15], brow: 0, open: 5, mouth: 'smile', nose: 11, lip: 4, hair: Y, wear: coat(Y, B, 'bar'), hat: curled(Y), over: pot }),
  folchJM: one({ frame: [20, 75, 10], brow: 0.2, open: 4, mouth: 'calm', nose: 14, beard: 3, hair: E, wear: coat(R, Q, 'discs'), hat: hairs(E), over: folded }),
  ramonJM: pale({ frame: [22, 72, 14], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: Y, wear: coat(R, Q, 'discs'), hat: mailed(S), under: spear }),
  guillemJM: one({ frame: [23, 75, 14], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 5, hair: L, wear: coat(R, Q, 'discs'), hat: greats(S, Q), under: banner(R) }),
  cerveraJM: pale({ frame: [19, 77, 9], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 15, beard: 7, hair: W, wear: coat(L, G), hat: hood(L), over: both(wrinkles, staff) }),
  auremJM: lady({ frame: [20, 74, 9], brow: 0.9, open: 5, thick: 2, mouth: 'calm', nose: 12, hair: L, wear: both(gown(U), beads), hat: both(fringe(L), hood(W), (p) => coronal(p, V)), over: folded }),
  jaspertJM: one({ frame: [23, 74, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 7, hair: B, wear: coat(I, Y, 'bar'), hat: kettles(S, Y), over: hammer }),
  miguelJM: pale({ frame: [23, 73, 15], brow: -0.8, open: 5, mouth: 'smile', nose: 11, hair: L, wear: habit(W, B), hat: shaved(L), over: herbs }),
  carrozJM: tan({ skin: INK.skin, frame: [22, 74, 13], brow: 1, open: 3, mouth: 'smile', nose: 14, beard: 4, hair: B, wear: coat(A, W, 'half'), hat: roll(A, B), under: axe }),
  loveraJM: one({ frame: [20, 72, 11], brow: -1, open: 6, mouth: 'frown', nose: 12, lip: 3, hair: L, wear: coat(V, Q), hat: bowls(L), under: spear }),
  nicoJM: tan({ skin: INK.skin, frame: [20, 74, 10], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 15, beard: 2, hair: E, wear: apron(R, L), hat: beavers(D, R, E), over: cheese }),
  nunoJM: pale({ frame: [21, 75, 11], brow: 0.4, open: 4, mouth: 'smile', nose: 13, beard: 3, lip: 5, hair: L, wear: cloak(P, G, mail), hat: mailed(S), over: bread }),
  hughJM: one({ frame: [23, 76, 14], brow: 1, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 7, hair: E, wear: coat(B, W), hat: mailed(I), over: wrinkles, under: spear }),
  almogJM: tan({ frame: [22, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: B, wear: furs(L, H), hat: shaggy(H, B), under: javelins }),
  rodrigoJM: one({ frame: [21, 74, 12], brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 13, beard: 2, hair: Y, wear: coat(O, W, 'bar'), hat: nasals(I, O), under: sword }),
  bernatJM: pale({ frame: [24, 75, 15], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 5, hair: Q, wear: quilt(K, R), hat: hairs(Q), over: both(arrow, scarred(60, 52)) }),
  urreaJM: one({ frame: [20, 74, 10], brow: 1.2, mouth: 'smile', nose: 14, lip: 5, hair: B, wear: coat(W, A, 'half'), hat: nasals(S, A), under: spear }),
  toviaJM: tan({ skin: INK.skin, frame: [22, 75, 13], brow: 0.6, open: 3, mouth: 'frown', nose: 13, beard: 3, hair: E, wear: coat(D, R), hat: kettles(I, D), over: scroll }),
  astrucJM: pale({ frame: [20, 75, 10], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 15, beard: 5, hair: B, wear: gown(Z), hat: beavers(Q, G, B), over: both(quill, folded) }),
  anglesJM: one({ frame: [23, 73, 15], brow: 0.8, open: 5, mouth: 'calm', nose: 12, hair: Y, wear: coat(Q, B, 'half'), hat: kettles(S, Q), under: spear }),
  jacmeJM: pale({ frame: [20, 71, 11], brow: 0.2, open: 6, mouth: 'smile', nose: 11, hair: Q, wear: pales, hat: both(hairs(Q), (p) => coronal(p, A)), under: banner(K) }),
  pereJM: pale({ frame: [21, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'calm', nose: 13, hair: L, wear: pales, hat: crownOn(I), under: sword }),
  vilanovaJM: one({ frame: [22, 74, 14], brow: -0.4, open: 6, mouth: 'shout', nose: 12, beard: 2, hair: B, wear: coat(N, Q, 'bar'), hat: mailed(S), over: stone }),
  marquetJM: tan({ skin: INK.skin, frame: [23, 75, 14], brow: 0.6, open: 3, mouth: 'frown', nose: 13, beard: 6, hair: E, wear: plain(A), hat: roll(R, E), over: both(wrinkles, rudder) }),
  garciaJM: tan({ skin: INK.skin, frame: [20, 74, 11], brow: 0.6, open: 4, mouth: 'smile', nose: 13, beard: 3, hair: B, wear: coat(M, W), hat: nasals(I, M), under: spear }),
  // ---- 이야기 속 사람들
  montredonJM: pale({ frame: [21, 77, 11], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 9, hair: E, wear: coat(W, R), hat: mailed(S), over: both(wrinkles, bread) }),
  ramonetJM: kid({ hair: L, wear: plain(M), hat: bowls(L), over: swallow(82, 80, 0.9) }),
  lenderJM: one({ frame: [23, 74, 14], brow: -0.2, open: 5, mouth: 'smile', nose: 12, beard: 4, hair: L, wear: linen(H), hat: hairs(L), over: (p) => p.paint(curve([[64, 104], [62, 84], [72, 76], [92, 76], [101, 86], [99, 104]]), I, { tone: 0.7, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.9 : 0.5) }) }),
  rabassaJM: pale({ frame: [18, 74, 8], brow: -1, open: 6, thick: 2, mouth: 'frown', nose: 15, chin: 2, hair: L, wear: gown(B), hat: bowls(L), over: both(quill, wool) }),
  gatekJM: tan({ skin: INK.skin, frame: [25, 74, 17], brow: -0.8, open: 2, mouth: 'smile', nose: 12, beard: 3, hair: E, wear: jack(O), hat: kettles(I, O), over: keys }),
  sasalaJM: pale({ frame: [19, 74, 9], brow: 1, open: 4, thick: 2, mouth: 'calm', nose: 14, chin: 2, hair: B, wear: fur(R, C), hat: beavers(R, R, B), over: book }),
  martellJM: tan({ skin: INK.skin, frame: [24, 74, 16], brow: -0.4, open: 4, mouth: 'smile', nose: 13, beard: 5, hair: Y, wear: fur(A, D), hat: roll(Q, Y), over: bread }),
  oliverJM: pale({ frame: [23, 73, 15], brow: -0.8, open: 5, mouth: 'calm', nose: 11, lip: 4, hair: Y, wear: coat(C, V, 'bar'), hat: hairs(Y), over: pot }),
  moxerifJM: tan({ frame: [21, 75, 12], brow: 0, open: 4, mouth: 'smile', nose: 14, beard: 6, hair: E, wear: robe(M, Q, null), hat: wrap(W, { cap: M, jewel: Q }), over: wrinkles }),
  squireJM: kid({ frame: [19, 70, 11], brow: -1, open: 6, nose: 9, hair: Y, wear: linen(W), hat: bowls(Y), over: linenRoll }),
  oldfigJM: tan({ frame: [21, 77, 11], brow: -0.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 8, hair: W, wear: hooded(D, L), hat: wrap(C, { tail: true }), over: both(wrinkles, hen) }),
  drumJM: tan({ frame: [23, 74, 14], brow: 0.8, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 2, hair: B, wear: quilt(T, C), hat: wrap(T), over: drum }),
  violantJM: lady({ frame: [20, 72, 10], brow: 0.2, open: 6, nose: 10, hair: Y, wear: both(gown(M), beads), hat: both(fringe(Y), hood(C), (p) => coronal(p, R)), over: (p) => p.paint(curve([[74, 78], [82, 74], [94, 78], [97, 92], [88, 102], [76, 98]]), W, { tone: 0.8, detail: strands }) }),
  counselJM: tan({ frame: [19, 74, 8], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 15, beard: 4, hair: B, wear: robe(N, D, null), hat: wrap(D), over: purse }),
  frenchJM: pale({ frame: [21, 73, 12], brow: 1, open: 5, mouth: 'smile', nose: 13, lip: 4, hair: Y, wear: coat(A, Q, 'discs'), hat: beavers(A, Q, Y), under: sword }),
  girlJM: kid({ hair: B, lash: true, wear: linen(Q), hat: both(fringe(B, R)), over: swallow(82, 82, 0.85) }),
  grannyJM: lady({ frame: [22, 75, 13], brow: -0.6, open: 4, nose: 12, hair: W, wear: bodice(V, C), hat: both(fringe(W), kerchief(P, W)), over: wrinkles }),
  // ---- 왕과 맞선 귀족들
  gomezJM: one({ frame: [23, 75, 15], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 4, hair: L, wear: coat(O, W), hat: mailed(S), under: shieldB(O, W) }),
  gateJM: tan({ skin: INK.skin, frame: [25, 73, 17], brow: 1.2, mouth: 'shout', nose: 11, beard: 2, hair: B, wear: jack(O), hat: kettles(I, O), over: stone }),
  azagraJM: one({ frame: [20, 76, 10], brow: 1.2, open: 3, mouth: 'smile', nose: 15, beard: 5, hair: E, wear: cloak(V, Q, mail), hat: mailed(I), under: sword }),
  torchJM: pale({ frame: [21, 73, 12], brow: 0.6, open: 5, mouth: 'smile', nose: 12, lip: 3, hair: B, wear: coat(N, O, 'bar'), hat: hood(N), over: torch }),
  ahonesJM: one({ frame: [22, 75, 13], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 3, lip: 7, hair: B, wear: coat(O, Q, 'half'), hat: nasals(S, Q), under: spear }),
  cutandaJM: tan({ skin: INK.skin, frame: [23, 74, 14], brow: 0, open: 6, mouth: 'shout', nose: 12, hair: Y, wear: coat(O, B, 'bar'), hat: kettles(S, B), over: stone }),
  ferrizJM: one({ frame: [20, 75, 11], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 4, hair: L, wear: coat(O, W, 'discs'), hat: greats(I, O), under: sword }),
  brigolaJM: tan({ skin: INK.skin, frame: [24, 74, 16], brow: -0.6, open: 5, mouth: 'frown', nose: 12, beard: 6, hair: L, wear: apron(O, L), hat: roll(D, L), over: greenRope }),
  // ---- 우르헬
  albeldaJM: one({ frame: [24, 74, 16], brow: 0.8, open: 3, mouth: 'smile', nose: 12, beard: 5, hair: Y, wear: quilt(U, L), hat: nasals(I, U), under: axe }),
  shieldwJM: tan({ skin: INK.skin, frame: [25, 72, 18], brow: -0.8, open: 6, mouth: 'smile', nose: 11, hair: L, wear: quilt(U, C), hat: spires(S, U), under: shieldB(U, Q) }),
  linyolaJM: pale({ frame: [20, 76, 11], brow: 1.2, open: 4, mouth: 'frown', nose: 14, beard: 7, hair: E, wear: coat(U, B), hat: mailed(S), over: wrinkles, under: spear }),
  stairJM: one({ frame: [22, 73, 13], brow: -0.4, open: 6, mouth: 'shout', nose: 12, beard: 2, hair: B, wear: quilt(U, G), hat: kettles(I, U), over: keys }),
  cardonaJM: one({ frame: [23, 75, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 14, beard: 3, lip: 6, hair: L, wear: both(plate(S, U)), hat: mailed(S), under: spear }),
  sireJM: pale({ frame: [19, 73, 10], brow: 1, open: 5, mouth: 'smile', nose: 13, lip: 2, hair: Q, wear: coat(M, U, 'half'), hat: nasals(S, M), under: sword }),
  faggotJM: tan({ skin: INK.skin, frame: [22, 74, 13], brow: -1, open: 6, mouth: 'shout', nose: 12, hair: Y, wear: quilt(U, D), hat: roll(U, Y), over: sticks }),
  // ---- 마요르카
  hillJM: tan({ frame: [21, 75, 12], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, hair: B, wear: scaled(I), hat: wrap(M, { cap: S }), under: scimitar }),
  refuseJM: dark({ frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 11, beard: 3, hair: B, wear: quilt(W, M), hat: wrap(W), under: both(spear, shieldB(W, M)) }),
  yahyaJM: tan({ frame: [21, 76, 12], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 6, hair: E, wear: cloak(W, M, robe(W, M, null)), hat: wrap(W, { cap: M, jewel: Q, high: 1 }), under: scimitar, over: wrinkles }),
  bannerJM: tan({ frame: [22, 73, 14], brow: 1, open: 5, mouth: 'shout', nose: 12, hair: B, wear: quilt(M, W), hat: spires(S, M), under: banner(M) }),
  wallbowJM: dark({ frame: [20, 74, 11], brow: 0.8, open: 3, mouth: 'smile', nose: 12, beard: 2, hair: B, wear: robe(M, C, null), hat: cap(M, B, Q), over: crossbow }),
  xuaipJM: tan({ frame: [22, 76, 12], brow: 1.2, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 8, hair: E, wear: hooded(V, C), hat: wrap(D, { tail: true }), over: both(wrinkles, staff) }),
  rockJM: tan({ frame: [25, 73, 17], brow: 0.8, mouth: 'smile', nose: 11, beard: 4, hair: B, wear: furs(M, H), hat: curled(B), over: stone }),
  caveJM: tan({ frame: [20, 77, 11], brow: 0.4, open: 4, mouth: 'frown', nose: 13, beard: 7, hair: W, wear: hooded(H, M), hat: wrap(M), over: both(wrinkles, lantern) }),
  smokeJM: dark({ frame: [21, 74, 12], brow: -1, open: 5, mouth: 'frown', nose: 12, beard: 2, hair: B, wear: robe(C, L, null), hat: desert(C, M), under: spear }),
  // ---- 발렌시아
  burrianaJM: tan({ frame: [22, 75, 13], brow: 1.4, open: 4, mouth: 'calm', nose: 13, beard: 5, hair: B, wear: scaled(S), hat: wrap(T, { cap: G }), under: scimitar }),
  maceJM: dark({ frame: [25, 73, 17], brow: 1.6, thick: 4, mouth: 'smile', nose: 11, beard: 3, hair: B, wear: sleeve(T, C), hat: cap(T, B, C), under: axe }),
  moncadaJM: tan({ frame: [21, 76, 12], brow: -0.2, open: 4, mouth: 'frown', nose: 14, beard: 7, hair: E, wear: quilt(T, D), hat: wrap(W, { cap: T }), over: both(wrinkles, keys) }),
  stockJM: tan({ frame: [23, 73, 15], brow: 1.8, open: 5, mouth: 'shout', nose: 12, hair: B, wear: quilt(D, T), hat: spires(I, T), under: spear }),
  museroJM: tan({ frame: [20, 74, 11], brow: 1, open: 3, mouth: 'smile', nose: 13, beard: 4, lip: 5, hair: B, wear: robe(T, Q, null), hat: wrap(T, { tail: true }), over: horn }),
  basketJM: dark({ frame: [24, 74, 16], brow: -0.8, open: 5, mouth: 'smile', nose: 11, beard: 2, hair: B, wear: apron(T, D), hat: roll(C, B), over: basket }),
  zayyanJM: tan({ frame: [20, 75, 10], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 4, hair: B, wear: collar(cloak(T, Q, robe(C, T, null)), Q), hat: wrap(T, { cap: Q, jewel: R, high: 1 }), under: scimitar }),
  raisJM: tan({ frame: [21, 74, 12], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 3, hair: B, wear: robe(T, W, null), hat: wrap(W, { cap: T, tail: true }), over: fig }),
  tenJM: tan({ frame: [22, 75, 13], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 6, hair: B, wear: scaled(I), hat: spires(S, T), under: both(spear, shieldB(T, Q)), over: scarred(33, 53) }),
  foreheadJM: dark({ frame: [18, 73, 9], brow: 0, open: 6, mouth: 'smile', nose: 12, lip: 2, hair: B, wear: quilt(T, W), hat: cap(T, B, W), over: crossbow }),
  // ---- 하티바와 비아르
  qaidJM: tan({ frame: [21, 76, 12], brow: 0.4, open: 3, mouth: 'smile', nose: 15, beard: 6, hair: E, wear: cloak(X, Q, robe(W, X, null)), hat: wrap(X, { cap: W, jewel: V }), over: wrinkles, under: scimitar }),
  sexiJM: tan({ frame: [20, 74, 10], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 14, beard: 3, lip: 4, hair: B, wear: robe(X, V, null), hat: cap(X, B, Q), over: scroll }),
  musaJM: tan({ frame: [24, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 7, hair: B, wear: furs(X, W), hat: wrap(X, { cap: S }), under: spear }),
  oldmanJM: tan({ frame: [19, 77, 9], brow: -1, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 9, hair: W, wear: hooded(C, X), hat: wrap(C), over: both(wrinkles, staff) }),
  // ---- 알아즈라크의 골짜기
  azraqJM: tan({ frame: [21, 75, 12], brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 5, hair: B, wear: cloak(Z, E, scaled(S)), hat: wrap(Z, { cap: S, tail: true, high: 1 }), under: scimitar, over: (p) => { for (const x of [38, 58]) p.dot(Z, 4, x - 1, 47, 3, 3).dot(B, 0, x, 48, 1.4, 1.6); } }),
  hornJM: dark({ frame: [24, 73, 16], brow: 0.4, open: 6, mouth: 'smile', nose: 11, hair: B, wear: quilt(Z, L), hat: desert(Z, W), over: trumpet }),
  nephewJM: tan({ frame: [20, 72, 11], brow: -0.8, open: 6, mouth: 'frown', nose: 12, lip: 2, hair: B, wear: robe(Z, C, null), hat: wrap(C, { cap: Z }), over: wheat }),
  // ---- 무르시아와 엠푸리에스
  wazirJM: tan({ frame: [20, 77, 10], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 15, beard: 8, hair: W, wear: collar(robe(P, Q, null), Q), hat: wrap(P, { cap: Q, high: 1 }), over: both(wrinkles, book) }),
  sallyJM: tan({ frame: [22, 73, 13], brow: 1.4, open: 5, mouth: 'smile', nose: 12, beard: 2, hair: B, wear: scaled(I), hat: spires(S, P), under: bow }),
  rocaJM: one({ frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 3, lip: 6, hair: E, wear: coat(F, B, 'half'), hat: greats(S, F), under: spear }),
  towerkJM: tan({ skin: INK.skin, frame: [24, 74, 16], brow: -0.6, open: 6, mouth: 'shout', nose: 12, beard: 5, hair: L, wear: jack(F), hat: kettles(I, F), over: keys }),
};
