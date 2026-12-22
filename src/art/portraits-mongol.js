import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, features, fullBeard, furCoat, goatee, hairline, head, moustache, robe, scales, strands, tuft, warHelmet } from './portrait-parts.js';

// 칭기즈 칸 편의 인물. 칭기즈 칸(『몽달비록』)과 야율초재(『원사』)의 긴 수염 말고는 생김새가 거의 모두 게임용 각색이다.

export const fleece = (x, y) => (tuft(x, y) ? -1.2 : 0.5);

// 귀 옆으로 둥글게 말아 묶은 머리
export function braids(p, tie = INK.rome) {
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 20, 38], [48 + side * 29, 44], [48 + side * 31, 60], [48 + side * 27, 72], [48 + side * 21, 68], [48 + side * 23, 54]]), INK.hair, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => (Math.floor(y + side * x * 0.5) % 6 < 1 ? -1.2 : 0.2) });
    p.paint(limb(48 + side * 22, 70, 2.2, 48 + side * 28, 71, 2.2), tie, { tone: 0.7 });
  }
}

// 오른쪽으로 여미는 몽골 옷
export function deel(p, team, trim = INK.bronze, collar = null) {
  p.paint(curve([[2, 104], [6, 84], [22, 75], [40, 71], [56, 71], [74, 75], [90, 84], [94, 104]]), team, { detail: (x) => (Math.floor(x) % 14 === 0 ? -0.8 : 0) });
  p.paint(limb(40, 74, 2.6, 66, 88, 2.6), trim, { tone: 0.5 }).paint(limb(66, 88, 2.6, 72, 104, 2.6), trim, { tone: 0.3 });
  if (collar) p.paint(curve([[24, 76], [48, 83], [72, 76], [77, 84], [48, 95], [19, 84]]), collar, { tone: 0.5, detail: fleece });
  else p.paint(limb(37, 73, 3.4, 59, 73, 3.4), trim, { tone: 0.6 });
}

// 가죽끈으로 엮은 미늘 갑옷에 털깃을 두른다.
export function lamellar(p, team, metal, collar = INK.hide) {
  armor(p, team, metal);
  p.paint(curve([[24, 77], [48, 82], [72, 77], [76, 85], [48, 92], [20, 85]]), collar, { tone: 0.5, detail: fleece });
}

// 털을 두른 뾰족 모자
export function cap(p, crown, fur = INK.hide, knob = INK.rome) {
  p.paint(curve([[25, 32], [31, 13], [44, 1], [52, 1], [65, 13], [71, 32], [48, 28]], { round: 0.8 }), crown, { tone: 0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 11 === 0 ? -1 : 0) });
  p.paint(curve([[18, 39], [20, 26], [34, 20], [62, 20], [76, 26], [78, 39], [48, 34]]), fur, { tone: 0.5, detail: fleece });
  p.paint(ellipse(48, 1, 4.4, 4), knob, { tone: 0.8 });
}

// 귀 덮개까지 늘어뜨린 큰 털모자
export function flaps(p, crown, fur = INK.leather) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 28], [48 + side * 31, 34], [48 + side * 34, 58], [48 + side * 27, 70], [48 + side * 22, 58]]), fur, { tone: side < 0 ? 0.4 : 0, detail: fleece });
  p.paint(curve([[25, 30], [29, 12], [48, 5], [67, 12], [71, 30], [48, 28]]), crown, { tone: 0.4 });
  p.paint(curve([[20, 38], [23, 22], [36, 17], [60, 17], [73, 22], [76, 38], [48, 33]]), fur, { tone: 0.6, detail: fleece });
}

// 말총을 단 뾰족 투구
export function spike(p, metal, plume, fur = INK.hide) {
  p.paint(curve([[47, -4], [32, -6], [16, 4], [9, 24], [16, 32], [23, 18], [34, 8], [48, 6]]), plume, { tone: 0.3, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 32], [48 + side * 30, 44], [48 + side * 28, 66], [48 + side * 18, 68], [48 + side * 20, 50]]), metal, { tone: side < 0 ? 0 : -0.4, detail: scales });
  p.paint(shape([[23, 34], [30, 15], [45, 1], [51, 1], [66, 15], [73, 34]], { round: 0.8 }), metal, { tone: 0.3, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -1.2 : 0) });
  p.paint(limb(48, 3, 2, 48, -5, 1.4), INK.bronze, { tone: 0.9 });
  p.paint(limb(22, 34, 5, 74, 34, 5), fur, { tone: 0.5, detail: fleece });
}

// 이마에 묶은 띠
export function bandana(p, team, hair = INK.hair) {
  hairline(p, 34, hair);
  p.paint(limb(25, 31, 3.6, 71, 31, 3.6), team, { tone: 0.6 }).paint(ellipse(48, 31, 3.6, 3.8), INK.bronze, { tone: 0.8 });
}

// 혼인한 부인이 쓰는 높은 모자
export function boqta(p, team, bead = INK.cream) {
  hairline(p, 36);
  p.paint(shape([[39, 26], [36, 4], [32, -8], [64, -8], [60, 4], [57, 26]], { round: 0.5 }), team, { tone: 0.5, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 4 === 0 ? 1.2 : 0) });
  p.paint(curve([[24, 34], [28, 22], [48, 17], [68, 22], [72, 34], [48, 28]]), INK.rome, { tone: 0.5 });
  p.paint(limb(37, 9, 1.8, 59, 9, 1.8), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 20, 4, 4), INK.bronze, { tone: 1 });
  for (const side of [-1, 1]) for (let y = 36; y < 72; y += 5) p.paint(ellipse(48 + side * (24 + (y - 36) * 0.06), y, 2.2, 2.4), y % 2 ? bead : INK.rome, { tone: 0.8 });
}

function turban(p, cloth, jewel, spikeTop = false) {
  if (spikeTop) p.paint(shape([[34, 14], [48, -8], [62, 14]], { round: 0.8 }), INK.bronze, { tone: 0.6 });
  p.paint(curve([[21, 36], [20, 20], [32, 8], [48, 4], [64, 8], [76, 20], [75, 36], [62, 38], [48, 32], [34, 38]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.5) % 7 === 0 ? -1.3 : 0.1) });
  p.paint(ellipse(48, 22, 5, 6), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 22, 2.8, 3.6), jewel, { tone: 0.9 });
}

export const scar = (p, ink, x, y) => p.line(ink, 0, x, y, x + 6, y + 9).line(ink, 4, x + 1, y, x + 7, y + 9);

export const MONGOL = {
  // 몸집이 크고 이마가 넓고 수염이 길다. (『몽달비록』)
  genghis(p, team) {
    lamellar(p, team, INK.bronze, INK.snow);
    braids(p);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 16);
    features(p, INK.tan, { brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 8);
    p.paint(shape([[23, 32], [30, 13], [45, 0], [51, 0], [66, 13], [73, 32]], { round: 0.8 }), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -1.2 : 0) });
    p.paint(limb(48, 2, 2.2, 48, -6, 1.4), INK.bronze, { tone: 1 }).paint(ellipse(48, 18, 5, 6), INK.rome, { tone: 0.8 });
    p.paint(limb(21, 33, 5.4, 75, 33, 5.4), INK.snow, { tone: 0.4, detail: fleece });
  },
  // 눈에 불이 있던 소년
  temujin(p, team) {
    deel(p, INK.stone, INK.leather, INK.leather);
    head(p, INK.skin, { wide: 20, chin: 70, jaw: 8 });
    features(p, INK.skin, { brow: 1.2, open: 6, thick: 2, mouth: 'calm', nose: 9 });
    braids(p, team);
    p.paint(curve([[27, 42], [27, 26], [36, 15], [48, 11], [60, 15], [69, 26], [69, 42], [62, 31], [48, 28], [34, 31]]), INK.skin, { tone: 0.2, edge: false });
    p.paint(curve([[38, 18], [48, 13], [58, 18], [56, 32], [50, 37], [44, 35], [40, 30]]), INK.hair, { tone: 0.5, detail: strands });
  },
  hoelun(p, team) {
    deel(p, INK.qin, INK.bronze);
    head(p, INK.skin, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.skin, { brow: 0.8, open: 4, thick: 2, mouth: 'frown', nose: 11, lash: true });
    boqta(p, team, INK.leaf);
    for (const x of [31, 60]) p.line(INK.silver, 3, x, 36, x + 4, 32, 2);
  },
  borte(p, team) {
    deel(p, team, INK.rome, INK.black);
    head(p, INK.pale, { wide: 19, chin: 71, jaw: 8 });
    features(p, INK.pale, { brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true });
    boqta(p, INK.rome);
  },
  // 아버지의 유언을 들은 늙은 벗
  munglig(p, team) {
    deel(p, INK.leather, team);
    head(p, INK.tan, { wide: 20, chin: 73, jaw: 10 });
    goatee(p, INK.silver, 13);
    features(p, INK.tan, { brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 7, INK.silver);
    cap(p, team, INK.leather);
  },
  sorkhan(p, team) {
    deel(p, INK.bamboo, INK.leather);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 11 });
    fullBeard(p, INK.silver, -2);
    features(p, INK.tan, { brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 11 });
    moustache(p, 4, INK.silver);
    flaps(p, team, INK.sand);
  },
  ogedei(p, team) {
    deel(p, team, INK.bronze, INK.sand);
    braids(p, INK.bronze);
    head(p, INK.skin, { wide: 22, chin: 73, jaw: 12 });
    features(p, INK.skin, { brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 11 });
    goatee(p, INK.hair, 2);
    moustache(p, 2);
    cap(p, INK.cream, INK.sand);
  },
  // 칭기즈 칸의 맏아들
  jochi(p, team) {
    lamellar(p, team, INK.steel, INK.stone);
    braids(p, INK.sea);
    head(p, INK.tan, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.tan, { brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 3);
    cap(p, INK.sea, INK.stone, INK.bronze);
  },
  chagatai(p, team) {
    lamellar(p, team, INK.bronze, INK.black);
    braids(p, INK.bronze);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: 3, open: 4, thick: 4, mouth: 'frown', nose: 11 });
    moustache(p, 5);
    goatee(p, INK.hair, 6);
    spike(p, INK.bronze, INK.black, INK.black);
  },
  // 타타르의 진영에서 금고리를 코에 달고 있던 아이
  shigi(p, team) {
    deel(p, INK.sea, INK.bronze, INK.black);
    braids(p, team);
    head(p, INK.pale, { wide: 19, chin: 72, jaw: 9 });
    features(p, INK.pale, { brow: 0.2, open: 4, thick: 2, mouth: 'calm', nose: 12 });
    moustache(p, 1);
    goatee(p, INK.hair, 3);
    flaps(p, team, INK.black);
  },
  boorchu(p, team) {
    lamellar(p, team, INK.iron, INK.leather);
    braids(p, team);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 11 });
    features(p, INK.skin, { brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 11 });
    moustache(p, 3);
    spike(p, INK.iron, team, INK.leather);
  },
  // 힘껏 당기면 구백 걸음을 쏘았다는 아우
  khasar(p, team) {
    p.paint(curve([[80, 18], [90, 34], [92, 56], [86, 78], [78, 96], [83, 76], [86, 56], [84, 36]]), INK.bronze, { tone: 0.6 });
    lamellar(p, team, INK.leather, INK.ginger);
    braids(p, INK.bronze);
    head(p, INK.tan, { wide: 24, chin: 76, jaw: 16 });
    fullBeard(p, INK.hair, -3);
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 4, mouth: 'shout', nose: 11 });
    cap(p, team, INK.ginger);
  },
  belgutei(p, team) {
    lamellar(p, INK.leaf, INK.iron, INK.sand);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: 0.4, open: 4, thick: 4, mouth: 'frown', nose: 11 });
    bandana(p, team);
    braids(p, INK.leaf);
    scar(p, INK.tan, 31, 50);
  },
  // 대장장이의 아들
  jelme(p, team) {
    deel(p, INK.leather, team, INK.black);
    p.paint(limb(18, 80, 3.4, 60, 104, 3.4), INK.cream, { tone: 0.6 });
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 12 });
    fullBeard(p, INK.hair, -5);
    features(p, INK.tan, { brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12 });
    moustache(p, 2);
    braids(p, INK.leather);
    bandana(p, INK.cream);
  },
  // 안다이자 맞수
  jamukha(p, team) {
    lamellar(p, team, INK.black, INK.black);
    braids(p, INK.bronze);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 10 });
    features(p, INK.skin, { brow: 2.2, open: 4, thick: 2, mouth: 'smile', nose: 13 });
    goatee(p, INK.hair, 7);
    moustache(p, 4);
    spike(p, INK.black, team, INK.black);
  },
  // 모닥불 계책을 낸 장수
  dodai(p, team) {
    deel(p, team, INK.dawn);
    p.paint(limb(84, 96, 3, 82, 58, 3.6), INK.leather, { tone: 0.6 }).paint(curve([[75, 58], [74, 46], [81, 34], [88, 46], [89, 58]]), INK.dawn, { tone: 1.4 });
    head(p, INK.skin, { wide: 19, chin: 73, jaw: 8 });
    features(p, INK.skin, { brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    goatee(p, INK.hair, 11);
    moustache(p, 6);
    cap(p, INK.leather, INK.silver, team);
  },
  khubilai(p, team) {
    lamellar(p, team, INK.steel, INK.black);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 16 });
    fullBeard(p, INK.hair, 3);
    features(p, INK.tan, { brow: 2.4, open: 3, thick: 4, mouth: 'frown', nose: 11 });
    moustache(p, 4);
    spike(p, INK.steel, INK.black, INK.black);
  },
  subutai(p, team) {
    lamellar(p, team, INK.black, INK.hide);
    braids(p, INK.cream);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 12 });
    features(p, INK.skin, { brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    goatee(p, INK.hair, 3);
    moustache(p, 5);
    spike(p, INK.black, INK.cream);
  },
  jurchedei(p, team) {
    lamellar(p, INK.rome, INK.iron, INK.hide);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 13 });
    fullBeard(p, INK.silver, 1);
    features(p, INK.tan, { brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 3, INK.silver);
    spike(p, INK.iron, INK.rome, INK.sand);
  },
  // 앞장서겠다고 나선 망구드의 우두머리
  huildar(p, team) {
    lamellar(p, team, INK.leather, INK.sand);
    head(p, INK.skin, { wide: 21, chin: 73, jaw: 13 });
    features(p, INK.skin, { brow: 2.2, open: 6, thick: 3, mouth: 'shout', nose: 10 });
    moustache(p, 0);
    braids(p, INK.rome);
    bandana(p, INK.rome);
    p.line(INK.leather, 3, 14, 30, 24, 74, 2).paint(ellipse(14, 28, 3, 7, -12), INK.cream, { tone: 0.6 });
  },
  mukhali(p, team) {
    lamellar(p, INK.bronze, INK.steel, INK.snow);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 11 });
    fullBeard(p, INK.hair, 6);
    features(p, INK.tan, { brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 6);
    spike(p, INK.steel, INK.rome, INK.snow);
    p.paint(ellipse(48, 20, 5, 5), team, { tone: 0.9 });
  },
  // 화살촉이라는 이름을 받은 사람
  jebe(p, team) {
    for (const [x, y] of [[78, 30], [85, 34], [91, 41]]) p.line(INK.leather, 3, x, y, x - 8, y + 40, 2).paint(ellipse(x, y, 3, 7, 14), INK.rome, { tone: 0.7 });
    lamellar(p, team, INK.leather, INK.black);
    head(p, INK.tan, { wide: 19, chin: 73, jaw: 9 });
    features(p, INK.tan, { brow: 2.6, open: 4, thick: 3, mouth: 'smile', nose: 12 });
    moustache(p, 0);
    braids(p, team);
    bandana(p, team);
  },
  borokhul(p, team) {
    deel(p, INK.leaf, INK.cream, INK.sand);
    head(p, INK.pale, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.pale, { brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 10 });
    braids(p, INK.leaf);
    flaps(p, team, INK.sand);
  },
  chilaun(p, team) {
    lamellar(p, team, INK.iron, INK.cream);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 12 });
    features(p, INK.skin, { brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 11 });
    goatee(p, INK.hair, 0);
    flaps(p, INK.rome, INK.cream);
  },
  tolui(p, team) {
    lamellar(p, team, INK.bronze, INK.black);
    braids(p, INK.rome);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.skin, { brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 11 });
    moustache(p, -1);
    spike(p, INK.bronze, team, INK.black);
  },
  // 서쪽에서 온 발주나의 벗
  jafar(p, team) {
    robe(p, INK.leaf);
    p.paint(limb(28, 80, 3.4, 68, 80, 3.4), team, { tone: 0.6 });
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 10 });
    fullBeard(p, INK.hair, 10);
    features(p, INK.tan, { brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 14 });
    moustache(p, 4);
    turban(p, INK.cream, team);
  },
  // 키가 여덟 자에 수염이 아름다웠다. (『원사』)
  chucai(p, team) {
    robe(p, INK.qi);
    p.paint(limb(28, 78, 3.4, 68, 78, 3.4), team, { tone: 0.6 });
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 8 });
    fullBeard(p, INK.hair, 24);
    features(p, INK.pale, { brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 13 });
    moustache(p, 12);
    hairline(p, 35);
    p.paint(shape([[29, 28], [32, 4], [64, 4], [67, 28]], { round: 0.5 }), INK.black, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? 1 : 0) }).paint(limb(26, 28, 3, 70, 28, 3), INK.black, { tone: 0.6 }).paint(ellipse(48, 27, 3.8, 4), INK.leaf, { tone: 1 });
  },
  tokhtoa(p, team) {
    furCoat(p, team);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 15 });
    fullBeard(p, INK.hair, 5);
    features(p, INK.tan, { brow: 2.6, open: 4, thick: 4, mouth: 'shout', nose: 10 });
    moustache(p, 5);
    flaps(p, INK.leather, INK.black);
  },
  auchu(p, team) {
    lamellar(p, team, INK.leather, INK.leather);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: 3, open: 5, thick: 4, mouth: 'frown', nose: 11 });
    moustache(p, 8);
    p.paint(curve([[26, 42], [26, 26], [35, 15], [48, 11], [61, 15], [70, 26], [70, 42], [62, 31], [48, 28], [34, 31]]), INK.tan, { tone: 0.2, edge: false });
    p.paint(curve([[41, 16], [48, 12], [55, 16], [53, 28], [48, 31], [43, 28]]), INK.hair, { tone: 0.5 });
    braids(p, team);
    scar(p, INK.tan, 60, 50);
  },
  // 옹 칸의 아들
  senggum(p, team) {
    deel(p, INK.qin, INK.bronze, INK.black);
    braids(p, INK.bronze);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.pale, { brow: 2.4, open: 3, thick: 2, mouth: 'frown', nose: 12 });
    moustache(p, -1);
    cap(p, team, INK.black, INK.bronze);
  },
  khadagji(p, team) {
    lamellar(p, team, INK.iron, INK.leather);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 16 });
    features(p, INK.tan, { brow: 2.8, open: 4, thick: 5, mouth: 'shout', nose: 10 });
    fullBeard(p, INK.hair, -6);
    spike(p, INK.iron, INK.black, INK.leather);
    scar(p, INK.tan, 31, 50);
  },
  // 케레이트의 늙은 칸
  toghril(p, team) {
    deel(p, INK.bronze, INK.rome, INK.black);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 11 });
    fullBeard(p, INK.silver, 12);
    features(p, INK.skin, { brow: -0.8, open: 3, thick: 2, mouth: 'frown', nose: 13 });
    moustache(p, 8, INK.silver);
    cap(p, INK.rome, INK.black, INK.bronze);
    p.paint(limb(48, 7, 1.6, 48, 18, 1.6), INK.bronze, { tone: 1 }).paint(limb(43, 11, 1.6, 53, 11, 1.6), INK.bronze, { tone: 1 });
    p.dot(team, 3, 46, 88, 5, 5);
  },
  hadagh(p, team) {
    lamellar(p, INK.leaf, INK.steel, INK.leather);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 14 });
    fullBeard(p, INK.hair, 0);
    features(p, INK.tan, { brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 12 });
    moustache(p, 2);
    spike(p, INK.steel, team, INK.leather);
  },
  // 산꼭대기로 물러난 나이만의 칸
  tayang(p, team) {
    deel(p, INK.leaf, INK.bronze, INK.snow);
    head(p, INK.pale, { wide: 24, chin: 75, jaw: 15 });
    features(p, INK.pale, { brow: -1.4, open: 6, thick: 2, mouth: 'frown', nose: 11 });
    goatee(p, INK.hair, 4);
    moustache(p, 6);
    cap(p, INK.leaf, INK.snow, INK.bronze);
    p.paint(ellipse(48, 14, 5, 6), team, { tone: 0.9 });
  },
  khorisubechi(p, team) {
    lamellar(p, team, INK.bronze, INK.black);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    fullBeard(p, INK.silver, 4);
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 4, mouth: 'shout', nose: 12 });
    moustache(p, 4, INK.silver);
    spike(p, INK.bronze, INK.black, INK.black);
  },
  // 거용관을 지키던, 이름이 전하지 않는 장수
  jinGeneral(p, team) {
    armor(p, INK.rome, INK.bronze);
    head(p, INK.skin, { wide: 22, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 7);
    features(p, INK.skin, { brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 5);
    p.paint(curve([[47, 6], [40, -4], [48, -10], [56, -4], [49, 6]]), INK.rome, { tone: 0.6 });
    warHelmet(p, team, INK.iron);
    p.paint(curve([[36, 34], [40, 22], [48, 14], [56, 22], [60, 34], [48, 30]]), team, { tone: 0.9 });
  },
  // 강으로 뛰어든 호라즘의 왕자
  jalal(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 11 });
    fullBeard(p, INK.hair, 1);
    features(p, INK.tan, { brow: 2.4, open: 5, thick: 4, mouth: 'smile', nose: 14 });
    moustache(p, 0);
    p.dot(INK.tan, 0, 52, 53, 2, 2);
    turban(p, INK.cream, INK.rome, true);
  },
  melik(p, team) {
    armor(p, INK.leaf, INK.leather);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 14 });
    fullBeard(p, INK.ginger, 6);
    features(p, INK.tan, { brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13 });
    moustache(p, 4, INK.ginger);
    turban(p, team, INK.leaf);
  },
  // 늘린 전투의 적장
  megujin(p, team) {
    furCoat(p, team);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 6);
    features(p, INK.tan, { brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 7);
    cap(p, INK.leather, INK.stone, INK.bronze);
    for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 62, 3, 3.6), INK.bronze, { tone: 1 });
  },
  sachabeki(p, team) {
    lamellar(p, team, INK.iron, INK.hide);
    head(p, INK.tan, { wide: 24, chin: 75, jaw: 16 });
    features(p, INK.tan, { brow: 2.6, open: 4, thick: 5, mouth: 'smile', nose: 11 });
    moustache(p, 2);
    braids(p, INK.leaf);
    bandana(p, team);
  },
  khodun(p, team) {
    lamellar(p, INK.stone, INK.iron, INK.black);
    head(p, INK.tan, { wide: 20, chin: 75, jaw: 10 });
    features(p, INK.tan, { brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 14 });
    moustache(p, 10);
    goatee(p, INK.hair, 7);
    flaps(p, team, INK.black);
  },
  tatarChief(p, team) {
    deel(p, team, INK.bronze, INK.hide);
    head(p, INK.tan, { wide: 23, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 11 });
    moustache(p, 6);
    p.line(INK.rome, 3, 29, 56, 36, 58, 2).line(INK.rome, 3, 60, 58, 67, 56, 2);
    cap(p, INK.rome, INK.leather, INK.cream);
  },
  buyirukKhan(p, team) {
    deel(p, INK.qi, INK.bronze, INK.snow);
    head(p, INK.skin, { wide: 22, chin: 76, jaw: 12 });
    fullBeard(p, INK.stone, 10);
    features(p, INK.skin, { brow: 0.4, open: 4, thick: 3, mouth: 'frown', nose: 13 });
    moustache(p, 8, INK.stone);
    cap(p, team, INK.snow, INK.bronze);
  },
  kokseu(p, team) {
    lamellar(p, team, INK.steel, INK.snow);
    head(p, INK.tan, { wide: 21, chin: 75, jaw: 12 });
    features(p, INK.tan, { brow: 2.2, open: 3, thick: 4, mouth: 'calm', nose: 13 });
    moustache(p, 8, INK.silver);
    goatee(p, INK.silver, 10);
    scar(p, INK.tan, 32, 50);
    spike(p, INK.steel, INK.snow, INK.snow);
  },
  kuchlug(p, team) {
    lamellar(p, INK.leaf, INK.bronze, INK.hide);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    features(p, INK.skin, { brow: 2.6, open: 5, thick: 3, mouth: 'smile', nose: 12 });
    moustache(p, 0);
    braids(p, INK.bronze);
    spike(p, INK.bronze, team, INK.leather);
  },
  // 서하의 장수
  weiming(p, team) {
    armor(p, INK.cream, INK.steel);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 12 });
    fullBeard(p, INK.hair, 2);
    features(p, INK.skin, { brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13 });
    moustache(p, 6);
    p.paint(shape([[26, 34], [30, 14], [40, 2], [56, 2], [66, 14], [70, 34], [48, 29]], { round: 0.5 }), INK.bronze, { tone: 0.6, detail: (x, y) => ((Math.floor(x / 5) + Math.floor(y / 5)) % 2 ? 0.8 : -0.4) });
    p.paint(limb(25, 34, 3.4, 71, 34, 3.4), team, { tone: 0.6 }).paint(ellipse(48, 22, 4, 5), INK.rome, { tone: 0.9 });
  },
  ashagambu(p, team) {
    furCoat(p, INK.bronze);
    head(p, INK.tan, { wide: 24, chin: 76, jaw: 16 });
    features(p, INK.tan, { brow: 3, open: 5, thick: 5, mouth: 'shout', nose: 11 });
    fullBeard(p, INK.ginger, 4);
    features(p, INK.tan, { brow: 3, open: 5, thick: 5, mouth: 'shout', nose: 11 });
    for (const side of [-1, 1]) p.paint(ellipse(48 + side * 25, 63, 4, 4.6), INK.bronze, { tone: 1 });
    p.paint(limb(25, 34, 3.6, 71, 34, 3.6), team, { tone: 0.7 });
    p.paint(ellipse(28, 26, 6, 9, 20), INK.hair, { tone: 0.5 }).paint(ellipse(68, 26, 6, 9, -20), INK.hair, { tone: 0.3 });
  },
  jiujin(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 23, chin: 75, jaw: 14 });
    fullBeard(p, INK.hair, 13);
    features(p, INK.skin, { brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 9);
    p.paint(curve([[43, 10], [38, -6], [48, -12], [58, -6], [53, 10]]), INK.bronze, { tone: 0.6, detail: strands });
    warHelmet(p, INK.rome, INK.bronze);
  },
  husha(p, team) {
    armor(p, INK.sea, INK.iron);
    head(p, INK.pale, { wide: 20, chin: 72, jaw: 9 });
    features(p, INK.pale, { brow: -1.2, open: 6, thick: 2, mouth: 'shout', nose: 11 });
    moustache(p, 4);
    goatee(p, INK.hair, 3);
    warHelmet(p, team, INK.stone);
  },
  gaoqi(p, team) {
    armor(p, team, INK.black);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    features(p, INK.tan, { brow: 2.6, open: 3, thick: 4, mouth: 'smile', nose: 13 });
    moustache(p, 7);
    goatee(p, INK.hair, 9);
    p.paint(curve([[47, 6], [40, -6], [48, -12], [58, -6], [49, 6]]), INK.snow, { tone: 0.6, detail: strands });
    warHelmet(p, INK.black, INK.steel);
  },
  // 호라즘의 장수
  inalchuq(p, team) {
    armor(p, INK.rome, INK.bronze);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 13 });
    fullBeard(p, INK.hair, 9);
    features(p, INK.tan, { brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 15 });
    moustache(p, 6);
    for (const y of [80, 86]) p.paint(limb(34, y, 2, 62, y, 2), INK.bronze, { tone: 1 });
    turban(p, team, INK.sea);
  },
  kokKhan(p, team) {
    lamellar(p, INK.sea, INK.steel, INK.black);
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 11 });
    features(p, INK.tan, { brow: 2.4, open: 4, thick: 3, mouth: 'frown', nose: 12 });
    moustache(p, 9);
    braids(p, INK.sea);
    spike(p, INK.steel, INK.sea, INK.black);
    p.paint(ellipse(48, 24, 4, 4), team, { tone: 0.9 });
  },
  alpKhan(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 23, chin: 76, jaw: 15 });
    fullBeard(p, INK.hair, 4);
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 5, mouth: 'shout', nose: 13 });
    moustache(p, 3);
    turban(p, INK.sand, INK.sea, true);
  },
  fortLord(p, team) {
    robe(p, INK.stone);
    p.paint(limb(30, 78, 3.4, 66, 78, 3.4), team, { tone: 0.6 });
    head(p, INK.tan, { wide: 20, chin: 74, jaw: 10 });
    fullBeard(p, INK.silver, 12);
    features(p, INK.tan, { brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 15 });
    moustache(p, 6, INK.silver);
    turban(p, INK.cream, INK.leaf);
  },
  // 이름 없는 궁기병
  soldierHorsearcher(p, team) {
    for (const [x, y] of [[77, 38], [84, 42], [90, 48]]) p.line(INK.leather, 3, x, y, x - 8, y + 34, 2).paint(ellipse(x, y, 3, 7, 14), INK.cream);
    deel(p, team, INK.leather);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.tan, { brow: 0.8, open: 3, thick: 3, mouth: 'calm', nose: 10 });
    flaps(p, team, INK.leather);
  },
};
