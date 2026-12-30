import { INK } from './palette.js';
import { banner, both, cloak, curled, fringe, furs, jar, linen, roll, shaggy, trumpet } from './portraits-belisarius.js';
import { apron, barbute, barrel, beads, crossbow, flask, flower, folded, gun, hammer, hood, horn, kerchief, keys, linenRoll, pike, plate, pot, sallet } from './portraits-charlesbold.js';
import { jewel, plain, sack } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, beavers, bodice, bowls, chaperons, coronal, fur, habit, jack, kettles, quill, shaved, tabard } from './portraits-jeanne.js';
import { book, bow, gown, hairs, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 야기에우워 편의 인물. 왕의 길고 마른 얼굴, 벗어진 머리, 작고 검은 눈, 큰 귀, 양가죽 외투는 드우고시의 글과 바벨의 무덤을 따랐다.
// 기사단의 흰 망토와 검은 십자, 뾰족한 투구와 사슬 두건도 그 무렵의 글과 그림에 있다. 나머지 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night;
const K = INK.jagiellon, T = INK.trakai, O = INK.ordensland, X = INK.opole, U = INK.volhyn;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것

// 뾰족한 투구와 어깨까지 내린 사슬 두건
export const bascinet = (metal = S, trim = null, plume = null) => (p, team) => {
  p.paint(curve([[17, 82], [18, 36], [30, 14], [48, 10], [66, 14], [78, 36], [79, 82], [68, 76], [69, 44], [60, 34], [48, 31], [36, 34], [27, 44], [28, 76]]), I, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.8 : 0.4) });
  if (plume) p.paint(curve([[47, -8], [56, -18], [74, -16], [86, 0], [84, 12], [74, 0], [60, -4]]), plume, { tone: 0.7, detail: strands });
  p.paint(curve([[21, 38], [23, 20], [34, 6], [48, -9], [62, 6], [73, 20], [75, 38], [62, 31], [48, 29], [34, 31]]), metal, { tone: 0.6, detail: (x) => (Math.abs(x - 48) < 1.3 ? 1.2 : 0) });
  p.paint(limb(23, 35, 1.8, 48, 28.5, 1.8), trim ?? team, { tone: 0.9 }).paint(limb(48, 28.5, 1.8, 73, 35, 1.8), trim ?? team, { tone: 0.7 });
};
// 털 테를 두른 리투아니아의 펠트 모자
export const kepure = (cloth, trim = L, hair = L) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[23, 28], [26, 10], [38, -2], [52, -4], [66, 6], [73, 27], [48, 22]]), cloth, { tone: 0.6, detail: (x, y) => (mod(x + y * 0.6, 11) === 0 ? -0.9 : 0.1) });
  p.paint(curve([[18, 34], [20, 23], [34, 17], [48, 15], [62, 17], [76, 23], [78, 34], [64, 29], [48, 27], [32, 29]]), trim, { tone: 0.7, detail: strands });
};
// 뾰족한 루테니아 투구
export const shelom = (metal = S, trim = Q) => (p) => {
  p.paint(curve([[18, 78], [20, 40], [32, 30], [48, 28], [64, 30], [76, 40], [78, 78], [69, 72], [69, 46], [48, 33], [27, 46], [27, 72]]), I, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.8 : 0.4) });
  p.paint(curve([[23, 36], [26, 18], [40, 4], [47, -14], [49, -14], [56, 4], [70, 18], [73, 36], [48, 29]]), metal, { tone: 0.6, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1.2 : 0) }).paint(limb(23, 34, 2.2, 73, 34, 2.2), trim, { tone: 1 });
};
// 타타르의 털모자
const tatar = (cloth, trim = B) => (p) => {
  p.paint(curve([[24, 26], [30, 6], [47, -10], [50, -10], [66, 6], [72, 26], [48, 22]]), cloth, { tone: 0.6, detail: (x) => (mod(x, 9) === 0 ? 1.1 : 0) }).paint(curve([[16, 38], [18, 24], [34, 18], [48, 17], [62, 18], [78, 24], [80, 38], [64, 30], [48, 28], [32, 30]]), trim, { tone: 0.4, detail: strands });
  p.paint(ellipse(48.5, -10, 3, 3), R, { tone: 1 });
};
// 방울 달린 광대 모자
const jester = (p) => {
  p.paint(curve([[23, 34], [22, 16], [8, 2], [2, 20], [-2, 22], [2, -6], [18, -8], [48, 6], [48, 28]]), K, { tone: 0.5 }).paint(curve([[73, 34], [74, 16], [88, 2], [94, 20], [98, 22], [94, -6], [78, -8], [48, 6], [48, 28]]), Q, { tone: 0.4 }).paint(limb(23, 31, 2.8, 73, 31, 2.8), W, { tone: 0.8 });
  for (const x of [0, 96]) p.paint(ellipse(x, 23, 4, 4), G, { tone: 1.5 });
};
const ladyVeil = (cloth, hair) => (p) => { fringe(hair)(p); hood(cloth)(p); coronal(p, R); };

// ---- 입은 것과 든 것

// 안쪽 털이 밖으로 말린 양가죽 외투
const sheepskin = (p) => {
  p.paint(curve([[8, 104], [14, 84], [34, 76], [62, 76], [82, 84], [88, 104]]), H, { tone: 0.5, detail: (x, y) => (mod(x * 0.7 + y * 0.4, 9) === 0 ? -0.8 : 0.1) });
  p.paint(curve([[28, 80], [36, 72], [48, 86], [60, 72], [68, 80], [58, 104], [38, 104]]), C, { tone: 0.8, detail: (x, y) => (Math.hypot(mod(x + mod(y, 10) * 0.5, 5) - 2.5, mod(y, 5) - 2.5) < 1.5 ? -1 : 0.4) }).paint(curve([[42, 84], [48, 90], [54, 84], [53, 104], [43, 104]]), E, { tone: -0.2 });
};
// 흰 망토와 검은 십자. 독일 기사단의 차림이다
const order = (metal = S) => (p) => {
  mail(p);
  p.paint(shape([[34, 82], [62, 82], [66, 104], [30, 104]], { round: 0.1 }), metal, { tone: 0.6 }).paint(curve([[8, 104], [13, 84], [34, 75], [40, 80], [31, 104]]), W, { tone: 0.7, detail: (x) => (mod(x, 9) === 0 ? -0.8 : 0.2) }).paint(curve([[88, 104], [83, 84], [62, 75], [56, 80], [65, 104]]), W, { tone: 0.4, detail: (x) => (mod(x, 9) === 0 ? -0.8 : 0.2) });
  p.paint(limb(22, 87, 2, 22, 102, 2), B, { tone: 0.8 }).paint(limb(15.6, 93, 2, 28, 93, 2), B, { tone: 0.8 });
};
// 가슴에 십자가 있는 흰 겉옷
const surcoat = (cloth = W, cross = B) => (p) => {
  mail(p);
  p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6 });
  if (cross) p.paint(limb(48, 88, 2.6, 48, 104, 2.6), cross, { tone: 0.8 }).paint(limb(37, 95, 2.6, 59, 95, 2.6), cross, { tone: 0.8 });
};
// 비늘을 이어 붙인 동쪽의 갑옷
export const lamellar = (metal = S, trim = L) => (p) => {
  p.paint(curve([[12, 104], [16, 84], [34, 76], [48, 82], [62, 76], [80, 84], [84, 104]]), metal, { tone: 0.4, detail: (x, y) => (mod(y, 6) === 0 ? -1.6 : mod(x + (mod(y, 12) < 6 ? 2 : 0), 5) === 0 ? -1 : 0.5) });
  p.paint(limb(34, 76, 2, 48, 84, 2), trim, { tone: 0.9 }).paint(limb(62, 76, 2, 48, 84, 2), trim, { tone: 0.8 });
};
const twig = (p) => { for (const [a, b, c, d] of [[66, 100, 76, 84], [78, 80, 86, 70], [89, 66, 95, 57]]) p.paint(limb(a, b, 1.8, c, d, 1.6), L, { tone: 0.9 }); p.paint(ellipse(84, 78, 2.4, 1.4, 40), V, { tone: 0.8 }); };
const pears = (p) => { for (const [x, y] of [[72, 94], [84, 96], [78, 84]]) p.paint(curve([[x - 5, y + 5], [x - 5, y - 1], [x - 1.6, y - 8], [x + 1.6, y - 8], [x + 5, y - 1], [x + 5, y + 5], [x, y + 8]]), INK.leaf, { tone: 1.1 }).paint(ellipse(x + 2, y + 2, 2.2, 3), Y, { tone: 1.1 }).paint(limb(x, y - 8, 0.8, x + 1.4, y - 11, 0.8), L, { tone: 0.5 }); };
const gladii = (p) => { for (const [a, b] of [[70, 90], [90, 70]]) p.paint(limb(a, 98, 2.2, b, 22, 1.2), S, { tone: 1.2 }).paint(limb(a + (b - a) * 0.12 - 6, 89, 1.6, a + (b - a) * 0.12 + 6, 89, 1.6), G, { tone: 1 }); };
const straw = (p) => { for (let k = 0; k < 9; k += 1) p.paint(limb(68 + k * 3, 104, 1, 60 + k * 4.6, 66 + Math.abs(k - 4) * 2.4, 0.8), Q, { tone: 0.6 + (k % 3) * 0.4 }); p.paint(limb(68, 90, 2.4, 92, 90, 2.4), D, { tone: 0.6 }); };
const herbs = (p) => { p.paint(curve([[68, 104], [66, 90], [74, 82], [90, 82], [98, 90], [96, 104]]), D, { tone: 0.6 }); for (const [x, y] of [[70, 74], [78, 68], [86, 70], [93, 76]]) p.paint(limb(82, 86, 1, x, y, 0.8), V, { tone: 0.6 }).paint(ellipse(x, y, 3, 4), x % 4 ? V : INK.sea, { tone: 1 }); p.paint(limb(70, 88, 1.8, 94, 88, 1.8), R, { tone: 0.8 }); };
const lute = (p) => p.paint(limb(80, 84, 2, 96, 48, 1.8), L, { tone: 0.8 }).paint(curve([[66, 104], [64, 92], [74, 80], [86, 82], [90, 94], [84, 104]]), Y, { tone: 0.8 }).paint(ellipse(77, 93, 3.6, 3.6), B, { tone: 0.2 });
const spoke = (p) => { p.paint(ellipse(82, 88, 16, 15), L, { tone: 0.6 }).paint(ellipse(82, 88, 12, 11), D, { tone: 0.3 }); for (const t of [0, 60, 120]) p.paint(limb(82 - Math.cos(t / 57.3) * 13, 88 - Math.sin(t / 57.3) * 12, 1.4, 82 + Math.cos(t / 57.3) * 13, 88 + Math.sin(t / 57.3) * 12, 1.4), L, { tone: 0.9 }); for (let k = 0; k < 8; k += 1) p.paint(limb(68 + k * 4, 78, 1, 66 + k * 4.4, 70 - (k % 2) * 4, 0.8), Q, { tone: 0.9 }); };
const torch = (p) => p.paint(limb(80, 104, 2.4, 84, 62, 2.2), L, { tone: 0.7 }).paint(curve([[76, 62], [74, 48], [82, 34], [86, 26], [92, 42], [94, 54], [90, 62]]), Y, { tone: 1.2 }).paint(curve([[80, 60], [80, 50], [85, 40], [89, 52], [88, 60]]), Q, { tone: 1.6 });
const ears = (skin = INK.pale) => (p) => { for (const s of [-1, 1]) p.paint(ellipse(48 + s * 29, 50, 5.4, 9.4, s * 14), skin, { tone: s < 0 ? 0.4 : 0 }).paint(ellipse(48 + s * 29, 51, 2.4, 5.4, s * 14), skin, { tone: -1 }); };

// ---- 묶음

const beady = (p) => { for (const x of [38, 58]) p.paint(ellipse(x + 0.8, 48.6, 1.7, 1.8), B, { tone: -1, edge: false }).paint(ellipse(x + 0.2, 47.8, 0.6, 0.6), W, { tone: 3, edge: false }); };
const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, hair: L, ...more });
const pale = (more) => one({ skin: INK.pale, ...more });
const tan = (more) => one({ skin: INK.tan, hair: B, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });
const kid = (more) => pale({ frame: [21, 67, 14], brow: -0.4, open: 7, thick: 2, nose: 7, mouth: 'smile', ...more });

// 벗어진 머리 옆에만 남은 머리카락과 작은 관
const crowned = (hair) => (p) => {
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 22, 26], [48 + s * 28, 34], [48 + s * 28, 46], [48 + s * 25, 56], [48 + s * 23, 44], [48 + s * 21, 34]]), hair, { tone: s < 0 ? 0.6 : 0.2, detail: strands });
  coronal(p, R);
};
const youth = pale({ frame: [18, 77, 8], brow: 0.8, open: 4, thick: 2, mouth: 'calm', nose: 15, beard: 0, hair: L, wear: both(sheepskin, twig), hat: kepure(K, C, L), over: both(beady) });
const king = pale({ frame: [17, 79, 7], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 16, beard: 1, lip: 3, hair: E, wear: sheepskin, hat: crowned(E), under: ears(), over: both(beady, wrinkles, twig) });

export const JAGIELLO = {
  jagiello: (p, team) => (p.age === 'young' ? youth : king)(p, team),
  // 리투아니아와 폴란드
  skirgailaJG: one({ frame: [22, 74, 14], brow: 1.6, open: 5, thick: 4, mouth: 'calm', nose: 13, beard: 5, hair: Y, wear: lamellar(S, K), hat: shelom(S, Q), under: spear }),
  korybutJG: pale({ frame: [20, 75, 10], brow: 0, open: 5, mouth: 'smile', nose: 14, beard: 3, hair: L, wear: lamellar(I, V), hat: kepure(V, L, L), under: sword }),
  hanulJG: pale({ frame: [24, 74, 16], brow: 0.6, open: 3, mouth: 'smile', nose: 13, chin: 2, hair: D, wear: fur(A, H), hat: chaperons(L, A), over: keys }),
  herbJG: lady({ frame: [21, 74, 11], brow: -0.4, open: 4, mouth: 'smile', nose: 12, hair: E, wear: bodice(V, C), hat: kerchief(W, E), over: both(wrinkles, herbs) }),
  hunterJG: tan({ frame: [23, 75, 13], brow: 0.8, open: 3, mouth: 'smile', nose: 14, beard: 8, hair: Y, wear: furs(L, H), hat: shaggy(H, Y), under: bow }),
  ruthJG: pale({ frame: [18, 74, 8], brow: -1, open: 6, thick: 2, mouth: 'calm', nose: 13, beard: 6, hair: L, wear: gown(N), hat: kepure(N, B, L), over: folded }),
  guardJG: one({ frame: [25, 74, 17], brow: 0.4, mouth: 'smile', nose: 11, beard: 3, hair: D, wear: jack(K), hat: kettles(I, K), under: pike }),
  groomJG: kid({ frame: [19, 70, 11], brow: 0.2, open: 6, nose: 9, hair: Y, wear: plain(L), hat: curled(Y), over: straw }),
  carpJG: tan({ frame: [25, 74, 17], brow: 1, mouth: 'smile', nose: 12, beard: 6, hair: L, lip: 6, wear: apron(D, L), hat: roll(K, L), over: hammer }),
  vytautasJG: pale({ frame: [24, 73, 17], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: L, wear: both(plate(S, Q), cloak(T, null, mail)), hat: both(hairs(L), (p) => coronal(p, V)), under: sword }),
  spytekJG: pale({ frame: [20, 71, 11], brow: 0.4, open: 6, mouth: 'smile', nose: 11, hair: D, wear: tabard(X, Q), hat: beavers(X, Q, D), under: sword }),
  tarnowJG: one({ frame: [22, 76, 13], brow: 0.6, open: 3, mouth: 'calm', nose: 14, beard: 7, lip: 6, hair: L, wear: both(plate(I, Q)), hat: bascinet(I, Q), under: spear }),
  zyndramJG: one({ frame: [23, 74, 14], brow: 1, mouth: 'smile', nose: 13, beard: 2, lip: 5, hair: B, wear: tabard(X, Q), hat: bascinet(S, X, W), under: banner(K) }),
  krystynJG: pale({ frame: [21, 75, 11], brow: 1.2, open: 3, mouth: 'frown', nose: 14, beard: 4, hair: E, wear: tabard(R, W), hat: bascinet(S, W), over: wrinkles }),
  czajJG: tan({ frame: [21, 72, 13], brow: -0.2, open: 5, mouth: 'smile', nose: 12, beard: 1, hair: B, wear: surcoat(V, W), hat: bascinet(I, V), under: spear }),
  januszJG: pale({ frame: [23, 76, 13], brow: 0.4, open: 4, mouth: 'calm', nose: 13, beard: 8, hair: W, wear: fur(R, C), hat: both(hairs(W), (p) => coronal(p, K)), over: wrinkles }),
  zbigJG: one({ frame: [24, 75, 15], brow: 1.8, thick: 4, mouth: 'shout', nose: 13, beard: 3, hair: L, lip: 5, wear: tabard(X, W), hat: bascinet(S, W, K), over: trumpet }),
  mikolajJG: pale({ frame: [22, 74, 14], brow: 0, open: 4, mouth: 'calm', nose: 13, chin: 2, hair: L, wear: both(habit(B, W), jewel(Q)), hat: beavers(B, R, L), over: book }),
  dobiesJG: one({ frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: Y, wear: tabard(W, B), hat: bascinet(S, B, W), under: spear }),
  puchalaJG: tan({ frame: [26, 74, 18], brow: 0.4, thick: 4, mouth: 'smile', nose: 11, beard: 7, lip: 7, hair: L, wear: tabard(R, W), hat: sallet(S, K), under: axe }),
  zawiszaJG: one({ frame: [20, 74, 11], brow: 1.2, open: 4, mouth: 'calm', nose: 14, beard: 3, hair: B, wear: plate(B, W), hat: bascinet(B, W, B), under: sword }),
  lingvenJG: pale({ frame: [20, 76, 11], brow: 0.8, open: 4, mouth: 'frown', nose: 15, beard: 5, hair: D, wear: lamellar(E, K), hat: shelom(E, K), over: banner(V) }),
  jalalJG: tan({ frame: [21, 71, 14], brow: 1.4, open: 3, mouth: 'smile', nose: 10, lip: 3, chin: 1, wear: lamellar(I, A), hat: tatar(A, L), under: bow }),
  olesJG: pale({ frame: [18, 73, 8], brow: 1.2, open: 5, thick: 3, mouth: 'frown', nose: 13, hair: L, wear: gown(B), hat: bowls(L), over: gladii }),
  gunnerJG: tan({ frame: [24, 73, 16], brow: 0, mouth: 'smile', nose: 11, beard: 2, hair: Y, wear: jack(L), hat: roll(D, Y), over: both(gun, (p) => p.dot(B, 1, 30, 56, 5, 2)) }),
  jaroJG: pale({ frame: [23, 74, 14], brow: -0.6, open: 5, mouth: 'smile', nose: 12, beard: 4, hair: L, wear: apron(A, L), hat: beavers(D, A, L), over: (p) => { for (const y of [82, 90, 98]) p.paint(limb(62, y + 2, 3, 99, y - 3, 3), D, { tone: 0.7 }); } }),
  monkJG: pale({ frame: [22, 74, 13], brow: -0.6, open: 5, mouth: 'smile', nose: 12, hair: D, wear: habit(L, D), hat: shaved(D), over: herbs }),
  goszczaJG: pale({ frame: [20, 71, 12], brow: 0.4, open: 6, mouth: 'shout', nose: 10, hair: Y, wear: surcoat(K, W), hat: kettles(S, K), under: banner(X) }),
  kozJG: one({ frame: [21, 75, 12], brow: 1.4, open: 3, mouth: 'smile', nose: 14, chin: 2, lip: 4, hair: L, wear: plate(S, K), hat: sallet(S, Q, R), under: sword }),
  janolesJG: one({ frame: [23, 75, 14], brow: 0.8, mouth: 'calm', nose: 13, beard: 5, hair: Y, wear: tabard(W, B), hat: bascinet(I, B), over: banner(K) }),
  szafraJG: pale({ frame: [22, 75, 13], brow: 0.8, open: 4, mouth: 'smile', nose: 15, beard: 1, hair: E, wear: tabard(R, W, Q), hat: chaperons(R, W), over: gun }),
  mezykJG: tan({ frame: [20, 74, 10], brow: 0.2, open: 4, mouth: 'smile', nose: 14, beard: 4, hair: B, wear: fur(V, Y), hat: kepure(R, B, B), over: folded }),
  kazimJG: pale({ frame: [21, 73, 12], brow: 0.8, open: 5, mouth: 'calm', nose: 12, hair: Y, wear: both(tabard(R, W), jewel(Q)), hat: both(hairs(Y), (p) => coronal(p, X)), under: spear }),
  leszkoJG: pale({ frame: [20, 74, 9], brow: -1.2, open: 6, thick: 2, mouth: 'smile', nose: 15, hair: Y, wear: both(plain(Q), (p) => p.paint(shape([[48, 80], [84, 82], [88, 104], [48, 104]], { round: 0.1 }), K, { tone: 0.5 })), hat: jester, over: lute }),
  // 이야기 속 사람들
  ulianaJG: lady({ frame: [20, 75, 9], brow: 0.8, open: 4, mouth: 'calm', nose: 13, hair: L, wear: both(gown(R), beads), hat: hood(W), over: both(wrinkles, twig) }),
  kestutisJG: pale({ frame: [21, 78, 11], brow: 1.4, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 9, hair: W, wear: lamellar(I, T), hat: kepure(T, H, W), over: wrinkles, under: bow }),
  maidJG: lady({ frame: [21, 72, 12], brow: -0.8, open: 6, nose: 9, hair: Y, wear: bodice(T, C), hat: kerchief(C, Y), over: linenRoll }),
  jadwigaJG: lady({ frame: [20, 71, 10], brow: 0.2, open: 6, nose: 10, hair: Y, wear: both(gown(X), beads), hat: ladyVeil(W, Y), over: book }),
  cartJG: tan({ frame: [25, 73, 17], brow: -0.8, open: 5, mouth: 'smile', nose: 12, beard: 1, hair: B, wear: furs(H, L), hat: roll(H, B), over: sack }),
  heraldJG: pale({ frame: [19, 74, 9], brow: 1.6, open: 3, mouth: 'frown', nose: 14, chin: 3, hair: D, wear: tabard(Q, Q, B), hat: beavers(B, Q, D), over: gladii }),
  samogitJG: tan({ frame: [22, 77, 12], brow: -0.4, open: 4, mouth: 'smile', nose: 14, beard: 9, hair: W, wear: furs(C, L), hat: shaggy(L, W), over: both(wrinkles, staff) }),
  zofiaJG: lady({ frame: [19, 71, 9], brow: 0.4, open: 5, mouth: 'calm', nose: 10, hair: B, wear: both(gown(V), beads), hat: ladyVeil(C, B), over: flower }),
  gardenerJG: tan({ frame: [23, 74, 14], brow: -0.8, open: 4, mouth: 'smile', nose: 13, beard: 5, hair: E, wear: apron(V, C), hat: beavers(D, V, E), over: both(wrinkles, pears) }),
  sonJG: kid({ hair: D, wear: both(plain(K), jewel(Q)), hat: bowls(D), over: twig }),
  guideJG: lady({ frame: [21, 74, 10], brow: 0, open: 5, nose: 12, hair: L, wear: both(gown(N), (p) => p.paint(shape([[58, 86], [70, 85], [70, 93], [58, 94]], { round: 0.1 }), W, { tone: 1 })), hat: hairs(L), over: folded }),
  kidJG: kid({ hair: B, wear: (p) => { linen(A)(p); for (const x of [33, 63]) p.paint(limb(x, 75, 3, x - (x < 48 ? 2 : -2), 104, 3), Y, { tone: 0.8 }); }, hat: bowls(B) }),
  // 트라카이의 비타우타스
  youngvytJG: pale({ frame: [23, 70, 16], brow: 1.6, open: 6, thick: 3, mouth: 'frown', nose: 11, hair: L, wear: lamellar(S, T), hat: kepure(T, Q, L), under: sword }),
  trakflagJG: one({ frame: [20, 74, 11], brow: 0.8, mouth: 'shout', nose: 12, beard: 1, hair: Y, wear: jack(T), hat: shelom(I, G), under: banner(T) }),
  trakkeepJG: pale({ frame: [23, 76, 13], brow: 0.8, open: 3, mouth: 'frown', nose: 14, beard: 8, hair: E, wear: lamellar(I, L), hat: shelom(S, T), over: both(wrinkles, keys) }),
  lakebowJG: tan({ frame: [22, 72, 14], brow: 0, open: 4, mouth: 'smile', nose: 11, hair: Y, wear: furs(T, L), hat: roll(T, Y), over: crossbow }),
  // 독일 기사단
  rabeJG: pale({ frame: [21, 76, 12], brow: 0.8, open: 3, mouth: 'calm', nose: 14, beard: 7, hair: E, wear: order(I), hat: bascinet(I, B), over: wrinkles }),
  trakbroJG: one({ frame: [20, 73, 11], brow: 1.6, open: 5, mouth: 'frown', nose: 12, beard: 1, hair: L, wear: surcoat(E, B), hat: kettles(S, O), under: sword }),
  wigandJG: one({ frame: [24, 75, 15], brow: 1.4, thick: 4, mouth: 'smile', nose: 13, beard: 6, hair: Y, wear: order(S), hat: bascinet(S, Y), under: spear }),
  handflagJG: pale({ frame: [19, 72, 10], brow: 1.8, open: 6, mouth: 'frown', nose: 11, hair: D, wear: surcoat(W, B), hat: bascinet(I, O), over: banner(W) }),
  reneckJG: pale({ frame: [20, 71, 11], brow: 0.2, open: 5, mouth: 'smile', nose: 13, lip: 3, hair: Y, wear: both(plate(S, Q)), hat: sallet(S, Q, X), under: spear }),
  cleenJG: one({ frame: [22, 74, 14], brow: 1.8, open: 3, mouth: 'frown', nose: 13, beard: 3, lip: 6, hair: B, wear: order(S), hat: hairs(B), under: sword, over: scarred(33, 52) }),
  hermannJG: tan({ frame: [24, 73, 16], brow: 0.4, mouth: 'smile', nose: 11, beard: 2, hair: D, wear: jack(O), hat: hood(O), over: gun }),
  brestkeepJG: one({ frame: [23, 75, 14], brow: 1, mouth: 'frown', nose: 13, beard: 6, hair: L, wear: lamellar(I, O), hat: shelom(I, O), over: keys }),
  brestbowJG: tan({ frame: [20, 73, 11], brow: 1.2, open: 3, mouth: 'smile', nose: 13, beard: 0, hair: L, wear: jack(T), hat: kettles(I, T), over: crossbow }),
  kamkeepJG: pale({ frame: [24, 75, 16], brow: -0.2, mouth: 'calm', nose: 12, beard: 8, hair: Y, wear: lamellar(S, B), hat: kepure(B, H, Y), under: axe }),
  towerwatchJG: pale({ frame: [18, 74, 8], brow: -1, open: 7, thick: 2, mouth: 'smile', nose: 14, beard: 2, hair: D, wear: plain(O), hat: hood(H), over: horn }),
  grodkeepJG: one({ frame: [22, 76, 12], brow: 1.4, open: 4, mouth: 'frown', nose: 14, beard: 5, hair: E, wear: surcoat(E, B), hat: shelom(S, B), over: wrinkles, under: spear }),
  marshalrabeJG: one({ frame: [22, 75, 13], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 15, beard: 8, lip: 6, hair: W, wear: order(S), hat: hairs(W), under: banner(W), over: wrinkles }),
  bydgkeepJG: pale({ frame: [23, 74, 15], brow: 0.6, mouth: 'smile', nose: 12, beard: 4, hair: L, wear: order(I), hat: kettles(S, B), over: keys }),
  bydggunJG: tan({ frame: [21, 73, 12], brow: 0.8, mouth: 'shout', nose: 11, hair: Y, beard: 1, wear: jack(B), hat: roll(O, Y), over: gun }),
  dabkeepJG: pale({ frame: [20, 75, 11], brow: -0.6, open: 5, mouth: 'frown', nose: 13, beard: 3, hair: D, wear: surcoat(O, B), hat: bascinet(I, O), under: sword }),
  dabgateJG: tan({ frame: [25, 74, 17], brow: -0.8, open: 5, mouth: 'calm', nose: 12, beard: 5, hair: E, wear: jack(O), hat: hood(L), over: both(wrinkles, keys) }),
  jungingenJG: one({ frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 4, lip: 5, hair: L, wear: both(order(S), jewel(Q)), hat: bascinet(S, Q, W), under: sword }),
  wallenrodeJG: one({ frame: [24, 76, 15], brow: 1.6, open: 3, thick: 5, mouth: 'smile', nose: 13, beard: 9, hair: Y, wear: order(I), hat: sallet(I, B, B), under: spear }),
  lichtenJG: pale({ frame: [20, 75, 10], brow: 1.4, open: 3, mouth: 'smile', nose: 16, chin: 4, lip: 4, hair: D, wear: order(S), hat: bascinet(S, B, K), under: sword }),
  kokeritzJG: pale({ frame: [22, 72, 14], brow: 2.2, open: 6, thick: 3, mouth: 'shout', nose: 12, hair: Y, wear: both(cloak(W, B, mail), jewel(Q)), hat: sallet(S, Q, W), under: spear }),
  plauenJG: one({ frame: [21, 76, 12], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 6, hair: B, wear: order(S), hat: hairs(B), over: torch }),
  malgunJG: tan({ frame: [25, 74, 17], brow: 1, mouth: 'smile', nose: 12, beard: 4, hair: B, wear: jack(K), hat: kettles(I, B), over: gun }),
  radzkeepJG: one({ frame: [21, 74, 12], brow: 1.2, mouth: 'shout', nose: 13, beard: 2, hair: L, wear: surcoat(W, B), hat: sallet(S, O), under: sword }),
  oldbroJG: pale({ frame: [18, 78, 8], brow: -1, open: 4, thick: 4, mouth: 'calm', nose: 15, beard: 9, hair: W, wear: habit(W, B), hat: hairs(W), over: both(wrinkles, staff) }),
  nidzkeepJG: pale({ frame: [22, 74, 13], brow: 0.4, open: 3, mouth: 'smile', nose: 13, chin: 2, hair: D, wear: plate(I, O), hat: kettles(I, O), over: sack }),
  millburnJG: one({ frame: [20, 74, 11], brow: -0.8, open: 5, mouth: 'frown', nose: 12, beard: 3, hair: L, wear: order(I), hat: bascinet(I, H), over: torch }),
  heilkeepJG: pale({ frame: [23, 74, 14], brow: 0, mouth: 'calm', nose: 13, beard: 2, hair: Y, wear: surcoat(R, W), hat: bascinet(S, R), under: spear }),
  bohemJG: tan({ frame: [24, 75, 15], brow: 1.4, thick: 4, mouth: 'smile', nose: 12, lip: 8, hair: B, wear: plate(I, R), hat: roll(R, B), under: axe, over: scarred(60, 50) }),
  hollkeepJG: pale({ frame: [21, 75, 12], brow: 1, open: 3, mouth: 'smile', nose: 14, beard: 1, hair: E, wear: surcoat(W, B), hat: hood(C), over: crossbow }),
  gardenJG: pale({ frame: [20, 73, 10], brow: 0.8, open: 5, mouth: 'smile', nose: 13, chin: 2, hair: Y, wear: jack(V), hat: beavers(V, B, Y), over: sack }),
  biskkeepJG: one({ frame: [24, 73, 16], brow: 0.8, mouth: 'frown', nose: 12, beard: 5, hair: Y, wear: surcoat(E, B), hat: kettles(I, B), under: sword }),
  biskgateJG: tan({ frame: [22, 75, 13], brow: -0.4, mouth: 'smile', nose: 14, beard: 3, hair: E, wear: apron(O, L), hat: hood(E), over: both(wrinkles, keys) }),
  brodkeepJG: pale({ frame: [25, 74, 17], brow: 0.2, open: 3, mouth: 'smile', nose: 12, chin: 2, beard: 2, hair: L, wear: order(I), hat: bowls(L), over: pot(E) }),
  letterJG: pale({ frame: [18, 73, 8], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 15, hair: B, wear: gown(B), hat: beavers(B, O, B), over: both(quill, folded) }),
  rusdorfJG: pale({ frame: [21, 75, 11], brow: 0.2, open: 4, mouth: 'calm', nose: 14, beard: 3, hair: E, wear: both(order(E), jewel(Q)), hat: hairs(E), over: wrinkles }),
  fordJG: one({ frame: [22, 73, 14], brow: 1.4, mouth: 'shout', nose: 12, lip: 3, hair: D, wear: surcoat(W, B), hat: barbute(S, O), under: spear }),
  golkeepJG: one({ frame: [23, 75, 14], brow: 1.6, open: 3, mouth: 'frown', nose: 13, beard: 7, hair: L, wear: order(S), hat: bascinet(S, B), over: torch }),
  goltowerJG: tan({ frame: [21, 74, 12], brow: 1, open: 5, mouth: 'smile', nose: 12, beard: 1, hair: B, wear: jack(O), hat: kettles(I, W), under: bow }),
  kowkeepJG: pale({ frame: [22, 74, 13], brow: 0.8, mouth: 'smile', nose: 13, beard: 4, hair: B, wear: surcoat(W, B), hat: sallet(I, B, O), over: jar }),
  strawJG: tan({ frame: [24, 73, 16], brow: 0.2, open: 4, mouth: 'smile', nose: 12, beard: 6, hair: Y, wear: apron(L, O), hat: roll(Q, Y), over: spoke }),
  // 오폴레
  pozyJG: one({ frame: [23, 75, 14], brow: 1.4, mouth: 'frown', nose: 14, beard: 6, hair: L, wear: tabard(X, Q), hat: bascinet(I, Q), under: axe }),
  pozyyJG: one({ frame: [21, 71, 13], brow: 1, open: 5, mouth: 'smile', nose: 13, beard: 1, hair: L, wear: tabard(X, Q), hat: kettles(I, Q), under: spear }),
  janczykJG: tan({ frame: [22, 74, 13], brow: 1.6, open: 5, thick: 4, mouth: 'calm', nose: 13, beard: 4, hair: L, wear: jack(X), hat: curled(L), over: hammer }),
  wielbowJG: pale({ frame: [20, 73, 11], brow: 0.4, mouth: 'smile', nose: 12, hair: Y, wear: jack(X), hat: hood(X), over: crossbow }),
  bernardJG: pale({ frame: [21, 73, 12], brow: 0, open: 5, mouth: 'smile', nose: 12, hair: D, wear: fur(X, C), hat: both(hairs(D), (p) => coronal(p, X)), under: sword }),
  opolgunJG: tan({ frame: [25, 73, 17], brow: 0.8, mouth: 'smile', nose: 11, beard: 3, hair: B, wear: jack(Q), hat: roll(X, B), over: gun }),
  // 시비드리기에우워
  svidJG: pale({ frame: [21, 76, 11], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 16, beard: 6, lip: 5, hair: Y, wear: lamellar(E, U), hat: kepure(U, Q, Y), over: flask }),
  rumboldJG: one({ frame: [23, 74, 15], brow: 1, mouth: 'frown', nose: 13, beard: 3, hair: L, wear: lamellar(S, U), hat: shelom(S, U), under: spear }),
  jurszaJG: tan({ frame: [21, 76, 12], brow: 1.2, open: 3, mouth: 'smile', nose: 14, beard: 9, hair: E, wear: lamellar(I, B), hat: kepure(R, L, E), over: wrinkles, under: sword }),
  mendJG: tan({ frame: [25, 74, 17], brow: -0.2, mouth: 'smile', nose: 12, beard: 5, hair: Y, wear: apron(U, L), hat: roll(U, Y), over: both(barrel) }),
};
