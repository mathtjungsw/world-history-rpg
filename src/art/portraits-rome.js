import { INK } from './palette.js';
import { make } from './portraits-alexander.js';
import { plaid, plumedHelmet, romanHelmet } from './portraits-west.js';

// 한니발 편에 늘린 전투의 적장. 켄테니우스의 큰 몸집(리비우스 25권) 말고는 생김새가 모두 게임용 각색이다.
export const ROME = {
  tribeChief: make({ body: plaid, skin: INK.tan, hair: INK.leather, style: 'long', whisker: 'full', long: 6, hat: 'band', look: { brow: 2.2, open: 4, thick: 4, mouth: 'shout' }, face: { wide: 21, jaw: 13 }, extra: ['torque'] }),
  saguntine: make({ body: 'linen', hair: INK.iron, whisker: 'full', long: 2, hat: 'corinthian', metal: INK.bronze, look: { brow: 1.2, thick: 3 }, behind: ['javelins'] }),
  romanCaptain: make({ body: 'iron', hat: plumedHelmet, metal: INK.iron, whisker: 'short', look: { brow: 1.4, open: 3 } }),
  minucius: make({ body: 'bronze', hat: romanHelmet, metal: INK.bronze, look: { brow: 2.8, open: 4, thick: 4, mouth: 'smile' }, face: { wide: 21, chin: 72, jaw: 13 } }),
  // 다섯 번이나 집정관을 지낸 로마의 칼
  marcellus: make({ body: 'steel', hat: romanHelmet, metal: INK.steel, hair: INK.iron, look: { brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 14 }, face: { wide: 22, chin: 75, jaw: 14 }, extra: ['scar', 'wrinkles'] }),
  anicius: make({ body: 'linen', hair: INK.leather, whisker: 'short', style: 'crop', look: { brow: 0.6, open: 4 }, hat: 'band', face: { wide: 19, jaw: 9 }, extra: ['shield'] }),
  liviusGaius: make({ body: 'himation', hair: INK.leather, style: 'curls', look: { brow: -0.2, open: 2, thick: 2, mouth: 'smile' }, hat: 'ivy', face: { wide: 23, jaw: 15 } }),
  fulvius: make({ body: 'bronze', hair: INK.silver, style: 'crop', look: { brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 13 }, extra: ['wrinkles'] }),
  appius: make({ body: 'iron', hat: romanHelmet, metal: INK.iron, look: { brow: 1, open: 4, thick: 2 }, face: { wide: 19, jaw: 10 } }),
  centenius: make({ body: 'iron', hat: plumedHelmet, metal: INK.bronze, whisker: 'full', long: -2, look: { brow: 2.4, open: 4, thick: 5, mouth: 'smile' }, face: { wide: 23, chin: 76, jaw: 16 }, extra: ['scar'] }),
  fulviusGnaeus: make({ body: 'bronze', hair: INK.leather, style: 'curls', look: { brow: -0.4, open: 4, thick: 2, mouth: 'shout' }, face: { wide: 21, jaw: 12 } }),
  centumalus: make({ body: 'steel', hat: plumedHelmet, metal: INK.steel, look: { brow: 0.8, open: 4, thick: 3 }, face: { wide: 20, jaw: 11 } }),
  crispinus: make({ body: 'bronze', hat: romanHelmet, metal: INK.iron, skin: INK.pale, look: { brow: 0.4, open: 4, thick: 2 }, face: { wide: 18, jaw: 9 } }),
  cincius: make({ body: 'linen', skin: INK.tan, style: 'crop', whisker: 'short', look: { brow: 0.8, open: 3, mouth: 'shout' }, hat: 'band' }),
  // 붉은 겉옷과 자신 있는 웃음. 카푸아에서 메타우루스까지 밤길을 달린 집정관
  nero: make({ body: 'bronze', hat: romanHelmet, metal: INK.steel, hair: INK.leather, look: { brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 14 }, face: { wide: 19, chin: 74, jaw: 10 } }),
  tuditanus: make({ body: 'iron', hair: INK.iron, style: 'short', look: { brow: 1.2, open: 3, thick: 4 }, face: { wide: 22, jaw: 14 } }),
  eudamos: make({ body: 'linen', skin: INK.tan, hair: INK.silver, whisker: 'full', long: 3, hat: 'petasos', look: { brow: 0.8, open: 3, thick: 3, mouth: 'smile' }, extra: ['wrinkles'] }),
  eumenesKing: make({ body: 'himation', hair: INK.leather, style: 'curls', skin: INK.pale, hat: 'diadem', look: { brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13 } }),
};
