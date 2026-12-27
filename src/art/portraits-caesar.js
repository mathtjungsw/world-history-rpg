import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { features, head, strands } from './portrait-parts.js';
import { make } from './portraits-alexander.js';
import { cuirass, folds, longHair, plaid, plumedHelmet, romanHelmet } from './portraits-west.js';

// 카이사르 편의 인물. 기록에 생김새가 남은 사람은 옆에 적었고, 나머지는 모두 게임용 각색이다.

const officer = { body: 'bronze', hat: romanHelmet };
const line = { body: 'iron', hat: plumedHelmet };

// 앞으로 빗어 내린 성긴 머리와 월계관. 키가 크고 살결이 희며 눈이 검고 생기 있다. 수에토니우스 45장
function caesar(p, team) {
  cuirass(p, team, INK.steel);
  p.paint(curve([[2, 104], [4, 82], [22, 71], [44, 72], [38, 84], [28, 104]]), INK.rome, { tone: 0.5, detail: folds });
  head(p, INK.pale, { wide: 19, chin: 75, jaw: 10 });
  features(p, INK.pale, { brow: 1, open: 5, thick: 2, mouth: 'calm', nose: 14 });
  p.line(INK.pale, 1, 35, 57, 39, 61).line(INK.pale, 1, 61, 57, 57, 61).line(INK.pale, 1, 41, 35, 55, 35);
  p.paint(curve([[27, 44], [25, 30], [32, 19], [48, 15], [64, 19], [71, 30], [69, 44], [66, 32], [58, 27], [48, 29], [38, 27], [30, 33]]), INK.leather, { tone: 0.2, detail: strands });
  for (const side of [-1, 1]) for (const [dx, y, turn] of [[24, 36, 25], [22, 28, 45], [17, 21, 62], [9, 17, 80]]) p.paint(ellipse(48 + side * dx, y, 3, 7, side * turn), INK.leaf, { tone: 1 });
}

// 이마 위로 솟은 머리카락과 둥근 얼굴. 플루타르코스 「폼페이우스」 2장
function pompey(p, team) {
  cuirass(p, team, INK.bronze);
  head(p, INK.skin, { wide: 23, chin: 74, jaw: 15 });
  features(p, INK.skin, { brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 11 });
  for (const x of [35, 53]) p.line(INK.skin, 1, x, 54, x + 8, 55);
  p.paint(curve([[24, 42], [22, 26], [32, 16], [40, 17], [45, 7], [55, 9], [66, 17], [74, 27], [72, 42], [66, 32], [57, 28], [50, 23], [43, 29], [32, 31]]), INK.iron, { tone: 0.5, detail: strands });
}

// 큰 키와 긴 머리, 갈리아의 황금 목걸이
function vercingetorix(p, team) {
  longHair(p, INK.ginger);
  plaid(p, team);
  head(p, INK.pale, { wide: 21, chin: 74, jaw: 12 });
  features(p, INK.pale, { brow: 2, open: 5, thick: 4, mouth: 'frown', nose: 13 });
  p.paint(curve([[34, 63], [26, 68], [22, 80], [30, 78], [40, 67], [48, 65], [56, 67], [66, 78], [74, 80], [70, 68], [62, 63], [48, 62]]), INK.ginger, { tone: 0.6, detail: strands });
  p.paint(limb(33, 80, 3.4, 48, 86, 3.4), INK.bronze, { tone: 1 }).paint(limb(63, 80, 3.4, 48, 86, 3.4), INK.bronze, { tone: 0.7 });
  p.paint(ellipse(48, 25, 26, 20), INK.steel, { clip: (x, y) => y < 32, tone: 0.2 }).paint(limb(23, 32, 3, 73, 32, 3), INK.bronze, { tone: 0.8 });
  p.paint(curve([[26, 26], [12, 16], [8, -2], [20, 6], [32, 14]]), INK.cream, { tone: 0.4, detail: strands }).paint(curve([[70, 26], [84, 16], [88, -2], [76, 6], [64, 14]]), INK.cream, { tone: 0, detail: strands });
}

export const CAESAR = {
  marius: make({...officer,metal:INK.bronze,hair:INK.silver,face:{wide:23,chin:76,jaw:15},look:{brow:1.9,open:3,nose:14,thick:4},extra:['wrinkles']}),
  mariusGuard: make({...line,metal:INK.steel,face:{wide:21,chin:75,jaw:13},look:{brow:1.5,open:4,nose:10}}),
  mariusBow: make({body:'linen',style:'crop',hair:INK.leather,face:{wide:20,jaw:10},look:{brow:.7,open:3,nose:12}}),
  mariusScout: make({...officer,metal:INK.iron,face:{wide:19,jaw:10},look:{brow:1.7,open:5,nose:11}}),
  mariusAid: make({body:'plain',style:'curls',hair:INK.silver,face:{wide:22,jaw:13},look:{brow:.9,open:4,nose:13},extra:['wrinkles']}),

  caesar,
  pompey,
  vercingetorix,
  // 첫 군대 생활부터 에스파냐까지
  thermus: make({ ...officer, metal: INK.iron, hair: INK.iron, face: { wide: 21, chin: 74, jaw: 13 }, look: { brow: 0.8, open: 3, thick: 4 }, extra: ['wrinkles'] }),
  lucullus: make({ body: 'steel', style: 'curls', hair: INK.leather, face: { wide: 20, jaw: 11 }, look: { brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 13 }, hat: 'gold' }),
  vatia: make({ ...line, metal: INK.steel, hair: INK.silver, face: { wide: 20, chin: 76, jaw: 11 }, look: { brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 14 }, extra: ['wrinkles'] }),
  oppius: make({ body: 'himation', hair: INK.hair, face: { wide: 18, jaw: 8 }, look: { brow: -0.2, open: 5, thick: 2, mouth: 'smile' }, extra: ['scroll'] }),
  antistius: make({ body: 'plain', hair: INK.leather, whisker: 'short', face: { wide: 19, jaw: 9 }, look: { brow: -0.4, open: 4, thick: 2, mouth: 'smile' }, behind: ['herbs'] }),
  epikrates: make({ body: 'himation', style: 'curls', whisker: 'full', long: 3, skin: INK.tan, look: { brow: 0.4, open: 4 }, extra: ['bow'], hat: 'band' }),
  balbus: make({ body: 'himation', skin: INK.tan, style: 'crop', hair: INK.hair, face: { wide: 22, chin: 72, jaw: 14 }, look: { brow: 0.6, open: 3, thick: 3, mouth: 'smile' }, extra: ['ornament'] }),
  masintha: make({ body: 'plain', skin: INK.leather, style: 'curls', whisker: 'goat', long: 1, look: { brow: 1, open: 5, thick: 3, mouth: 'smile' }, hat: 'gold', behind: ['javelins'], extra: ['earrings'] }),
  mamurra: make({ body: 'iron', style: 'crop', hair: INK.leather, skin: INK.tan, face: { wide: 23, chin: 73, jaw: 15 }, look: { brow: 2, open: 3, thick: 4, mouth: 'smile' }, extra: ['ornament', 'scroll'] }),
  // 갈리아의 부장과 백인대장
  labienus: make({ body: 'steel', style: 'crop', hair: INK.hair, face: { wide: 21, chin: 76, jaw: 13 }, look: { brow: 2.4, open: 3, thick: 4, mouth: 'frown', nose: 14 }, extra: ['scar'], behind: ['spear'] }),
  crassusYoung: make({ body: 'bronze', style: 'curls', hair: INK.leather, skin: INK.pale, face: { wide: 18, jaw: 8 }, look: { brow: 0.8, open: 5, thick: 2, mouth: 'smile' } }),
  galbaServius: make({ ...line, metal: INK.bronze, face: { wide: 20, jaw: 12 }, look: { brow: 1.4, open: 4, thick: 3 }, hair: INK.leather, whisker: 'short' }),
  baculus: make({ ...line, metal: INK.iron, skin: INK.tan, face: { wide: 24, chin: 77, jaw: 17 }, look: { brow: 2.2, open: 4, thick: 5, mouth: 'shout' }, extra: ['scar', 'ornament'] }),
  diviciacus: make({ body: plaid, style: 'long', hair: INK.silver, whisker: 'full', long: 10, curly: false, look: { brow: -0.4, open: 4, thick: 2 }, hat: 'laurel', behind: ['herbs'] }),
  cotta: make({ body: 'iron', hair: INK.silver, style: 'crop', look: { brow: 0.6, open: 3, thick: 3, mouth: 'frown' }, face: { wide: 19, chin: 75, jaw: 10 }, extra: ['wrinkles', 'bow'] }),
  sabinus: make({ ...officer, metal: INK.steel, hair: INK.sand, face: { wide: 21, chin: 72, jaw: 13 }, look: { brow: -0.4, open: 5, thick: 3, mouth: 'frown' } }),
  procillus: make({ body: 'himation', style: 'curls', hair: INK.ginger, skin: INK.pale, face: { wide: 18, jaw: 8 }, look: { brow: 0.2, open: 5, thick: 2, mouth: 'smile' }, extra: ['torque'] }),
  decimus: make({ body: 'steel', hair: INK.sand, style: 'curls', face: { wide: 19, jaw: 10 }, look: { brow: 1.2, open: 4, thick: 2, mouth: 'smile', nose: 13 }, hat: 'band', extra: ['shield'] }),
  trebonius: make({ ...officer, metal: INK.bronze, hair: INK.iron, skin: INK.tan, face: { wide: 20, chin: 74, jaw: 12 }, look: { brow: 0.8, open: 3, thick: 3, mouth: 'calm' }, whisker: 'short' }),
  volusenus: make({ body: 'scale', hair: INK.leather, face: { wide: 20, jaw: 11 }, look: { brow: 1.8, open: 4, thick: 3 }, hat: 'boeotian', metal: INK.bronze }),
  commius: make({ body: plaid, style: 'long', hair: INK.hair, whisker: 'droop', skin: INK.pale, look: { brow: 2, open: 4, thick: 4 }, extra: ['torque', 'scar'] }),
  mandubracius: make({ body: 'hides', style: 'long', hair: INK.sand, skin: INK.pale, face: { wide: 18, jaw: 8 }, look: { brow: 0.4, open: 5, thick: 2 }, extra: ['tattoo', 'torque'] }),
  ciceroQuintus: make({ body: 'bronze', style: 'crop', hair: INK.iron, skin: INK.pale, face: { wide: 18, chin: 73, jaw: 9 }, look: { brow: 0.2, open: 4, thick: 2, mouth: 'frown' }, extra: ['wrinkles', 'scroll'] }),
  fabiusGaius: make({ ...officer, metal: INK.steel, hair: INK.hair, face: { wide: 22, jaw: 14 }, look: { brow: 1.2, open: 4, thick: 4 }, extra: ['shield'] }),
  basilus: make({ body: 'scale', style: 'crop', hair: INK.ginger, look: { brow: 1.4, open: 5, thick: 3, mouth: 'smile' }, hat: 'boeotian', metal: INK.steel, behind: ['spear'] }),
  // 곱슬 수염과 넓은 이마, 매부리코. 플루타르코스 「안토니우스」 4장
  antonius: make({ body: 'bronze', style: 'curls', hair: INK.hair, whisker: 'full', long: -1, face: { wide: 23, chin: 75, jaw: 16 }, look: { brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 15 }, extra: ['ornament'] }),
  sextius: make({ ...line, metal: INK.steel, skin: INK.tan, hair: INK.leather, look: { brow: 1, open: 4, thick: 4, mouth: 'calm' }, face: { wide: 21, chin: 73, jaw: 14 }, extra: ['shield'] }),
  caninius: make({ body: 'bronze', hair: INK.sand, style: 'crop', face: { wide: 20, chin: 75, jaw: 11 }, look: { brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 13 }, extra: ['bow'] }),
  hirtius: make({ body: 'himation', hair: INK.sand, face: { wide: 22, chin: 72, jaw: 14 }, look: { brow: -0.2, open: 3, thick: 2, mouth: 'smile' }, extra: ['scroll', 'wrinkles'] }),
  // 내전
  curio: make({ body: 'steel', style: 'curls', hair: INK.hair, skin: INK.pale, face: { wide: 19, jaw: 9 }, look: { brow: 2.4, open: 5, thick: 3, mouth: 'smile' }, extra: ['earrings'] }),
  pollio: make({ body: 'himation', style: 'crop', hair: INK.hair, face: { wide: 18, chin: 75, jaw: 8 }, look: { brow: 1.4, open: 3, thick: 2, mouth: 'frown', nose: 14 }, extra: ['scroll'] }),
  plancus: make({ body: 'scale', hair: INK.leather, face: { wide: 19, jaw: 10 }, look: { brow: 0, open: 4, thick: 2, mouth: 'smile' }, hat: 'gold', extra: ['bow'] }),
  // 눈에 화살을 맞고도 문을 지킨 백인대장. 내전기 3권 53장, 플루타르코스 16장
  scaeva: make({ ...line, metal: INK.bronze, skin: INK.tan, face: { wide: 24, chin: 76, jaw: 17 }, look: { brow: 2.6, open: 5, thick: 5, mouth: 'frown' }, extra: ['oneEye', 'shield'] }),
  crastinus: make({ ...line, metal: INK.steel, hair: INK.iron, face: { wide: 22, chin: 76, jaw: 15 }, look: { brow: 1.6, open: 4, thick: 4, mouth: 'smile' }, whisker: 'short', extra: ['scar', 'wrinkles'] }),
  sullaPublius: make({ ...officer, metal: INK.bronze, hair: INK.ginger, skin: INK.pale, face: { wide: 20, jaw: 12 }, look: { brow: 1, open: 4, thick: 2, mouth: 'frown' } }),
  calvinus: make({ ...officer, metal: INK.iron, hair: INK.sand, skin: INK.tan, face: { wide: 23, chin: 74, jaw: 15 }, look: { brow: 1.4, open: 3, thick: 4, mouth: 'calm', nose: 13 }, extra: ['scar'] }),
  // 이집트와 폰토스
  neroTiberius: make({ body: 'steel', hair: INK.hair, face: { wide: 21, chin: 76, jaw: 12 }, look: { brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 15 }, hat: 'band' }),
  euphranor: make({ body: 'linen', style: 'curls', skin: INK.tan, whisker: 'full', long: 1, hair: INK.leather, look: { brow: 1.8, open: 5, thick: 3, mouth: 'smile' }, hat: 'kausia', behind: ['javelins'] }),
  carfulenus: make({ ...line, metal: INK.bronze, hair: INK.hair, skin: INK.tan, look: { brow: 1.8, open: 3, thick: 4, mouth: 'calm' }, face: { wide: 21, chin: 77, jaw: 12 }, extra: ['ornament'] }),
  rufio: make({ body: 'iron', style: 'crop', hair: INK.ginger, face: { wide: 20, jaw: 12 }, look: { brow: 0.8, open: 4, thick: 3, mouth: 'smile' }, extra: ['bow'] }),
  apollodorus: make({ body: 'plain', style: 'curls', skin: INK.tan, hair: INK.hair, whisker: 'goat', long: 2, look: { brow: 0, open: 5, thick: 2, mouth: 'smile' }, extra: ['torch'] }),
  mithridatesPergamon: make({ body: 'bronze', whisker: 'full', long: 3, hair: INK.leather, look: { brow: 1.4, open: 4, thick: 3 }, hat: 'corinthian', metal: INK.bronze }),
  antipatrosIdumaea: make({ body: 'persianArmor', skin: INK.tan, whisker: 'full', long: 5, look: { brow: 1.4, open: 3, thick: 4, nose: 15 }, hat: 'scarf' }),
  deiotarus: make({ body: plaid, style: 'long', hair: INK.silver, whisker: 'droop', skin: INK.pale, look: { brow: 0.8, open: 3, thick: 4 }, hat: 'diadem', extra: ['wrinkles', 'torque'] }),
  // 아프리카와 에스파냐
  saserna: make({ body: 'iron', skin: INK.tan, style: 'curls', hair: INK.leather, look: { brow: 1.2, open: 4, thick: 3 }, face: { wide: 21, jaw: 13 }, hat: 'band', extra: ['bow'] }),
  sallustius: make({ body: 'himation', style: 'curls', hair: INK.leather, skin: INK.pale, face: { wide: 20, jaw: 10 }, look: { brow: 1.4, open: 4, thick: 2, mouth: 'smile', nose: 13 }, extra: ['scroll', 'ornament'] }),
  scipioSallustio: make({ body: 'bronze', hat: romanHelmet, metal: INK.bronze, face: { wide: 17, chin: 72, jaw: 8 }, look: { brow: -1.4, open: 6, thick: 2, mouth: 'frown', nose: 10 }, skin: INK.pale }),
  maximus: make({ ...officer, metal: INK.steel, hair: INK.silver, face: { wide: 20, chin: 75, jaw: 11 }, look: { brow: 0.6, open: 4, thick: 3, mouth: 'calm', nose: 13 }, extra: ['wrinkles', 'shield'] }),
  pedius: make({ body: 'scale', hair: INK.hair, face: { wide: 20, jaw: 10 }, look: { brow: 0.6, open: 5, thick: 3, mouth: 'calm' }, hat: 'boeotian', metal: INK.iron, extra: ['shield'] }),
  bogud: make({ body: 'plain', skin: INK.leather, style: 'curls', whisker: 'full', long: 0, look: { brow: 1.6, open: 5, thick: 4, mouth: 'smile' }, hat: 'diadem', behind: ['javelins'], extra: ['earrings'] }),
  // 맞선 사람들
  mytilenean: make({ body: 'linen', whisker: 'full', long: 2, look: { brow: 1.2, open: 4, mouth: 'shout' }, hat: 'corinthian', metal: INK.iron }),
  pirateCaptain: make({ body: 'bare', skin: INK.tan, style: 'long', whisker: 'full', long: 4, look: { brow: 2, open: 4, thick: 5, mouth: 'smile' }, hat: 'band', extra: ['earrings', 'scar'] }),
  lusitanianChief: make({ body: 'hides', style: 'long', hair: INK.hair, skin: INK.tan, whisker: 'full', long: 3, look: { brow: 1.8, thick: 4, mouth: 'shout' }, hat: 'band', extra: ['torque'] }),
  tigurinus: make({ body: plaid, style: 'long', hair: INK.sand, whisker: 'droop', look: { brow: 1.4, open: 5, thick: 4, mouth: 'shout' }, extra: ['shield'] }),
  divico: make({ body: plaid, style: 'long', hair: INK.silver, whisker: 'full', long: 8, skin: INK.tan, look: { brow: 1.4, open: 3, thick: 5, mouth: 'frown' }, hat: 'gold', extra: ['wrinkles', 'torque'] }),
  ariovistus: make({ body: 'fur', style: 'long', hair: INK.ginger, whisker: 'full', long: 5, skin: INK.pale, face: { wide: 24, chin: 77, jaw: 17 }, look: { brow: 2.2, open: 5, thick: 5, mouth: 'smile' }, hat: 'gold', extra: ['scar'] }),
  kingGalba: make({ body: plaid, hair: INK.leather, style: 'long', whisker: 'droop', face: { wide: 23, jaw: 15 }, look: { brow: 0.8, open: 4, thick: 4 }, hat: 'diadem', extra: ['ornament'] }),
  boduognatus: make({ body: 'iron', style: 'long', hair: INK.hair, whisker: 'droop', skin: INK.pale, face: { wide: 24, chin: 77, jaw: 17 }, look: { brow: 3, open: 5, thick: 5, mouth: 'shout' }, extra: ['tattoo', 'torque'] }),
  aduatucanChief: make({ body: 'hides', style: 'long', hair: INK.leather, whisker: 'full', long: 2, skin: INK.pale, look: { brow: 2, open: 3, thick: 4, mouth: 'frown' }, hat: 'fox' }),
  venetianCaptain: make({ body: 'hides', style: 'long', hair: INK.sand, whisker: 'full', long: 5, skin: INK.tan, look: { brow: 1, open: 4, thick: 4, mouth: 'smile' }, hat: 'kausia', extra: ['torque'] }),
  usipeteChief: make({ body: 'fur', style: 'long', hair: INK.sand, whisker: 'droop', skin: INK.pale, look: { brow: 1.6, open: 5, thick: 3, mouth: 'shout' }, behind: ['spear'] }),
  britonChief: make({ body: 'bare', style: 'long', hair: INK.ginger, whisker: 'droop', skin: INK.pale, look: { brow: 2, open: 5, thick: 4, mouth: 'shout' }, extra: ['tattoo', 'torque'], behind: ['javelins'] }),
  cassivellaunus: make({ body: plaid, style: 'long', hair: INK.iron, whisker: 'droop', skin: INK.pale, face: { wide: 22, chin: 75, jaw: 13 }, look: { brow: 2.4, open: 3, thick: 5, mouth: 'frown' }, hat: 'gold', extra: ['tattoo'] }),
  ambiorix: make({ body: plaid, style: 'long', hair: INK.ginger, whisker: 'droop', face: { wide: 19, jaw: 9 }, look: { brow: 2.2, open: 3, thick: 3, mouth: 'smile' }, extra: ['scar', 'torque'], behind: ['spear'] }),
  biturigesLord: make({ body: 'iron', style: 'long', hair: INK.leather, whisker: 'droop', look: { brow: 0.8, open: 5, thick: 4, mouth: 'frown' }, extra: ['torque', 'torch'] }),
  teutomatus: make({ body: 'bare', style: 'long', hair: INK.hair, whisker: 'droop', look: { brow: 0, open: 6, thick: 4, mouth: 'shout' }, extra: ['torque'] }),
  cotus: make({ body: 'scale', style: 'long', hair: INK.sand, whisker: 'droop', face: { wide: 20, jaw: 10 }, look: { brow: 1.8, open: 4, thick: 3, mouth: 'smile' }, hat: 'gold', behind: ['spear'] }),
  eporedorix: make({ body: plaid, hair: INK.ginger, style: 'curls', face: { wide: 21, jaw: 12 }, look: { brow: 1.4, open: 4, thick: 3, mouth: 'calm' }, extra: ['torque', 'shield'] }),
  cavarillus: make({ body: 'iron', style: 'long', hair: INK.ginger, whisker: 'full', long: 0, look: { brow: 1, open: 3, thick: 4, mouth: 'frown' }, extra: ['shield'] }),
  vercassivellaunus: make({ body: 'steel', style: 'long', hair: INK.leather, whisker: 'droop', skin: INK.pale, face: { wide: 23, chin: 76, jaw: 15 }, look: { brow: 2.4, open: 4, thick: 5, mouth: 'shout' }, hat: 'crested', metal: INK.iron, extra: ['torque'] }),
  sedulius: make({ body: 'hides', style: 'long', hair: INK.silver, whisker: 'droop', look: { brow: 1.4, open: 4, thick: 4, mouth: 'calm' }, extra: ['torque', 'scar'] }),
  correus: make({ body: plaid, style: 'curls', hair: INK.hair, whisker: 'full', long: 0, skin: INK.pale, look: { brow: 3, open: 5, thick: 5, mouth: 'frown' }, extra: ['torque'], behind: ['javelins'] }),
  uxellodunumLord: make({ body: 'fur', hair: INK.leather, style: 'long', whisker: 'full', long: 6, look: { brow: 1, open: 3, thick: 4, mouth: 'frown' }, extra: ['torch'] }),
  afranius: make({ ...officer, metal: INK.iron, hair: INK.silver, face: { wide: 23, chin: 73, jaw: 15 }, look: { brow: -0.4, open: 3, thick: 3, mouth: 'frown' }, extra: ['wrinkles'] }),
  petreius: make({ ...line, metal: INK.iron, hair: INK.iron, whisker: 'short', face: { wide: 22, chin: 76, jaw: 15 }, look: { brow: 2.8, open: 4, thick: 4, mouth: 'frown' }, extra: ['scar'] }),
  androsthenes: make({ body: 'linen', style: 'curls', hair: INK.iron, whisker: 'full', long: 1, look: { brow: -0.6, open: 5, thick: 3, mouth: 'frown' }, hat: 'petasos' }),
  ahenobarbus: make({ body: 'steel', hair: INK.ginger, whisker: 'full', long: 2, face: { wide: 21, chin: 75, jaw: 13 }, look: { brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 14 }, hat: 'band' }),
  scipioMetellus: make({ ...officer, metal: INK.steel, skin: INK.pale, hair: INK.sand, face: { wide: 21, chin: 75, jaw: 12 }, look: { brow: 2.4, open: 3, thick: 2, mouth: 'smile', nose: 15 }, extra: ['ornament'] }),
  achillas: make({ body: 'scale', skin: INK.tan, whisker: 'goat', long: 3, look: { brow: 2.4, open: 3, thick: 4, mouth: 'smile' }, hat: 'crested', metal: INK.steel }),
  ganymedes: make({ body: 'persian', skin: INK.tan, style: 'crop', face: { wide: 22, chin: 72, jaw: 12 }, look: { brow: 1.8, open: 4, thick: 2, mouth: 'smile' }, hat: 'gold', extra: ['earrings', 'ornament'] }),
  ptolemyYoung: make({ body: 'linen', style: 'curls', hair: INK.leather, face: { wide: 18, chin: 69, jaw: 9 }, look: { brow: 0.8, open: 6, thick: 2, mouth: 'frown', nose: 9 }, hat: 'diadem', extra: ['ornament'] }),
  pharnaces: make({ body: 'persianArmor', style: 'long', whisker: 'full', long: 4, look: { brow: 2, open: 4, thick: 4, mouth: 'smile' }, hat: 'diadem', extra: ['earrings'] }),
  // 긴 머리와 수염을 공들여 가꾼 누미디아의 왕. 수에토니우스 71장에 카이사르가 그 수염을 잡았다는 이야기가 있다.
  juba: make({ body: 'persian', skin: INK.leather, style: 'long', whisker: 'full', long: 9, look: { brow: 2.2, open: 4, thick: 4, mouth: 'frown' }, hat: 'diadem', extra: ['earrings'] }),
  munatius: make({ ...line, metal: INK.steel, whisker: 'short', hair: INK.leather, skin: INK.tan, look: { brow: 0.4, open: 3, thick: 3, mouth: 'frown' }, face: { wide: 19, chin: 75, jaw: 10 } }),
  gnaeusYoung: make({ body: 'scale', style: 'curls', hair: INK.hair, face: { wide: 21, chin: 73, jaw: 13 }, look: { brow: 2.8, open: 5, thick: 3, mouth: 'shout' }, hat: 'gold' }),
  varus: make({ body: 'iron', style: 'crop', hair: INK.sand, whisker: 'short', look: { brow: 1.4, open: 3, thick: 3, mouth: 'smile' }, extra: ['shield'] }),
  // 이야기에만 나오는 사람
  sulla: make({ body: 'himation', style: 'long', hair: INK.ginger, skin: INK.pale, look: { brow: 2.4, open: 4, thick: 3, mouth: 'frown', nose: 14 }, face: { wide: 21, chin: 75, jaw: 12 }, extra: ['scar'] }),
  cornelia: make({ body: 'plain', style: 'long', hair: INK.leather, skin: INK.pale, face: { wide: 17, chin: 70, jaw: 7 }, look: { brow: -0.8, open: 5, thick: 1, mouth: 'smile', nose: 9 }, extra: ['earrings'] }),
  aurelia: make({ body: 'plain', style: 'long', hair: INK.iron, skin: INK.pale, face: { wide: 18, chin: 72, jaw: 8 }, look: { brow: 0.2, open: 4, thick: 1, mouth: 'calm', nose: 11 }, hat: 'veil', extra: ['wrinkles'] }),
  julia: make({ body: 'plain', style: 'long', hair: INK.hair, skin: INK.pale, face: { wide: 17, chin: 69, jaw: 6 }, look: { brow: -1, open: 6, thick: 1, mouth: 'smile', nose: 8 }, hat: 'gold' }),
  calpurnia: make({ body: 'plain', style: 'long', hair: INK.sand, skin: INK.pale, face: { wide: 17, chin: 71, jaw: 7 }, look: { brow: -1.4, open: 6, thick: 1, mouth: 'frown', nose: 9 }, hat: 'veil' }),
  cicero: make({ body: 'himation', style: 'crop', hair: INK.silver, face: { wide: 21, chin: 73, jaw: 12 }, look: { brow: 0.2, open: 4, thick: 2, mouth: 'shout', nose: 14 }, extra: ['chin', 'wrinkles'] }),
  cato: make({ body: 'himation', hair: INK.iron, style: 'crop', skin: INK.tan, face: { wide: 19, chin: 77, jaw: 11 }, look: { brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 14 } }),
  crassus: make({ body: 'himation', style: 'crop', hair: INK.iron, face: { wide: 23, chin: 74, jaw: 16 }, look: { brow: 0.8, open: 3, thick: 3, mouth: 'smile' }, extra: ['wrinkles', 'ornament'] }),
  brutus: make({ body: 'himation', hair: INK.hair, face: { wide: 19, chin: 74, jaw: 11 }, look: { brow: 1, open: 4, thick: 3, mouth: 'frown' }, whisker: 'short' }),
  cassius: make({ body: 'himation', hair: INK.leather, style: 'crop', skin: INK.pale, face: { wide: 17, chin: 76, jaw: 7 }, look: { brow: 2.2, open: 4, thick: 2, mouth: 'frown', nose: 14 } }),
  casca: make({ body: 'himation', hair: INK.sand, style: 'curls', face: { wide: 22, jaw: 14 }, look: { brow: 2, open: 6, thick: 3, mouth: 'shout' } }),
  cimber: make({ body: 'himation', hair: INK.ginger, face: { wide: 21, jaw: 13 }, look: { brow: -0.6, open: 4, thick: 3, mouth: 'smile' }, whisker: 'short' }),
  // 맑고 빛나는 눈과 조금 이어진 눈썹, 곱슬한 금빛 머리. 수에토니우스 「아우구스투스」 79장
  octavius: make({ body: 'himation', style: 'curls', hair: INK.sand, skin: INK.pale, face: { wide: 17, chin: 70, jaw: 8 }, look: { brow: 0.4, open: 6, thick: 2, mouth: 'calm', nose: 10 } }),
  cleopatra: make({ body: 'persian', style: 'long', hair: INK.hair, skin: INK.skin, face: { wide: 17, chin: 71, jaw: 7 }, look: { brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 13 }, hat: 'diadem', extra: ['earrings', 'ornament'] }),
  theodotus: make({ body: 'himation', style: 'curls', hair: INK.leather, whisker: 'full', long: 5, face: { wide: 18, jaw: 8 }, look: { brow: -0.4, open: 3, thick: 2, mouth: 'smile' }, extra: ['ornament'] }),
  critognatus: make({ body: plaid, style: 'long', hair: INK.iron, whisker: 'full', long: 6, face: { wide: 22, jaw: 14 }, look: { brow: 2.6, open: 5, thick: 5, mouth: 'shout' }, extra: ['torque'] }),
  dumnorix: make({ body: plaid, style: 'long', hair: INK.sand, whisker: 'droop', skin: INK.pale, look: { brow: 1.6, open: 4, thick: 3, mouth: 'frown' }, hat: 'gold', extra: ['torque'] }),
  pullo: make({ ...line, metal: INK.steel, skin: INK.tan, face: { wide: 23, jaw: 15 }, look: { brow: 1.8, open: 5, thick: 4, mouth: 'smile' }, extra: ['shield'] }),
  vorenus: make({ ...line, metal: INK.iron, face: { wide: 20, chin: 76, jaw: 12 }, look: { brow: 1, open: 3, thick: 4, mouth: 'calm' }, whisker: 'short', extra: ['shield'] }),
  spurinna: make({ body: 'plain', style: 'long', hair: INK.silver, whisker: 'full', long: 12, curly: false, look: { brow: -0.8, open: 5, thick: 2, mouth: 'calm' }, hat: 'hood', extra: ['bird'] }),
  metellus: make({ body: 'himation', hair: INK.hair, face: { wide: 20, jaw: 12 }, look: { brow: 1.8, open: 5, thick: 3, mouth: 'shout' }, extra: ['scroll'] }),
  sosigenes: make({ body: 'himation', skin: INK.tan, hair: INK.silver, whisker: 'full', long: 7, look: { brow: -0.4, open: 5, thick: 2, mouth: 'smile' }, hat: 'band', extra: ['scroll'] }),
  boatman: make({ body: 'bare', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 3, look: { brow: -1.2, open: 6, thick: 3, mouth: 'shout' }, hat: 'petasos' }),
  corneliaPompey: make({ body: 'plain', style: 'long', hair: INK.ginger, skin: INK.pale, face: { wide: 17, chin: 70, jaw: 7 }, look: { brow: -1.2, open: 5, thick: 1, mouth: 'frown', nose: 10 }, extra: ['ornament'] }),
  philippusFreed: make({ body: 'plain', skin: INK.tan, style: 'crop', hair: INK.silver, look: { brow: -1.2, open: 4, thick: 3, mouth: 'frown' }, extra: ['wrinkles', 'torch'] }),
};
