import { INK } from './palette.js';
import { make } from './portraits-alexander.js';
import { plaid, plumedHelmet, romanHelmet } from './portraits-west.js';

// 베르킨게토릭스 편의 인물. 이름만 전하거나 이름도 전하지 않는 사람들이라 생김새는 모두 게임용 각색이다. 갈리아 사람의 긴 머리와 늘어진 콧수염, 목걸이는 카이사르 편과 맞추었다.
const gaul = (hair, look, more = {}) => make({ body: plaid, style: 'long', whisker: 'droop', skin: INK.pale, hair, look: { open: 4, thick: 4, ...look }, extra: ['torque'], ...more });
const centurion = (metal, look, more = {}) => make({ body: 'iron', hat: plumedHelmet, metal, look: { open: 4, thick: 4, ...look }, ...more });

export const VERCINGETORIX = {
  lucterius: gaul(INK.hair, { brow: 1.6, open: 5, mouth: 'smile' }, { skin: INK.tan, face: { wide: 19, jaw: 10 }, extra: ['torque', 'scar'], behind: ['spear'] }),
  drappes: make({ body: 'hides', style: 'long', hair: INK.iron, whisker: 'full', long: 2, skin: INK.tan, look: { brow: 2, open: 3, thick: 5, mouth: 'smile' }, hat: 'fox', extra: ['scar'] }),
  cotuatus: make({ body: 'plain', style: 'long', hair: INK.silver, whisker: 'full', long: 4, look: { brow: 1.8, open: 3, thick: 3, mouth: 'frown' }, face: { wide: 18, chin: 76, jaw: 9 }, hat: 'gold', extra: ['wrinkles', 'torque'] }),
  litaviccus: gaul(INK.sand, { brow: 0.8, open: 5, thick: 2, mouth: 'smile' }, { whisker: undefined, face: { wide: 18, jaw: 8 }, hat: 'diadem', extra: ['torque', 'earrings'] }),
  viridomarus: gaul(INK.ginger, { brow: 1.8, open: 5, thick: 3, mouth: 'shout' }, { style: 'curls', whisker: 'short', face: { wide: 21, jaw: 13 }, extra: ['torque', 'shield'] }),
  eporedorixYoung: gaul(INK.leather, { brow: 0.6, open: 4, thick: 3, mouth: 'calm' }, { whisker: undefined, face: { wide: 19, jaw: 9 }, extra: ['torque', 'ornament'] }),
  arvernianDruid: make({ body: 'plain', style: 'long', hair: INK.silver, whisker: 'full', long: 12, skin: INK.pale, look: { brow: -0.4, open: 4, thick: 3, mouth: 'calm' }, hat: 'hood', behind: ['herbs'], extra: ['wrinkles'] }),
  gaulArcher: gaul(INK.ginger, { brow: -0.4, open: 6, thick: 2, mouth: 'smile' }, { body: 'hides', whisker: 'short', face: { wide: 18, jaw: 8 }, hat: 'band', extra: ['bow'] }),
  avaricumSurvivor: gaul(INK.hair, { brow: -0.8, open: 3, thick: 3, mouth: 'frown' }, { body: 'plain', whisker: 'short', extra: ['scar', 'shield'], face: { wide: 20, chin: 76, jaw: 10 } }),
  mandubianChief: gaul(INK.iron, { brow: -0.6, open: 4, mouth: 'frown' }, { whisker: 'full', long: 4, face: { wide: 23, jaw: 15 }, behind: ['spear'], extra: ['wrinkles', 'torque'] }),
  gobannitio: gaul(INK.silver, { brow: 2.4, open: 3, thick: 5, mouth: 'frown' }, { body: 'steel', face: { wide: 23, chin: 76, jaw: 15 }, hat: 'gold', extra: ['wrinkles', 'torque'] }),
  boiiChief: gaul(INK.sand, { brow: 1.4, open: 4, mouth: 'shout' }, { body: 'fur', whisker: 'full', long: 1, face: { wide: 24, jaw: 16 }, extra: ['shield'] }),
  germanCaptain: make({ body: 'fur', style: 'long', hair: INK.sand, whisker: 'full', long: 3, skin: INK.pale, look: { brow: 2.6, open: 5, thick: 5, mouth: 'smile' }, face: { wide: 23, chin: 77, jaw: 16 }, extra: ['tattoo', 'scar'], behind: ['javelins'] }),
  forageTribune: make({ body: 'bronze', hat: romanHelmet, metal: INK.iron, look: { brow: -1.2, open: 5, thick: 3, mouth: 'shout' }, face: { wide: 17, chin: 76, jaw: 7 }, whisker: 'short' }),
  campCenturion: centurion(INK.steel, { brow: 1.8, mouth: 'frown' }, { hair: INK.iron, extra: ['shield', 'wrinkles'], face: { wide: 22, jaw: 14 } }),
  centurionFabius: centurion(INK.bronze, { brow: 2.2, open: 6, mouth: 'smile' }, { skin: INK.tan, face: { wide: 20, jaw: 12 }, extra: ['scar'] }),
  centurionPetronius: centurion(INK.iron, { brow: 1.2, open: 4, thick: 5, mouth: 'calm' }, { skin: INK.tan, whisker: 'short', face: { wide: 23, chin: 77, jaw: 16 }, extra: ['shield', 'scar'] }),
  redoubtCaptain: make({ body: 'steel', hat: romanHelmet, metal: INK.steel, look: { brow: 2, open: 4, thick: 4, mouth: 'shout' }, face: { wide: 21, jaw: 13 }, extra: ['torch'] }),
  convictolitavis: gaul(INK.leather, { brow: 1.6, open: 3, thick: 3, mouth: 'smile' }, { style: 'curls', face: { wide: 20, jaw: 11 }, hat: 'gold', extra: ['torque', 'ornament'] }),
  avaricumWoman: make({ body: plaid, style: 'long', hair: INK.ginger, skin: INK.pale, face: { wide: 17, chin: 71, jaw: 7 }, look: { brow: -1.4, open: 6, thick: 1, mouth: 'shout', nose: 9 }, extra: ['torque'] }),
  jailer: make({ body: 'plain', style: 'crop', hair: INK.iron, whisker: 'short', skin: INK.tan, face: { wide: 23, chin: 74, jaw: 16 }, look: { brow: -0.4, open: 3, thick: 4, mouth: 'smile' }, extra: ['torch', 'wrinkles'] }),
};
