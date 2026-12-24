import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person, topknot } from './portraits-goryeo.js';
import { banded, blaze, both, gourd, iron, jacket, jade, loose, noble, scaled, shorn, silverFlower, wand } from './portraits-gimyusin.js';
import { monk } from './portraits-joseon.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, scroll } from './portraits-tang.js';
import { hairline, strands } from './portrait-parts.js';

// 계백 편에서 처음 나오는 인물. 생김새는 모두 게임용 각색이다. 백제의 관은 무덤에서 나온 은꽃 장식과 금꽃 장식을 떠올려 그렸다.

// 검은 비단 관에 금꽃 두 송이를 세운 백제 왕의 관
const goldBloom = (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) {
    const at = (x, y) => [48 + side * x, y];
    p.paint(curve([at(9, 24), at(13, 8), at(9, -4), at(16, -12), at(20, -2), at(28, -6), at(26, 6), at(33, 8), at(24, 16), at(17, 26)]), INK.bronze, { tone: side < 0 ? 1 : 0.6, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 === 0 ? -1.4 : 0.4) });
    for (const [x, y] of [[15, 2], [20, 10], [26, 4]]) p.paint(ellipse(...at(x, y), 1.8, 1.8), INK.leaf, { tone: 1.2 });
  }
  p.paint(curve([[28, 31], [30, 14], [41, 3], [55, 3], [66, 14], [68, 31], [48, 26]]), INK.black, { tone: 0.9, detail: strands }).paint(limb(28, 30, 2.8, 68, 30, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 17, 4, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 17, 1.8, 2.2), INK.rome, { tone: 1.2 });
};
// 조선 선비의 갓. 양태 밑에 구슬 끈이 드리운다.
const scholarHat = (p) => {
  hairline(p, 36);
  p.paint(shape([[34, 26], [36, -4], [60, -4], [62, 26]], { round: 0.3 }), INK.black, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) }).paint(ellipse(48, 27, 42, 6.4), INK.black, { tone: 1, detail: (x, y) => (Math.floor(Math.hypot(x - 48, (y - 27) * 6)) % 6 === 0 ? -0.8 : 0.1) });
  for (const side of [-1, 1]) for (let i = 0; i < 7; i += 1) p.paint(ellipse(48 + side * (25 - i * 0.6), 36 + i * 6, 1.4, 1.7), i % 2 ? INK.bronze : INK.black, { tone: 1 });
};
// 네모난 두건
const squareCap = (p) => { hairline(p, 35); p.paint(shape([[29, 30], [27, 6], [48, -4], [69, 6], [67, 30]], { round: 0.2 }), INK.black, { tone: 0.8, detail: strands }).paint(limb(48, -3, 1.4, 48, 28, 1.4), INK.stone, { tone: 0.8 }).paint(limb(28, 29, 2.4, 68, 29, 2.4), INK.stone, { tone: 0.5 }); };
// 호랑이 가죽을 두른 어깨
const tigerCloak = (p) => p.paint(curve([[10, 104], [14, 84], [30, 74], [48, 82], [66, 74], [82, 84], [86, 104]]), INK.dawn, { tone: 0.4, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.5) * 3) % 8 < 2.4 ? -3 : 0.3) });

const T = INK.tan, F = INK.pale;

export const GYEBAEK = {
  youngGyebaek: person({ skin: T, frame: [20, 70, 10], brow: 1.2, open: 6, thick: 3, mouth: 'calm', nose: 10, wear: both(jacket(INK.sand, INK.leather), tigerCloak), hat: (p) => topknot(p) }),
  uija: person({ skin: F, frame: [22, 75, 12], brow: 0.6, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 10, lip: 6, wear: both(jacket(INK.baekje, INK.bronze), jade), hat: goldBloom }),
  seongchung: person({ skin: F, frame: [19, 77, 9], brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 18, lip: 8, hair: INK.silver, wear: jacket(INK.cream, INK.stone), hat: loose(INK.silver), over: wrinkles }),
  heungsu: person({ frame: [20, 76, 10], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 15, lip: 7, hair: INK.silver, under: scroll, wear: jacket(INK.stone, INK.baekje), hat: silverFlower(), over: wrinkles }),
  baekjeShaman: person({ skin: F, frame: [19, 72, 9], brow: 1.4, open: 6, thick: 2, mouth: 'shout', nose: 12, lash: true, under: wand, wear: both(jacket(INK.rome, INK.snow), jade), hat: both(loose(INK.hair), banded(INK.snow)) }),
  gyebaekWife: person({ skin: F, frame: [19, 71, 8], brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 11, lash: true, wear: jacket(INK.baekje, INK.cream), hat: noble(INK.baekje, false) }),
  heukchi: person({ skin: INK.umber, frame: [23, 77, 14], brow: 1.4, open: 3, thick: 4, mouth: 'calm', nose: 14, beard: 5, lip: 5, under: sword, wear: mirror(INK.black, INK.bronze), hat: blaze(INK.black, INK.bronze) }),
  boksin: person({ frame: [21, 75, 12], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 14, chin: 9, lip: 6, under: spear, wear: scaled(INK.iron, INK.rome), hat: iron(INK.iron, INK.rome), over: scarred(60, 47) }),
  satak: person({ skin: T, frame: [19, 74, 10], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 13, beard: 2, lip: 4, under: bow, wear: scaled(INK.leather, INK.baekje), hat: iron(INK.bronze, INK.snow) }),
  dochim: person({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 4, under: gourd, wear: both((p) => monk(p, INK.baekje)), hat: shorn }),
  gwongeun: person({ skin: F, frame: [21, 75, 11], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 13, chin: 13, lip: 6, hair: INK.silver, wear: jacket(INK.water, INK.black), hat: squareCap, over: wrinkles }),
  anjeongbok: person({ frame: [20, 76, 10], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 16, lip: 7, hair: INK.snow, under: scroll, wear: jacket(INK.snow, INK.stone), hat: scholarHat, over: wrinkles }),
};
