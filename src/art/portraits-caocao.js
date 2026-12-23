import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { HAT } from './portraits-chuhan.js';
import { helm, lady, person, topknot } from './portraits-goryeo.js';
import { braids, deel, flaps, fleece, scar, spike } from './portraits-mongol.js';
import { armor, furCoat, hairline, robe, scales, strands } from './portrait-parts.js';

// 조조 편의 인물. 하후돈의 다친 눈, 정욱의 큰 키와 수염(『삼국지』), 관우의 긴 수염, 손권의 자줏빛 수염과 푸른 눈, 마초의 사자 투구(『삼국지연의』) 말고는
// 거의 모두 게임용 각색이다.

// ---- 모자와 투구

// 앞이 높고 뒤가 낮은 진현관
function guan(p, cloth = INK.black, trim = INK.bronze) {
  hairline(p, 34);
  p.paint(shape([[30, 26], [33, 2], [52, -4], [64, 8], [66, 26]], { round: 0.5 }), cloth, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(limb(28, 26, 2.8, 68, 26, 2.8), trim, { tone: 0.7 }).paint(limb(22, 17, 1.4, 74, 17, 1.4), trim, { tone: 0.9 });
}
// 천을 접어 쓴 선비의 두건
function scarf(p, cloth) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 24], [48 + side * 33, 34], [48 + side * 36, 58], [48 + side * 28, 56], [48 + side * 24, 40]]), cloth, { tone: side < 0 ? 0 : -0.4 });
  hairline(p, 36);
  p.paint(curve([[25, 30], [28, 10], [38, 0], [58, 0], [68, 10], [71, 30], [48, 25]]), cloth, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -1.2 : 0.1) });
}
// 이마에 질끈 맨 누런 두건
export function yellowCloth(p) {
  p.paint(curve([[68, 26], [84, 26], [92, 40], [84, 40], [90, 54], [78, 46], [70, 36]]), INK.yellow, { tone: 0 });
  p.paint(curve([[24, 37], [26, 18], [38, 8], [58, 8], [70, 18], [72, 37], [48, 29]]), INK.yellow, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.4) % 8 === 0 ? -1.2 : 0.1) });
}
// 머리를 깎고 정수리 머리만 묶은 오환 사람
function wuhuanTop(p) {
  p.paint(curve([[31, 24], [36, 15], [48, 12], [60, 15], [65, 24], [48, 21]]), INK.hair, { tone: 0.5, detail: strands }).paint(limb(48, 14, 4, 48, 2, 3), INK.hair, { tone: 0.5 });
  p.paint(limb(44, 9, 1.8, 52, 9, 1.8), INK.bronze, { tone: 0.9 }).paint(curve([[47, 3], [56, -4], [72, 2], [76, 18], [70, 14], [62, 6], [50, 8]]), INK.hair, { tone: 0.6, detail: strands });
}
// 구슬을 늘어뜨린 황제의 면류관
function beadedCrown(p) {
  hairline(p, 34);
  p.paint(shape([[31, 24], [33, 8], [63, 8], [65, 24]], { round: 0.5 }), INK.black, { tone: 0.8 }).paint(limb(29, 25, 2.6, 67, 25, 2.6), INK.bronze, { tone: 0.8 });
  p.paint(shape([[14, 4], [82, 4], [78, 11], [18, 11]], { round: 0.3 }), INK.black, { tone: 1 });
  for (let x = 20; x < 80; x += 7) for (let y = 14; y < 32; y += 5) p.paint(ellipse(x, y, 1.6, 1.8), y % 2 ? INK.cream : INK.rome, { tone: 0.8 });
}
// 사자 얼굴을 붙인 투구
function lionHelm(p) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 14], [48 + side * 36, 22], [48 + side * 38, 50], [48 + side * 30, 70], [48 + side * 21, 58], [48 + side * 23, 38]]), INK.snow, { tone: side < 0 ? 0 : -0.4, detail: fleece });
  p.paint(curve([[23, 34], [25, 16], [36, 5], [60, 5], [71, 16], [73, 34], [48, 30]]), INK.steel, { tone: 0.5 });
  p.paint(curve([[34, 24], [36, 10], [48, 4], [60, 10], [62, 24], [48, 32]]), INK.bronze, { tone: 0.7 });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 7, 15, 3, 2.4), INK.black).paint(ellipse(48 + side * 14, 6, 4, 4), INK.bronze, { tone: 0.6 });
  p.paint(ellipse(48, 21, 4, 3), INK.black, { tone: 0.6 });
}
export const plate = (metal) => (p, team) => armor(p, team, metal);
export const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
export const coat = (p, team) => furCoat(p, team);
export const tribal = (p, team) => deel(p, team, INK.leather, INK.hide);
export const iron = (metal, plume, trim) => (p, team) => helm(p, metal, plume ?? team, trim);
export const worn = (name, metal = INK.iron) => (p, team) => HAT[name](p, team, metal, INK.hair);
export const cap = (cloth, trim) => (p, team) => guan(p, cloth ?? team, trim);
export const folded = (cloth) => (p, team) => scarf(p, cloth ?? team);
export const bare = (hair) => (p) => topknot(p, hair);
export const scarred = (x, y) => (p, team, skin) => scar(p, skin, x, y);
const patch = (p) => { p.line(INK.black, 1, 24, 36, 70, 54, 2); p.paint(ellipse(38, 47, 6.5, 5.5), INK.black, { tone: 0.6 }); };
export const pole = (p) => p.paint(limb(84, 14, 1.8, 80, 100, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[85, -4], [90, 8], [85, 20], [80, 8]], { round: 0.8 }), INK.steel, { tone: 0.6 });
export const twin = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 40, 16, 1.8, 48 + side * 30, 100, 1.8), INK.leather, { tone: 0.6 }).paint(shape([[48 + side * 41, -4], [48 + side * 46, 10], [48 + side * 40, 20], [48 + side * 35, 10]], { round: 0.7 }), INK.steel, { tone: 0.7 }).paint(curve([[48 + side * 40, 20], [48 + side * 48, 14], [48 + side * 49, 26], [48 + side * 40, 28]]), INK.steel, { tone: 0.3 }); };
export const bow = (p) => p.paint(curve([[82, 6], [95, 26], [91, 54], [95, 80], [83, 98], [88, 76], [85, 54], [89, 28]]), INK.leather, { tone: 0.6 });
export const fan = (p) => p.paint(limb(76, 98, 1.8, 80, 76, 1.8), INK.leather).paint(curve([[80, 80], [68, 68], [70, 52], [82, 46], [93, 54], [93, 70]]), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0.2) });
const bells = (p) => { for (const x of [34, 48, 62]) p.paint(ellipse(x, 84, 3.6, 4), INK.bronze, { tone: 1 }).dot(INK.black, 0, x - 1, 85, 2, 2); };
const beads = (p) => { for (const [x, y] of [[33, 78], [38, 84], [45, 88], [53, 88], [60, 84], [65, 78]]) p.paint(ellipse(x, y, 2.6, 2.6), INK.leather, { tone: 1 }); };


export const CAOCAO = {
  // 비단 관과 붉은 홑옷, 가는 눈과 긴 수염
  caocao: person({
    frame: [20, 73, 9], brow: 1.7, open: 3, thick: 3, nose: 12, chin: 13, lip: 5,
    wear(p, team) {
      armor(p, team, INK.black);
      p.paint(curve([[20, 78], [48, 86], [76, 78], [92, 92], [94, 104], [70, 104], [48, 94], [26, 104], [2, 104], [4, 92]]), INK.rome, { tone: 0.6, detail: (x) => (Math.floor(x) % 11 === 0 ? -0.9 : 0.1) });
      p.paint(ellipse(26, 84, 4.6, 4.6), INK.bronze, { tone: 1 });
    },
    hat(p, team) {
      hairline(p, 34);
      p.paint(shape([[30, 26], [32, 4], [48, -4], [64, 4], [66, 26]], { round: 0.6 }), team, { tone: 0.3, detail: (x) => (Math.floor(Math.abs(x - 48)) % 6 === 0 ? -1.1 : 0.2) });
      p.paint(shape([[48, 0], [55, 12], [48, 24], [41, 12]], { round: 0.8 }), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 12, 3, 4), INK.rome, { tone: 1 });
      p.paint(limb(28, 26, 3, 68, 26, 3), INK.bronze, { tone: 0.7 }).paint(limb(20, 15, 1.6, 76, 15, 1.6), INK.bronze, { tone: 1 });
    },
  }),
  xiahoudun: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2.4, open: 4, thick: 4, mouth: 'frown', beard: 3, lip: 2, wear: plate(INK.iron), hat: iron(INK.iron, INK.wei), over: patch }),
  xiahouyuan: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1.4, open: 5, thick: 3, mouth: 'shout', lip: 2, chin: 3, under: bow, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.rome) }),
  caoren: person({ frame: [21, 74, 12], brow: 1, thick: 3, chin: 6, lip: 4, wear: plate(INK.steel), hat: iron(INK.steel, INK.wei) }),
  caohong: person({ frame: [23, 74, 14], brow: 0.8, open: 4, mouth: 'smile', nose: 10, beard: 1, lip: 2, wear: plate(INK.bronze), hat: worn('helmet', INK.bronze) }),
  caochun: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0.6, open: 4, lip: 2, wear: plate(INK.black), hat: iron(INK.black, INK.snow) }),
  yuejin: person({ skin: INK.tan, frame: [21, 70, 12], brow: 2.6, open: 5, thick: 3, mouth: 'shout', nose: 9, wear: plate(INK.leather), hat: worn('leather'), over: scarred(60, 50) }),
  lidian: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0.2, open: 4, lip: 2, chin: 2, under: bow, wear: plate(INK.iron), hat: cap(INK.wei) }),
  yujin: person({ frame: [21, 75, 13], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 9, lip: 5, wear: plate(INK.black), hat: iron(INK.iron, INK.black) }),
  dianwei: person({ skin: INK.tan, frame: [24, 77, 16], brow: 3, open: 5, thick: 5, mouth: 'frown', beard: 2, lip: 1, under: twin, wear: plate(INK.leather), hat: worn('band') }),
  xuchu: person({ skin: INK.tan, frame: [25, 76, 17], brow: 1.4, open: 5, thick: 5, mouth: 'smile', nose: 10, lip: 0, wear: coat, hat: worn('leather') }),
  zhangliao: person({ frame: [20, 74, 11], brow: 1.8, open: 4, thick: 3, chin: 5, lip: 4, under: pole, wear: plate(INK.steel), hat: iron(INK.steel, INK.qi, INK.bronze) }),
  xuhuang: person({ skin: INK.tan, frame: [22, 75, 13], brow: 0.8, open: 3, thick: 3, chin: 8, lip: 4, wear: plate(INK.iron), hat: iron(INK.iron, INK.cream), over: scarred(28, 52) }),
  zhanghe: person({ frame: [20, 74, 10], brow: 1.2, open: 3, thick: 2, nose: 13, chin: 7, lip: 5, wear: plate(INK.bronze), hat: worn('pheasant', INK.steel) }),
  baoxin: person({ frame: [21, 74, 11], brow: 0.8, open: 4, beard: 3, lip: 4, wear: plate(INK.iron), hat: iron(INK.steel, INK.leaf) }),
  weizi: person({ skin: INK.pale, frame: [20, 73, 11], brow: 0.4, open: 4, mouth: 'smile', chin: 5, lip: 3, wear: gown(INK.leaf), hat: cap(INK.black) }),
  huangfusong: person({ frame: [21, 75, 11], brow: 1, open: 3, nose: 13, beard: 7, hair: INK.silver, lip: 5, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.han) }),
  zhujun: person({ skin: INK.tan, frame: [21, 74, 13], brow: 1.6, open: 4, thick: 3, beard: 2, hair: INK.silver, lip: 3, under: bow, wear: plate(INK.iron), hat: iron(INK.iron, INK.han) }),
  renjun: person({ skin: INK.tan, frame: [20, 73, 11], brow: -0.4, open: 4, mouth: 'smile', chin: 4, lip: 3, wear: gown(INK.bamboo), hat: folded(INK.leather) }),
  huatuo: person({ skin: INK.pale, frame: [19, 74, 8], brow: -0.6, open: 4, thick: 3, mouth: 'smile', chin: 17, hair: INK.snow, lip: 8, wear: gown(INK.leaf), hat: bare(INK.snow) }),
  wupu: person({ frame: [19, 71, 9], brow: -0.2, open: 5, mouth: 'smile', wear: gown(INK.leaf), hat: worn('band') }),
  xunyou: person({ frame: [20, 73, 10], brow: -0.8, open: 3, chin: 9, lip: 5, wear: gown(INK.qin), hat: cap(INK.black) }),
  xunyu: person({ skin: INK.pale, frame: [19, 73, 8], brow: 0.3, open: 4, nose: 12, chin: 8, lip: 4, wear: gown(INK.cream), hat: cap(INK.qin) }),
  guojia: person({ skin: INK.pale, frame: [18, 72, 7], brow: 0.8, open: 4, mouth: 'smile', nose: 12, wear: gown(INK.water), hat: folded(INK.cream) }),
  chengyu: person({ skin: INK.tan, frame: [20, 77, 11], brow: 1.6, open: 3, thick: 3, nose: 14, chin: 18, hair: INK.silver, lip: 7, wear: gown(INK.black), hat: cap(INK.leather) }),
  jiaxu: person({ frame: [19, 73, 8], brow: -0.6, open: 2, mouth: 'smile', nose: 13, chin: 11, hair: INK.silver, lip: 6, wear: gown(INK.leather), hat: folded(INK.black) }),
  caoang: person({ skin: INK.pale, frame: [19, 71, 9], brow: 0.8, open: 5, wear: plate(INK.steel), hat: worn('band') }),
  shihuan: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.4, open: 4, thick: 3, lip: 2, wear: plate(INK.leather), hat: worn('helmet') }),
  manchong: person({ frame: [20, 74, 11], brow: 1.8, open: 3, mouth: 'frown', nose: 12, chin: 7, lip: 4, under: bow, wear: plate(INK.iron), hat: cap(INK.black) }),
  litong: person({ skin: INK.tan, frame: [20, 72, 10], brow: 1.6, open: 5, mouth: 'smile', lip: 1, under: pole, wear: plate(INK.bronze), hat: worn('leather') }),
  zhangxiu: person({ frame: [20, 74, 11], brow: 1.4, open: 4, thick: 3, chin: 4, lip: 3, under: pole, wear: plate(INK.iron), hat: worn('pheasant', INK.bronze) }),
  tianchou: person({ skin: INK.tan, frame: [19, 74, 9], brow: 0.4, open: 4, chin: 7, lip: 4, under: bow, wear: coat, hat: worn('wrap') }),
  wenpin: person({ frame: [21, 74, 12], brow: -0.4, open: 4, thick: 3, chin: 5, lip: 3, under: bow, wear: plate(INK.steel), hat: worn('helmet', INK.steel) }),
  caoxiu: person({ frame: [20, 72, 10], brow: 1.8, open: 5, mouth: 'smile', lip: 1, wear: plate(INK.black), hat: iron(INK.black, INK.rome) }),
  pangde: person({ skin: INK.tan, frame: [22, 75, 13], brow: 2.2, open: 4, thick: 4, mouth: 'frown', beard: 2, lip: 3, under: bow, wear: plate(INK.steel), hat: iron(INK.steel, INK.snow), over: scarred(60, 52) }),

  bocai: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2.2, open: 5, thick: 4, mouth: 'shout', beard: 3, lip: 1, wear: gown(INK.leather), hat: yellowCloth }),
  qingzhouChief: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, beard: 6, lip: 3, wear: coat, hat: yellowCloth }),
  qingzhouPriest: person({ frame: [18, 74, 7], brow: 0.8, open: 5, thick: 2, chin: 16, hair: INK.silver, lip: 7, wear: gown(INK.yellow), hat: yellowCloth, over: beads }),
  liupi: person({ frame: [21, 73, 12], brow: 1.2, open: 4, lip: 4, chin: 2, wear: plate(INK.leather), hat: yellowCloth }),
  huangshao: person({ skin: INK.tan, frame: [20, 73, 10], brow: 2, open: 3, mouth: 'frown', under: pole, wear: gown(INK.black), hat: yellowCloth }),
  heyi: person({ skin: INK.tan, frame: [24, 74, 15], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 9, beard: 0, wear: plate(INK.iron), hat: yellowCloth, over: scarred(30, 50) }),

  dongzhuo: person({ frame: [27, 77, 19], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 11, beard: 3, lip: 4, wear: plate(INK.bronze), hat: cap(INK.black, INK.bronze) }),
  xurong: person({ skin: INK.tan, frame: [21, 75, 12], brow: 1.8, open: 3, thick: 3, mouth: 'frown', chin: 6, lip: 5, wear: plate(INK.black), hat: iron(INK.black, INK.dong) }),
  yangfeng: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 3, beard: 1, lip: 3, wear: plate(INK.leather), hat: worn('helmet', INK.leather) }),
  hanxian: person({ frame: [20, 73, 10], brow: 2.2, open: 4, mouth: 'smile', lip: 5, wear: plate(INK.iron), hat: worn('wrap') }),

  mutineer: person({ skin: INK.tan, frame: [22, 73, 13], brow: 2.4, open: 5, thick: 3, mouth: 'shout', beard: 0, wear: gown(INK.leather), hat: worn('wrap') }),
  bairao: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, beard: 4, lip: 2, wear: plate(INK.black), hat: worn('fur') }),
  yudu: person({ skin: INK.tan, frame: [20, 74, 10], brow: 2, open: 3, mouth: 'smile', chin: 6, lip: 5, under: pole, wear: coat, hat: worn('leather') }),
  suigu: person({ skin: INK.tan, frame: [23, 73, 14], brow: 1, open: 5, thick: 4, mouth: 'shout', lip: 0, wear: coat, hat: worn('band') }),
  yufuluo: person({ skin: INK.tan, frame: [22, 73, 12], brow: 1.4, open: 3, thick: 3, lip: 5, chin: 3, under(p) { bow(p); braids(p, INK.bronze); }, wear: tribal, hat: (p, team) => flaps(p, INK.leather, INK.hide) }),
  liuxiang: person({ frame: [21, 73, 11], brow: 0.6, open: 4, lip: 3, wear: plate(INK.bronze), hat: worn('helmet', INK.bronze) }),
  yuanshu: person({ skin: INK.pale, frame: [23, 74, 13], brow: 1.4, open: 3, mouth: 'smile', nose: 12, chin: 5, lip: 5, wear: gown(INK.yellow), hat: cap(INK.warlord, INK.bronze) }),
  taoqian: person({ frame: [20, 75, 9], brow: -1, open: 3, mouth: 'frown', nose: 12, beard: 11, hair: INK.snow, lip: 6, wear: gown(), hat: cap(INK.black) }),
  caobao: person({ skin: INK.tan, frame: [23, 73, 14], brow: 1.6, open: 4, thick: 3, beard: 0, lip: 2, wear: plate(INK.iron), hat: worn('helmet') }),
  qiaorui: person({ frame: [21, 74, 12], brow: 2, open: 4, chin: 5, lip: 3, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.yellow) }),
  lifengShu: person({ skin: INK.tan, frame: [22, 73, 13], brow: 1, open: 4, thick: 3, lip: 4, wear: plate(INK.iron), hat: iron(INK.iron, INK.yellow) }),
  lianggang: person({ frame: [20, 74, 10], brow: 1.6, open: 3, mouth: 'frown', chin: 8, under: pole, wear: plate(INK.leather), hat: worn('leather') }),
  yuejiu: person({ skin: INK.pale, frame: [19, 72, 9], brow: 0.8, open: 5, lip: 1, under: bow, wear: plate(INK.steel), hat: worn('helmet', INK.steel) }),
  hucheer: person({ skin: INK.tan, frame: [24, 76, 15], brow: 2.6, open: 5, thick: 5, mouth: 'shout', beard: 4, lip: 1, wear: tribal, hat: worn('fur') }),
  dengji: person({ frame: [21, 73, 11], brow: 0.4, open: 4, mouth: 'frown', lip: 3, chin: 2, wear: plate(INK.black), hat: worn('helmet', INK.black) }),
  zhaodu: person({ skin: INK.tan, frame: [21, 74, 12], brow: 2.2, open: 4, thick: 3, chin: 4, lip: 4, wear: plate(INK.leather), hat: worn('fur') }),
  huonu: person({ skin: INK.tan, frame: [22, 72, 14], brow: 1.8, open: 5, mouth: 'shout', beard: 0, wear: coat, hat: worn('band'), over: scarred(60, 50) }),

  // 꿩깃 두 개와 붉은 술
  lvbu: person({ frame: [21, 75, 12], brow: 2, open: 4, thick: 3, nose: 13, mouth: 'smile', under: twin, wear: plate(INK.bronze), hat: worn('pheasant', INK.bronze) }),
  gaoshun: person({ frame: [21, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'frown', chin: 4, lip: 3, wear: plate(INK.black), hat: iron(INK.black, INK.lu) }),
  chengong: person({ skin: INK.pale, frame: [19, 74, 8], brow: 1.4, open: 3, nose: 13, chin: 9, lip: 5, wear: gown(INK.black), hat: cap(INK.lu) }),
  chenglian: person({ skin: INK.tan, frame: [21, 73, 11], brow: 1.8, open: 5, mouth: 'shout', lip: 1, wear: plate(INK.leather), hat: worn('fur') }),
  xuelan: person({ frame: [21, 73, 12], brow: 0.8, open: 4, lip: 4, chin: 3, wear: plate(INK.iron), hat: worn('helmet') }),
  lifengLu: person({ skin: INK.tan, frame: [20, 72, 10], brow: 1.6, open: 4, beard: 1, under: pole, wear: plate(INK.bronze), hat: worn('leather') }),
  zhangchao: person({ frame: [20, 74, 10], brow: -0.4, open: 4, mouth: 'frown', chin: 8, lip: 4, wear: plate(INK.steel), hat: cap(INK.black) }),
  houxie: person({ frame: [22, 73, 13], brow: 1.2, open: 3, mouth: 'frown', lip: 3, wear: plate(INK.black), hat: worn('band') }),
  zhangmiao: person({ skin: INK.pale, frame: [21, 74, 11], brow: -0.6, open: 4, mouth: 'smile', chin: 6, lip: 4, wear: gown(), hat: cap(INK.black) }),

  yuanshao: person({ skin: INK.pale, frame: [22, 76, 12], brow: 1.2, open: 3, thick: 3, nose: 13, chin: 11, lip: 6, wear: plate(INK.bronze), hat: cap(INK.hebei, INK.bronze) }),
  yanliang: person({ skin: INK.tan, frame: [23, 76, 14], brow: 2.4, open: 4, thick: 4, beard: 5, lip: 3, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.hebei) }),
  wenchou: person({ skin: INK.tan, frame: [24, 76, 15], brow: 3, open: 5, thick: 4, mouth: 'shout', beard: 1, lip: 1, under: pole, wear: plate(INK.black), hat: worn('pheasant', INK.black) }),
  chunyuqiong: person({ frame: [24, 74, 16], brow: 0.6, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 3, lip: 3, wear: plate(INK.iron), hat: worn('helmet') }),
  suiyuanjin: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.2, open: 5, lip: 2, under: pole, wear: plate(INK.leather), hat: worn('helmet', INK.leather) }),
  hanjuzi: person({ frame: [20, 74, 10], brow: 1.8, open: 4, chin: 3, lip: 4, wear: plate(INK.steel), hat: worn('leather') }),
  gaolan: person({ frame: [21, 74, 12], brow: 1, open: 4, thick: 3, beard: 0, lip: 3, wear: plate(INK.steel), hat: iron(INK.steel, INK.hebei) }),
  yuantan: person({ frame: [21, 73, 11], brow: 1.6, open: 4, mouth: 'frown', chin: 3, lip: 4, wear: plate(INK.iron), hat: worn('pheasant', INK.iron) }),
  yuanshang: person({ skin: INK.pale, frame: [19, 72, 8], brow: 0.8, open: 4, nose: 12, mouth: 'smile', wear: plate(INK.bronze), hat: worn('band') }),
  guotu: person({ frame: [19, 73, 8], brow: -0.8, open: 2, mouth: 'smile', nose: 13, chin: 7, lip: 7, wear: gown(INK.hebei), hat: cap(INK.black) }),
  shenpei: person({ frame: [20, 76, 10], brow: 2.2, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 12, lip: 5, under: bow, wear: plate(INK.black), hat: cap(INK.black) }),
  mayan: person({ skin: INK.tan, frame: [22, 73, 13], brow: 0.4, open: 5, lip: 3, chin: 2, wear: plate(INK.iron), hat: worn('helmet') }),
  yinkai: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 3, beard: 4, lip: 3, wear: plate(INK.bronze), hat: worn('leather') }),
  huguanCaptain: person({ frame: [22, 75, 13], brow: 1.6, open: 3, thick: 3, mouth: 'frown', beard: 6, hair: INK.silver, lip: 4, wear: plate(INK.iron), hat: iron(INK.iron, INK.hide) }),
  xuyou: person({ frame: [21, 72, 11], brow: 0.8, open: 4, mouth: 'smile', nose: 12, chin: 5, lip: 6, wear: gown(INK.warlord), hat: folded(INK.black) }),

  // 귀가 크고 수염이 거의 없는 얼굴
  liubei: person({ skin: INK.pale, frame: [21, 74, 11], brow: -0.8, open: 4, mouth: 'smile', nose: 12, lip: 1, under(p) { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 53, 5, 12), INK.pale, { tone: side < 0 ? 0.2 : -0.3 }); }, wear: plate(INK.bronze), hat: cap(INK.shu) }),
  guanyu: person({ skin: INK.steppe, frame: [21, 76, 11], brow: 1.8, open: 2, thick: 4, nose: 13, chin: 24, lip: 13, wear: gown(INK.shu), hat: folded(INK.leaf) }),
  zhangfei: person({ skin: INK.tan, frame: [24, 75, 15], brow: 2.8, open: 6, thick: 5, mouth: 'shout', beard: 4, lip: 0, under: pole, wear: plate(INK.black), hat: worn('band') }),
  zhaoyun: person({ skin: INK.pale, frame: [21, 74, 12], brow: 1.2, open: 5, thick: 4, nose: 12, under: pole, wear: plate(INK.steel), hat: iron(INK.steel, INK.snow, INK.steel) }),
  xiahoubo: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.2, open: 4, lip: 3, wear: plate(INK.iron), hat: worn('helmet') }),
  huangzhong: person({ skin: INK.tan, frame: [21, 76, 12], brow: 2.2, open: 4, thick: 4, beard: 12, hair: INK.snow, lip: 6, under: bow, wear: plate(INK.bronze), hat: iron(INK.bronze, INK.shu) }),
  fazheng: person({ frame: [19, 73, 8], brow: 1, open: 3, mouth: 'smile', chin: 6, lip: 5, wear: gown(INK.shu), hat: folded(INK.black) }),

  zhouyu: person({ skin: INK.pale, frame: [19, 73, 9], brow: 1.2, open: 4, nose: 12, mouth: 'smile', wear: plate(INK.steel), hat: folded(INK.cream), over: fan }),
  huanggai: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, beard: 8, hair: INK.silver, lip: 5, wear: plate(INK.iron), hat: worn('helmet') }),
  ganning: person({ skin: INK.tan, frame: [21, 73, 12], brow: 2.2, open: 5, mouth: 'smile', lip: 2, wear: plate(INK.leather), hat: worn('pheasant', INK.leather), over: bells }),
  // 푸른 눈과 자줏빛 수염
  sunquan: person({ frame: [22, 75, 15], brow: 1, open: 5, mouth: 'smile', hair: INK.carthage, chin: 9, lip: 5, wear: plate(INK.bronze), hat: cap(INK.wu, INK.bronze), over(p) { for (const x of [36, 56]) p.dot(INK.water, 2, x + 1, 47, 2, 3); } }),
  gongsunyang: person({ skin: INK.tan, frame: [22, 74, 12], brow: 1.2, open: 4, thick: 3, beard: 2, hair: INK.silver, lip: 4, wear: plate(INK.bronze), hat: worn('leather') }),
  zhoutai: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', beard: 1, lip: 2, wear: plate(INK.leather), hat: worn('band'), over(p, team, skin) { scar(p, skin, 28, 50); scar(p, skin, 58, 52); scar(p, skin, 54, 34); } }),

  tadun: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2, open: 3, thick: 4, mouth: 'frown', lip: 6, chin: 4, under: bow, wear: tribal, hat: wuhuanTop }),
  louban: person({ skin: INK.tan, frame: [20, 72, 10], brow: 1.4, open: 4, mouth: 'shout', lip: 1, wear: tribal, hat: wuhuanTop }),

  machao: person({ skin: INK.pale, frame: [20, 74, 11], brow: 1.8, open: 4, thick: 3, nose: 13, under: pole, wear: plate(INK.steel), hat: lionHelm }),
  hansui: person({ skin: INK.tan, frame: [21, 75, 11], brow: 0.6, open: 3, nose: 13, beard: 9, hair: INK.silver, lip: 6, under: bow, wear: coat, hat: worn('fur') }),
  chengyi: person({ skin: INK.tan, frame: [21, 73, 12], brow: 1.6, open: 4, lip: 4, chin: 2, wear: plate(INK.bronze), hat: worn('fur') }),
  likan: person({ skin: INK.tan, frame: [22, 74, 13], brow: 2, open: 4, thick: 3, beard: 1, wear: plate(INK.iron), hat: worn('leather') }),
  yangqiu: person({ frame: [21, 73, 11], brow: 0.2, open: 3, mouth: 'smile', chin: 5, lip: 5, under: pole, wear: plate(INK.leather), hat: worn('helmet', INK.leather) }),
  doumao: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2.2, open: 4, thick: 4, mouth: 'shout', beard: 5, lip: 2, under: braids, wear: tribal, hat: (p, team) => spike(p, INK.bronze, INK.guanzhong) }),
  zhangwei: person({ frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, chin: 6, lip: 3, wear: plate(INK.black), hat: iron(INK.iron, INK.guanzhong) }),
  yangang: person({ skin: INK.tan, frame: [22, 73, 13], brow: 1.4, open: 4, lip: 2, under: pole, wear: plate(INK.iron), hat: worn('helmet') }),
  yangren: person({ frame: [20, 74, 10], brow: 1, open: 5, chin: 3, lip: 4, under: bow, wear: plate(INK.bronze), hat: worn('helmet', INK.bronze) }),
  jiangyiqu: person({ frame: [20, 73, 11], brow: 1, open: 4, lip: 3, wear: plate(INK.leather), hat: worn('helmet') }),

  xushao: person({ skin: INK.pale, frame: [18, 74, 7], brow: 0.8, open: 3, nose: 13, chin: 12, lip: 6, wear: gown(INK.cream), hat: folded(INK.black), over: fan }),
  qiaoxuan: person({ frame: [20, 74, 10], brow: -0.4, open: 3, mouth: 'smile', beard: 12, hair: INK.snow, lip: 7, wear: gown(INK.han), hat: cap(INK.black) }),
  caosong: person({ skin: INK.pale, frame: [24, 74, 14], brow: 0.4, open: 3, mouth: 'smile', chin: 6, hair: INK.silver, lip: 5, wear: gown(INK.bronze), hat: cap(INK.black) }),
  uncleCao: person({ frame: [21, 73, 11], brow: 1.8, open: 3, mouth: 'frown', nose: 12, beard: 3, lip: 4, wear: gown(INK.leather), hat: cap(INK.black) }),
  xiandi: person({ skin: INK.pale, frame: [18, 71, 8], brow: -0.8, open: 5, mouth: 'frown', nose: 10, wear: gown(INK.black), hat: beadedCrown }),
  lvboshe: person({ skin: INK.tan, frame: [21, 73, 11], brow: -0.4, open: 3, mouth: 'smile', beard: 6, hair: INK.silver, lip: 4, wear: gown(INK.leather), hat: bare(INK.silver) }),
  bianshi: person({ skin: INK.pale, frame: [18, 72, 7], brow: 0, open: 4, thick: 1, nose: 10, lash: true, lip: null, wear: gown(INK.wei), hat: lady }),
  dingshi: person({ skin: INK.pale, frame: [19, 73, 8], brow: -0.8, open: 3, thick: 1, mouth: 'frown', nose: 10, lash: true, wear: gown(INK.stone), hat: lady }),
  caopi: person({ skin: INK.pale, frame: [20, 73, 10], brow: 1.2, open: 3, nose: 12, lip: 3, wear: gown(INK.wei), hat: cap(INK.black, INK.bronze) }),
  caozhi: person({ skin: INK.pale, frame: [18, 71, 7], brow: 0.4, open: 5, mouth: 'smile', nose: 11, wear: gown(INK.water), hat: folded(INK.wei) }),
  caochong: person({ skin: INK.pale, frame: [20, 68, 11], brow: -0.4, open: 6, mouth: 'smile', nose: 8, wear: gown(INK.wei), hat(p, team) { hairline(p, 32); for (const side of [-1, 1]) p.paint(ellipse(48 + side * 17, 11, 7, 7), INK.hair, { tone: 0.6, detail: strands }).paint(limb(48 + side * 13, 17, 2, 48 + side * 21, 17, 2), INK.rome, { tone: 0.8 }); } }),
  caozhang: person({ skin: INK.tan, frame: [22, 74, 14], brow: 2, open: 5, thick: 3, mouth: 'smile', hair: INK.yellow, beard: 2, lip: 2, wear: plate(INK.black), hat: worn('helmet', INK.black) }),
  chenlin: person({ frame: [19, 73, 9], brow: 0.8, open: 3, chin: 8, lip: 5, wear: gown(INK.hebei), hat: cap(INK.black) }),
  yangxiu: person({ skin: INK.pale, frame: [18, 72, 7], brow: 1, open: 4, mouth: 'smile', nose: 12, lip: 3, wear: gown(INK.leaf), hat: cap(INK.black) }),
  peasant: person({ skin: INK.tan, frame: [20, 72, 11], brow: -1, open: 4, mouth: 'smile', nose: 10, chin: 2, lip: 2, wear: gown(INK.stone), hat: worn('band') }),
  kongrong: person({ frame: [21, 74, 11], brow: 0.8, open: 3, mouth: 'smile', nose: 12, beard: 6, lip: 5, wear: gown(INK.han), hat: cap(INK.black) }),
  zhanglu: person({ skin: INK.pale, frame: [21, 74, 11], brow: -0.6, open: 4, mouth: 'smile', chin: 11, lip: 6, wear: gown(INK.guanzhong), hat: folded(INK.bamboo), over: beads }),
  simayi: person({ skin: INK.pale, frame: [19, 75, 9], brow: 1.6, open: 2, thick: 2, nose: 13, chin: 7, lip: 5, wear: gown(INK.black), hat: cap(INK.black, INK.steel) }),
};
