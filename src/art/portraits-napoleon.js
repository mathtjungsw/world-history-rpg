import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { features, fullBeard, head, robe, strands, tuft } from './portrait-parts.js';

// 나폴레옹 편의 인물. 쿠투조프의 다친 눈, 다부의 안경, 뮈라의 깃털과 곱슬머리, 네의 붉은 머리,
// 콜리의 붕대, 블뤼허의 콧수염처럼 널리 알려진 특징 말고는 거의 모두 게임용 각색이다.

export const HAIR = { hazel: INK.leather, hair: INK.hair, silver: INK.silver, snow: INK.snow, straw: INK.royal, copper: INK.steppe };
const ink = (name, team) => (name === 'team' ? team : INK[name]);

// ---- 머리 모양. 모자 아래로도 보인다.
const LOCKS = {
  short: [[25, 45], [25, 27], [33, 15], [48, 11], [63, 15], [71, 27], [71, 45], [67, 36], [62, 27], [55, 33], [48, 26], [41, 33], [34, 28], [29, 36]],
  curl: [[23, 52], [22, 26], [31, 12], [48, 7], [65, 12], [74, 26], [73, 52], [67, 44], [66, 32], [57, 27], [48, 30], [39, 27], [30, 32], [29, 44]],
  mane: [[19, 62], [19, 28], [28, 9], [48, 3], [68, 9], [77, 28], [77, 62], [69, 54], [67, 34], [58, 24], [48, 27], [38, 24], [29, 34], [27, 54]],
  tail: [[24, 50], [24, 26], [33, 13], [48, 9], [63, 13], [72, 26], [72, 50], [67, 44], [64, 28], [48, 23], [32, 28], [29, 44]],
  long: [[18, 72], [19, 30], [30, 12], [48, 7], [66, 12], [77, 30], [78, 72], [70, 66], [68, 36], [56, 25], [47, 32], [36, 27], [28, 36], [26, 66]],
  bald: [[23, 52], [23, 34], [28, 26], [31, 34], [29, 48], [67, 48], [65, 34], [68, 26], [73, 34], [73, 52], [68, 52], [48, 50], [28, 52]],
};
function locks(p, style, hair) {
  if (style === 'bald') {
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 25, 52], [48 + side * 26, 34], [48 + side * 20, 24], [48 + side * 18, 34], [48 + side * 20, 50]]), hair, { tone: 0.4, detail: strands });
    p.paint(curve([[36, 21], [42, 16], [54, 16], [60, 21], [48, 20]]), hair, { tone: 0.4, detail: strands });
    return;
  }
  p.paint(curve(LOCKS[style]), hair, { tone: 0.5, detail: strands });
  if (style === 'curl') for (const [x, y] of [[27, 22], [35, 14], [46, 10], [58, 13], [67, 20], [40, 26], [54, 25]]) p.paint(ellipse(x, y, 5.5, 5), hair, { tone: 0.8 });
  // 옆머리를 말아 붙인 옛 머리
  if (style === 'tail') for (const side of [-1, 1]) for (const y of [40, 47]) p.paint(limb(48 + side * 20, y, 3, 48 + side * 28, y + 1, 3), hair, { tone: 0.7 });
}

// ---- 옷
function epaulettes(p, trim = INK.bronze) {
  for (const side of [-1, 1]) {
    p.paint(ellipse(48 + side * 36, 82, 12, 5.5, side * 14), trim, { tone: 0.8 });
    for (let x = 27; x < 48; x += 4) p.paint(limb(48 + side * x, 85 + (x - 27) * 0.2, 1.7, 48 + side * (x + 1), 95, 1.7), trim, { tone: side < 0 ? 0.6 : 0.2 });
  }
}
const body = [[4, 104], [8, 86], [24, 76], [40, 71], [56, 71], [72, 76], [88, 86], [92, 104]];
export const WEAR = {
  // 견장이 없는 보통 사람의 겉옷
  suit(p, main, trim) { WEAR.coat(p, main, trim, null, true); },
  coat(p, main, trim, _, plain) {
    p.paint(curve(body), main, { detail: (x) => (Math.floor(x) % 15 === 0 ? -0.8 : 0) });
    p.paint(shape([[41, 74], [55, 74], [60, 104], [36, 104]], { round: 0.3 }), INK.cream, { tone: 0.6 });
    for (const side of [-1, 1]) {
      p.paint(shape([[48 + side * 8, 75], [48 + side * 22, 80], [48 + side * 19, 104], [48 + side * 9, 104]], { round: 0.4 }), trim, { tone: side < 0 ? 0.3 : -0.2 });
      for (const y of [84, 91, 98]) p.paint(ellipse(48 + side * 17, y, 1.7, 1.7), INK.bronze, { tone: 1.2 });
      p.paint(curve([[48 + side * 3, 77], [48 + side * 17, 78], [48 + side * 20, 66], [48 + side * 12, 64]]), trim, { tone: side < 0 ? 0.5 : 0 });
    }
    p.paint(curve([[40, 68], [56, 68], [58, 76], [48, 80], [38, 76]]), INK.black, { tone: 0.7 });
    if (!plain) epaulettes(p);
  },
  hussar(p, main) {
    p.paint(curve(body), main);
    for (let y = 80; y < 104; y += 5) p.paint(limb(28, y - 1, 1.3, 48, y + 1, 1.3), INK.bronze, { tone: 0.8 }).paint(limb(48, y + 1, 1.3, 68, y - 1, 1.3), INK.bronze, { tone: 0.5 });
    for (let y = 80; y < 104; y += 5) for (const x of [29, 48, 67]) p.paint(ellipse(x, y, 2, 2), INK.bronze, { tone: 1.2 });
    p.paint(curve([[34, 74], [36, 65], [60, 65], [62, 74], [48, 79]]), INK.bronze, { tone: 0.2 });
    p.paint(curve([[62, 78], [78, 74], [94, 84], [96, 104], [76, 104]]), main, { tone: -0.5 }).paint(curve([[60, 77], [68, 72], [78, 84], [80, 104], [72, 104], [70, 88]]), INK.leather, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.5) });
  },
  // 흉갑 기병
  breast(p, main) {
    p.paint(curve(body), main);
    p.paint(curve([[22, 104], [24, 82], [38, 75], [58, 75], [72, 82], [74, 104]]), INK.steel, { tone: 0.6, detail: (x) => (Math.abs(x - 48) < 1 ? -1 : 0.2) });
    for (const side of [-1, 1]) p.paint(limb(48 + side * 22, 78, 3, 48 + side * 17, 94, 3), INK.bronze, { tone: 0.8 });
    p.paint(curve([[36, 74], [38, 65], [58, 65], [60, 74], [48, 79]]), INK.rome, { tone: 0.4 });
    epaulettes(p, INK.rome);
  },
  kaftan(p, main) {
    robe(p, main);
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 74], [48 + side * 40, 80], [48 + side * 48, 104], [48 + side * 24, 104]]), main, { tone: -0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? 1.6 : 0) });
    p.paint(limb(22, 101, 5, 72, 101, 5), INK.rome, { tone: 0.6 });
  },
  shirt(p, main) {
    p.paint(curve(body), INK.cream, { tone: 0.3 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 9, 76], [48 + side * 30, 77], [48 + side * 36, 104], [48 + side * 13, 104]]), main, { tone: side < 0 ? 0.3 : -0.2 });
    p.paint(curve([[36, 72], [60, 72], [62, 78], [48, 84], [34, 78]]), INK.rome, { tone: 0.5 });
  },
  robe(p, main) {
    p.paint(curve(body), main);
    p.paint(curve([[18, 80], [40, 72], [56, 72], [78, 80], [72, 95], [48, 101], [24, 95]]), INK.rome, { tone: 0.5 }).paint(limb(48, 74, 1.4, 48, 104, 1.4), INK.bronze, { tone: 1 });
    p.paint(limb(48, 88, 1.6, 48, 100, 1.6), INK.bronze, { tone: 1.2 }).paint(limb(43, 92, 1.6, 53, 92, 1.6), INK.bronze, { tone: 1.2 });
  },
  // 어깨를 드러낸 높은 허리의 옷
  gown(p, main, _, skin) {
    p.paint(curve(body), skin, { tone: 0.3 });
    p.paint(curve([[4, 104], [7, 88], [18, 82], [34, 90], [48, 93], [62, 90], [78, 82], [89, 88], [92, 104]]), main, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.2) });
    p.paint(limb(24, 101, 2, 72, 101, 2), INK.bronze, { tone: 0.8 });
    for (let x = 36; x <= 60; x += 4) p.paint(ellipse(x, 83 - Math.abs(x - 48) * 0.35, 1.7, 1.7), INK.snow, { tone: 1 });
  },
};

// ---- 모자
const cockade = (p, x, y, inks) => inks.forEach((one, i) => p.paint(ellipse(x, y, 5 - i * 1.6, 5 - i * 1.6), one, { tone: 0.8 }));
const chin = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 24, 34, 1.4, 48 + side * 19, 62, 1.4), INK.bronze, { tone: 0.7 }); };
export const HAT = {
  bare() {},
  bicorne(p, tag, team) {
    p.paint(curve([[4, 32], [12, 20], [28, 6], [48, 0], [68, 6], [84, 20], [92, 32], [74, 30], [48, 24], [22, 30]]), INK.black, { tone: 0.7 });
    p.paint(curve([[4, 32], [22, 25], [48, 20], [74, 25], [92, 32], [74, 33], [48, 28], [22, 33]]), INK.bronze, { tone: 0.2 });
    p.paint(limb(66, 7, 1.6, 63, 24, 1.6), INK.bronze, { tone: 0.8 });
    if (tag === 'tri') { p.paint(curve([[62, 8], [58, -4], [64, -8], [70, 6]]), INK.france, { tone: 0.5 }).paint(curve([[66, 8], [66, -6], [74, -6], [73, 8]]), INK.rome, { tone: 0.6 }); }
    if (tag === 'snow') for (let x = 14; x < 86; x += 7) p.paint(ellipse(x, 28 - Math.cos((x - 48) / 26) * 20, 5.4, 4), INK.snow, { tone: 0.5 });
    if (tag !== 'none' && tag !== 'tri' && tag !== 'snow') p.paint(curve([[62, 10], [58, -4], [66, -8], [73, -2], [70, 10]]), INK[tag], { tone: 0.5, detail: strands });
    cockade(p, 64, 14, tag === 'tri' || team === INK.france ? [INK.rome, INK.snow, INK.france] : team === INK.austria || team === INK.russia ? [INK.black, INK.dawn] : [INK.black, INK.snow]);
  },
  shako(p, tag, team) {
    p.paint(shape([[26, 30], [22, 2], [74, 2], [70, 30]], { round: 0.5 }), INK.black, { tone: 0.8 }).paint(limb(23, 4, 2, 73, 4, 2), INK.bronze, { tone: 0.5 });
    p.paint(curve([[24, 30], [48, 25], [72, 30], [70, 37], [48, 32], [26, 37]]), INK.black, { tone: 1.6 });
    p.paint(shape([[48, 9], [56, 15], [53, 24], [43, 24], [40, 15]], { round: 0.5 }), INK.bronze, { tone: 0.9 });
    p.paint(curve([[44, 4], [42, -8], [54, -8], [52, 4]]), ink(tag, team), { tone: 0.6 });
    chin(p);
  },
  // 곰털 모자
  bearskin(p) {
    p.paint(curve([[22, 34], [18, 14], [26, -4], [48, -10], [70, -4], [78, 14], [74, 34], [62, 29], [48, 27], [34, 29]]), INK.leather, { tone: -0.7, detail: (x, y) => (tuft(x, y) ? 1.3 : -0.2) });
    p.paint(curve([[76, 10], [84, -2], [88, 10], [82, 20]]), INK.rome, { tone: 0.6 }); chin(p);
  },
  hussar(p, tag) {
    p.paint(curve([[62, 4], [80, 4], [88, 22], [84, 36], [77, 22], [66, 14]]), INK[tag], { tone: 0.3 });
    p.paint(curve([[24, 34], [22, 8], [34, 0], [62, 0], [74, 8], [72, 34], [48, 28]]), INK.leather, { tone: 0, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.5) });
    p.paint(curve([[42, 2], [40, -10], [48, -12], [54, -6], [52, 4]]), INK.snow, { tone: 0.6 }); chin(p);
  },
  // 네모난 폴란드 모자
  czapka(p, tag) {
    p.paint(shape([[30, 16], [18, -4], [78, -4], [66, 16]], { round: 0.2 }), INK[tag], { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1 ? 1.5 : 0) });
    p.paint(shape([[26, 32], [28, 15], [68, 15], [70, 32], [48, 28]], { round: 0.4 }), INK.black, { tone: 0.8 }).paint(ellipse(48, 21, 8, 6), INK.bronze, { tone: 0.8 });
    p.paint(curve([[70, 2], [74, -12], [84, -8], [78, 8]]), INK.snow, { tone: 0.6 }); chin(p);
  },
  // 볏이 달린 기병 투구
  helmet(p, tag) {
    p.paint(curve([[24, 36], [23, 18], [34, 5], [62, 5], [73, 18], [72, 36], [48, 29]]), INK[tag], { tone: 0.6 });
    p.paint(curve([[34, 12], [36, -6], [54, -10], [72, -2], [84, 18], [84, 46], [76, 30], [66, 8], [50, 2]]), tag === 'black' ? INK.leather : INK.black, { tone: 0.6, detail: strands });
    p.paint(limb(25, 31, 2.6, 71, 31, 2.6), INK.bronze, { tone: 0.8 }); chin(p);
  },
  // 뮈라의 깃털 모자
  plume(p) {
    HAT.bicorne(p, 'snow', INK.france);
    for (const [x, y, one] of [[34, -2, INK.rome], [48, -6, INK.snow], [61, -2, INK.france]]) p.paint(curve([[x - 5, y + 14], [x - 8, y], [x, y - 8], [x + 8, y], [x + 5, y + 14]]), one, { tone: 0.6, detail: strands });
  },
  // 챙 없는 군모와 앞챙
  cap(p, tag, team) {
    p.paint(curve([[21, 26], [22, 12], [36, 5], [60, 5], [74, 12], [75, 26], [48, 22]]), tag === 'team' ? team : tag === 'rome' ? INK.qin : INK[tag], { tone: 0.6 });
    p.paint(curve([[24, 32], [24, 23], [48, 18], [72, 23], [72, 32], [48, 27]]), tag === 'rome' || tag === 'team' ? INK.rome : INK.black, { tone: 0.5 });
  },
  round(p) {
    p.paint(shape([[31, 24], [33, -4], [63, -4], [65, 24]], { round: 0.6 }), INK.black, { tone: 0.9 }).paint(ellipse(48, 26, 38, 6), INK.black, { tone: 1 }).paint(limb(32, 20, 2, 64, 20, 2), INK.leather, { tone: 0.8 });
  },
  slouch(p) {
    p.paint(curve([[30, 24], [32, 6], [44, 0], [58, 2], [66, 24]]), INK.leather, { tone: 0.4 }).paint(curve([[8, 32], [28, 20], [50, 20], [76, 18], [90, 24], [70, 32], [48, 28], [24, 34]]), INK.leather, { tone: 0.7 });
    p.paint(curve([[64, 20], [72, 4], [82, 0], [76, 14]]), INK.rome, { tone: 0.6 });
  },
  kerchief(p, tag) { p.paint(curve([[24, 36], [25, 16], [38, 6], [58, 6], [71, 16], [73, 36], [48, 27]]), INK[tag], { tone: 0.3 }).paint(curve([[70, 28], [86, 34], [82, 44], [72, 36]]), INK[tag], { tone: 0 }); },
  bandage(p) { p.paint(curve([[24, 34], [25, 22], [48, 15], [72, 24], [73, 38], [48, 26]]), INK.snow, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.2) % 5 === 0 ? -1.2 : 0) }).paint(ellipse(62, 25, 4, 3), INK.rome, { tone: 0.6 }); },
  turban(p, tag) {
    p.paint(curve([[30, 14], [38, -2], [48, -6], [58, -2], [66, 14]]), INK.rome, { tone: 0.4 });
    p.paint(curve([[18, 30], [18, 14], [32, 5], [64, 5], [78, 14], [78, 30], [62, 34], [48, 29], [34, 34]]), INK[tag], { tone: 0.4, detail: (x, y) => (Math.floor(y * 1.1 + Math.abs(x - 48) * 0.5) % 8 < 1 ? -1.4 : 0.2) });
    p.paint(ellipse(48, 16, 4, 4), INK.bronze, { tone: 1.2 }).paint(curve([[46, 14], [42, -4], [50, -10], [51, 14]]), INK.cream, { tone: 0.6 });
  },
  fez(p) { p.paint(shape([[29, 32], [33, 0], [63, 0], [67, 32], [48, 28]], { round: 0.6 }), INK.rome, { tone: 0.4 }).paint(limb(50, 0, 1.4, 74, 10, 1.4), INK.black).paint(limb(74, 10, 3, 74, 26, 2.2), INK.black, { tone: 0.8 }); },
  papakha(p) { p.paint(curve([[20, 34], [18, 10], [30, -2], [66, -2], [78, 10], [76, 34], [48, 28]]), INK.black, { tone: 0.8, detail: (x, y) => (tuft(x, y) ? -1 : 0.6) }).paint(curve([[56, -2], [70, -8], [86, 6], [82, 18], [74, 6]]), INK.rome, { tone: 0.5 }); },
  skullcap(p) { p.paint(curve([[31, 20], [36, 11], [48, 8], [60, 11], [65, 20], [48, 16]]), INK.snow, { tone: 0.8 }); },
  veil(p) { p.paint(curve([[14, 84], [18, 24], [32, 8], [48, 4], [64, 8], [78, 24], [82, 84], [71, 70], [69, 34], [48, 24], [27, 34], [25, 70]]), INK.black, { tone: 0.8 }); },
  // 이마 위로 곱슬거리고 뒤로 틀어 올린 머리
  lady(p, tag) {
    const hair = { y: INK.royal, b: INK.leather, d: INK.hair, l: INK.sand }[tag];
    p.paint(ellipse(48, 4, 17, 12), hair, { tone: 0.7, detail: strands });
    p.paint(curve([[24, 54], [22, 28], [32, 13], [48, 9], [64, 13], [74, 28], [72, 54], [67, 40], [60, 27], [48, 24], [36, 27], [29, 40]]), hair, { tone: 0.5, detail: strands });
    for (const [x, y] of [[29, 27], [36, 22], [44, 21], [52, 21], [60, 22], [67, 27], [26, 38], [70, 38], [25, 47], [71, 47]]) p.paint(ellipse(x, y, 4, 4.4), hair, { tone: 0.9 });
  },
};

export const EXTRA = {
  old(p, skin) { for (const side of [-1, 1]) p.line(skin, 1, 48 + side * 15, 55, 48 + side * 8, 58).line(skin, 1, 48 + side * 14, 52, 48 + side * 7, 53); p.line(skin, 1, 40, 35, 56, 35); },
  curls(p, skin, hair) { for (const side of [-1, 1]) for (const [x, y] of [[23, 38], [26, 47], [25, 56], [27, 65]]) p.paint(ellipse(48 + side * x, y, 5, 5.5), hair, { tone: 0.7 }); },
  scar(p, skin) { p.line(skin, 0, 30, 50, 37, 60).line(skin, 4, 31, 50, 38, 60); },
  patch(p) { p.line(INK.black, 1, 25, 38, 70, 50, 2); p.paint(ellipse(38, 47, 6.4, 5.4), INK.black, { tone: 0.8 }); },
  glasses(p) { for (const side of [-1, 1]) for (let a = 0; a < 20; a += 1) p.dot(INK.steel, 1, Math.round(48 + side * 10 + Math.cos(a / 3.18) * 7), Math.round(48 + Math.sin(a / 3.18) * 6), 1, 1); p.line(INK.steel, 1, 45, 47, 51, 47); },
  belts(p) { p.paint(limb(24, 78, 3.4, 70, 104, 3.4), INK.snow, { tone: 0.7 }).paint(limb(72, 78, 3.4, 26, 104, 3.4), INK.snow, { tone: 0.4 }); },
  bandhand(p) { p.paint(ellipse(74, 88, 9, 8), INK.snow, { tone: 0.4 }).paint(ellipse(70, 86, 3, 3), INK.rome, { tone: 0.5 }); },
  tiara(p) { p.paint(curve([[30, 22], [38, 12], [48, 6], [58, 12], [66, 22], [48, 17]]), INK.bronze, { tone: 1 }); for (const [x, y] of [[38, 17], [48, 12], [58, 17]]) p.paint(ellipse(x, y, 2.4, 2.4), INK.snow, { tone: 1.2 }); },
  scarf(p) { p.paint(curve([[30, 72], [36, 64], [60, 64], [66, 72], [58, 80], [48, 82], [38, 80]]), INK.snow, { tone: 0.5 }); },
};

// 구레나룻 w, 콧수염 m, 크게 뻗은 콧수염 M, 짧은 턱수염 f, 긴 턱수염 F
function whiskers(p, kind, hair) {
  if (kind === 'w') for (const side of [-1, 1]) p.paint(curve([[48 + side * 23, 40], [48 + side * 23, 58], [48 + side * 15, 67], [48 + side * 14, 60], [48 + side * 18, 50]]), hair, { tone: 0.4, detail: strands });
  if (kind === 'm' || kind === 'M') {
    const wide = kind === 'M' ? 21 : 11;
    for (const side of [-1, 1]) p.paint(curve([[48 + side, 56], [48 + side * wide * 0.6, 57], [48 + side * wide, kind === 'M' ? 53 : 60], [48 + side * wide * 0.7, 62], [48 + side, 60]]), hair, { tone: side < 0 ? 0.7 : 0.4 });
  }
}

export function man({ skin = INK.skin, frame, brow, open, thick, nose, mouth, hair, whisker, hat, wear, extra = '', lash }) {
  const [cap, tag] = hat.split(':');
  const [cloth, main, trim] = wear.split(':');
  const locksInk = HAIR[hair];
  return (p, team) => {
    if (cap === 'bare' && tag === 'long') p.paint(curve([[18, 80], [18, 40], [78, 40], [80, 80]]), locksInk, { tone: -0.4, detail: strands });
    WEAR[cloth](p, ink(main, team), trim === 'none' ? ink(main, team) : ink(trim, team) ?? team, skin);
    if (extra.includes('belts')) EXTRA.belts(p);
    head(p, skin, { wide: frame[0], chin: frame[1], jaw: frame[2] });
    if (whisker === 'f' || whisker === 'F') fullBeard(p, locksInk, whisker === 'F' ? 12 : 1);
    features(p, skin, { brow, open, thick, mouth, nose, lash });
    whiskers(p, whisker, locksInk);
    if (cap === 'bare') locks(p, tag, locksInk);
    else if (!['lady', 'veil', 'turban', 'fez', 'skullcap'].includes(cap)) for (const side of [-1, 1]) p.paint(curve([[48 + side * 25, 30], [48 + side * 25, 48], [48 + side * 20, 46], [48 + side * 19, 32]]), locksInk, { tone: 0.4, detail: strands });
    HAT[cap](p, tag, team);
    for (const one of extra.split(' ')) if (one && one !== 'belts') EXTRA[one](p, skin, locksInk);
  };
}

export const NAPOLEON = {
  // 앞머리 한 가닥, 옆으로 쓴 이각모, 회색 외투
  napoleon(p) {
    p.paint(curve(body), INK.iron, { tone: 0.8, detail: (x) => (Math.floor(x) % 14 === 0 ? -0.8 : 0) });
    p.paint(shape([[36, 74], [60, 74], [66, 104], [30, 104]], { round: 0.3 }), INK.leaf, { tone: 0.3 }).paint(shape([[42, 74], [54, 74], [58, 104], [38, 104]], { round: 0.3 }), INK.snow, { tone: 0.4 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 6, 76], [48 + side * 20, 72], [48 + side * 30, 82], [48 + side * 20, 104], [48 + side * 14, 104]]), INK.iron, { tone: side < 0 ? 1.4 : 0.6 });
    p.paint(limb(31, 92, 1.4, 31, 97, 1.4), INK.rome, { tone: 1 }).paint(ellipse(31, 99, 3.6, 3.6), INK.snow, { tone: 1 }).paint(ellipse(31, 99, 1.6, 1.6), INK.bronze, { tone: 1 });
    p.paint(curve([[40, 68], [56, 68], [58, 76], [48, 80], [38, 76]]), INK.black, { tone: 0.8 });
    head(p, INK.pale, { wide: 20, chin: 72, jaw: 12 });
    features(p, INK.pale, { brow: 1, open: 4, thick: 2, nose: 12 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 30], [48 + side * 24, 46], [48 + side * 19, 44], [48 + side * 18, 32]]), INK.leather, { tone: 0, detail: strands });
    p.paint(curve([[36, 28], [58, 28], [54, 34], [47, 41], [48, 33], [40, 35]]), INK.leather, { tone: 0.1, detail: strands });
    p.paint(curve([[3, 31], [10, 17], [28, 4], [48, -1], [68, 4], [86, 17], [93, 31], [74, 30], [48, 27], [22, 30]]), INK.black, { tone: 0.8 }).paint(curve([[3, 31], [22, 26], [48, 23], [74, 26], [93, 31], [74, 32], [48, 29], [22, 32]]), INK.black, { tone: 1.8 });
    p.paint(limb(66, 8, 1.4, 64, 24, 1.4), INK.bronze, { tone: 0.8 }); cockade(p, 65, 13, [INK.rome, INK.snow, INK.france]);
  },

  // 아군
  junot: man({ skin: INK.pale, frame: [20, 74, 9], brow: 0.8, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'hussar:rome', wear: 'coat:france:cream' }),
  marmont: man({ skin: INK.pale, frame: [20, 72, 12], brow: 0.8, open: 5, thick: 3, nose: 11, hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  muiron: man({ skin: INK.pale, frame: [20, 74, 9], brow: -0.2, open: 4, thick: 1, nose: 10, hair: 'hair', hat: 'bare:short', wear: 'coat:france:rome' }),
  dugommier: man({ frame: [23, 74, 14], brow: 1.4, open: 3, thick: 3, nose: 12, mouth: 'frown', hair: 'snow', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:rome' }),
  victor: man({ frame: [23, 72, 14], brow: 1.0, open: 5, thick: 3, nose: 12, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:rome' }),
  massena: man({ skin: INK.tan, frame: [19, 75, 10], brow: 1.4, open: 3, thick: 2, nose: 11, mouth: 'frown', hair: 'hair', hat: 'bare:short', wear: 'coat:france:rome' }),
  suchet: man({ frame: [19, 73, 12], brow: 0.8, open: 3, thick: 2, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:cream' }),
  cervoni: man({ skin: INK.tan, frame: [21, 73, 12], brow: 2.0, open: 3, thick: 3, nose: 10, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:rome' }),
  desgenettes: man({ skin: INK.pale, frame: [20, 75, 9], brow: 1.2, open: 3, thick: 3, nose: 12, hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'suit:black:rome' }),
  murat: man({ frame: [20, 73, 11], brow: 0.2, open: 4, thick: 2, nose: 11, mouth: 'smile', extra: 'curls', hair: 'hair', whisker: 'w', hat: 'plume', wear: 'hussar:pompey' }),
  augereau: man({ frame: [22, 74, 15], brow: 2.0, open: 4, thick: 2, nose: 13, mouth: 'frown', hair: 'silver', hat: 'bicorne:tri', wear: 'coat:france:rome' }),
  serurier: man({ frame: [20, 76, 8], brow: 1.0, open: 5, thick: 2, nose: 12, mouth: 'frown', extra: 'scar', hair: 'snow', hat: 'bicorne:none', wear: 'coat:france:rome' }),
  laharpe: man({ frame: [19, 74, 12], brow: 0.8, open: 4, thick: 2, nose: 12, hair: 'straw', whisker: 'w', hat: 'bare:tail', wear: 'coat:france:rome' }),
  joubert: man({ skin: INK.pale, frame: [19, 74, 9], brow: 0.4, open: 4, thick: 1, nose: 10, hair: 'hair', hat: 'bicorne:tri', wear: 'coat:france:rome' }),
  lannes: man({ frame: [20, 72, 9], brow: 1.2, open: 4, thick: 2, nose: 11, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:france:rome' }),
  berthier: man({ frame: [21, 73, 15], brow: 0.2, open: 3, thick: 3, nose: 11, hair: 'hair', hat: 'bare:curl', wear: 'coat:france:cream' }),
  rampon: man({ frame: [20, 73, 9], brow: 2.0, open: 5, thick: 2, nose: 10, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'shako:rome', wear: 'coat:france:cream' }),
  kilmaine: man({ skin: INK.pale, frame: [18, 74, 8], brow: 0.4, open: 5, thick: 2, nose: 12, hair: 'copper', whisker: 'w', hat: 'czapka:leaf', wear: 'hussar:leaf' }),
  bessieres: man({ skin: INK.pale, frame: [19, 74, 12], brow: 0.4, open: 4, thick: 2, nose: 10, hair: 'snow', hat: 'bare:tail', wear: 'hussar:leaf' }),
  duroc: man({ skin: INK.pale, frame: [19, 74, 9], brow: 0.2, open: 4, thick: 1, nose: 11, hair: 'hair', hat: 'bicorne:none', wear: 'coat:france:cream' }),
  sulkowski: man({ skin: INK.pale, frame: [20, 73, 10], brow: 0.4, open: 3, thick: 2, nose: 11, mouth: 'smile', hair: 'straw', whisker: 'm', hat: 'czapka:rome', wear: 'hussar:france' }),
  kleber: man({ frame: [22, 74, 16], brow: 1.0, open: 3, thick: 2, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'bare:mane', wear: 'coat:france:rome' }),
  desaix: man({ skin: INK.tan, frame: [18, 75, 8], brow: 0.4, open: 3, thick: 2, nose: 11, extra: 'scar', hair: 'hair', hat: 'bare:long', wear: 'coat:france:none' }),
  bon: man({ frame: [21, 73, 10], brow: 2.2, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:rome' }),
  reynier: man({ skin: INK.pale, frame: [18, 74, 8], brow: 1.4, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:france:rome' }),
  caffarelli: man({ frame: [21, 72, 14], brow: 1.0, open: 3, thick: 2, nose: 12, mouth: 'smile', hair: 'silver', hat: 'bare:curl', wear: 'coat:black:rome' }),
  larrey: man({ frame: [19, 73, 9], brow: 0.8, open: 3, thick: 3, nose: 12, hair: 'hair', whisker: 'w', hat: 'bare:mane', wear: 'suit:france:black' }),
  lasalle: man({ frame: [19, 73, 10], brow: 0.4, open: 5, thick: 3, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'M', hat: 'hussar:leaf', wear: 'hussar:leaf' }),
  davout: man({ frame: [19, 73, 12], brow: 1.0, open: 5, thick: 2, nose: 12, mouth: 'frown', extra: 'glasses', hair: 'hair', whisker: 'w', hat: 'bare:bald', wear: 'coat:france:rome' }),
  eugene: man({ skin: INK.pale, frame: [19, 74, 9], brow: 1.4, open: 4, thick: 1, nose: 10, mouth: 'smile', hair: 'hazel', whisker: 'm', hat: 'bicorne:none', wear: 'hussar:leaf' }),
  rapp: man({ frame: [21, 73, 12], brow: 0.2, open: 4, thick: 3, nose: 12, extra: 'scar', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'hussar:leaf' }),
  kellermann: man({ frame: [19, 76, 9], brow: 2.2, open: 5, thick: 3, nose: 12, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'helmet:bronze', wear: 'breast:france' }),
  soult: man({ frame: [22, 73, 14], brow: 2.0, open: 5, thick: 3, nose: 12, mouth: 'frown', hair: 'hazel', hat: 'bare:short', wear: 'coat:france:rome' }),
  ney: man({ skin: INK.pale, frame: [19, 74, 10], brow: 0.6, open: 3, thick: 2, nose: 11, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'coat:france:rome' }),
  bernadotte: man({ frame: [19, 72, 9], brow: 1.0, open: 5, thick: 3, nose: 15, hair: 'hair', whisker: 'w', hat: 'bare:mane', wear: 'coat:france:rome' }),
  mortier: man({ skin: INK.pale, frame: [19, 77, 12], brow: 0.2, open: 3, thick: 3, nose: 10, mouth: 'smile', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  oudinot: man({ frame: [21, 73, 10], brow: 0.6, open: 3, thick: 3, nose: 11, mouth: 'frown', extra: 'scar', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:france:rome' }),
  percy: man({ frame: [21, 74, 9], brow: 0.0, open: 5, thick: 3, nose: 12, hair: 'snow', hat: 'bare:bald', wear: 'suit:black:leaf' }),
  vandamme: man({ skin: INK.tan, frame: [22, 74, 15], brow: 1.0, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:rome' }),
  sainthilaire: man({ skin: INK.pale, frame: [21, 73, 10], brow: 1.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:france:rome' }),
  lefebvre: man({ frame: [23, 74, 14], brow: -0.2, open: 4, thick: 3, nose: 11, mouth: 'smile', hair: 'snow', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  senarmont: man({ frame: [19, 72, 10], brow: 2.0, open: 3, thick: 3, nose: 12, mouth: 'frown', hair: 'hazel', whisker: 'm', hat: 'shako:rome', wear: 'coat:qin:rome' }),
  friant: man({ frame: [19, 73, 12], brow: 0.0, open: 3, thick: 2, nose: 11, hair: 'silver', whisker: 'w', hat: 'bearskin', wear: 'coat:france:cream' }),
  grouchy: man({ skin: INK.pale, frame: [19, 76, 9], brow: -0.2, open: 4, thick: 2, nose: 10, hair: 'hazel', whisker: 'w', hat: 'bicorne:snow', wear: 'breast:france' }),
  kozietulski: man({ skin: INK.pale, frame: [21, 73, 9], brow: 1.6, open: 4, thick: 1, nose: 10, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'czapka:france', wear: 'coat:france:rome' }),
  mouton: man({ frame: [20, 77, 11], brow: 2.0, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'silver', hat: 'bare:short', wear: 'coat:france:cream' }),
  macdonald: man({ skin: INK.pale, frame: [20, 73, 9], brow: 0.2, open: 3, thick: 3, nose: 15, hair: 'silver', hat: 'bare:curl', wear: 'coat:france:rome' }),
  nansouty: man({ frame: [21, 73, 9], brow: 1.4, open: 3, thick: 2, nose: 11, hair: 'hazel', whisker: 'w', hat: 'helmet:steel', wear: 'breast:france' }),
  bertrand: man({ frame: [21, 73, 10], brow: 0.2, open: 4, thick: 2, nose: 10, hair: 'hair', hat: 'bare:bald', wear: 'coat:black:rome' }),
  drouot: man({ skin: INK.pale, frame: [21, 73, 12], brow: 0.4, open: 5, thick: 3, nose: 10, hair: 'hair', hat: 'bearskin', wear: 'coat:qin:rome' }),
  poniatowski: man({ frame: [21, 72, 12], brow: 1.2, open: 4, thick: 3, nose: 12, hair: 'hair', whisker: 'm', hat: 'czapka:rome', wear: 'coat:france:cream' }),
  lariboisiere: man({ frame: [19, 74, 12], brow: 2.2, open: 4, thick: 2, nose: 11, mouth: 'frown', hair: 'snow', hat: 'bicorne:tri', wear: 'coat:qin:rome' }),
  eble: man({ frame: [20, 76, 7], brow: 1.2, open: 3, thick: 3, nose: 12, hair: 'snow', whisker: 'w', hat: 'bicorne:none', wear: 'coat:qin:rome' }),
  morand: man({ frame: [19, 72, 12], brow: 0.8, open: 3, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'shako:snow', wear: 'coat:france:rome' }),
  lauriston: man({ skin: INK.pale, frame: [22, 74, 15], brow: 0.2, open: 4, thick: 2, nose: 10, hair: 'hazel', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:qin:rome' }),
  gerard: man({ frame: [21, 74, 10], brow: 0.4, open: 5, thick: 3, nose: 10, hair: 'hazel', whisker: 'm', hat: 'bare:short', wear: 'coat:france:rome' }),
  gourgaud: man({ skin: INK.pale, frame: [19, 74, 9], brow: 0.6, open: 4, thick: 1, nose: 11, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'bearskin', wear: 'coat:qin:rome' }),
  cambronne: man({ frame: [20, 74, 11], brow: 0.6, open: 4, thick: 2, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'bearskin', wear: 'coat:france:rome' }),
  reille: man({ frame: [19, 74, 12], brow: 0.4, open: 3, thick: 2, nose: 14, hair: 'silver', whisker: 'w', hat: 'bare:tail', wear: 'coat:france:rome' }),
  erlon: man({ frame: [20, 72, 10], brow: -0.2, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bare:bald', wear: 'coat:france:rome' }),

  // 툴롱, 이탈리아
  ohara: man({ skin: INK.pale, frame: [22, 74, 16], brow: 0.6, open: 5, thick: 2, nose: 10, hair: 'snow', hat: 'bicorne:none', wear: 'coat:britain:france' }),
  dundas: man({ skin: INK.pale, frame: [20, 76, 10], brow: 0.8, open: 3, thick: 2, nose: 11, mouth: 'frown', hair: 'snow', hat: 'bare:tail', wear: 'coat:britain:cream' }),
  sidneysmith: man({ skin: INK.pale, frame: [20, 74, 9], brow: 0.6, open: 5, thick: 2, nose: 12, mouth: 'smile', extra: 'curls', hair: 'hair', hat: 'round', wear: 'coat:qin:snow' }),
  gravina: man({ skin: INK.tan, frame: [20, 73, 9], brow: 1.0, open: 5, thick: 3, nose: 13, hair: 'snow', hat: 'bicorne:rome', wear: 'coat:qin:rome' }),
  danican: man({ frame: [19, 74, 9], brow: 1.2, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'round', wear: 'suit:leaf:cream' }),
  lafond: man({ skin: INK.pale, frame: [20, 73, 9], brow: 1.8, open: 4, thick: 1, nose: 10, mouth: 'frown', hair: 'hair', hat: 'kerchief:snow', wear: 'suit:royalist:snow' }),
  argenteau: man({ frame: [19, 73, 10], brow: 1.4, open: 3, thick: 3, nose: 10, mouth: 'frown', hair: 'snow', hat: 'bicorne:none', wear: 'coat:austria:rome' }),
  provera: man({ frame: [22, 73, 13], brow: 0.2, open: 5, thick: 2, nose: 12, hair: 'snow', hat: 'bicorne:leaf', wear: 'coat:austria:leaf' }),
  delcarretto: man({ skin: INK.pale, frame: [19, 72, 9], brow: 0.6, open: 5, thick: 1, nose: 10, mouth: 'shout', hair: 'hair', hat: 'bare:tail', wear: 'coat:sardinia:rome' }),
  wukassowich: man({ frame: [19, 74, 12], brow: 2.2, open: 3, thick: 2, nose: 10, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'shako:yellow', wear: 'coat:austria:leaf' }),
  colli: man({ skin: INK.pale, frame: [19, 76, 10], brow: 1.4, open: 4, thick: 3, nose: 12, hair: 'silver', hat: 'bandage', wear: 'coat:austria:rome' }),
  beaulieu: man({ skin: INK.pale, frame: [18, 74, 10], brow: 0.8, open: 4, thick: 2, nose: 11, mouth: 'frown', extra: 'old', hair: 'snow', hat: 'bicorne:leaf', wear: 'coat:austria:rome' }),
  liptay: man({ frame: [20, 74, 12], brow: 2.0, open: 5, thick: 3, nose: 10, mouth: 'shout', hair: 'hazel', whisker: 'M', hat: 'shako:yellow', wear: 'coat:austria:qi' }),
  sebottendorf: man({ frame: [21, 73, 12], brow: 1.0, open: 3, thick: 2, nose: 12, hair: 'silver', hat: 'bicorne:leaf', wear: 'coat:austria:qi' }),
  pavianLeader: man({ skin: INK.tan, frame: [20, 72, 11], brow: 1.0, open: 4, thick: 3, nose: 10, mouth: 'shout', hair: 'hair', whisker: 'f', hat: 'slouch', wear: 'shirt:leather' }),
  wurmser: man({ skin: INK.pale, frame: [21, 73, 9], brow: 0.0, open: 4, thick: 3, nose: 10, mouth: 'smile', extra: 'old', hair: 'snow', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:leaf' }),
  quasdanovich: man({ frame: [19, 73, 10], brow: 2.0, open: 3, thick: 2, nose: 12, mouth: 'frown', hair: 'silver', whisker: 'M', hat: 'bicorne:leaf', wear: 'coat:austria:leaf' }),
  davidovich: man({ frame: [19, 72, 11], brow: 0.4, open: 4, thick: 2, nose: 12, hair: 'snow', whisker: 'M', hat: 'bare:tail', wear: 'coat:austria:rome' }),
  meszaros: man({ frame: [19, 72, 12], brow: 0.8, open: 4, thick: 2, nose: 11, mouth: 'shout', hair: 'silver', whisker: 'M', hat: 'hussar:qi', wear: 'hussar:qi' }),
  alvinczi: man({ frame: [19, 73, 12], brow: 2.2, open: 4, thick: 2, nose: 12, mouth: 'frown', extra: 'old', hair: 'snow', hat: 'bicorne:leaf', wear: 'coat:austria:rome' }),
  hohenzollern: man({ skin: INK.pale, frame: [19, 73, 10], brow: 0.4, open: 3, thick: 3, nose: 11, hair: 'hazel', hat: 'helmet:bronze', wear: 'breast:austria' }),
  lusignan: man({ skin: INK.pale, frame: [19, 76, 8], brow: 1.4, open: 5, thick: 3, nose: 11, mouth: 'smile', hair: 'silver', hat: 'helmet:black', wear: 'coat:austria:rome' }),
  bayalitsch: man({ frame: [21, 73, 16], brow: 2.0, open: 4, thick: 2, nose: 10, mouth: 'frown', hair: 'hazel', whisker: 'M', hat: 'shako:yellow', wear: 'coat:austria:rome' }),
  charles: man({ skin: INK.pale, frame: [19, 76, 9], brow: 1.4, open: 4, thick: 1, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bicorne:leaf', wear: 'coat:austria:rome' }),

  // 이집트
  koraim: man({ skin: INK.horse, frame: [21, 72, 11], brow: 0.2, open: 3, thick: 3, nose: 10, hair: 'hair', whisker: 'f', hat: 'turban:snow', wear: 'kaftan:leaf' }),
  muradbey: man({ skin: INK.tan, frame: [21, 73, 12], brow: 0.6, open: 5, thick: 2, nose: 11, mouth: 'shout', extra: 'scar', hair: 'straw', whisker: 'F', hat: 'turban:rome', wear: 'kaftan:mamluk' }),
  ibrahimbey: man({ skin: INK.tan, frame: [20, 75, 9], brow: 1.0, open: 5, thick: 2, nose: 11, mouth: 'frown', hair: 'snow', whisker: 'F', hat: 'turban:snow', wear: 'kaftan:carthage' }),
  cairoLeader: man({ skin: INK.horse, frame: [21, 74, 12], brow: 1.2, open: 3, thick: 2, nose: 10, mouth: 'shout', hair: 'hair', whisker: 'F', hat: 'turban:leaf', wear: 'kaftan:cream' }),
  arishCommander: man({ skin: INK.tan, frame: [19, 73, 9], brow: 1.8, open: 5, thick: 2, nose: 10, mouth: 'frown', hair: 'hair', whisker: 'M', hat: 'fez', wear: 'kaftan:rome' }),
  jaffaCommander: man({ skin: INK.tan, frame: [21, 74, 12], brow: 0.8, open: 3, thick: 3, nose: 10, hair: 'hazel', whisker: 'f', hat: 'turban:yellow', wear: 'kaftan:qi' }),
  jezzar: man({ skin: INK.tan, frame: [20, 73, 9], brow: 1.6, open: 5, thick: 3, nose: 15, mouth: 'frown', hair: 'snow', whisker: 'F', hat: 'turban:snow', wear: 'kaftan:lu' }),
  phelippeaux: man({ skin: INK.pale, frame: [19, 74, 7], brow: 0.0, open: 5, thick: 2, nose: 12, hair: 'hair', hat: 'bare:short', wear: 'coat:qin:rome' }),
  abdullahPasha: man({ skin: INK.tan, frame: [23, 74, 14], brow: 0.8, open: 3, thick: 3, nose: 12, hair: 'silver', whisker: 'F', hat: 'turban:rome', wear: 'kaftan:ottoman' }),
  mustafaPasha: man({ skin: INK.tan, frame: [21, 72, 11], brow: 1.0, open: 3, thick: 3, nose: 15, extra: 'bandhand', hair: 'snow', whisker: 'f', hat: 'turban:qi', wear: 'kaftan:rome' }),

  // 마렝고~프리틀란트
  bernkopf: man({ frame: [21, 74, 11], brow: 1.8, open: 3, thick: 2, nose: 11, mouth: 'frown', hair: 'hazel', whisker: 'M', hat: 'shako:rome', wear: 'coat:leather:rome' }),
  ott: man({ frame: [20, 74, 12], brow: 2.0, open: 5, thick: 2, nose: 12, mouth: 'shout', hair: 'silver', whisker: 'M', hat: 'hussar:black', wear: 'hussar:austria' }),
  melas: man({ skin: INK.pale, frame: [20, 72, 12], brow: 1.4, open: 4, thick: 3, nose: 11, mouth: 'frown', extra: 'old', hair: 'snow', hat: 'bicorne:leaf', wear: 'coat:austria:cream' }),
  zach: man({ skin: INK.pale, frame: [21, 72, 12], brow: 1.2, open: 5, thick: 2, nose: 10, extra: 'glasses', hair: 'silver', hat: 'bare:bald', wear: 'coat:austria:black' }),
  elsnitz: man({ frame: [21, 72, 10], brow: 1.4, open: 3, thick: 2, nose: 11, hair: 'snow', hat: 'helmet:black', wear: 'breast:austria' }),
  haddick: man({ skin: INK.pale, frame: [19, 73, 12], brow: 0.8, open: 5, thick: 3, nose: 11, hair: 'hazel', whisker: 'M', hat: 'bicorne:leaf', wear: 'coat:austria:qi' }),
  mack: man({ skin: INK.pale, frame: [19, 74, 8], brow: -1.2, open: 4, thick: 3, nose: 11, mouth: 'frown', hair: 'snow', hat: 'bare:tail', wear: 'coat:austria:rome' }),
  riesch: man({ frame: [20, 74, 10], brow: -1.2, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'snow', hat: 'helmet:black', wear: 'coat:austria:leaf' }),
  kutuzov: man({ frame: [21, 74, 14], brow: 0.8, open: 5, thick: 3, nose: 12, extra: 'patch', hair: 'snow', hat: 'cap:snow', wear: 'coat:russia:rome' }),
  bagration: man({ frame: [19, 72, 11], brow: 1.4, open: 4, thick: 2, nose: 15, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:russia:rome' }),
  dokhturov: man({ frame: [22, 72, 16], brow: 0.2, open: 3, thick: 3, nose: 10, hair: 'silver', hat: 'bare:bald', wear: 'coat:russia:rome' }),
  constantine: man({ skin: INK.pale, frame: [20, 72, 9], brow: 2.2, open: 3, thick: 2, nose: 8, mouth: 'shout', hair: 'straw', whisker: 'w', hat: 'helmet:black', wear: 'breast:russia' }),
  liechtenstein: man({ skin: INK.pale, frame: [19, 73, 11], brow: 0.0, open: 3, thick: 2, nose: 13, hair: 'hair', whisker: 'w', hat: 'helmet:bronze', wear: 'breast:austria' }),
  kollowrat: man({ skin: INK.pale, frame: [22, 72, 13], brow: 1.4, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bicorne:leaf', wear: 'coat:austria:black' }),
  miloradovich: man({ skin: INK.pale, frame: [21, 72, 9], brow: 0.6, open: 4, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:russia:cream' }),
  weyrother: man({ skin: INK.pale, frame: [19, 74, 10], brow: 0.6, open: 5, thick: 2, nose: 10, mouth: 'smile', extra: 'glasses', hair: 'hazel', hat: 'bare:tail', wear: 'coat:austria:qi' }),
  langeron: man({ frame: [19, 76, 9], brow: -0.2, open: 3, thick: 2, nose: 11, hair: 'silver', hat: 'bicorne:snow', wear: 'coat:russia:qi' }),
  hohenlohe: man({ skin: INK.pale, frame: [19, 73, 11], brow: -1.2, open: 3, thick: 3, nose: 10, mouth: 'frown', hair: 'snow', hat: 'bicorne:black', wear: 'coat:prussia:rome' }),
  tauentzien: man({ skin: INK.pale, frame: [21, 72, 9], brow: 0.0, open: 4, thick: 3, nose: 10, hair: 'silver', hat: 'bare:tail', wear: 'coat:prussia:cream' }),
  ruchel: man({ frame: [20, 73, 9], brow: 0.6, open: 5, thick: 2, nose: 11, mouth: 'shout', hair: 'silver', hat: 'bicorne:black', wear: 'coat:prussia:rome' }),
  grawert: man({ skin: INK.pale, frame: [19, 74, 11], brow: 1.6, open: 5, thick: 2, nose: 11, mouth: 'frown', extra: 'old', hair: 'snow', hat: 'bicorne:black', wear: 'coat:prussia:yellow' }),
  ostermann: man({ skin: INK.pale, frame: [20, 76, 8], brow: 1.4, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'shako:snow', wear: 'coat:russia:rome' }),
  bennigsen: man({ skin: INK.pale, frame: [18, 74, 10], brow: 1.2, open: 4, thick: 3, nose: 14, hair: 'silver', hat: 'bicorne:snow', wear: 'coat:russia:cream' }),
  barclay: man({ skin: INK.pale, frame: [18, 76, 7], brow: -0.2, open: 5, thick: 3, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bare:bald', wear: 'coat:russia:rome' }),
  tuchkov: man({ skin: INK.pale, frame: [19, 74, 9], brow: 0.4, open: 4, thick: 1, nose: 11, hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:russia:rome' }),
  lestocq: man({ frame: [19, 73, 9], brow: 1.0, open: 5, thick: 3, nose: 12, mouth: 'frown', hair: 'snow', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:prussia' }),
  sacken: man({ frame: [21, 73, 11], brow: 0.6, open: 5, thick: 3, nose: 13, hair: 'silver', hat: 'bicorne:snow', wear: 'coat:russia:black' }),
  gorchakov: man({ frame: [21, 73, 10], brow: 2.2, open: 4, thick: 3, nose: 11, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'cap:rome', wear: 'coat:russia:rome' }),
  platov: man({ skin: INK.tan, frame: [19, 75, 9], brow: 0.8, open: 5, thick: 2, nose: 10, mouth: 'smile', hair: 'silver', whisker: 'M', hat: 'papakha', wear: 'hussar:qi' }),
  uvarov: man({ skin: INK.pale, frame: [21, 74, 11], brow: 1.2, open: 3, thick: 2, nose: 12, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'coat:snow:rome' }),
  sanjuan: man({ skin: INK.tan, frame: [21, 73, 10], brow: 1.8, open: 5, thick: 2, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:qin:rome' }),
  morla: man({ frame: [21, 74, 12], brow: -1.2, open: 5, thick: 3, nose: 10, mouth: 'frown', hair: 'silver', hat: 'bicorne:rome', wear: 'coat:qin:yellow' }),

  // 1809
  hiller: man({ frame: [23, 72, 15], brow: 1.0, open: 5, thick: 2, nose: 11, mouth: 'frown', hair: 'silver', hat: 'bicorne:leaf', wear: 'coat:austria:rome' }),
  rosenberg: man({ skin: INK.pale, frame: [19, 74, 10], brow: 1.4, open: 5, thick: 2, nose: 15, hair: 'hazel', hat: 'bare:tail', wear: 'coat:austria:leaf' }),
  thierry: man({ skin: INK.pale, frame: [19, 72, 11], brow: -1.2, open: 4, thick: 2, nose: 10, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'shako:yellow', wear: 'coat:austria:cream' }),
  bellegarde: man({ skin: INK.pale, frame: [18, 76, 7], brow: -0.2, open: 3, thick: 2, nose: 11, hair: 'snow', hat: 'bicorne:leaf', wear: 'coat:austria:qi' }),
  klenau: man({ skin: INK.pale, frame: [19, 72, 9], brow: 1.0, open: 3, thick: 2, nose: 12, hair: 'silver', whisker: 'w', hat: 'helmet:black', wear: 'coat:austria:rome' }),
  nordmann: man({ frame: [19, 73, 9], brow: 2.2, open: 4, thick: 2, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'shako:yellow', wear: 'coat:austria:qi' }),
  reuss: man({ skin: INK.pale, frame: [19, 72, 11], brow: 2.2, open: 3, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:austria:rome' }),

  // 1812
  raevsky: man({ frame: [21, 73, 9], brow: 1.0, open: 3, thick: 2, nose: 14, hair: 'hazel', whisker: 'w', hat: 'bare:mane', wear: 'coat:russia:rome' }),
  neverovsky: man({ frame: [20, 74, 12], brow: 2.0, open: 3, thick: 2, nose: 12, mouth: 'frown', hair: 'hazel', whisker: 'M', hat: 'shako:rome', wear: 'coat:russia:rome' }),
  kutaisov: man({ skin: INK.pale, frame: [20, 74, 9], brow: 1.2, open: 4, thick: 1, nose: 12, mouth: 'smile', hair: 'hair', hat: 'bare:curl', wear: 'coat:russia:black' }),
  golitsyn: man({ skin: INK.pale, frame: [20, 74, 12], brow: 1.4, open: 5, thick: 2, nose: 15, hair: 'silver', whisker: 'w', hat: 'helmet:black', wear: 'coat:snow:rome' }),
  chichagov: man({ skin: INK.pale, frame: [20, 74, 7], brow: 0.6, open: 5, thick: 3, nose: 11, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:qin:snow' }),
  wittgenstein: man({ skin: INK.pale, frame: [20, 74, 12], brow: 0.4, open: 4, thick: 2, nose: 10, hair: 'straw', whisker: 'w', hat: 'cap:rome', wear: 'coat:russia:cream' }),
  chaplits: man({ frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, nose: 10, hair: 'hazel', whisker: 'M', hat: 'hussar:leaf', wear: 'hussar:rome' }),

  // 1813~1814
  blucher: man({ frame: [20, 74, 11], brow: 2.0, open: 4, thick: 3, nose: 10, mouth: 'shout', extra: 'old', hair: 'snow', whisker: 'M', hat: 'cap:rome', wear: 'coat:prussia:rome' }),
  gneisenau: man({ skin: INK.pale, frame: [19, 72, 12], brow: 1.2, open: 3, thick: 3, nose: 13, hair: 'hazel', whisker: 'w', hat: 'bare:mane', wear: 'coat:prussia:cream' }),
  yorck: man({ frame: [18, 75, 8], brow: 0.6, open: 5, thick: 2, nose: 11, mouth: 'frown', hair: 'snow', hat: 'bicorne:black', wear: 'coat:prussia:rome' }),
  kleist: man({ skin: INK.pale, frame: [20, 74, 12], brow: 0.2, open: 4, thick: 3, nose: 11, hair: 'snow', hat: 'bare:curl', wear: 'coat:prussia:rome' }),
  wurttembergEugen: man({ skin: INK.pale, frame: [20, 72, 9], brow: 0.0, open: 4, thick: 1, nose: 11, hair: 'straw', whisker: 'w', hat: 'shako:snow', wear: 'coat:russia:cream' }),
  schwarzenberg: man({ skin: INK.pale, frame: [21, 74, 16], brow: 1.4, open: 5, thick: 3, nose: 12, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bicorne:leaf', wear: 'coat:austria:rome' }),
  merveldt: man({ skin: INK.pale, frame: [21, 74, 9], brow: 1.2, open: 4, thick: 3, nose: 13, hair: 'silver', whisker: 'w', hat: 'shako:yellow', wear: 'coat:austria:leaf' }),
  gyulay: man({ frame: [21, 72, 14], brow: -0.2, open: 4, thick: 2, nose: 10, hair: 'hazel', whisker: 'M', hat: 'hussar:black', wear: 'hussar:rome' }),
  bianchi: man({ frame: [19, 73, 12], brow: 2.2, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:austria:black' }),
  wrede: man({ frame: [21, 74, 14], brow: 0.8, open: 4, thick: 2, nose: 12, mouth: 'shout', hair: 'silver', whisker: 'w', hat: 'bicorne:qi', wear: 'coat:water:rome' }),
  pahlen: man({ skin: INK.pale, frame: [20, 74, 9], brow: 1.0, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'bare:tail', wear: 'coat:russia:cream' }),
  olsufiev: man({ frame: [22, 72, 15], brow: -1.2, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'silver', hat: 'cap:cream', wear: 'coat:russia:rome' }),
  wurttemberg: man({ skin: INK.pale, frame: [19, 72, 11], brow: 0.8, open: 4, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:yellow', wear: 'coat:qin:yellow' }),
  vorontsov: man({ skin: INK.pale, frame: [18, 75, 10], brow: 0.6, open: 5, thick: 3, nose: 11, hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'coat:russia:black' }),
  winzingerode: man({ skin: INK.pale, frame: [21, 73, 11], brow: 2.2, open: 3, thick: 3, nose: 15, mouth: 'frown', hair: 'snow', whisker: 'm', hat: 'bare:mane', wear: 'coat:russia:qi' }),
  stpriest: man({ skin: INK.pale, frame: [21, 73, 9], brow: 1.2, open: 5, thick: 1, nose: 12, mouth: 'smile', hair: 'hair', hat: 'bicorne:snow', wear: 'coat:russia:rome' }),
  chernyshev: man({ skin: INK.pale, frame: [21, 74, 9], brow: 1.2, open: 4, thick: 1, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'papakha', wear: 'coat:snow:rome' }),
  bulow: man({ frame: [21, 72, 9], brow: 0.4, open: 4, thick: 2, nose: 11, mouth: 'smile', hair: 'silver', whisker: 'w', hat: 'bare:mane', wear: 'coat:prussia:rome' }),

  // 1815
  zieten: man({ skin: INK.pale, frame: [19, 72, 9], brow: 0.8, open: 3, thick: 2, nose: 12, hair: 'hazel', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:prussia' }),
  pirch: man({ frame: [19, 72, 10], brow: 1.0, open: 5, thick: 2, nose: 12, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'cap:rome', wear: 'coat:prussia:cream' }),
  thielmann: man({ skin: INK.pale, frame: [21, 72, 10], brow: 1.0, open: 4, thick: 2, nose: 15, hair: 'silver', whisker: 'w', hat: 'bicorne:black', wear: 'coat:prussia:yellow' }),
  wellington: man({ skin: INK.pale, frame: [19, 76, 9], brow: 0.0, open: 4, thick: 3, nose: 13, hair: 'hazel', whisker: 'w', hat: 'bicorne:none', wear: 'coat:qin:cream' }),
  picton: man({ frame: [23, 73, 13], brow: 1.0, open: 4, thick: 3, nose: 10, mouth: 'shout', hair: 'silver', whisker: 'w', hat: 'round', wear: 'coat:black:cream' }),
  uxbridge: man({ skin: INK.pale, frame: [20, 73, 12], brow: 1.2, open: 3, thick: 3, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'hussar:rome', wear: 'hussar:qi' }),
  ponsonby: man({ skin: INK.pale, frame: [21, 72, 9], brow: 0.2, open: 4, thick: 3, nose: 11, hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:qi' }),
  hill: man({ skin: INK.pale, frame: [21, 73, 15], brow: 0.4, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'snow', hat: 'bare:bald', wear: 'coat:britain:qi' }),
  macdonell: man({ frame: [22, 74, 16], brow: 0.8, open: 3, thick: 3, nose: 10, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:qi' }),
  baring: man({ frame: [21, 72, 10], brow: 1.4, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'hazel', whisker: 'm', hat: 'shako:leaf', wear: 'coat:leaf:black' }),
  maitland: man({ skin: INK.pale, frame: [21, 73, 9], brow: 0.4, open: 4, thick: 1, nose: 11, hair: 'straw', hat: 'shako:cream', wear: 'coat:britain:cream' }),
  colborne: man({ skin: INK.pale, frame: [18, 75, 9], brow: 1.0, open: 4, thick: 2, nose: 13, hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'coat:britain:yellow' }),

  // 병사
  soldierMusket: man({ frame: [20, 72, 9], brow: 1.4, open: 3, thick: 3, nose: 10, extra: 'belts', hair: 'hazel', hat: 'shako:team', wear: 'coat:team:cream' }),
  soldierCannon: man({ frame: [20, 72, 10], brow: 2.2, open: 3, thick: 2, nose: 11, mouth: 'frown', extra: 'belts', hair: 'hair', whisker: 'M', hat: 'cap:team', wear: 'coat:team:rome' }),

  // 이야기의 사람
  youngBonaparte: man({ skin: INK.pale, frame: [20, 69, 9], brow: 1.4, open: 6, thick: 1, nose: 8, hair: 'hazel', hat: 'bare:short', wear: 'suit:qi:rome' }),
  youngEugene: man({ skin: INK.pale, frame: [20, 69, 9], brow: -1.2, open: 6, thick: 1, nose: 8, mouth: 'frown', hair: 'hazel', hat: 'bare:curl', wear: 'suit:leaf:cream' }),
  bourrienne: man({ skin: INK.pale, frame: [19, 72, 11], brow: 0.2, open: 3, thick: 2, nose: 11, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bare:curl', wear: 'suit:leather:snow' }),
  barras: man({ skin: INK.pale, frame: [20, 74, 10], brow: 0.4, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'hair', hat: 'plume', wear: 'coat:rome:yellow' }),
  lucien: man({ skin: INK.pale, frame: [20, 73, 12], brow: 2.0, open: 3, thick: 2, nose: 11, mouth: 'shout', extra: 'glasses', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'suit:rome:snow' }),
  cobenzl: man({ skin: INK.pale, frame: [21, 72, 15], brow: -0.2, open: 5, thick: 3, nose: 10, mouth: 'smile', hair: 'snow', hat: 'bare:tail', wear: 'suit:lu:snow' }),
  monge: man({ frame: [20, 72, 9], brow: 1.2, open: 5, thick: 2, nose: 15, mouth: 'smile', hair: 'snow', hat: 'bare:mane', wear: 'suit:black:snow' }),
  pius7: man({ skin: INK.pale, frame: [18, 76, 10], brow: -1.2, open: 4, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', hat: 'skullcap', wear: 'robe:snow' }),
  hatzfeldtLady: man({ skin: INK.pale, frame: [20, 72, 9], brow: -1.2, open: 5, thick: 1, nose: 11, mouth: 'frown', lash: true, hair: 'straw', hat: 'lady:y', wear: 'gown:pompey' }),
  alexander1: man({ skin: INK.pale, frame: [19, 73, 9], brow: -0.2, open: 4, thick: 2, nose: 11, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:russia:rome' }),
  louise: man({ skin: INK.pale, frame: [20, 73, 9], brow: 1.4, open: 5, thick: 1, nose: 11, extra: 'scarf', lash: true, hair: 'straw', hat: 'lady:y', wear: 'gown:snow' }),
  walewska: man({ skin: INK.pale, frame: [19, 72, 9], brow: -1.2, open: 4, thick: 1, nose: 12, mouth: 'frown', lash: true, hair: 'hazel', hat: 'lady:b', wear: 'gown:rome' }),
  josephine: man({ skin: INK.pale, frame: [19, 72, 9], brow: 0.0, open: 5, thick: 1, nose: 11, mouth: 'smile', extra: 'tiara', lash: true, hair: 'hair', hat: 'lady:d', wear: 'gown:cream' }),
  marielouise: man({ skin: INK.pale, frame: [20, 73, 9], brow: 0.6, open: 4, thick: 1, nose: 12, extra: 'tiara', lash: true, hair: 'straw', hat: 'lady:l', wear: 'gown:water' }),
  letizia: man({ skin: INK.pale, frame: [20, 74, 9], brow: 0.6, open: 4, thick: 1, nose: 12, mouth: 'frown', lash: true, hair: 'silver', hat: 'veil', wear: 'gown:black' }),
  metternich: man({ skin: INK.pale, frame: [21, 73, 12], brow: 0.0, open: 4, thick: 3, nose: 14, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'suit:black:snow' }),
  caulaincourt: man({ skin: INK.pale, frame: [19, 72, 9], brow: -1.2, open: 3, thick: 2, nose: 10, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:snow' }),
  betsy: man({ skin: INK.pale, frame: [20, 69, 9], brow: 0.4, open: 6, thick: 1, nose: 8, mouth: 'smile', lash: true, hair: 'straw', hat: 'lady:l', wear: 'gown:dawn' }),
  sentry: man({ frame: [19, 73, 11], brow: -0.2, open: 4, thick: 3, nose: 12, mouth: 'smile', extra: 'belts', hair: 'silver', whisker: 'M', hat: 'bearskin', wear: 'coat:france:snow' }),
  guide: man({ skin: INK.tan, frame: [19, 74, 9], brow: 1.0, open: 4, thick: 1, nose: 10, mouth: 'smile', hair: 'hazel', hat: 'slouch', wear: 'shirt:leaf' }),
  soldier5th: man({ frame: [20, 72, 12], brow: 1.0, open: 5, thick: 3, nose: 11, extra: 'belts', hair: 'silver', whisker: 'M', hat: 'shako:france', wear: 'coat:france:snow' }),
  lascases: man({ skin: INK.pale, frame: [18, 76, 7], brow: 0.0, open: 3, thick: 2, nose: 12, hair: 'silver', hat: 'bare:bald', wear: 'suit:qin:snow' }),
};
