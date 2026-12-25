import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, both, patch, trumpet } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { axe, beavers, bodice, bowls, fur, habit, kettles, quill } from './portraits-jeanne.js';
import { book, crowned, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { chichak, cuirass, dolman, halberd, kaftan, mace, morion, musket, suveg, vial } from './portraits-suleiman.js';
import { strands } from './portrait-parts.js';

// 구스타브 아돌프 편의 인물. 왕의 금빛 머리와 뾰족한 황갈색 수염은 네덜란드 사신의 글을, 틸리의 흰 수염과 붉은 깃 모자, 막시밀리안의 긴 턱,
// 옥센셰르나의 넓은 수염은 남은 그림을 따랐다. 그 밖의 생김새는 모두 게임용 각색이다.

const { pale: F, tan: T, skin: N, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X, bamboo: M, vasa: P } = INK;
const white = { hair: W, over: wrinkles };
const grey = { hair: V, over: wrinkles };
const plume = (x, y) => (Math.floor(x * 0.7 + y * 1.2) % 5 === 0 ? -1 : 0.3);

// ---- 머리에 쓴 것
// 어깨까지 물결치는 머리
const flowing = (hair) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 24], [48 + side * 27, 36], [48 + side * 27, 56], [48 + side * 30, 72], [48 + side * 22, 78], [48 + side * 19, 62], [48 + side * 20, 42]]), hair, { tone: side < 0 ? 0.6 : 0.3, detail: strands }); };
// 한쪽 챙을 접고 타조 깃을 늘어뜨린 넓은 펠트 모자
export const cavalier = (felt, feather, hair, { long = true, band = B } = {}) => (p) => {
  if (hair) (long ? flowing(hair) : bowls(hair))(p);
  p.paint(curve([[29, 26], [30, 10], [38, 2], [58, 1], [67, 9], [68, 25], [48, 22]]), felt, { tone: 0.4 });
  p.paint(curve([[8, 32], [14, 23], [32, 19], [62, 17], [80, 12], [92, 14], [88, 24], [68, 28], [44, 29], [24, 34]]), felt, { tone: 0.8 }).paint(limb(30, 20, 1.9, 67, 17, 1.9), band, { tone: 0.8 });
  if (feather) p.paint(curve([[66, 18], [56, 6], [38, 1], [20, 5], [8, 17], [3, 32], [10, 42], [13, 29], [22, 18], [38, 13], [54, 17]]), feather, { tone: 0.8, detail: plume });
};
// 목덜미에 가재 꼬리 같은 덮개가 달리고 콧대를 세운 기병 투구
export const lobster = (metal, trim = B, feather = null) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 24], [48 + side * 27, 40], [48 + side * 24, 60], [48 + side * 18, 62], [48 + side * 19, 40]]), metal, { tone: side < 0 ? 0.4 : 0.1, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.2 : 0.2) });
  if (feather) p.paint(curve([[48, 6], [36, -4], [18, -2], [6, 10], [4, 26], [14, 17], [28, 10], [44, 12]]), feather, { tone: 0.8, detail: plume });
  p.paint(curve([[24, 34], [25, 18], [36, 6], [48, 2], [60, 6], [71, 18], [72, 34], [48, 28]]), metal, { tone: 0.7, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.2) });
  p.paint(curve([[20, 33], [34, 26], [48, 24], [62, 26], [76, 33], [62, 33], [48, 30], [34, 33]]), metal, { tone: 1.1 }).paint(limb(48, 18, 1.5, 48, 47, 1.3), metal, { tone: 1.3 }).paint(ellipse(48, 17, 2.6, 2.6), trim, { tone: 1 });
};
// 이마 위로 부풀린 뒤 진주를 드리운 머리
const curls = (hair, pearl = W) => (p) => {
  for (const side of [-1, 1]) for (let i = 0; i < 5; i += 1) p.paint(ellipse(48 + side * (24 + (i % 2) * 2), 30 + i * 7, 6, 5.4), hair, { tone: 0.7 - i * 0.1, detail: strands });
  p.paint(curve([[25, 36], [24, 18], [36, 6], [60, 6], [72, 18], [71, 36], [62, 25], [48, 21], [34, 25]]), hair, { tone: 0.6, detail: strands });
  if (pearl) for (let i = 0; i <= 7; i += 1) { const t = i / 3.5 - 1; p.paint(ellipse(48 + t * 19, 14 + t * t * 6, 1.8, 1.8), pearl, { tone: 1.2 }); }
};
const crown = (hair) => (p, team) => { flowing(hair)(p); crowned(hair, R)(p, team); };
// 뒤로 빗어 어깨로 넘긴 머리
export const flowing2 = (hair) => (p) => { flowing(hair)(p); p.paint(curve([[24, 38], [23, 18], [36, 6], [60, 6], [73, 18], [72, 38], [66, 26], [50, 20], [42, 22], [30, 28]]), hair, { tone: 0.6, detail: strands }); };
// 짧게 깎아 이마를 드러낸 머리
const shorn = (hair) => (p) => p.paint(curve([[26, 36], [26, 20], [38, 9], [58, 9], [70, 20], [70, 36], [66, 26], [56, 19], [48, 23], [40, 19], [31, 26]]), hair, { tone: 0.5, detail: strands });
// 이마가 벗겨져 한 움큼만 앞으로 빗은 머리
const tuftbald = (p) => { bald(V)(p); p.paint(curve([[36, 20], [42, 12], [56, 12], [62, 19], [54, 25], [44, 26]]), V, { tone: 0.8, detail: strands }); };
// 정수리에 한 줌만 남긴 폴란드 귀족의 머리
export const scalplock = (p) => p.paint(curve([[36, 20], [38, 8], [50, 3], [62, 9], [60, 19], [52, 14], [44, 15]]), H, { tone: 0.6, detail: strands });
const nightcap = (p) => p.paint(curve([[25, 33], [27, 15], [40, 6], [58, 4], [74, 12], [84, 28], [80, 40], [74, 30], [66, 22], [70, 33], [48, 26]]), C, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.4) % 7 === 0 ? -0.9 : 0.2) }).paint(ellipse(80, 42, 4, 4), INK.oldenburg, { tone: 0.9 });
// 목을 두르는 작은 주름깃
const ruffles = (p) => { for (let i = 0; i < 13; i += 1) { const t = i / 6 - 1; p.paint(ellipse(48 + t * 24, 82 - t * t * 7, 3.4, 4.6, t * 40), W, { tone: i % 2 ? 0.9 : 0.5 }); } };
const widowed = (p) => { p.paint(curve([[14, 92], [15, 40], [24, 14], [48, 3], [72, 14], [81, 40], [82, 92], [70, 80], [70, 44], [62, 26], [48, 30], [34, 26], [26, 44], [26, 80]]), K, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) }); p.paint(curve([[27, 38], [34, 25], [48, 31], [62, 25], [69, 38], [60, 30], [48, 36], [36, 30]]), W, { tone: 0.8 }); };
const biretta = (p) => { bowls(V)(p); p.paint(shape([[25, 24], [28, 6], [68, 6], [71, 24], [48, 20]], { round: 0.2 }), K, { tone: 0.6 }).paint(shape([[26, 8], [48, -3], [70, 8], [48, 12]], { round: 0.2 }), K, { tone: 1.1 }).paint(ellipse(48, 1, 3, 2.4), K, { tone: 1.4 }); };
// 왼쪽 어깨로 늘인 크리스티안 4세의 땋은 머리
const braid = (p) => { for (let i = 0; i < 6; i += 1) p.paint(ellipse(74 + i * 0.8, 50 + i * 7, 4.4 - i * 0.3, 4.4), L, { tone: 0.7 - i * 0.06, detail: strands }); p.paint(ellipse(78, 92, 3.4, 3), INK.oldenburg, { tone: 1 }); };

// 털로 단을 두른 뾰족한 러시아 모자
const kolpak = (cloth, trim = X) => (p) => {
  p.paint(curve([[28, 26], [34, 8], [44, -5], [54, -7], [62, 8], [69, 26], [48, 20]]), cloth, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[21, 34], [22, 22], [36, 17], [48, 16], [60, 17], [74, 22], [75, 34], [60, 28], [48, 27], [36, 28]]), trim, { tone: 0.6, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4) });
};
// 날개 단 후사르. 등 뒤로 솟은 독수리 깃
export const wings = (p) => { for (const side of [-1, 1]) for (let i = 0; i < 7; i += 1) p.paint(curve([[48 + side * (30 + i * 0.6), 86 - i * 12], [48 + side * (40 + i * 0.4), 80 - i * 12], [48 + side * (45 - i * 0.8), 68 - i * 12], [48 + side * (36 - i * 0.4), 74 - i * 12]]), i % 2 ? W : C, { tone: side < 0 ? 0.7 : 0.3, detail: plume }); };
export const skullcap = (cloth) => (p) => p.paint(curve([[25, 33], [27, 16], [40, 7], [56, 7], [69, 16], [71, 33], [60, 25], [48, 23], [36, 25]]), cloth, { tone: 0.5 });
export const cap = (cloth, brim = X) => (p) => p.paint(curve([[25, 28], [28, 11], [42, 4], [57, 5], [68, 13], [71, 27], [48, 21]]), cloth, { tone: 0.5 }).paint(curve([[21, 33], [24, 23], [48, 18], [72, 23], [75, 33], [62, 29], [48, 27], [34, 29]]), brim, { tone: 0.5, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4) });
const kerchief = (cloth) => (p) => p.paint(curve([[20, 60], [18, 32], [28, 12], [48, 5], [68, 12], [78, 32], [76, 60], [70, 42], [62, 28], [48, 24], [34, 28], [26, 42]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.35) % 8 === 0 ? -1 : 0.2) });

// ---- 입은 것
// 어깨로 눕힌 레이스 깃
export const lace = (p) => p.paint(curve([[26, 78], [34, 71], [44, 76], [48, 82], [52, 76], [62, 71], [70, 78], [76, 88], [62, 91], [50, 87], [48, 90], [46, 87], [34, 91], [20, 88]]), W, { tone: 0.7, detail: (x, y) => (y > 84 && Math.floor(x) % 4 === 0 ? -1.2 : 0.2) });
// 두꺼운 물소 가죽 겉옷에 어깨띠
export const buff = (sash, collar = true, leather = D) => (p) => {
  p.paint(curve([[6, 104], [12, 84], [32, 73], [64, 73], [84, 84], [90, 104]]), leather, { tone: 0.2 }).paint(limb(48, 80, 0.9, 48, 104, 0.9), L, { tone: -0.2 });
  for (const y of [90, 97]) p.paint(limb(44, y, 1, 52, y, 1), B, { tone: 1.1 });
  if (sash) p.paint(curve([[24, 77], [35, 74], [74, 98], [70, 106], [56, 104]]), sash, { tone: 0.6, detail: (x, y) => (Math.floor(y - x * 0.6 + 80) % 6 === 0 ? -0.9 : 0.2) });
  if (collar) lace(p);
};
export const steel = (metal, sash) => both(cuirass(metal, sash, false), lace);
// 단추를 촘촘히 단 신사의 옷과 레이스 깃
export const doublet = (cloth, trim = B) => (p) => {
  p.paint(curve([[8, 104], [14, 84], [32, 74], [64, 74], [82, 84], [88, 104]]), cloth, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
  for (const y of [89, 94, 99]) p.paint(ellipse(48, y, 1.4, 1.4), trim, { tone: 1.2 });
  lace(p);
};
export const peasant = (cloth, vest = L) => (p) => { p.paint(curve([[10, 104], [16, 84], [34, 75], [62, 75], [80, 84], [86, 104]]), cloth, { tone: 0.4 }).paint(shape([[30, 79], [43, 77], [45, 104], [27, 104]], { round: 0.2 }), vest, { tone: 0.4 }).paint(shape([[66, 79], [53, 77], [51, 104], [69, 104]], { round: 0.2 }), vest, { tone: 0.1 }); };
// 표범 가죽을 걸친 갑옷
export const leopard = (metal, cloth) => (p, team) => { cuirass(metal, cloth, false)(p, team); p.paint(curve([[12, 104], [12, 86], [28, 74], [38, 78], [34, 92], [30, 104]]), D, { tone: 0.6 }); for (const [x, y] of [[18, 90], [25, 84], [27, 94], [20, 99], [31, 81]]) p.paint(ellipse(x, y, 1.8, 1.5), H, { tone: 0.2 }); };
// 총알띠를 멘 병사의 겉옷
const bandolier = (cloth) => (p) => { p.paint(curve([[8, 104], [14, 84], [32, 74], [64, 74], [82, 84], [88, 104]]), cloth, { tone: 0.2 }).paint(limb(28, 76, 2, 66, 104, 2), L, { tone: 0.6 }); for (let i = 0; i < 5; i += 1) p.paint(ellipse(33 + i * 7.6, 84 + i * 5.4, 2, 3.4), M, { tone: 0.9 }); p.paint(curve([[34, 76], [48, 84], [62, 76], [58, 73], [38, 73]]), C, { tone: 0.7 }); };
export const ermine = (cloth) => (p, team) => { fur(cloth, W)(p, team); for (const [x, y] of [[30, 84], [38, 90], [58, 90], [67, 84], [44, 98], [54, 99]]) p.paint(limb(x, y, 0.8, x, y + 3, 1.2), K, { tone: 0.2 }); };

const sashed = (cloth) => (p) => p.paint(curve([[24, 77], [35, 74], [74, 98], [70, 106], [56, 104]]), cloth, { tone: 0.6 });
const redcloak = (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 78], [48 + side * 40, 84], [48 + side * 48, 104], [48 + side * 28, 104], [48 + side * 27, 90]]), R, { tone: side < 0 ? 0.6 : 0.2 }); };
const fleece = (p) => { for (let i = 0; i <= 10; i += 1) { const t = i / 5 - 1; p.paint(ellipse(48 + t * 17, 97 - t * t * 13, 1.8, 1.6), B, { tone: 1.2 }); } p.paint(ellipse(48, 101, 3, 3), Y, { tone: 1.1 }); };
const pearlsG = (p) => { for (let i = 0; i <= 8; i += 1) { const t = i / 4 - 1; p.paint(ellipse(48 + t * 11, 80 - t * t * 5, 1.8, 1.8), W, { tone: 1.4 }); } };

// ---- 손에 든 것
export const rapier = (p) => p.paint(limb(10, 0, 1.4, 21, 92, 2), E, { tone: 1 }).paint(ellipse(20, 88, 6.4, 3.6), B, { tone: 0.8 }).paint(limb(13, 84, 1.2, 28, 90, 1.2), B, { tone: 1.1 });
export const pistol = (p) => p.paint(limb(86, 40, 2.2, 82, 74, 2.8), I, { tone: 0.8 }).paint(limb(82, 72, 3.2, 76, 92, 3.8), L, { tone: 0.5 }).paint(ellipse(75, 95, 4.4, 4), B, { tone: 0.8 }).paint(limb(80, 74, 1.4, 88, 72, 1.4), B, { tone: 1 });
export const baton = (p) => { p.paint(limb(88, 40, 3, 78, 96, 3), H, { tone: 0.6 }); for (const [x, y] of [[88, 40], [78, 96]]) p.paint(ellipse(x, y, 4, 3), B, { tone: 1 }); };
const spade = (p) => p.paint(limb(87, 30, 2, 82, 104, 2.2), L, { tone: 0.6 }).paint(curve([[78, 8], [88, 4], [97, 9], [96, 26], [87, 34], [79, 25]]), I, { tone: 0.8 });
const pike = (p) => p.paint(limb(88, -4, 1.7, 82, 104, 2), L, { tone: 0.6 }).paint(shape([[88, -20], [91, -3], [85, -3]], { round: 0.3 }), E, { tone: 1 });
const rod = (p) => { p.paint(limb(88, 10, 1.8, 81, 104, 1.8), L, { tone: 0.7 }).paint(ellipse(88, 9, 5.4, 6), I, { tone: 0.4 }); p.paint(curve([[84, 26], [92, 30], [84, 36], [92, 42], [85, 48]]), C, { tone: 0.6 }).paint(ellipse(85, 49, 1.8, 2), R, { tone: 1.6 }); }; // 도화선을 감은 막대
const hammer = (p) => p.paint(limb(86, 34, 2, 80, 102, 2.2), L, { tone: 0.6 }).paint(shape([[76, 22], [97, 24], [96, 38], [75, 36]], { round: 0.2 }), I, { tone: 0.7 });
const flute = (p) => { p.paint(limb(70, 94, 2, 94, 60, 1.8), L, { tone: 0.9 }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(77 + i * 3.6, 84 - i * 5, 0.8, 0.8), K, { tone: -0.4 }); };
const flowers = (p) => { for (const [x, y] of [[78, 80], [85, 76], [91, 82], [82, 87], [89, 90]]) { p.paint(limb(x, y, 0.8, 82, 102, 1), A, { tone: 0.4 }); for (let i = 0; i < 5; i += 1) p.paint(ellipse(x + Math.cos(i * 1.26) * 2.2, y + Math.sin(i * 1.26) * 2.2, 1.6, 1.6), Q, { tone: 1 }); p.paint(ellipse(x, y, 1.2, 1.2), Y, { tone: 1.2 }); } };
const crumb = (p) => { p.paint(ellipse(78, 92, 13, 8, -8), D, { tone: 0.6 }); for (const x of [73, 80]) p.line(L, 2, x - 2, 88, x + 2, 95, 1.4); };
const greyhat = (p) => p.paint(curve([[62, 94], [68, 87], [76, 84], [76, 74], [88, 72], [91, 83], [100, 86], [98, 93], [80, 97]]), V, { tone: 0.2 }).paint(limb(76, 83, 1.4, 91, 82, 1.4), K, { tone: 0.4 }).paint(curve([[90, 82], [84, 68], [74, 64], [66, 70], [72, 73], [82, 77]]), R, { tone: 0.9, detail: plume });
const armband = (cloth) => (p) => p.paint(curve([[12, 88], [24, 84], [28, 92], [14, 97]]), cloth, { tone: 0.7 });
// 아버지의 큰 모자를 안은 아이
const greyhat2 = (p) => { p.paint(ellipse(80, 92, 19, 6, -8), V, { tone: 0.5 }).paint(curve([[70, 90], [71, 78], [86, 76], [90, 88]]), V, { tone: 0.2 }).paint(limb(70, 88, 1.4, 90, 85, 1.4), K, { tone: 0.4 }).paint(curve([[88, 86], [94, 72], [88, 62], [80, 64], [84, 74]]), A, { tone: 0.9, detail: plume }); };
const goblet = (p) => p.paint(curve([[72, 62], [94, 60], [92, 78], [84, 84], [76, 79]]), V, { tone: 0.7 }).paint(limb(84, 84, 1.8, 84, 96, 1.8), V, { tone: 0.6 }).paint(ellipse(84, 98, 8, 2.6), V, { tone: 0.8 }).paint(ellipse(83, 62, 10.6, 2.6), INK.dong, { tone: 0.6 });

export const GUSTAV = {
  // ---- 왕과 스웨덴 사람들
  gustav: person({ skin: F, frame: [22, 74, 12], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 14, chin: 8, hair: Y, lip: 6, under: rapier, wear: buff(P), hat: cavalier(V, A, Y, { long: false, band: K }), over: (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 9.5 + 1, 49, 1.3, 1.5), Q, { tone: 1.2, edge: false }); } }),
  axelGA: person({ skin: F, frame: [22, 75, 13], brow: 0.2, open: 3, thick: 3, nose: 14, beard: 10, hair: L, lip: 6, under: quill, wear: both(fur(K, X), lace), hat: skullcap(K) }),
  skytteGA: person({ skin: F, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 15, lip: 5, under: book, wear: doublet(INK.night), hat: beavers(K, B, W), ...white }),
  wrangelGA: person({ skin: T, frame: [24, 75, 15], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 7, hair: V, lip: 8, under: baton, wear: steel(I, P), hat: hairs(V), over: wrinkles }),
  larssonGA: person({ skin: T, frame: [21, 73, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: G, lip: 5, under: pistol, wear: buff(null, false, L), hat: lobster(I, P) }),
  medicGA: person({ skin: N, frame: [20, 74, 11], brow: -0.8, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 3, hair: V, lip: 3, under: vial, wear: peasant(C, INK.stone), hat: bald(V), over: wrinkles }),
  gyllenGA: person({ skin: T, frame: [23, 75, 14], brow: 0.8, open: 4, thick: 4, nose: 14, beard: 9, hair: L, lip: 6, under: trumpet, wear: steel(I, INK.sea), hat: beavers(INK.night, B, L) }),
  dalaGA: person({ skin: T, frame: [25, 74, 17], brow: -0.2, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 6, hair: G, lip: 6, under: spade, wear: peasant(INK.stone, R), hat: cap(P, X) }),
  gunnerGA: person({ skin: T, frame: [20, 71, 11], brow: 0.8, open: 6, thick: 2, mouth: 'smile', nose: 10, hair: Y, under: rod, wear: peasant(C, P), hat: cavalier(L, null, Y, { long: false, band: P }), over(p) { p.dot(K, 1, 32, 56, 5, 2).dot(K, 1, 60, 59, 4, 2); } }),
  evertGA: person({ skin: F, frame: [20, 73, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 6, hair: L, lip: 5, under: rapier, wear: steel(E, Y), hat: lobster(E, B, P) }),
  jakobGA: person({ skin: F, frame: [21, 75, 11], brow: 0.4, open: 4, thick: 3, nose: 15, chin: 9, hair: H, lip: 6, under: baton, wear: steel(K, P), hat: cavalier(K, W, H) }),
  karlGA: person({ skin: F, frame: [20, 71, 10], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 12, hair: Y, under: spade, wear: buff(Y), hat: cavalier(P, W, Y) }),
  hornGA: person({ skin: F, frame: [21, 75, 12], brow: 1, open: 4, thick: 3, nose: 14, chin: 10, hair: L, lip: 6, under: sword, wear: steel(E, Y), hat: hairs(L) }),
  banerGA: person({ skin: T, frame: [22, 74, 12], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 13, chin: 6, hair: G, lip: 8, under: rapier, wear: steel(K, R), hat: cavalier(R, W, G) }),
  torstenGA: person({ skin: F, frame: [19, 72, 9], brow: 0.8, open: 5, thick: 2, nose: 13, chin: 4, hair: L, lip: 4, under: rod, wear: buff(P), hat: flowing2(L) }),
  thurnGA: person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 12, lip: 8, under: sword, wear: steel(I, INK.tribe), hat: cavalier(INK.tribe, W, V), ...grey }),
  stalhanGA: person({ skin: T, frame: [24, 74, 16], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 4, hair: Y, lip: 9, under: sword, wear: buff(P, false, L), hat: lobster(I, Y) }),
  rheinGA: person({ skin: F, frame: [20, 72, 10], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 5, hair: G, lip: 6, under: pistol, wear: steel(K, Y), hat: cavalier(A, Y, G) }),
  hepburnGA: person({ skin: F, frame: [20, 73, 11], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 7, hair: K, lip: 5, under: rapier, wear: steel(B, A), hat: lobster(B, R, A) }),
  monroGA: person({ skin: F, frame: [22, 74, 13], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 5, hair: G, lip: 6, under: musket, wear: bandolier(INK.lu), hat: cap(INK.night, A) }),
  leslieGA: person({ skin: T, frame: [23, 75, 14], brow: 1, open: 3, thick: 4, nose: 14, beard: 8, hair: V, lip: 6, under: baton, wear: steel(I, Q), hat: cap(INK.night, INK.stone), over: wrinkles }),
  knypGA: person({ skin: T, frame: [24, 76, 15], brow: 0.4, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 11, hair: V, lip: 8, under: pike, wear: steel(I, K), hat: hairs(V), over: wrinkles }),
  tottGA: person({ skin: F, frame: [22, 73, 13], brow: 1.8, open: 5, thick: 3, nose: 12, chin: 4, hair: Y, lip: 7, under: axe, wear: steel(E, R), hat: lobster(E, B, R), over: scarred(58, 52) }),
  fabriciusGA: person({ skin: F, frame: [20, 74, 11], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 9, hair: L, lip: 4, under: book, wear: both(habit(K), ruffles), hat: skullcap(K) }),
  baudissinGA: person({ skin: T, frame: [23, 74, 15], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: K, lip: 10, under: pistol, wear: buff(R), hat: lobster(K, B, R) }),
  sadlerGA: person({ skin: F, frame: [18, 73, 8], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 14, chin: 6, hair: L, lip: 3, under: quill, wear: doublet(INK.stone), hat: beavers(L, P, L) }),
  bernardGA: person({ skin: F, frame: [20, 73, 10], brow: 1.4, open: 5, thick: 3, nose: 14, chin: 6, hair: L, lip: 6, under: rapier, wear: steel(K, W), hat: flowing2(L) }),
  lillieGA: person({ skin: F, frame: [21, 73, 12], brow: 1, open: 4, thick: 3, nose: 13, chin: 5, hair: Y, lip: 5, under: musket, wear: steel(I, P), hat: morion(I, Y) }),
  nilsGA: person({ skin: F, frame: [21, 73, 12], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 5, hair: Y, lip: 4, under: pike, wear: steel(E, Y), hat: cavalier(Y, P, Y) }),
  taupadelGA: person({ skin: T, frame: [22, 74, 14], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 3, hair: H, lip: 7, under: rod, wear: buff(A), hat: cavalier(L, R, H, { long: false }) }),

  // ---- 덴마크와 러시아
  borgGA: person({ skin: F, frame: [24, 75, 15], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 13, hair: G, lip: 7, under: halberd, wear: cuirass(I, INK.oldenburg, true), hat: kettles(I, INK.oldenburg) }),
  kristGA: person({ skin: F, frame: [23, 73, 14], brow: -0.6, open: 6, thick: 3, mouth: 'shout', nose: 13, hair: L, lip: 7, under: quill, wear: both(cuirass(I, INK.oldenburg, false), ruffles), hat: nightcap }),
  iceGA: person({ skin: T, frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 5, hair: Y, lip: 6, under: sword, wear: steel(E, INK.oldenburg), hat: lobster(E, B, INK.oldenburg) }),
  gdovGA: person({ skin: F, frame: [25, 76, 16], brow: 1.2, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 22, hair: L, lip: 7, under: mace, wear: kaftan(INK.muscovy, B), hat: kolpak(INK.muscovy, X) }),
  streltsyGA: person({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 14, hair: K, lip: 7, under: axe, wear: kaftan(R, W), hat: kolpak(R, H) }),

  // ---- 폴란드와 리투아니아
  rigaGA: person({ skin: F, frame: [23, 75, 14], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 9, hair: V, lip: 5, under: halberd, wear: both(cuirass(I, INK.rzecz, false), ruffles), hat: morion(I, INK.rzecz), over: wrinkles }),
  radziwillGA: person({ skin: F, frame: [20, 74, 11], brow: 1, open: 4, thick: 3, nose: 15, hair: L, lip: 11, under: both(wings, mace), wear: leopard(E, INK.rzecz), hat: chichak({ metal: E, trim: B, plume: W }) }),
  sapiehaGA: person({ skin: F, frame: [20, 72, 11], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 13, hair: H, lip: 8, under: mace, wear: dolman(INK.rzecz, X), hat: suveg(INK.rzecz, X, W) }),
  gosiewskiGA: person({ skin: T, frame: [23, 75, 14], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 10, hair: V, lip: 10, under: scimitar, wear: dolman(INK.night, L), hat: suveg(L, X, INK.rzecz), over: wrinkles }),
  wladysGA: person({ skin: F, frame: [24, 75, 15], brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 4, hair: L, lip: 5, under: rapier, wear: both(cuirass(E, INK.rzecz, false), lace, fleece), hat: cavalier(INK.rzecz, W, L) }),
  meweGA: person({ skin: T, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: K, lip: 11, under: spear, wear: dolman(INK.rzecz, D), hat: suveg(X, X, B) }),
  koniecGA: person({ skin: F, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, nose: 15, hair: H, lip: 12, under: both(wings, mace), wear: leopard(I, R), hat: scalplock }),
  rokitGA: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 3, thick: 3, nose: 13, beard: 4, hair: H, lip: 7, under: musket, wear: bandolier(INK.rzecz), hat: cap(INK.rzecz, H), over: scarred(35, 52) }),

  // ---- 황제군
  arnimGA: person({ skin: F, frame: [20, 75, 11], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 9, hair: V, lip: 6, under: baton, wear: steel(K, INK.ferdinand), hat: cavalier(K, INK.ferdinand, V) }),
  napoliGA: person({ skin: INK.umber, frame: [20, 74, 11], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 6, hair: K, lip: 7, under: pistol, wear: cuirass(K, R), hat: lobster(K, B, INK.ferdinand) }),
  ponteGA: person({ skin: T, frame: [17, 74, 7], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 16, chin: 8, hair: K, lip: 4, under: rapier, wear: doublet(H, A), hat: beavers(K, R, K) }),
  capuaGA: person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 9, hair: K, lip: 6, under: sword, wear: steel(I, R), hat: morion(I, R), over: scarred(36, 50) }),
  schaumGA: person({ skin: F, frame: [23, 76, 13], brow: 0.2, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 12, hair: V, lip: 7, under: baton, wear: steel(I, INK.ferdinand), hat: hairs(V), over: wrinkles }),
  butlerGA: person({ skin: F, frame: [23, 74, 15], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 6, hair: G, lip: 7, under: pike, wear: cuirass(I, INK.ferdinand, false), hat: kettles(I, A) }),
  sparreGA: person({ skin: F, frame: [24, 74, 14], brow: -0.4, open: 5, thick: 3, mouth: 'frown', nose: 14, chin: 6, hair: L, lip: 9, under: pistol, wear: steel(E, INK.ferdinand), hat: cavalier(INK.ferdinand, K, L) }),
  croatGA: person({ skin: T, frame: [21, 73, 12], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 13, hair: K, lip: 12, under: scimitar, wear: dolman(R, X), hat: suveg(K, X, R) }),
  wallensteinGA: person({ skin: F, frame: [19, 76, 9], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 15, chin: 9, hair: H, lip: 5, under: baton, wear: both(steel(K, R), redcloak), hat: shorn(H) }),
  aldrinGA: person({ skin: T, frame: [21, 74, 12], brow: 0.6, open: 4, thick: 3, nose: 13, chin: 5, hair: H, lip: 5, under: quill, wear: steel(I, INK.ferdinand), hat: hairs(H), over: (p) => p.paint(limb(25, 27, 3.6, 72, 24, 3.6), W, { tone: 0.6 }).paint(ellipse(61, 24, 3, 2.4), R, { tone: 0.6 }) }),
  piccoGA: person({ skin: T, frame: [23, 74, 13], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 14, chin: 4, hair: K, lip: 5, under: rapier, wear: steel(K, INK.ferdinand), hat: flowing2(K) }),
  colloGA: person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, nose: 15, beard: 7, hair: L, lip: 6, under: sword, wear: steel(E, INK.ferdinand), hat: lobster(E, B, INK.ferdinand) }),
  holkGA: person({ skin: F, frame: [23, 74, 15], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 4, hair: G, lip: 7, under: pistol, wear: buff(INK.ferdinand), hat: flowing2(G), over: patch }),
  isolaniGA: person({ skin: INK.umber, frame: [22, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 15, hair: V, lip: 11, under: scimitar, wear: dolman(INK.ferdinand, H), hat: suveg(R, H, W), over: wrinkles }),

  // ---- 가톨릭 동맹과 에스파냐
  rheindorfGA: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 3, hair: H, lip: 6, under: pistol, wear: cuirass(I, INK.liga, false), hat: lobster(I, INK.liga) }),
  tillyGA: person({ skin: F, frame: [17, 76, 7], brow: 1.4, open: 4, thick: 4, nose: 17, chin: 9, lip: 9, under: baton, wear: both(doublet(A, W), sashed(INK.liga)), hat: cavalier(A, R, W, { long: false, band: W }), ...white }),
  pappenGA: person({ skin: F, frame: [21, 74, 12], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 13, chin: 6, hair: L, lip: 7, under: rapier, wear: steel(K, R), hat: shorn(L), over: both(scarred(34, 48), scarred(58, 34)) }),
  furstenGA: person({ skin: F, frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 14, chin: 5, hair: K, lip: 7, under: sword, wear: steel(E, INK.liga), hat: cavalier(INK.liga, W, K) }),
  wallonGA: person({ skin: T, frame: [24, 76, 15], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 14, lip: 8, under: pike, wear: cuirass(I, INK.liga, true), hat: morion(I, INK.liga), hair: V, over: both(wrinkles, scarred(58, 50)) }),
  kellerGA: person({ skin: T, frame: [23, 75, 14], brow: 0.8, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 8, hair: L, lip: 6, under: halberd, wear: steel(I, INK.liga), hat: kettles(I, INK.liga) }),
  maxGA: person({ skin: F, frame: [18, 78, 8], brow: 0.4, open: 3, thick: 2, nose: 16, chin: 9, hair: V, lip: 4, wear: both(ermine(INK.liga), lace, fleece), hat: hairs(V), over: wrinkles }),
  silvaGA: person({ skin: T, frame: [19, 75, 9], brow: 1, open: 3, thick: 3, nose: 15, chin: 9, hair: K, lip: 6, under: rapier, wear: both(cuirass(K, INK.tercio, false), ruffles), hat: beavers(K, INK.tercio, K) }),

  // ---- 이야기의 사람들
  charlesGA: person({ skin: F, frame: [22, 76, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 14, lip: 7, under: baton, wear: both(cuirass(I, P, false), ruffles), hat: tuftbald, ...grey }),
  christinaMotherGA: person({ skin: F, frame: [21, 75, 11], brow: 1, open: 3, thick: 2, mouth: 'frown', nose: 14, lash: true, wear: both(ermine(INK.night), ruffles), hat: widowed, over: wrinkles }),
  ebbaGA: person({ skin: F, frame: [18, 72, 8], brow: -0.4, open: 6, thick: 1.6, mouth: 'smile', nose: 11, lash: true, under: flowers, wear: both(bodice(Q, C), lace), hat: curls(Y) }),
  eleonoraGA: person({ skin: F, frame: [20, 72, 10], brow: -0.6, open: 6, thick: 2, mouth: 'smile', nose: 12, lash: true, wear: both(bodice(R, B), lace, pearlsG), hat: both(curls(K), (p) => p.paint(shape([[38, 10], [36, 0], [43, 5], [48, -3], [53, 5], [60, 0], [58, 10]], { round: 0.1 }), B, { tone: 1.2 })), over: (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 9.5 + 1, 49, 1.4, 1.7), INK.pompey, { tone: 0.8, edge: false }); } }),
  littleChristinaGA: person({ skin: F, frame: [23, 68, 14], brow: 0.8, open: 7, thick: 2, mouth: 'smile', nose: 9, lash: true, under: greyhat2, wear: both(bodice(P, Y), lace), hat: bowls(L) }),
  christianGA: person({ skin: F, frame: [25, 76, 17], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 3, hair: L, lip: 6, under: goblet, wear: steel(E, INK.oldenburg), hat: both(bowls(L), braid) }),
  georgeWGA: person({ skin: F, frame: [24, 74, 14], brow: -1.2, open: 5, thick: 2, mouth: 'frown', nose: 12, chin: 4, hair: L, lip: 4, wear: both(ermine(R), lace), hat: flowing2(L) }),
  messengerGA: person({ skin: F, frame: [19, 73, 9], brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 14, chin: 5, hair: H, lip: 3, under: greyhat, wear: both(doublet(K, B), ruffles), hat: hairs(H) }),
  bogislawGA: person({ skin: F, frame: [22, 75, 12], brow: -1, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 18, lip: 6, wear: both(fur(INK.warlord, X), ruffles), hat: cap(INK.warlord, X), ...white }),
  dumaineGA: person({ skin: F, frame: [20, 73, 11], brow: -0.6, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 5, hair: L, lip: 5, under: rapier, wear: buff(A), hat: cavalier(INK.stone, W, L) }),
  savelliGA: person({ skin: T, frame: [22, 74, 12], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 15, chin: 5, hair: K, lip: 5, wear: both(doublet(INK.lu, B), fleece), hat: cavalier(INK.lu, W, K) }),
  smithGA: person({ skin: T, frame: [25, 74, 17], brow: -0.4, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 7, hair: H, lip: 6, under: hammer, wear: peasant(C, L), hat: bald(H), over(p) { p.dot(K, 1, 34, 57, 6, 2).dot(K, 1, 58, 40, 5, 2); } }),
  falkenbergGA: person({ skin: F, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 14, chin: 8, hair: L, lip: 6, under: rapier, wear: both(steel(I, P), armband(Y)), hat: hairs(L), over: both(scarred(59, 52), (p) => p.dot(K, 1, 33, 58, 6, 2)) }),
  ladyGA: person({ skin: F, frame: [22, 74, 13], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 12, lash: true, wear: both(fur(K, X), ruffles), hat: widowed, over: wrinkles }),
  johnGeorgeGA: person({ skin: F, frame: [26, 76, 18], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 9, hair: L, lip: 7, under: goblet, wear: both(cuirass(B, INK.saxon, false), lace), hat: shorn(L), over: (p) => p.paint(ellipse(33, 56, 4, 2.6), R, { tone: 1.6, edge: false }).paint(ellipse(63, 56, 4, 2.6), R, { tone: 1.6, edge: false }) }),
  frederickGA: person({ skin: F, frame: [19, 73, 9], brow: -1, open: 5, thick: 2, mouth: 'calm', nose: 14, chin: 5, hair: H, lip: 4, wear: both(ermine(INK.night), lace), hat: crown(H) }),
  sentryGA: person({ skin: T, frame: [22, 73, 13], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: H, lip: 6, under: musket, wear: bandolier(INK.liga), hat: cavalier(INK.stone, null, H, { long: false, band: INK.liga }) }),
  rectorGA: person({ skin: F, frame: [19, 75, 9], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 6, lip: 3, under: book, wear: habit(K), hat: biretta, ...grey }),
  breadGA: person({ skin: F, frame: [22, 69, 12], brow: -1.2, open: 7, thick: 2, mouth: 'calm', nose: 9, under: crumb, wear: peasant(INK.stone, H), hat: kerchief(INK.adobe) }),
  pageGA: person({ skin: F, frame: [20, 71, 10], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 11, under: flute, wear: doublet(P, Y), hat: bowls(L) }),
  teacherGA: person({ skin: F, frame: [20, 75, 10], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 6, hair: V, lip: 4, under: hammer, wear: both(habit(INK.stone), ruffles), hat: beavers(K, K, V), over: wrinkles }),
};
