import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { braids, cap, deel, flaps, fleece, lamellar, scar, spike } from './portraits-mongol.js';
import { court, crescent, horns, kabuto, laced, monk, studded } from './portraits-joseon.js';
import { armor, features, fullBeard, furCoat, goatee, hairline, head, moustache, robe, scales, strands } from './portrait-parts.js';

// 이성계 편의 인물. 이마가 높고 귀가 크다는 이성계의 생김새(『태조실록』 총서) 말고는 모두 게임용 각색이다.

// ---- 모자와 투구

// 둥근 쇠투구. 목은 비늘 드림으로 가리고 꼭대기에 깃을 꽂는다.
export function helm(p, metal, plume, trim = INK.bronze) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 32], [48 + side * 31, 42], [48 + side * 32, 68], [48 + side * 21, 74], [48 + side * 22, 52]]), metal, { tone: side < 0 ? 0 : -0.4, detail: scales });
  p.paint(curve([[46, 6], [40, -4], [30, -6], [20, 0], [14, 12], [24, 8], [36, 8], [46, 12]]), plume, { tone: 0.5, detail: strands });
  p.paint(curve([[23, 35], [24, 20], [34, 9], [48, 5], [62, 9], [72, 20], [73, 35], [48, 32]], { round: 0.9 }), metal, { tone: 0.3, detail: (x) => (Math.floor(Math.abs(x - 48)) % 12 === 0 ? -1.1 : 0) });
  p.paint(limb(48, 8, 2, 48, 0, 1.6), trim, { tone: 0.9 }).paint(limb(21, 35, 3, 75, 35, 3), trim, { tone: 0.5 });
  p.paint(shape([[48, 18], [53, 27], [48, 34], [43, 27]], { round: 0.7 }), trim, { tone: 1 });
}

// 양옆으로 곧고 긴 날개가 뻗은 복두
export function bokdu(p) {
  hairline(p, 35);
  for (const side of [-1, 1]) p.paint(limb(48 + side * 20, 28, 2, 48 + side * 47, 25, 2.6), INK.black, { tone: 0.9 });
  p.paint(shape([[27, 14], [69, 14], [72, 34], [24, 34]], { round: 0.6 }), INK.black, { tone: 0.6 });
  p.paint(shape([[32, 0], [64, 0], [67, 17], [29, 17]], { round: 0.6 }), INK.black, { tone: 1 });
  p.line(INK.black, 4, 27, 32, 69, 32);
}

// 둥근 모자에 챙을 두르고 구슬 끈을 드리운 발립
export function brim(p, crown, bead = INK.bronze) {
  hairline(p, 35);
  p.paint(ellipse(48, 31, 36, 7), crown, { tone: 0.2 });
  p.paint(curve([[29, 29], [31, 12], [40, 4], [56, 4], [65, 12], [67, 29], [48, 31]]), crown, { tone: 0.6 });
  p.paint(limb(29, 26, 2.6, 67, 26, 2.6), bead, { tone: 0.6 }).paint(ellipse(48, 3, 3.6, 4), bead, { tone: 1 });
  for (let y = 38; y < 72; y += 6) for (const side of [-1, 1]) p.paint(ellipse(48 + side * (25 - (y - 38) * 0.08), y, 2, 2.2), bead, { tone: 0.8 });
}

// 이마에 동여맨 두건. 상투가 뒤로 솟는다.
export function wrapCap(p, cloth) {
  p.paint(ellipse(48, 8, 8, 8), cloth, { tone: 0.2 });
  p.paint(curve([[24, 38], [25, 22], [36, 12], [48, 10], [60, 12], [71, 22], [72, 38], [48, 30]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.4) % 8 === 0 ? -1.2 : 0.1) });
  p.paint(curve([[70, 30], [82, 34], [88, 48], [80, 46], [74, 42]]), cloth, { tone: 0.1 });
}

// 상투와 망건
export function topknot(p, hair = INK.hair) {
  hairline(p, 33, hair);
  p.paint(ellipse(48, 7, 7, 8), hair, { tone: 0.5 }).paint(limb(27, 30, 2.4, 69, 30, 2.4), INK.black, { tone: 0.8 });
}

const crown = (p) => {
  bokdu(p);
  p.paint(limb(28, 22, 2.2, 68, 22, 2.2), INK.bronze, { tone: 1 }).paint(ellipse(48, 9, 5, 6), INK.bronze, { tone: 1 }).paint(ellipse(48, 9, 2.4, 3), INK.rome, { tone: 1 });
};

// 머리 앞을 민 왜인의 상투
function shaved(p) {
  p.paint(curve([[25, 46], [24, 28], [32, 17], [36, 22], [33, 34], [29, 42]]), INK.hair, { tone: 0.5 }).paint(curve([[71, 46], [72, 28], [64, 17], [60, 22], [63, 34], [67, 42]]), INK.hair, { tone: 0.2 });
  p.paint(limb(48, 8, 3.4, 48, 20, 4), INK.hair, { tone: 0.5 }).paint(limb(44, 14, 1.6, 52, 14, 1.6), INK.cream);
}

// ---- 옷

const dragonRobe = (p, coat) => {
  robe(p, coat);
  p.paint(ellipse(48, 94, 14, 12), INK.bronze, { tone: 0.4, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 3 === 0 ? 1.4 : -0.6) });
};
const quiver = (p, tip = INK.cream) => {
  for (const [x, y] of [[74, 42], [81, 45], [88, 50]]) p.line(INK.leather, 3, x, y, x - 8, y + 36, 2).paint(ellipse(x, y, 3, 7, 14), tip, { tone: 0.5 });
};
const spear = (p, ink = INK.steel) => p.paint(limb(84, 14, 1.8, 80, 100, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, -4], [90, 8], [85, 20], [80, 8]], { round: 0.8 }), ink, { tone: 0.6 });

// ---- 얼굴 한 줄. 살갗, 얼굴 틀 [너비, 턱, 턱 너비], 눈썹 기울기, 눈 크기, 눈썹 굵기, 입, 코, 나머지
export function person({ skin = INK.skin, frame = [20, 73, 10], brow = 1, open = 4, thick = 2, mouth = 'calm', nose = 11, hair = INK.hair, beard = null, chin = null, lip = null, lash = false, under = null, wear, hat, over = null }) {
  return (p, team) => {
    under?.(p, team);
    wear(p, team);
    head(p, skin, { wide: frame[0], chin: frame[1], jaw: frame[2] });
    if (beard !== null) fullBeard(p, hair, beard);
    features(p, skin, { brow, open, thick, mouth, nose, lash });
    if (chin !== null) goatee(p, hair, chin);
    if (lip !== null) moustache(p, lip, hair);
    hat(p, team);
    over?.(p, team, skin);
  };
}

const plate = (metal) => (p, team) => armor(p, team, metal);
const nails = (coat, trim) => (p, team) => studded(p, coat ?? team, trim);
const office = (coat) => (p, team) => court(p, coat ?? team);
const fur = (coat) => (p, team) => furCoat(p, coat ?? team);
const deels = (coat, trim, collar) => (p, team) => deel(p, coat ?? team, trim, collar);
const scaled = (metal, collar) => (p, team) => lamellar(p, team, metal, collar);
const lace = (metal) => (p, team) => laced(p, team, metal);
const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
const hatted = (ink, bead) => (p, team) => brim(p, ink ?? team, bead);
const wrapped = (ink) => (p, team) => wrapCap(p, ink ?? team);
const capped = (ink, trim, knob) => (p, team) => cap(p, ink ?? team, trim, knob);
const flapped = (ink, trim) => (p, team) => flaps(p, ink ?? team, trim);
const spiked = (metal, plume, trim) => (p, team) => spike(p, metal, plume ?? team, trim);
const kabutos = (metal, front) => (p, team) => kabuto(p, team, metal, front);
const scarAt = (x, y) => (p, team, skin) => scar(p, skin, x, y);

export const lady = (p, team) => {
  p.paint(curve([[22, 48], [18, 26], [30, 10], [48, 4], [66, 10], [78, 26], [74, 48], [68, 36], [58, 26], [48, 23], [38, 26], [28, 36]]), INK.hair, { tone: 0.6, detail: strands });
  p.paint(ellipse(36, 5, 12, 8, -14), INK.hair, { tone: 0.8 }).paint(ellipse(61, 5, 12, 8, 14), INK.hair, { tone: 0.6 });
  p.paint(limb(24, 4, 1.8, 73, 2, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(48, 12, 4, 4), team, { tone: 1 }).paint(ellipse(74, 2, 3, 3), INK.rome, { tone: 0.8 });
};

export const GORYEO = {
  // 높은 이마와 큰 귀, 붉은 활과 흰 깃 화살
  yiseonggye: person({
    frame: [21, 75, 11], brow: 1.3, thick: 3, nose: 13, chin: 9, lip: 4,
    under(p) {
      quiver(p, INK.snow);
      p.paint(curve([[6, 30], [16, 38], [18, 60], [10, 82], [4, 88], [9, 74], [12, 58], [9, 44]]), INK.rome, { tone: 0.7 });
    },
    wear(p, team) {
      studded(p, team);
      p.paint(curve([[24, 77], [48, 84], [72, 77], [76, 85], [48, 94], [20, 85]]), INK.snow, { tone: 0.3, detail: fleece });
    },
    hat(p) {
      helm(p, INK.steel, INK.rome);
      for (const side of [-1, 1]) p.paint(curve([[48 + side * 7, 28], [48 + side * 14, 20], [48 + side * 22, 24], [48 + side * 14, 28]]), INK.bronze, { tone: 1 });
    },
  }),
  yijachun: person({ skin: INK.tan, brow: 0.6, nose: 12, beard: 6, hair: INK.silver, lip: 5, wear: fur(INK.leather), hat: hatted(INK.black, INK.leaf) }),
  yiwongye: person({ skin: INK.tan, frame: [22, 74, 14], brow: 2, thick: 4, beard: 2, lip: 2, wear: plate(INK.iron), hat: iron(INK.iron, INK.goryeo) }),
  jodon: person({ skin: INK.tan, frame: [21, 74, 12], brow: -0.2, open: 3, beard: 9, hair: INK.silver, lip: 5, under: (p) => spear(p), wear: nails(INK.leather, INK.iron), hat: wrapped(INK.goryeo) }),
  joinbyeok: person({ frame: [19, 71, 9], brow: 1.6, open: 5, mouth: 'smile', wear: nails(null, INK.steel), hat: iron(INK.steel, INK.cream) }),
  yuinu: person({ frame: [23, 75, 14], brow: -0.8, open: 3, mouth: 'frown', nose: 10, chin: 4, lip: 1, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.goryeo) }),
  yidalchung: person({ frame: [19, 73, 8], brow: -0.4, nose: 13, chin: 14, lip: 6, wear: office(INK.qin), hat: bokdu }),
  yiparasil: person({ frame: [20, 71, 11], brow: -1, open: 5, mouth: 'smile', nose: 9, wear: (p) => robe(p, INK.leaf), hat: wrapped(INK.black) }),
  jeonghwi: person({ skin: INK.tan, frame: [22, 74, 12], brow: -0.5, open: 5, mouth: 'frown', lip: 3, wear: plate(INK.iron), hat: hatted(INK.leather, INK.iron) }),
  anu: person({ frame: [21, 74, 11], brow: 1.8, thick: 3, beard: 5, lip: 4, wear: nails(INK.rome), hat: iron(INK.bronze, INK.rome) }),
  yibangsil: person({ skin: INK.tan, frame: [23, 75, 15], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 1, wear: plate(INK.steel), hat: iron(INK.iron, INK.cream, INK.steel), over: scarAt(30, 52) }),
  gimdeukbae: person({ frame: [19, 74, 8], brow: 0.2, nose: 13, chin: 10, hair: INK.silver, lip: 6, wear: office(), hat: bokdu }),
  // 흰 수염의 노장
  choiyeong: person({ skin: INK.tan, frame: [23, 76, 14], brow: 2.2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 12, hair: INK.snow, lip: 6, wear: nails(INK.black), hat: iron(INK.iron, INK.snow) }),
  hanbangsin: person({ frame: [21, 73, 12], brow: 0.4, chin: 7, lip: 3, wear: plate(INK.bronze), hat: hatted(INK.black, INK.bronze) }),
  gimgwi: person({ skin: INK.tan, frame: [19, 72, 9], brow: 1, open: 3, nose: 12, lip: 1, under: quiver, wear: nails(INK.leather), hat: wrapped(INK.qin) }),
  jeongmongju: person({ frame: [20, 74, 9], brow: 0.7, thick: 3, nose: 13, beard: 8, lip: 7, wear: office(INK.rome), hat: bokdu }),
  yiwongyeong: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1.4, chin: 3, lip: 2, under: (p) => quiver(p, INK.qi), wear: fur(INK.steppe), hat: capped(INK.steppe) }),
  jiyongsu: person({ frame: [20, 73, 10], brow: 0.8, thick: 3, beard: 3, lip: 5, under: (p) => quiver(p, INK.rome), wear: nails(), hat: iron(INK.iron, INK.leaf) }),
  yangbaegyeon: person({ frame: [19, 72, 9], brow: 1.6, open: 3, mouth: 'smile', lip: 0, wear: plate(INK.black), hat: iron(INK.bronze, INK.qi, INK.rome) }),
  hongingye: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.8, thick: 3, chin: 5, wear: nails(INK.qin), hat: iron(INK.iron, INK.qin) }),
  yihwa: person({ frame: [20, 72, 10], brow: 1.1, open: 5, thick: 3, nose: 12, lip: 1, wear: nails(INK.cream), hat: iron(INK.steel, INK.goryeo) }),
  cheomyeong: person({ skin: INK.tan, frame: [23, 76, 15], brow: 2, open: 3, thick: 4, mouth: 'frown', beard: 7, lip: 4, wear: scaled(INK.leather), hat: flapped(INK.steppe), over: scarAt(58, 54) }),
  hanbok: person({ frame: [18, 73, 8], brow: -0.8, open: 4, nose: 12, chin: 12, lip: 7, wear: (p) => robe(p, INK.stone), hat: wrapped(INK.cream) }),
  // 상복을 벗고 따라나선 여진 장수
  yijiran: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1.5, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 3, under(p) { quiver(p, INK.bronze); braids(p, INK.goryeo); }, wear: fur(INK.jurchen), hat: capped(INK.goryeo, INK.hide) }),
  yibanggwa: person({ frame: [20, 71, 10], brow: 0.4, open: 5, thick: 3, nose: 11, wear: nails(null, INK.cream), hat: iron(INK.iron, INK.bronze) }),
  byeonanyeol: person({ frame: [22, 74, 12], brow: 1.5, open: 4, mouth: 'shout', beard: 0, lip: 3, wear: scaled(INK.steel), hat: spiked(INK.steel, INK.goryeo) }),
  sinjo: person({ skin: INK.tan, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, wear: (p) => monk(p, INK.bamboo), hat: () => {} }),
  ryumansu: person({ frame: [21, 73, 12], brow: 2, thick: 4, lip: 4, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.black) }),
  baegeukryeom: person({ frame: [21, 75, 11], brow: -0.3, open: 3, thick: 3, nose: 12, beard: 10, hair: INK.silver, lip: 4, wear: nails(INK.stone), hat: iron(INK.steel, INK.silver) }),
  yidaejung: person({ skin: INK.tan, frame: [21, 72, 13], brow: 1.7, open: 5, beard: 0, under: (p) => spear(p, INK.bronze), wear: plate(INK.leather), hat: wrapped(INK.rome) }),
  gimsahun: person({ skin: INK.umber, frame: [22, 74, 14], brow: 2.3, thick: 4, mouth: 'shout', nose: 10, wear: plate(INK.iron), hat: (p) => topknot(p) }),
  hwanghuiseok: person({ frame: [20, 72, 11], brow: -0.4, open: 4, chin: 2, lip: 2, under: (p) => quiver(p, INK.leaf), wear: nails(INK.leaf), hat: hatted(INK.black, INK.rome) }),
  joyeonggyu: person({ skin: INK.tan, frame: [23, 75, 15], brow: 2.6, open: 3, thick: 4, mouth: 'frown', nose: 10, beard: 3, wear: nails(INK.black, INK.steel), hat: (p) => topknot(p) }),
  goyeo: person({ skin: INK.tan, frame: [19, 71, 9], brow: 1.2, open: 5, mouth: 'smile', nose: 10, under: (p) => quiver(p, INK.goryeo), wear: nails(INK.leather), hat: wrapped(INK.leaf) }),
  anjonggeom: person({ frame: [21, 73, 12], brow: 1.4, thick: 3, chin: 6, lip: 1, under: (p) => spear(p), wear: plate(INK.steel), hat: hatted(INK.iron, INK.rome) }),
  simdeokbu: person({ skin: INK.tan, frame: [22, 75, 12], brow: 1, thick: 3, nose: 12, beard: 8, lip: 4, wear: nails(INK.qin, INK.steel), hat: iron(INK.iron, INK.rome) }),
  jominsu: person({ frame: [23, 74, 14], brow: -1.2, open: 4, thick: 3, mouth: 'frown', nose: 11, beard: 4, lip: 3, wear: plate(INK.bronze), hat: iron(INK.steel, INK.qin) }),
  nameun: person({ frame: [18, 71, 8], brow: 1.3, open: 5, mouth: 'smile', nose: 12, chin: 3, wear: office(INK.leaf), hat: bokdu }),
  // ---- 맞선 사람들
  jososaeng: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1.8, open: 3, mouth: 'frown', nose: 13, chin: 8, wear: scaled(INK.iron), hat: capped() }),
  takdogyeong: person({ frame: [21, 72, 12], brow: -0.6, open: 5, lip: 5, under: quiver, wear: deels(INK.steppe), hat: hatted(INK.leather, INK.bronze) }),
  bakui: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, thick: 4, mouth: 'shout', beard: 1, wear: nails(INK.leather, INK.iron), hat: iron(INK.iron, INK.royal) }),
  wangwonsu: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.9, thick: 3, mouth: 'frown', chin: 8, lip: 3, wear: plate(INK.iron), hat: wrapped() }),
  saryu: person({ frame: [23, 76, 14], brow: 2, open: 3, thick: 4, nose: 12, beard: 11, lip: 6, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.redturban) }),
  gwanseonsaeng: person({ frame: [18, 74, 8], brow: 0.9, open: 3, nose: 14, chin: 16, lip: 8, wear: (p) => robe(p, INK.black), hat: wrapped() }),
  padurban: person({ skin: INK.umber, frame: [23, 75, 15], brow: 2.6, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 4, under: (p) => spear(p), wear: plate(INK.leather), hat: wrapped(), over: scarAt(30, 38) }),
  nayeon: person({ skin: INK.tan, brow: 1.6, nose: 13, chin: 5, lip: 4, under: (p) => braids(p), wear: deels(null, INK.bronze, INK.hide), hat: capped(INK.leather, INK.hide) }),
  baeganbohwa: person({ skin: INK.tan, frame: [21, 72, 12], brow: 0.8, open: 5, mouth: 'smile', lip: 7, under(p) { quiver(p); braids(p, INK.leaf); }, wear: fur(), hat: flapped(INK.leaf, INK.hide) }),
  nagachu: person({ skin: INK.tan, frame: [23, 76, 13], brow: 1.7, thick: 4, nose: 13, beard: 9, lip: 7, under: (p) => braids(p, INK.bronze), wear: scaled(INK.bronze, INK.hide), hat: spiked(INK.bronze, INK.rome) }),
  redplume: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2.4, open: 5, thick: 4, mouth: 'shout', beard: 3, wear: scaled(INK.iron, INK.rome), hat: spiked(INK.iron, INK.rome, INK.leather) }),
  silverOne: person({ frame: [20, 73, 10], brow: 1.4, open: 3, thick: 3, nose: 13, lip: 5, wear: scaled(INK.steel, INK.snow), hat: spiked(INK.steel, INK.snow, INK.snow) }),
  // 투구와 목가리개, 턱까지 덮은 갑옷 (총서). 눈만 보인다.
  maskOne: person({
    skin: INK.tan, frame: [21, 74, 12], brow: 2, open: 4, thick: 3, wear: scaled(INK.black, INK.leather), hat: spiked(INK.black, INK.yuan, INK.leather),
    over: (p) => p.paint(curve([[25, 55], [48, 51], [71, 55], [70, 74], [58, 86], [38, 86], [26, 74]]), INK.iron, { tone: 0.3, detail: scales }),
  }),
  choiyu: person({ frame: [21, 74, 11], brow: 2, open: 3, mouth: 'smile', nose: 13, chin: 7, lip: 6, wear: deels(INK.rome, INK.bronze), hat: hatted(INK.black, INK.cream) }),
  samseon: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, open: 5, thick: 4, mouth: 'shout', beard: 2, under: (p) => braids(p, INK.jurchen), wear: fur(), hat: flapped(INK.rome) }),
  samgae: person({ skin: INK.tan, frame: [20, 72, 10], brow: 1.8, open: 4, thick: 3, mouth: 'smile', lip: 4, under(p) { quiver(p, INK.jurchen); braids(p, INK.cream); }, wear: fur(INK.leather), hat: flapped(INK.jurchen, INK.hide) }),
  jomu: person({ skin: INK.umber, frame: [23, 75, 14], brow: 2, open: 4, thick: 4, nose: 12, beard: 5, lip: 3, wear: scaled(INK.iron, INK.hide), hat: spiked(INK.iron, INK.cream) }),
  goanwi: person({ skin: INK.tan, frame: [23, 75, 14], brow: -0.7, open: 5, mouth: 'frown', lip: 8, wear: scaled(INK.leather), hat: flapped(INK.yuan) }),
  gimbaegan: person({ frame: [21, 74, 11], brow: 0.5, open: 3, nose: 13, beard: 7, hair: INK.silver, lip: 5, wear: deels(INK.stone, INK.bronze, INK.hide), hat: hatted(INK.yuan, INK.bronze) }),
  giseinti: person({ frame: [19, 72, 9], brow: 2.1, open: 4, mouth: 'frown', nose: 12, lip: 2, wear: scaled(INK.bronze, INK.snow), hat: spiked(INK.bronze, INK.yuan, INK.snow) }),
  jirisanCaptain: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.3, thick: 4, mouth: 'shout', beard: 0, wear: lace(INK.iron), hat: shaved }),
  haejuChief: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.6, open: 3, thick: 3, lip: 3, chin: 3, wear: lace(), hat: kabutos(INK.black, horns) }),
  haepungChief: person({ frame: [21, 74, 11], brow: 2, open: 4, mouth: 'frown', nose: 12, chin: 6, wear: lace(INK.leather), hat: kabutos(INK.iron, crescent) }),
  ungbongSpearman: person({ skin: INK.umber, frame: [22, 74, 14], brow: 2.5, open: 5, thick: 4, mouth: 'shout', nose: 10, under: (p) => spear(p), wear: lace(INK.leather), hat: wrapped() }),
  // 열대여섯 살의 장수. 얼굴까지 가린 구리 투구를 썼다. (총서)
  ajibaldo: person({
    frame: [19, 70, 8], brow: 1.4, open: 5, thick: 2, nose: 9, wear: lace(INK.bronze), hat: kabutos(INK.bronze, horns),
    over: (p) => p.paint(curve([[27, 53], [40, 56], [48, 52], [56, 56], [69, 53], [66, 68], [56, 78], [40, 78], [30, 68]]), INK.bronze, { tone: 0.5 }).dot(INK.black, 0, 40, 66, 16, 2).line(INK.bronze, 4, 34, 60, 40, 62).line(INK.bronze, 4, 62, 60, 56, 62),
  }),
  togdongChief: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.2, open: 3, thick: 4, nose: 12, beard: 4, lip: 5, wear: lace(INK.iron), hat: kabutos(INK.leather, (p) => p.paint(ellipse(48, 20, 9, 9), INK.dawn, { tone: 1.6 })) }),
  // 두꺼운 갑옷 세 벌에 붉은 갈색 털옷을 껴입었다. (총서)
  hobaldo: person({ skin: INK.umber, frame: [24, 76, 16], brow: 2.2, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 6, lip: 6, under: (p) => braids(p, INK.bronze), wear(p) { armor(p, INK.leather, INK.iron); furCoat(p, INK.ginger); }, hat: (p) => spike(p, INK.iron, INK.jurchen, INK.leather) }),
  jeongseungga: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.7, thick: 3, beard: 2, lip: 2, wear: nails(INK.royal, INK.steel), hat: iron(INK.iron, INK.black) }),
  ansu: person({ frame: [22, 74, 13], brow: 0.8, open: 5, mouth: 'frown', chin: 5, lip: 4, wear: plate(INK.iron), hat: iron(INK.bronze, INK.royal, INK.steel) }),
  // ---- 이야기에만 나오는 사람들
  gongmin: person({ frame: [19, 73, 9], brow: -0.6, nose: 13, chin: 8, lip: 5, wear: (p) => dragonRobe(p, INK.rome), hat: crown }),
  uwang: person({ frame: [19, 70, 9], brow: 1.6, open: 5, mouth: 'frown', nose: 10, wear: (p, team) => dragonRobe(p, team), hat: crown }),
  gongyang: person({ frame: [21, 73, 11], brow: -1.2, open: 4, mouth: 'frown', nose: 12, chin: 9, lip: 4, wear: (p) => dragonRobe(p, INK.qi), hat: crown }),
  hwangsang: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1, mouth: 'smile', nose: 12, lip: 6, under: (p) => quiver(p, INK.rome), wear: deels(INK.leaf, INK.bronze), hat: hatted(INK.leather, INK.rome) }),
  yibangwon: person({ frame: [19, 72, 9], brow: 2, open: 4, thick: 3, nose: 13, chin: 2, lip: 0, wear: office(INK.black), hat: hatted(INK.black, INK.steel) }),
  jeongdojeon: person({ frame: [21, 74, 11], brow: 1.5, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 6, lip: 6, wear: office(INK.qi), hat: bokdu }),
  jojun: person({ frame: [20, 74, 9], brow: 0.3, open: 4, nose: 13, chin: 11, lip: 3, wear: office(INK.goryeo), hat: hatted(INK.black, INK.cream) }),
  gangssi: person({ frame: [18, 71, 8], brow: 0.7, open: 4, mouth: 'calm', nose: 11, lash: true, wear(p) { robe(p, INK.qi); p.paint(curve([[24, 76], [48, 86], [72, 76], [76, 84], [48, 96], [20, 84]]), INK.rome, { tone: 0.5 }); }, hat: lady }),
};
