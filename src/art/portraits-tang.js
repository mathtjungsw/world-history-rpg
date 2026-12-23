import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { HAT } from './portraits-chuhan.js';
import { helm, lady, person, topknot } from './portraits-goryeo.js';
import { braids, deel, flaps, lamellar, scar, spike } from './portraits-mongol.js';
import { armor, furCoat, hairline, robe, strands } from './portrait-parts.js';

// 이세민 편의 인물. 이세민의 말린 수염과 큰 화살(『유양잡조』), 설인귀의 흰옷(『구당서』) 말고는
// 거의 모두 게임용 각색이다.

// ---- 모자와 투구

// 당나라 사람이 두루 쓴 복두. 검은 천으로 머리를 싸고 끝을 뒤로 늘어뜨린다.
export function putou(p, cloth = INK.black, band = null) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 28], [48 + side * 32, 32], [48 + side * 37, 46], [48 + side * 34, 62], [48 + side * 29, 50], [48 + side * 24, 38]]), cloth, { tone: side < 0 ? 0.4 : 0 });
  hairline(p, 35);
  p.paint(curve([[25, 32], [27, 17], [37, 11], [59, 11], [69, 17], [71, 32], [48, 27]]), cloth, { tone: 0.8 });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 9, 7, 11, 9), cloth, { tone: side < 0 ? 1.1 : 0.7 });
  p.line(cloth, 0, 48, 2, 48, 14, 1);
  if (band) p.paint(limb(26, 29, 2.2, 70, 29, 2.2), band, { tone: 0.8 });
}
// 투구 옆으로 넓게 뻗은 귀 덮개와 꼭대기의 술. 당나라 명광개의 투구를 본떴다.
export function wingHelm(p, metal, plume, trim = INK.bronze) {
  p.paint(curve([[45, 4], [40, -4], [48, -9], [56, -4], [51, 4]]), plume, { tone: 0.7, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 38, 20], [48 + side * 40, 32], [48 + side * 31, 44], [48 + side * 29, 64], [48 + side * 22, 62], [48 + side * 21, 46]]), metal, { tone: side < 0 ? 0.1 : -0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.1 : 0.1) });
  p.paint(ellipse(48, 31, 25, 25), metal, { clip: (x, y) => y < 33, tone: 0.4, detail: (x) => (Math.abs(x - 48) < 1.2 ? -1.4 : 0.1) });
  p.paint(limb(24, 33, 3.2, 72, 33, 3.2), trim, { tone: 0.7 }).paint(shape([[48, 16], [54, 25], [48, 33], [42, 25]], { round: 0.6 }), trim, { tone: 1 });
}
// 고구려 사람의 절풍. 고깔에 새 깃을 꽂는다.
function feathered(p, cloth, plume = INK.snow, trim = INK.bronze) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 20], [48 + side * 22, 2], [48 + side * 32, -8], [48 + side * 31, 4], [48 + side * 22, 24]]), plume, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1 : 0.2) });
  hairline(p, 35);
  p.paint(curve([[27, 31], [33, 14], [44, 0], [52, 0], [63, 14], [69, 31], [48, 26]]), cloth, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1 ? -1.4 : 0.1) });
  p.paint(limb(27, 30, 2.6, 69, 30, 2.6), trim, { tone: 0.7 });
}
// 세로로 긴 쇳조각을 이은 고구려 장수의 투구
export function strapHelm(p, metal, plume) {
  p.paint(limb(48, 6, 2, 48, -4, 1.6), INK.bronze, { tone: 0.9 }).paint(curve([[48, -6], [58, -9], [70, -3], [76, 10], [66, 4], [56, 0], [48, 1]]), plume, { tone: 0.6, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 34], [48 + side * 29, 48], [48 + side * 25, 68], [48 + side * 16, 72], [48 + side * 20, 52], [48 + side * 18, 36]]), metal, { tone: side < 0 ? 0 : -0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[23, 36], [25, 18], [38, 6], [58, 6], [71, 18], [73, 36], [48, 32]]), metal, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.3 : 0.2) }).paint(limb(23, 35, 2.8, 73, 35, 2.8), INK.bronze, { tone: 0.6 });
}
// 황제의 통천관
function sky(p) {
  hairline(p, 34);
  p.paint(shape([[29, 26], [29, 4], [40, -6], [60, -6], [67, 4], [67, 26]], { round: 0.6 }), INK.black, { tone: 0.8, detail: (x) => (Math.floor(x) % 7 < 2 ? 2.2 : 0) });
  p.paint(limb(27, 26, 3, 69, 26, 3), INK.bronze, { tone: 0.8 }).paint(limb(19, 16, 1.6, 77, 16, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(48, 14, 4.4, 6), INK.bronze, { tone: 1 }).paint(ellipse(48, 14, 2.2, 3), INK.rome, { tone: 0.9 });
}
const plate = (metal) => (p, team) => armor(p, team, metal);
// 가슴에 둥근 거울 쇠를 단 명광개
export const mirror = (metal, disc = INK.steel) => (p, team) => { armor(p, team, metal); for (const x of [35, 61]) p.paint(ellipse(x, 92, 9, 8), disc, { tone: 0.8 }).paint(ellipse(x, 92, 5, 4.4), disc, { tone: 1.6 }); p.paint(limb(48, 80, 2, 48, 100, 2), team, { tone: 0.3 }); };
const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
// 깃을 둥글게 여민 당나라 겉옷
export const round = (cloth) => (p, team) => { robe(p, cloth ?? team); p.paint(curve([[30, 74], [48, 84], [66, 74], [76, 80], [70, 104], [26, 104], [20, 80]]), cloth ?? team, { tone: 0.3 }).paint(curve([[33, 72], [48, 82], [63, 72], [66, 77], [48, 88], [30, 77]]), INK.black, { tone: 0.6 }); };
const coat = (p, team) => furCoat(p, team);
const tribal = (trim, collar) => (p, team) => deel(p, team, trim ?? INK.bronze, collar ?? INK.hide);
const scaled = (metal) => (p, team) => lamellar(p, team, metal, INK.leather);
const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
const wing = (metal, plume, trim) => (p, team) => wingHelm(p, metal, plume ?? team, trim);
const worn = (name, metal = INK.iron) => (p, team) => HAT[name](p, team, metal, INK.hair);
const black = (band) => (p) => putou(p, INK.black, band);
const dyed = (cloth) => (p, team) => putou(p, cloth ?? team);
const quill = (cloth, plume) => (p, team) => feathered(p, cloth ?? team, plume);
const strap = (metal, plume) => (p, team) => strapHelm(p, metal, plume ?? team);
const flapped = (crown, fur) => (p, team) => flaps(p, crown ?? team, fur);
const spiked = (metal, plume, fur) => (p, team) => spike(p, metal, plume ?? team, fur);
const bare = (hair) => (p) => topknot(p, hair);
const scarred = (x, y) => (p, team, skin) => scar(p, skin, x, y);
const pole = (p) => p.paint(limb(84, 14, 1.8, 80, 100, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, -6], [90, 8], [85, 22], [80, 8]], { round: 0.8 }), INK.steel, { tone: 0.6 });
const bow = (p) => p.paint(curve([[82, 6], [95, 26], [91, 54], [95, 80], [83, 98], [88, 76], [85, 54], [89, 28]]), INK.leather, { tone: 0.6 });
const braidsAnd = (tie, more) => (p) => { more?.(p); braids(p, tie); };
export const scroll = (p) => p.paint(limb(72, 98, 4, 84, 74, 4), INK.cream, { tone: 0.5 }).paint(limb(84, 73, 2, 86, 69, 2), INK.leather);
const cup = (p) => p.paint(shape([[70, 78], [86, 78], [82, 88], [74, 88]], { round: 0.4 }), INK.bronze, { tone: 0.8 }).paint(limb(78, 88, 1.8, 78, 94, 1.8), INK.bronze, { tone: 0.5 });
const wrinkles = (p, team, skin) => { p.line(skin, 1, 40, 36, 56, 36); for (const x of [33, 56]) p.line(skin, 1, x, 54, x + 7, 55); };
const pins = (p) => { lady(p, INK.leaf); for (const [x, y] of [[30, 8], [66, 8], [48, 3]]) p.paint(ellipse(x, y, 3.4, 3.4), INK.rome, { tone: 0.9 }).paint(ellipse(x, y, 1.6, 1.6), INK.yellow, { tone: 1.2 }); };
const crown = (p) => { lady(p, INK.yellow); p.paint(shape([[30, 14], [35, -2], [42, 6], [48, -8], [54, 6], [61, -2], [66, 14], [48, 9]], { round: 0.3 }), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 5, 3, 3.6), INK.rome, { tone: 1 }); };

export const TANG = {
  // 위로 말린 수염과 큰 흰 깃 화살
  lishimin: person({
    frame: [20, 73, 10], brow: 1.7, open: 4, thick: 3, nose: 13, chin: 4,
    under(p) {
      bow(p);
      for (const [x, y] of [[8, 10], [15, 4], [22, 8]]) p.paint(limb(x + 6, 70, 1.4, x, y + 8, 1.4), INK.leather).paint(shape([[x - 5, y], [x, y - 8], [x + 5, y], [x + 3, y + 12], [x - 3, y + 12]], { round: 0.4 }), INK.snow, { tone: 0.6 });
    },
    wear(p, team) { mirror(INK.black, INK.bronze)(p, team); },
    hat(p, team) { putou(p, INK.black, INK.bronze); p.paint(ellipse(48, 29, 3.6, 3.6), team, { tone: 1.2 }); },
    over(p) {
      p.paint(curve([[47, 57], [40, 57], [33, 56], [28, 49], [30, 58], [37, 61], [47, 60]]), INK.hair, { tone: 0.6 });
      p.paint(curve([[49, 57], [56, 57], [63, 56], [68, 49], [66, 58], [59, 61], [49, 60]]), INK.hair, { tone: 0.3 });
    },
  }),
  yundingxing: person({ frame: [23, 75, 14], brow: 0.4, open: 3, mouth: 'smile', chin: 7, lip: 5, wear: plate(INK.bronze), hat: wing(INK.bronze, INK.sui) }),
  liyuan: person({ frame: [22, 75, 12], brow: 0.6, open: 3, thick: 3, nose: 13, beard: 5, hair: INK.silver, lip: 6, wear: round(INK.yellow), hat: sky, over: wrinkles }),
  lijiancheng: person({ skin: INK.pale, frame: [20, 73, 10], brow: 0.7, open: 3, nose: 12, chin: 8, lip: 4, wear: round(INK.donggong), hat: black(INK.bronze) }),
  liyuanji: person({ frame: [21, 73, 12], brow: 2.6, open: 5, thick: 4, mouth: 'frown', nose: 11, lip: 1, under: pole, wear: mirror(INK.steel), hat: wing(INK.steel, INK.rome) }),
  chaishao: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1, open: 4, mouth: 'smile', lip: 3, chin: 3, wear: mirror(INK.bronze), hat: black(INK.rome) }),
  pingyang: person({ skin: INK.pale, frame: [18, 71, 7], brow: 1.4, open: 5, thick: 2, nose: 10, lash: true, under: bow, wear: mirror(INK.steel, INK.bronze), hat: pins }),
  liuwenjing: person({ skin: INK.pale, frame: [19, 74, 8], brow: 1.4, open: 4, mouth: 'smile', nose: 13, chin: 11, lip: 5, under: scroll, wear: gown(INK.sui), hat: dyed(INK.qin) }),
  wendayou: person({ frame: [20, 73, 9], brow: -0.4, open: 4, mouth: 'smile', chin: 9, hair: INK.silver, lip: 4, wear: gown(INK.leaf), hat: black() }),
  zhangsunshunde: person({ skin: INK.tan, frame: [24, 75, 15], brow: 1, open: 4, thick: 3, mouth: 'smile', beard: 1, lip: 3, wear: plate(INK.iron), hat: wing(INK.iron, INK.leaf) }),
  liuhongji: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2, open: 4, thick: 4, beard: 3, lip: 2, wear: mirror(INK.iron), hat: iron(INK.iron, INK.rome) }),
  yinkaishan: person({ frame: [21, 74, 12], brow: 1.2, open: 3, thick: 3, mouth: 'frown', chin: 7, lip: 4, wear: plate(INK.black), hat: wing(INK.black, INK.cream) }),
  duanzhixuan: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, lip: 2, wear: mirror(INK.bronze), hat: bare(INK.hair), over: scarred(28, 50) }),
  zhangsunwuji: person({ frame: [24, 74, 14], brow: 0.8, open: 3, mouth: 'smile', nose: 11, chin: 5, lip: 4, wear: round(INK.rome), hat: black() }),
  fangxuanling: person({ skin: INK.pale, frame: [19, 74, 8], brow: -0.6, open: 4, nose: 12, chin: 10, lip: 5, under: scroll, wear: round(INK.leaf), hat: black(INK.leaf) }),
  duruhui: person({ skin: INK.pale, frame: [18, 74, 7], brow: 1.2, open: 3, nose: 13, chin: 7, lip: 3, wear: round(INK.water), hat: black(INK.water) }),
  qututong: person({ skin: INK.tan, frame: [22, 76, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 6, hair: INK.silver, lip: 4, wear: plate(INK.black), hat: wing(INK.steel, INK.sui), over: wrinkles }),
  // 큰 창과 누런 얼굴
  qinshubao: person({ skin: INK.sand, frame: [21, 75, 12], brow: 1.8, open: 4, thick: 3, nose: 13, chin: 8, lip: 6, under: pole, wear: mirror(INK.steel, INK.bronze), hat: wing(INK.steel, INK.rome, INK.bronze) }),
  chengzhijie: person({ skin: INK.tan, frame: [24, 75, 15], brow: 2.2, open: 5, thick: 5, mouth: 'smile', nose: 10, beard: 5, lip: 2, wear: mirror(INK.leather, INK.bronze), hat: iron(INK.bronze, INK.leaf) }),
  // 검은 얼굴과 빼앗은 창
  yuchijingde: person({ skin: INK.leather, frame: [24, 77, 16], brow: 2.4, open: 5, thick: 5, mouth: 'frown', nose: 12, beard: 7, lip: 3, under: pole, wear: mirror(INK.black, INK.steel), hat: wing(INK.black, INK.rome, INK.steel) }),
  lishiji: person({ frame: [20, 74, 10], brow: 1, open: 3, nose: 13, chin: 9, lip: 5, wear: mirror(INK.iron, INK.bronze), hat: wing(INK.iron, INK.tang) }),
  lijingTang: person({ frame: [21, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 13, lip: 7, wear: round(INK.qin), hat: iron(INK.steel, INK.cream) }),
  zhaizhangsun: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.6, open: 4, beard: 0, lip: 3, under: bow, wear: scaled(INK.black), hat: worn('fur') }),
  qiuxinggong: person({ skin: INK.tan, frame: [20, 73, 11], brow: 2.4, open: 3, thick: 3, mouth: 'frown', lip: 4, chin: 3, under: bow, wear: plate(INK.leather), hat: iron(INK.bronze, INK.black) }),
  zhanggongjin: person({ skin: INK.tan, frame: [25, 76, 17], brow: 0.8, open: 4, thick: 4, nose: 11, beard: 2, lip: 1, wear: mirror(INK.iron), hat: black(INK.iron) }),
  houjunji: person({ frame: [19, 74, 9], brow: 2, open: 3, mouth: 'smile', nose: 13, lip: 5, wear: mirror(INK.bronze, INK.steel), hat: wing(INK.bronze, INK.black) }),
  luoshixin: person({ skin: INK.pale, frame: [19, 71, 9], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 10, under: pole, wear: mirror(INK.steel), hat: worn('band') }),
  wangjunguo: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', chin: 4, lip: 5, wear: plate(INK.leather), hat: worn('leather'), over: scarred(60, 50) }),
  // 서돌궐에서 온 장수
  shidanai: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.2, open: 4, nose: 13, lip: 4, chin: 2, under: braidsAnd(INK.tang, bow), wear: scaled(INK.bronze), hat: spiked(INK.steel, INK.tang) }),
  lidaoxuan: person({ skin: INK.pale, frame: [18, 70, 8], brow: 1, open: 5, mouth: 'smile', nose: 9, under: bow, wear: mirror(INK.bronze), hat: wing(INK.bronze, INK.tang) }),
  lidaozong: person({ frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 12, lip: 4, chin: 5, wear: mirror(INK.steel, INK.bronze), hat: wing(INK.steel, INK.leaf) }),
  yuwenshiji: person({ frame: [21, 73, 11], brow: -0.4, open: 3, mouth: 'smile', nose: 11, chin: 6, lip: 5, wear: round(INK.egypt), hat: black(INK.bronze) }),
  xueshou: person({ skin: INK.pale, frame: [18, 72, 7], brow: 0.6, open: 5, nose: 11, lip: 1, under: scroll, wear: gown(INK.water), hat: dyed(INK.cream) }),
  pangyu: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1, open: 4, thick: 3, beard: 3, hair: INK.silver, lip: 3, wear: plate(INK.steel), hat: iron(INK.steel, INK.tang) }),
  dougui: person({ frame: [21, 75, 12], brow: 2, open: 3, thick: 3, mouth: 'frown', nose: 13, chin: 6, lip: 6, wear: plate(INK.iron), hat: black(INK.sui) }),
  lijunxian: person({ frame: [20, 73, 11], brow: 0.6, open: 5, thick: 3, lip: 1, chin: 1, wear: mirror(INK.black, INK.bronze), hat: wing(INK.bronze, INK.snow) }),
  qinwutong: person({ skin: INK.tan, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 3, beard: 0, lip: 4, wear: plate(INK.iron), hat: iron(INK.iron, INK.yellow) }),
  // 철륵 사람. 땋은 머리와 털모자
  qibiheli: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, nose: 12, beard: 2, lip: 4, under: braidsAnd(INK.rome), wear: scaled(INK.iron), hat: flapped(INK.rome, INK.hide) }),
  ashinashier: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1, open: 3, nose: 13, lip: 5, chin: 4, under: braidsAnd(INK.tang, bow), wear: scaled(INK.steel), hat: flapped(INK.tang, INK.leather) }),
  // 요동에서 흰옷을 입었다
  xuerengui: person({ frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, nose: 12, lip: 1, under(p) { bow(p); }, wear: round(INK.snow), hat: (p) => { putou(p, INK.snow, INK.steel); } }),
  jiangxingben: person({ skin: INK.tan, frame: [21, 73, 12], brow: 0.4, open: 4, mouth: 'smile', chin: 5, lip: 3, under: bow, wear: round(INK.leather), hat: black(INK.leather) }),
  xuewanbei: person({ skin: INK.pale, frame: [20, 72, 10], brow: -0.4, open: 5, mouth: 'smile', nose: 10, lip: 2, wear: gown(INK.egypt), hat: worn('wrap') }),
  mawenju: person({ skin: INK.tan, frame: [21, 73, 12], brow: 2.4, open: 5, thick: 4, mouth: 'shout', lip: 1, under: pole, wear: mirror(INK.iron), hat: wing(INK.iron, INK.rome) }),

  // ---- 돌궐
  shibi: person({ skin: INK.tan, frame: [23, 75, 13], brow: 1.4, open: 3, thick: 3, nose: 13, beard: 4, lip: 5, under: braidsAnd(INK.bronze), wear: tribal(INK.bronze, INK.snow), hat: flapped(INK.bronze, INK.snow) }),
  jieli: person({ skin: INK.tan, frame: [22, 74, 12], brow: 2.2, open: 3, thick: 4, mouth: 'smile', nose: 14, lip: 7, chin: 7, under: braidsAnd(INK.bronze, bow), wear: tribal(INK.rome, INK.leather), hat: spiked(INK.bronze, INK.turk, INK.snow) }),
  tuli: person({ skin: INK.tan, frame: [20, 72, 10], brow: 0.6, open: 4, nose: 12, lip: 3, under: braidsAnd(INK.leaf), wear: tribal(INK.leaf), hat: flapped(INK.leaf, INK.hide) }),
  // 돌궐 사람 같지 않은 얼굴이라 늘 의심받았다(『자치통감』)
  ashinasimo: person({ skin: INK.pale, frame: [19, 74, 9], brow: 0.8, open: 4, nose: 15, beard: 5, hair: INK.ginger, lip: 5, under: braidsAnd(INK.turk, bow), wear: scaled(INK.leather), hat: flapped(INK.turk, INK.ginger) }),
  zhishisili: person({ skin: INK.tan, frame: [21, 72, 12], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 4, under: braidsAnd(INK.rome), wear: tribal(INK.yellow), hat: worn('fur') }),

  // ---- 수나라와 도적
  zhendier: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2.6, open: 5, thick: 4, mouth: 'shout', beard: 1, lip: 2, wear: coat, hat: worn('wrap'), over: scarred(60, 50) }),
  gaoderu: person({ skin: INK.pale, frame: [22, 73, 12], brow: -0.8, open: 3, mouth: 'smile', nose: 11, chin: 5, lip: 6, wear: round(INK.sui), hat: black(INK.yellow) }),
  songlaosheng: person({ skin: INK.tan, frame: [22, 75, 14], brow: 2.8, open: 5, thick: 4, mouth: 'shout', beard: 2, lip: 4, wear: plate(INK.bronze), hat: wing(INK.bronze, INK.rome) }),
  liuyaozi: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.8, open: 3, mouth: 'smile', nose: 12, chin: 7, lip: 6, wear: coat, hat: worn('leather') }),
  yinshishi: person({ frame: [21, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 13, beard: 4, hair: INK.silver, lip: 5, wear: plate(INK.iron), hat: wing(INK.iron, INK.sui) }),
  guyi: person({ frame: [19, 74, 9], brow: 1.6, open: 3, mouth: 'frown', nose: 13, chin: 12, hair: INK.silver, lip: 6, under: bow, wear: round(INK.black), hat: black(INK.sui) }),
  duanda: person({ frame: [25, 75, 16], brow: -0.8, open: 5, thick: 2, mouth: 'frown', nose: 10, lip: 4, chin: 3, wear: plate(INK.steel), hat: wing(INK.steel, INK.sui) }),

  // ---- 설거의 진
  xueju: person({ skin: INK.tan, frame: [24, 77, 15], brow: 2, open: 4, thick: 5, nose: 13, beard: 9, lip: 5, under: bow, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.xueqin) }),
  xuerengao: person({ skin: INK.tan, frame: [23, 75, 14], brow: 3, open: 5, thick: 5, mouth: 'smile', nose: 12, beard: 0, lip: 2, under: pole, wear: mirror(INK.black, INK.bronze), hat: worn('pheasant', INK.black) }),
  zongluohou: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, open: 4, thick: 4, mouth: 'shout', chin: 5, lip: 4, wear: scaled(INK.iron), hat: spiked(INK.iron, INK.xueqin) }),
  hungan: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1.2, open: 5, thick: 3, lip: 2, wear: scaled(INK.leather), hat: worn('fur') }),

  // ---- 유무주
  xunxiang: person({ frame: [20, 74, 10], brow: 0.4, open: 3, mouth: 'smile', nose: 12, chin: 5, lip: 5, wear: plate(INK.leather), hat: iron(INK.leather, INK.dingyang) }),
  songjingang: person({ skin: INK.tan, frame: [22, 76, 13], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 5, lip: 6, wear: mirror(INK.iron, INK.bronze), hat: wing(INK.iron, INK.dingyang) }),

  // ---- 왕세충의 정
  // 서역에서 온 집안이라 전한다
  wangshichong: person({ skin: INK.pale, frame: [21, 75, 11], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 15, beard: 3, hair: INK.ginger, lip: 7, wear: plate(INK.bronze), hat: sky }),
  yanqi: person({ frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, lip: 2, wear: mirror(INK.iron), hat: iron(INK.iron, INK.zheng) }),
  shanxiongxin: person({ skin: INK.tan, frame: [22, 76, 13], brow: 2.4, open: 4, thick: 4, nose: 13, beard: 4, hair: INK.ginger, lip: 5, under: pole, wear: mirror(INK.black, INK.zheng), hat: wing(INK.black, INK.zheng) }),
  chenzhilue: person({ skin: INK.tan, frame: [24, 74, 15], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 11, lip: 5, wear: plate(INK.leather), hat: iron(INK.steel, INK.zheng) }),
  geyanzhang: person({ frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, chin: 6, lip: 3, wear: mirror(INK.bronze), hat: wing(INK.bronze, INK.zheng) }),
  yanggongqing: person({ skin: INK.tan, frame: [20, 74, 11], brow: 1.8, open: 4, nose: 12, chin: 9, lip: 5, under: bow, wear: plate(INK.iron), hat: iron(INK.black, INK.zheng) }),
  guoshiheng: person({ frame: [22, 73, 13], brow: 1.2, open: 4, thick: 3, beard: 1, lip: 3, under: bow, wear: plate(INK.steel), hat: black(INK.zheng) }),
  wangxuanying: person({ skin: INK.pale, frame: [19, 72, 9], brow: 1, open: 4, nose: 13, hair: INK.ginger, lip: 2, wear: mirror(INK.steel), hat: wing(INK.steel, INK.zheng) }),
  wangwan: person({ skin: INK.pale, frame: [18, 71, 8], brow: 0.4, open: 5, mouth: 'smile', nose: 12, wear: mirror(INK.bronze, INK.bronze), hat: wing(INK.bronze, INK.yellow) }),

  // ---- 두건덕의 하
  doujiande: person({ skin: INK.tan, frame: [22, 75, 13], brow: 0.4, open: 4, thick: 3, nose: 12, beard: 6, lip: 4, wear: round(INK.xia), hat: black(INK.bronze) }),
  yinqiu: person({ skin: INK.tan, frame: [20, 73, 11], brow: 2, open: 4, thick: 3, lip: 3, chin: 4, wear: plate(INK.iron), hat: iron(INK.iron, INK.xia) }),
  shizan: person({ skin: INK.tan, frame: [23, 74, 14], brow: 1.2, open: 5, thick: 4, mouth: 'shout', beard: 0, wear: plate(INK.leather), hat: worn('helmet', INK.leather) }),
  liuheita: person({ skin: INK.tan, frame: [22, 75, 14], brow: 2.6, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 3, lip: 4, wear: mirror(INK.black, INK.xia), hat: iron(INK.black, INK.xia) }),
  gaoyaxian: person({ skin: INK.tan, frame: [21, 74, 12], brow: 0.8, open: 3, thick: 3, mouth: 'smile', chin: 7, lip: 5, under: cup, wear: plate(INK.bronze), hat: worn('wrap') }),
  wangxiaohu: person({ frame: [20, 72, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 10, lip: 2, under: pole, wear: mirror(INK.leather), hat: worn('fur') }),
  fanyuan: person({ frame: [21, 75, 11], brow: 1, open: 3, mouth: 'frown', nose: 13, chin: 10, hair: INK.silver, lip: 5, wear: plate(INK.iron), hat: black(INK.xia) }),
  xuyuanlang: person({ skin: INK.tan, frame: [24, 75, 15], brow: 1.4, open: 3, thick: 4, mouth: 'smile', beard: 5, lip: 4, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.bandit) }),

  // ---- 동궁과 제왕부
  xuewanche: person({ skin: INK.tan, frame: [23, 76, 15], brow: 1.8, open: 5, thick: 4, nose: 12, beard: 1, lip: 2, wear: mirror(INK.iron, INK.donggong), hat: wing(INK.iron, INK.donggong) }),
  fengli: person({ frame: [20, 74, 11], brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12, chin: 4, lip: 3, wear: mirror(INK.steel, INK.donggong), hat: wing(INK.steel, INK.donggong) }),
  xieshufang: person({ frame: [19, 73, 10], brow: 0.8, open: 4, nose: 12, lip: 4, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.donggong) }),

  // ---- 고구려
  yodongLord: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', beard: 4, lip: 4, wear: scaled(INK.iron), hat: strap(INK.iron, INK.goguryeo) }),
  sondaeeum: person({ skin: INK.pale, frame: [20, 74, 9], brow: -0.8, open: 4, mouth: 'frown', nose: 12, chin: 9, hair: INK.silver, lip: 5, wear: gown(INK.goguryeo), hat: quill(INK.goguryeo, INK.cream) }),
  godolbal: person({ skin: INK.tan, frame: [21, 74, 13], brow: 2.4, open: 5, thick: 4, mouth: 'shout', lip: 3, chin: 3, under: pole, wear: scaled(INK.steel), hat: strap(INK.steel, INK.snow) }),
  goyeonsu: person({ frame: [21, 75, 12], brow: 1.6, open: 4, thick: 3, nose: 13, beard: 2, lip: 5, wear: scaled(INK.bronze), hat: strap(INK.bronze, INK.goguryeo) }),
  gohyejin: person({ frame: [20, 74, 11], brow: 1, open: 3, thick: 3, chin: 7, lip: 4, wear: scaled(INK.black), hat: strap(INK.black, INK.goguryeo) }),
  malgalChief: person({ skin: INK.tan, frame: [24, 75, 15], brow: 1.8, open: 3, thick: 4, nose: 11, beard: 4, lip: 4, under: braidsAnd(INK.hide, bow), wear: coat, hat: worn('fur') }),
  // 이름이 전하지 않는 안시성의 성주
  ansiLord: person({ frame: [21, 75, 12], brow: 1.6, open: 4, thick: 3, nose: 13, beard: 6, lip: 5, under: bow, wear: scaled(INK.steel), hat: quill(INK.black, INK.goguryeo) }),
  ansiCaptain: person({ skin: INK.tan, frame: [20, 73, 12], brow: 2, open: 5, thick: 4, mouth: 'smile', lip: 2, wear: scaled(INK.leather), hat: quill(INK.goguryeo, INK.snow), over: scarred(28, 50) }),

  // ---- 이야기에만 나오는 사람
  peiji: person({ frame: [23, 74, 13], brow: -0.4, open: 3, mouth: 'smile', nose: 11, chin: 6, lip: 5, under: cup, wear: round(INK.sui), hat: black() }),
  limi: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1.2, open: 5, nose: 13, chin: 8, lip: 6, wear: round(INK.black), hat: black(INK.rome) }),
  empressZhangsun: person({ skin: INK.pale, frame: [18, 71, 7], brow: 0.2, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.donggong), hat: crown }),
  weizheng: person({ frame: [20, 76, 10], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 14, hair: INK.silver, lip: 7, wear: round(INK.qin), hat: black(INK.steel), over: wrinkles }),
  xiaoyu: person({ skin: INK.pale, frame: [19, 75, 8], brow: 1.8, open: 3, mouth: 'frown', nose: 14, chin: 12, lip: 4, wear: round(INK.cream), hat: black(INK.cream) }),
  chusuiliang: person({ skin: INK.pale, frame: [19, 73, 9], brow: 0.8, open: 4, nose: 12, chin: 7, lip: 3, under: scroll, wear: round(INK.rome), hat: black(INK.yellow) }),
  bowyer: person({ skin: INK.tan, frame: [21, 73, 12], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 11, beard: 4, hair: INK.snow, lip: 3, under: bow, wear: gown(INK.leather), hat: worn('band'), over: wrinkles }),
  prisonerTang: person({ skin: INK.tan, frame: [20, 74, 10], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 11, beard: 0, lip: 2, wear: gown(INK.bandit), hat: bare(INK.hair) }),
  lizhi: person({ skin: INK.pale, frame: [19, 71, 8], brow: -0.4, open: 5, thick: 2, nose: 10, wear: round(INK.donggong), hat: black(INK.tang) }),
};
