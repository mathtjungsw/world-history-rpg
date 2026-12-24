import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { strands } from './portrait-parts.js';
import { EXTRA, HAT, WEAR, man } from './portraits-napoleon.js';
import './portraits-washington.js';
import './portraits-wellington.js';

// 락슈미바이 편의 인물. 라니의 금 귀고리와 흰 옷은 존 랭의 글을, 영국군의 돌빛 옷과 천을 씌운 군모는 로우의 글을 따랐다.
// 나머지 얼굴과 차림새는 게임용 각색이다. 얼굴과 옷의 바탕은 나폴레옹, 조지 워싱턴, 웰링턴 편의 것을 함께 쓴다.

const shoulders = [[4, 104], [8, 86], [24, 76], [40, 71], [56, 71], [72, 76], [88, 86], [92, 104]];
const fold = (x, y) => (Math.floor(x * 0.9 + y * 0.5) % 8 === 0 ? -0.9 : 0.1);
const winding = (slope, gap) => (x, y) => { const at = (y + x * slope) % gap; return at < 1 ? -1.6 : at < 2 ? 0.8 : 0.1; };
const named = (tag, team) => (tag === 'team' ? team : INK[tag]);

Object.assign(HAT, {
  // 한쪽이 높고 뒤로 끝을 늘어뜨린 분델칸드의 터번
  safa(p, tag, team) {
    const ink = named(tag, team);
    p.paint(curve([[70, 22], [82, 32], [86, 52], [80, 72], [72, 68], [74, 48], [68, 32]]), ink, { tone: -0.2, detail: fold });
    p.paint(curve([[18, 33], [15, 17], [26, 3], [44, -3], [66, -5], [80, 6], [80, 26], [70, 32], [54, 22], [36, 29]]), ink, { tone: 0.5, detail: winding(0.5, 7) });
    p.paint(curve([[18, 33], [30, 18], [48, 9], [70, 3], [79, 9], [62, 14], [44, 21], [28, 31]]), ink, { tone: 1, detail: winding(0.5, 7) });
  },
  // 페슈와의 신하들이 쓰던 납작하고 앞이 솟은 붉은 모자
  pagdi(p, tag, team) {
    const ink = named(tag, team);
    p.paint(curve([[17, 28], [20, 14], [34, 8], [62, 8], [76, 14], [79, 28], [64, 22], [48, 20], [32, 22]]), ink, { tone: 0.4, detail: winding(0.12, 5) });
    p.paint(curve([[30, 12], [40, 0], [52, -5], [62, -2], [66, 10], [50, 13]]), ink, { tone: 0.9, detail: winding(-0.4, 5) });
    p.paint(limb(20, 26, 1.6, 48, 19, 1.8), INK.bronze, { tone: 1 }).paint(limb(48, 19, 1.8, 76, 26, 1.6), INK.bronze, { tone: 0.8 });
  },
  // 천을 씌우고 목 뒤를 가린 군모
  havelock(p, tag, team) {
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 23, 24], [48 + side * 32, 34], [48 + side * 35, 62], [48 + side * 28, 72], [48 + side * 23, 56], [48 + side * 24, 38]]), INK.cream, { tone: side < 0 ? 0.3 : -0.3, detail: fold });
    p.paint(curve([[22, 28], [21, 10], [32, 2], [64, 2], [75, 10], [74, 28], [48, 21]]), INK.cream, { tone: 0.7, detail: (x) => (Math.floor(x) % 13 === 0 ? -0.8 : 0.1) });
    p.paint(limb(24, 26, 2.4, 48, 20.6, 2.4), named(tag, team), { tone: 0.2 }).paint(limb(48, 20.6, 2.4, 72, 26, 2.4), named(tag, team), { tone: 0 });
    p.paint(curve([[25, 32], [27, 27], [48, 23], [69, 27], [71, 32], [48, 29]]), INK.black, { tone: 1.2 }).paint(ellipse(48, 12, 4.4, 4.8), INK.bronze, { tone: 0.9 });
  },
  // 볕을 가리는 둥근 헬멧
  sola(p, tag, team) {
    p.paint(curve([[23, 24], [26, 4], [38, -6], [58, -6], [70, 4], [73, 24], [48, 18]]), INK.cream, { tone: 0.8, detail: (x) => (Math.abs((x - 48) % 11) < 0.7 ? -0.8 : 0.1) });
    p.paint(limb(24, 20, 3, 48, 16, 3), named(tag, team), { tone: 0.5, detail: fold }).paint(limb(48, 16, 3, 72, 20, 3), named(tag, team), { tone: 0.2, detail: fold });
    p.paint(curve([[7, 34], [22, 23], [48, 18], [74, 23], [89, 34], [70, 31], [48, 27], [26, 31]]), INK.cream, { tone: 1.1 }).paint(ellipse(48, -6, 3.6, 3), INK.bronze, { tone: 1 });
  },
  // 가르마를 탄 머리 위로 덮은 사리 자락. 테두리는 금빛이다
  sari(p, tag, team) {
    p.paint(curve([[23, 52], [23, 28], [33, 13], [48, 9], [63, 13], [73, 28], [73, 52], [68, 40], [59, 28], [48, 17], [37, 28], [28, 40]]), INK.hair, { tone: 0.6, detail: strands });
    const edge = [[48, 10], [66, 15], [76, 31], [78, 54], [76, 74]];
    p.paint(curve([[8, 104], [12, 60], [17, 24], [30, 6], [48, 0], [66, 6], [79, 24], [84, 60], [88, 104], [76, 90], [76, 54], [73, 31], [64, 16], [48, 11], [32, 16], [23, 31], [20, 54], [20, 90]]), named(tag, team), { tone: 0.4, detail: fold });
    for (const side of [-1, 1]) edge.slice(1).forEach(([x, y], i) => p.paint(limb(48 + side * (edge[i][0] - 48), edge[i][1], 1.5, 48 + side * (x - 48), y, 1.5), INK.bronze, { tone: 1, detail: (a, b) => (Math.floor(b + a) % 4 === 0 ? -1.2 : 0.2) }));
  },
  // 쪽을 진 머리에 꽃을 꽂았다
  bun(p) {
    p.paint(ellipse(70, 17, 11, 10), INK.hair, { tone: 0.4, detail: strands });
    p.paint(curve([[24, 52], [23, 28], [33, 12], [48, 8], [63, 12], [73, 28], [72, 52], [67, 40], [59, 27], [48, 16], [37, 27], [29, 40]]), INK.hair, { tone: 0.6, detail: strands });
    for (const [x, y] of [[62, 10], [68, 7], [75, 9], [80, 14], [81, 21]]) p.paint(ellipse(x, y, 3, 2.8), INK.snow, { tone: 1 }).paint(ellipse(x, y, 0.9, 0.9), INK.dawn, { tone: 1.2, edge: false });
  },
  // 아이의 작은 모자. 금실로 수를 놓았다
  topi(p, tag, team) {
    p.paint(curve([[24, 42], [23, 28], [34, 17], [62, 17], [73, 28], [72, 42], [66, 32], [48, 29], [30, 32]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(curve([[24, 27], [26, 12], [38, 4], [58, 4], [70, 12], [72, 27], [48, 21]]), named(tag, team), { tone: 0.6 }).paint(limb(25, 25, 2, 48, 20, 2), INK.bronze, { tone: 1.1 }).paint(limb(48, 20, 2, 71, 25, 2), INK.bronze, { tone: 0.9 });
    for (const [x, y] of [[36, 14], [48, 11], [60, 14]]) p.paint(ellipse(x, y, 2, 2), INK.bronze, { tone: 1.3 });
  },
});

Object.assign(WEAR, {
  // 한쪽 어깨로 넘긴 사리
  sari(p, main, trim, skin) {
    p.paint(curve(shoulders), trim, { tone: 0.4, detail: fold });
    p.paint(curve([[33, 70], [63, 70], [60, 80], [48, 86], [36, 80]]), skin, { tone: 0.2 });
    p.paint(curve([[56, 72], [74, 76], [89, 86], [94, 104], [6, 104], [12, 98], [40, 90]]), main, { tone: 0.4, detail: (x, y) => (Math.floor(x * 0.6 + y * 1.1) % 7 === 0 ? -1 : 0.2) });
    p.paint(limb(57, 73, 1.6, 41, 90, 1.6), INK.bronze, { tone: 1 }).paint(limb(41, 90, 1.6, 9, 100, 1.6), INK.bronze, { tone: 0.8 });
    for (const [x, y] of [[36, 77], [40, 82], [46, 85.4], [52, 84.6], [57, 80], [60, 76]]) p.paint(ellipse(x, y, 1.9, 1.9), INK.snow, { tone: 1 });
  },
  // 목까지 여민 외줄 단추의 야전복과 어깨띠
  tunic(p, main, trim) {
    p.paint(curve(shoulders), main, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.2) % 14 === 0 ? -0.9 : 0.1) });
    p.paint(curve([[35, 74], [37, 65], [59, 65], [61, 74], [48, 79]]), trim, { tone: 0.3 });
    p.paint(limb(48, 78, 0.9, 48, 104, 0.9), main, { tone: -1.6, edge: false });
    for (const y of [82, 89, 96, 103]) p.paint(ellipse(48, y, 1.9, 1.9), INK.bronze, { tone: 1.2 });
    p.paint(limb(72, 77, 3, 22, 104, 3), INK.leather, { tone: 0.6 });
    for (const side of [-1, 1]) p.paint(limb(48 + side * 26, 79, 3, 48 + side * 40, 85, 3), trim, { tone: 0.5 }).paint(ellipse(48 + side * 28, 80, 1.3, 1.3), INK.bronze, { tone: 1.3 });
    // 윗주머니
    p.paint(limb(62, 93, 0.8, 76, 93, 0.8), main, { tone: -1.4, edge: false }).paint(ellipse(69, 95, 1.2, 1.2), INK.bronze, { tone: 1 });
  },
  // 맨 어깨에 걸친 수행자의 천
  sadhu(p, main, _, skin) {
    p.paint(curve(shoulders), skin, { tone: 0.2 });
    p.paint(curve([[62, 72], [76, 77], [90, 87], [94, 104], [30, 104], [48, 92]]), main, { tone: 0.5, detail: fold });
    for (let i = 0; i < 11; i += 1) { const a = 0.35 + i * 0.244; p.paint(ellipse(48 - Math.cos(a) * 19, 74 + Math.sin(a) * 17, 2.3, 2.3), INK.leather, { tone: 0.7 }); }
  },
});

Object.assign(EXTRA, {
  // 이마의 붉은 점과 흰 줄
  tilak(p) { p.paint(limb(48, 27, 1.1, 48, 34, 1.3), INK.rome, { tone: 1, edge: false }); },
  ash(p) { for (const y of [27, 30, 33]) p.paint(limb(40, y, 0.8, 56, y, 0.8), INK.snow, { tone: 0.6, edge: false }); p.paint(ellipse(48, 30, 1.6, 1.8), INK.rome, { tone: 1, edge: false }); },
  earring(p) { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 23, 58, 2.8, 3.6), INK.bronze, { tone: 1.3 }).paint(ellipse(48 + side * 23, 58, 1.1, 1.8), INK.leather, { tone: -0.6, edge: false }); },
  pearls(p) { for (const [r, d] of [[15, 0], [19, 6]]) for (let i = 0; i < 9; i += 1) { const a = 0.3 + i * 0.317; p.paint(ellipse(48 - Math.cos(a) * r, 73 + d * 0.4 + Math.sin(a) * (r * 0.7), 1.9, 1.9), INK.snow, { tone: 1 }); } },
  jewel(p) { p.paint(curve([[44, 8], [42, -6], [48, -14], [54, -6], [52, 8]]), INK.snow, { tone: 0.8, detail: strands }).paint(ellipse(48, 10, 5, 5.4), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 10, 2.5, 2.9), INK.leaf, { tone: 1.2 }); },
  // 앞에 선 포신과 불심지
  linstock(p) { p.paint(limb(82, 104, 2, 86, 58, 2), INK.leather, { tone: 0.7 }).paint(ellipse(86, 55, 3, 3.4), INK.jin, { tone: 1.6 }).paint(ellipse(86, 54, 1.5, 1.9), INK.dawn, { tone: 2.6, edge: false }); },
  sword(p) { p.paint(curve([[78, 104], [84, 84], [84, 64], [80, 50], [90, 63], [91, 84], [87, 104]]), INK.steel, { tone: 0.9 }); },
  gauze(p) { p.paint(limb(24, 27, 4.4, 72, 33, 4.4), INK.snow, { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.3) % 4 === 0 ? -1 : 0.2) }).paint(ellipse(64, 32, 4, 3), INK.rome, { tone: 0.5, edge: false }); },
  // 두 손으로 안은 성벽의 돌
  block(p) { p.paint(shape([[16, 88], [62, 84], [66, 106], [18, 108]], { round: 0.15 }), INK.stone, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.7 + y * 1.3) % 9 === 0 ? -0.9 : 0.2) }); for (const y of [94, 98, 102]) p.paint(limb(56, y, 2.2, 66, y - 0.6, 2.2), INK.mahogany, { tone: 0.6 }); },
  books(p) { [[INK.rome, 92], [INK.leaf, 98], [INK.yellow, 104]].forEach(([one, y]) => p.paint(shape([[24, y - 3], [72, y - 4], [73, y + 1], [25, y + 2]], { round: 0.1 }), INK.cream, { tone: 0.8 }).paint(limb(24, y - 3, 1.3, 72, y - 4, 1.3), one, { tone: 0.8 })); },
  pad(p) { p.paint(shape([[60, 84], [80, 80], [86, 102], [66, 106]], { round: 0.1 }), INK.cream, { tone: 1, detail: (x, y) => (Math.floor(y + x * 0.18) % 4 === 0 ? -1.6 : 0.1) }).paint(limb(74, 100, 1, 88, 78, 0.8), INK.black, { tone: 1 }); },
});

const T = INK.tan;
const H = INK.mahogany;
const officer = (more) => man({ frame: [21, 74, 11], hair: 'hazel', whisker: 'w', hat: 'havelock:raj', wear: 'tunic:raj:raj', ...more });

export const LAKSHMIBAI = {
  // 잔시
  lakshmibai: man({ skin: T, frame: [20, 71, 8], brow: 0.9, open: 6, thick: 2, nose: 11, lash: true, extra: 'pearls earring jewel sword', hair: 'hair', hat: 'safa:snow', wear: 'jama:rome:bronze' }),
  ghausKhan: man({ skin: H, frame: [22, 74, 12], brow: 0.6, open: 4, thick: 3, nose: 14, extra: 'old linstock', hair: 'silver', whisker: 'F', hat: 'safa:leaf', wear: 'jama:cream:leaf' }),
  khudaBakhsh: man({ skin: T, frame: [21, 73, 10], brow: 0.4, open: 5, thick: 3, nose: 12, mouth: 'smile', extra: 'linstock', hair: 'hair', whisker: 'f', hat: 'safa:yellow', wear: 'jama:leaf:yellow' }),
  motiBai: man({ skin: T, frame: [19, 71, 8], brow: 0.3, open: 6, thick: 1, nose: 10, mouth: 'smile', lash: true, extra: 'earring linstock', hair: 'hair', hat: 'bun', wear: 'sari:yellow:leaf' }),
  jawahirSingh: man({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, nose: 13, extra: 'tilak', hair: 'hair', whisker: 'M', hat: 'safa:team', wear: 'jama:snow:jhansi' }),
  raghunathSingh: man({ skin: H, frame: [20, 75, 10], brow: 0.8, open: 4, thick: 3, nose: 14, extra: 'tilak scar', hair: 'silver', whisker: 'M', hat: 'safa:rome', wear: 'jama:yellow:rome' }),
  gulMuhammad: man({ frame: [22, 76, 13], brow: 1.2, open: 4, thick: 4, nose: 15, extra: 'sword', hair: 'hair', whisker: 'F', hat: 'safa:kemet', wear: 'jama:kemet:snow' }),
  mundar: man({ skin: T, frame: [20, 71, 9], brow: 1, open: 5, thick: 2, nose: 11, lash: true, extra: 'earring sword', hair: 'hair', hat: 'safa:leaf', wear: 'jama:leaf:bronze' }),
  deshmukh: man({ skin: T, frame: [21, 73, 11], brow: 0, open: 5, thick: 2, nose: 13, extra: 'tilak', hair: 'hair', whisker: 'm', hat: 'pagdi:rome', wear: 'jama:snow:rome' }),
  mardanSingh: man({ skin: T, frame: [23, 74, 13], brow: 0.8, open: 5, thick: 3, nose: 13, extra: 'tilak pearls jewel', hair: 'hair', whisker: 'M', hat: 'safa:yellow', wear: 'jama:pompey:yellow' }),
  moropant: man({ skin: T, frame: [20, 74, 9], brow: 0, open: 4, thick: 2, nose: 14, extra: 'old tilak', hair: 'silver', whisker: 'm', hat: 'pagdi:snow', wear: 'jama:cream:rome' }),
  laluBakhshi: man({ skin: H, frame: [23, 72, 13], brow: -0.4, open: 4, thick: 2, nose: 11, mouth: 'frown', extra: 'glasses tilak', hair: 'hair', whisker: 'm', hat: 'pagdi:yellow', wear: 'jama:snow:yellow' }),
  kashiBai: man({ skin: T, frame: [20, 70, 9], brow: 0, open: 6, thick: 1, nose: 10, mouth: 'smile', lash: true, extra: 'tilak earring', hair: 'hair', hat: 'sari:kemet', wear: 'sari:kemet:snow' }),
  tantiaTope: man({ skin: H, frame: [22, 72, 12], brow: 1.2, open: 5, thick: 4, nose: 12, extra: 'tilak', hair: 'hair', whisker: 'm', hat: 'pagdi:snow', wear: 'jama:snow:jhansi' }),
  raoSahib: man({ skin: T, frame: [21, 72, 11], brow: 0.4, open: 5, thick: 2, nose: 11, mouth: 'smile', extra: 'tilak pearls jewel', hair: 'hair', whisker: 'm', hat: 'pagdi:rome', wear: 'jama:rome:yellow' }),
  bandaNawab: man({ frame: [21, 73, 11], brow: 0, open: 5, thick: 3, nose: 13, extra: 'jewel', hair: 'hair', whisker: 'f', hat: 'safa:pompey', wear: 'jama:pompey:snow' }),

  // 오르차
  natheKhan: man({ skin: T, frame: [23, 75, 13], brow: 1.4, open: 3, thick: 3, nose: 14, mouth: 'smile', extra: 'jewel', hair: 'hair', whisker: 'F', hat: 'pagri:leaf', wear: 'jama:leaf:bronze' }),
  orchhaGunner: man({ skin: H, frame: [22, 73, 14], brow: 0.8, open: 4, thick: 4, nose: 12, mouth: 'shout', extra: 'linstock', hair: 'hair', whisker: 'm', hat: 'turban:snow', wear: 'jama:leaf:snow' }),
  orchhaThakur: man({ skin: T, frame: [20, 75, 10], brow: 1.8, open: 4, thick: 3, nose: 14, mouth: 'frown', extra: 'tilak scar', hair: 'silver', whisker: 'M', hat: 'spired:leaf', wear: 'jama:yellow:leaf' }),

  // 영국
  hughRose: man({ skin: INK.pale, frame: [19, 75, 9], brow: 0.4, open: 4, thick: 2, nose: 14, extra: 'old', hair: 'grey', whisker: 'w', hat: 'sola:rome', wear: 'tunic:qin:rome' }),
  stuartCS: officer({ skin: INK.pale, frame: [23, 73, 13], brow: 0.8, thick: 3, nose: 11, mouth: 'frown', extra: 'old', hair: 'silver', whisker: 'M', hat: 'sola:raj' }),
  lightfootJ: officer({ frame: [20, 74, 10], brow: 1.2, open: 5, nose: 13, mouth: 'smile', hair: 'sandy', whisker: 'M', wear: 'tunic:qin:rome' }),
  mortarCaptain: officer({ skin: T, frame: [22, 73, 14], brow: 0, thick: 4, nose: 11, hair: 'hair', whisker: 'f', extra: 'gauze', hat: 'bare:short', wear: 'tunic:qin:raj' }),
  lowthH: officer({ frame: [22, 75, 12], brow: 0.6, thick: 3, nose: 13, extra: 'old', hair: 'grey', whisker: 'M', hat: 'sola:kemet' }),
  dickW: officer({ skin: INK.pale, frame: [19, 73, 8], brow: 1.4, open: 5, nose: 12, mouth: 'shout', hair: 'copper', whisker: null, wear: 'tunic:rome:kemet' }),
  meiklejohnH: officer({ skin: INK.pale, frame: [18, 72, 8], brow: 0.8, open: 6, thick: 1, nose: 11, hair: 'straw', whisker: null, hat: 'cap:snow', wear: 'tunic:rome:kemet' }),
  bonusJ: officer({ frame: [21, 73, 10], brow: 0.4, open: 5, thick: 3, nose: 12, extra: 'gauze', whisker: 'm', hat: 'bare:short', wear: 'tunic:rome:kemet' }),
  dartnellJ: officer({ skin: INK.pale, frame: [20, 74, 11], brow: 1.6, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'm', extra: 'scar' }),
  darbyC: officer({ frame: [22, 75, 13], brow: 1, thick: 3, nose: 12, hair: 'copper', whisker: 'f', extra: 'bandhand' }),
  gallR: officer({ frame: [20, 75, 9], brow: 0.8, open: 3, thick: 2, nose: 15, hair: 'hair', whisker: 'M', wear: 'hussar:kemet:rome' }),
  dowkerW: officer({ skin: INK.pale, frame: [19, 73, 9], brow: 1.2, open: 5, nose: 12, hair: 'sandy', whisker: 'm', hat: 'safa:kemet', wear: 'hussar:leaf:rome' }),
  forbesW: officer({ frame: [22, 73, 12], brow: 0, open: 4, thick: 3, nose: 11, hair: 'grey', whisker: 'f', hat: 'safa:raj', wear: 'hussar:raj:rome' }),
  smithMW: officer({ frame: [22, 74, 14], brow: 1, open: 3, thick: 4, nose: 13, mouth: 'frown', extra: 'old', hair: 'silver', whisker: 'w', hat: 'sola:rome' }),
  rainesJ: officer({ skin: INK.pale, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 2, nose: 12, hair: 'hazel', whisker: 'M', wear: 'tunic:raj:rome' }),
  hicksJ: officer({ frame: [23, 74, 12], brow: 1.4, open: 4, thick: 4, nose: 13, hair: 'copper', whisker: 'M', hat: 'sola:leaf', wear: 'tunic:qin:raj' }),
  heneageC: officer({ skin: INK.pale, frame: [19, 74, 9], brow: 1, open: 5, thick: 2, nose: 13, mouth: 'shout', hair: 'straw', whisker: 'M', hat: 'havelock:pompey', wear: 'hussar:pompey:rome' }),

  // 신디아
  jayajirao: man({ skin: T, frame: [23, 71, 13], brow: 0.4, open: 5, thick: 3, nose: 11, extra: 'tilak pearls jewel', hair: 'hair', whisker: 'm', hat: 'pagdi:sindhia', wear: 'jama:sindhia:yellow' }),
  sindhiaGuard: man({ skin: H, frame: [22, 75, 14], brow: 1.4, open: 4, thick: 4, nose: 13, mouth: 'shout', extra: 'tilak sword', hair: 'hair', whisker: 'M', hat: 'safa:sindhia', wear: 'tunic:sindhia:yellow' }),

  // 이야기의 사람들
  manikarnika: man({ skin: T, frame: [20, 67, 8], brow: 0.2, open: 7, thick: 1, nose: 8, mouth: 'smile', lash: true, extra: 'earring', hair: 'hair', hat: 'bun', wear: 'sari:rome:leaf' }),
  gangadharRao: man({ skin: T, frame: [22, 73, 11], brow: -0.4, open: 4, thick: 2, nose: 13, extra: 'old tilak pearls jewel', hair: 'silver', whisker: 'm', hat: 'pagdi:pompey', wear: 'jama:pompey:yellow' }),
  damodarRao: man({ skin: T, frame: [21, 66, 9], brow: -0.4, open: 7, thick: 1, nose: 7, extra: 'tilak', hair: 'hair', hat: 'topi:yellow', wear: 'jama:leaf:yellow' }),
  ellisMajor: man({ skin: INK.pale, frame: [20, 73, 9], brow: -0.8, open: 4, thick: 2, nose: 12, extra: 'old', hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'tunic:britain:leaf' }),
  langJohn: man({ frame: [23, 73, 13], brow: 0, open: 5, thick: 2, nose: 11, mouth: 'smile', extra: 'pad', hair: 'hazel', whisker: 'w', hat: 'round', wear: 'suit:leather:none' }),
  skeneA: man({ skin: INK.pale, frame: [20, 74, 10], brow: -0.6, open: 5, thick: 2, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'havelock:britain', wear: 'tunic:britain:raj' }),
  erskineW: man({ frame: [21, 74, 12], brow: 0.2, open: 3, thick: 3, nose: 13, extra: 'glasses pad', hair: 'grey', whisker: 'w', hat: 'bare:short', wear: 'suit:qin:none' }),
  martinT: man({ frame: [20, 74, 9], brow: -0.8, open: 4, thick: 2, nose: 13, mouth: 'frown', extra: 'old pad', hair: 'silver', whisker: 'f', hat: 'bare:bald', wear: 'suit:leather:none' }),
  sadashivRao: man({ skin: T, frame: [23, 71, 14], brow: 0.8, open: 6, thick: 3, nose: 10, mouth: 'shout', extra: 'tilak jewel pearls', hair: 'hair', whisker: 'm', hat: 'pagdi:yellow', wear: 'jama:rome:yellow' }),
  kashinathH: man({ skin: T, frame: [19, 74, 8], brow: -0.8, open: 4, thick: 2, nose: 14, mouth: 'frown', extra: 'old tilak', hair: 'silver', whisker: 'm', hat: 'pagdi:snow', wear: 'jama:sand:snow' }),
  gangadharBhaiya: man({ skin: H, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 12, mouth: 'shout', extra: 'tilak', hair: 'hair', whisker: 'M', hat: 'pagdi:rome', wear: 'jama:snow:leaf' }),
  wallMother: man({ skin: H, frame: [21, 72, 10], brow: 0.2, open: 5, thick: 2, nose: 11, lash: true, extra: 'tilak block', hair: 'hair', hat: 'sari:rome', wear: 'sari:rome:yellow' }),
  oldKeeper: man({ skin: H, frame: [18, 74, 8], brow: -0.6, open: 3, thick: 2, nose: 14, extra: 'old glasses books', hair: 'snow', whisker: 'F', hat: 'pagdi:cream', wear: 'jama:cream:sand' }),
  loweThomas: man({ skin: INK.pale, frame: [21, 73, 11], brow: 0.6, open: 4, thick: 2, nose: 12, mouth: 'frown', extra: 'pad', hair: 'copper', whisker: 'f', hat: 'havelock:raj', wear: 'tunic:qin:cream' }),
  macphersonC: man({ skin: INK.pale, frame: [19, 75, 9], brow: 0, open: 4, thick: 2, nose: 14, extra: 'pad', hair: 'grey', whisker: 'w', hat: 'sola:kemet', wear: 'suit:sand:none' }),
  gangaDas: man({ skin: H, frame: [18, 73, 8], brow: -0.4, open: 3, thick: 3, nose: 13, extra: 'old ash', hair: 'snow', whisker: 'F', hat: 'bare:long', wear: 'sadhu:tribe:none' }),
  damodarGrown: man({ skin: T, frame: [21, 73, 11], brow: -0.4, open: 5, thick: 2, nose: 12, extra: 'tilak', hair: 'hair', whisker: 'm', hat: 'pagdi:rome', wear: 'jama:cream:snow' }),
  balladSinger: man({ skin: H, frame: [21, 74, 11], brow: 0, open: 4, thick: 3, nose: 13, mouth: 'smile', extra: 'old tilak', hair: 'silver', whisker: 'M', hat: 'safa:rome', wear: 'jama:snow:yellow' }),
};
