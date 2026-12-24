import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bokdu, person } from './portraits-goryeo.js';
import { both, iron, plate, scaled, strap, wing } from './portraits-gimyusin.js';
import { black, quiver } from './portraits-gwanggaeto.js';
import { braids, deel, flaps, spike } from './portraits-mongol.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { robe } from './portrait-parts.js';

// 강감찬 편에서 처음 나오는 인물. 몸집이 작고 옷이 해졌다는 것과 금꽃 여덟 가지(『고려사절요』) 말고는 모두 게임용 각색이다.

// 군데군데 기운 해진 옷
const patched = (p, team) => {
  robe(p, INK.sand);
  for (const [x, y, ink] of [[18, 84, INK.leather], [66, 88, team], [36, 92, INK.stone]]) {
    p.paint(shape([[x, y], [x + 11, y - 1], [x + 12, y + 9], [x + 1, y + 10]], { round: 0 }), ink, { tone: 0.5 });
    for (let i = 0; i < 3; i += 1) p.dot(INK.cream, 4, x + 2 + i * 4, y - 1, 1, 3);
  }
};
// 복두에 꽂은 금꽃 여덟 가지
const goldFlowers = (p) => {
  bokdu(p);
  for (const [x, y] of [[15, 18], [20, 7], [31, 8], [42, 12], [54, 12], [65, 8], [76, 7], [81, 18]]) {
    p.line(INK.leaf, 3, x, y, x + (48 - x) * 0.25, 28, 2);
    for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) p.paint(ellipse(x + dx, y + dy, 2.6, 2.6), INK.bronze, { tone: 1.2 });
    p.paint(ellipse(x, y, 1.8, 1.8), INK.rome, { tone: 1 });
  }
};
// 고려 임금의 금관을 얹은 복두
const crowned = (p) => {
  bokdu(p);
  p.paint(limb(26, 27, 2.6, 70, 27, 2.6), INK.bronze, { tone: 1 });
  for (const x of [32, 40, 48, 56, 64]) p.paint(shape([[x - 3, 26], [x, x === 48 ? 6 : 14], [x + 3, 26]], { round: 0.4 }), INK.bronze, { tone: 1.1 });
  p.paint(ellipse(48, 17, 2.4, 3), INK.rome, { tone: 1 });
};
// 거란의 머리. 정수리를 밀고 귀밑머리만 길게 땋았다.
const khitanHair = (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 27, 36], [48 + side * 29, 60], [48 + side * 25, 78], [48 + side * 22, 60], [48 + side * 19, 44]]), INK.hair, { tone: side < 0 ? 0.6 : 0.2 }).paint(limb(48 + side * 23, 68, 2.4, 48 + side * 28, 68, 2.4), INK.rome, { tone: 0.8 }); };
const furHat = (crown, fur) => (p) => { braids(p, INK.rome); flaps(p, crown, fur); };
const horned = (metal, plume, fur) => (p) => spike(p, metal, plume, fur);
// 황제의 금빛 관
const goldCrown = (p) => {
  khitanHair(p);
  p.paint(curve([[25, 32], [27, 14], [38, 4], [48, -4], [58, 4], [69, 14], [71, 32], [48, 27]]), INK.bronze, { tone: 0.9, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.8 : 0.4) });
  p.paint(limb(24, 31, 2.8, 72, 31, 2.8), INK.hide, { tone: 0.8 }).paint(ellipse(48, 15, 4, 5), INK.rome, { tone: 1.1 });
};
const coat = (cloth, trim, collar = INK.hide) => (p) => deel(p, cloth, trim, collar);

const T = INK.tan, F = INK.pale, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.goryeo;

export const GANGGAMCHAN = {
  ganggamchan: person({ frame: [21, 72, 11], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 13, lip: 7, hair: W, under: scroll, wear: patched, hat: goldFlowers, over: wrinkles }),
  gangminchem: person({ frame: [20, 76, 11], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 9, lip: 6, under: sword, wear: scaled(INK.steel, C), hat: wing(INK.steel, C) }),
  gimjonghyeon: person({ skin: T, frame: [21, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, lip: 4, under: spear, wear: mirror(I, G), hat: iron(I, INK.rome) }),
  jowon: person({ skin: F, frame: [20, 76, 10], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 6, lip: 5, under: both(bow, quiver), wear: round(C), hat: bokdu }),
  yucham: person({ frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'calm', nose: 13, beard: 5, lip: 4, under: spear, wear: plate(INK.leather), hat: strap(I, C) }),
  bakjonggeom: person({ skin: F, frame: [19, 74, 10], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 5, lip: 5, under: scroll, wear: round(INK.leaf), hat: black(G) }),
  jichaemun: person({ skin: T, frame: [22, 76, 14], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 7, lip: 5, hair: INK.silver, under: both(bow, quiver), wear: scaled(G, C), hat: iron(G, W), over: scarred(34, 47) }),
  hongyeop: person({ skin: T, frame: [23, 73, 15], brow: 1.2, open: 5, thick: 4, mouth: 'calm', nose: 11, beard: 2, lip: 2, under: sword, wear: plate(I), hat: strap(INK.leather, C) }),
  hyeonjong: person({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 4, wear: round(INK.rome), hat: crowned }),
  gangjo: person({ frame: [23, 76, 14], brow: 2, open: 3, thick: 5, mouth: 'smile', nose: 14, beard: 6, lip: 6, under: sword, wear: mirror(B, G), hat: iron(B, INK.rome, G) }),
  hagongjin: person({ skin: F, frame: [20, 77, 10], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 10, lip: 6, under: scroll, wear: round(W), hat: bokdu }),
  igado: person({ frame: [22, 74, 13], brow: 0, open: 4, thick: 3, mouth: 'shout', nose: 12, chin: 7, lip: 5, under: scroll, wear: round(INK.water), hat: black(INK.rome) }),
  songEnvoy: person({ skin: F, frame: [20, 77, 10], brow: -0.6, open: 5, thick: 2, mouth: 'calm', nose: 14, chin: 13, lip: 7, hair: INK.silver, under: scroll, wear: round(INK.song), hat: bokdu, over: wrinkles }),
  // 거란
  yoseongjong: person({ frame: [22, 76, 13], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 14, beard: 6, lip: 6, wear: coat(INK.rome, G), hat: goldCrown }),
  sobaeap: person({ skin: T, frame: [22, 76, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 7, lip: 7, hair: INK.silver, under: both(bow, quiver), wear: scaled(G, INK.hide), hat: (p) => { khitanHair(p); horned(G, INK.rome, INK.hide)(p); }, over: wrinkles }),
  yayulpalga: person({ skin: T, frame: [20, 77, 10], brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 15, chin: 12, lip: 6, under: scroll, wear: coat(INK.night, G), hat: khitanHair }),
  haeri: person({ skin: T, frame: [23, 74, 14], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 12, lip: 7, under: spear, wear: scaled(I, INK.khitan), hat: horned(I, INK.water, INK.leather) }),
  agwadal: person({ skin: T, frame: [21, 73, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 3, lip: 5, under: sword, wear: coat(INK.leather, INK.rome), hat: furHat(INK.leather, INK.hide), over: scarred(60, 46) }),
  jakgo: person({ skin: T, frame: [22, 75, 12], brow: 1, open: 5, thick: 4, mouth: 'frown', nose: 13, chin: 7, lip: 6, under: spear, wear: plate(INK.leather), hat: furHat(INK.khitan, B) }),
  gocheongmyeong: person({ frame: [22, 76, 13], brow: 1.2, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 8, lip: 6, under: sword, wear: scaled(INK.steel, INK.night), hat: iron(INK.steel, INK.night) }),
  yayulhodeok: person({ skin: T, frame: [19, 74, 10], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 13, lip: 8, under: scroll, wear: coat(INK.leaf, G), hat: furHat(INK.leaf, INK.hide) }),
};
