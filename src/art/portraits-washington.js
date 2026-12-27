import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { features, head, strands, tuft } from './portrait-parts.js';
import { EXTRA, HAIR, HAT, WEAR, man } from './portraits-napoleon.js';

// 조지 워싱턴 편의 인물. 녹스의 다친 손, 모건의 뺨 흉터, 게이츠의 안경, 매리언의 초승달 모자,
// 풀라스키의 콧수염처럼 널리 알려진 특징 말고는 거의 모두 게임용 각색이다.
// 얼굴과 옷의 바탕은 나폴레옹 편과 함께 쓴다. 이 시대의 모자와 옷만 여기에서 더한다.

const pick = (tag, team) => (tag === 'team' ? team : INK[tag]);
const body = [[4, 104], [8, 86], [24, 76], [40, 71], [56, 71], [72, 76], [88, 86], [92, 104]];

Object.assign(HAIR, { white: INK.snow, sandy: INK.sand, grey: INK.iron });

Object.assign(HAT, {
  // 챙을 세 쪽으로 접은 모자. 딱지는 휘장이나 깃털의 색
  tricorn(p, tag) {
    p.paint(curve([[30, 22], [32, 6], [48, 1], [64, 6], [66, 22]]), INK.black, { tone: 0.2 });
    p.paint(curve([[2, 24], [12, 10], [28, 13], [48, 27], [68, 13], [84, 10], [94, 24], [74, 28], [48, 35], [22, 28]]), INK.black, { tone: 0.9 });
    const lace = tag === 'none' || tag === 'black' ? INK.iron : INK.bronze;
    p.paint(limb(12, 11, 1.2, 29, 14, 1.2), lace, { tone: 0.6 }).paint(limb(29, 14, 1.2, 48, 28, 1.2), lace, { tone: 0.6 }).paint(limb(48, 28, 1.2, 67, 14, 1.2), lace, { tone: 0.6 }).paint(limb(67, 14, 1.2, 84, 11, 1.2), lace, { tone: 0.6 });
    if (tag === 'none') return;
    if (tag !== 'black' && tag !== 'lace') p.paint(curve([[66, 14], [66, -4], [74, -9], [80, 0], [74, 15]]), INK[tag], { tone: 0.6, detail: strands });
    p.paint(ellipse(69, 16, 5, 5), INK.black, { tone: 1.6 }).paint(ellipse(69, 16, 2, 2), tag === 'black' ? INK.snow : INK.bronze, { tone: 1 });
  },
  // 헤센 척탄병의 놋쇠 판 모자
  mitre(p, tag) {
    p.paint(curve([[28, 32], [30, 8], [48, -12], [66, 8], [68, 32], [48, 28]]), INK[tag], { tone: 0.8, detail: (x, y) => (Math.abs(Math.sin(x * 0.4) * 6 + y - 8) < 1.2 ? -1.4 : 0) });
    p.paint(ellipse(48, 12, 8, 8), INK[tag], { tone: 1.6 }).paint(ellipse(48, 12, 4, 4), INK.rome, { tone: 0.6 }).paint(ellipse(48, -11, 4, 4), INK.rome, { tone: 0.9 });
    p.paint(limb(27, 30, 2.6, 69, 30, 2.6), INK[tag], { tone: 0.2 });
  },
  // 경보병의 가죽 모자. 앞판이 서 있다
  light(p, tag, team) {
    p.paint(curve([[24, 32], [24, 12], [36, 2], [60, 2], [72, 12], [72, 32], [48, 27]]), INK.black, { tone: 0.8 });
    p.paint(curve([[35, 26], [35, 6], [48, -3], [61, 6], [61, 26], [48, 23]]), INK.black, { tone: 1.7 });
    if (tag === 'moon') p.paint(curve([[36, 12], [40, 22], [48, 25], [56, 22], [60, 12], [54, 18], [48, 19], [42, 18]]), INK.silver, { tone: 1 });
    else { p.paint(ellipse(48, 14, 6, 6), pick(tag, team), { tone: 0.8 }).paint(curve([[62, 10], [72, -8], [80, -4], [74, 14]]), pick(tag, team), { tone: 0.6, detail: strands }); }
  },
  // 볏을 털로 두른 경기병 투구
  crest(p, tag) {
    p.paint(curve([[23, 34], [23, 16], [34, 4], [62, 4], [73, 16], [73, 34], [48, 28]]), INK.black, { tone: 0.9 });
    p.paint(curve([[25, 14], [30, -4], [48, -11], [68, -4], [80, 14], [82, 30], [72, 18], [62, 6], [48, 2], [34, 6]]), INK.leather, { tone: -0.3, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.7) });
    p.paint(curve([[23, 27], [48, 21], [73, 27], [73, 34], [48, 28], [23, 34]]), INK[tag], { tone: 0.6 });
    p.paint(curve([[20, 38], [48, 28], [76, 38], [70, 40], [48, 34], [26, 40]]), INK.black, { tone: 1.6 });
  },
  // 사냥꾼의 털모자
  fur(p, tag) {
    p.paint(curve([[20, 34], [20, 12], [32, 0], [64, 0], [76, 12], [76, 34], [48, 28]]), INK[tag], { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.6) });
    p.paint(curve([[70, 26], [82, 34], [84, 56], [78, 66], [74, 50]]), INK[tag], { tone: 0.4, detail: (x, y) => (Math.floor(y) % 10 < 4 ? -1.6 : 0.6) });
  },
  // 스코틀랜드의 납작한 모자
  bonnet(p, tag) {
    p.paint(curve([[14, 20], [22, 6], [48, 0], [74, 6], [84, 20], [70, 26], [48, 22], [26, 26]]), INK.pompey, { tone: -0.2 });
    p.paint(curve([[24, 32], [25, 22], [48, 17], [71, 22], [72, 32], [48, 26]]), INK[tag], { tone: 0.6, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -1.6 : 0.8) });
    p.paint(ellipse(48, 2, 5, 4), INK.rome, { tone: 0.8 }).paint(curve([[66, 14], [68, -6], [76, -8], [76, 14]]), INK.black, { tone: 1.2, detail: strands });
  },
  // 깃털을 꽂은 하우데노사우니의 가스토웨
  gustoweh(p, tag) {
    for (const [x, y, lean] of [[36, 0, -8], [48, -3, 0], [60, 0, 8]]) p.paint(curve([[x - 3, 14], [x - 5 + lean, y], [x + lean, y - 11], [x + 5 + lean, y], [x + 3, 14]]), INK.snow, { tone: 0.7, detail: (px, py) => (py < 4 ? -3.4 : strands(px, py)) });
    p.paint(curve([[24, 34], [24, 17], [36, 8], [60, 8], [72, 17], [72, 34], [48, 27]]), INK.leather, { tone: 0.5, detail: (x, y) => (tuft(x, y) ? 0.9 : -0.2) });
    p.paint(curve([[23, 34], [24, 25], [48, 19], [72, 25], [73, 34], [48, 27]]), INK[tag], { tone: 0.6, detail: (x) => (Math.floor(x) % 8 < 2 ? 1.6 : 0) });
  },
  // 머릿수건에 깃털 하나
  scarfed(p, tag) {
    p.paint(curve([[62, 12], [70, -10], [78, -12], [78, 2], [70, 16]]), INK.snow, { tone: 0.6, detail: strands });
    p.paint(curve([[20, 34], [20, 16], [34, 5], [62, 5], [76, 16], [76, 34], [48, 27]]), INK[tag], { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.4) % 7 < 1 ? -1.5 : 0.2) });
  },
  // 여자들의 흰 모자
  mob(p, tag) {
    p.paint(curve([[22, 44], [18, 24], [28, 6], [48, 0], [68, 6], [78, 24], [74, 44], [66, 30], [48, 24], [30, 30]]), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 < 1 ? -1.2 : 0.2) });
    p.paint(curve([[24, 28], [48, 14], [72, 28], [70, 33], [48, 20], [26, 33]]), INK[tag], { tone: 0.6 });
  },
  // 길게 늘어뜨린 검은 머리와 구슬 띠
  braid(p, tag) {
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 24], [48 + side * 28, 40], [48 + side * 30, 78], [48 + side * 22, 92], [48 + side * 19, 70], [48 + side * 21, 46]]), INK.hair, { tone: 0.6, detail: (x, y) => (Math.floor(y + side * x * 0.4) % 7 < 1 ? -1.4 : 0.3) });
    p.paint(curve([[24, 42], [24, 24], [34, 11], [48, 8], [62, 11], [72, 24], [72, 42], [64, 28], [49, 20], [47, 20], [32, 28]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(curve([[25, 27], [48, 17], [71, 27], [71, 31], [48, 21], [25, 31]]), INK[tag], { tone: 0.8, detail: (x) => (Math.floor(x) % 6 < 2 ? 1.8 : 0) });
  },
});

Object.assign(WEAR, {
  // 술이 달린 사냥 옷
  hunt(p, main) {
    p.paint(curve(body), main, { tone: 0.1 });
    p.paint(curve([[20, 78], [40, 70], [56, 70], [76, 78], [84, 94], [48, 90], [12, 94]]), main, { tone: 0.7 });
    for (let x = 13; x < 84; x += 4) p.paint(limb(x, 92 - Math.abs(x - 48) * -0.05, 1, x, 98, 0.8), main, { tone: 1.2 });
    p.paint(shape([[42, 72], [54, 72], [48, 86]], { round: 0.2 }), INK.cream, { tone: 0.4 });
    p.paint(limb(70, 76, 2, 26, 104, 2), INK.leather, { tone: -0.4 });
  },
  // 어깨에 두른 담요와 은 목걸이
  blanket(p, main, trim) {
    p.paint(curve(body), INK.cream, { tone: -0.2 });
    p.paint(curve([[4, 104], [7, 84], [26, 74], [40, 76], [70, 104]]), main, { tone: 0.5 }).paint(curve([[92, 104], [89, 84], [70, 74], [58, 76], [62, 104]]), main, { tone: 0 });
    p.paint(limb(27, 76, 1.8, 66, 104, 1.8), trim, { tone: 0.9 });
    p.paint(curve([[40, 80], [48, 84], [56, 80], [54, 90], [48, 93], [42, 90]]), INK.silver, { tone: 0.9 });
  },
  // 단순한 셔츠와 조끼
  vest(p, main) {
    p.paint(curve(body), INK.cream, { tone: 0.2, detail: (x) => (Math.floor(x) % 11 === 0 ? -0.7 : 0) });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 3, 80], [48 + side * 18, 75], [48 + side * 27, 84], [48 + side * 25, 104], [48 + side * 3, 104]]), main, { tone: side < 0 ? 0.5 : 0 });
    p.paint(curve([[37, 71], [59, 71], [58, 80], [48, 84], [38, 80]]), INK.cream, { tone: 0.8 });
  },
  // 어깨걸이를 두른 여자 옷
  shawl(p, main) {
    p.paint(curve(body), main, { tone: 0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) });
    p.paint(curve([[16, 86], [36, 70], [60, 70], [80, 86], [62, 92], [48, 104], [34, 92]]), INK.snow, { tone: 0.4, detail: (x, y) => (Math.floor(x + y) % 12 === 0 ? -0.8 : 0) });
  },
});

Object.assign(EXTRA, {
  // 귀 옆에 말아 붙인 가발
  roll(p, skin, hair) { for (const side of [-1, 1]) for (const y of [41, 48]) p.paint(limb(48 + side * 20, y, 3, 48 + side * 28, y + 1, 3), hair, { tone: 0.7 }); },
  // 별 모양 훈장
  star(p) { for (let a = 0; a < 8; a += 1) p.paint(limb(28, 92, 1.6, 28 + Math.cos(a * 0.785) * 8, 92 + Math.sin(a * 0.785) * 8, 0.8), INK.silver, { tone: 0.9 }); p.paint(ellipse(28, 92, 3, 3), INK.bronze, { tone: 1.2 }); },
  // 가슴을 가로지르는 띠. 파랑과 분홍
  sash(p) { p.paint(limb(24, 78, 4, 70, 104, 4), INK.pompey, { tone: 1.2 }); },
  pinkSash(p) { p.paint(limb(24, 78, 4, 70, 104, 4), INK.rome, { tone: 1.4 }); },
  beads(p) { for (let i = -4; i <= 4; i += 1) p.paint(ellipse(48 + i * 5, 86 - i * i * 0.6, 2.2, 2.2), i % 2 ? INK.snow : INK.xia, { tone: 1 }); },
  ears(p) { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 22, 60, 2.6, 4), INK.silver, { tone: 1 }); },
  paint(p) { p.line(INK.rome, 3, 29, 53, 40, 55, 2).line(INK.rome, 3, 56, 55, 67, 53, 2); },
  feather(p) { p.paint(curve([[78, 104], [82, 80], [92, 62], [92, 82], [84, 104]]), INK.snow, { tone: 0.8, detail: strands }); },
});

export const WASHINGTON = {
  tecumseh: man({skin:INK.tan,frame:[21,76,12],brow:1.8,open:4,thick:3,nose:14,extra:'ears',hair:'hair',hat:'scarfed:rome',wear:'blanket:nations:cream'}),
  tecumsehGuard: man({skin:INK.tan,frame:[23,75,13],brow:1.6,open:3,nose:12,hair:'hair',hat:'bare:long',wear:'blanket:leaf:cream'}),
  tecumsehBow: man({skin:INK.tan,frame:[19,72,10],brow:1.1,open:5,nose:10,hair:'hair',hat:'scarfed:cream',wear:'blanket:rome:leaf'}),
  tecumsehScout: man({skin:INK.tan,frame:[20,74,12],brow:1.7,open:4,nose:13,hair:'hair',hat:'bare:long',wear:'coat:leather:cream'}),
  tecumsehAid: man({skin:INK.tan,frame:[22,76,14],brow:.5,open:3,nose:12,hair:'silver',hat:'scarfed:leaf',wear:'blanket:leather:rome'}),

  frederick: man({frame:[20,76,11],skin:INK.pale,brow:1.4,open:5,nose:15,thick:3,extra:'star',hair:'silver',hat:'tricorn:black',wear:'coat:prussia:rome'}),
  frederickGuard: man({frame:[22,74,12],brow:1.1,open:3,nose:11,hair:'sandy',hat:'tricorn:cream',wear:'coat:prussia:cream'}),
  frederickBow: man({frame:[23,77,15],brow:1.9,open:4,nose:12,hair:'silver',hat:'tricorn:rome',wear:'coat:prussia:rome'}),
  frederickScout: man({frame:[18,71,10],brow:1.2,open:5,nose:10,hair:'sandy',hat:'tricorn:leaf',wear:'coat:prussia:leaf'}),
  frederickAid: man({frame:[20,75,13],brow:.4,open:3,nose:14,hair:'silver',hat:'bare:tail',wear:'coat:prussia:cream'}),
  // 분을 바른 머리를 뒤로 묶고, 푸른 외투에 푸른 띠를 두른 주인공
  washington(p) {
    p.paint(curve(body), INK.france, { tone: -0.2, detail: (x) => (Math.floor(x) % 15 === 0 ? -0.8 : 0) });
    p.paint(shape([[40, 74], [56, 74], [62, 104], [34, 104]], { round: 0.3 }), INK.royal, { tone: 1.6 });
    p.paint(limb(24, 78, 4, 62, 104, 4), INK.pompey, { tone: 1.4 });
    for (const side of [-1, 1]) {
      p.paint(shape([[48 + side * 9, 74], [48 + side * 25, 80], [48 + side * 22, 104], [48 + side * 12, 104]], { round: 0.4 }), INK.royal, { tone: side < 0 ? 1.5 : 1 });
      for (const y of [86, 94, 102]) p.paint(ellipse(48 + side * 19, y, 2, 2), INK.bronze, { tone: 1.4 });
      p.paint(ellipse(48 + side * 37, 82, 11, 5.5, side * 14), INK.bronze, { tone: 1 });
      for (let x = 28; x < 47; x += 4) p.paint(limb(48 + side * x, 85, 1.7, 48 + side * (x + 1), 95, 1.7), INK.bronze, { tone: side < 0 ? 0.8 : 0.3 });
    }
    head(p, INK.skin, { wide: 21, chin: 75, jaw: 13 });
    features(p, INK.skin, { brow: 0.4, open: 3, thick: 2, nose: 14 });
    for (const side of [-1, 1]) p.dot(INK.pompey, 4, 48 + side * 10 - 1, 47, 2, 1).line(INK.skin, 1, 48 + side * 14, 54, 48 + side * 8, 57);
    p.paint(curve([[24, 50], [23, 28], [32, 12], [48, 7], [64, 12], [73, 28], [72, 50], [67, 42], [64, 27], [48, 21], [32, 27], [29, 42]]), INK.snow, { tone: 0.1, detail: strands });
    for (const side of [-1, 1]) for (const y of [42, 50]) p.paint(limb(48 + side * 21, y, 3.6, 48 + side * 28, y + 2, 3.6), INK.snow, { tone: 0.3 });
    p.paint(curve([[72, 54], [84, 56], [82, 66], [73, 62]]), INK.black, { tone: 0.7 });
    p.paint(curve([[36, 73], [48, 79], [60, 73], [61, 80], [53, 84], [56, 98], [48, 94], [40, 98], [43, 84], [35, 80]]), INK.snow, { tone: 0.4, detail: strands });
  },

  // 대륙군
  craik: man({ frame: [20, 74, 10], brow: -0.8, open: 4, thick: 3, nose: 14, mouth: 'smile', extra: 'old', hair: 'silver', hat: 'bare:curl', wear: 'suit:pompey:cream' }),
  mercer: man({ frame: [23, 72, 15], brow: 1.2, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'hazel', hat: 'bare:short', wear: 'coat:france:rome' }),
  heath: man({ frame: [18, 75, 12], brow: 1.2, open: 5, thick: 2, nose: 11, hair: 'hair', hat: 'bare:tail', wear: 'coat:france:snow' }),
  woodford: man({ skin: INK.tan, frame: [22, 73, 12], brow: 1.6, open: 3, thick: 3, nose: 12, hair: 'sandy', hat: 'tricorn:snow', wear: 'coat:pompey:rome' }),
  greeneC: man({ skin: INK.tan, frame: [21, 72, 12], brow: 1.6, open: 5, thick: 1, nose: 12, hair: 'silver', hat: 'tricorn:leaf', wear: 'coat:wei:cream' }),
  sullivan: man({ skin: INK.pale, frame: [19, 72, 11], brow: 0.4, open: 5, thick: 2, nose: 12, mouth: 'shout', hair: 'sandy', hat: 'tricorn:rome', wear: 'coat:france:royal' }),
  stclair: man({ frame: [19, 74, 15], brow: 1.2, open: 5, thick: 3, nose: 10, hair: 'hair', hat: 'tricorn:black', wear: 'coat:france:cream' }),
  maxwell: man({ skin: INK.tan, frame: [18, 73, 12], brow: 2, open: 5, thick: 3, nose: 15, hair: 'hair', hat: 'bare:curl', wear: 'coat:france:rome' }),
  smallwood: man({ skin: INK.tan, frame: [23, 73, 10], brow: 2, open: 5, thick: 3, nose: 10, mouth: 'frown', extra: 'roll', hair: 'sandy', hat: 'tricorn:lace', wear: 'coat:pompey:rome' }),
  gistM: man({ skin: INK.pale, frame: [18, 72, 13], brow: 1.6, open: 3, thick: 3, nose: 12, hair: 'hair', hat: 'bare:short', wear: 'coat:wei:cream' }),
  haslet: man({ frame: [23, 74, 12], brow: 1.6, open: 3, thick: 1, nose: 12, hair: 'hair', hat: 'bare:tail', wear: 'coat:france:royal' }),
  mcdougall: man({ frame: [20, 73, 11], brow: 0.8, open: 5, thick: 2, nose: 13, hair: 'silver', hat: 'tricorn:snow', wear: 'coat:france:cream' }),
  magaw: man({ skin: INK.pale, frame: [23, 73, 11], brow: 0, open: 4, thick: 2, nose: 12, mouth: 'frown', hair: 'sandy', hat: 'tricorn:leaf', wear: 'coat:france:rome' }),
  cadwaladerL: man({ frame: [19, 76, 15], brow: 1.2, open: 3, thick: 3, nose: 15, hair: 'white', hat: 'tricorn:rome', wear: 'coat:france:snow' }),
  monroe: man({ skin: INK.pale, frame: [19, 72, 9], brow: 2, open: 4, thick: 1, nose: 13, extra: 'roll', hair: 'silver', hat: 'tricorn:black', wear: 'coat:pompey:rome' }),
  forrest: man({ frame: [23, 76, 12], brow: 0, open: 3, thick: 3, nose: 10, hair: 'sandy', hat: 'bare:curl', wear: 'coat:wei:cream' }),
  poor: man({ skin: INK.pale, frame: [21, 74, 10], brow: 0, open: 4, thick: 3, nose: 15, mouth: 'smile', extra: 'roll', hair: 'sandy', hat: 'tricorn:lace', wear: 'coat:france:cream' }),
  learned: man({ skin: INK.tan, frame: [19, 74, 13], brow: -0.4, open: 5, thick: 2, nose: 11, hair: 'silver', hat: 'bare:short', wear: 'coat:france:rome' }),
  gansevoort: man({ skin: INK.tan, frame: [21, 73, 10], brow: -0.4, open: 5, thick: 2, nose: 10, mouth: 'shout', hair: 'silver', hat: 'bare:tail', wear: 'coat:france:snow' }),
  clintonJ: man({ frame: [21, 72, 9], brow: 0, open: 3, thick: 2, nose: 12, mouth: 'smile', extra: 'roll', hair: 'hazel', hat: 'tricorn:snow', wear: 'coat:pompey:rome' }),
  daytonE: man({ frame: [21, 76, 11], brow: 0, open: 3, thick: 3, nose: 11, mouth: 'frown', extra: 'roll', hair: 'hazel', hat: 'tricorn:leaf', wear: 'coat:wei:cream' }),
  proctor: man({ skin: INK.pale, frame: [19, 76, 9], brow: 1.2, open: 5, thick: 3, nose: 13, extra: 'roll', hair: 'silver', hat: 'tricorn:rome', wear: 'coat:france:royal' }),
  dearborn: man({ frame: [22, 76, 15], brow: 1.6, open: 3, thick: 2, nose: 10, mouth: 'frown', hair: 'white', hat: 'tricorn:black', wear: 'coat:france:cream' }),
  muhlenberg: man({ frame: [21, 74, 11], brow: 1, open: 3, thick: 2, nose: 14, mouth: 'shout', hair: 'hair', hat: 'bare:tail', wear: 'coat:black:cream' }),
  montgomeryR: man({ skin: INK.pale, frame: [18, 75, 10], brow: 0.4, open: 5, thick: 2, nose: 14, mouth: 'frown', hair: 'white', hat: 'tricorn:lace', wear: 'coat:pompey:rome' }),
  lamb: man({ skin: INK.pale, frame: [19, 73, 8], brow: 0.4, open: 5, thick: 3, nose: 14, hair: 'hair', hat: 'bare:short', wear: 'coat:wei:cream' }),
  leitch: man({ skin: INK.pale, frame: [22, 76, 9], brow: 2, open: 5, thick: 3, nose: 13, hair: 'white', hat: 'bare:tail', wear: 'coat:france:royal' }),
  stephen: man({ skin: INK.pale, frame: [22, 74, 15], brow: 1.6, open: 5, thick: 1, nose: 11, mouth: 'smile', extra: 'roll', hair: 'sandy', hat: 'tricorn:snow', wear: 'coat:france:cream' }),
  peyroney: man({ frame: [22, 73, 8], brow: 1.2, open: 5, thick: 1, nose: 15, mouth: 'frown', extra: 'roll', hair: 'sandy', hat: 'tricorn:leaf', wear: 'coat:france:rome' }),
  mackay: man({ skin: INK.pale, frame: [21, 74, 9], brow: 1.2, open: 4, thick: 1, nose: 14, mouth: 'shout', hair: 'hazel', hat: 'tricorn:rome', wear: 'coat:france:snow' }),
  smithSam: man({ skin: INK.pale, frame: [23, 75, 15], brow: 1.6, open: 3, thick: 1, nose: 11, mouth: 'smile', hair: 'silver', hat: 'tricorn:black', wear: 'coat:pompey:rome' }),
  francisE: man({ skin: INK.tan, frame: [23, 72, 11], brow: 0, open: 5, thick: 3, nose: 11, mouth: 'shout', hair: 'sandy', hat: 'bare:curl', wear: 'coat:wei:cream' }),
  angell: man({ skin: INK.tan, frame: [18, 76, 12], brow: 1.6, open: 5, thick: 3, nose: 13, mouth: 'smile', extra: 'roll', hair: 'sandy', hat: 'tricorn:lace', wear: 'coat:france:cream' }),
  laurens: man({ skin: INK.tan, frame: [18, 76, 8], brow: 2, open: 4, thick: 3, nose: 14, mouth: 'smile', hair: 'white', hat: 'bare:short', wear: 'coat:france:rome' }),
  williamsO: man({ frame: [21, 75, 13], brow: 2, open: 4, thick: 2, nose: 15, hair: 'hazel', hat: 'bare:tail', wear: 'coat:france:snow' }),
  howardJ: man({ frame: [19, 76, 15], brow: 0, open: 5, thick: 2, nose: 10, mouth: 'smile', hair: 'sandy', hat: 'tricorn:snow', wear: 'coat:pompey:rome' }),
  kirkwood: man({ frame: [21, 73, 8], brow: 2, open: 5, thick: 2, nose: 12, mouth: 'shout', extra: 'roll', hair: 'white', hat: 'tricorn:leaf', wear: 'coat:wei:cream' }),
  stevensE: man({ frame: [19, 76, 8], brow: 1.6, open: 3, thick: 2, nose: 15, extra: 'roll', hair: 'hair', hat: 'tricorn:rome', wear: 'coat:france:royal' }),
  hugerI: man({ skin: INK.tan, frame: [21, 74, 9], brow: 0.8, open: 3, thick: 3, nose: 15, extra: 'roll', hair: 'white', hat: 'tricorn:black', wear: 'coat:france:cream' }),
  sumner: man({ frame: [18, 74, 13], brow: 0, open: 4, thick: 2, nose: 15, mouth: 'frown', hair: 'hair', hat: 'bare:curl', wear: 'coat:france:rome' }),
  davidsonW: man({ skin: INK.tan, frame: [19, 76, 8], brow: 1.6, open: 4, thick: 3, nose: 10, mouth: 'smile', extra: 'roll', hair: 'hazel', hat: 'tricorn:lace', wear: 'coat:pompey:rome' }),
  hand: man({ frame: [21, 76, 12], brow: 0.8, open: 5, thick: 2, nose: 13, mouth: 'smile', hair: 'white', hat: 'bare:short', wear: 'coat:wei:cream' }),
  mifflin: man({ skin: INK.pale, frame: [20, 72, 11], brow: 0, open: 5, thick: 3, nose: 14, mouth: 'smile', hair: 'hazel', hat: 'bare:curl', wear: 'coat:france:royal' }),
  reed: man({ skin: INK.tan, frame: [18, 75, 15], brow: 1.2, open: 5, thick: 2, nose: 10, mouth: 'frown', hair: 'sandy', hat: 'tricorn:snow', wear: 'coat:france:cream' }),
  clintonG: man({ frame: [24, 74, 16], brow: 1.2, open: 3, thick: 4, nose: 12, hair: 'silver', hat: 'bare:curl', wear: 'coat:france:cream' }),
  wayne: man({ skin: INK.pale, frame: [20, 75, 11], brow: 1.6, open: 5, thick: 2, nose: 13, mouth: 'shout', extra: 'roll', hair: 'hazel', hat: 'tricorn:rome', wear: 'coat:france:rome' }),
  stirling: man({ frame: [23, 74, 14], brow: 0.8, open: 3, thick: 3, nose: 13, mouth: 'smile', extra: 'star', hair: 'silver', hat: 'bare:bald', wear: 'coat:france:royal' }),
  lincolnB: man({ frame: [25, 75, 18], brow: -0.6, open: 3, thick: 2, nose: 10, hair: 'white', hat: 'bare:short', wear: 'coat:france:cream' }),
  hamiltonA: man({ skin: INK.pale, frame: [19, 72, 9], brow: 0.6, open: 4, thick: 1, nose: 12, mouth: 'smile', hair: 'copper', hat: 'bare:tail', wear: 'coat:qin:rome' }),
  greene: man({ frame: [23, 73, 11], brow: -0.4, open: 3, thick: 3, nose: 11, extra: 'old', hair: 'hazel', hat: 'tricorn:black', wear: 'coat:france:royal' }),
  knox: man({ frame: [25, 76, 18], brow: 0.8, open: 3, thick: 2, nose: 14, mouth: 'smile', extra: 'bandhand', hair: 'silver', hat: 'bare:mane', wear: 'coat:france:rome' }),
  gates: man({ frame: [21, 75, 11], brow: -0.6, open: 3, thick: 2, nose: 11, extra: 'glasses old', hair: 'white', hat: 'bare:tail', wear: 'coat:france:cream' }),
  leeC: man({ frame: [17, 78, 7], brow: 1.6, open: 3, thick: 2, nose: 16, mouth: 'frown', hair: 'hazel', hat: 'tricorn:none', wear: 'coat:pompey:cream' }),
  arnold: man({ skin: INK.tan, frame: [22, 73, 14], brow: 1.8, open: 4, thick: 3, nose: 12, mouth: 'frown', hair: 'hair', hat: 'bare:tail', wear: 'coat:france:rome' }),
  moultrie: man({ frame: [22, 74, 13], brow: 0.2, open: 5, thick: 3, nose: 14, mouth: 'smile', hair: 'white', hat: 'light:moon', wear: 'coat:france:rome' }),
  weedon: man({ skin: INK.pale, frame: [19, 73, 10], brow: 0.8, open: 3, thick: 2, nose: 10, hair: 'hazel', hat: 'bare:curl', wear: 'coat:france:rome' }),
  burton: man({ skin: INK.tan, frame: [20, 74, 9], brow: 1.2, open: 5, thick: 2, nose: 14, extra: 'roll', hair: 'silver', hat: 'tricorn:lace', wear: 'coat:pompey:rome' }),
  stewartR: man({ frame: [19, 74, 11], brow: 1.2, open: 3, thick: 2, nose: 14, hair: 'hair', hat: 'bare:short', wear: 'coat:wei:cream' }),

  // 민병
  parkerJ: man({ frame: [19, 76, 9], brow: -0.6, open: 3, thick: 1, nose: 11, mouth: 'frown', extra: 'old', hair: 'hazel', hat: 'tricorn:none', wear: 'vest:stone' }),
  buttrick: man({ frame: [19, 75, 11], brow: 0, open: 3, thick: 3, nose: 13, mouth: 'smile', hair: 'silver', hat: 'kerchief:stone', wear: 'suit:leather:none' }),
  warrenJ: man({ skin: INK.pale, frame: [20, 72, 10], brow: 0.2, open: 5, thick: 3, nose: 11, mouth: 'smile', extra: 'roll', hair: 'white', hat: 'bare:tail', wear: 'suit:sand:snow' }),
  gridley: man({ frame: [19, 73, 12], brow: 1.2, open: 5, thick: 3, nose: 15, mouth: 'smile', hair: 'hazel', hat: 'round', wear: 'suit:leather:none' }),
  caswell: man({ skin: INK.tan, frame: [20, 73, 15], brow: 0.8, open: 5, thick: 1, nose: 10, mouth: 'shout', hair: 'hazel', hat: 'bare:tail', wear: 'suit:leather:none' }),
  lillington: man({ frame: [20, 74, 9], brow: 0, open: 3, thick: 2, nose: 15, mouth: 'frown', hair: 'silver', hat: 'slouch', wear: 'suit:leather:none' }),
  wooster: man({ frame: [19, 76, 15], brow: 0.8, open: 4, thick: 2, nose: 15, extra: 'old', hair: 'white', hat: 'tricorn:lace', wear: 'suit:rome:royal' }),
  herkimer: man({ skin: INK.tan, frame: [23, 75, 13], brow: 0, open: 3, thick: 4, nose: 10, hair: 'hair', hat: 'bare:short', wear: 'suit:leather:none' }),
  thacher: man({ skin: INK.pale, frame: [19, 72, 8], brow: -0.6, open: 5, thick: 1, nose: 12, extra: 'glasses', hair: 'hazel', hat: 'bare:tail', wear: 'suit:black:snow' }),
  ledyard: man({ skin: INK.tan, frame: [22, 76, 10], brow: 1.6, open: 3, thick: 2, nose: 10, mouth: 'frown', hair: 'sandy', hat: 'round', wear: 'suit:stone:none' }),
  hazelwood: man({ frame: [18, 73, 15], brow: 0, open: 5, thick: 2, nose: 12, hair: 'copper', hat: 'bare:tail', wear: 'suit:stone:none' }),
  putnam: man({ frame: [25, 75, 18], brow: 1.8, open: 3, thick: 4, nose: 10, mouth: 'shout', extra: 'scar', hair: 'white', hat: 'bare:mane', wear: 'vest:leather' }),
  prescott: man({ frame: [21, 76, 12], brow: 1.2, open: 3, thick: 3, nose: 12, hair: 'hair', hat: 'bare:bald', wear: 'suit:pompey:none' }),
  glover: man({ skin: INK.tan, frame: [21, 72, 13], brow: 1, open: 4, thick: 2, nose: 11, mouth: 'frown', hair: 'copper', hat: 'round', wear: 'suit:pompey:snow' }),
  stark: man({ frame: [18, 77, 8], brow: 1.4, open: 3, thick: 2, nose: 15, mouth: 'frown', hair: 'copper', hat: 'tricorn:none', wear: 'suit:leaf:none' }),
  knowlton: man({ frame: [21, 76, 10], brow: 1.2, open: 3, thick: 2, nose: 15, mouth: 'frown', hair: 'hazel', hat: 'round', wear: 'suit:bandit:cream' }),
  warnerS: man({ skin: INK.tan, frame: [21, 72, 8], brow: 0.8, open: 3, thick: 2, nose: 10, mouth: 'shout', hair: 'silver', hat: 'bare:tail', wear: 'suit:bandit:cream' }),
  allen: man({ skin: INK.tan, frame: [24, 76, 16], brow: 2, open: 5, thick: 4, nose: 10, mouth: 'shout', hair: 'hair', hat: 'tricorn:lace', wear: 'coat:leaf:royal' }),

  // 사냥 옷의 소총수
  gistC: man({ skin: INK.tan, frame: [21, 74, 12], brow: 0.6, open: 3, thick: 3, nose: 10, hair: 'hazel', whisker: 'f', hat: 'fur:leather', wear: 'hunt:leather' }),
  lewisA: man({ frame: [20, 73, 11], brow: 1.6, open: 3, thick: 2, nose: 10, mouth: 'shout', hair: 'hair', hat: 'round', wear: 'hunt:cream' }),
  bullitt: man({ frame: [19, 76, 8], brow: 0.4, open: 3, thick: 2, nose: 10, hair: 'copper', hat: 'fur:leather', wear: 'hunt:stone' }),
  morgan: man({ skin: INK.tan, frame: [24, 75, 15], brow: 1.4, open: 4, thick: 3, nose: 14, mouth: 'smile', extra: 'scar', hair: 'hazel', hat: 'round', wear: 'hunt:cream' }),
  thomson: man({ frame: [23, 75, 15], brow: -0.4, open: 4, thick: 1, nose: 13, mouth: 'frown', hair: 'copper', hat: 'slouch', wear: 'hunt:leaf' }),
  rawlings: man({ skin: INK.tan, frame: [21, 74, 13], brow: -0.4, open: 5, thick: 2, nose: 11, mouth: 'frown', hair: 'hazel', hat: 'bare:long', wear: 'hunt:bandit' }),
  willett: man({ skin: INK.tan, frame: [20, 75, 12], brow: 0.8, open: 5, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'round', wear: 'hunt:leaf' }),
  pickens: man({ frame: [23, 73, 9], brow: -0.4, open: 4, thick: 2, nose: 15, mouth: 'frown', hair: 'hair', hat: 'fur:leather', wear: 'hunt:leather' }),
  sevier: man({ frame: [19, 72, 13], brow: 0, open: 5, thick: 1, nose: 13, hair: 'hair', hat: 'fur:iron', wear: 'hunt:cream' }),
  shelby: man({ frame: [20, 72, 12], brow: 1.6, open: 4, thick: 3, nose: 10, hair: 'hair', hat: 'slouch', wear: 'hunt:stone' }),
  clarkG: man({ frame: [21, 75, 9], brow: 2, open: 4, thick: 3, nose: 15, mouth: 'frown', hair: 'hair', hat: 'bare:long', wear: 'hunt:cream' }),
  campbellW: man({ frame: [21, 76, 10], brow: 0.8, open: 3, thick: 3, nose: 13, hair: 'hair', hat: 'round', wear: 'hunt:stone' }),
  sumter: man({ frame: [21, 72, 12], brow: 0.4, open: 5, thick: 3, nose: 15, mouth: 'shout', hair: 'copper', hat: 'fur:leather', wear: 'hunt:bandit' }),
  marion: man({ skin: INK.tan, frame: [18, 73, 8], brow: 1.2, open: 3, thick: 3, nose: 14, hair: 'hair', hat: 'light:moon', wear: 'suit:rome:none' }),

  // 경기병
  washingtonW: man({ frame: [24, 75, 16], brow: 0.4, open: 3, thick: 3, nose: 12, mouth: 'smile', hair: 'hazel', hat: 'crest:rome', wear: 'coat:snow:pompey' }),
  leeH: man({ skin: INK.pale, frame: [19, 72, 9], brow: 1, open: 3, thick: 2, nose: 15, mouth: 'smile', hair: 'white', hat: 'crest:snow', wear: 'coat:leaf:snow' }),
  mclane: man({ skin: INK.pale, frame: [21, 76, 15], brow: 1.6, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'hazel', hat: 'crest:leaf', wear: 'coat:leaf:rome' }),
  pulaski: man({ skin: INK.pale, frame: [20, 73, 10], brow: 1, open: 5, thick: 1, nose: 10, hair: 'hair', whisker: 'M', hat: 'hussar:rome', wear: 'hussar:leaf' }),

  // 프랑스군
  jumonville: man({ skin: INK.pale, frame: [19, 76, 15], brow: 2, open: 4, thick: 2, nose: 12, extra: 'roll', hair: 'silver', hat: 'tricorn:lace', wear: 'coat:snow:rome' }),
  villiers: man({ skin: INK.tan, frame: [20, 76, 9], brow: 0.8, open: 4, thick: 3, nose: 14, hair: 'silver', hat: 'tricorn:snow', wear: 'coat:snow:leaf' }),
  dumasJ: man({ skin: INK.pale, frame: [22, 76, 12], brow: 1.6, open: 5, thick: 2, nose: 14, mouth: 'smile', hair: 'silver', hat: 'bare:tail', wear: 'coat:snow:yellow' }),
  ligneris: man({ frame: [18, 76, 11], brow: -0.4, open: 4, thick: 3, nose: 15, hair: 'white', hat: 'tricorn:lace', wear: 'coat:snow:leaf' }),
  aubry: man({ frame: [18, 75, 10], brow: 0.4, open: 4, thick: 2, nose: 14, hair: 'white', hat: 'tricorn:snow', wear: 'coat:snow:yellow' }),
  rochambeau: man({ frame: [23, 74, 14], brow: 0.6, open: 3, thick: 2, nose: 12, mouth: 'smile', extra: 'scar star', hair: 'white', hat: 'bare:tail', wear: 'coat:snow:pompey' }),
  viomenil: man({ skin: INK.pale, frame: [21, 72, 10], brow: 2, open: 3, thick: 3, nose: 13, mouth: 'shout', extra: 'roll', hair: 'white', hat: 'tricorn:lace', wear: 'coat:snow:yellow' }),
  deuxponts: man({ skin: INK.pale, frame: [23, 75, 9], brow: 1.6, open: 5, thick: 2, nose: 10, hair: 'silver', hat: 'tricorn:snow', wear: 'coat:snow:france' }),
  gimat: man({ frame: [22, 73, 10], brow: 1.2, open: 5, thick: 2, nose: 14, mouth: 'frown', hair: 'white', hat: 'bare:tail', wear: 'coat:snow:pompey' }),
  fleury: man({ frame: [22, 75, 9], brow: 2, open: 3, thick: 3, nose: 15, mouth: 'smile', hair: 'silver', hat: 'tricorn:lace', wear: 'coat:snow:france' }),
  duplessis: man({ skin: INK.tan, frame: [21, 72, 15], brow: 1.2, open: 5, thick: 2, nose: 15, extra: 'roll', hair: 'silver', hat: 'tricorn:snow', wear: 'coat:snow:pompey' }),
  lauzun: man({ skin: INK.pale, frame: [19, 73, 9], brow: 0.8, open: 3, thick: 3, nose: 10, mouth: 'smile', hair: 'hair', whisker: 'm', hat: 'hussar:pompey', wear: 'hussar:pompey' }),
  lafayette: man({ skin: INK.pale, frame: [18, 72, 8], brow: -0.4, open: 4, thick: 1, nose: 15, mouth: 'smile', hair: 'copper', hat: 'bare:tail', wear: 'coat:france:snow' }),

  // 바다의 사람
  jonesJP: man({ skin: INK.tan, frame: [19, 73, 10], brow: 1.4, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'hazel', hat: 'tricorn:lace', wear: 'coat:france:rome' }),
  daleR: man({ frame: [20, 74, 13], brow: 0.4, open: 3, thick: 3, nose: 11, mouth: 'shout', hair: 'white', hat: 'bare:tail', wear: 'coat:qi:snow' }),
  destaing: man({ skin: INK.pale, frame: [21, 75, 9], brow: 1.2, open: 3, thick: 2, nose: 13, mouth: 'shout', hair: 'white', hat: 'tricorn:snow', wear: 'coat:france:rome' }),
  degrasse: man({ frame: [24, 77, 15], brow: 1, open: 4, thick: 3, nose: 14, mouth: 'smile', extra: 'roll sash', hair: 'white', hat: 'tricorn:snow', wear: 'coat:france:rome' }),
  bougainville: man({ skin: INK.tan, frame: [22, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 15, mouth: 'frown', hair: 'hair', hat: 'bare:tail', wear: 'coat:france:rome' }),
  barrasL: man({ skin: INK.pale, frame: [19, 75, 15], brow: 1.6, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'silver', hat: 'tricorn:snow', wear: 'coat:france:snow' }),
  parkerP: man({ skin: INK.tan, frame: [22, 74, 9], brow: -0.4, open: 3, thick: 3, nose: 14, mouth: 'frown', extra: 'roll', hair: 'white', hat: 'tricorn:lace', wear: 'coat:france:rome' }),
  pringle: man({ skin: INK.pale, frame: [21, 75, 11], brow: 0.8, open: 3, thick: 3, nose: 15, mouth: 'frown', hair: 'white', hat: 'bare:tail', wear: 'coat:france:snow' }),
  gravesT: man({ skin: INK.tan, frame: [18, 76, 12], brow: 1.2, open: 5, thick: 3, nose: 11, hair: 'hair', hat: 'tricorn:snow', wear: 'coat:qi:snow' }),
  drakeF: man({ skin: INK.tan, frame: [22, 74, 9], brow: 1.2, open: 4, thick: 2, nose: 10, extra: 'roll', hair: 'white', hat: 'tricorn:lace', wear: 'coat:france:snow' }),
  hoodS: man({ frame: [17, 77, 7], brow: 1.2, open: 3, thick: 3, nose: 16, mouth: 'frown', hair: 'white', hat: 'tricorn:lace', wear: 'coat:france:snow' }),
  pearsonR: man({ skin: INK.tan, frame: [20, 72, 8], brow: -0.4, open: 4, thick: 2, nose: 13, mouth: 'frown', hair: 'hair', hat: 'tricorn:snow', wear: 'coat:france:rome' }),

  // 영국군
  braddock: man({ frame: [25, 75, 18], brow: 1.6, open: 3, thick: 3, nose: 12, mouth: 'shout', extra: 'pinkSash', hair: 'white', hat: 'tricorn:lace', wear: 'coat:britain:qi' }),
  gageT: man({ frame: [18, 73, 9], brow: 1.6, open: 5, thick: 2, nose: 10, mouth: 'frown', hair: 'white', hat: 'bearskin', wear: 'coat:britain:qi' }),
  pitcairn: man({ frame: [22, 76, 13], brow: 0.4, open: 4, thick: 2, nose: 12, mouth: 'smile', hair: 'white', hat: 'bare:tail', wear: 'coat:britain:snow' }),
  smithF: man({ frame: [22, 73, 12], brow: 0.4, open: 4, thick: 1, nose: 13, hair: 'white', hat: 'tricorn:lace', wear: 'coat:britain:leaf' }),
  percyH: man({ skin: INK.pale, frame: [17, 75, 7], brow: 0.2, open: 4, thick: 2, nose: 17, hair: 'white', hat: 'bare:tail', wear: 'coat:britain:qin' }),
  delaplace: man({ skin: INK.pale, frame: [22, 73, 12], brow: -1.4, open: 6, thick: 2, nose: 14, mouth: 'shout', hair: 'hazel', hat: 'kerchief:snow', wear: 'vest:snow' }),
  howeW: man({ skin: INK.tan, frame: [23, 75, 15], brow: 0, open: 3, thick: 3, nose: 13, extra: 'star roll', hair: 'white', hat: 'bare:tail', wear: 'coat:britain:qi' }),
  pigot: man({ skin: INK.tan, frame: [18, 73, 13], brow: 1.6, open: 5, thick: 2, nose: 13, mouth: 'smile', hair: 'white', hat: 'bearskin', wear: 'coat:britain:snow' }),
  clintonH: man({ skin: INK.pale, frame: [22, 72, 12], brow: -0.8, open: 4, thick: 2, nose: 13, mouth: 'frown', extra: 'star', hair: 'white', hat: 'tricorn:lace', wear: 'coat:britain:leaf' }),
  fordyce: man({ skin: INK.tan, frame: [19, 74, 8], brow: 0.4, open: 4, thick: 3, nose: 11, mouth: 'shout', hair: 'silver', hat: 'tricorn:lace', wear: 'coat:britain:black' }),
  maclean: man({ skin: INK.pale, frame: [22, 75, 12], brow: 0, open: 5, thick: 3, nose: 15, mouth: 'shout', hair: 'white', hat: 'tricorn:black', wear: 'coat:britain:cream' }),
  fraserS: man({ frame: [23, 74, 14], brow: 0.8, open: 4, thick: 3, nose: 11, mouth: 'smile', hair: 'silver', hat: 'bonnet:rome', wear: 'coat:britain:leaf' }),
  cornwallis: man({ frame: [24, 74, 16], brow: 0.4, open: 3, thick: 2, nose: 11, hair: 'silver', hat: 'bare:tail', wear: 'coat:britain:royal' }),
  grantJ: man({ skin: INK.pale, frame: [21, 73, 10], brow: 1.6, open: 5, thick: 2, nose: 15, mouth: 'smile', hair: 'white', hat: 'bearskin', wear: 'coat:britain:leaf' }),
  leslieA: man({ frame: [18, 76, 13], brow: -0.4, open: 5, thick: 1, nose: 14, mouth: 'smile', hair: 'copper', hat: 'bare:tail', wear: 'coat:britain:black' }),
  carleton: man({ frame: [18, 73, 9], brow: 0.4, open: 4, thick: 3, nose: 13, mouth: 'shout', hair: 'copper', hat: 'tricorn:lace', wear: 'coat:britain:cream' }),
  mathewE: man({ skin: INK.pale, frame: [21, 75, 9], brow: 1.6, open: 4, thick: 2, nose: 10, mouth: 'frown', extra: 'roll', hair: 'silver', hat: 'tricorn:black', wear: 'coat:britain:yellow' }),
  mawhood: man({ skin: INK.tan, frame: [21, 72, 10], brow: 2, open: 4, thick: 2, nose: 15, extra: 'roll', hair: 'copper', hat: 'tricorn:snow', wear: 'coat:britain:qi' }),
  tryon: man({ skin: INK.tan, frame: [20, 76, 11], brow: 2, open: 5, thick: 3, nose: 10, hair: 'silver', hat: 'light:rome', wear: 'coat:britain:leaf' }),
  hamiltonJ: man({ frame: [23, 74, 8], brow: 1.6, open: 4, thick: 2, nose: 10, mouth: 'frown', hair: 'white', hat: 'bearskin', wear: 'coat:britain:black' }),
  burgoyne: man({ skin: INK.pale, frame: [21, 73, 11], brow: 0.8, open: 4, thick: 2, nose: 14, mouth: 'smile', extra: 'roll', hair: 'white', hat: 'tricorn:snow', wear: 'coat:britain:royal' }),
  greyC: man({ frame: [20, 75, 11], brow: -0.4, open: 5, thick: 2, nose: 10, extra: 'roll', hair: 'white', hat: 'tricorn:lace', wear: 'coat:britain:yellow' }),
  musgrave: man({ frame: [20, 76, 12], brow: 0, open: 5, thick: 2, nose: 13, extra: 'roll', hair: 'white', hat: 'tricorn:black', wear: 'coat:britain:qi' }),
  campbellA: man({ frame: [21, 74, 12], brow: 0.6, open: 3, thick: 2, nose: 10, hair: 'copper', hat: 'bonnet:rome', wear: 'coat:britain:leaf' }),
  vaughan: man({ skin: INK.tan, frame: [21, 74, 15], brow: 2, open: 5, thick: 2, nose: 14, hair: 'white', hat: 'light:rome', wear: 'coat:britain:black' }),
  reynoldsF: man({ frame: [22, 74, 15], brow: 1.2, open: 4, thick: 3, nose: 15, mouth: 'smile', hair: 'white', hat: 'bearskin', wear: 'coat:britain:cream' }),
  monckton: man({ frame: [21, 72, 9], brow: -0.4, open: 4, thick: 1, nose: 15, hair: 'silver', hat: 'bare:tail', wear: 'coat:britain:yellow' }),
  hamiltonH: man({ frame: [22, 76, 9], brow: 0.4, open: 5, thick: 3, nose: 10, hair: 'silver', hat: 'tricorn:lace', wear: 'coat:britain:qi' }),
  johnsonH: man({ skin: INK.pale, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 3, nose: 12, hair: 'white', hat: 'tricorn:black', wear: 'coat:britain:snow' }),
  sutherland: man({ skin: INK.pale, frame: [22, 76, 8], brow: 1.6, open: 3, thick: 3, nose: 14, hair: 'copper', hat: 'tricorn:snow', wear: 'coat:britain:leaf' }),
  maitlandJ: man({ frame: [20, 75, 10], brow: 1, open: 3, thick: 1, nose: 12, extra: 'old', hair: 'white', hat: 'bonnet:snow', wear: 'coat:britain:yellow' }),
  prevost: man({ frame: [22, 74, 11], brow: 1.2, open: 4, thick: 3, nose: 10, mouth: 'frown', hair: 'white', hat: 'bearskin', wear: 'coat:britain:yellow' }),
  rawdon: man({ skin: INK.tan, frame: [21, 76, 13], brow: 1.8, open: 3, thick: 4, nose: 14, mouth: 'frown', hair: 'hair', hat: 'tricorn:rome', wear: 'coat:britain:yellow' }),
  webster: man({ skin: INK.pale, frame: [20, 74, 10], brow: 1, open: 4, thick: 3, nose: 12, hair: 'sandy', hat: 'tricorn:rome', wear: 'coat:britain:qi' }),
  eyreE: man({ skin: INK.pale, frame: [19, 73, 12], brow: -0.4, open: 5, thick: 1, nose: 13, hair: 'white', hat: 'tricorn:black', wear: 'coat:britain:leaf' }),
  stewartA: man({ skin: INK.pale, frame: [19, 74, 8], brow: 1.2, open: 4, thick: 2, nose: 12, mouth: 'frown', hair: 'copper', hat: 'tricorn:snow', wear: 'coat:britain:black' }),
  majoribanks: man({ frame: [21, 76, 15], brow: 1.6, open: 5, thick: 2, nose: 14, hair: 'white', hat: 'light:rome', wear: 'coat:britain:yellow' }),
  dundasT: man({ skin: INK.tan, frame: [22, 73, 10], brow: 1.2, open: 5, thick: 2, nose: 15, mouth: 'frown', hair: 'white', hat: 'bearskin', wear: 'coat:britain:qi' }),
  campbellM: man({ frame: [20, 72, 13], brow: 0, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: 'white', hat: 'bare:tail', wear: 'coat:britain:snow' }),
  abercrombyR: man({ skin: INK.pale, frame: [22, 75, 12], brow: 0.4, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'white', hat: 'tricorn:lace', wear: 'coat:britain:leaf' }),

  // 독일의 장교
  heister: man({ frame: [23, 75, 14], brow: 0.6, open: 4, thick: 3, nose: 14, extra: 'old', hair: 'white', whisker: 'm', hat: 'tricorn:snow', wear: 'coat:france:yellow' }),
  donop: man({ skin: INK.pale, frame: [20, 74, 11], brow: 2, open: 3, thick: 3, nose: 15, mouth: 'smile', hair: 'hair', hat: 'tricorn:snow', wear: 'coat:wei:black' }),
  rall: man({ frame: [23, 74, 14], brow: 0.4, open: 3, thick: 3, nose: 11, mouth: 'smile', hair: 'silver', whisker: 'm', hat: 'mitre:bronze', wear: 'coat:france:rome' }),
  knyphausen: man({ frame: [18, 77, 8], brow: 1.4, open: 3, thick: 1, nose: 16, extra: 'scar old', hair: 'white', hat: 'tricorn:snow', wear: 'coat:france:yellow' }),
  riedesel: man({ skin: INK.pale, frame: [18, 74, 8], brow: 0, open: 5, thick: 3, nose: 14, mouth: 'smile', hair: 'hazel', whisker: 'm', hat: 'mitre:silver', wear: 'coat:france:yellow' }),
  baum: man({ skin: INK.tan, frame: [20, 76, 9], brow: 0, open: 4, thick: 2, nose: 10, hair: 'hazel', hat: 'tricorn:snow', wear: 'coat:france:rome' }),
  breymann: man({ frame: [22, 74, 11], brow: -0.4, open: 5, thick: 1, nose: 10, hair: 'hazel', hat: 'tricorn:lace', wear: 'coat:wei:black' }),
  kalb: man({ frame: [22, 76, 14], brow: 1, open: 3, thick: 3, nose: 12, extra: 'old star', hair: 'white', hat: 'tricorn:lace', wear: 'coat:france:cream' }),
  steuben: man({ frame: [25, 75, 17], brow: 1.4, open: 3, thick: 4, nose: 13, mouth: 'shout', extra: 'star', hair: 'silver', hat: 'bare:tail', wear: 'coat:france:cream' }),

  // 충성파
  tarleton: man({ skin: INK.pale, frame: [20, 72, 10], brow: 1.6, open: 4, thick: 3, nose: 12, mouth: 'smile', hair: 'copper', hat: 'crest:leaf', wear: 'coat:leaf:black' }),
  simcoe: man({ frame: [23, 73, 14], brow: 0.4, open: 3, thick: 2, nose: 13, mouth: 'smile', hair: 'hazel', hat: 'light:leaf', wear: 'coat:leaf:black' }),
  macdonaldD: man({ frame: [20, 77, 9], brow: 1.6, open: 3, thick: 4, nose: 11, extra: 'old', hair: 'white', whisker: 'f', hat: 'bonnet:rome', wear: 'coat:leaf:rome' }),
  mcleodD: man({ skin: INK.pale, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 2, nose: 13, mouth: 'shout', hair: 'copper', hat: 'bonnet:leaf', wear: 'coat:britain:leaf' }),
  stleger: man({ skin: INK.pale, frame: [19, 74, 11], brow: 0.8, open: 4, thick: 2, nose: 11, mouth: 'smile', hair: 'copper', hat: 'light:leaf', wear: 'coat:leaf:cream' }),
  boydJ: man({ skin: INK.tan, frame: [22, 72, 11], brow: 0.8, open: 5, thick: 2, nose: 14, mouth: 'frown', hair: 'hazel', hat: 'tricorn:black', wear: 'coat:leaf:rome' }),
  carden: man({ skin: INK.pale, frame: [19, 74, 9], brow: 2, open: 5, thick: 2, nose: 14, mouth: 'smile', hair: 'hair', hat: 'bare:tail', wear: 'coat:leaf:cream' }),
  ferguson: man({ skin: INK.pale, frame: [19, 73, 9], brow: 0.6, open: 4, thick: 2, nose: 13, hair: 'sandy', hat: 'tricorn:black', wear: 'hunt:leaf' }),
  cruger: man({ skin: INK.pale, frame: [22, 74, 11], brow: 0, open: 3, thick: 2, nose: 13, hair: 'hazel', hat: 'tricorn:black', wear: 'coat:leaf:black' }),
  johnsonJ: man({ frame: [23, 74, 15], brow: -0.4, open: 4, thick: 1, nose: 13, mouth: 'frown', hair: 'sandy', hat: 'bare:tail', wear: 'coat:leaf:rome' }),
  butlerJ: man({ skin: INK.pale, frame: [18, 74, 10], brow: -0.4, open: 5, thick: 2, nose: 13, mouth: 'frown', hair: 'copper', hat: 'light:leaf', wear: 'coat:leaf:black' }),

  // 원주민 부족의 사람들, 흑인 병사와 노예였던 사람들, 이야기의 사람과 배의 병사
  halfking: man({ skin: INK.tan, frame: [22, 75, 12], brow: 1, open: 3, thick: 3, nose: 14, extra: 'ears', hair: 'hair', hat: 'gustoweh:rome', wear: 'blanket:rome:yellow' }),
  brant: man({ skin: INK.tan, frame: [22, 74, 13], brow: 0.6, open: 4, thick: 2, nose: 12, extra: 'ears', hair: 'hair', hat: 'scarfed:rome', wear: 'blanket:pompey:rome' }),
  sayenqueraghta: man({ skin: INK.tan, frame: [20, 76, 9], brow: 0.8, open: 3, thick: 2, nose: 14, extra: 'old ears', hair: 'grey', hat: 'gustoweh:leaf', wear: 'blanket:leaf:snow' }),
  blueJacket: man({ skin: INK.tan, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, nose: 13, extra: 'ears feather', hair: 'hair', hat: 'bare:long', wear: 'coat:qi:rome' }),
  turkeyFoot: man({ skin: INK.tan, frame: [21, 73, 12], brow: 1.8, open: 4, thick: 3, nose: 12, mouth: 'shout', extra: 'paint ears', hair: 'hair', hat: 'gustoweh:pompey', wear: 'blanket:stone:rome' }),
  cornplanter: man({ skin: INK.tan, frame: [21, 74, 11], brow: -0.2, open: 4, thick: 2, nose: 13, extra: 'ears beads', hair: 'hair', hat: 'gustoweh:xia', wear: 'blanket:rome:leaf' }),
  oneida: man({ skin: INK.tan, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, nose: 12, mouth: 'smile', extra: 'beads', hair: 'hair', hat: 'gustoweh:snow', wear: 'blanket:pompey:snow' }),
  mollyBrant: man({ skin: INK.tan, frame: [20, 72, 9], brow: 0.4, open: 4, thick: 1, nose: 11, extra: 'beads ears', lash: true, hair: 'hair', hat: 'braid:rome', wear: 'blanket:rome:snow' }),
  salemPoor: man({ skin: INK.leather, frame: [21, 73, 12], brow: 0.8, open: 4, thick: 3, nose: 11, hair: 'hair', hat: 'tricorn:none', wear: 'vest:stone' }),
  jamesArm: man({ skin: INK.leather, frame: [20, 73, 11], brow: 0.2, open: 4, thick: 2, nose: 11, mouth: 'smile', hair: 'hair', hat: 'tricorn:black', wear: 'suit:leaf:snow' }),
  billyLee: man({ skin: INK.leather, frame: [21, 74, 12], brow: 0.6, open: 4, thick: 2, nose: 12, hair: 'hair', hat: 'turban:snow', wear: 'coat:pompey:rome' }),
  onaJudge: man({ skin: INK.leather, frame: [19, 71, 8], brow: 0.4, open: 5, thick: 1, nose: 10, lash: true, hair: 'hair', hat: 'mob:pompey', wear: 'shawl:pompey' }),
  vanbraam: man({ frame: [21, 73, 12], brow: 0, open: 3, thick: 2, nose: 12, mouth: 'smile', hair: 'sandy', whisker: 'm', hat: 'tricorn:rome', wear: 'coat:pompey:yellow' }),
  kosciuszko: man({ skin: INK.pale, frame: [19, 73, 9], brow: 0.4, open: 5, thick: 3, nose: 14, extra: 'scarf', hair: 'hair', hat: 'bare:curl', wear: 'coat:france:rome' }),
  fatherW: man({ frame: [22, 74, 13], brow: 0.2, open: 3, thick: 3, nose: 12, mouth: 'smile', hair: 'hazel', hat: 'bare:tail', wear: 'vest:leather' }),
  boyGeorge: man({ skin: INK.pale, frame: [21, 69, 10], brow: -0.6, open: 6, thick: 1, nose: 9, hair: 'copper', hat: 'bare:short', wear: 'vest:pompey' }),
  lawrenceW: man({ skin: INK.pale, frame: [18, 73, 8], brow: -0.6, open: 4, thick: 2, nose: 13, mouth: 'smile', hair: 'hazel', hat: 'bare:tail', wear: 'suit:rome:snow' }),
  martha: man({ skin: INK.pale, frame: [21, 72, 11], brow: 0, open: 4, thick: 1, nose: 11, mouth: 'smile', lash: true, hair: 'silver', hat: 'mob:cream', wear: 'shawl:leaf' }),
  adamsJ: man({ skin: INK.pale, frame: [24, 73, 16], brow: 0.8, open: 3, thick: 3, nose: 11, mouth: 'frown', hair: 'silver', hat: 'bare:bald', wear: 'suit:stone:snow' }),
  hale: man({ skin: INK.pale, frame: [19, 71, 9], brow: 0, open: 5, thick: 1, nose: 11, mouth: 'smile', hair: 'straw', hat: 'round', wear: 'suit:leather:snow' }),
  riedeselF: man({ skin: INK.pale, frame: [20, 71, 9], brow: 0, open: 6, thick: 1, nose: 10, extra: 'scarf', lash: true, hair: 'straw', hat: 'lady:l', wear: 'gown:pompey' }),
  andre: man({ skin: INK.pale, frame: [19, 72, 9], brow: 0, open: 4, thick: 1, nose: 12, mouth: 'smile', hair: 'hair', hat: 'bare:tail', wear: 'coat:britain:leaf' }),
  sergeant: man({ skin: INK.tan, frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, nose: 12, mouth: 'frown', extra: 'belts', hair: 'hazel', whisker: 'f', hat: 'slouch', wear: 'vest:france' }),
  nicola: man({ frame: [20, 75, 10], brow: 0.8, open: 3, thick: 2, nose: 14, extra: 'old', hair: 'white', hat: 'tricorn:lace', wear: 'coat:france:rome' }),
  franklin: man({ frame: [24, 75, 16], brow: 0, open: 3, thick: 2, nose: 12, mouth: 'smile', extra: 'glasses curls', hair: 'silver', hat: 'bare:bald', wear: 'suit:leather:none' }),
  lear: man({ skin: INK.pale, frame: [19, 72, 9], brow: -0.8, open: 5, thick: 1, nose: 11, mouth: 'frown', hair: 'hazel', hat: 'bare:tail', wear: 'suit:black:snow' }),
  soldierFrigate: man({ skin: INK.tan, frame: [20, 72, 11], brow: 1, open: 4, thick: 3, nose: 11, hair: 'hazel', hat: 'kerchief:rome', wear: 'vest:team' }),
  soldierLiner: man({ skin: INK.tan, frame: [22, 73, 13], brow: 1.4, open: 3, thick: 3, nose: 12, mouth: 'shout', hair: 'copper', whisker: 'w', hat: 'round', wear: 'suit:team:snow' }),
};
