import { INK } from './palette.js';
import { banner, both, cloak, curled, fringe, furs, jar, linen, roll, shaggy, trumpet, wheel } from './portraits-belisarius.js';
import { crozier, jewel, plain, sack } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { armor, strands } from './portrait-parts.js';
import { axe, beavers, bodice, bowls, chaperons, coronal, fur, habit, jack, kettles, mitre, quill, shaved, tabard, wimple } from './portraits-jeanne.js';
import { book, bow, gown, hairs, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 용담공 샤를 편의 인물. 샤를의 검은 바가지 머리와 짙은 살빛, 맑은 눈, 황금 양털 목걸이는 그 무렵의 초상과 샤틀랭의 글을, 목의 상처는 코민의 글을 따랐다.
// 뒤가 긴 투구와 샤프롱, 붉은 빗금 십자는 그 무렵의 그림과 규정에 있다. 나머지 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night;
const O = INK.toison, F = INK.louisxi, K = INK.swiss, Z = INK.liege, J = INK.rheinland, U = INK.lorraine, M = INK.gelre;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것

// 뒤가 길게 뻗은 투구. plume이면 뒤로 눕는 깃
const sallet = (metal = S, band = null, plume = null) => (p, team) => {
  p.paint(curve([[68, 24], [82, 38], [93, 58], [76, 54], [71, 42]]), metal, { tone: -0.2 }).paint(curve([[28, 24], [14, 38], [3, 58], [20, 54], [25, 42]]), metal, { tone: 0.1 });
  if (plume) p.paint(curve([[50, 2], [54, -10], [70, -12], [84, -2], [89, 16], [80, 10], [66, 4]]), plume, { tone: 0.7, detail: strands });
  p.paint(curve([[22, 37], [23, 18], [34, 5], [48, 1], [62, 5], [73, 18], [74, 37], [60, 32], [48, 30], [36, 32]]), metal, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1.4 ? 1.2 : 0) });
  p.paint(limb(23, 32, 2.2, 73, 32, 2.2), band ?? team, { tone: 0.8 });
  for (const x of [28, 48, 68]) p.paint(ellipse(x, 32, 1.4, 1.4), G, { tone: 1.4 });
};
// 얼굴 옆까지 감싸는 둥근 이탈리아 투구
const barbute = (metal = S, trim = G) => (p) => {
  p.paint(curve([[20, 66], [20, 24], [32, 5], [48, 0], [64, 5], [76, 24], [76, 66], [68, 60], [68, 38], [58, 30], [48, 29], [38, 30], [28, 38], [28, 60]]), metal, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1.2 : 0) });
  p.paint(limb(28, 38, 1.4, 28, 60, 1.4), trim, { tone: 1 }).paint(limb(68, 38, 1.4, 68, 60, 1.4), trim, { tone: 0.7 }).paint(limb(28, 37, 1.4, 48, 29, 1.4), trim, { tone: 1 }).paint(limb(48, 29, 1.4, 68, 37, 1.4), trim, { tone: 0.9 });
};
// 깃을 여럿 꽂은 스위스의 천 모자
const beret = (cloth, a = W, b = B, hair = L) => (p) => {
  hairs(hair)(p);
  p.paint(ellipse(47, 17, 33, 12, -5), cloth, { tone: 0.6, detail: (x, y) => (mod(x + y * 0.8, 9) === 0 ? -1.1 : 0.2) }).paint(limb(23, 27, 3, 73, 24, 3), cloth, { tone: 0.1 });
  for (const [dx, ink] of [[0, a], [9, b], [18, a]]) p.paint(curve([[56 + dx * 0.5, 16], [58 + dx, -2], [66 + dx, -12], [72 + dx, -4], [66 + dx * 0.6, 12]]), ink, { tone: 0.8, detail: strands });
};
// 흰 두건
const hood = (cloth = W) => (p) => {
  p.paint(curve([[18, 78], [17, 34], [28, 9], [48, 1], [68, 9], [79, 34], [78, 78], [70, 70], [71, 42], [63, 28], [48, 23], [33, 28], [25, 42], [26, 70]]), cloth, { tone: 0.5, detail: (x, y) => (mod(x + y * 0.3, 9) === 0 ? -1 : 0.2) });
};
// 높은 뿔 모양의 머리쓰개와 얇은 베일
const hennin = (cloth, hair) => (p) => {
  p.paint(curve([[62, 6], [82, 6], [94, 40], [92, 84], [82, 60], [74, 30]]), W, { tone: 0.6, detail: (x) => (mod(x, 7) === 0 ? -0.7 : 0.2) });
  p.paint(curve([[25, 38], [25, 24], [34, 18], [48, 16], [62, 18], [71, 24], [71, 38], [62, 29], [48, 27], [34, 29]]), hair, { tone: 0.6, detail: strands });
  p.paint(shape([[29, 25], [45, -14], [58, -13], [68, 24], [48, 20]], { round: 0.15 }), cloth, { tone: 0.6, detail: (x, y) => (mod(x + y, 9) === 0 ? 1.2 : 0) }).paint(limb(28, 25, 2.4, 69, 24, 2.4), B, { tone: 0.8 });
};
const kerchief = (cloth, hair) => (p) => {
  fringe(hair)(p);
  p.paint(curve([[19, 46], [18, 26], [30, 8], [48, 2], [66, 8], [78, 26], [77, 46], [70, 32], [58, 21], [48, 19], [38, 21], [26, 32]]), cloth, { tone: 0.6, detail: strands }).paint(curve([[70, 40], [82, 50], [80, 66], [72, 56]]), cloth, { tone: 0.2 });
};
// 뿔이 둘인 황제의 관
const imperial = (p) => {
  fringe(E)(p);
  p.paint(curve([[24, 28], [22, 12], [34, -4], [47, 6], [62, -4], [74, 12], [72, 28], [48, 24]]), R, { tone: 0.4 }).paint(limb(48, 26, 1.8, 48, -6, 1.8), Q, { tone: 1.2 }).paint(limb(44, -2, 1.4, 52, -2, 1.4), Q, { tone: 1.3 });
  coronal(p, A);
};

// ---- 입은 것과 든 것

const plate = (metal = S, trim = null) => (p, team) => {
  armor(p, team, metal);
  p.paint(curve([[26, 80], [38, 74], [58, 74], [70, 80], [70, 97], [60, 104], [36, 104], [26, 97]]), metal, { tone: 0.7, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1 : 0) });
  for (const s of [-1, 1]) p.paint(ellipse(48 + s * 31, 88, 11, 9), metal, { tone: s < 0 ? 0.8 : 0.3 }).paint(ellipse(48 + s * 27, 97, 5, 5), metal, { tone: 0.2 });
  if (trim) p.paint(limb(30, 78, 1.6, 48, 86, 1.6), trim, { tone: 1 }).paint(limb(66, 78, 1.6, 48, 86, 1.6), trim, { tone: 0.8 });
};
// 파랑과 하양으로 나눈 겉옷 위의 붉은 빗금 십자. 부르고뉴 군대의 규정에 있는 차림이다
const saltire = (left = A, right = W) => (p) => {
  mail(p);
  p.paint(shape([[16, 80], [36, 76], [48, 87], [48, 104], [12, 104]], { round: 0.25 }), left, { tone: 0.5 }).paint(shape([[80, 80], [60, 76], [48, 87], [48, 104], [84, 104]], { round: 0.25 }), right, { tone: 0.2 });
  p.paint(limb(30, 82, 2.6, 63, 104, 2.6), R, { tone: 0.8 }).paint(limb(66, 82, 2.6, 33, 104, 2.6), R, { tone: 0.6 });
};
const whiteCross = (cloth) => (p, team) => {
  mail(p);
  p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth ?? team, { tone: 0.4 });
  p.paint(limb(48, 88, 2.6, 48, 104, 2.6), W, { tone: 1 }).paint(limb(38, 95, 2.6, 58, 95, 2.6), W, { tone: 1 });
};
// 황금 양털 기사단의 목걸이
const fleece = (p) => {
  for (let i = 0; i <= 12; i += 1) { const t = i / 6 - 1; p.paint(ellipse(48 + t * 21, 92 - t * t * 17, 2, 1.7), i % 2 ? R : Q, { tone: 1.2 }); }
  p.paint(curve([[43, 95], [48, 93.4], [54, 95.6], [53, 99], [50.6, 98.4], [49, 103], [47.4, 98.6], [45, 101], [44.6, 97.6]]), Q, { tone: 1.1 });
};
const halberd = (p) => p.paint(limb(83, 6, 1.9, 79, 104, 1.9), L, { tone: 0.7 }).paint(shape([[84, -14], [87, 6], [81, 6]], { round: 0.1 }), S, { tone: 1.2 }).paint(curve([[84, 6], [97, 2], [99, 16], [96, 28], [84, 24]]), S, { tone: 0.9 }).paint(shape([[82, 10], [70, 15], [82, 21]], { round: 0.1 }), S, { tone: 0.6 });
const pike = (p) => p.paint(limb(88, -6, 1.5, 78, 104, 1.6), D, { tone: 0.8 }).paint(shape([[89, -16], [91.4, -4], [86.6, -4]], { round: 0.1 }), S, { tone: 1.2 });
const crossbow = (p) => p.paint(limb(72, 104, 2.4, 88, 44, 2.4), L, { tone: 0.8 }).paint(curve([[70, 50], [80, 36], [96, 36], [103, 48], [94, 41], [82, 41]]), I, { tone: 1.1 }).line(C, 1, 71, 50, 101, 48, 1);
const gun = (p) => p.paint(limb(70, 98, 4, 91, 44, 3.6), I, { tone: 0.7 }).paint(limb(74, 88, 4.6, 75.6, 84, 4.6), G, { tone: 0.9 }).paint(limb(87, 54, 4.4, 88.6, 50, 4.4), G, { tone: 0.9 }).paint(ellipse(92, 42, 3.4, 3), B, { tone: -0.4 });
const barrel = (p) => { p.paint(curve([[64, 104], [61, 88], [65, 74], [95, 74], [99, 88], [96, 104]]), D, { tone: 0.6, detail: (x) => (mod(x, 7) === 0 ? -1.1 : 0.1) }).paint(ellipse(80, 74, 15, 4), L, { tone: 0.6 }); for (const y of [81, 95]) p.paint(limb(62, y, 1.4, 98, y, 1.4), I, { tone: 1 }); };
// 접었다 편 종이
const folded = (p) => p.paint(shape([[60, 78], [97, 73], [101, 100], [65, 104]], { round: 0.04 }), C, { tone: 1, detail: (x, y) => (Math.abs(x - 80 + (y - 88) * 0.1) < 0.8 || Math.abs(y - 89 + (x - 80) * 0.13) < 0.8 ? -1.6 : mod(y + x * 0.13, 5) === 0 ? -0.9 : 0.2) });
const pot = (metal = G) => (p) => p.paint(curve([[64, 80], [66, 100], [74, 104], [88, 104], [96, 100], [98, 80]]), metal, { tone: 0.8, detail: (x, y) => (Math.hypot(mod(x, 6) - 3, mod(y, 6) - 3) < 1.6 ? 0.8 : 0) }).paint(ellipse(81, 80, 17, 4), metal, { tone: 0.1 }).paint(curve([[66, 78], [70, 64], [92, 64], [96, 78], [93, 78], [89, 67], [73, 67], [69, 78]]), I, { tone: 0.8 });
const hammer = (p) => p.paint(limb(82, 40, 2.2, 76, 104, 2.4), L, { tone: 0.7 }).paint(shape([[70, 32], [94, 36], [92, 48], [68, 44]], { round: 0.15 }), I, { tone: 0.9 });
const horn = (p) => p.paint(curve([[62, 102], [66, 88], [78, 74], [90, 54], [100, 40], [103, 52], [94, 68], [82, 86], [72, 102]]), C, { tone: 0.8, detail: (x, y) => (mod(x * 0.6 - y * 0.8, 9) === 0 ? -1.2 : 0.2) }).paint(ellipse(101, 45, 3.6, 7, 28), L, { tone: 0.3 });
const flask = (p) => p.paint(curve([[76, 100], [72, 88], [79, 78], [80, 66], [88, 66], [89, 78], [96, 88], [92, 100]]), V, { tone: 0.8 }).paint(limb(80, 66, 1.8, 88, 66, 1.8), L, { tone: 1 }).paint(curve([[75, 90], [94, 90], [91, 99], [77, 99]]), R, { tone: 0.6 });
const linenRoll = (p) => p.paint(ellipse(84, 88, 11, 10), W, { tone: 0.8, detail: (x, y) => (mod(Math.hypot(x - 84, y - 88), 4) === 0 ? -1.2 : 0.2) }).paint(curve([[74, 92], [66, 98], [58, 104], [70, 104], [80, 97]]), W, { tone: 0.5 });
const glove = (p) => p.paint(curve([[74, 104], [72, 88], [70, 76], [75, 76], [78, 84], [78, 68], [83, 68], [84, 82], [86, 70], [91, 71], [90, 86], [92, 104]]), L, { tone: 0.9 }).paint(ellipse(82, 92, 3, 4), R, { tone: 0.4 });
const helmetGift = (p) => { p.paint(curve([[64, 98], [66, 82], [80, 74], [94, 82], [98, 98], [80, 95]]), S, { tone: 0.8 }).paint(limb(64, 96, 1.8, 98, 96, 1.8), Q, { tone: 1 }); p.paint(curve([[73, 74], [74, 66], [80, 63], [86, 66], [89, 63], [88, 72], [84, 75]]), Q, { tone: 1.2 }); };
const flower = (p) => { for (const [x, y, ink] of [[70, 88, R], [84, 82, W], [92, 94, A], [76, 99, Q], [96, 78, R]]) { for (const t of [0, 72, 144, 216, 288]) p.paint(ellipse(x + Math.cos(t / 57.3) * 3.2, y + Math.sin(t / 57.3) * 3.2, 2.2, 2.2), ink, { tone: 0.9 }); p.paint(ellipse(x, y, 1.6, 1.6), Q, { tone: 1.4 }); } };
const apron = (cloth, front) => (p) => { plain(cloth)(p); p.paint(shape([[32, 82], [64, 82], [69, 104], [27, 104]], { round: 0.1 }), front, { tone: 0.6 }); };
const beads = (p) => { for (let k = 0; k < 9; k += 1) p.paint(ellipse(31 + k * 4.2, 79 + Math.sin((k / 8) * Math.PI) * 9, 1.8, 1.8), W, { tone: 1.2 }); };
const keys = (p) => { p.paint(ellipse(82, 80, 7, 7), G, { tone: 1 }).paint(ellipse(82, 80, 4.4, 4.4), B, { tone: 0.2 }); for (const [x, y] of [[74, 98], [83, 101], [92, 97]]) p.paint(limb(82 + (x - 82) * 0.4, 86, 1.4, x, y, 1.4), G, { tone: 1 }).paint(limb(x, y, 1.2, x + 4, y - 1, 1.2), G, { tone: 1 }); };
const neckScar = (p) => p.paint(limb(46, 76, 1.1, 56, 80.6, 1), INK.umber, { tone: -0.4, edge: false }).paint(limb(47, 75.6, 0.6, 56, 79.6, 0.6), R, { tone: 1, edge: false });

// ---- 묶음

const blue = (p) => { for (const x of [38, 58]) p.paint(ellipse(x, 48.6, 2.3, 2.4), INK.sea, { tone: 1.2, edge: false }).paint(ellipse(x, 48.6, 1.2, 1.4), B, { tone: -2, edge: false }).paint(ellipse(x - 0.9, 47.6, 0.7, 0.7), W, { tone: 3, edge: false }); };
const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, hair: L, ...more });
const pale = (more) => one({ skin: INK.pale, ...more });
const tan = (more) => one({ skin: INK.tan, hair: B, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });
const kid = (more) => pale({ frame: [21, 67, 14], brow: -0.4, open: 7, thick: 2, nose: 7, mouth: 'smile', ...more });

const black = both(gown(B), (p) => p.paint(curve([[30, 77], [48, 90], [66, 77], [62, 74], [48, 84], [34, 74]]), O, { tone: 0.9 }), fleece);
const youth = one({ frame: [20, 70, 11], brow: 1, open: 6, thick: 3, mouth: 'calm', nose: 10, hair: INK.hair, wear: both(gown(O), beads), hat: bowls(INK.hair), over: blue });
const grown = one({ frame: [22, 74, 13], brow: 1.8, open: 5, thick: 4, mouth: 'calm', nose: 12, hair: INK.hair, wear: black, hat: bowls(INK.hair), over: both(blue, neckScar) });

// 뒤의 유럽 편에서도 쓰는 도구
export { saltire, sallet, barbute, hood, kerchief, plate, whiteCross, halberd, pike, crossbow, gun, barrel, folded, pot, hammer, horn, flask, linenRoll, flower, apron, beads, keys };

export const CHARLESBOLD = {
  charlesbold: (p, team) => (p.age === 'young' ? youth : grown)(p, team),
  // 부르고뉴
  marcheCT: pale({ frame: [21, 75, 11], brow: 0, open: 4, mouth: 'smile', nose: 14, lip: 5, hair: L, wear: fur(O, H), hat: chaperons(B, Q), under: quill, over: wrinkles }),
  nurseCT: lady({ brow: -0.2, hair: Y, wear: both(bodice(A, C)), hat: kerchief(W, Y), over: linenRoll }),
  jacquesCT: pale({ frame: [20, 72, 11], brow: 0.6, open: 5, mouth: 'smile', nose: 12, hair: D, wear: both(plate(E, Q), fleece), hat: curled(D), under: sword }),
  corneilleCT: one({ frame: [22, 74, 13], brow: 0.4, open: 5, mouth: 'smile', nose: 12, beard: 1, lip: 3, wear: plate(S, O), hat: sallet(S, O, W) }),
  antoineCT: one({ frame: [23, 74, 14], brow: 0.8, mouth: 'smile', nose: 13, chin: 3, hair: INK.hair, wear: both(tabard(Q, Q), fleece), hat: chaperons(Q, A) }),
  auxyCT: pale({ frame: [21, 76, 11], brow: -0.4, open: 3, mouth: 'smile', nose: 14, beard: 6, lip: 5, hair: W, wear: fur(B, W), hat: beavers(L, G, W), over: both(wrinkles, staff) }),
  bowCT: tan({ frame: [20, 73, 11], brow: 1, mouth: 'smile', nose: 12, chin: 2, hair: Y, wear: saltire(), hat: kettles(I, O), under: bow }),
  scribeCT: pale({ frame: [18, 72, 8], brow: -0.8, open: 6, thick: 2, mouth: 'calm', nose: 13, hair: L, wear: both(gown(O), (p) => p.paint(ellipse(26, 92, 4, 5), B, { tone: 0.8 })), hat: roll(B, L), over: folded }),
  pikeCT: pale({ frame: [24, 74, 16], brow: 1.2, mouth: 'smile', nose: 11, beard: 2, hair: D, lip: 4, wear: saltire(W, A), hat: sallet(I, L), under: pike }),
  saintpolCT: pale({ frame: [20, 76, 10], brow: 1.6, open: 3, mouth: 'calm', nose: 16, chin: 6, lip: 4, hair: E, wear: both(tabard(R, R, Q), fleece), hat: beavers(B, R, E) }),
  crevecoeurCT: one({ frame: [22, 74, 14], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 0, wear: tabard(W, V), hat: sallet(S, V, V), over: scarred(60, 50) }),
  contayCT: pale({ frame: [20, 77, 10], brow: 0.6, open: 3, mouth: 'frown', nose: 15, beard: 9, lip: 7, hair: W, wear: both(plate(I), fleece), hat: chaperons(R, G), over: wrinkles }),
  baudouinCT: pale({ frame: [20, 72, 11], brow: 1.6, open: 5, mouth: 'smile', nose: 12, hair: Y, lip: 2, wear: tabard(R, R, Q), hat: curled(Y, Q) }),
  geraudCT: tan({ frame: [25, 74, 17], brow: 0.8, mouth: 'smile', nose: 12, beard: 4, hair: L, lip: 6, wear: jack(L), hat: roll(R, L), over: gun }),
  commynesCT: pale({ frame: [19, 73, 9], brow: 0.8, open: 4, thick: 2, mouth: 'calm', nose: 14, hair: L, wear: fur(A, L), hat: beavers(B, A, L), over: quill }),
  cooperCT: tan({ frame: [25, 73, 17], brow: -0.8, open: 5, mouth: 'smile', nose: 11, beard: 5, hair: Y, wear: apron(V, L), hat: roll(D, Y), over: barrel }),
  bievresCT: one({ frame: [23, 75, 15], brow: -0.2, mouth: 'smile', nose: 12, beard: 3, hair: Y, lip: 6, wear: saltire(), hat: sallet(S, Y), under: sword }),
  jossetCT: one({ frame: [21, 74, 12], brow: 1.4, mouth: 'calm', nose: 13, chin: 2, lip: 2, wear: tabard(R, W), hat: sallet(S, R, R), under: spear }),
  chimayCT: pale({ frame: [20, 74, 10], brow: 0.2, open: 5, mouth: 'smile', nose: 13, hair: D, wear: both(tabard(R, W), fleece), hat: chaperons(R, W), over: scarred(33, 54) }),
  quingeyCT: kid({ frame: [19, 70, 11], brow: 0.2, open: 6, nose: 10, hair: L, wear: tabard(O, B), hat: bowls(L), over: folded }),
  mateuCT: tan({ frame: [20, 75, 10], brow: 0, mouth: 'calm', nose: 14, beard: 6, lip: 5, wear: fur(INK.sea, B), hat: beavers(B, G, B), over: both(wrinkles, flask) }),
  galeottoCT: tan({ frame: [22, 74, 13], brow: 1.2, mouth: 'smile', nose: 14, chin: 2, wear: plate(S, R), hat: barbute(S, G) }),
  campobassoCT: tan({ frame: [19, 76, 9], brow: 2, open: 3, mouth: 'smile', nose: 16, chin: 7, lip: 3, hair: E, wear: plate(B, Q), hat: chaperons(R, Q), over: scarred(60, 48) }),
  middletonCT: pale({ frame: [23, 73, 15], brow: 1, mouth: 'smile', nose: 11, beard: 2, hair: Y, wear: whiteCross(INK.england), hat: kettles(S, W), under: bow }),
  chateauguyonCT: one({ frame: [22, 73, 14], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 1, lip: 4, wear: both(tabard(R, Q), fleece), hat: sallet(S, Q, R) }),
  rosimbosCT: one({ frame: [21, 75, 12], brow: 1.4, open: 3, mouth: 'frown', nose: 13, beard: 3, hair: E, wear: saltire(), hat: kettles(I, Q), under: bow, over: wrinkles }),
  romontCT: pale({ frame: [20, 74, 11], brow: 0.8, mouth: 'calm', nose: 14, lip: 5, hair: L, wear: whiteCross(R), hat: beavers(R, W, L) }),
  engelbertCT: pale({ frame: [21, 73, 12], brow: 0.6, open: 5, mouth: 'smile', nose: 12, hair: Y, wear: both(tabard(A, A, Q), fleece), hat: bowls(Y) }),
  // 이야기 속 사람들
  goodCT: pale({ frame: [18, 78, 8], brow: 1.2, open: 3, thick: 4, mouth: 'calm', nose: 16, hair: E, wear: both(gown(B), fleece), hat: chaperons(B), over: wrinkles }),
  isabelCT: lady({ frame: [19, 74, 8], brow: 0.8, open: 4, mouth: 'calm', nose: 13, hair: B, wear: both(gown(R), beads), hat: hennin(Q, B), over: wrinkles }),
  charcoalCT: tan({ frame: [22, 75, 12], brow: -0.8, mouth: 'smile', nose: 13, beard: 8, hair: E, wear: plain(H), hat: shaggy(L, H), over: both(wrinkles, (p) => p.dot(B, 1, 29, 55, 6, 2).dot(B, 1, 62, 58, 5, 2)) }),
  marshalCT: one({ frame: [24, 76, 15], brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 7, hair: E, lip: 7, wear: both(plate(I, R), fleece), hat: hairs(E), over: both(wrinkles, scarred(30, 50)) }),
  potCT: lady({ frame: [21, 74, 11], brow: -0.4, open: 4, mouth: 'calm', nose: 12, hair: L, wear: bodice(Z, C), hat: kerchief(C, L), over: both(wrinkles, pot(G)) }),
  gruuthuseCT: pale({ frame: [21, 75, 11], brow: -0.6, open: 5, mouth: 'calm', nose: 13, hair: L, wear: both(fur(V, B), fleece), hat: chaperons(O, Q) }),
  margaretCT: lady({ frame: [20, 75, 9], brow: 0.8, nose: 12, hair: D, wear: both(gown(W), beads, (p) => { for (const [x, y] of [[26, 92], [70, 92]]) p.paint(ellipse(x, y, 3.4, 3.4), R, { tone: 0.8 }).paint(ellipse(x, y, 1.6, 1.6), W, { tone: 1.4 }); }), hat: both(fringe(D), (p) => coronal(p, R)) }),
  maryCT: lady({ frame: [20, 71, 10], brow: 0, open: 6, nose: 9, hair: Y, wear: both(gown(O), beads), hat: hennin(O, Y) }),
  weaverCT: pale({ frame: [18, 75, 8], brow: -1, open: 5, mouth: 'calm', nose: 13, beard: 2, hair: E, wear: apron(A, C), hat: roll(H, E), over: both(wrinkles, wheel) }),
  kaiserCT: pale({ frame: [21, 77, 11], brow: -0.4, open: 3, mouth: 'calm', nose: 15, chin: 4, hair: E, wear: both(cloak(Q, B, linen(W))), hat: imperial, over: wrinkles }),
  heraldCT: pale({ frame: [18, 72, 8], brow: -1.4, open: 7, thick: 2, mouth: 'frown', nose: 12, hair: Y, wear: tabard(Q, Q, R), hat: beavers(U, W, Y), over: glove }),
  swissboyCT: kid({ hair: D, wear: plain(K), hat: curled(D), over: pot(E) }),
  yolandeCT: lady({ frame: [19, 74, 8], brow: 1.2, open: 4, mouth: 'calm', nose: 13, hair: L, wear: both(fur(F, W)), hat: (p) => wimple(p, W, B) }),
  afonsoCT: tan({ frame: [24, 76, 15], brow: -0.4, mouth: 'smile', nose: 13, beard: 9, lip: 7, hair: B, wear: fur(V, W), hat: both(hairs(B), (p) => coronal(p, R)) }),
  laundryCT: lady({ frame: [22, 73, 13], brow: -0.8, open: 5, mouth: 'calm', nose: 11, hair: E, wear: bodice(H, W), hat: kerchief(A, E), over: both(wrinkles, linenRoll) }),
  colonnaCT: tan({ frame: [19, 69, 11], brow: -0.8, open: 6, thick: 2, mouth: 'calm', nose: 10, wear: tabard(O, B), hat: bowls(B), over: helmetGift }),
  merchantCT: pale({ frame: [24, 75, 16], brow: 0.8, mouth: 'frown', nose: 13, chin: 2, hair: L, wear: fur(L, H), hat: chaperons(R), over: book }),
  guardCT: lady({ frame: [21, 73, 11], brow: 0, hair: B, wear: both(gown(N), (p) => p.paint(shape([[58, 86], [70, 85], [70, 93], [58, 94]], { round: 0.1 }), W, { tone: 1 })), hat: curled(B), over: flower }),
  childCT: kid({ hair: L, wear: (p) => { linen(Q)(p); for (const x of [33, 63]) p.paint(limb(x, 75, 3, x - (x < 48 ? 2 : -2), 104, 3), A, { tone: 0.8 }); }, hat: bowls(L) }),
  // 헨트
  leekCT: pale({ frame: [23, 75, 15], brow: 1.8, thick: 4, mouth: 'shout', nose: 13, beard: 4, hair: Y, wear: jack(B), hat: hood(W), under: pike }),
  cartCT: tan({ frame: [25, 74, 17], brow: 1, mouth: 'smile', nose: 11, beard: 6, hair: L, wear: apron(INK.ghent, L), hat: hood(W), over: wheel }),
  poucquesCT: pale({ frame: [21, 75, 12], brow: 0.8, mouth: 'smile', nose: 14, chin: 4, lip: 3, hair: L, wear: both(mail), hat: kettles(I, W), over: keys }),
  poucqgunCT: tan({ frame: [22, 73, 14], brow: 0.4, mouth: 'smile', nose: 11, beard: 1, hair: B, wear: jack(H), hat: hood(C), over: gun }),
  foxCT: pale({ frame: [19, 74, 9], brow: 2, open: 3, mouth: 'smile', nose: 14, chin: 3, hair: R, wear: whiteCross(INK.england), hat: sallet(S, R), under: sword }),
  nielleCT: pale({ frame: [20, 70, 11], brow: 1, open: 6, mouth: 'shout', nose: 10, hair: D, wear: mail, hat: hood(W), under: spear }),
  // 루이 11세의 프랑스
  louisCT: pale({ frame: [18, 74, 8], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 18, hair: L, wear: both(gown(H), (p) => { for (const x of [36, 48, 60]) p.paint(ellipse(x, 90 - Math.abs(x - 48) * 0.5, 2.4, 3), E, { tone: 1.2 }); }), hat: both(beavers(H, I, L), (p) => { for (const x of [36, 48, 60]) p.paint(ellipse(x, 17, 2.6, 3), E, { tone: 1.3 }); }) }),
  brezeCT: one({ frame: [23, 74, 14], brow: 0.6, mouth: 'smile', nose: 14, beard: 3, lip: 6, hair: E, wear: tabard(F, W, Q), hat: sallet(S, F, F), over: wrinkles }),
  rouaultCT: one({ frame: [22, 75, 13], brow: 1.4, mouth: 'frown', nose: 13, beard: 1, hair: L, wear: whiteCross(F), hat: sallet(I, W, F), under: sword }),
  salazarCT: tan({ frame: [23, 73, 14], brow: 2, thick: 4, mouth: 'smile', nose: 13, chin: 2, lip: 5, wear: plate(I, F), hat: roll(R, B), over: scarred(60, 50), under: axe }),
  parisgunCT: pale({ frame: [24, 73, 16], brow: 0, mouth: 'smile', nose: 11, beard: 2, hair: Y, wear: jack(F), hat: roll(F, Y), over: gun }),
  normanCT: pale({ frame: [21, 74, 12], brow: 1, mouth: 'frown', nose: 13, chin: 1, hair: Y, wear: whiteCross(V), hat: kettles(S, F), under: bow }),
  picquignyCT: pale({ frame: [20, 76, 10], brow: 0.4, mouth: 'frown', nose: 15, beard: 6, hair: E, wear: tabard(F, B), hat: chaperons(F, W), over: both(wrinkles, keys) }),
  causewayCT: tan({ frame: [20, 73, 11], brow: 1.4, mouth: 'shout', nose: 12, hair: L, beard: 0, wear: whiteCross(L), hat: kettles(I, F), over: crossbow }),
  dammartinCT: one({ frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 6, hair: W, wear: tabard(A, W, R), hat: sallet(S, Q, W), over: wrinkles }),
  balagnyCT: one({ frame: [21, 74, 12], brow: 0.6, mouth: 'smile', nose: 12, chin: 2, hair: L, wear: whiteCross(F), hat: curled(L), over: both(scarred(33, 52), sack) }),
  laineCT: lady({ frame: [20, 71, 11], brow: 1.4, open: 6, thick: 3, mouth: 'calm', nose: 9, hair: Y, wear: bodice(F, C), hat: kerchief(W, Y), under: banner(O) }),
  // 디낭과 리에주
  dinantCT: pale({ frame: [21, 76, 11], brow: -0.4, mouth: 'calm', nose: 14, beard: 5, hair: E, wear: fur(Z, B), hat: chaperons(Z), over: both(wrinkles, keys) }),
  copperCT: tan({ frame: [26, 75, 18], brow: 1.4, thick: 4, mouth: 'shout', nose: 12, beard: 4, hair: Y, wear: apron(C, L), hat: roll(Z, Y), over: hammer }),
  linterCT: one({ frame: [22, 74, 13], brow: 1.8, open: 3, mouth: 'smile', nose: 14, chin: 3, hair: L, lip: 4, wear: tabard(Z, Q), hat: sallet(S, Z, Z), under: sword }),
  surletCT: pale({ frame: [21, 73, 13], brow: 1, mouth: 'shout', nose: 12, beard: 1, hair: D, wear: plate(S, Z), hat: kettles(S, Z), under: spear }),
  hillCT: tan({ frame: [23, 75, 14], brow: 2.2, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 9, hair: B, wear: furs(L, H), hat: shaggy(H, B), under: axe, over: scarred(33, 52) }),
  hostCT: pale({ frame: [24, 73, 16], brow: -0.2, open: 5, mouth: 'smile', nose: 11, chin: 1, hair: L, wear: apron(H, C), hat: roll(C, L), over: keys }),
  liegeguardCT: pale({ frame: [20, 75, 11], brow: -0.6, open: 3, mouth: 'frown', nose: 13, beard: 4, hair: E, wear: jack(Z), hat: kettles(I, Q), over: both(wrinkles, trumpet) }),
  forgeCT: tan({ frame: [26, 74, 18], brow: 0.4, thick: 4, mouth: 'calm', nose: 12, beard: 7, hair: L, wear: apron(B, L), hat: roll(L, L), over: hammer }),
  // 네이메헌
  nijmegenCT: pale({ frame: [22, 75, 13], brow: 0.8, mouth: 'smile', nose: 13, beard: 3, lip: 5, hair: D, wear: plate(S, M), hat: beavers(B, M, D), over: banner(M) }),
  gelrebowCT: pale({ frame: [21, 74, 12], brow: -0.4, mouth: 'frown', nose: 12, beard: 1, hair: Y, wear: jack(M), hat: beavers(D, M, Y), over: crossbow }),
  // 노이스와 황제군
  hessenCT: pale({ frame: [20, 72, 11], brow: 0.8, open: 5, mouth: 'smile', nose: 12, hair: D, chin: 1, wear: both(plate(I, W), (p) => p.paint(limb(48, 88, 1.6, 48, 102, 1.6), G, { tone: 1.2 }).paint(limb(42, 93, 1.6, 54, 93, 1.6), G, { tone: 1.2 })), hat: shaved(D, INK.pale), under: sword }),
  neusstowerCT: tan({ frame: [24, 73, 16], brow: -0.4, mouth: 'smile', nose: 11, beard: 5, hair: Y, wear: jack(J), hat: kettles(I, J), over: jar }),
  munsterCT: pale({ frame: [23, 75, 14], brow: 1.6, thick: 4, mouth: 'smile', nose: 13, hair: L, wear: both(plate(S, Q)), hat: (p) => mitre(p, J), under: sword, over: crozier }),
  saxonCT: pale({ frame: [21, 74, 13], brow: 1.4, mouth: 'frown', nose: 13, beard: 4, lip: 6, hair: Y, wear: tabard(B, J), hat: sallet(B, J, J), under: spear }),
  // 로렌
  charmesCT: one({ frame: [22, 74, 13], brow: 0.8, mouth: 'smile', nose: 13, beard: 2, hair: L, wear: tabard(Q, Q, R), hat: chaperons(U, W), under: sword }),
  lancerCT: pale({ frame: [21, 73, 12], brow: 1.6, mouth: 'shout', nose: 12, lip: 3, hair: Y, wear: plate(S, U), hat: sallet(S, U, W), under: spear }),
  calabriaCT: tan({ frame: [21, 74, 12], brow: 1, open: 3, mouth: 'smile', nose: 14, chin: 3, lip: 2, wear: tabard(U, W), hat: beavers(U, W, B), under: sword }),
  craffeCT: pale({ frame: [23, 75, 14], brow: -0.4, mouth: 'calm', nose: 12, beard: 5, hair: E, wear: jack(U), hat: kettles(I, U), over: both(wrinkles, keys) }),
  nancykeepCT: one({ frame: [21, 76, 11], brow: 1, open: 3, mouth: 'smile', nose: 14, beard: 6, hair: E, wear: both(plate(I, U), cloak(H, null, mail)), hat: shaggy(U, W), over: wrinkles }),
  gasconCT: tan({ frame: [20, 73, 11], brow: 1.8, open: 5, mouth: 'smile', nose: 14, chin: 2, lip: 5, wear: jack(R), hat: roll(B, B), over: crossbow }),
  // 스위스와 그 편
  wylerCT: pale({ frame: [23, 75, 14], brow: 0.4, mouth: 'smile', nose: 13, beard: 6, lip: 5, hair: Y, wear: whiteCross(K), hat: beret(K, W, B, Y), under: halberd }),
  castlegunCT: tan({ frame: [22, 74, 13], brow: -0.4, mouth: 'calm', nose: 12, beard: 2, hair: L, wear: jack(K), hat: kettles(I, K), over: gun }),
  scharnachthalCT: pale({ frame: [23, 76, 14], brow: 1, open: 3, mouth: 'smile', nose: 14, beard: 8, lip: 7, hair: W, wear: whiteCross(B), hat: beret(B, W, K, W), over: wrinkles, under: halberd }),
  hassfurterCT: one({ frame: [24, 75, 15], brow: 1.6, thick: 4, mouth: 'frown', nose: 13, beard: 4, hair: L, wear: plate(S, A), hat: beret(A, W, W), under: axe }),
  bubenbergCT: one({ frame: [21, 75, 12], brow: 1, open: 4, mouth: 'calm', nose: 14, beard: 3, lip: 5, hair: L, wear: plate(S, Q), hat: curled(L), under: sword, over: jewel(K) }),
  moratgunCT: pale({ frame: [22, 73, 14], brow: 0.2, mouth: 'smile', nose: 11, beard: 1, hair: D, wear: jack(V), hat: beret(V, W, B, D), over: gun }),
  waldmannCT: one({ frame: [23, 73, 15], brow: 1.6, open: 5, mouth: 'smile', nose: 12, chin: 2, lip: 5, hair: L, wear: both(whiteCross(A), (p) => p.paint(limb(30, 77, 1.8, 66, 77, 1.8), Q, { tone: 1.2 })), hat: beret(R, W, A), under: halberd }),
  hallwylCT: pale({ frame: [21, 74, 12], brow: 0.6, open: 5, mouth: 'smile', nose: 13, beard: 2, hair: E, wear: plate(S, K), hat: sallet(S, Q, Q), over: horn }),
  reneCT: pale({ frame: [20, 71, 11], brow: 0.6, open: 5, thick: 2, mouth: 'calm', nose: 12, hair: L, wear: tabard(U, W, Q), hat: beavers(U, Q, L), under: sword }),
  herterCT: tan({ frame: [25, 76, 16], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 9, lip: 7, hair: L, wear: plate(I, K), hat: beret(B, K, W), under: halberd, over: scarred(60, 52) }),
};
