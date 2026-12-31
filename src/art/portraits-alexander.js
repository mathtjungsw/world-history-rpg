import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, features, furCoat, goatee, hairline, head, moustache, robe, strands, tuft } from './portrait-parts.js';
import { beard, crest, cuirass, curls, domeHelmet, folds, longHair, toga, torque } from './portraits-west.js';

// 알렉산드로스 편의 인물. 생김새는 거의 모두 게임용 각색이다.
// 인물이 많아 몸(BODY), 머리(HAT), 덧그림(EXTRA)을 골라 한 줄로 적는다.

const wrap = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -0.9 : 0.1);
const rings = (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2);

// 어깨에서 핀으로 여민 짧은 망토(클라미스)
function cloak(p, ink) {
  p.paint(curve([[0, 104], [4, 82], [22, 73], [48, 82], [40, 90], [30, 104]]), ink, { tone: 0.2, detail: folds });
  p.paint(curve([[96, 104], [92, 82], [76, 73], [60, 78], [68, 90], [72, 104]]), ink, { tone: -0.3, detail: folds });
  p.paint(ellipse(66, 79, 4.4, 4.4), INK.bronze, { tone: 1 });
}

const BODY = {
  // 마로 겹쳐 만든 흰 갑옷과 어깨 덮개
  linen(p, team) {
    p.paint(curve([[14, 104], [18, 82], [36, 73], [60, 73], [78, 82], [82, 104]]), INK.cream, { tone: 0.2 });
    p.paint(shape([[20, 78], [34, 72], [40, 94], [28, 98]], { round: 0.3 }), INK.cream, { tone: 0.8 }).paint(shape([[76, 78], [62, 72], [56, 94], [68, 98]], { round: 0.3 }), INK.cream, { tone: 0.3 });
    p.line(team, 3, 24, 95, 40, 92, 2).line(team, 3, 56, 92, 72, 95, 2).paint(ellipse(48, 92, 5, 5), INK.bronze, { tone: 0.8 });
    cloak(p, team);
  },
  bronze: (p, team) => cuirass(p, team),
  steel: (p, team) => cuirass(p, team, INK.steel),
  scale(p, team) { armor(p, team, INK.bronze); cloak(p, team); },
  iron(p, team) { armor(p, team, INK.iron); },
  // 한쪽 어깨에 두른 겉옷(히마티온)
  himation: (p, team) => toga(p, team),
  plain(p, team) {
    robe(p, INK.cream);
    p.paint(curve([[50, 72], [78, 74], [94, 88], [96, 104], [30, 104]]), team, { detail: folds });
  },
  // 금실로 가를 두른 소매옷
  persian(p, team) {
    robe(p, team);
    for (const [x, y] of [[14, 90], [24, 98], [80, 90], [72, 98], [88, 100], [10, 102]]) p.paint(ellipse(x, y, 3, 3), INK.bronze, { tone: 1 });
    p.paint(limb(30, 76, 3.4, 46, 100, 3.4), INK.bronze, { tone: 0.5, detail: rings }).paint(limb(66, 76, 3.4, 50, 100, 3.4), INK.bronze, { tone: 0.2, detail: rings });
  },
  persianArmor(p, team) {
    armor(p, team, INK.bronze);
    p.paint(limb(34, 78, 3, 62, 78, 3), INK.bronze, { tone: 1, detail: rings });
  },
  // 줄무늬 외투를 걸친 북쪽 부족
  zeira(p, team) {
    p.paint(curve([[0, 104], [6, 82], [26, 73], [70, 73], [90, 82], [96, 104]]), INK.cream, { detail: (x, y) => (Math.floor(y + Math.abs(48 - x) * 0.3) % 14 < 4 ? -1.6 : 0.2) });
    p.paint(limb(26, 77, 4, 70, 77, 4), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0) });
  },
  hides(p, team) {
    p.paint(curve([[2, 104], [6, 78], [26, 68], [70, 68], [90, 78], [94, 104]]), INK.hide, { tone: 0.6, detail: (x, y) => (tuft(x, y) ? -1.2 : 0.4) });
    p.paint(limb(28, 78, 3.4, 66, 98, 3.4), team, { tone: 0.5 });
  },
  fur: (p, team) => furCoat(p, team),
  // 맨어깨에 걸친 무명천과 금목걸이
  indian(p, team) {
    p.paint(curve([[2, 104], [6, 84], [24, 75], [72, 75], [90, 84], [94, 104]]), INK.tan, { tone: 0.2, contrast: 2 });
    p.paint(curve([[50, 74], [76, 74], [94, 88], [96, 104], [26, 104]]), team, { detail: folds });
    for (const [x, y] of [[32, 80], [38, 85], [45, 88], [52, 87]]) p.paint(ellipse(x, y, 3.4, 3.4), INK.bronze, { tone: 1 });
  },
  indianArmor(p, team) {
    armor(p, team, INK.leather);
    for (const [x, y] of [[34, 82], [41, 87], [48, 89], [55, 87], [62, 82]]) p.paint(ellipse(x, y, 3.4, 3.4), INK.bronze, { tone: 1 });
  },
  bare(p, team) {
    p.paint(curve([[2, 104], [8, 84], [26, 75], [70, 75], [88, 84], [94, 104]]), INK.tan, { tone: 0.2, contrast: 2 });
    p.line(INK.tan, 1, 36, 84, 46, 87).line(INK.tan, 1, 60, 84, 50, 87);
    p.paint(limb(64, 74, 3, 30, 104, 3), team, { tone: 0.3 });
  },
};

const HAT = {
  none() {},
  // 앞으로 굽은 볏의 프리기아 투구
  phrygian(p, team, metal = INK.bronze) {
    domeHelmet(p, metal, metal);
    p.paint(curve([[28, 24], [32, 4], [46, -6], [62, -2], [66, 8], [56, 8], [62, 22]]), metal, { tone: 0.4 });
    p.line(team, 3, 30, 30, 66, 30, 3);
  },
  // 챙이 넓은 기병 투구
  boeotian(p, team, metal = INK.steel) {
    p.paint(curve([[14, 42], [22, 30], [48, 24], [74, 30], [82, 42], [66, 38], [48, 35], [30, 38]]), metal, { tone: -0.3 });
    p.paint(ellipse(48, 26, 22, 19), metal, { clip: (x, y) => y < 32, tone: 0.3 });
    p.line(team, 3, 27, 31, 69, 31, 3);
  },
  // 볏을 세운 투구
  crested(p, team, metal = INK.bronze) {
    crest(p, team, [[34, 18], [30, 0], [48, -8], [66, 0], [80, 20], [84, 44], [74, 34], [64, 18]]);
    domeHelmet(p, metal, metal);
    p.line(INK.cream, 3, 32, 31, 64, 31, 1);
  },
  // 이마 위로 밀어 올린 코린토스 투구
  corinthian(p, team, metal = INK.bronze) {
    crest(p, team, [[32, 10], [28, -4], [52, -8], [76, 2], [86, 26], [82, 40], [70, 18]]);
    hairline(p, 38);
    p.paint(curve([[24, 32], [22, 16], [36, 4], [58, 4], [74, 16], [74, 34], [60, 30], [48, 34], [36, 30]]), metal, { tone: 0.3 });
    p.paint(ellipse(38, 24, 5, 3, 10), INK.hair, { tone: -1 }).paint(ellipse(58, 24, 5, 3, -10), INK.hair, { tone: -1 }).line(metal, 4, 48, 20, 48, 33, 2);
  },
  // 납작한 마케도니아 모자
  kausia(p, team) {
    hairline(p, 36);
    p.paint(ellipse(48, 24, 33, 13), INK.leather, { tone: 0.6, detail: (x, y) => (Math.hypot((x - 48) / 2.5, y - 18) % 6 < 1 ? -0.8 : 0.2) });
    p.paint(limb(24, 33, 3, 72, 33, 3), team, { tone: 0.6 });
  },
  // 햇볕을 가리는 챙 모자
  petasos(p, team) {
    p.paint(ellipse(48, 27, 40, 10), INK.sand, { tone: 0.2 }).paint(curve([[28, 26], [32, 8], [48, 3], [64, 8], [68, 26]]), INK.sand, { tone: 0.5 });
    p.line(team, 3, 30, 24, 66, 24, 3);
  },
  diadem(p) {
    p.paint(limb(25, 30, 2.6, 71, 30, 2.6), INK.cream, { tone: 0.9 });
    p.paint(curve([[70, 28], [84, 36], [86, 52], [79, 46], [70, 34]]), INK.cream, { tone: 0.3 });
  },
  gold(p) { p.paint(limb(25, 29, 2.8, 71, 29, 2.8), INK.bronze, { tone: 0.9, detail: rings }); },
  band(p, team) { p.paint(limb(25, 29, 2.8, 71, 29, 2.8), team, { tone: 0.6 }); },
  laurel(p) {
    for (const side of [-1, 1]) for (const [dx, y, turn] of [[23, 32, 40], [20, 24, 60], [12, 18, 75]]) p.paint(ellipse(48 + side * dx, y, 3, 7, side * turn), INK.leaf, { tone: 0.8 });
  },
  ivy(p) {
    for (const [x, y] of [[25, 32], [31, 23], [40, 18], [49, 16], [58, 18], [66, 24], [71, 33]]) p.paint(shape([[x, y - 5], [x + 5, y], [x, y + 5], [x - 5, y]], { round: 0.4 }), INK.leaf, { tone: 0.9 });
  },
  // 머리와 뺨을 감싸고 끝이 앞으로 꺾인 페르시아 두건
  hood(p, team, ink = INK.sand) {
    p.paint(curve([[24, 34], [18, 58], [26, 80], [36, 74], [30, 56], [32, 36]]), ink, { tone: 0.2, detail: folds });
    p.paint(curve([[72, 34], [78, 58], [70, 80], [60, 74], [66, 56], [64, 36]]), ink, { tone: -0.3, detail: folds });
    p.paint(curve([[22, 38], [24, 14], [40, 2], [58, 0], [66, 8], [74, 20], [74, 38], [62, 30], [48, 28], [34, 30]]), ink, { tone: 0.3, detail: wrap });
    p.paint(curve([[44, 6], [54, -6], [68, -2], [66, 10], [56, 12]]), ink, { tone: 0.6 });
    p.paint(limb(26, 30, 2.4, 70, 30, 2.4), team, { tone: 0.6 });
  },
  // 똑바로 세운 왕의 두건
  tiara(p, team) {
    HAT.hood(p, team, INK.bronze);
    p.paint(curve([[30, 24], [32, -4], [48, -8], [64, -4], [66, 24]]), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.2) });
    p.paint(limb(27, 28, 3, 69, 28, 3), INK.sea, { tone: 0.9 }).paint(ellipse(48, 27, 3.6, 3.6), INK.cream, { tone: 1 });
  },
  // 여우 가죽 모자
  fox(p) {
    p.paint(curve([[24, 38], [22, 16], [36, 6], [60, 6], [74, 16], [72, 38], [60, 28], [48, 32], [36, 28]]), INK.ginger, { tone: 0.4, detail: (x, y) => (tuft(x, y) ? -1 : 0.3) });
    p.paint(shape([[26, 14], [24, -4], [38, 8]], { round: 0.2 }), INK.ginger).paint(shape([[70, 14], [72, -4], [58, 8]], { round: 0.2 }), INK.ginger);
    p.paint(curve([[68, 30], [82, 44], [84, 70], [74, 60], [68, 42]]), INK.ginger, { tone: 0.2, detail: strands });
  },
  // 끝이 뾰족한 초원의 모자
  pointed(p, team) {
    p.paint(curve([[22, 40], [18, 62], [28, 72], [32, 50], [32, 34], [64, 34], [64, 50], [68, 72], [78, 62], [74, 40], [66, 18], [54, -8], [44, -8], [30, 18]]), team, { tone: 0.2, detail: folds });
    p.paint(limb(28, 32, 3, 68, 32, 3), INK.leather, { tone: 0.8, detail: (x, y) => (tuft(x, y) ? -1 : 0.4) });
  },
  // 옆으로 매듭을 지은 인도 터번
  turban(p, team, ink = INK.cream) {
    p.paint(ellipse(48, 24, 27, 18), ink, { clip: (x, y) => y < 34, detail: wrap });
    p.paint(ellipse(62, 6, 11, 9, -20), ink, { tone: 0.6, detail: wrap });
    p.paint(limb(24, 32, 2.8, 72, 32, 2.8), team, { tone: 0.6 });
  },
  crownTurban(p, team) {
    HAT.turban(p, team, INK.cream);
    p.paint(shape([[30, 32], [34, 16], [41, 25], [48, 10], [55, 25], [62, 16], [66, 32]], { round: 0.15 }), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(48, 25, 3.4, 4), INK.rome, { tone: 0.9 });
  },
  topknot(p, team) {
    hairline(p, 34);
    p.paint(ellipse(48, 9, 10, 8), INK.hair, { tone: 0.6 }).paint(limb(40, 16, 2.4, 56, 16, 2.4), team, { tone: 0.8 });
  },
  scarf(p, team) {
    p.paint(ellipse(48, 25, 26, 19), INK.cream, { clip: (x, y) => y < 34, detail: wrap });
    p.paint(curve([[24, 30], [16, 54], [18, 82], [30, 80], [30, 52], [30, 36]]), INK.cream, { tone: 0.3, detail: folds }).paint(curve([[72, 30], [80, 54], [78, 82], [66, 80], [66, 52], [66, 36]]), INK.cream, { tone: -0.2, detail: folds });
    p.paint(limb(24, 32, 2.6, 72, 32, 2.6), team, { tone: 0.6 });
  },
  veil(p, team) {
    p.paint(curve([[22, 40], [20, 18], [48, 4], [76, 18], [74, 40], [66, 26], [48, 18], [30, 26]]), team, { tone: 0.6, detail: folds });
  },
};

const EXTRA = {
  sarissa(p) { p.paint(limb(12, -4, 2, 14, 104, 2), INK.leather, { tone: 0.6 }); },
  javelins(p) {
    for (const x of [8, 15]) p.paint(limb(x, 14, 1.4, x + 4, 100, 1.4), INK.leather, { tone: 0.6 }).paint(shape([[x, -2], [x + 3, 12], [x - 3, 12]], { round: 0.3 }), INK.steel);
  },
  spear(p) { p.paint(limb(84, 8, 2.2, 82, 100, 2.2), INK.leather, { tone: 0.6 }).paint(shape([[84, -6], [90, 8], [84, 18], [78, 8]], { round: 0.5 }), INK.steel); },
  bow(p) { p.paint(curve([[80, 8], [94, 26], [90, 54], [94, 80], [82, 98], [87, 76], [84, 54], [88, 28]]), INK.leather, { tone: 0.6 }); },
  shield(p, team) {
    p.paint(ellipse(84, 88, 22, 22), INK.bronze, { tone: 0.3 }).paint(ellipse(84, 88, 15, 15), team, { tone: 0.4 }).paint(ellipse(84, 88, 5, 5), INK.bronze, { tone: 1 });
  },
  scroll(p) { p.paint(limb(76, 66, 5.4, 88, 92, 5.4), INK.cream, { tone: 0.6 }).line(INK.leather, 1, 77, 76, 86, 73).line(INK.leather, 1, 80, 82, 89, 79); },
  herbs(p) { for (const [x, y, turn] of [[12, 62, -30], [20, 56, 10], [10, 74, -60]]) p.paint(ellipse(x, y, 5, 11, turn), INK.leaf, { tone: 0.9 }); p.paint(limb(17, 66, 2, 20, 100, 2), INK.leather, { tone: 0.8 }); },
  bird(p) { p.paint(curve([[4, 22], [16, 14], [22, 22], [32, 18], [24, 30], [14, 30]]), INK.black, { tone: 0.4 }).dot(INK.bronze, 4, 2, 21, 4, 2); },
  torch(p) { p.paint(limb(84, 40, 3.4, 82, 100, 3.4), INK.leather, { tone: 0.5 }).paint(curve([[76, 40], [76, 26], [84, 6], [94, 26], [92, 40]]), INK.dawn, { tone: 1.6 }).paint(curve([[81, 38], [81, 30], [85, 20], [89, 30], [88, 38]]), INK.dawn, { tone: 3, edge: false }); },
  wrinkles(p, team, skin) { for (const x of [36, 54]) p.line(skin, 1, x, 53, x + 7, 54); p.line(skin, 1, 41, 36, 55, 36); },
  scar(p, team, skin) { p.line(skin, 0, 56, 50, 62, 59, 2); },
  // 한쪽 눈을 잃은 흉터
  oneEye(p, team, skin) { p.dot(skin, 3, 53, 44, 11, 7).line(skin, 0, 54, 47, 63, 48, 2).line(skin, 0, 60, 38, 56, 55, 2); },
  earrings(p) { for (const x of [26, 70]) p.paint(ellipse(x, 60, 3, 4), INK.bronze, { tone: 1 }); },
  ornament(p) { for (const [x, y] of [[36, 82], [42, 86], [48, 88], [54, 86], [60, 82]]) p.paint(ellipse(x, y, 3, 3), INK.bronze, { tone: 1 }); },
  torque,
  chin(p, team, skin) { p.line(skin, 1, 48, 67, 48, 70, 2); },
  tattoo(p) { for (const [x, y] of [[33, 54], [36, 58], [60, 54], [57, 58]]) p.dot(INK.qi, 3, x, y, 3, 2); },
  drops(p) { p.paint(ellipse(48, 37, 2.6, 2.6), INK.rome, { tone: 0.9, edge: false }); },
};

// 인물 하나를 그리는 함수를 만든다. body와 hat에는 그리는 함수를 그대로 넣어도 된다.
export function make({ body = 'linen', skin = INK.skin, hair = INK.hair, style = 'short', whisker, long = 3, curly = true, hat = 'none', metal, face, look, extra = [], behind = [] }) {
  return (p, team) => {
    for (const name of behind) EXTRA[name](p, team, skin);
    (typeof body === 'function' ? body : BODY[body])(p, team);
    if (style === 'long') longHair(p, hair);
    head(p, skin, { wide: 20, chin: 73, jaw: 11, ...face });
    if (whisker === 'full') beard(p, hair, long, curly);
    if (whisker === 'short') beard(p, hair, -3, curly);
    if (whisker === 'goat') goatee(p, hair, long);
    features(p, skin, { brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, ...look });
    if (whisker) moustache(p, whisker === 'full' ? 3 : 1, hair);
    if (whisker === 'droop') moustache(p, 11, hair);
    if (style === 'short' || style === 'long') hairline(p, 34, hair);
    if (style === 'curls') curls(p, hair);
    if (style === 'crop') hairline(p, 30, hair);
    (typeof hat === 'function' ? hat : HAT[hat])(p, team, metal);
    for (const name of extra) EXTRA[name](p, team, skin);
  };
}

// 갈기처럼 이마 위로 솟은 머리(아나스톨레)
function mane(p, hair) {
  curls(p, hair, { side: false });
  p.paint(curve([[25, 50], [20, 34], [26, 18], [36, 10], [44, 14], [46, 4], [60, 8], [72, 20], [76, 36], [71, 50], [66, 34], [54, 24], [47, 30], [42, 24], [31, 34]]), hair, { tone: 0.5, detail: strands });
}

export const ALEXANDER = {
  themistocles: make({body:'bronze',hair:INK.leather,whisker:'full',long:7,look:{brow:1.5,open:4,nose:13,thick:4},hat:'corinthian',metal:INK.bronze,behind:['spear']}),
  themistoclesGuard: make({body:'linen',face:{wide:23,jaw:11},look:{brow:.7,open:4},hat:'phrygian',extra:['shield']}),
  themistoclesBow: make({body:'plain',skin:INK.tan,face:{wide:20,jaw:13},look:{brow:1.4,open:4,nose:11},hat:'band',style:'crop'}),
  themistoclesScout: make({body:'linen',skin:INK.tan,look:{brow:2.3,nose:12,open:4},hat:'boeotian',metal:INK.steel}),
  themistoclesAid: make({body:'plain',hair:INK.silver,whisker:'full',long:6,look:{brow:1.1,nose:15},extra:['scroll']}),

  dienekes: make({body:'bronze',skin:INK.tan,whisker:'full',long:4,hat:'crested',metal:INK.bronze,face:{wide:23,chin:74,jaw:14},look:{brow:1.3,open:4,nose:12,thick:3,mouth:'smile'},behind:['spear'],extra:['shield']}),
  attalosAg: make({body:'zeira',skin:INK.tan,hair:INK.leather,style:'crop',whisker:'short',hat:'phrygian',face:{wide:20,jaw:12},look:{brow:2.3,open:5,nose:13},behind:['javelins']}),
  soldierShield: make({body:'persian',skin:INK.tan,whisker:'full',long:6,hat:'hood',metal:INK.leather,behind:['spear']}),
  soldierMountain: make({body:'plain',style:'crop',whisker:'short',hat:'band',look:{brow:2},behind:['spear']}),
  leonidas: make({body:'bronze',hair:INK.leather,whisker:'full',long:5,look:{brow:2.2,open:4,nose:13,thick:4},hat:'corinthian',metal:INK.bronze,behind:['spear']}),
  leonidasGuard: make({body:'linen',face:{wide:22,jaw:14},look:{brow:.7,open:4},hat:'corinthian',extra:['shield']}),
  leonidasBow: make({body:'plain',skin:INK.tan,face:{wide:21,jaw:12},look:{brow:1.4,open:4,nose:11},hat:'band',style:'crop'}),
  leonidasScout: make({body:'bronze',skin:INK.tan,look:{brow:2.3,nose:12,open:4},hat:'boeotian',metal:INK.steel}),
  leonidasAid: make({body:'plain',hair:INK.silver,whisker:'full',long:6,look:{brow:.7,nose:14},extra:['scroll']}),

  pyrrhus: make({body:'bronze',hair:INK.leather,whisker:'short',look:{brow:1.9,open:5,nose:13,thick:4},hat:'corinthian',metal:INK.bronze,behind:['spear']}),
  pyrrhusGuard: make({body:'linen',face:{wide:22,jaw:14},look:{brow:.7,open:4},hat:'phrygian',extra:['shield']}),
  pyrrhusBow: make({body:'plain',skin:INK.tan,face:{wide:19,jaw:10},look:{brow:1.4,open:4,nose:11},hat:'band',style:'crop'}),
  pyrrhusScout: make({body:'iron',skin:INK.tan,look:{brow:2.3,nose:12,open:4},hat:'boeotian',metal:INK.steel}),
  pyrrhusAid: make({body:'plain',hair:INK.silver,whisker:'full',long:6,look:{brow:.3,nose:11},extra:['scroll']}),
  pyrrhusElephant: make({body:'scale',whisker:'full',long:3,look:{brow:1.2,nose:13,open:4},hat:'band',extra:['shield']}),
  // 사자 갈기 같은 머리, 조금 기울인 목, 먼 곳을 보는 눈. 플루타르코스 4장. 흰 깃 두 개는 16장
  alexander(p, team) {
    p.paint(ellipse(9, 22, 7, 24, -14), INK.cream, { tone: 0.6, detail: strands }).paint(ellipse(87, 22, 7, 24, 14), INK.cream, { tone: 0.2, detail: strands });
    BODY.linen(p, team);
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 9 });
    features(p, INK.pale, { brow: 1, open: 5, thick: 2, mouth: 'calm', nose: 12 });
    mane(p, INK.ginger);
    p.paint(limb(27, 29, 2.2, 69, 29, 2.2), INK.cream, { tone: 1 });
  },
  hephaistion: make({ body: 'bronze', style: 'curls', hair: INK.leather, face: { wide: 19, jaw: 9 }, look: { brow: 0.4, open: 5, thick: 2, mouth: 'smile' }, hat: 'band' }),
  ptolemaios: make({ body: 'linen', hair: INK.hair, face: { wide: 21, chin: 75, jaw: 13 }, look: { brow: 1, nose: 14, thick: 3 }, style: 'curls', extra: ['scroll'] }),
  kleitos: make({ body: 'steel', whisker: 'full', long: 2, face: { wide: 22, jaw: 14 }, skin: INK.tan, look: { brow: 2.4, mouth: 'frown', thick: 4 }, hat: 'boeotian', metal: INK.iron, behind: ['spear'] }),
  philotas: make({ body: 'steel', hair: INK.sand, style: 'curls', look: { brow: 2.2, open: 3, mouth: 'smile', nose: 13 }, hat: 'gold', extra: ['ornament'] }),
  parmenion: make({ body: 'bronze', hair: INK.silver, whisker: 'full', long: 5, look: { brow: 0.6, open: 3, thick: 4 }, face: { wide: 21, jaw: 13 }, hat: 'phrygian', metal: INK.bronze, extra: ['wrinkles'] }),
  nikanor: make({ body: 'linen', hair: INK.sand, look: { brow: 1.6, thick: 3 }, hat: 'phrygian', metal: INK.steel, extra: ['shield'] }),
  krateros: make({ body: 'scale', whisker: 'full', long: 0, hair: INK.leather, face: { wide: 23, chin: 75, jaw: 15 }, look: { brow: 1.4, thick: 4, mouth: 'smile' }, hat: 'kausia' }),
  perdikkas: make({ body: 'linen', skin: INK.tan, look: { brow: 3, open: 5, thick: 3, mouth: 'shout' }, hat: 'crested', metal: INK.steel, behind: ['sarissa'] }),
  koinos: make({ body: 'bronze', hair: INK.iron, whisker: 'short', face: { wide: 21, jaw: 13 }, look: { brow: 0.6, open: 3, thick: 3 }, hat: 'phrygian', metal: INK.iron, behind: ['sarissa'], extra: ['wrinkles'] }),
  meleagros: make({ body: 'iron', face: { wide: 23, jaw: 15 }, look: { brow: 2.4, open: 3, thick: 4, mouth: 'frown', nose: 11 }, hat: 'phrygian', metal: INK.bronze, behind: ['sarissa'] }),
  langaros: make({ body: 'zeira', style: 'long', hair: INK.ginger, whisker: 'droop', skin: INK.pale, look: { brow: 1.4, open: 5, mouth: 'smile' }, hat: 'fox', behind: ['javelins'] }),
  kleandros: make({ body: 'linen', hair: INK.leather, style: 'curls', face: { wide: 19, jaw: 10 }, look: { brow: 1, mouth: 'smile' }, hat: 'band', extra: ['bow'] }),
  balakros: make({ body: 'plain', skin: INK.tan, style: 'crop', whisker: 'short', look: { brow: 1.8, thick: 3 }, behind: ['javelins'], hat: 'petasos' }),
  tauron: make({ body: 'scale', style: 'crop', hair: INK.ginger, face: { wide: 22, jaw: 13 }, look: { brow: 1, open: 3, mouth: 'smile' }, extra: ['bow'], hat: 'band' }),
  eumenes: make({ body: 'himation', hair: INK.leather, face: { wide: 18, jaw: 8 }, look: { brow: 0.4, open: 4, thick: 2, mouth: 'smile' }, extra: ['scroll'] }),
  aristandros: make({ body: 'himation', hair: INK.silver, whisker: 'full', long: 13, curly: false, look: { brow: -0.6, open: 5, thick: 2 }, hat: 'laurel', extra: ['bird'] }),
  philippos: make({ body: 'plain', hair: INK.iron, whisker: 'full', long: 4, face: { wide: 19, jaw: 9 }, look: { brow: -0.6, open: 4, thick: 2, mouth: 'smile' }, behind: ['herbs'] }),
  leonnatos: make({ body: 'bronze', style: 'long', hair: INK.sand, look: { brow: 2, open: 5, mouth: 'shout' }, hat: 'gold', extra: ['scar'] }),
  lysimachos: make({ body: 'hides', style: 'curls', skin: INK.tan, face: { wide: 22, jaw: 14 }, look: { brow: 2.6, thick: 4, mouth: 'frown' }, extra: ['scar'] }),
  peukestas: make({ body: 'persian', hair: INK.ginger, style: 'curls', look: { brow: 1, open: 5, mouth: 'calm' }, extra: ['shield'] }),
  erigyios: make({ body: 'steel', style: 'long', hair: INK.silver, whisker: 'full', long: 1, look: { brow: 1.6, open: 3, thick: 4, mouth: 'smile' }, extra: ['wrinkles'], behind: ['spear'] }),
  // 오른쪽 눈을 잃은 왕
  philip: make({ body: 'bronze', whisker: 'full', long: 3, skin: INK.tan, face: { wide: 22, jaw: 14 }, look: { brow: 1.8, thick: 4, mouth: 'smile' }, style: 'curls', hat: 'diadem', extra: ['oneEye'] }),
  antipatros: make({ body: 'himation', hair: INK.silver, whisker: 'full', long: 2, look: { brow: 0.6, open: 3, mouth: 'frown' }, hat: 'kausia', extra: ['wrinkles'] }),
  admetos: make({ body: 'bronze', face: { wide: 22, chin: 75, jaw: 14 }, look: { brow: 1.4, open: 5, mouth: 'smile', thick: 4 }, hat: 'crested', metal: INK.iron, extra: ['shield'] }),
  admiralNikanor: make({ body: 'plain', skin: INK.tan, hair: INK.iron, whisker: 'short', look: { brow: 0.8, open: 3 }, hat: 'petasos', extra: ['wrinkles'] }),
  pnytagoras: make({ body: 'persian', whisker: 'full', long: 6, skin: INK.tan, style: 'curls', look: { brow: 1, mouth: 'calm' }, hat: 'diadem', extra: ['earrings'] }),
  // 다섯 페키스가 넘었다는 키 큰 왕
  porus: make({ body: 'indian', skin: INK.tan, whisker: 'full', long: 6, face: { wide: 23, chin: 75, jaw: 14 }, look: { brow: 1.4, open: 4, thick: 4 }, hat: 'crownTurban', extra: ['earrings', 'drops'] }),

  maidoiChief: make({ body: 'zeira', style: 'long', hair: INK.ginger, whisker: 'full', long: 3, look: { brow: 2.6, mouth: 'shout', thick: 4 }, hat: 'fox', extra: ['tattoo'] }),
  thracianChief: make({ body: 'zeira', style: 'long', hair: INK.leather, whisker: 'droop', look: { brow: 2.4, open: 3, thick: 4, mouth: 'frown' }, hat: 'phrygian', metal: INK.iron, extra: ['tattoo'] }),
  syrmos: make({ body: 'hides', style: 'long', hair: INK.iron, whisker: 'full', long: 9, curly: false, look: { brow: 1.4, open: 3 }, hat: 'gold', extra: ['torque'] }),
  getaiChief: make({ body: 'iron', hair: INK.sand, style: 'long', whisker: 'full', long: 2, skin: INK.pale, look: { brow: 1, open: 5, thick: 4 }, hat: 'pointed', extra: ['bow'] }),
  kleitosIllyrian: make({ body: 'iron', hair: INK.ginger, style: 'crop', whisker: 'droop', look: { brow: 3, thick: 4, mouth: 'shout' }, hat: 'boeotian', metal: INK.bronze, extra: ['scar'] }),
  glaukias: make({ body: 'hides', hair: INK.hair, style: 'long', whisker: 'goat', long: 10, skin: INK.pale, look: { brow: 1.8, open: 3, mouth: 'smile' }, hat: 'gold', extra: ['torque'] }),
  pisidianChief: make({ body: 'plain', skin: INK.tan, whisker: 'full', long: 2, face: { wide: 23, jaw: 15 }, look: { brow: 2.6, thick: 4, mouth: 'frown' }, hat: 'band', behind: ['javelins'] }),
  theagenes: make({ body: 'bronze', whisker: 'full', long: 4, look: { brow: 1, open: 4, thick: 3 }, hat: 'corinthian', extra: ['shield'] }),
  phoinix: make({ body: 'linen', hair: INK.leather, whisker: 'short', look: { brow: 2.4, open: 5, mouth: 'shout' }, hat: 'corinthian', metal: INK.iron }),
  memnon: make({ body: 'bronze', hair: INK.leather, whisker: 'full', long: 1, skin: INK.tan, look: { brow: 1.8, open: 3, thick: 3, mouth: 'calm', nose: 13 }, hat: 'corinthian', metal: INK.steel, behind: ['spear'] }),
  ephialtes: make({ body: 'steel', hair: INK.hair, whisker: 'full', long: 5, face: { wide: 23, chin: 75, jaw: 15 }, look: { brow: 2.6, thick: 4, mouth: 'shout' }, hat: 'corinthian', extra: ['torch'] }),
  mithridates: make({ body: 'persianArmor', skin: INK.tan, whisker: 'short', look: { brow: 2.4, open: 5, thick: 3, mouth: 'shout' }, hat: 'hood' }),
  spithridates: make({ body: 'persianArmor', skin: INK.tan, whisker: 'full', long: 7, look: { brow: 2, open: 3, thick: 4, mouth: 'frown' }, hat: 'hood', metal: INK.cream }),
  persianAdmiral: make({ body: 'persian', skin: INK.tan, whisker: 'full', long: 10, look: { brow: 1, open: 3, mouth: 'calm' }, hat: 'hood', metal: INK.sea }),
  darius: make({ body: 'persian', whisker: 'full', long: 12, look: { brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 13 }, hat: 'tiara', extra: ['earrings'] }),
  bessos: make({ body: 'persianArmor', skin: INK.tan, whisker: 'full', long: 8, look: { brow: 2.8, open: 3, thick: 4, mouth: 'smile' }, hat: 'tiara', extra: ['scar'] }),
  mazaios: make({ body: 'persianArmor', hair: INK.iron, whisker: 'full', long: 9, look: { brow: 0.6, open: 3, thick: 3 }, hat: 'hood', metal: INK.leaf, extra: ['wrinkles'] }),
  ariobarzanes: make({ body: 'persianArmor', skin: INK.tan, whisker: 'full', long: 3, face: { wide: 22, jaw: 14 }, look: { brow: 2, open: 5, thick: 4, mouth: 'shout' }, hat: 'hood', metal: INK.iron, behind: ['spear'] }),
  barsaentes: make({ body: 'persian', skin: INK.tan, whisker: 'goat', long: 14, look: { brow: 2, open: 3, mouth: 'frown' }, hat: 'hood', metal: INK.rome }),
  satibarzanes: make({ body: 'persianArmor', skin: INK.tan, whisker: 'full', long: 5, look: { brow: 1.6, open: 4, mouth: 'smile', nose: 14 }, hat: 'hood', metal: INK.leather }),
  batis: make({ body: 'iron', skin: INK.tan, whisker: 'full', long: 1, face: { wide: 24, chin: 75, jaw: 16 }, look: { brow: 1.2, open: 4, thick: 4, mouth: 'frown' }, style: 'crop', extra: ['earrings'] }),
  arabChief: make({ body: 'plain', skin: INK.tan, whisker: 'goat', long: 8, look: { brow: 1.8, open: 3, mouth: 'smile', nose: 13 }, hat: 'scarf' }),
  uxianChief: make({ body: 'hides', skin: INK.tan, whisker: 'full', long: 7, curly: false, look: { brow: 2, thick: 4, mouth: 'smile' }, hat: 'pointed' }),
  kossaianChief: make({ body: 'fur', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 8, curly: false, look: { brow: 1.4, open: 3, thick: 4 }, hat: 'pointed', extra: ['bow'] }),
  tyreCaptain: make({ body: 'steel', skin: INK.tan, whisker: 'full', long: 5, look: { brow: 2.2, open: 4, mouth: 'shout' }, hat: 'band', extra: ['earrings', 'scar'] }),
  azemilkos: make({ body: 'persian', hair: INK.silver, whisker: 'full', long: 12, style: 'long', look: { brow: 0, open: 3, thick: 2, mouth: 'frown' }, hat: 'gold', extra: ['earrings', 'wrinkles'] }),
  sogdianChief: make({ body: 'fur', skin: INK.tan, whisker: 'full', long: 4, look: { brow: 2, open: 4, thick: 4, mouth: 'shout' }, hat: 'hood', metal: INK.leather, extra: ['bow'] }),
  satrakes: make({ body: 'iron', style: 'long', hair: INK.ginger, whisker: 'droop', skin: INK.pale, look: { brow: 2.4, open: 4, thick: 3, mouth: 'smile' }, hat: 'pointed', extra: ['bow'] }),
  aspasianChief: make({ body: 'indianArmor', skin: INK.tan, style: 'long', whisker: 'droop', look: { brow: 2, thick: 4, mouth: 'frown' }, hat: 'turban', metal: INK.leaf, behind: ['spear'] }),
  massagaLord: make({ body: 'indianArmor', skin: INK.tan, whisker: 'full', long: 5, look: { brow: 1.2, open: 5, thick: 4 }, hat: 'turban', extra: ['earrings', 'drops'] }),
  aornosLord: make({ body: 'fur', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 9, curly: false, look: { brow: 1, open: 3, thick: 4 }, hat: 'turban', metal: INK.hide }),
  porusSon: make({ body: 'indianArmor', skin: INK.tan, face: { wide: 19, jaw: 9 }, look: { brow: 1.6, open: 5, thick: 3, mouth: 'calm' }, hat: 'turban', metal: INK.rome, extra: ['earrings', 'drops'] }),
  kathaianChief: make({ body: 'indian', skin: INK.tan, whisker: 'droop', style: 'none', face: { wide: 22, jaw: 13 }, look: { brow: 2.2, open: 5, thick: 3, mouth: 'shout' }, hat: 'topknot', extra: ['earrings', 'spear'] }),
  malliChief: make({ body: 'bare', skin: INK.tan, whisker: 'full', long: 1, look: { brow: 2.8, open: 4, thick: 4, mouth: 'shout' }, hat: 'topknot', extra: ['bow', 'drops'] }),

  olympias: make({ body: 'himation', skin: INK.pale, hair: INK.ginger, style: 'long', face: { wide: 18, jaw: 7 }, look: { brow: 1.6, open: 5, thick: 1, lash: true }, hat: 'ivy', extra: ['earrings'] }),
  aristoteles: make({ body: 'himation', hair: INK.iron, whisker: 'full', long: 3, look: { brow: 0, open: 3, thick: 2, mouth: 'smile' }, style: 'crop', extra: ['scroll', 'wrinkles'] }),
  timokleia: make({ body: 'plain', skin: INK.pale, style: 'long', face: { wide: 18, jaw: 7 }, look: { brow: 1, open: 5, thick: 1, lash: true, mouth: 'frown' }, hat: 'band' }),
  // 통 속에 살던 철학자
  diogenes: make({ body: 'bare', hair: INK.silver, whisker: 'full', long: 14, curly: false, style: 'none', look: { brow: -0.8, open: 4, thick: 4, mouth: 'smile' }, extra: ['wrinkles'] }),
  pythia: make({ body: 'plain', skin: INK.pale, hair: INK.iron, style: 'long', face: { wide: 18, jaw: 8 }, look: { brow: 0, open: 3, thick: 1, lash: true }, hat: 'laurel' }),
  ada: make({ body: 'persian', hair: INK.iron, style: 'long', face: { wide: 20, jaw: 9 }, look: { brow: 0.2, open: 4, thick: 2, lash: true, mouth: 'smile' }, hat: 'diadem', extra: ['earrings'] }),
  sisygambis: make({ body: 'persian', hair: INK.silver, style: 'short', face: { wide: 18, jaw: 8 }, look: { brow: 0, open: 3, thick: 1, lash: true }, hat: 'veil', extra: ['earrings', 'wrinkles'] }),
  alexanderTutor: make({ body: 'himation', hair: INK.silver, whisker: 'full', long: 8, style: 'none', face: { wide: 22, jaw: 12 }, look: { brow: -1, open: 4, thick: 3, mouth: 'smile' }, extra: ['wrinkles'], hat: 'petasos' }),
  thais: make({ body: 'plain', skin: INK.pale, hair: INK.leather, style: 'curls', face: { wide: 18, jaw: 7 }, look: { brow: 1.2, open: 5, thick: 1, lash: true, mouth: 'smile' }, hat: 'ivy', extra: ['torch'] }),
  roxane: make({ body: 'fur', hair: INK.hair, style: 'long', skin: INK.pale, face: { wide: 18, jaw: 7 }, look: { brow: 0.6, open: 5, thick: 1, lash: true, mouth: 'smile' }, hat: 'veil', extra: ['earrings'] }),
  taxiles: make({ body: 'indian', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 10, look: { brow: -0.4, open: 3, thick: 3, mouth: 'smile' }, hat: 'crownTurban', extra: ['earrings'] }),
  sage: make({ body: 'bare', skin: INK.tan, hair: INK.silver, whisker: 'full', long: 14, curly: false, style: 'long', look: { brow: 0, open: 3, thick: 2, mouth: 'smile' } }),
  dandamis: make({ body: 'bare', skin: INK.tan, hair: INK.silver, whisker: 'goat', long: 16, style: 'none', look: { brow: -0.8, open: 4, thick: 2, mouth: 'smile' }, hat: 'topknot', extra: ['wrinkles'] }),

  soldierSpear: make({ body: 'linen', look: { brow: 1, thick: 3 }, hat: 'phrygian', behind: ['sarissa'], extra: ['shield'] }),
  soldierTrireme: make({ body: 'plain', skin: INK.tan, style: 'crop', look: { brow: 0.6, mouth: 'shout' }, hat: 'band' }),
  soldierQuinquereme: make({ body: 'iron', skin: INK.tan, whisker: 'short', look: { brow: 1, open: 3 }, hat: 'boeotian', metal: INK.bronze }),
};
