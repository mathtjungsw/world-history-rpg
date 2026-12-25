import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { bow, scarred, spear, sword, veils, wrinkles } from './portraits-saladin.js';
import { quill } from './portraits-jeanne.js';
import { arrow, bald, banded, banner, both, caftan, cloak, curled as mopB, desert, fringe, furs, jar, javelins, jewels, knit, kulah, lamellae, linen, pick, purse, ridge, roll, shaggy, shieldB, spangen, topknot, trumpet, veiled } from './portraits-belisarius.js';
import { beads, earrings, flowing, hood, kandys, turban } from './portraits-cyrus.js';
import { frizz, strands } from './portrait-parts.js';

// 샤푸르 1세 편의 인물. 공 모양으로 묶어 올린 머리와 성벽 모양의 관, 부풀린 옆머리와 주름 띠는 나크시 로스탐과 비샤푸르의 돋을새김과 은화에서,
// 팔미라 사제의 원통 모자는 팔미라의 무덤 조각에서, 하트라 왕의 독수리 장식은 하트라의 조각에서 가져왔다. 얼굴은 모두 게임용 각색이다.

const pleat = (x, y) => (Math.floor(y + x * 0.4) % 4 === 0 ? -1.2 : 0.3);
const upright = (x) => (Math.floor(x) % 4 === 0 ? -1.1 : 0.3);

// 옆으로 부풀린 곱슬머리와 뒤로 날리는 두 가닥 주름 띠
const sides = (hair, band) => (p) => {
  for (const [dx, dy, len] of [[80, 30, 34], [74, 40, 30]]) p.paint(curve([[68, dy - 4], [dx + 4, dy - 10], [dx + 16, dy + 2], [dx + 14, dy + len], [dx + 4, dy + len - 4], [dx, dy + 8]]), band, { tone: 0.5, detail: pleat });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 26], [48 + side * 31, 28], [48 + side * 39, 44], [48 + side * 36, 62], [48 + side * 25, 66], [48 + side * 20, 46]]), hair, { tone: side < 0 ? 0.4 : 0, detail: frizz });
};
const pearlRow = (p, y, bow_ = 0) => { for (let x = 25; x <= 71; x += 4.6) p.paint(ellipse(x, y - Math.cos((x - 48) / 16) * bow_, 1.8, 1.9), INK.snow, { tone: 1 }); };
// 천으로 싼 공 모양 머리
const globe = (p, ink, y = -4, r = 13) => p.paint(ellipse(48, y, r, r * 0.92), ink, { tone: 0.6, detail: (x, yy) => (Math.abs((x - 48) * 0.9 + (yy - y) * 0.5) % 5 < 0.9 ? -1 : 0.3) }).paint(limb(48 - r * 0.5, y + r * 0.8, 1.8, 48 + r * 0.5, y + r * 0.8, 1.8), INK.bronze, { tone: 1 });
// 층계꼴 성가퀴 넷을 세운 왕관
const mural = (hair, silk, metal = INK.bronze) => (p) => {
  sides(hair, silk)(p); globe(p, silk, 8, 11);
  for (const x of [24, 40, 56, 72]) p.paint(shape([[x - 7, 28], [x - 7, 21], [x - 4, 21], [x - 4, 17], [x - 2, 17], [x - 2, 13], [x + 2, 13], [x + 2, 17], [x + 4, 17], [x + 4, 21], [x + 7, 21], [x + 7, 28]], { round: 0 }), metal, { tone: x < 48 ? 1 : 0.6 });
  p.paint(curve([[22, 34], [23, 26], [48, 22], [73, 26], [74, 34], [48, 30]]), metal, { tone: 0.8 }); pearlRow(p, 32, 4);
  p.paint(ellipse(48, 24, 3.2, 3.6), INK.rome, { tone: 1.2 });
};
// 공 모양 머리에 머리띠만 두른 임금
const korymbos = (hair, silk) => (p) => {
  sides(hair, silk)(p);
  p.paint(curve([[23, 36], [23, 25], [34, 17], [48, 15], [62, 17], [73, 25], [73, 36], [60, 30], [48, 28], [36, 30]]), hair, { tone: 0.4, detail: frizz }); globe(p, silk, 8, 10);
  p.paint(limb(23, 30, 2.8, 73, 30, 2.8), INK.bronze, { tone: 0.9 }); pearlRow(p, 30);
};
// 진주로 가장자리를 두르고 뿔무늬를 수놓은 파르티아 왕의 둥글고 높은 모자
const arsacid = (cloth, hair, mark = null) => (p) => {
  for (const side of [-1, 1]) for (let k = 0; k < 3; k += 1) p.paint(ellipse(48 + side * (24 + k * 3), 38 + k * 9, 7, 6.5), hair, { tone: 0.4 - k * 0.1, detail: frizz });
  p.paint(curve([[23, 34], [22, 12], [32, -2], [48, -7], [64, -2], [74, 12], [73, 34], [48, 29]]), cloth, { tone: 0.5, detail: upright });
  for (let k = 0; k <= 12; k += 1) { const a = Math.PI * (k / 12); p.paint(ellipse(48 - Math.cos(a) * 25, 20 - Math.sin(a) * 25, 2, 2), INK.snow, { tone: 1 }); }
  if (mark) p.paint(shape([[48, 2], [50.6, 9], [58, 9.4], [52, 14], [54.4, 21], [48, 17], [41.6, 21], [44, 14], [38, 9.4], [45.4, 9]], { round: 0 }), mark, { tone: 1.2 });
  p.paint(limb(23, 31, 3, 73, 31, 3), INK.bronze, { tone: 0.9 }); pearlRow(p, 31);
};
// 날개를 편 독수리를 붙인 하트라 왕의 관
const eagled = (hair, cloth) => (p) => {
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 27, 44, 9, 14), hair, { tone: 0.3, detail: frizz });
  p.paint(curve([[24, 34], [24, 14], [36, 2], [48, -1], [60, 2], [72, 14], [72, 34], [48, 29]]), cloth, { tone: 0.4, detail: pleat });
  for (const side of [-1, 1]) p.paint(curve([[48, 22], [48 + side * 10, 8], [48 + side * 20, 6], [48 + side * 18, 16], [48 + side * 9, 24]]), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.3) });
  p.paint(ellipse(48, 18, 4, 7), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 9, 3, 3), INK.bronze, { tone: 1.5 }).paint(limb(24, 31, 2.8, 72, 31, 2.8), INK.rome, { tone: 0.7 }); pearlRow(p, 31);
};
// 고깔처럼 높은 모자. 하트라와 스키타이의 높은 벼슬아치
const peaked = (cloth, trim, hair = INK.black) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 29, 38], [48 + side * 28, 58], [48 + side * 20, 56]]), hair, { tone: 0.2, detail: frizz });
  p.paint(curve([[24, 34], [26, 16], [38, 0], [54, -10], [60, -4], [68, 14], [72, 34], [48, 29]]), cloth, { tone: 0.5, detail: (x, y) => (Math.hypot((x % 9) - 4.5, (y % 9) - 4.5) < 1.5 ? 1.3 : 0) });
  p.paint(limb(24, 31, 3, 72, 31, 3), trim, { tone: 0.8 });
};
// 팔미라 사제의 원통 모자. wreath가 있으면 잎관을 두른다
const modius = (cloth, wreath = false, gem = INK.rome) => (p) => {
  p.paint(shape([[26, 32], [28, 6], [68, 6], [70, 32], [48, 29]], { round: 0.15 }), cloth, { tone: 0.6, detail: upright }).paint(ellipse(48, 6, 20, 4), cloth, { tone: 1.2 });
  if (wreath) { for (const side of [-1, 1]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * (5 + k * 4.4), 20 + k * 0.7, 3.8, 2.2, side * -24), INK.leaf, { tone: 0.8 }); p.paint(ellipse(48, 19, 4, 4.4), gem, { tone: 1 }); }
};
// 팔미라 사람의 수놓은 옷. 길게 늘어선 구슬 무늬 띠
const palmyrene = (cloth, trim = INK.bronze) => (p, team, skin) => {
  linen(cloth)(p, team, skin);
  p.paint(shape([[42, 80], [54, 80], [56, 104], [40, 104]], { round: 0 }), trim, { tone: 0.7 }); for (let y = 82; y < 102; y += 5) p.paint(ellipse(48, y, 3, 2), INK.rome, { tone: 1 });
  p.paint(curve([[4, 104], [10, 82], [28, 74], [38, 84], [26, 104]]), INK.palmyra, { tone: 0.4, detail: pleat }).paint(ellipse(33, 80, 4.4, 4.4), INK.bronze, { tone: 1 }).paint(ellipse(33, 80, 2, 2), INK.water, { tone: 1 });
};
// 로마 황제의 잎관과 햇살 관
const laurel = (hair) => (p) => { fringe(hair)(p); for (const side of [-1, 1]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * (4 + k * 5), 21 + k * k * 0.7, 5, 2.4, side * (20 + k * 12)), INK.bronze, { tone: 1 - k * 0.1 }); p.paint(ellipse(48, 20, 3, 3), INK.rome, { tone: 1 }); };
const radiate = (hair) => (p) => { fringe(hair)(p); for (const [x, y, tx] of [[27, 22, 18], [36, 16, 31], [48, 13, 48], [60, 16, 65], [69, 22, 78]]) p.paint(shape([[x - 4, y + 5], [tx, y - 19], [x + 4, y + 5]], { round: 0 }), INK.bronze, { tone: 1 }); p.paint(curve([[23, 32], [30, 21], [48, 16], [66, 21], [73, 32], [66, 28], [48, 23], [30, 28]]), INK.bronze, { tone: 0.9 }); };
// 넓은 자줏빛 단을 댄 토가
const toga = (stripe = INK.byzantium) => (p, team, skin) => { linen(INK.cream)(p, team, skin); p.paint(curve([[8, 104], [14, 84], [32, 74], [48, 84], [70, 104]]), INK.snow, { tone: 0.5, detail: pleat }).paint(limb(36, 77, 2.6, 66, 104, 2.6), stripe, { tone: 0.6 }); };
// 머리에 쓴 긴 베일과 이마띠
const lady = (cloth, hair, band = INK.bronze) => (p, team) => { flowing(hair, strands)(p, team); veils(cloth)(p, team); p.paint(limb(28, 27, 2, 68, 27, 2), band, { tone: 1 }); for (let x = 32; x < 68; x += 6) p.paint(ellipse(x, 30, 1.6, 2), INK.snow, { tone: 1 }); };
// 사제의 높고 둥근 모자와 가위 표시. 카르티르는 수염이 없는 얼굴로 새겨졌다
const priest = (cloth, mark) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 30], [48 + side * 31, 36], [48 + side * 35, 54], [48 + side * 24, 62], [48 + side * 21, 46]]), INK.black, { tone: 0.3, detail: frizz });
  p.paint(curve([[23, 34], [22, 10], [30, -4], [48, -8], [66, -4], [74, 10], [73, 34], [48, 30]]), cloth, { tone: 0.6, detail: (x, y) => (Math.abs(y - 31) < 2 ? -0.8 : 0) });
  p.paint(limb(50, 4, 1.6, 62, 20, 1.6), mark, { tone: 1 }).paint(limb(62, 4, 1.6, 50, 20, 1.6), mark, { tone: 1 }).paint(ellipse(49, 22, 2.8, 2.8), mark, { tone: 0.6 }).paint(ellipse(63, 22, 2.8, 2.8), mark, { tone: 0.6 });
  p.paint(limb(24, 31, 2.4, 72, 31, 2.4), INK.snow, { tone: 0.8 });
};
// 손에 든 것
const hammer = (p) => p.paint(limb(84, 30, 2, 78, 102, 2.2), INK.leather, { tone: 0.8 }).paint(shape([[70, 18], [98, 24], [96, 38], [68, 32]], { round: 0.2 }), INK.iron, { tone: 0.7 });
const fireBowl = (p) => { p.paint(curve([[70, 68], [98, 68], [94, 78], [86, 82], [84, 102], [80, 102], [79, 82], [73, 78]]), INK.bronze, { tone: 0.7 }); for (const [x, h] of [[77, 14], [84, 24], [91, 16]]) p.paint(curve([[x - 5, 69], [x - 4, 69 - h * 0.6], [x + 1, 69 - h], [x + 5, 69 - h * 0.5], [x + 5, 69]]), INK.dawn, { tone: 1.6 }); };
const goad = (p) => p.paint(limb(88, 10, 2, 80, 102, 2.2), INK.leather, { tone: 0.8 }).paint(curve([[88, 14], [78, 10], [74, 20], [78, 26], [79, 18], [86, 20]]), INK.iron, { tone: 0.8 }).paint(shape([[89, -6], [92, 8], [85, 8]], { round: 0 }), INK.steel, { tone: 1 });
const sling = (p) => p.paint(curve([[84, 0], [97, 10], [95, 34], [84, 50], [80, 48], [91, 32], [92, 12], [82, 4]]), INK.leather, { tone: 0.8 }).paint(ellipse(90, 24, 6, 7), INK.stone, { tone: 0.9 });
const eagleTop = (p) => { p.paint(limb(86, 28, 2, 82, 102, 2), INK.leather, { tone: 0.8 }); for (const side of [-1, 1]) p.paint(curve([[86, 24], [86 + side * 7, 10], [86 + side * 12, 2], [86 + side * 11, 18], [86 + side * 5, 27]]), INK.bronze, { tone: 1, detail: upright }); p.paint(ellipse(86, 17, 4, 8), INK.bronze, { tone: 1.3 }).paint(ellipse(86, 7, 3, 3), INK.bronze, { tone: 1.6 }).paint(limb(77, 29, 2, 95, 29, 2), INK.rome, { tone: 0.8 }); };
const scrollB = (p) => { p.paint(shape([[70, 70], [94, 66], [97, 96], [73, 100]], { round: 0.1 }), INK.cream, { tone: 0.9, detail: (x, y) => (Math.floor(y - x * -0.16) % 5 === 0 && x > 74 && x < 93 ? -2 : 0.2) }); for (const y of [70, 99]) p.paint(limb(69, y, 2.4, 97, y - 4, 2.4), INK.leather, { tone: 0.8 }); };
const painted = (p) => { p.paint(shape([[68, 68], [95, 62], [98, 94], [71, 100]], { round: 0.1 }), INK.cream, { tone: 0.9 }); p.paint(ellipse(82, 76, 6, 6), INK.bronze, { tone: 1.2 }).paint(ellipse(82, 77, 3, 4), INK.rome, { tone: 0.9 }); for (const [x, y, c] of [[75, 88, INK.leaf], [82, 90, INK.water], [90, 86, INK.byzantium]]) p.paint(ellipse(x, y, 3, 3.4), c, { tone: 0.9 }); };
const box = (p) => p.paint(shape([[68, 78], [97, 74], [98, 98], [70, 102]], { round: 0.1 }), INK.leather, { tone: 0.7 }).paint(limb(68, 84, 1.8, 98, 80, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(83, 84, 3, 3.6), INK.bronze, { tone: 1.3 });
const loom = (p) => { p.paint(ellipse(86, 78, 9, 14, 12), INK.byzantium, { tone: 0.5, detail: pleat }).paint(limb(84, 56, 1.8, 88, 100, 1.8), INK.leather, { tone: 0.9 }); };
const maskB = (p) => p.paint(curve([[70, 66], [96, 62], [98, 82], [87, 98], [74, 88]]), INK.cream, { tone: 0.8 }).paint(ellipse(78, 75, 3, 3.4), INK.black, { tone: 0.2 }).paint(ellipse(90, 73, 3, 3.4), INK.black, { tone: 0.2 }).paint(ellipse(85, 86, 6, 4, -10), INK.black, { tone: 0.2 });
const level = (p) => p.paint(limb(72, 98, 2.4, 84, 50, 2), INK.leather, { tone: 0.8 }).paint(limb(98, 96, 2.4, 84, 50, 2), INK.leather, { tone: 0.6 }).paint(limb(75, 82, 2, 95, 80, 2), INK.leather, { tone: 1 }).line(INK.cream, 3, 84, 52, 85, 88, 1).paint(ellipse(85, 91, 3, 4), INK.iron, { tone: 1 });

const P = { skin: INK.tan, hair: INK.black };
const Rm = { skin: INK.skin };

export const SHAPUR = {
  // ---- 사산
  shapur: person({ ...P, frame: [21, 75, 11], brow: 1, open: 5, thick: 3, nose: 14, beard: 8, lip: 6, under: spear, wear: both(cloak(INK.sasan, INK.bronze, lamellae(INK.bronze, INK.sasan)), jewels), hat: mural(INK.black, INK.sasan) }),
  ardashirKing: person({ ...P, frame: [22, 76, 12], brow: 1.4, open: 4, thick: 4, nose: 15, beard: 12, hair: INK.iron, lip: 7, wear: both(cloak(INK.rome, INK.bronze, caftan(INK.sasan)), jewels), hat: korymbos(INK.iron, INK.rome), over: wrinkles }),
  abursam: person({ ...P, frame: [19, 75, 8], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 15, hair: INK.snow, lip: 7, under: box, wear: caftan(INK.crown), hat: kulah({ cloth: INK.crown, hair: INK.snow, mark: INK.leaf }), over: wrinkles }),
  rakhshSpahbed: person({ ...P, frame: [23, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 6, lip: 7, under: sword, wear: lamellae(INK.iron, INK.rome), hat: spangen({ metal: INK.iron, band: INK.bronze, plume: INK.rome }) }),
  karenPeroz: person({ ...P, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 9, hair: INK.leather, lip: 8, under: spear, wear: lamellae(INK.steel, INK.leaf), hat: kulah({ cloth: INK.leaf, hair: INK.leather, mark: INK.rome }) }),
  surenSasan: person({ ...P, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 14, beard: 4, lip: 6, under: bow, wear: caftan(INK.water, INK.snow), hat: kulah({ cloth: INK.water, band: INK.snow, ball: INK.snow, hair: INK.black }) }),
  papakHazaruft: person({ ...P, frame: [24, 75, 15], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 7, lip: 8, under: shieldB(INK.sasan), wear: lamellae(INK.steel, INK.bronze), hat: veiled(INK.bronze, INK.sasan) }),
  perozAspbed: person({ ...P, frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 2, lip: 5, under: spear, wear: lamellae(INK.bronze, INK.rome), hat: spangen({ metal: INK.steel, band: INK.rome, plume: INK.bronze, cheeks: false }) }),
  andiganNarseh: person({ ...P, skin: INK.umber, frame: [19, 74, 9], brow: 1.2, open: 3, thick: 3, nose: 14, beard: 5, lip: 4, under: bow, wear: caftan(INK.adobe, INK.leaf), hat: kulah({ cloth: INK.adobe, band: INK.leaf, hair: INK.black }) }),
  vahunam: person({ ...P, frame: [20, 76, 9], brow: 0.2, open: 4, thick: 2, nose: 15, beard: 10, hair: INK.silver, lip: 5, under: scrollB, wear: caftan(INK.night, INK.silver), hat: kulah({ cloth: INK.night, band: INK.silver, hair: INK.silver }) }),
  kartir: person({ ...P, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 14, under: fireBowl, wear: both(linen(INK.snow), beads([INK.snow])), hat: priest(INK.cream, INK.rome) }),
  hormizdScribe: person({ ...P, frame: [18, 72, 8], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 12, chin: 6, lip: 2, under: quill, wear: caftan(INK.sand, INK.water), hat: kulah({ cloth: INK.sand, band: INK.water, hair: INK.black }) }),
  courtPhysician: person({ ...P, frame: [19, 74, 9], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: 9, hair: INK.iron, lip: 3, under: jar, wear: caftan(INK.leaf, INK.cream), hat: turban(INK.snow) }),
  elephantMaster: person({ ...P, skin: INK.umber, frame: [22, 73, 14], brow: 0.8, open: 5, thick: 3, mouth: 'shout', nose: 12, beard: 2, lip: 9, under: goad, wear: both(linen(INK.yellow), beads([INK.rome, INK.snow])), hat: turban(INK.rome) }),
  sapperMaster: person({ ...P, frame: [24, 74, 16], brow: 0.6, open: 3, thick: 5, nose: 12, beard: 7, hair: INK.leather, lip: 6, under: pick, wear: furs(INK.adobe, INK.leather), hat: knit(INK.leather, INK.adobe), over: scarred(56, 50) }),
  hormizdArdashir: person({ ...P, frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 4, under: sword, wear: cloak(INK.water, INK.bronze, lamellae(INK.steel)), hat: both(kulah({ cloth: INK.water, ball: INK.water, hair: INK.black, mark: INK.rome })) }),
  bahramGilan: person({ ...P, frame: [21, 74, 12], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 6, lip: 5, under: spear, wear: furs(INK.leaf, INK.hide), hat: kulah({ cloth: INK.leaf, ball: INK.bronze, hair: INK.black }) }),
  narsehSaka: person({ ...P, frame: [18, 72, 9], brow: 0.8, open: 5, thick: 2, nose: 13, lip: 2, under: bow, wear: caftan(INK.saka, INK.bronze), hat: kulah({ cloth: INK.saka, ball: INK.snow, hair: INK.black, mark: INK.water }) }),
  ardashirAdiabene: person({ ...P, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 10, hair: INK.iron, lip: 6, under: shieldB(INK.byzantium), wear: kandys(INK.byzantium, INK.cream), hat: peaked(INK.byzantium, INK.bronze, INK.iron) }),
  hamazasp: person({ frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 8, hair: INK.ginger, lip: 8, under: sword, wear: furs(INK.rome, INK.hide), hat: shaggy(INK.rome, INK.hide) }),
  // ---- 파르티아
  artabanus: person({ ...P, frame: [23, 76, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 13, hair: INK.leather, lip: 8, under: spear, wear: both(caftan(INK.parthia), jewels), hat: arsacid(INK.parthia, INK.leather, INK.bronze) }),
  dadbundad: person({ ...P, frame: [19, 74, 8], brow: 1.6, open: 4, thick: 2, mouth: 'frown', nose: 15, beard: 7, hair: INK.iron, lip: 3, under: scrollB, wear: caftan(INK.parthia, INK.snow), hat: arsacid(INK.night, INK.iron) }),
  // ---- 하트라
  sanatruq: person({ ...P, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, nose: 14, beard: 9, lip: 7, under: sword, wear: both(kandys(INK.hatra, INK.cream), jewels), hat: eagled(INK.black, INK.hatra) }),
  hatraBowman: person({ ...P, skin: INK.umber, frame: [20, 73, 10], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 4, lip: 5, under: bow, wear: caftan(INK.hatra, INK.leather), hat: peaked(INK.cream, INK.hatra) }),
  // ---- 길란과 화라즘
  gilanChief: person({ frame: [23, 75, 15], brow: 1.8, open: 4, thick: 5, mouth: 'shout', nose: 13, beard: 11, hair: INK.leather, lip: 9, under: javelins, wear: furs(INK.media, INK.hide), hat: shaggy(INK.media, INK.hide) }),
  daylamSpear: person({ ...P, frame: [21, 73, 12], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 4, hair: INK.hair, lip: 6, under: javelins, wear: linen(INK.leaf), hat: mopB(INK.hair, INK.media), over: scarred(33, 52) }),
  khwarazmKing: person({ ...P, frame: [22, 74, 13], brow: 1.2, open: 3, thick: 4, nose: 12, chin: 12, lip: 9, under: sword, wear: both(caftan(INK.saka), jewels), hat: arsacid(INK.saka, INK.black, INK.snow) }),
  steppeCaptain: person({ ...P, frame: [23, 73, 15], brow: 2, open: 2, thick: 4, mouth: 'smile', nose: 10, lip: 10, under: bow, wear: furs(INK.saka, INK.hide), hat: topknot(INK.black, INK.saka) }),
  // ---- 로마
  nisibisPrefect: person({ ...Rm, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 1, hair: INK.leather, lip: 2, under: sword, wear: cloak(INK.rome, null, lamellae(INK.steel)), hat: ridge({ metal: INK.steel, crest: INK.rome }) }),
  osrhoeneArcher: person({ ...P, frame: [19, 73, 9], brow: 1, open: 4, thick: 3, nose: 14, beard: 5, lip: 4, under: arrow, wear: kandys(INK.water, INK.cream), hat: peaked(INK.rome, INK.water) }),
  timesitheus: person({ ...Rm, frame: [20, 75, 10], brow: 0.6, open: 4, thick: 2, nose: 14, beard: 2, hair: INK.iron, lip: 1, under: scrollB, wear: cloak(INK.byzantium, INK.bronze, lamellae(INK.bronze)), hat: fringe(INK.iron), over: wrinkles }),
  danubeTribune: person({ skin: INK.pale, frame: [23, 74, 14], brow: 1.8, open: 3, thick: 4, mouth: 'shout', nose: 12, beard: 3, hair: INK.sand, lip: 4, under: shieldB(INK.rome), wear: lamellae(INK.iron, INK.rome), hat: ridge({ metal: INK.iron, crest: INK.leaf }) }),
  gordian3: person({ skin: INK.pale, frame: [19, 71, 10], brow: -0.4, open: 5, thick: 2, nose: 11, hair: INK.leather, wear: both(cloak(INK.byzantium, INK.bronze, lamellae(INK.bronze))), hat: radiate(INK.leather) }),
  gothCaptain: person({ skin: INK.pale, frame: [23, 75, 15], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 10, hair: INK.ginger, lip: 9, under: spear, wear: furs(INK.goth, INK.hide), hat: spangen({ metal: INK.iron, band: INK.leather, nasal: true }) }),
  syriaLegate: person({ ...Rm, frame: [22, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 14, hair: INK.silver, under: sword, wear: cloak(INK.pompey, INK.bronze, lamellae(INK.bronze)), hat: bald(INK.silver), over: wrinkles }),
  eagleBearer: person({ ...Rm, skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 4, hair: INK.hair, lip: 5, under: eagleTop, wear: lamellae(INK.iron, INK.cream), hat: hood(INK.lion, INK.bronze) }),
  antiochGuard: person({ ...P, frame: [22, 73, 14], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 5, lip: 6, under: shieldB(INK.water, INK.snow), wear: lamellae(INK.bronze, INK.water), hat: ridge({ metal: INK.bronze, crest: INK.water }) }),
  theatreWatch: person({ ...Rm, frame: [19, 72, 10], brow: 0.4, open: 5, thick: 2, mouth: 'shout', nose: 12, hair: INK.leather, lip: 1, under: trumpet, wear: lamellae(INK.leather, INK.rome), hat: ridge({ metal: INK.iron, trim: INK.rome }) }),
  duraCommander: person({ ...P, frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 6, hair: INK.iron, lip: 5, under: shieldB(INK.rome, INK.bronze), wear: lamellae(INK.steel, INK.rome), hat: ridge({ metal: INK.iron, crest: INK.rome }), over: scarred(56, 42) }),
  counterMiner: person({ ...P, frame: [24, 74, 16], brow: 1.4, open: 3, thick: 5, mouth: 'smile', nose: 12, beard: 3, hair: INK.hair, lip: 5, under: pick, wear: lamellae(INK.leather, INK.iron), hat: mopB(INK.hair, INK.sand) }),
  edessaPrefect: person({ ...Rm, frame: [20, 74, 10], brow: 1.2, open: 5, thick: 3, nose: 13, beard: 3, hair: INK.ginger, lip: 3, under: spear, wear: cloak(INK.leaf, INK.bronze, lamellae(INK.steel)), hat: ridge({ metal: INK.steel, crest: INK.leaf }) }),
  valerianEmperor: person({ ...Rm, frame: [24, 77, 15], brow: -0.6, open: 4, thick: 3, nose: 14, mouth: 'frown', hair: INK.silver, wear: both(cloak(INK.byzantium, INK.bronze, lamellae(INK.bronze))), hat: laurel(INK.silver), over: wrinkles }),
  successianus: person({ ...Rm, skin: INK.tan, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 2, hair: INK.hair, lip: 3, under: sword, wear: cloak(INK.black, INK.bronze, lamellae(INK.steel)), hat: ridge({ metal: INK.bronze, trim: INK.steel, crest: INK.byzantium }), over: scarred(32, 50) }),
  moorLancer: person({ skin: INK.mahogany, hair: INK.black, frame: [19, 73, 9], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 2, under: javelins, wear: linen(INK.cream), hat: both(mopB(INK.black, INK.leather), earrings()) }),
  demosthenesCaesarea: person({ ...P, frame: [21, 75, 11], brow: 1.8, open: 5, thick: 3, nose: 14, beard: 7, hair: INK.leather, lip: 5, under: sword, wear: cloak(INK.sea, INK.bronze, lamellae(INK.leather)), hat: fringe(INK.leather) }),
  tetrapylonGuard: person({ ...P, frame: [22, 73, 14], brow: 0.8, open: 3, thick: 4, mouth: 'shout', nose: 12, beard: 1, hair: INK.black, lip: 5, under: shieldB(INK.leaf, INK.cream), wear: lamellae(INK.iron, INK.leaf), hat: spangen({ metal: INK.steel, band: INK.leaf }) }),
  ballista: person({ ...Rm, frame: [21, 74, 12], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 2, hair: INK.black, lip: 4, under: banner(INK.rome), wear: cloak(INK.rome, INK.bronze, lamellae(INK.steel)), hat: ridge({ metal: INK.bronze, crest: INK.rome }) }),
  valerianFleet: person({ ...P, frame: [23, 74, 14], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: INK.sand, lip: 6, under: trumpet, wear: linen(INK.sea), hat: knit(INK.sea, INK.cream) }),
  philipArab: person({ ...P, frame: [23, 75, 14], brow: 0.8, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 0, lip: 2, under: purse, wear: cloak(INK.byzantium, INK.bronze), hat: laurel(INK.black) }),
  mareades: person({ ...P, frame: [20, 74, 9], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 6, hair: INK.leather, lip: 3, under: purse, wear: toga(INK.rome), hat: fringe(INK.leather) }),
  antiochActress: person({ skin: INK.pale, frame: [18, 71, 7], brow: 0.6, open: 6, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: INK.ginger, under: maskB, wear: linen(INK.saka), hat: both(roll(INK.rome, INK.ginger), earrings()) }),
  antiochWeaver: person({ skin: INK.tan, frame: [18, 72, 8], brow: -0.6, open: 5, thick: 1, nose: 12, lash: true, hair: INK.hair, under: loom, wear: linen(INK.sand), hat: lady(INK.cream, INK.hair, INK.leather) }),
  macrianus: person({ ...Rm, frame: [21, 76, 11], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 15, beard: 4, hair: INK.silver, lip: 3, under: scrollB, wear: toga(), hat: bald(INK.silver), over: wrinkles }),
  romanBuilder: person({ ...Rm, skin: INK.tan, frame: [21, 74, 12], brow: 0.2, open: 4, thick: 3, nose: 12, beard: 4, hair: INK.leather, lip: 3, under: level, wear: linen(INK.adobe), hat: mopB(INK.leather, INK.leather) }),
  // ---- 에메사와 팔미라
  sampsigeramus: person({ ...P, frame: [20, 76, 9], brow: 1.4, open: 5, thick: 3, nose: 15, beard: 13, hair: INK.iron, lip: 5, under: fireBowl, wear: both(kandys(INK.rome, INK.cream), jewels), hat: peaked(INK.snow, INK.bronze, INK.iron) }),
  emesaSlinger: person({ ...P, skin: INK.umber, frame: [20, 72, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, beard: 2, lip: 4, under: sling, wear: linen(INK.adobe), hat: desert(INK.sand, INK.rome) }),
  odaenathus: person({ ...P, frame: [21, 75, 12], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 6, lip: 6, under: sword, wear: both(palmyrene(INK.snow), jewels), hat: both(mopB(INK.black), modius(INK.palmyra, true, INK.bronze)) }),
  hairanPalmyra: person({ ...P, frame: [19, 72, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 13, lip: 2, under: bow, wear: palmyrene(INK.cream), hat: mopB(INK.black, INK.palmyra) }),
  zabdas: person({ ...P, skin: INK.umber, frame: [23, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 5, lip: 7, under: spear, wear: lamellae(INK.iron, INK.palmyra), hat: spangen({ metal: INK.bronze, band: INK.palmyra, plume: INK.palmyra }) }),
  palmyraEnvoy: person({ ...P, frame: [20, 74, 10], brow: -0.8, open: 5, thick: 2, mouth: 'smile', nose: 14, beard: 8, hair: INK.leather, lip: 4, under: box, wear: palmyrene(INK.sand), hat: modius(INK.cream) }),
  // ---- 이야기 속 사람
  rockCarver: person({ ...P, frame: [24, 75, 15], brow: 0.2, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 8, hair: INK.silver, lip: 7, under: hammer, wear: linen(INK.leather), hat: knit(INK.stone, INK.leather), over: wrinkles }),
  murdud: person({ ...P, frame: [18, 73, 8], brow: 0.2, open: 5, thick: 2, nose: 13, lash: true, wear: both(linen(INK.parthia), jewels), hat: both(lady(INK.snow, INK.black), earrings()) }),
  nadira: person({ skin: INK.pale, frame: [17, 71, 6], brow: 0.6, open: 6, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: INK.black, wear: both(linen(INK.hatra), jewels), hat: both(lady(INK.rome, INK.black), earrings()) }),
  maniProphet: person({ ...P, frame: [19, 75, 8], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 14, beard: 11, lip: 4, under: painted, wear: linen(INK.water), hat: both(flowing(INK.black), peaked(INK.snow, INK.leaf)) }),
  khoranzem: person({ skin: INK.pale, frame: [18, 72, 7], brow: 0.8, open: 5, thick: 1, nose: 12, lash: true, hair: INK.black, wear: both(linen(INK.sasan), jewels), hat: both(flowing(INK.black), korymbos(INK.black, INK.crown), earrings()) }),
  adurAnahid: person({ skin: INK.tan, frame: [17, 71, 7], brow: 0.4, open: 6, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: INK.hair, under: fireBowl, wear: both(linen(INK.snow), jewels), hat: both(flowing(INK.hair), banded(INK.hair, INK.bronze), earrings()) }),
  dinnerCaller: person({ ...P, frame: [25, 76, 17], brow: 0, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 8, under: jar, wear: caftan(INK.rome, INK.cream), hat: kulah({ cloth: INK.rome, band: INK.cream, hair: INK.black }) }),
};
