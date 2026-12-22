import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, features, furCoat, goatee, hairline, head, moustache, robe, strands, tuft, warHelmet } from './portrait-parts.js';

// 유방 편과 항우 편에 늘린 전투의 적장. 한왕 신의 큰 키(『사기』 한신노관열전) 말고는 생김새가 모두 게임용 각색이다.

export const HAT = {
  helmet(p, team, metal) { p.paint(curve([[43, 12], [35, 2], [48, -5], [61, 2], [53, 12]]), team, { tone: 0.4, detail: strands }); warHelmet(p, team, metal); },
  // 꿩 깃을 꽂은 투구
  pheasant(p, team, metal) {
    for (const x of [35, 61]) p.paint(curve([[x, 14], [x + (x - 48) * 0.7, -4], [x + (x - 48) * 1.5, -6], [x + (x - 48) * 0.9, 4]]), INK.leather, { tone: 0.9, detail: strands });
    warHelmet(p, team, metal);
  },
  // 쇠못을 박은 가죽 모자
  leather(p, team) {
    p.paint(curve([[25, 35], [28, 14], [48, 5], [68, 14], [71, 35], [48, 30]]), INK.leather, { tone: 0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -1 : 0) });
    for (const x of [33, 43, 53, 63]) p.paint(ellipse(x, 29, 1.8, 1.8), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(48, 5, 5, 4), team, { tone: 0.5 });
  },
  // 상투를 틀고 이마에 띠를 두른 머리
  band(p, team, metal, hair) { p.paint(ellipse(48, 9, 8, 8), hair, { tone: 0.5, detail: strands }); hairline(p, 34, hair); p.paint(limb(27, 31, 3.8, 69, 31, 3.8), team, { tone: 0.5 }); },
  // 네모난 관
  square(p, team, metal, hair) { hairline(p, 33, hair); p.paint(shape([[33, 25], [31, 5], [65, 5], [63, 25]], { round: 0.6 }), INK.black, { tone: 0.7 }); p.paint(limb(29, 26, 2.6, 67, 26, 2.6), team, { tone: 0.8 }); },
  // 머리를 싸맨 두건
  wrap(p, team) { p.paint(curve([[25, 36], [27, 16], [48, 6], [69, 16], [71, 36], [48, 29]]), team, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.6 + y) % 9 === 0 ? -1 : 0) }).paint(curve([[69, 28], [84, 32], [88, 48], [80, 44], [68, 36]]), team, { tone: 0 }); },
  // 털모자
  fur(p, team) {
    p.paint(curve([[27, 26], [32, 8], [48, 1], [64, 8], [69, 26]]), team, { tone: 0.3 });
    p.paint(curve([[20, 37], [22, 24], [48, 18], [74, 24], [76, 37], [48, 32]]), INK.hide, { tone: 0.5, detail: (x, y) => (tuft(x, y) ? -1 : 0.4) });
  },
};

const EXTRA = {
  scar(p, skin) { p.line(skin, 0, 60, 49, 66, 59, 2).line(skin, 4, 62, 49, 68, 59); },
  wrinkles(p, skin) { p.line(skin, 1, 41, 36, 55, 36); for (const x of [34, 55]) p.line(skin, 1, x, 54, x + 7, 55); },
  spear(p) { p.paint(limb(12, 18, 2.4, 22, 100, 2.4), INK.leather, { tone: 0.6 }).paint(shape([[10, 0], [17, 14], [12, 22], [6, 14]], { round: 0.6 }), INK.steel); },
  bow(p) { p.paint(curve([[80, 8], [94, 26], [90, 54], [94, 80], [82, 98], [87, 76], [84, 54], [88, 28]]), INK.leather, { tone: 0.6 }); },
  sword(p) { p.paint(limb(84, 26, 3, 80, 74, 3), INK.steel, { tone: 0.6 }).paint(limb(74, 73, 2.4, 87, 75, 2.4), INK.bronze, { tone: 0.6 }); },
};

function make({ body = 'armor', metal = INK.iron, skin = INK.skin, hair = INK.hair, hat = 'helmet', beard, drop = 4, face, look, extra = [], behind = [] }) {
  return (p, team) => {
    for (const name of behind) EXTRA[name](p, skin);
    if (body === 'armor') armor(p, team, metal);
    if (body === 'robe') robe(p, team);
    if (body === 'fur') furCoat(p, team);
    head(p, skin, { wide: 20, chin: 73, jaw: 11, ...face });
    if (beard === 'full') p.paint(curve([[29, 55], [32, 68], [40, 80], [48, 85], [56, 80], [64, 68], [67, 55], [59, 64], [48, 66], [37, 64]]), hair, { tone: 0.5, detail: strands });
    if (beard === 'goat') goatee(p, hair, 4);
    features(p, skin, { brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 11, ...look });
    if (drop !== null) moustache(p, drop, hair);
    HAT[hat](p, team, metal, hair);
    for (const name of extra) EXTRA[name](p, skin);
  };
}

export const CHUHAN = {
  simayiQin: make({ metal: INK.black, face: { wide: 21, jaw: 12 }, hat: 'leather', drop: 6 }),
  yongchi: make({ metal: INK.leather, skin: INK.tan, face: { wide: 21, jaw: 13 }, hat: 'band', look: { brow: 2.4, open: 3, mouth: 'smile' }, drop: 2, extra: ['scar'] }),
  // 거야의 늪에서 물고기를 잡고 도둑질하던 사람
  pengyue: make({ body: 'fur', skin: INK.tan, face: { wide: 21, chin: 74, jaw: 12 }, hat: 'wrap', beard: 'full', look: { brow: 1, open: 4, mouth: 'smile' }, behind: ['spear'] }),
  yangxiong: make({ metal: INK.black, hat: 'pheasant', beard: 'goat', look: { brow: 1.6 } }),
  luyi: make({ body: 'robe', skin: INK.pale, hat: 'square', beard: 'goat', drop: 7, look: { brow: 0.4, thick: 2 } }),
  zhangping: make({ metal: INK.iron, skin: INK.tan, hat: 'leather', beard: 'goat', look: { brow: 1.8, thick: 4 }, behind: ['spear'] }),
  caojiu: make({ metal: INK.bronze, face: { wide: 22, jaw: 14 }, hat: 'helmet', drop: 1, look: { brow: 2.8, mouth: 'shout', thick: 4 } }),
  simaxin: make({ body: 'robe', skin: INK.pale, hat: 'square', drop: 5, look: { brow: -0.4, open: 3, thick: 2 }, extra: ['wrinkles', 'sword'] }),
  zangtu: make({ metal: INK.bronze, skin: INK.tan, hat: 'fur', beard: 'full', look: { brow: 1.8, thick: 4 } }),
  liji: make({ metal: INK.leather, skin: INK.pale, hat: 'band', drop: 1, look: { brow: -0.6, open: 4, thick: 2 } }),
  hanwangxin: make({ metal: INK.iron, face: { wide: 21, chin: 77, jaw: 13 }, hat: 'pheasant', beard: 'full', look: { brow: 1.2, open: 4, nose: 13 } }),
  wangxi: make({ metal: INK.hide, skin: INK.tan, hat: 'fur', drop: 7, look: { brow: 2, open: 3 }, behind: ['spear'] }),
  zhaoli: make({ metal: INK.leather, hat: 'wrap', drop: 3, face: { wide: 22, jaw: 13 }, look: { brow: 2.2, mouth: 'shout' } }),
  chenxi: make({ body: 'fur', hat: 'pheasant', metal: INK.bronze, beard: 'goat', look: { brow: 1, open: 3, mouth: 'smile' }, extra: ['sword'] }),
  hanCaptain: make({ metal: INK.leather, hat: 'helmet', drop: 2, look: { brow: 0.6, open: 4, mouth: 'shout' } }),
  // 말 잘 타고 활 잘 쏘기로 이름난 북쪽의 누번 사람
  loufan: make({ body: 'fur', skin: INK.tan, face: { wide: 20, jaw: 10 }, hat: 'fur', drop: 5, look: { brow: 1.6, open: 2 }, behind: ['bow'] }),
  lumatong: make({ metal: INK.iron, hat: 'leather', drop: 3, look: { brow: -0.4, open: 4, thick: 2 } }),
  wangyi: make({ metal: INK.black, skin: INK.pale, hat: 'band', drop: null, look: { brow: 1.4, open: 4, mouth: 'shout' }, behind: ['spear'] }),
};
