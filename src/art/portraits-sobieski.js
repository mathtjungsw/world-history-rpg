import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, both, shaggy } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { baton, buff, cap, cavalier, doublet, ermine, flowing2, lace, leopard, lobster, peasant, pistol, rapier, scalplock, skullcap, steel, wings } from './portraits-gustav.js';
import { axe, bodice, fur, habit, quill } from './portraits-jeanne.js';
import { book, bow, cross0, hairs, scarred, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { aigrette, bork, chichak, cuirass, dolman, halberd, kaftan, kavuk, mace, mirror, musket, vial } from './portraits-suleiman.js';
import { strands } from './portrait-parts.js';

// 얀 소비에스키 편의 인물. 왕의 넉넉한 몸과 두툼한 콧수염과 깃 꽂은 털모자, 흐멜니츠키의 깃 두 개 꽂은 모자, 레오폴트의 긴 턱과 월계관,
// 빈의 장군들이 쓴 긴 가발, 헤벨리우스의 망원경은 남은 그림을 따랐다. 그 밖의 생김새는 모두 게임용 각색이다.

const { pale: F, tan: T, umber: U, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sand: D, hide: X, vasa: P, rzecz: Z, krym: M, kozak: O, osman: S, ferdinand: J, night: N, stone: O2 } = INK;
const white = { hair: W, over: wrinkles };
const grey = { hair: V, over: wrinkles };
const plume = (x, y) => (Math.floor(x * 0.7 + y * 1.2) % 5 === 0 ? -1 : 0.3);
const curl = (x, y) => (Math.floor(x * 1.3 + Math.sin(y) * 2) % 4 === 0 || Math.floor(y) % 6 === 0 ? -1 : 0.4);

// ---- 머리에 쓴 것
// 털을 두른 폴란드 귀족의 모자에 왜가리 깃과 보석
const kuczma = (cloth, trim = U, feather = W, gem = R) => (p) => {
  p.paint(curve([[26, 26], [28, 10], [40, 1], [57, 1], [69, 10], [71, 26], [48, 20]]), cloth, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.2) });
  p.paint(curve([[20, 35], [21, 21], [36, 15], [48, 14], [60, 15], [75, 21], [76, 35], [62, 28], [48, 26], [34, 28]]), trim, { tone: 0.6, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4) });
  if (feather) aigrette(p, 62, 20, gem, feather);
};
// 털이 긴 코사크 모자. 옆으로 천 자루가 늘어진다.
const papakha = (bag, wool = K, plumes = false) => (p) => {
  p.paint(curve([[66, 6], [78, 8], [87, 20], [88, 38], [83, 40], [79, 26], [70, 18]]), bag, { tone: 0.6 }).paint(ellipse(85, 42, 3.2, 4), Y, { tone: 1 });
  if (plumes) for (const dx of [0, 9]) p.paint(curve([[34 + dx, 12], [28 + dx, -4], [32 + dx, -18], [40 + dx, -10], [40 + dx, 10]]), W, { tone: dx ? 0.9 : 0.6, detail: plume });
  p.paint(curve([[21, 35], [22, 14], [32, 2], [48, -2], [64, 2], [74, 14], [75, 35], [62, 27], [48, 25], [34, 27]]), wool, { tone: wool === K ? 1.3 : 0.7, detail: curl });
  if (plumes) p.paint(ellipse(40, 13, 4, 4), B, { tone: 1.1 }).paint(ellipse(40, 13, 2, 2), R, { tone: 1.4 });
};
// 정수리에서 귀 옆으로 한 가닥만 늘어뜨린 코사크의 머리
const oseledets = (hair) => (p) => p.paint(curve([[42, 14], [44, 5], [56, 4], [68, 12], [77, 28], [79, 46], [74, 48], [70, 32], [60, 18], [50, 15]]), hair, { tone: 0.6, detail: strands });
// 양털을 두른 타타르의 모자
const kalpak = (cloth, wool = C, gem = null) => (p) => {
  p.paint(curve([[27, 24], [32, 8], [44, -2], [54, -2], [64, 8], [70, 24], [48, 18]]), cloth, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[18, 38], [19, 20], [34, 13], [48, 12], [62, 13], [77, 20], [78, 38], [64, 28], [48, 26], [32, 28]]), wool, { tone: 0.6, detail: curl });
  if (gem) aigrette(p, 48, 18, gem, X);
};
// 어깨까지 부풀린 긴 가발
const wig = (hair, laurel = false) => (p) => {
  for (const side of [-1, 1]) {
    const at = (dx, y) => [48 + side * dx, y];
    p.paint(curve([at(14, 16), at(27, 18), at(34, 28), at(32, 38), at(37, 48), at(34, 58), at(39, 68), at(36, 80), at(28, 90), at(18, 88), at(22, 76), at(20, 62), at(23, 48), at(20, 34)]), hair, { tone: side < 0 ? 0.5 : 0.2, detail: strands });
    for (let i = 0; i < 5; i += 1) p.paint(curve([at(22, 34 + i * 11), at(28, 31 + i * 11), at(33, 35 + i * 11), at(29, 37 + i * 11)]), hair, { tone: 1.3 - i * 0.1, edge: false }).paint(curve([at(21, 40 + i * 11), at(28, 41 + i * 11), at(33, 38 + i * 11), at(28, 43.6 + i * 11)]), hair, { tone: -0.9, edge: false });
  }
  p.paint(curve([[24, 40], [21, 20], [32, 5], [46, 9], [50, 9], [64, 5], [75, 20], [72, 40], [66, 26], [50, 15], [46, 15], [30, 26]]), hair, { tone: 0.6, detail: strands });
  if (laurel) for (let i = 0; i < 9; i += 1) { const t = i / 4 - 1; p.paint(ellipse(48 + t * 22, 15 + t * t * 9, 4, 2.2, t * 50), A, { tone: 0.8 }); }
};
// 돌돌 만 머리와 진주
const ringlets = (hair, gem = W) => (p) => {
  for (const side of [-1, 1]) for (const [x, y, w] of [[20, 74, 4.4], [27, 70, 4.6]]) {
    p.paint(limb(48 + side * (x - 1), 26, w, 48 + side * (x + 1), y, w * 0.8), hair, { tone: side < 0 ? 0.6 : 0.3, detail: strands });
    for (let i = 0; i < 5; i += 1) p.paint(limb(48 + side * (x - 4), 36 + i * 8, 0.8, 48 + side * (x + 4), 33 + i * 8, 0.8), hair, { tone: -1, edge: false }).paint(limb(48 + side * (x - 3), 39 + i * 8, 0.8, 48 + side * (x + 3), 36.4 + i * 8, 0.8), hair, { tone: 1.6, edge: false });
  }
  p.paint(curve([[25, 38], [23, 18], [35, 5], [61, 5], [73, 18], [71, 38], [64, 24], [50, 18], [34, 24]]), hair, { tone: 0.6, detail: strands });
  for (let i = 0; i < 7; i += 1) { const t = i / 3 - 1; p.paint(ellipse(48 + t * 19, 11 + t * t * 7, 1.8, 1.8), gem, { tone: 1.2 }); }
};
const diadem = (p) => p.paint(shape([[36, 8], [33, -5], [42, 1], [48, -9], [54, 1], [63, -5], [60, 8]], { round: 0.1 }), B, { tone: 1.2 }).paint(ellipse(48, 3, 2.2, 2.2), R, { tone: 1.4 });
const matron = (cloth) => (p) => { p.paint(curve([[18, 74], [18, 30], [28, 9], [48, 3], [68, 9], [78, 30], [78, 74], [70, 56], [68, 34], [60, 24], [48, 22], [36, 24], [28, 34], [26, 56]]), cloth, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.5 + y * 0.4) % 7 === 0 ? -0.8 : 0.2) }); };
const biretta = (cloth, hair) => (p) => { hairs(hair)(p); p.paint(shape([[27, 23], [30, 5], [66, 5], [69, 23], [48, 19]], { round: 0.2 }), cloth, { tone: 0.6 }).paint(shape([[28, 7], [48, -4], [68, 7], [48, 11]], { round: 0.2 }), cloth, { tone: 1.1 }).paint(ellipse(48, 0, 3, 2.4), cloth, { tone: 1.4 }); };
const hood = (cloth) => (p) => p.paint(curve([[14, 88], [17, 36], [26, 12], [48, 0], [70, 12], [79, 36], [82, 88], [71, 66], [71, 40], [62, 24], [48, 19], [34, 24], [25, 40], [25, 66]]), cloth, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.7 : 0.1) });
const tousled = (hair) => (p) => p.paint(curve([[24, 38], [20, 24], [27, 15], [28, 7], [38, 9], [44, 2], [52, 8], [61, 3], [65, 12], [74, 15], [73, 25], [75, 38], [68, 28], [58, 24], [50, 28], [42, 22], [34, 30]]), hair, { tone: 0.5, detail: strands });
const queue = (p) => { scalplock(p); p.paint(limb(22, 40, 2.4, 14, 84, 2.8), H, { tone: 0.6, detail: strands }).paint(limb(74, 40, 2.4, 82, 84, 2.8), H, { tone: 0.4, detail: strands }); for (const x of [14, 82]) p.paint(ellipse(x, 86, 3, 3), R, { tone: 0.8 }); };

// ---- 입은 것
// 매듭 단추를 단 폴란드 귀족의 겉옷과 털 깃
const kontusz = (cloth, under = Y, collar = null) => (p) => {
  p.paint(curve([[6, 104], [12, 85], [32, 74], [64, 74], [84, 85], [90, 104]]), cloth, { tone: 0.3 }).paint(curve([[40, 76], [56, 76], [58, 104], [38, 104]]), under, { tone: 0.5 });
  for (const y of [82, 88, 94, 100]) p.paint(limb(43, y, 1, 53, y, 1), B, { tone: 1.2 });
  if (collar) p.paint(curve([[24, 80], [36, 71], [46, 78], [42, 92], [34, 98], [30, 88], [16, 92]]), collar, { tone: 0.5, detail: curl }).paint(curve([[72, 80], [60, 71], [50, 78], [54, 92], [62, 98], [66, 88], [80, 92]]), collar, { tone: 0.2, detail: curl });
};
const sheepskin = (cloth) => (p) => { p.paint(curve([[6, 104], [12, 85], [32, 74], [64, 74], [84, 85], [90, 104]]), cloth, { tone: 0.3 }); p.paint(curve([[20, 82], [38, 73], [50, 86], [56, 104], [42, 104], [34, 90]]), C, { tone: 0.5, detail: curl }); };
const cravat = (p) => p.paint(curve([[38, 73], [48, 79], [58, 73], [58, 82], [53, 84], [56, 98], [48, 95], [40, 98], [43, 84], [38, 82]]), W, { tone: 0.8, detail: (x, y) => (y > 90 && Math.floor(x) % 3 === 0 ? -1.2 : 0.2) });
const general = (metal, sash) => both(cuirass(metal, sash, false), cravat);
const soutane = (cloth) => both(habit(cloth), (p) => p.paint(curve([[39, 75], [48, 83], [57, 75], [54, 72], [42, 72]]), W, { tone: 0.9 }));
const pectoral = (p) => p.paint(limb(48, 86, 1.7, 48, 100, 1.7), Y, { tone: 1.1 }).paint(limb(43, 91, 1.7, 53, 91, 1.7), Y, { tone: 1.1 });

// ---- 손에 든 것
const sabre = (p) => p.paint(curve([[8, 2], [13, 24], [14, 50], [24, 82], [19, 86], [9, 56], [6, 26]]), E, { tone: 1 }).paint(limb(13, 80, 1.6, 30, 84, 1.6), B, { tone: 1.1 }).paint(limb(22, 84, 2.6, 27, 98, 2.8), H, { tone: 0.6 });
const flail = (p) => p.paint(limb(16, 14, 2, 24, 104, 2.4), L, { tone: 0.7 }).paint(limb(15, 14, 1, 8, 20, 1), I, { tone: 0.6 }).paint(limb(8, 21, 3, 5, 56, 3.4), L, { tone: 0.3 });
const ram = (p) => p.paint(limb(16, 8, 1.9, 26, 104, 2.1), L, { tone: 0.7 }).paint(ellipse(15.6, 7, 6, 7.4), C, { tone: 0.6, detail: curl }); // 대포를 닦는 털방망이
const daggers = (p) => { for (const [x, t] of [[7, 0], [20, 2]]) p.paint(shape([[x, 18 + t], [x + 4, 54 + t], [x - 4, 54 + t]], { round: 0.1 }), E, { tone: 1.2 }).paint(limb(x - 6, 55 + t, 1.8, x + 6, 55 + t, 1.8), B, { tone: 1 }).paint(limb(x, 57 + t, 2.2, x + 1, 68 + t, 2.4), H, { tone: 0.6 }); p.paint(ellipse(14, 71, 11, 6), F, { tone: 0.5 }); };
const telescope = (p) => p.paint(limb(6, 40, 4, 26, 92, 5.4), B, { tone: 0.7 }).paint(limb(10, 50, 4.8, 11, 53, 4.8), B, { tone: 1.3 }).paint(limb(18, 71, 5.4, 19.4, 74.6, 5.4), B, { tone: 1.3 }).paint(ellipse(5, 38, 4.2, 2.4, -24), Q, { tone: 1.2 });
const letter = (p) => { p.paint(shape([[1, 44], [21, 38], [25, 70], [5, 76]], { round: 0.1 }), C, { tone: 0.9 }); for (let i = 0; i < 4; i += 1) p.paint(limb(6 + i * 0.8, 50 + i * 5, 0.6, 19 + i * 0.6, 46 + i * 5, 0.6), I, { tone: -0.4 }); p.paint(ellipse(15, 69, 2.8, 2.8), R, { tone: 0.8 }); };
const buckler = (p) => p.paint(ellipse(13, 68, 16, 23), Z, { tone: 0.4 }).paint(ellipse(13, 68, 12, 18), B, { tone: 0.7 }).paint(ellipse(13, 68, 9.6, 15), Z, { tone: 0.7 }).paint(ellipse(13, 68, 4, 5), B, { tone: 1.2 });
const cup = (p) => p.paint(curve([[3, 58], [23, 58], [21, 70], [13, 75], [6, 70]]), W, { tone: 0.8 }).paint(ellipse(13, 58, 10, 2.8), U, { tone: -0.4 }).paint(ellipse(13, 76, 10, 2.6), B, { tone: 1 }).paint(curve([[8, 52], [5, 45], [10, 39], [8, 33], [12, 39], [8, 46]]), V, { tone: 1, edge: false }).paint(curve([[17, 52], [14, 44], [19, 37], [16, 30], [21, 37], [17, 45]]), V, { tone: 1, edge: false });
const bull = (p) => { p.paint(limb(18, 2, 1.8, 24, 104, 2), L, { tone: 0.6 }).paint(shape([[2, 12], [36, 8], [38, 48], [6, 52]], { round: 0.1 }), R, { tone: 0.4 }); p.paint(curve([[14, 26], [20, 23], [27, 25], [25, 36], [21, 42], [17, 37]]), Y, { tone: 0.9 }); for (const s of [-1, 1]) p.paint(curve([[20.5 + s * 5, 26], [20.5 + s * 11, 23], [20.5 + s * 11, 15], [20.5 + s * 8.4, 20]]), Y, { tone: 1 }); };

const noble = (o) => person({ skin: F, mouth: 'calm', hair: H, lip: 9, under: sabre, ...o });
const tatar = (o) => person({ skin: T, frame: [23, 72, 13], open: 3, thick: 3, nose: 11, beard: 2, hair: K, lip: 5, under: bow, ...o });
const cossack = (o) => person({ skin: T, frame: [22, 74, 13], thick: 4, nose: 12, hair: H, lip: 12, under: sabre, ...o });
const turk = (o) => person({ skin: T, frame: [22, 75, 13], thick: 4, nose: 14, beard: 9, hair: K, lip: 7, under: scimitar, ...o });

export const SOBIESKI = {
  // ---- 왕과 폴란드 사람들
  sobieski: person({ skin: F, frame: [25, 76, 16], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 14, hair: H, lip: 13, under: both(wings, sabre), wear: leopard(E, Q), hat: kuczma(Z, U, W) }),
  marekSO: noble({ frame: [21, 73, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, lip: 6, wear: cuirass(E, Z, false), hat: scalplock }),
  czarnieckiSO: noble({ frame: [22, 76, 13], brow: 1.8, thick: 5, nose: 15, beard: 16, hair: V, lip: 9, under: mace, wear: leopard(I, R), hat: kuczma(R, H, X), over: both(wrinkles, scarred(60, 50)) }),
  polanowskiSO: noble({ frame: [21, 74, 12], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 13, lip: 11, under: both(wings, spear), wear: leopard(E, Z), hat: lobster(E, B) }),
  jablonSO: noble({ frame: [23, 75, 14], brow: 0.8, open: 4, thick: 4, nose: 14, hair: L, lip: 12, under: both(wings, mace), wear: leopard(E, N), hat: scalplock }),
  orchowskiSO: noble({ frame: [19, 74, 10], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 13, lip: 5, under: book, wear: fur(N, U), hat: skullcap(K), ...grey }),
  chaplainSO: person({ skin: F, frame: [22, 74, 13], brow: -0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 4, hair: L, lip: 4, under: vial, wear: both(soutane(K), pectoral), hat: biretta(K, L) }),
  wilczkowskiSO: noble({ frame: [24, 75, 15], brow: 1.4, open: 4, thick: 4, nose: 13, hair: G, lip: 11, under: both(wings, spear), wear: leopard(I, Z), hat: chichak({ metal: I, trim: B, plume: W }) }),
  potockiSO: noble({ frame: [22, 76, 13], brow: 0.6, open: 3, thick: 4, nose: 15, beard: 6, hair: V, lip: 9, under: mace, wear: kontusz(A, C, U), hat: kuczma(A, X, W), over: wrinkles }),
  dragonSO: person({ skin: F, frame: [20, 71, 11], brow: 0.4, open: 6, thick: 3, mouth: 'smile', nose: 11, hair: Y, lip: 3, under: musket, wear: buff(Z), hat: cavalier(O2, Z, Y, { long: false }) }),
  katskiSO: noble({ frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 14, lip: 10, under: ram, wear: cuirass(I, B, false), hat: cap(L, U), over(p) { p.dot(K, 1, 33, 57, 5, 2).dot(K, 1, 60, 60, 4, 2); } }),
  clerkSO: noble({ frame: [18, 74, 9], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 15, chin: 4, lip: 5, under: quill, wear: kontusz(INK.pompey, C), hat: cap(INK.pompey, H) }),
  peasantSO: person({ skin: T, frame: [25, 74, 17], brow: -0.2, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 6, hair: L, lip: 8, under: flail, wear: peasant(C, R), hat: shaggy(O2, X) }),
  bidzinskiSO: noble({ frame: [21, 75, 12], brow: 1.6, open: 3, thick: 4, nose: 14, lip: 10, wear: mirror(Z), hat: chichak({ metal: E, trim: R, plume: X }), over: scarred(36, 52) }),
  sieniawSO: noble({ frame: [22, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 13, hair: G, lip: 9, under: both(wings, sabre), wear: leopard(E, Y), hat: kuczma(Y, U, W) }),
  ruszczycSO: noble({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 3, thick: 3, nose: 14, lip: 9, under: bow, wear: dolman(INK.lu, X), hat: cap(INK.lu, X) }),
  dymitrSO: noble({ frame: [22, 75, 12], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 15, hair: K, lip: 8, under: mace, wear: kontusz(N, R, U), hat: kuczma(N, K, W, Q) }),
  lubomSO: noble({ frame: [21, 73, 12], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 13, hair: L, lip: 6, under: spear, wear: leopard(E, R), hat: lobster(E, R, W) }),
  radziwSO: noble({ frame: [24, 75, 15], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: L, lip: 7, under: mace, wear: kontusz(R, Y, X), hat: flowing2(L) }),
  pacSO: noble({ frame: [23, 76, 14], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 5, hair: K, lip: 10, under: baton, wear: both(cuirass(K, A, false), lace), hat: scalplock, over: wrinkles }),
  jonasSO: person({ skin: F, frame: [20, 75, 10], brow: -0.8, open: 4, thick: 3, mouth: 'smile', nose: 16, beard: 20, lip: 5, under: vial, wear: fur(K, U), hat: shaggy(K, U), ...grey }),
  dupontSO: person({ skin: F, frame: [20, 74, 10], brow: 1, open: 4, thick: 2, mouth: 'smile', nose: 15, chin: 3, hair: H, lip: 4, under: ram, wear: both(doublet(INK.france, B), cravat), hat: both(wig(H), (p) => cavalier(K, W, null)(p)) }),
  jakubSO: person({ skin: F, frame: [19, 71, 9], brow: 0.2, open: 6, thick: 2, nose: 13, hair: H, under: rapier, wear: general(E, Z), hat: flowing2(H) }),
  matczSO: noble({ frame: [24, 75, 15], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 13, lip: 11, under: buckler, wear: cuirass(E, Z, false), hat: kuczma(INK.sui, U, W) }),
  kalmukSO: person({ skin: T, frame: [23, 70, 14], brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 9, hair: K, under: bow, wear: sheepskin(Q), hat: both(queue, cap(Y, X)) }),

  // ---- 코사크
  sirkoSO: cossack({ frame: [23, 75, 14], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 13, hair: V, lip: 16, wear: kontusz(R, W, X), hat: oseledets(V), over: scarred(35, 52) }),
  hanenkoSO: cossack({ frame: [22, 74, 12], brow: 0.6, thick: 3, mouth: 'smile', lip: 10, under: mace, wear: kontusz(INK.xia, C, U), hat: papakha(INK.xia, U, true) }),
  bohdanSO: cossack({ skin: F, frame: [24, 76, 15], brow: 1.4, open: 4, nose: 15, hair: H, lip: 14, under: mace, wear: kontusz(R, Y, U), hat: papakha(R, U, true), over: wrinkles }),
  bohunSO: cossack({ frame: [20, 73, 11], brow: 1.8, open: 5, mouth: 'smile', nose: 13, hair: K, lip: 11, wear: kontusz(O, R), hat: papakha(R, K) }),
  jurijSO: cossack({ skin: F, frame: [18, 71, 8], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 12, lip: 3, under: mace, wear: kontusz(N, C, X), hat: papakha(N, U, true) }),
  tsetsuraSO: cossack({ frame: [24, 74, 15], brow: 0.8, open: 3, mouth: 'smile', nose: 12, hair: G, lip: 12, under: musket, wear: kontusz(A, C), hat: papakha(A, K) }),
  doroshSO: cossack({ skin: F, frame: [22, 75, 12], brow: 1.2, open: 4, nose: 14, beard: 3, lip: 13, under: pistol, wear: kontusz(O, Y, U), hat: papakha(O, U, true) }),
  hryhorSO: cossack({ frame: [21, 73, 12], brow: 1.6, open: 5, mouth: 'shout', nose: 13, lip: 10, under: musket, wear: kontusz(O, C), hat: papakha(Y, K) }),
  bernataSO: cossack({ frame: [23, 74, 15], brow: 0.8, open: 4, mouth: 'frown', nose: 11, hair: L, lip: 12, wear: kontusz(L, O), hat: oseledets(H) }),

  // ---- 빈을 구하러 온 사람들
  lorraineSO: person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 3, nose: 17, chin: 2, hair: L, lip: 3, under: baton, wear: general(K, J), hat: wig(L), over: scarred(60, 50) }),
  waldeckSO: person({ skin: F, frame: [23, 76, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 14, chin: 3, hair: V, lip: 5, under: baton, wear: general(I, A), hat: wig(V), over: wrinkles }),
  maxEmSO: person({ skin: F, frame: [20, 72, 10], brow: 1, open: 6, thick: 3, mouth: 'smile', nose: 13, hair: K, lip: 3, under: rapier, wear: general(E, Q), hat: both(wig(K), (p) => cavalier(Q, W, null)(p)) }),
  starhemSO: person({ skin: F, frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, chin: 6, hair: H, lip: 6, under: rapier, wear: general(I, R), hat: wig(H), over: (p) => p.paint(limb(24, 27, 3.4, 71, 22, 3.4), W, { tone: 0.6 }).paint(ellipse(59, 23, 3, 2.4), R, { tone: 0.8 }) }),

  // ---- 크림 칸국
  islamSO: tatar({ frame: [22, 75, 12], brow: 1.4, nose: 13, beard: 12, lip: 6, under: scimitar, wear: kaftan(W, B, X), hat: kalpak(M, X, R) }),
  kerimSO: tatar({ brow: 1, open: 4, mouth: 'smile', beard: 5, wear: kaftan(M, B, X), hat: chichak({ metal: E, trim: B, plume: M }) }),
  czambulSO: tatar({ frame: [25, 73, 16], brow: 2, thick: 5, mouth: 'shout', lip: 8, wear: sheepskin(L), hat: kalpak(L, X) }),
  tohtarSO: tatar({ frame: [22, 74, 13], brow: 1.6, thick: 4, beard: 10, hair: V, lip: 9, under: spear, wear: mirror(M), hat: chichak({ metal: I, trim: R, plume: X }), over: both(wrinkles, scarred(59, 50)) }),
  jambetSO: tatar({ frame: [21, 72, 11], brow: 1.8, mouth: 'smile', beard: 1, lip: 7, under: scimitar, wear: sheepskin(R), hat: kalpak(R, K) }),
  nuradynSO: tatar({ frame: [22, 73, 12], brow: 2, open: 4, thick: 4, mouth: 'smile', beard: 4, lip: 8, wear: kaftan(INK.sui, Y, U), hat: kalpak(INK.sui, U, Q) }),
  hadjiSO: tatar({ frame: [19, 70, 9], brow: 0.6, open: 5, thick: 2, mouth: 'smile', beard: null, lip: 2, wear: sheepskin(Q), hat: kalpak(Q, W) }),
  adilSO: tatar({ frame: [24, 74, 15], brow: 0.8, beard: 8, lip: 6, under: axe, wear: kaftan(A, B, X), hat: kalpak(A, X) }),
  selimSO: tatar({ frame: [20, 75, 10], brow: 0.2, open: 4, nose: 14, beard: 14, hair: V, lip: 5, under: scimitar, wear: kaftan(M, Y, W), hat: kavuk({ cloth: W, cap: M, gem: R, plume: K }), over: wrinkles }),
  bujukSO: tatar({ frame: [25, 73, 17], brow: 1.6, thick: 5, mouth: 'shout', beard: 6, lip: 9, under: spear, wear: sheepskin(U), hat: kalpak(D, K) }),
  pererSO: tatar({ frame: [22, 72, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', beard: 2, lip: 5, wear: mirror(R), hat: chichak({ metal: E, trim: M, plume: W }) }),

  // ---- 오스만
  husseinSO: turk({ frame: [23, 76, 14], brow: 1.4, open: 4, mouth: 'frown', beard: 16, hair: V, wear: kaftan(A, B, X), hat: kavuk({ cap: A, gem: R }), over: wrinkles }),
  sulejmanSO: turk({ brow: 2, open: 5, mouth: 'shout', beard: 5, lip: 11, wear: mirror(S), hat: chichak({ metal: E, trim: B, plume: S }) }),
  barSO: turk({ frame: [25, 75, 16], brow: 1.2, open: 3, beard: 8, under: halberd, wear: kaftan(U, B), hat: bork({ felt: R, band: B }) }),
  shishmanSO: turk({ frame: [28, 77, 21], brow: 0.8, open: 3, thick: 5, mouth: 'frown', nose: 12, beard: 10, wear: kaftan(INK.pompey, Y, X), hat: kavuk({ cap: INK.pompey, gem: A }) }),
  szejtanSO: turk({ skin: U, frame: [19, 76, 9], brow: 2.4, open: 4, mouth: 'smile', nose: 16, beard: 18, lip: 9, wear: kaftan(K, R, S), hat: kavuk({ cap: K, gem: R, plume: K }) }),
  mehmedSO: turk({ frame: [23, 75, 14], brow: 1.8, open: 4, beard: 9, lip: 10, under: axe, wear: mirror(K), hat: kavuk({ cap: S, gem: Q }), over: scarred(35, 50) }),
  karaSO: turk({ skin: U, frame: [22, 76, 12], brow: 1.4, open: 4, mouth: 'frown', nose: 15, beard: 14, lip: 6, under: cup, wear: kaftan(S, Y, U), hat: kavuk({ cap: S, gem: A, plume: W }) }),
  budaSO: turk({ frame: [21, 76, 11], brow: -0.4, open: 3, beard: 20, hair: W, under: spear, wear: kaftan(Q, B, X), hat: kavuk({ cap: Q }), over: wrinkles }),
  granSO: turk({ frame: [24, 75, 15], brow: 1.2, open: 4, beard: 7, hair: L, under: musket, wear: kaftan(D, R), hat: bork({ band: Y, plume: W }) }),
  szecsenSO: turk({ frame: [20, 74, 10], brow: -1.2, open: 6, thick: 3, mouth: 'frown', nose: 14, beard: 8, hair: V, wear: kaftan(INK.sea, C, X), hat: kavuk({ cap: INK.sea }), over: (p) => { wrinkles(p, null, T); for (const [x, y] of [[30, 34], [67, 40], [69, 52]]) p.paint(ellipse(x, y, 1.6, 2.4), Q, { tone: 1.6 }); } }),
  jazSO: turk({ frame: [23, 74, 15], brow: 1.8, open: 4, mouth: 'shout', beard: null, lip: 14, under: musket, wear: kaftan(R, C), hat: bork({ plume: X }) }),
  cantemirSO: person({ skin: F, frame: [22, 75, 13], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 9, hair: V, lip: 7, under: mace, wear: kaftan(INK.sui, B, U), hat: cap(INK.sui, U), over: wrinkles }),

  // ---- 스웨덴과 브란덴부르크, 러시아
  karlXSO: person({ skin: F, frame: [27, 76, 19], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: K, lip: 4, under: baton, wear: steel(E, P), hat: flowing2(K) }),
  electorSO: person({ skin: F, frame: [22, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 18, hair: L, lip: 5, under: rapier, wear: steel(K, W), hat: cavalier(K, W, L) }),
  sheremSO: person({ skin: F, frame: [25, 77, 16], brow: 1.4, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 24, hair: L, lip: 7, under: mace, wear: fur(INK.muscovy, U), hat: shaggy(INK.muscovy, U) }),

  // ---- 이야기의 사람들
  teofilaSO: person({ skin: F, frame: [21, 75, 11], brow: 1, open: 4, thick: 2, nose: 13, lash: true, under: buckler, wear: fur(K, U), hat: matron(W), over: wrinkles }),
  jakubFatherSO: noble({ frame: [24, 76, 15], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 12, hair: V, lip: 9, under: book, wear: kontusz(Z, C, U), hat: scalplock, over: wrinkles }),
  condeSO: person({ skin: F, frame: [18, 75, 8], brow: 1.4, open: 6, thick: 2, mouth: 'smile', nose: 19, chin: 2, hair: H, lip: 3, under: rapier, wear: steel(E, W), hat: flowing2(H) }),
  kazimirSO: person({ skin: F, frame: [20, 77, 9], brow: -0.4, open: 3, thick: 3, mouth: 'frown', nose: 16, chin: 3, hair: K, lip: 7, wear: both(ermine(K), lace), hat: wig(K), over: wrinkles }),
  michalSO: person({ skin: F, frame: [25, 75, 17], brow: -1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, hair: K, lip: 4, wear: both(ermine(Z), cravat), hat: both(wig(K), diadem) }),
  marysienkaSO: person({ skin: F, frame: [20, 72, 10], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 12, lash: true, under: letter, wear: bodice(Q, B), hat: both(ringlets(K), diadem) }),
  childSO: person({ skin: F, frame: [22, 68, 13], brow: -1, open: 7, thick: 2, mouth: 'calm', nose: 9, wear: peasant(O2, L), hat: tousled(L), over(p) { p.dot(K, 1, 33, 57, 6, 2).dot(K, 1, 59, 53, 5, 2).dot(K, 1, 44, 40, 4, 2); } }),
  petriSO: person({ skin: T, frame: [22, 75, 13], brow: 0.4, open: 4, thick: 4, nose: 14, beard: 13, hair: K, lip: 7, under: bull, wear: fur(R, U), hat: cap(R, U) }),
  chrzanowskiSO: noble({ frame: [23, 75, 14], brow: -0.4, open: 5, thick: 4, mouth: 'shout', nose: 13, hair: L, lip: 12, under: halberd, wear: cuirass(I, Z, false), hat: hairs(L), over: scarred(36, 50) }),
  annaSO: person({ skin: F, frame: [21, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'frown', nose: 12, lash: true, under: daggers, wear: bodice(Z, W), hat: matron(C) }),
  heveliusSO: person({ skin: F, frame: [21, 75, 11], brow: 0, open: 5, thick: 3, mouth: 'smile', nose: 14, chin: 6, lip: 5, under: telescope, wear: both(fur(K, X), lace), hat: flowing2(W), ...white }),
  marcoSO: person({ skin: T, frame: [18, 76, 8], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 15, beard: 26, hair: V, lip: 6, under: cross0, wear: habit(L), hat: hood(L), over: wrinkles }),
  koloniczSO: person({ skin: F, frame: [24, 75, 15], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 6, hair: V, lip: 5, wear: both(soutane(INK.pompey), pectoral), hat: both(hairs(V), skullcap(INK.pompey)), over: wrinkles }),
  leopoldSO: person({ skin: F, frame: [18, 80, 9], brow: -0.2, open: 3, thick: 2, mouth: 'frown', nose: 16, chin: 3, hair: H, lip: 4, wear: both(ermine(R), lace), hat: wig(H, true) }),
  christinaSO: person({ skin: F, frame: [25, 75, 15], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 16, under: quill, wear: both(doublet(K, B), cravat), hat: flowing2(V), over: wrinkles }),
  zaluskiSO: person({ skin: F, frame: [22, 75, 12], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 5, hair: H, lip: 5, under: quill, wear: both(soutane(INK.pompey), pectoral), hat: biretta(INK.pompey, H) }),
  votaSO: person({ skin: T, frame: [20, 74, 10], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 16, hair: V, lip: 3, under: book, wear: soutane(K), hat: both(bald(V), skullcap(K)), over: wrinkles }),
};
