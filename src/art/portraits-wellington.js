import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { strands } from './portrait-parts.js';
import { EXTRA, HAT, WEAR, man } from './portraits-napoleon.js';
import './portraits-washington.js';

// 웰링턴 편의 인물. 픽턴의 둥근 모자, 버고인의 안경, 푸르나이야의 안경처럼 널리 알려진 특징과
// 넬슨의 빈 소매 말고는 거의 모두 게임용 각색이다.
// 얼굴과 옷의 바탕은 나폴레옹 편과 조지 워싱턴 편의 것을 함께 쓴다. 인도와 이베리아반도의 차림새만 여기에서 더한다.

Object.assign(HAT, {
  // 보석과 깃털을 꽂은 인도의 터번
  pagri(p, tag) {
    p.paint(curve([[16, 32], [14, 14], [30, -2], [62, -6], [82, 8], [80, 32], [64, 24], [48, 21], [32, 24]]), INK[tag], { tone: 0.5, detail: (x, y) => (Math.floor(y + x * 0.55) % 7 < 1 ? -1.6 : 0.3) });
    p.paint(curve([[44, 12], [42, -6], [49, -13], [55, -5], [53, 12]]), INK.snow, { tone: 0.7, detail: strands });
    p.paint(ellipse(48, 13, 5.4, 5.4), INK.bronze, { tone: 1 }).paint(ellipse(48, 13, 2.6, 2.6), INK.rome, { tone: 1.2 });
  },
  // 앞이 뾰족한 이슬람 전사의 투구와 터번
  spired(p, tag) {
    p.paint(curve([[28, 20], [36, 4], [48, -12], [60, 4], [68, 20], [48, 14]]), INK.steel, { tone: 1 }).paint(limb(48, -10, 1.4, 48, -15, 1), INK.bronze, { tone: 1 });
    p.paint(curve([[20, 34], [20, 18], [34, 10], [62, 10], [76, 18], [76, 34], [48, 26]]), INK[tag], { tone: 0.5, detail: (x, y) => (Math.floor(y - x * 0.4) % 6 < 1 ? -1.5 : 0.2) });
  },
  // 뒤로 늘어지는 에스파냐의 머릿수건과 챙 넓은 모자
  sombrero(p, tag) {
    p.paint(curve([[70, 28], [84, 36], [82, 56], [73, 44]]), INK[tag], { tone: 0.5 });
    p.paint(curve([[31, 22], [33, 5], [48, 1], [63, 5], [65, 22]]), INK.black, { tone: 0.7 });
    p.paint(curve([[3, 24], [24, 17], [48, 15], [72, 17], [93, 24], [72, 30], [48, 28], [24, 30]]), INK.black, { tone: 1.2 }).paint(limb(32, 18, 1.8, 64, 18, 1.8), INK[tag], { tone: 0.7 });
  },
  // 레이스 머릿보를 쓴 여자
  mantilla(p, tag) {
    p.paint(curve([[14, 84], [18, 26], [30, 6], [48, -4], [66, 6], [78, 26], [82, 84], [71, 66], [69, 36], [48, 24], [27, 36], [25, 66]]), INK[tag], { tone: 0.4, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 === 0 ? -1.2 : 0.4) });
    p.paint(ellipse(69, 27, 5, 5), INK.rome, { tone: 1 }).paint(ellipse(69, 27, 2, 2), INK.bronze, { tone: 1 });
  },
});

Object.assign(WEAR, {
  // 비스듬히 여미고 허리띠를 맨 인도의 옷
  jama(p, main, trim) {
    p.paint(curve([[4, 104], [8, 86], [24, 76], [40, 71], [56, 71], [72, 76], [88, 86], [92, 104]]), main, { tone: 0.3, detail: (x) => (Math.floor(x) % 10 === 0 ? -0.9 : 0) });
    p.paint(limb(62, 74, 2.4, 34, 104, 2.4), trim, { tone: 0.8 });
    for (const x of [38, 43, 48, 53, 58]) p.paint(ellipse(x, 84 - Math.abs(x - 48) * 0.5, 2, 2), INK.snow, { tone: 1 });
  },
});

Object.assign(EXTRA, {
  // 비어서 가슴에 꽂은 소매
  sleeve(p) { p.paint(curve([[76, 80], [90, 88], [86, 98], [58, 94], [58, 88], [74, 88]]), INK.france, { tone: 0.9 }).paint(ellipse(58, 91, 3, 3.6), INK.bronze, { tone: 1 }); },
  // 가슴의 금빛 양털 훈장
  fleece(p) { p.paint(limb(40, 78, 1.6, 48, 88, 1.6), INK.rome, { tone: 1 }).paint(limb(56, 78, 1.6, 48, 88, 1.6), INK.rome, { tone: 1 }).paint(ellipse(48, 92, 4, 5), INK.bronze, { tone: 1.2 }); },
});

export const WELLINGTON = {
  // 인도의 사람
  bistnapah: man({ skin: INK.tan, frame: [19, 73, 8], brow: 0, open: 5, thick: 2, nose: 15, extra: 'old', hair: 'silver', whisker: 'F', hat: 'pagri:rome', wear: 'jama:snow:rome' }),
  purneah: man({ skin: INK.tan, frame: [21, 74, 11], brow: 0, open: 3, thick: 2, nose: 14, extra: 'glasses', hair: 'silver', whisker: 'm', hat: 'pagri:snow', wear: 'jama:snow:bronze' }),
  gokhale: man({ skin: INK.tan, frame: [18, 73, 8], brow: -0.4, open: 3, thick: 2, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'turban:snow', wear: 'jama:snow:rome' }),
  tipu: man({ skin: INK.tan, frame: [23, 73, 14], brow: 0.8, open: 5, thick: 3, nose: 11, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'pagri:leaf', wear: 'jama:yellow:black' }),
  syedGhaffar: man({ skin: INK.tan, frame: [22, 73, 12], brow: 0, open: 5, thick: 2, nose: 10, hair: 'hair', whisker: 'm', hat: 'pagri:yellow', wear: 'jama:snow:rome' }),
  sultanpetCaptain: man({ skin: INK.tan, frame: [21, 74, 11], brow: 0.8, open: 5, thick: 1, nose: 12, extra: 'old', hair: 'silver', whisker: 'F', hat: 'spired:pompey', wear: 'jama:cream:pompey' }),
  dhoondiahCaptain: man({ skin: INK.tan, frame: [20, 75, 15], brow: 0.8, open: 4, thick: 2, nose: 13, hair: 'hair', whisker: 'F', hat: 'turban:rome', wear: 'jama:snow:rome' }),
  dhoondiah: man({ skin: INK.tan, frame: [21, 76, 12], brow: 2, open: 4, thick: 4, nose: 14, mouth: 'shout', extra: 'scar', hair: 'hair', whisker: 'F', hat: 'spired:rome', wear: 'jama:rome:bronze' }),
  ahmednuggurKeeper: man({ skin: INK.tan, frame: [23, 72, 8], brow: 0.4, open: 3, thick: 2, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'F', hat: 'pagri:leaf', wear: 'jama:leaf:yellow' }),
  sindhia: man({ skin: INK.tan, frame: [22, 71, 13], brow: 0, open: 5, thick: 3, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'pagri:rome', wear: 'jama:snow:yellow' }),
  raghoji: man({ skin: INK.tan, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 1, nose: 14, mouth: 'shout', extra: 'old', hair: 'silver', whisker: 'f', hat: 'spired:rome', wear: 'jama:leaf:yellow' }),
  manuBapu: man({ frame: [22, 75, 13], brow: 1.6, open: 3, thick: 2, nose: 14, mouth: 'shout', hair: 'hair', whisker: 'm', hat: 'pagri:yellow', wear: 'jama:yellow:rome' }),
  beniSingh: man({ skin: INK.tan, frame: [20, 73, 8], brow: 1.6, open: 4, thick: 1, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'spired:pompey', wear: 'jama:leaf:yellow' }),
  deccanRaider: man({ skin: INK.tan, frame: [20, 76, 10], brow: -0.4, open: 3, thick: 3, nose: 14, hair: 'hair', whisker: 'M', hat: 'turban:rome', wear: 'jama:yellow:rome' }),

  // 영국의 보병
  sherbrooke: man({ frame: [24, 74, 16], brow: 1.8, open: 4, thick: 4, nose: 12, mouth: 'shout', hair: 'hair', hat: 'bicorne:none', wear: 'coat:britain:leaf' }),
  abercrombyRa: man({ frame: [20, 75, 10], brow: 0.8, open: 3, thick: 4, nose: 13, extra: 'old glasses', hair: 'white', hat: 'bare:mane', wear: 'coat:britain:pompey' }),
  baird: man({ skin: INK.tan, frame: [24, 76, 16], brow: 1.4, open: 3, thick: 4, nose: 13, mouth: 'frown', extra: 'scar', hair: 'copper', hat: 'bicorne:snow', wear: 'coat:britain:yellow' }),
  stevensonJ: man({ skin: INK.tan, frame: [22, 75, 13], brow: 0, open: 3, thick: 3, nose: 12, mouth: 'smile', extra: 'old', hair: 'white', hat: 'bicorne:black', wear: 'coat:britain:leaf' }),
  campbellC: man({ frame: [18, 72, 15], brow: 0.4, open: 5, thick: 1, nose: 15, hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:britain:black' }),
  campbell94: man({ frame: [19, 75, 11], brow: 0, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:yellow' }),
  wallaceW: man({ frame: [22, 73, 9], brow: 2, open: 3, thick: 3, nose: 13, hair: 'sandy', hat: 'bare:curl', wear: 'coat:britain:pompey' }),
  crawfordC: man({ skin: INK.pale, frame: [23, 74, 11], brow: 0.4, open: 4, thick: 3, nose: 10, mouth: 'frown', hair: 'hazel', hat: 'shako:snow', wear: 'coat:britain:yellow' }),
  fergusonR: man({ frame: [20, 76, 10], brow: 0.4, open: 3, thick: 2, nose: 13, hair: 'copper', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:pompey' }),
  stewartW: man({ frame: [21, 76, 12], brow: 0.4, open: 5, thick: 3, nose: 10, hair: 'copper', hat: 'shako:rome', wear: 'coat:britain:qi' }),
  spencerB: man({ skin: INK.pale, frame: [23, 73, 13], brow: 0.8, open: 4, thick: 3, nose: 14, hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:cream' }),
  anstruther: man({ skin: INK.pale, frame: [19, 75, 10], brow: 1.2, open: 5, thick: 1, nose: 13, mouth: 'smile', hair: 'hair', hat: 'bicorne:snow', wear: 'coat:britain:snow' }),
  lakeG: man({ skin: INK.tan, frame: [22, 75, 8], brow: 0.8, open: 5, thick: 3, nose: 13, hair: 'straw', hat: 'cap:snow', wear: 'coat:britain:leaf' }),
  mooreJ: man({ frame: [19, 75, 9], brow: 0.2, open: 4, thick: 2, nose: 13, extra: 'star', hair: 'hazel', hat: 'bare:curl', wear: 'coat:britain:pompey' }),
  hopeJ: man({ frame: [23, 73, 13], brow: -0.4, open: 5, thick: 2, nose: 10, hair: 'straw', hat: 'shako:snow', wear: 'coat:britain:leaf' }),
  pagetE: man({ frame: [22, 72, 12], brow: 0, open: 5, thick: 3, nose: 10, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:black' }),
  napierC: man({ skin: INK.tan, frame: [18, 75, 9], brow: 1.2, open: 4, thick: 3, nose: 16, mouth: 'smile', extra: 'scar', hair: 'hair', hat: 'bare:mane', wear: 'coat:britain:yellow' }),
  napierG: man({ skin: INK.tan, frame: [23, 72, 12], brow: 1.2, open: 5, thick: 3, nose: 10, hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:pompey' }),
  napierW: man({ skin: INK.pale, frame: [20, 74, 10], brow: 1, open: 4, thick: 3, nose: 15, hair: 'hair', hat: 'bare:mane', wear: 'coat:britain:snow' }),
  macara: man({ frame: [23, 75, 15], brow: 1.2, open: 3, thick: 4, nose: 12, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'bonnet:rome', wear: 'coat:britain:pompey' }),
  langwerth: man({ frame: [23, 72, 8], brow: 0, open: 5, thick: 2, nose: 13, mouth: 'smile', hair: 'hazel', hat: 'bare:curl', wear: 'coat:britain:snow' }),
  donkin: man({ skin: INK.tan, frame: [21, 74, 8], brow: -0.4, open: 4, thick: 2, nose: 13, mouth: 'frown', extra: 'old', hair: 'silver', hat: 'shako:snow', wear: 'coat:britain:cream' }),
  mackenzieJ: man({ skin: INK.pale, frame: [21, 72, 15], brow: 0.8, open: 4, thick: 2, nose: 12, hair: 'copper', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:snow' }),
  campbellA2: man({ skin: INK.pale, frame: [18, 72, 11], brow: 1.2, open: 5, thick: 2, nose: 15, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:leaf' }),
  pack: man({ skin: INK.pale, frame: [22, 72, 13], brow: 2, open: 5, thick: 3, nose: 12, hair: 'straw', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:black' }),
  cole: man({ skin: INK.pale, frame: [20, 73, 11], brow: 0.6, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:pompey' }),
  leith: man({ skin: INK.pale, frame: [19, 74, 11], brow: 0, open: 4, thick: 1, nose: 12, mouth: 'shout', hair: 'sandy', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:pompey' }),
  grattan: man({ skin: INK.pale, frame: [19, 75, 8], brow: 0.8, open: 5, thick: 1, nose: 11, hair: 'copper', hat: 'bare:curl', wear: 'coat:britain:qi' }),
  mackinnon: man({ skin: INK.pale, frame: [21, 76, 15], brow: 1.6, open: 3, thick: 2, nose: 14, hair: 'sandy', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:pompey' }),
  wallaceA: man({ frame: [22, 74, 13], brow: 1.6, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:yellow' }),
  cadogan: man({ skin: INK.pale, frame: [20, 73, 11], brow: 0.4, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'hazel', hat: 'bonnet:snow', wear: 'coat:britain:qi' }),
  cameronP: man({ skin: INK.pale, frame: [22, 75, 11], brow: 1.6, open: 4, thick: 1, nose: 13, mouth: 'frown', hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:snow' }),
  houstonW: man({ frame: [22, 72, 13], brow: -0.4, open: 4, thick: 1, nose: 15, hair: 'sandy', hat: 'bicorne:snow', wear: 'coat:britain:leaf' }),
  graham: man({ frame: [20, 77, 10], brow: 0.4, open: 3, thick: 3, nose: 14, extra: 'old', hair: 'white', hat: 'bicorne:black', wear: 'coat:pompey:none' }),
  brownJ: man({ frame: [24, 75, 17], brow: 0.6, open: 3, thick: 4, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:pompey' }),
  goughH: man({ frame: [21, 75, 15], brow: 0.8, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'sandy', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:black' }),
  beresford: man({ frame: [25, 76, 18], brow: 1.2, open: 3, thick: 4, nose: 12, mouth: 'frown', extra: 'patch', hair: 'hair', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),
  hoghton: man({ skin: INK.pale, frame: [21, 74, 15], brow: 1.2, open: 4, thick: 2, nose: 14, hair: 'copper', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:pompey' }),
  inglis: man({ frame: [23, 75, 14], brow: 1.4, open: 3, thick: 4, nose: 12, mouth: 'shout', extra: 'old', hair: 'silver', hat: 'bicorne:none', wear: 'coat:britain:yellow' }),
  altenC: man({ frame: [21, 73, 11], brow: -0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:cream' }),
  colville: man({ skin: INK.pale, frame: [18, 72, 15], brow: 1.2, open: 3, thick: 2, nose: 14, mouth: 'shout', hair: 'sandy', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:snow' }),
  ridge: man({ skin: INK.tan, frame: [21, 73, 12], brow: 1.8, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'hair', hat: 'bare:short', wear: 'coat:britain:qi' }),
  pakenham: man({ skin: INK.pale, frame: [19, 72, 10], brow: 0.4, open: 5, thick: 2, nose: 11, mouth: 'smile', extra: 'scar', hair: 'copper', hat: 'bare:curl', wear: 'coat:britain:pompey' }),
  ashworth: man({ frame: [19, 73, 12], brow: 1.2, open: 5, thick: 2, nose: 10, hair: 'sandy', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:leaf' }),
  cameronJ: man({ skin: INK.pale, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'bonnet:rome', wear: 'coat:britain:yellow' }),
  gurwood: man({ frame: [22, 72, 10], brow: 0, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'straw', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:yellow' }),
  kempt: man({ skin: INK.pale, frame: [18, 75, 13], brow: 2, open: 3, thick: 3, nose: 10, mouth: 'smile', hair: 'sandy', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:pompey' }),
  walkerG: man({ skin: INK.pale, frame: [23, 75, 11], brow: -0.4, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'cap:snow', wear: 'coat:britain:qi' }),
  hayA: man({ skin: INK.pale, frame: [22, 75, 9], brow: -0.4, open: 5, thick: 1, nose: 14, mouth: 'shout', hair: 'copper', hat: 'bare:curl', wear: 'coat:britain:cream' }),
  clinton: man({ frame: [18, 73, 9], brow: 1.6, open: 4, thick: 3, nose: 10, mouth: 'smile', hair: 'sandy', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:qi' }),
  spryW: man({ skin: INK.pale, frame: [19, 72, 8], brow: 2, open: 3, thick: 2, nose: 11, hair: 'silver', hat: 'bicorne:none', wear: 'coat:britain:cream' }),
  oswald: man({ frame: [23, 74, 13], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'straw', hat: 'shako:rome', wear: 'coat:britain:snow' }),
  halkettC: man({ frame: [19, 73, 10], brow: 0, open: 4, thick: 1, nose: 13, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:leaf' }),
  robinsonF: man({ frame: [23, 74, 12], brow: -0.4, open: 5, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', hat: 'bicorne:snow', wear: 'coat:britain:black' }),
  dalhousie: man({ frame: [22, 76, 12], brow: 0.4, open: 3, thick: 3, nose: 10, hair: 'sandy', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:yellow' }),
  byng: man({ skin: INK.pale, frame: [23, 74, 13], brow: 0.8, open: 4, thick: 3, nose: 12, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'bare:curl', wear: 'coat:britain:pompey' }),
  rossR: man({ frame: [19, 75, 8], brow: 0.4, open: 4, thick: 2, nose: 11, hair: 'copper', hat: 'shako:snow', wear: 'coat:britain:yellow' }),
  barnes: man({ frame: [18, 73, 13], brow: 0.8, open: 5, thick: 2, nose: 14, mouth: 'smile', hair: 'sandy', hat: 'bicorne:none', wear: 'coat:britain:pompey' }),
  snodgrass: man({ skin: INK.tan, frame: [20, 72, 12], brow: 0.8, open: 4, thick: 3, nose: 10, hair: 'copper', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:qi' }),
  skerrett: man({ skin: INK.pale, frame: [23, 73, 12], brow: 0.4, open: 3, thick: 2, nose: 11, mouth: 'shout', hair: 'sandy', hat: 'bare:short', wear: 'coat:britain:cream' }),
  stopford: man({ frame: [20, 75, 12], brow: 1.6, open: 3, thick: 2, nose: 14, hair: 'straw', hat: 'bicorne:snow', wear: 'coat:britain:snow' }),
  hinuber: man({ skin: INK.tan, frame: [19, 72, 15], brow: 0, open: 3, thick: 1, nose: 12, hair: 'sandy', hat: 'cap:snow', wear: 'coat:britain:leaf' }),
  pringleW: man({ frame: [18, 74, 8], brow: 1.2, open: 3, thick: 3, nose: 12, hair: 'sandy', whisker: 'w', hat: 'bare:curl', wear: 'coat:britain:black' }),
  lambertJ: man({ frame: [19, 75, 12], brow: -0.4, open: 3, thick: 3, nose: 10, mouth: 'shout', hair: 'copper', hat: 'shako:snow', wear: 'coat:britain:leaf' }),
  perponcher: man({ frame: [22, 74, 11], brow: 0.4, open: 4, thick: 2, nose: 15, mouth: 'shout', hair: 'sandy', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:black' }),
  saltoun: man({ skin: INK.tan, frame: [22, 75, 9], brow: 2, open: 3, thick: 2, nose: 14, mouth: 'smile', hair: 'straw', hat: 'shako:rome', wear: 'coat:britain:yellow' }),
  grahamJ: man({ skin: INK.pale, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 3, nose: 11, mouth: 'shout', extra: 'belts', hair: 'copper', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:pompey' }),
  halkettH: man({ skin: INK.pale, frame: [19, 73, 8], brow: 0.4, open: 4, thick: 3, nose: 12, hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:qi' }),
  ompteda: man({ skin: INK.pale, frame: [19, 73, 12], brow: 1.6, open: 5, thick: 2, nose: 12, mouth: 'frown', extra: 'old', hair: 'silver', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:cream' }),
  adam: man({ skin: INK.pale, frame: [20, 76, 10], brow: 1.6, open: 3, thick: 2, nose: 15, hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:britain:snow' }),
  chasse: man({ skin: INK.pale, frame: [20, 75, 10], brow: 1.6, open: 5, thick: 1, nose: 11, mouth: 'frown', hair: 'copper', hat: 'shako:snow', wear: 'coat:britain:cream' }),

  // 영국의 기병
  floyd: man({ frame: [22, 72, 10], brow: -0.4, open: 5, thick: 3, nose: 14, hair: 'copper', hat: 'hussar:snow', wear: 'hussar:pompey' }),
  maxwellP: man({ skin: INK.tan, frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'crest:rome', wear: 'coat:pompey:snow' }),
  linsingen: man({ skin: INK.pale, frame: [23, 72, 10], brow: 1.6, open: 3, thick: 2, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'shako:snow', wear: 'hussar:pompey' }),
  taylorC: man({ skin: INK.pale, frame: [23, 75, 13], brow: 0.8, open: 5, thick: 2, nose: 15, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'hussar:qi' }),
  slade: man({ skin: INK.pale, frame: [21, 76, 9], brow: 0.8, open: 3, thick: 3, nose: 12, mouth: 'smile', hair: 'sandy', whisker: 'w', hat: 'crest:rome', wear: 'hussar:pompey' }),
  grantC: man({ frame: [18, 75, 10], brow: -0.4, open: 5, thick: 3, nose: 15, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'hussar:leaf', wear: 'hussar:qi' }),
  vivian: man({ skin: INK.pale, frame: [19, 72, 15], brow: 1.6, open: 3, thick: 1, nose: 11, hair: 'hazel', hat: 'hussar:snow', wear: 'coat:pompey:yellow' }),
  somersetE: man({ skin: INK.tan, frame: [21, 76, 13], brow: 2, open: 3, thick: 2, nose: 11, hair: 'copper', hat: 'helmet:bronze', wear: 'coat:pompey:rome' }),
  fitzroy: man({ skin: INK.pale, frame: [19, 71, 9], brow: -0.2, open: 5, thick: 2, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'bare:curl', wear: 'coat:qin:cream' }),
  watersJ: man({ skin: INK.pale, frame: [18, 73, 15], brow: -0.4, open: 5, thick: 3, nose: 10, hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),
  ponsonbyF: man({ frame: [19, 73, 10], brow: 1.2, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'crest:rome', wear: 'coat:pompey:yellow' }),
  anson: man({ skin: INK.tan, frame: [18, 72, 15], brow: 0, open: 5, thick: 1, nose: 14, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'hussar:leaf', wear: 'coat:pompey:rome' }),
  cotton: man({ skin: INK.pale, frame: [21, 73, 12], brow: 0.6, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'hazel', whisker: 'M', hat: 'plume', wear: 'hussar:rome' }),
  arentsschildt: man({ frame: [23, 73, 13], brow: 1.6, open: 5, thick: 3, nose: 10, hair: 'copper', whisker: 'w', hat: 'helmet:bronze', wear: 'coat:britain:pompey' }),
  longR: man({ skin: INK.pale, frame: [23, 74, 8], brow: 1.2, open: 4, thick: 3, nose: 10, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'shako:snow', wear: 'coat:britain:yellow' }),
  madden: man({ skin: INK.tan, frame: [18, 74, 11], brow: -0.4, open: 3, thick: 1, nose: 12, mouth: 'frown', hair: 'sandy', hat: 'bicorne:snow', wear: 'coat:britain:pompey' }),
  lumley: man({ skin: INK.tan, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 2, nose: 12, hair: 'hazel', whisker: 'w', hat: 'crest:rome', wear: 'coat:britain:yellow' }),
  altenV: man({ frame: [22, 75, 15], brow: -0.4, open: 4, thick: 1, nose: 12, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'hussar:leaf', wear: 'coat:britain:pompey' }),
  bock: man({ skin: INK.tan, frame: [19, 74, 13], brow: 0.8, open: 4, thick: 1, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'hussar:snow', wear: 'hussar:qi' }),
  lemarchant: man({ skin: INK.pale, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, nose: 13, extra: 'glasses', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:britain:yellow' }),
  urban: man({ frame: [18, 74, 9], brow: 0.8, open: 3, thick: 3, nose: 14, mouth: 'smile', hair: 'hazel', hat: 'shako:snow', wear: 'hussar:qi' }),
  cocks: man({ skin: INK.pale, frame: [18, 75, 10], brow: 0.8, open: 3, thick: 3, nose: 10, hair: 'copper', whisker: 'w', hat: 'bicorne:snow', wear: 'hussar:pompey' }),
  vandeleur: man({ skin: INK.tan, frame: [22, 75, 10], brow: 1.6, open: 4, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', hat: 'crest:rome', wear: 'hussar:qi' }),
  hughesJ: man({ skin: INK.tan, frame: [22, 72, 9], brow: 1.6, open: 4, thick: 3, nose: 11, mouth: 'shout', hair: 'hazel', hat: 'hussar:leaf', wear: 'hussar:pompey' }),
  orange: man({ skin: INK.pale, frame: [17, 75, 7], brow: 0.4, open: 6, thick: 1, nose: 15, mouth: 'smile', hair: 'straw', hat: 'shako:yellow', wear: 'hussar:pompey' }),
  brunswick: man({ skin: INK.pale, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 4, nose: 12, mouth: 'frown', hair: 'straw', whisker: 'F', hat: 'cap:black', wear: 'hussar:black' }),
  ewart: man({ frame: [23, 75, 15], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'shout', extra: 'belts', hair: 'copper', whisker: 'w', hat: 'bearskin', wear: 'coat:britain:pompey' }),

  // 초록 옷의 소총수
  fane: man({ skin: INK.tan, frame: [21, 72, 13], brow: 1.2, open: 5, thick: 1, nose: 14, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'shako:leaf', wear: 'coat:leaf:black' }),
  trant: man({ frame: [21, 73, 15], brow: -0.4, open: 5, thick: 3, nose: 15, mouth: 'smile', hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'coat:leaf:cream' }),
  plunket: man({ skin: INK.tan, frame: [20, 73, 11], brow: 0.8, open: 3, thick: 3, nose: 12, mouth: 'smile', extra: 'belts', hair: 'copper', whisker: 'w', hat: 'shako:leaf', wear: 'coat:leaf:black' }),
  craufurd: man({ skin: INK.tan, frame: [19, 72, 11], brow: 2, open: 3, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:leaf:black' }),
  beckwith: man({ skin: INK.pale, frame: [20, 73, 15], brow: 2, open: 4, thick: 3, nose: 14, hair: 'hair', whisker: 'w', hat: 'shako:black', wear: 'coat:leaf:black' }),
  kincaid: man({ skin: INK.pale, frame: [20, 72, 10], brow: 0, open: 5, thick: 3, nose: 12, mouth: 'smile', hair: 'copper', hat: 'cap:leaf', wear: 'hussar:leaf' }),
  harrySmith: man({ skin: INK.tan, frame: [17, 73, 8], brow: 1, open: 4, thick: 3, nose: 14, mouth: 'smile', hair: 'hair', hat: 'bare:curl', wear: 'hussar:leaf' }),
  barnard: man({ frame: [20, 73, 10], brow: 0.4, open: 5, thick: 1, nose: 10, hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'suit:leaf:none' }),
  elderG: man({ skin: INK.pale, frame: [20, 72, 10], brow: 2, open: 3, thick: 3, nose: 10, hair: 'hair', whisker: 'w', hat: 'cap:leaf', wear: 'hussar:leaf' }),
  williamsW: man({ frame: [19, 74, 15], brow: -0.4, open: 5, thick: 2, nose: 11, hair: 'hazel', whisker: 'w', hat: 'round', wear: 'coat:leaf:black' }),
  cadoux: man({ skin: INK.pale, frame: [18, 71, 8], brow: 0, open: 5, thick: 1, nose: 11, mouth: 'smile', extra: 'ears', hair: 'straw', hat: 'shako:leaf', wear: 'coat:leaf:black' }),
  graeme: man({ skin: INK.pale, frame: [21, 75, 10], brow: 0, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'copper', hat: 'bare:curl', wear: 'suit:leaf:none' }),

  // 포병과 공병
  fletcherR: man({ frame: [20, 73, 11], brow: 0.4, open: 4, thick: 1, nose: 13, hair: 'hazel', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),
  dickson: man({ skin: INK.pale, frame: [23, 74, 8], brow: 0.4, open: 5, thick: 3, nose: 15, hair: 'sandy', hat: 'shako:snow', wear: 'coat:france:yellow' }),
  rossH: man({ skin: INK.pale, frame: [23, 76, 8], brow: 0.4, open: 3, thick: 2, nose: 13, mouth: 'shout', hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'hussar:pompey' }),
  ramsayN: man({ frame: [21, 74, 9], brow: 0.8, open: 4, thick: 1, nose: 10, hair: 'hazel', whisker: 'w', hat: 'cap:rome', wear: 'coat:pompey:yellow' }),
  duncanA: man({ frame: [23, 75, 15], brow: 1.6, open: 4, thick: 1, nose: 10, hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:pompey:yellow' }),
  burgoyneJF: man({ skin: INK.pale, frame: [20, 74, 10], brow: 0.4, open: 3, thick: 3, nose: 13, extra: 'glasses', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),
  mercerC: man({ skin: INK.pale, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 2, nose: 13, hair: 'hair', whisker: 'M', hat: 'helmet:snow', wear: 'hussar:pompey' }),

  // 참모
  harrisG: man({ frame: [22, 74, 13], brow: -0.4, open: 3, thick: 2, nose: 11, mouth: 'smile', extra: 'old', hair: 'white', hat: 'bare:tail', wear: 'coat:britain:qi' }),
  murrayG: man({ skin: INK.pale, frame: [21, 73, 11], brow: -0.4, open: 5, thick: 2, nose: 14, hair: 'sandy', whisker: 'w', hat: 'bare:short', wear: 'suit:pompey:snow' }),
  hardinge: man({ skin: INK.pale, frame: [20, 72, 11], brow: 0.6, open: 4, thick: 2, nose: 12, hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  jonesJ: man({ frame: [23, 74, 13], brow: 0.4, open: 5, thick: 1, nose: 14, mouth: 'shout', extra: 'old', hair: 'silver', hat: 'bare:curl', wear: 'coat:qin:cream' }),
  delancey: man({ frame: [23, 72, 8], brow: 0, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:qin:cream' }),

  // 군의관
  guthrie: man({ skin: INK.pale, frame: [21, 72, 12], brow: 0.8, open: 4, thick: 3, nose: 12, mouth: 'smile', extra: 'bandhand', hair: 'hazel', hat: 'bare:short', wear: 'shirt:cream' }),
  mcgrigor: man({ frame: [22, 74, 13], brow: 0.2, open: 3, thick: 3, nose: 13, extra: 'glasses', hair: 'silver', hat: 'bare:curl', wear: 'coat:britain:black' }),
  humeJ: man({ skin: INK.pale, frame: [20, 74, 10], brow: -1, open: 4, thick: 2, nose: 13, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'suit:black:snow' }),

  // 에스파냐
  cuesta: man({ frame: [21, 75, 12], brow: 1.6, open: 2, thick: 4, nose: 15, mouth: 'frown', extra: 'old', hair: 'white', hat: 'tricorn:lace', wear: 'coat:pompey:rome' }),
  alava: man({ skin: INK.tan, frame: [21, 73, 12], brow: 0, open: 4, thick: 3, nose: 12, mouth: 'smile', extra: 'sash', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  blakeJ: man({ skin: INK.pale, frame: [20, 74, 10], brow: 1, open: 4, thick: 2, nose: 13, mouth: 'frown', hair: 'copper', hat: 'bicorne:rome', wear: 'coat:snow:pompey' }),
  castanos: man({ skin: INK.tan, frame: [19, 75, 10], brow: -0.2, open: 3, thick: 3, nose: 15, mouth: 'smile', extra: 'fleece', hair: 'silver', hat: 'bicorne:rome', wear: 'coat:snow:rome' }),
  zayas: man({ frame: [21, 75, 9], brow: -0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'shako:rome', wear: 'coat:snow:rome' }),
  morillo: man({ skin: INK.tan, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 4, nose: 12, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'shako:rome', wear: 'coat:leather:rome' }),
  longa: man({ skin: INK.tan, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, nose: 13, mouth: 'smile', hair: 'hair', whisker: 'f', hat: 'sombrero:rome', wear: 'vest:leather' }),
  freireM: man({ frame: [22, 75, 11], brow: 1.2, open: 3, thick: 3, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bare:curl', wear: 'coat:leather:rome' }),
  mendizabal: man({ frame: [21, 73, 12], brow: 1.2, open: 4, thick: 1, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),

  // 포르투갈
  amarantePrior: man({ skin: INK.tan, frame: [21, 75, 12], brow: 0, open: 3, thick: 2, nose: 13, mouth: 'smile', hair: 'silver', whisker: 'f', hat: 'skullcap', wear: 'robe:snow' }),
  silveira: man({ skin: INK.tan, frame: [23, 75, 12], brow: 0.4, open: 3, thick: 1, nose: 14, mouth: 'smile', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),
  lecor: man({ frame: [18, 74, 11], brow: 2, open: 3, thick: 2, nose: 13, hair: 'hair', hat: 'bare:short', wear: 'coat:pompey:rome' }),
  dacosta: man({ frame: [18, 76, 13], brow: 2, open: 3, thick: 2, nose: 13, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'shako:pompey', wear: 'coat:pompey:yellow' }),

  // 프랑스의 보병
  delmas: man({ frame: [21, 76, 10], brow: 1.2, open: 4, thick: 2, nose: 10, hair: 'hazel', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  pohlmann: man({ skin: INK.pale, frame: [21, 73, 12], brow: 0.6, open: 4, thick: 2, nose: 13, hair: 'straw', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:yellow:rome' }),
  delaborde: man({ skin: INK.tan, frame: [21, 75, 8], brow: 0.8, open: 3, thick: 2, nose: 10, mouth: 'shout', hair: 'hair', whisker: 'm', hat: 'bare:short', wear: 'coat:france:snow' }),
  brennier: man({ skin: INK.tan, frame: [19, 74, 10], brow: 0.8, open: 5, thick: 3, nose: 10, hair: 'hazel', whisker: 'w', hat: 'shako:rome', wear: 'coat:france:yellow' }),
  thomieres: man({ frame: [21, 76, 12], brow: 2, open: 5, thick: 3, nose: 11, hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:cream' }),
  solignac: man({ frame: [19, 73, 15], brow: 1.2, open: 5, thick: 1, nose: 13, mouth: 'shout', extra: 'old', hair: 'silver', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:rome' }),
  mermet: man({ skin: INK.pale, frame: [20, 76, 13], brow: 0.4, open: 5, thick: 1, nose: 14, mouth: 'shout', hair: 'copper', hat: 'cap:rome', wear: 'coat:pompey:rome' }),
  merle: man({ frame: [22, 75, 15], brow: 0.4, open: 3, thick: 3, nose: 12, extra: 'old', hair: 'silver', whisker: 'm', hat: 'bicorne:snow', wear: 'coat:france:cream' }),
  foy: man({ skin: INK.pale, frame: [18, 73, 9], brow: 0.6, open: 5, thick: 2, nose: 13, extra: 'scar', hair: 'hair', hat: 'bare:curl', wear: 'coat:france:rome' }),
  dulong: man({ frame: [21, 73, 9], brow: 0.8, open: 5, thick: 3, nose: 15, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:rome' }),
  lapisse: man({ frame: [18, 74, 15], brow: 0.4, open: 5, thick: 1, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'shako:rome', wear: 'coat:france:snow' }),
  sebastiani: man({ skin: INK.pale, frame: [19, 72, 10], brow: 1.6, open: 3, thick: 3, nose: 15, mouth: 'frown', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:france:yellow' }),
  ruffin: man({ skin: INK.tan, frame: [20, 73, 9], brow: 0, open: 4, thick: 3, nose: 10, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:cream' }),
  jourdan: man({ frame: [21, 75, 12], brow: -0.4, open: 3, thick: 3, nose: 14, mouth: 'frown', extra: 'old', hair: 'silver', hat: 'bare:mane', wear: 'coat:france:yellow' }),
  ferey: man({ skin: INK.pale, frame: [21, 75, 8], brow: 0.8, open: 3, thick: 3, nose: 13, mouth: 'shout', extra: 'old', hair: 'silver', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:yellow' }),
  simonE: man({ skin: INK.tan, frame: [19, 75, 9], brow: 2, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'copper', hat: 'bicorne:tri', wear: 'coat:france:cream' }),
  loison: man({ frame: [19, 74, 11], brow: 1.2, open: 5, thick: 2, nose: 11, hair: 'copper', hat: 'bare:short', wear: 'coat:france:rome' }),
  marchand: man({ skin: INK.pale, frame: [22, 76, 10], brow: 1.2, open: 5, thick: 3, nose: 15, hair: 'copper', whisker: 'w', hat: 'shako:rome', wear: 'coat:pompey:rome' }),
  leval: man({ frame: [22, 74, 8], brow: 0, open: 5, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', hat: 'bicorne:none', wear: 'coat:france:snow' }),
  girard: man({ skin: INK.pale, frame: [20, 72, 8], brow: -0.4, open: 5, thick: 2, nose: 10, hair: 'copper', hat: 'bare:curl', wear: 'coat:france:yellow' }),
  gazan: man({ skin: INK.tan, frame: [22, 73, 10], brow: 0, open: 5, thick: 2, nose: 13, mouth: 'shout', hair: 'silver', whisker: 'm', hat: 'cap:rome', wear: 'coat:france:cream' }),
  werle: man({ skin: INK.pale, frame: [22, 72, 15], brow: 0.4, open: 5, thick: 2, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'bicorne:snow', wear: 'coat:france:snow' }),
  thiebault: man({ skin: INK.pale, frame: [21, 74, 12], brow: 2, open: 4, thick: 2, nose: 15, hair: 'hair', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:yellow' }),
  souhamJ: man({ skin: INK.pale, frame: [21, 76, 8], brow: 1.2, open: 4, thick: 1, nose: 14, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:france:cream' }),
  redoubtRenaud: man({ skin: INK.tan, frame: [21, 73, 12], brow: 1, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', whisker: 'm', hat: 'shako:rome', wear: 'coat:france:yellow' }),
  barrieGov: man({ skin: INK.pale, frame: [18, 74, 15], brow: 0, open: 3, thick: 1, nose: 15, hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:rome' }),
  gaspardThierry: man({ frame: [20, 76, 10], brow: 2, open: 3, thick: 3, nose: 11, mouth: 'smile', extra: 'old', hair: 'silver', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:snow' }),
  veiland: man({ skin: INK.pale, frame: [19, 74, 8], brow: -0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'cap:rome', wear: 'coat:france:yellow' }),
  philippon: man({ frame: [22, 75, 14], brow: 0.8, open: 3, thick: 4, nose: 13, mouth: 'smile', hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:rome' }),
  aubertA: man({ skin: INK.tan, frame: [22, 73, 11], brow: 1.6, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'hazel', hat: 'bicorne:tri', wear: 'coat:france:snow' }),
  duchemin: man({ frame: [23, 74, 15], brow: 1.6, open: 3, thick: 3, nose: 10, mouth: 'shout', extra: 'old', hair: 'silver', hat: 'bare:short', wear: 'coat:france:yellow' }),
  maucune: man({ frame: [23, 74, 15], brow: 2, open: 4, thick: 1, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'shako:rome', wear: 'coat:france:cream' }),
  clausel: man({ skin: INK.tan, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 4, nose: 12, mouth: 'frown', hair: 'hair', hat: 'bare:curl', wear: 'coat:france:yellow' }),
  taupin: man({ frame: [23, 75, 15], brow: 0, open: 5, thick: 2, nose: 12, mouth: 'smile', hair: 'copper', hat: 'bare:curl', wear: 'coat:pompey:rome' }),
  bonnet: man({ skin: INK.pale, frame: [18, 76, 11], brow: 1.6, open: 5, thick: 2, nose: 13, hair: 'hair', whisker: 'w', hat: 'cap:rome', wear: 'coat:france:snow' }),
  lafonB: man({ frame: [21, 75, 11], brow: -0.4, open: 5, thick: 3, nose: 14, hair: 'copper', whisker: 'm', hat: 'bicorne:snow', wear: 'coat:france:rome' }),
  hornworkMajor: man({ skin: INK.pale, frame: [19, 73, 9], brow: -0.4, open: 3, thick: 3, nose: 12, mouth: 'smile', hair: 'copper', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:pompey:rome' }),
  dubreton: man({ frame: [23, 74, 14], brow: 1.4, open: 3, thick: 3, nose: 12, extra: 'scar', hair: 'hair', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:yellow' }),
  maransin: man({ frame: [19, 72, 10], brow: 0.8, open: 4, thick: 2, nose: 15, mouth: 'frown', extra: 'old', hair: 'silver', whisker: 'w', hat: 'shako:rome', wear: 'coat:france:yellow' }),
  sarrut: man({ frame: [23, 76, 10], brow: 0, open: 4, thick: 2, nose: 12, mouth: 'frown', hair: 'hair', whisker: 'm', hat: 'bicorne:none', wear: 'coat:france:cream' }),
  villatte: man({ skin: INK.tan, frame: [18, 72, 8], brow: -0.4, open: 3, thick: 2, nose: 14, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:rome' }),
  josephB: man({ skin: INK.pale, frame: [22, 73, 13], brow: -0.6, open: 4, thick: 2, nose: 12, mouth: 'smile', extra: 'fleece', hair: 'hair', hat: 'bare:short', wear: 'coat:snow:yellow' }),
  lamartiniere: man({ skin: INK.pale, frame: [23, 75, 12], brow: 1.6, open: 3, thick: 3, nose: 12, hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:cream' }),
  reyE: man({ frame: [18, 74, 13], brow: 1.6, open: 5, thick: 3, nose: 10, hair: 'hair', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:rome' }),
  darmagnac: man({ frame: [19, 72, 11], brow: 2, open: 5, thick: 1, nose: 10, mouth: 'smile', hair: 'silver', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:rome' }),
  abbe: man({ frame: [22, 73, 10], brow: -0.4, open: 3, thick: 2, nose: 15, hair: 'copper', hat: 'shako:rome', wear: 'coat:france:snow' }),
  conroux: man({ skin: INK.tan, frame: [19, 76, 12], brow: 0, open: 5, thick: 3, nose: 13, hair: 'copper', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:yellow' }),
  vandermaesen: man({ frame: [23, 72, 9], brow: 0.4, open: 4, thick: 3, nose: 15, mouth: 'frown', hair: 'hair', hat: 'bare:curl', wear: 'coat:france:cream' }),
  barbotM: man({ skin: INK.tan, frame: [21, 74, 10], brow: 0, open: 5, thick: 2, nose: 14, hair: 'silver', whisker: 'w', hat: 'cap:rome', wear: 'coat:france:rome' }),
  harispe: man({ skin: INK.pale, frame: [23, 72, 13], brow: 0.4, open: 4, thick: 3, nose: 11, hair: 'copper', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:france:yellow' }),
  parisM: man({ skin: INK.pale, frame: [23, 75, 11], brow: 0, open: 3, thick: 3, nose: 10, hair: 'hair', hat: 'bicorne:tri', wear: 'coat:france:cream' }),
  macomble: man({ frame: [19, 73, 10], brow: 1.2, open: 5, thick: 3, nose: 14, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:france:rome' }),
  thouvenot: man({ frame: [23, 75, 13], brow: 0.8, open: 5, thick: 3, nose: 15, hair: 'copper', whisker: 'm', hat: 'shako:rome', wear: 'coat:pompey:rome' }),
  darricau: man({ skin: INK.pale, frame: [18, 75, 12], brow: 0, open: 4, thick: 2, nose: 15, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:snow' }),
  bachelu: man({ skin: INK.tan, frame: [21, 72, 11], brow: 2, open: 5, thick: 2, nose: 15, hair: 'copper', whisker: 'm', hat: 'bare:curl', wear: 'coat:france:yellow' }),
  jeromeB: man({ skin: INK.pale, frame: [20, 72, 10], brow: 0.4, open: 5, thick: 2, nose: 12, mouth: 'smile', hair: 'hair', hat: 'bicorne:tri', wear: 'coat:snow:pompey' }),
  legros: man({ skin: INK.tan, frame: [26, 76, 19], brow: 2, open: 4, thick: 4, nose: 12, mouth: 'shout', extra: 'belts', hair: 'hair', whisker: 'M', hat: 'shako:rome', wear: 'coat:france:rome' }),
  donzelot: man({ skin: INK.pale, frame: [22, 74, 13], brow: 2, open: 3, thick: 2, nose: 13, mouth: 'smile', hair: 'silver', whisker: 'w', hat: 'bicorne:tri', wear: 'coat:france:yellow' }),
  marcognet: man({ frame: [19, 73, 13], brow: 0, open: 5, thick: 2, nose: 12, hair: 'hazel', whisker: 'm', hat: 'bare:short', wear: 'coat:france:cream' }),
  durutte: man({ skin: INK.pale, frame: [22, 76, 15], brow: 1.2, open: 4, thick: 2, nose: 13, mouth: 'shout', hair: 'hair', hat: 'shako:rome', wear: 'coat:france:rome' }),
  michel: man({ frame: [22, 74, 14], brow: 1.6, open: 3, thick: 4, nose: 12, mouth: 'shout', hair: 'silver', whisker: 'M', hat: 'bearskin', wear: 'coat:france:snow' }),
  roosGov: man({ skin: INK.pale, frame: [20, 74, 12], brow: 0.8, open: 3, thick: 1, nose: 12, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'bare:curl', wear: 'coat:france:snow' }),
  peronneGov: man({ skin: INK.tan, frame: [18, 72, 13], brow: 2, open: 5, thick: 3, nose: 11, hair: 'copper', whisker: 'w', hat: 'cap:rome', wear: 'coat:france:yellow' }),

  // 프랑스의 기병
  debelle: man({ skin: INK.tan, frame: [22, 76, 10], brow: -0.4, open: 3, thick: 2, nose: 13, mouth: 'shout', hair: 'hazel', whisker: 'w', hat: 'helmet:rome', wear: 'hussar:leaf' }),
  lefebvreD: man({ frame: [21, 76, 10], brow: 0.4, open: 3, thick: 3, nose: 14, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'hussar:rome', wear: 'hussar:france' }),
  colbertA: man({ skin: INK.pale, frame: [18, 75, 10], brow: 0.4, open: 4, thick: 3, nose: 15, hair: 'copper', whisker: 'w', hat: 'czapka:rome', wear: 'coat:leaf:rome' }),
  franceschi: man({ skin: INK.pale, frame: [20, 76, 13], brow: 0, open: 3, thick: 1, nose: 11, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:leaf:yellow' }),
  montbrun: man({ skin: INK.pale, frame: [23, 73, 13], brow: 0.8, open: 4, thick: 3, nose: 12, hair: 'copper', whisker: 'w', hat: 'hussar:leaf', wear: 'breast:france' }),
  latourM: man({ frame: [19, 72, 8], brow: 0, open: 5, thick: 2, nose: 14, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'helmet:snow', wear: 'hussar:leaf' }),
  bron: man({ skin: INK.pale, frame: [22, 74, 10], brow: 1.6, open: 4, thick: 3, nose: 14, hair: 'copper', whisker: 'w', hat: 'helmet:rome', wear: 'coat:leaf:yellow' }),
  lallemandF: man({ skin: INK.pale, frame: [19, 73, 13], brow: 0.4, open: 3, thick: 1, nose: 13, hair: 'copper', whisker: 'w', hat: 'hussar:rome', wear: 'breast:france' }),
  perreimond: man({ frame: [20, 73, 11], brow: 1.2, open: 3, thick: 2, nose: 12, hair: 'hazel', whisker: 'w', hat: 'czapka:rome', wear: 'hussar:leaf' }),
  carrieB: man({ skin: INK.tan, frame: [20, 72, 10], brow: 1.6, open: 5, thick: 2, nose: 15, hair: 'copper', hat: 'bicorne:snow', wear: 'hussar:france' }),
  treillard: man({ skin: INK.tan, frame: [19, 75, 11], brow: 1.2, open: 3, thick: 2, nose: 15, mouth: 'smile', hair: 'hazel', whisker: 'm', hat: 'hussar:leaf', wear: 'coat:leaf:rome' }),
  curto: man({ frame: [18, 72, 15], brow: 1.2, open: 3, thick: 3, nose: 14, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'helmet:snow', wear: 'coat:leaf:yellow' }),
  boyerD: man({ frame: [23, 72, 13], brow: 0.4, open: 5, thick: 2, nose: 13, hair: 'hazel', whisker: 'w', hat: 'helmet:rome', wear: 'hussar:france' }),
  digeon: man({ frame: [23, 72, 15], brow: 1.6, open: 4, thick: 3, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'hussar:rome', wear: 'coat:leaf:rome' }),
  vialG: man({ frame: [22, 75, 12], brow: 1.2, open: 4, thick: 2, nose: 12, hair: 'hazel', hat: 'czapka:rome', wear: 'coat:leaf:yellow' }),
  pire: man({ skin: INK.pale, frame: [23, 75, 9], brow: 1.2, open: 5, thick: 2, nose: 15, hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'breast:france' }),
  marbot: man({ skin: INK.pale, frame: [18, 74, 10], brow: -0.4, open: 5, thick: 3, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'hussar:leaf', wear: 'hussar:leaf' }),
  milhaud: man({ frame: [21, 75, 12], brow: 1.8, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'helmet:rome', wear: 'breast:france' }),

  // 덴마크
  castenskiold: man({ frame: [21, 75, 12], brow: 0, open: 3, thick: 2, nose: 13, mouth: 'frown', hair: 'sandy', hat: 'tricorn:lace', wear: 'coat:rome:cream' }),
  oxholm: man({ skin: INK.tan, frame: [20, 76, 8], brow: 0, open: 5, thick: 2, nose: 14, mouth: 'shout', hair: 'sandy', whisker: 'w', hat: 'round', wear: 'coat:leaf:rome' }),

  // 이야기의 사람
  ladyMornington: man({ skin: INK.pale, frame: [20, 73, 9], brow: 1, open: 3, thick: 1, nose: 14, mouth: 'frown', extra: 'old', lash: true, hair: 'silver', hat: 'mob:pompey', wear: 'shawl:black' }),
  smithHughes: man({ skin: INK.tan, frame: [24, 75, 16], brow: 0.6, open: 4, thick: 4, nose: 12, mouth: 'smile', hair: 'copper', whisker: 'f', hat: 'kerchief:rome', wear: 'vest:leather' }),
  pignerol: man({ skin: INK.pale, frame: [19, 75, 9], brow: 0.2, open: 3, thick: 2, nose: 14, mouth: 'smile', extra: 'roll old', hair: 'white', hat: 'tricorn:lace', wear: 'coat:pompey:yellow' }),
  oldSergeant: man({ skin: INK.tan, frame: [22, 75, 13], brow: 0, open: 3, thick: 4, nose: 13, mouth: 'smile', extra: 'old scar', hair: 'white', whisker: 'F', hat: 'shako:rome', wear: 'coat:britain:rome' }),
  kitty: man({ skin: INK.pale, frame: [19, 72, 8], brow: -0.6, open: 6, thick: 1, nose: 10, mouth: 'smile', lash: true, hair: 'hazel', hat: 'lady:l', wear: 'gown:snow' }),
  richardW: man({ skin: INK.pale, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 3, nose: 14, extra: 'star sash', hair: 'white', hat: 'bare:curl', wear: 'suit:pompey:snow' }),
  nelson: man({ skin: INK.pale, frame: [18, 73, 8], brow: -0.4, open: 4, thick: 2, nose: 13, mouth: 'smile', extra: 'sleeve star scar', hair: 'white', hat: 'bicorne:snow', wear: 'coat:france:snow' }),
  castlereagh: man({ skin: INK.pale, frame: [19, 74, 10], brow: 0, open: 4, thick: 2, nose: 13, extra: 'scarf', hair: 'hazel', hat: 'bare:curl', wear: 'suit:black:snow' }),
  madridGirl: man({ skin: INK.tan, frame: [20, 72, 9], brow: 0, open: 6, thick: 2, nose: 10, mouth: 'smile', lash: true, hair: 'hair', hat: 'mantilla:black', wear: 'gown:rome' }),
  duchessRichmond: man({ skin: INK.pale, frame: [21, 73, 10], brow: 0.6, open: 4, thick: 1, nose: 12, mouth: 'smile', extra: 'tiara', lash: true, hair: 'copper', hat: 'lady:l', wear: 'gown:pompey' }),
  winchilsea: man({ skin: INK.pale, frame: [24, 75, 16], brow: 1.6, open: 4, thick: 4, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'round', wear: 'suit:pompey:snow' }),
  greyBoy: man({ skin: INK.pale, frame: [21, 69, 10], brow: -0.8, open: 6, thick: 1, nose: 9, mouth: 'smile', hair: 'straw', hat: 'bare:short', wear: 'vest:pompey' }),
};
