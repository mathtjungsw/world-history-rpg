import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { folds, plaid, plumedHelmet, romanHelmet } from './portraits-west.js';
import { make } from './portraits-alexander.js';

// 스키피오 편의 인물. 생김새는 거의 모두 게임용 각색이다. 폴리비오스와 리비우스가 적은 차림새는 줄마다 적어 둔다.
const strands = (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -0.9 : 0.2);
const wrap = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -0.9 : 0.1);

// 누미디아 사람: 한쪽 어깨에 걸친 긴 겉옷, 안장도 재갈도 없이 말을 탔다. 폴리비오스 3권 65장
function numidian(p, team) {
  p.paint(curve([[4, 104], [8, 84], [26, 75], [70, 75], [88, 84], [92, 104]]), INK.cream, { tone: 0.2, detail: folds });
  p.paint(curve([[0, 104], [6, 82], [24, 73], [46, 80], [62, 104]]), team, { detail: folds });
  p.paint(ellipse(66, 79, 4, 4), INK.bronze, { tone: 1 });
}
// 사자 갈기를 두른 기병대장
function lionskin(p, team) {
  numidian(p, team);
  p.paint(curve([[8, 104], [12, 82], [30, 72], [42, 84], [34, 104]]), INK.sand, { tone: 0.4, detail: strands }).paint(curve([[88, 104], [84, 82], [66, 72], [54, 84], [62, 104]]), INK.sand, { detail: strands });
}
// 가닥가닥 땋아 내린 머리
function braided(p, team) {
  p.paint(ellipse(48, 26, 24, 19), INK.hair, { clip: (x, y) => y < 33, tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) });
  for (const x of [22, 27, 69, 74]) for (let y = 34; y < 66; y += 7) p.paint(ellipse(x, y, 3.2, 4.4), INK.hair, { tone: y % 2 ? 0.3 : 0.7 });
  p.paint(limb(25, 31, 2.4, 71, 31, 2.4), team, { tone: 0.8 });
}
// 에스파냐 사람의 흰 바탕에 붉은 가를 두른 짧은 옷. 폴리비오스 3권 114장, 리비우스 22권 46장
function iberian(p) {
  p.paint(curve([[8, 104], [12, 84], [30, 74], [66, 74], [84, 84], [88, 104]]), INK.cream, { tone: 0.4, detail: folds });
  p.paint(limb(30, 76, 3.4, 47, 98, 3.4), INK.rome, { tone: 0.5 }).paint(limb(66, 76, 3.4, 49, 98, 3.4), INK.rome, { tone: 0.2 });
  p.paint(limb(12, 90, 2.4, 26, 104, 2.4), INK.rome, { tone: 0.4 }).paint(limb(84, 90, 2.4, 70, 104, 2.4), INK.rome, { tone: 0.1 });
}
// 힘줄로 엮은 모자에 말총을 세웠다
function sinew(p, team) {
  p.paint(curve([[34, 12], [30, -4], [48, -9], [68, -3], [80, 16], [78, 34], [68, 18]]), INK.hair, { tone: 0.3, detail: strands });
  p.paint(ellipse(48, 26, 25, 19), INK.leather, { clip: (x, y) => y < 34, detail: wrap });
  p.paint(limb(24, 33, 2.8, 72, 33, 2.8), team, { tone: 0.6 });
}
// 카르타고 장교의 뾰족한 투구와 볼가리개
function punic(p, team, metal = INK.bronze) {
  p.paint(curve([[23, 34], [21, 56], [31, 66], [34, 52], [32, 34]]), metal, { tone: -0.1 }).paint(curve([[73, 34], [75, 56], [65, 66], [62, 52], [64, 34]]), metal, { tone: -0.4 });
  p.paint(curve([[23, 34], [26, 16], [42, 6], [48, -8], [54, 6], [70, 16], [73, 34], [48, 30]]), metal, { tone: 0.4 });
  p.paint(limb(24, 33, 2.8, 72, 33, 2.8), team, { tone: 0.7 });
}
function stola(p, team) {
  p.paint(curve([[8, 104], [12, 84], [30, 75], [66, 75], [84, 84], [88, 104]]), INK.cream, { tone: 0.3, detail: folds });
  p.paint(curve([[0, 104], [8, 82], [28, 74], [40, 88], [70, 96], [74, 104]]), team, { tone: 0.3, detail: folds });
}
// 앞에서 갈라 묶은 머리와 어깨로 늘어뜨린 천
function mantle(p, team) {
  p.paint(curve([[20, 72], [18, 36], [26, 12], [48, 2], [70, 12], [78, 36], [76, 72], [68, 56], [66, 34], [48, 20], [30, 34], [28, 56]]), INK.cream, { tone: 0.3, detail: folds });
  p.line(team, 3, 26, 30, 36, 18, 2).line(team, 3, 60, 18, 70, 30, 2);
}
const woman = { style: 'long', skin: INK.pale, face: { wide: 18, jaw: 7 } };
const roman = (metal, look, face, more) => make({ body: 'iron', hat: romanHelmet, metal, look, face, ...more });
const tarred = { body: 'plain', skin: INK.tan, style: 'crop' };

export const SCIPIO = {
  gnaeusScipio: make({ body: 'steel', hair: INK.silver, style: 'crop', look: { brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 14 }, face: { wide: 22, chin: 75, jaw: 14 }, extra: ['wrinkles', 'scar'] }),
  marciusL: roman(INK.iron, { brow: 1.6, open: 4, thick: 4, mouth: 'shout' }, { wide: 21, jaw: 13 }, { whisker: 'short', hair: INK.leather }),
  silanusM: make({ body: 'steel', hair: INK.iron, style: 'crop', look: { brow: 1, open: 3, thick: 3, nose: 13 }, face: { wide: 20, jaw: 12 } }),
  scipioLucius: make({ body: 'bronze', skin: INK.pale, hair: INK.leather, style: 'curls', look: { brow: 0.2, open: 5, thick: 2, mouth: 'calm', nose: 13 }, face: { wide: 20, chin: 74, jaw: 11 } }),
  fonteius: roman(INK.bronze, { brow: 0.6, open: 3, thick: 3, mouth: 'calm' }, { wide: 21, jaw: 13 }, { hair: INK.iron, extra: ['wrinkles'] }),
  flaminiusG: make({ body: 'himation', hair: INK.hair, look: { brow: 0.8, open: 5, thick: 2, mouth: 'smile' }, face: { wide: 18, jaw: 8 }, extra: ['scroll'] }),
  archagathos: make({ body: 'plain', hair: INK.iron, whisker: 'full', long: 5, style: 'crop', look: { brow: -0.4, open: 4, thick: 2, mouth: 'smile' }, behind: ['herbs'] }),
  trebellius: roman(INK.iron, { brow: 2.4, open: 4, thick: 5, mouth: 'shout' }, { wide: 23, chin: 75, jaw: 15 }, { extra: ['scar'], skin: INK.tan }),
  digitius: make({ ...tarred, whisker: 'short', look: { brow: 1.4, open: 4, thick: 3, mouth: 'smile' }, hat: 'band', behind: ['javelins'] }),
  edeco: make({ body: iberian, skin: INK.tan, hair: INK.iron, whisker: 'full', long: 5, style: 'curls', hat: 'gold', look: { brow: 0.6, open: 4, thick: 3, mouth: 'smile' }, extra: ['earrings'] }),
  allucius: make({ body: iberian, hair: INK.leather, style: 'long', look: { brow: 0.8, open: 5, thick: 2, mouth: 'smile' }, face: { wide: 19, jaw: 9 }, extra: ['torque'] }),
  indibilis: make({ body: iberian, skin: INK.tan, hair: INK.hair, style: 'long', whisker: 'full', long: 4, hat: 'gold', look: { brow: 2.4, open: 3, thick: 5, mouth: 'frown', nose: 14 }, face: { wide: 22, chin: 75, jaw: 14 }, extra: ['torque', 'scar'] }),
  mandonius: make({ body: plaid, skin: INK.tan, hair: INK.iron, style: 'long', whisker: 'droop', hat: 'gold', look: { brow: -0.4, open: 4, thick: 4, mouth: 'frown' }, extra: ['torque', 'wrinkles'] }),
  culchas: make({ body: iberian, skin: INK.tan, whisker: 'goat', long: 9, hat: sinew, look: { brow: 1, open: 3, thick: 3, mouth: 'smile' }, extra: ['earrings'] }),
  abilyx: make({ body: 'himation', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 8, hat: 'band', look: { brow: 0.2, open: 2, thick: 3, mouth: 'smile' }, extra: ['wrinkles'] }),
  massiliaCaptain: make({ body: 'linen', skin: INK.tan, hair: INK.sand, whisker: 'full', long: 1, hat: 'petasos', look: { brow: 0.8, open: 3, thick: 3, mouth: 'smile' } }),
  bibulus: make({ body: 'iron', hair: INK.sand, style: 'crop', look: { brow: 1.2, open: 5, thick: 3 }, face: { wide: 20, jaw: 11 }, extra: ['scar'] }),
  fabiusYoung: roman(INK.steel, { brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 14 }, { wide: 18, chin: 74, jaw: 9 }, { skin: INK.pale }),
  philus: roman(INK.bronze, { brow: 2, open: 5, thick: 2, mouth: 'shout' }, { wide: 19, jaw: 10 }, { hair: INK.sand }),
  // 붉은 머리에 잿빛 눈이었다는 카토. 플루타르코스 카토 전기 1장
  catoQ: make({ body: 'plain', skin: INK.pale, hair: INK.ginger, style: 'crop', look: { brow: 2.4, open: 3, thick: 4, mouth: 'frown', nose: 14 }, face: { wide: 21, chin: 75, jaw: 13 }, extra: ['scroll'] }),
  baebius: make({ body: 'bronze', hair: INK.leather, style: 'crop', whisker: 'short', look: { brow: 0.6, open: 4, thick: 3 }, face: { wide: 21, jaw: 12 }, extra: ['shield'] }),
  octaviusG: make({ ...tarred, body: 'steel', hair: INK.iron, hat: 'band', look: { brow: 1.2, open: 3, thick: 4, mouth: 'frown' }, face: { wide: 22, jaw: 14 } }),
  thermusQ: make({ body: 'iron', hat: plumedHelmet, metal: INK.steel, look: { brow: 1.8, open: 4, thick: 3, mouth: 'smile' }, face: { wide: 20, jaw: 11 } }),
  dacamas: make({ body: lionskin, skin: INK.tan, whisker: 'short', style: 'none', hat: braided, look: { brow: 1.4, open: 4, thick: 3, mouth: 'smile' }, behind: ['javelins'] }),
  massiva: make({ body: numidian, skin: INK.tan, style: 'none', hat: braided, look: { brow: 0, open: 6, thick: 2, mouth: 'smile' }, face: { wide: 17, chin: 70, jaw: 7 } }),
  galaVeteran: make({ body: lionskin, skin: INK.tan, hair: INK.silver, whisker: 'full', long: 4, style: 'crop', hat: 'band', look: { brow: 1, open: 3, thick: 4 }, extra: ['wrinkles', 'shield'] }),
  balbusHerder: make({ body: 'hides', skin: INK.tan, whisker: 'full', long: 6, curly: false, hat: 'petasos', look: { brow: -0.4, open: 3, thick: 3, mouth: 'smile' }, behind: ['herbs'] }),
  lacumaces: make({ body: numidian, skin: INK.tan, style: 'curls', hat: 'diadem', look: { brow: -0.8, open: 6, thick: 2, mouth: 'frown' }, face: { wide: 17, chin: 69, jaw: 7 } }),
  sergiusM: roman(INK.steel, { brow: 1.4, open: 4, thick: 3, mouth: 'frown' }, { wide: 20, jaw: 12 }, { hair: INK.hair, extra: ['scar'] }),
  matienus: make({ body: 'iron', hair: INK.leather, style: 'crop', whisker: 'short', look: { brow: 0.8, open: 4, thick: 4 }, face: { wide: 22, jaw: 13 }, behind: ['spear'] }),
  lentulusL: make({ body: 'steel', hair: INK.hair, look: { brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 14 }, face: { wide: 19, chin: 75, jaw: 10 } }),
  acidinus: roman(INK.bronze, { brow: 1, open: 3, thick: 4, mouth: 'smile' }, { wide: 22, jaw: 14 }, { hair: INK.iron, whisker: 'short' }),
  serviusC: make({ body: 'bronze', hair: INK.sand, style: 'curls', look: { brow: 2, open: 5, thick: 2, mouth: 'shout' }, face: { wide: 19, jaw: 9 } }),
  varusP: make({ body: 'steel', hat: plumedHelmet, metal: INK.bronze, hair: INK.iron, whisker: 'short', look: { brow: 1.6, open: 3, thick: 4, mouth: 'shout' }, extra: ['wrinkles'] }),
  // 말솜씨로 이름난 집정관
  cethegus: make({ body: 'himation', hair: INK.iron, style: 'crop', look: { brow: 0.4, open: 4, thick: 2, mouth: 'shout' }, face: { wide: 20, jaw: 11 }, extra: ['scroll', 'wrinkles'] }),
  varusM: make({ body: 'bronze', hair: INK.leather, skin: INK.pale, look: { brow: 1.6, open: 5, thick: 2, mouth: 'smile' }, face: { wide: 18, chin: 71, jaw: 8 } }),
  domitiusG: make({ body: 'steel', hair: INK.ginger, style: 'crop', whisker: 'short', look: { brow: 1.4, open: 3, thick: 4, nose: 13 }, face: { wide: 21, jaw: 13 } }),
  attalusP: make({ body: 'linen', hair: INK.leather, style: 'curls', skin: INK.pale, hat: 'boeotian', metal: INK.bronze, look: { brow: 1, open: 4, thick: 2, mouth: 'smile' }, face: { wide: 19, jaw: 10 } }),
  diophanes: make({ body: 'linen', hair: INK.hair, whisker: 'short', hat: 'corinthian', metal: INK.bronze, look: { brow: 1.4, open: 4, thick: 3, mouth: 'smile' }, behind: ['spear'] }),
  aemiliusM: roman(INK.iron, { brow: 2.6, open: 5, thick: 4, mouth: 'shout' }, { wide: 21, chin: 75, jaw: 13 }, { hair: INK.iron }),
  regillus: make({ ...tarred, body: 'bronze', skin: INK.skin, hair: INK.sand, look: { brow: 1, open: 4, thick: 3, mouth: 'calm' }, face: { wide: 21, jaw: 12 } }),
  cretanArcher: make({ body: 'plain', skin: INK.tan, style: 'curls', whisker: 'goat', long: 4, hat: 'band', look: { brow: 1.2, open: 2, thick: 3, mouth: 'smile' }, extra: ['bow'] }),

  hannoCissa: make({ body: 'bronze', skin: INK.tan, whisker: 'full', long: 5, hat: punic, metal: INK.iron, look: { brow: 1.4, open: 3, thick: 3, mouth: 'frown' } }),
  amusicus: make({ body: 'fur', hair: INK.ginger, style: 'long', whisker: 'full', long: 8, curly: false, look: { brow: 1.8, open: 3, thick: 4 }, extra: ['torque'] }),
  himilcoFleet: make({ ...tarred, body: 'scale', whisker: 'full', long: 2, hat: 'band', look: { brow: 0, open: 5, thick: 3, mouth: 'shout' }, extra: ['earrings'] }),
  coastCaptain: make({ body: 'iron', skin: INK.tan, whisker: 'short', hat: punic, metal: INK.bronze, look: { brow: 1, open: 3, thick: 3 }, extra: ['torch'] }),
  hasdrubalGisgo: make({ body: 'scale', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 7, hat: punic, metal: INK.steel, look: { brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 14 }, face: { wide: 20, chin: 75, jaw: 11 }, extra: ['ornament'] }),
  hamilcarBomilcar: make({ body: 'scale', skin: INK.tan, whisker: 'full', long: 3, style: 'curls', hat: 'gold', look: { brow: 2, open: 4, thick: 4, mouth: 'shout' }, face: { wide: 22, jaw: 14 } }),
  moenicaptus: make({ body: plaid, hair: INK.sand, style: 'long', whisker: 'droop', skin: INK.pale, look: { brow: 2.4, open: 4, thick: 4, mouth: 'shout' }, face: { wide: 23, chin: 75, jaw: 15 }, extra: ['torque'] }),
  civismarus: make({ body: 'hides', hair: INK.ginger, style: 'long', whisker: 'droop', skin: INK.pale, hat: 'boeotian', metal: INK.iron, look: { brow: 1.8, open: 3, thick: 4, mouth: 'smile' }, extra: ['torque'] }),
  saguntumGuard: make({ body: 'bronze', skin: INK.tan, whisker: 'full', long: 0, hat: punic, metal: INK.bronze, look: { brow: 1.2, open: 4, thick: 4, mouth: 'frown' }, face: { wide: 22, jaw: 14 } }),
  magoNova: make({ body: 'scale', skin: INK.tan, whisker: 'goat', long: 6, hat: punic, metal: INK.iron, look: { brow: -0.6, open: 5, thick: 3, mouth: 'frown' }, face: { wide: 19, jaw: 10 } }),
  hannoGeneral: make({ body: 'steel', skin: INK.tan, whisker: 'short', style: 'curls', hat: 'band', look: { brow: 1.8, open: 4, thick: 3 }, face: { wide: 20, jaw: 12 }, extra: ['earrings'] }),
  celtiberChief: make({ body: 'hides', skin: INK.tan, hair: INK.hair, style: 'long', whisker: 'full', long: 6, hat: sinew, look: { brow: 2.4, open: 3, thick: 5, mouth: 'shout' }, face: { wide: 22, jaw: 14 }, extra: ['torque'] }),
  orongisCaptain: make({ body: 'linen', skin: INK.tan, whisker: 'full', long: 2, hat: 'band', look: { brow: 1.6, open: 3, thick: 3 }, extra: ['bow'] }),
  iliturgiElder: make({ body: iberian, skin: INK.tan, hair: INK.silver, whisker: 'full', long: 10, curly: false, style: 'long', look: { brow: 1.6, open: 4, thick: 4, mouth: 'frown' }, extra: ['wrinkles'] }),
  himilcoCastulo: make({ body: 'iron', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 4, hat: punic, metal: INK.iron, look: { brow: -0.2, open: 4, thick: 3, mouth: 'frown' }, extra: ['wrinkles'] }),
  astapaChief: make({ body: iberian, skin: INK.tan, style: 'long', whisker: 'droop', hat: sinew, look: { brow: 3, open: 4, thick: 4, mouth: 'shout' }, extra: ['tattoo'] }),
  hannoPrefect: make({ body: 'scale', skin: INK.tan, whisker: 'full', long: 0, style: 'curls', look: { brow: 1, open: 3, thick: 3, mouth: 'smile' }, extra: ['earrings', 'ornament'] }),
  adherbal: make({ ...tarred, body: 'persian', whisker: 'full', long: 7, hair: INK.iron, hat: 'petasos', look: { brow: 1, open: 3, thick: 3 }, extra: ['earrings'] }),
  hippoCaptain: make({ body: 'plain', skin: INK.tan, whisker: 'goat', long: 3, hat: 'scarf', look: { brow: -1, open: 6, thick: 3, mouth: 'shout' } }),
  hamilcarLocri: make({ body: 'bronze', skin: INK.tan, whisker: 'full', long: 4, hat: 'crested', metal: INK.iron, look: { brow: 2.2, open: 3, thick: 4, mouth: 'frown' }, extra: ['scar'] }),
  mezetulus: make({ body: lionskin, skin: INK.tan, whisker: 'full', long: 5, style: 'none', hat: braided, look: { brow: 2.4, open: 3, thick: 4, mouth: 'smile', nose: 14 }, face: { wide: 21, chin: 75, jaw: 12 }, extra: ['earrings'] }),
  bocchar: make({ body: numidian, skin: INK.tan, whisker: 'short', style: 'none', hat: braided, look: { brow: 2.6, open: 5, thick: 4, mouth: 'shout' }, behind: ['javelins'], extra: ['scar'] }),
  syphax: make({ body: 'persian', skin: INK.tan, whisker: 'full', long: 8, style: 'curls', hat: 'diadem', look: { brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 14 }, face: { wide: 22, chin: 75, jaw: 13 }, extra: ['earrings', 'ornament'] }),
  vermina: make({ body: numidian, skin: INK.tan, whisker: 'short', style: 'curls', hat: 'gold', look: { brow: 1.6, open: 5, thick: 3, mouth: 'frown' }, face: { wide: 19, jaw: 10 }, extra: ['earrings'] }),
  hannoYoung: make({ body: 'bronze', skin: INK.tan, style: 'curls', hat: 'band', look: { brow: 1.4, open: 5, thick: 2, mouth: 'smile' }, face: { wide: 17, chin: 70, jaw: 8 } }),
  hannoSalaeca: make({ body: 'persian', skin: INK.tan, whisker: 'full', long: 1, style: 'curls', hat: 'ivy', look: { brow: 0, open: 3, thick: 3, mouth: 'smile' }, face: { wide: 23, jaw: 15 }, extra: ['earrings'] }),
  lochaCaptain: make({ body: 'plain', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 5, hat: 'turban', look: { brow: -1.2, open: 5, thick: 3, mouth: 'frown' }, extra: ['wrinkles'] }),
  magoHorse: make({ body: 'steel', skin: INK.tan, whisker: 'full', long: 2, hat: 'boeotian', metal: INK.iron, look: { brow: 2, open: 4, thick: 3, mouth: 'shout' }, behind: ['spear'] }),
  uticaCaptain: make({ body: 'scale', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 3, hat: punic, metal: INK.steel, look: { brow: 1.8, open: 3, thick: 5, mouth: 'frown' }, face: { wide: 23, chin: 75, jaw: 15 }, extra: ['shield'] }),
  hasdrubalFleet: make({ ...tarred, body: 'steel', whisker: 'goat', long: 7, hat: punic, metal: INK.bronze, look: { brow: 2.2, open: 2, thick: 3, mouth: 'smile' }, extra: ['earrings'] }),
  convoyCaptain: make({ body: 'iron', skin: INK.tan, whisker: 'full', long: 1, hat: 'scarf', look: { brow: 0.4, open: 4, thick: 3 }, extra: ['shield'] }),
  // 임금의 흰 띠를 두른 왕자
  seleucus: make({ body: 'scale', skin: INK.pale, hair: INK.leather, style: 'curls', hat: 'diadem', look: { brow: 1, open: 5, thick: 2, mouth: 'frown' }, face: { wide: 18, jaw: 9 } }),
  polyxenidas: make({ body: 'linen', skin: INK.tan, hair: INK.iron, whisker: 'full', long: 0, hat: 'kausia', look: { brow: 1.8, open: 2, thick: 3, mouth: 'smile' }, extra: ['scar'] }),
  galatianChief: make({ body: plaid, skin: INK.pale, hair: INK.ginger, style: 'long', whisker: 'droop', hat: 'boeotian', metal: INK.bronze, look: { brow: 2.2, open: 5, thick: 4, mouth: 'shout' }, extra: ['torque', 'tattoo'] }),
  zeuxis: make({ body: 'scale', hair: INK.silver, whisker: 'full', long: 5, hat: 'phrygian', metal: INK.steel, look: { brow: 0.4, open: 3, thick: 3, mouth: 'calm' }, extra: ['wrinkles'], behind: ['sarissa'] }),

  pomponia: make({ ...woman, body: stola, hair: INK.iron, look: { brow: 0, open: 4, thick: 1, lash: true, mouth: 'smile' }, hat: mantle }),
  busa: make({ ...woman, body: stola, hair: INK.leather, style: 'curls', face: { wide: 20, jaw: 9 }, look: { brow: 0.4, open: 4, thick: 2, lash: true, mouth: 'smile' }, hat: 'gold', extra: ['earrings'] }),
  fisherman: make({ ...tarred, hair: INK.silver, whisker: 'full', long: 2, hat: 'petasos', look: { brow: -0.4, open: 3, thick: 3, mouth: 'smile' }, extra: ['wrinkles'] }),
  mandoniusWife: make({ ...woman, body: iberian, skin: INK.tan, hair: INK.silver, look: { brow: 0.6, open: 3, thick: 2, lash: true, mouth: 'frown' }, hat: mantle, extra: ['wrinkles', 'torque'] }),
  atrius: make({ body: 'iron', skin: INK.tan, whisker: 'short', style: 'crop', look: { brow: -1, open: 5, thick: 4, mouth: 'shout' }, face: { wide: 22, jaw: 14 }, extra: ['scar'] }),
  // 상복을 입고 머리를 풀어 헤친 사절. 리비우스 29권 16장
  locrian: make({ body: (p) => { p.paint(curve([[6, 104], [10, 84], [28, 75], [68, 75], [86, 84], [90, 104]]), INK.black, { tone: 1.2, detail: folds }); }, hair: INK.iron, style: 'long', whisker: 'full', long: 5, curly: false, look: { brow: -1, open: 4, thick: 3, mouth: 'frown' }, extra: ['wrinkles'] }),
  sophonisba: make({ ...woman, body: 'persian', skin: INK.skin, hair: INK.hair, look: { brow: 1, open: 5, thick: 1, lash: true, mouth: 'calm' }, hat: 'gold', extra: ['earrings', 'drops'] }),
  scipioSon: make({ body: 'plain', skin: INK.pale, hair: INK.leather, style: 'curls', look: { brow: -0.4, open: 5, thick: 1, mouth: 'smile' }, face: { wide: 16, chin: 71, jaw: 7 } }),
};
