import {kits} from '../../docs/c9/kits.js';
import { relief } from '../../data/campaigns/relief.js';
import { INK } from './palette.js';
import { Pixels, curve, ellipse, limb, shape } from './pixels.js';
import { strands, tuft, background, robe, armor, head, features, moustache, hairline, warHelmet } from './portrait-parts.js';
import { ALEXANDER, make as reliefMacedonian } from './portraits-alexander.js';
import { CAESAR } from './portraits-caesar.js';
import { CAOCAO } from './portraits-caocao.js';
import { NAPOLEON } from './portraits-napoleon.js';
import { TANG, scroll, mirror, putou, round, strapHelm, wingHelm } from './portraits-tang.js';
import { CHUHAN } from './portraits-chuhan.js';
import { GORYEO } from './portraits-goryeo.js';
import { JOSEON } from './portraits-joseon.js';
import { MONGOL } from './portraits-mongol.js';
import { ROME } from './portraits-rome.js';
import { JEANNE, jack as fieldJack, fur as furCoat, chaperons, kettles } from './portraits-jeanne.js';
import { NOBUNAGA, k as fieldKabuto, lace as lacedArmor, chon as topHair, kamishimo as formalDress } from './portraits-nobunaga.js';
import { WANGGEON, brush } from './portraits-wanggeon.js';
import { WASHINGTON } from './portraits-washington.js';
import { WELLINGTON } from './portraits-wellington.js';
import { LIUBEI } from './portraits-liubei.js';
import { RICHARD } from './portraits-richard.js';
import { SCIPIO } from './portraits-scipio.js';
import { GYEONHWON } from './portraits-gyeonhwon.js';
import { GUANYU } from './portraits-guanyu.js';
import { ZHUGELIANG } from './portraits-zhugeliang.js';
import { HANXIN, slips, map as campaignMap } from './portraits-hanxin.js';
import { GIMYUSIN, scaled } from './portraits-gimyusin.js';
import { GYEBAEK } from './portraits-gyebaek.js';
import { EULJI } from './portraits-eulji.js';
import { GANGGAMCHAN } from './portraits-ganggamchan.js';
import { BOLIVAR } from './portraits-bolivar.js';
import { SULEIMAN } from './portraits-suleiman.js';
import { BELISARIUS } from './portraits-belisarius.js';
import { TIMUR } from './portraits-timur.js';
import { TRANHUNGDAO } from './portraits-tranhungdao.js';
import { BABUR } from './portraits-babur.js';
import { HIDEYOSHI } from './portraits-hideyoshi.js';
import { NELSON } from './portraits-nelson.js';
import { THUTMOSE } from './portraits-thutmose.js';
import { LAKSHMIBAI } from './portraits-lakshmibai.js';
import { GUANYIWU, deep, lacquer, bronze, coiffure } from './portraits-guanyiwu.js';
import { CYRUS } from './portraits-cyrus.js';
import { CHANDRAGUPTA } from './portraits-chandragupta.js';
import { CHARLEMAGNE } from './portraits-charlemagne.js';
import { ZHUYUANZHANG } from './portraits-zhuyuanzhang.js';
import { SUNDIATA, boubou, turban as riverWrap, dome as riverCap, padded as aksumPad, draped as aksumDrape } from './portraits-sundiata.js';
import { PACHACUTI, bob as looseHair } from './portraits-pachacuti.js';
import { ITZCOATL } from './portraits-itzcoatl.js';
import { BAIBARS } from './portraits-baibars.js';
import { GUSTAV, lobster as potHelm, doublet as officerCoat, cap as fieldCap, steel as breastplate, baton as staff, rapier } from './portraits-gustav.js';
import { SOBIESKI } from './portraits-sobieski.js';
import { jacket as fieldJacket, topknot as monKnot, wrapped as monCap, leafBook as leafPages, ankus as hookBN, paddle as oarBN } from './portraits-jayavarman.js';
import { BAYINNAUNG } from './portraits-bayinnaung.js';
import { ISMAIL } from './portraits-ismail.js';
import { SHERSHAH } from './portraits-shershah.js';
import { TUOBATAO } from './portraits-tuobatao.js';
import { LICUNXU } from './portraits-licunxu.js';
import { RAJENDRA } from './portraits-rajendra.js';
import { THEODORIC, scales as gothScales, woven as gothWoven } from './portraits-theodoric.js';
import { CLOVIS } from './portraits-clovis.js';
import { YUSUF, litham as faceVeil, hooded as desertJacket, hideShield as desertShield } from './portraits-yusuf.js';
import { ABDRAHMAN } from './portraits-abdrahman.js';
import { SUPPILULIUMA, mantle as hattiMantle, corslet as hattiCorslet, crested as hattiCrest, skull as hattiCap, letter as hattiLetter, curvedSword as hattiSword, reins as hattiReins } from './portraits-suppiluliuma.js';
import { SAMUDRAGUPTA } from './portraits-samudragupta.js';
import { EZANA, kerchief as aksumWrap, bandOn as aksumBand, roundShield as aksumShield } from './portraits-ezana.js';
import { HENRIIV } from './portraits-henriIV.js';
import { SELEUKOS } from './portraits-seleukos.js';
import { KULTEGIN, furHat as turkFur, lapel as turkLapel } from './portraits-kultegin.js';
import { TRINRING, chuba, sealed as tuboHelm, coiled as tuboWrap } from './portraits-trinring.js';
import { MURONGKE, furHelm as yanHelm } from './portraits-murongke.js';
import { GHORID, ghurHelm } from './portraits-ghorid.js';
import { SONNIALI } from './portraits-sonniali.js';
import { SVYATOSLAV, chain as rusMail, coned as rusHelm } from './portraits-svyatoslav.js';
import { CHARLESBOLD, saltire as burgundyCross, sallet as burgundyHelm, plate as steelPlate,
  pike as longPike, crossbow as fieldCrossbow, hammer as fieldHammer, linenRoll as fieldBandage } from './portraits-charlesbold.js';
import { JAGIELLO, bascinet, lamellar as balticScales, kepure, shelom } from './portraits-jagiello.js';
import { ASKIA } from './portraits-askia.js';
import { JAUME, coat as aragonCoat } from './portraits-jaume.js';
import { DAVIT, tabard as caucasusScales, kaftan as caucasusCoat, kipchak as steppeHat } from './portraits-davit.js';
import { ALOOMA } from './portraits-alooma.js';
import { KALOYAN, coat as asenMail, kuman as cumanCap } from './portraits-kaloyan.js';
import { AFONSO, coat as condadoMail } from './portraits-afonso.js';
import { RANJIT, dastar, ramrod as artilleryRod } from './portraits-ranjit.js';
import { BELA, striped as arpadMail } from './portraits-bela.js';
import { DUSAN, coat as serbianCoat } from './portraits-dusan.js';
import { AHMADSHAH, lungi as afghanWrap } from './portraits-ahmadshah.js';
import { OTTOKAR, coat as bohemianCoat } from './portraits-ottokar.js';
import { EUPATOR, tunic as ponticTunic } from './portraits-eupator.js';
import { MUMIN } from './portraits-mumin.js';
import { YAQUB } from './portraits-yaqub.js';
import { YANGGYU } from './portraits-yanggyu.js';
import { ELCID } from './portraits-elcid.js';
import { HAYREDDIN } from './portraits-hayreddinC5.js';
import { DORIA } from './portraits-doriaC5.js';
import { CORDOBA } from './portraits-cordobaAD.js';
import { BAYARD } from './portraits-bayard.js';
import { CHEOK } from './portraits-cheok.js';
import { GANNING } from './portraits-ganning.js';
import { MASAYUKI } from './portraits-masayuki.js';
import { XENOPHON } from './portraits-xenophon.js';
import { BAYEZID } from './portraits-bayezidY.js';
import { KOXINGA } from './portraits-koxinga.js';
import { AURELIAN } from './portraits-aurelian.js';
import { GOSEONJI } from './portraits-goseonji.js';
import { DERUYTER } from './portraits-deruyter.js';
import { PHILIP } from './portraits-philip.js';
import { LYTHUONGKIET } from './portraits-lythuongkiet.js';
import { CHARLES5 } from './portraits-charles5.js';
import { ASHURBANIPAL } from './portraits-ashurbanipal.js';
import { JAYAVARMAN } from './portraits-jayavarman.js';
import { SHAPUR } from './portraits-shapur.js';
import { YUEFEI } from './portraits-yuefei.js';
import { SUVOROV } from './portraits-suvorov.js';
import { BAIQI } from './portraits-baiqi.js';
import { NURHACI, winged2, kettle, felt, brigandine, gun, cannon } from './portraits-nurhaci.js';
import { HUOQUBING, iron as hanHelmet, chisel, felted, pelts } from './portraits-huoqubing.js';
import { QIJIGUANG, banded, abacus } from './portraits-qijiguang.js';
import { LIUYU, paired, dome, reins, longSword, herbs } from './portraits-liuyu.js';
import { GUOZIYI, furred } from './portraits-guoziyi.js';
import { LIYUANHAO, khitanHat, khitanLocks } from './portraits-liyuanhao.js';
import { AGUDA } from './portraits-aguda.js';
import { XIUGE } from './portraits-xiuge.js';
import { SURENA } from './portraits-surena.js';
import { ABUMUSLIM } from './portraits-abumuslim.js';
import { KRISHNADEVARAYA } from './portraits-krishnadevaraya.js';
import { YANGSU } from './portraits-yangsu.js';
import { GWANGGAETO } from './portraits-gwanggaeto.js';
import { VERCINGETORIX } from './portraits-vercingetorix.js';
import { SALADIN, nasals, spires, mailed, bow as portraitBow, winds as wrappedCloth, quilt as fieldQuilt, hairs as looseLocks, spear as staffSpear } from './portraits-saladin.js';
import { WEST } from './portraits-west.js';
import { flat } from './terrain.js';

// 장수 초상화. 생김새는 게임용 각색이며, 참고한 기록은 DEVELOPMENT_PLAN.md에 적는다.
// 지중해 쪽 인물은 portraits-west.js, 이순신 편의 인물은 portraits-joseon.js에 있다.

const DRAW = {
  // 높은 코와 멋진 수염, 대나무 껍질로 만든 관
  liubang(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 72 });
    p.paint(curve([[29, 56], [33, 66], [36, 82], [44, 93], [48, 97], [52, 93], [60, 82], [63, 66], [67, 56], [59, 64], [48, 65], [37, 64]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { nose: 13, mouth: 'smile', brow: 1.2 });
    moustache(p, 6);
    hairline(p, 35);
    p.paint(shape([[33, 24], [34, 3], [62, 3], [63, 24]], { round: 0.6 }), INK.bamboo, { detail: (x) => (Math.floor(x) % 5 === 0 ? -1.3 : 0.2) });
    p.paint(limb(30, 25, 3, 66, 25, 3), INK.bronze, { tone: 0.3 });
    p.paint(limb(24, 14, 1.6, 72, 14, 1.6), INK.bronze, { tone: 0.6 });
  },
  // 곤두선 머리카락과 부릅뜬 눈
  fankuai(p, team) {
    armor(p, team, INK.leather);
    p.paint(curve([[21, 48], [16, 34], [22, 32], [17, 18], [28, 20], [27, 6], [39, 13], [46, 1], [54, 12], [67, 4], [67, 18], [79, 17], [74, 31], [81, 34], [75, 48]]), INK.hair, { tone: 0.5, detail: strands });
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 14 });
    p.paint(curve([[24, 50], [25, 66], [33, 80], [41, 84], [48, 88], [55, 84], [63, 80], [71, 66], [72, 50], [65, 58], [58, 57], [48, 56], [38, 57], [31, 58]]), INK.hair, { tone: 0.5, detail: strands });
    features(p, INK.tan, { brow: 3, open: 6, thick: 4, mouth: 'shout', nose: 10 });
    p.paint(curve([[24, 33], [27, 20], [38, 14], [48, 12], [58, 14], [69, 20], [72, 33], [48, 30]]), INK.hair, { tone: 0.5, detail: strands, edge: false });
    p.paint(limb(24, 31, 4.4, 72, 31, 4.4), team, { tone: 0.5 });
  },
  xiahouying(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 73 });
    p.paint(curve([[41, 66], [48, 65], [55, 66], [53, 76], [48, 80], [43, 76]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 0.5, thick: 3 });
    moustache(p, 2);
    p.paint(curve([[44, 12], [36, 2], [48, -4], [60, 2], [52, 12]]), team, { tone: 0.3, detail: strands });
    warHelmet(p, team, INK.iron);
    p.paint(ellipse(48, 27, 5, 6), INK.bronze, { tone: 0.6 });
  },
  // 곱상한 얼굴의 책사
  zhangliang(p, team) {
    robe(p, INK.cream);
    p.paint(shape([[40, 70], [48, 86], [56, 70], [62, 72], [50, 100], [46, 100], [34, 72]], { round: 0.4 }), team);
    p.paint(curve([[27, 34], [22, 54], [24, 76], [32, 80], [33, 60], [31, 44]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [74, 54], [72, 76], [64, 80], [63, 60], [65, 44]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 18, chin: 71, jaw: 7 });
    features(p, INK.pale, { brow: 0.4, thick: 1, mouth: 'smile', nose: 10, lash: true });
    hairline(p, 33);
    p.paint(curve([[32, 24], [35, 6], [48, 1], [61, 6], [64, 24], [48, 21]]), INK.black, { tone: 0.7 });
    p.paint(limb(31, 24, 2.6, 65, 24, 2.6), team, { tone: 0.6 });
    p.paint(ellipse(48, 22, 3.6, 4), INK.chu, { tone: 1 });
  },
  // 큰 체격의 맹장
  xiangyu(p, team) {
    p.paint(curve([[4, 100], [8, 66], [20, 58], [76, 58], [88, 66], [92, 100]]), team, { tone: -0.8, detail: strands });
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 22, chin: 75, jaw: 14 });
    p.paint(curve([[27, 54], [29, 66], [37, 76], [48, 80], [59, 76], [67, 66], [69, 54], [62, 64], [48, 66], [34, 64]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 3, open: 4, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 1);
    p.paint(curve([[41, 14], [22, 4], [6, 12], [2, 34], [10, 26], [20, 22], [32, 22]]), team, { tone: 0.3, detail: strands });
    p.paint(curve([[55, 14], [74, 4], [90, 12], [94, 34], [86, 26], [76, 22], [64, 22]]), team, { detail: strands });
    warHelmet(p, team, INK.black);
    p.paint(shape([[48, 6], [57, 24], [52, 34], [44, 34], [39, 24]], { round: 0.8 }), INK.bronze, { tone: 0.7 });
  },
  zhoubo(p, team) {
    p.paint(limb(80, 28, 3, 66, 98, 3), INK.bronze).line(INK.cream, 4, 86, 30, 74, 96);
    armor(p, team, INK.leather);
    head(p, INK.tan, { wide: 21, chin: 73, jaw: 13 });
    p.paint(curve([[29, 56], [32, 68], [40, 77], [48, 80], [56, 77], [64, 68], [67, 56], [60, 65], [48, 67], [36, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 0.8, thick: 3, mouth: 'frown' });
    p.paint(ellipse(48, 9, 8, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 4.6, 69, 30, 4.6), team, { tone: 0.4 });
    p.paint(ellipse(48, 30, 4.5, 4.5), INK.bronze, { tone: 0.6 });
  },
  qinCaptain(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    features(p, INK.tan, { brow: -0.6, thick: 3, mouth: 'smile', nose: 10 });
    moustache(p, 5);
    p.paint(curve([[30, 24], [28, 6], [40, 10], [48, 2], [56, 10], [68, 6], [66, 24]]), team, { tone: 0.6, detail: strands });
    hairline(p, 34);
    p.paint(limb(28, 25, 3.4, 68, 25, 3.4), INK.bronze, { tone: 0.3 });
  },
  hanxin(p, team) {
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 19, chin: 73, jaw: 9 });
    p.paint(curve([[43, 66], [48, 65], [53, 66], [52, 80], [48, 87], [44, 80]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 1.8, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 3);
    p.paint(curve([[43, 8], [30, -2], [48, -6], [66, -2], [53, 8]]), team, { tone: 0.5, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(shape([[48, 12], [55, 26], [48, 34], [41, 26]], { round: 0.6 }), team, { tone: 0.8 });
  },
  guanying(p, team) {
    p.paint(limb(12, 20, 2.6, 26, 100, 3), INK.leather, { tone: 0.6 });
    p.paint(shape([[8, 2], [17, 18], [11, 24], [4, 18]], { round: 0.6 }), INK.steel);
    armor(p, team, INK.leather);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.tan, { brow: 2, thick: 3, mouth: 'calm' });
    p.paint(ellipse(48, 10, 7, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(curve([[69, 28], [82, 30], [90, 44], [82, 42], [76, 36], [68, 34]]), team, { tone: 0.2 });
    p.paint(limb(27, 30, 3.8, 69, 30, 3.8), team, { tone: 0.6 });
  },
  // 온몸에 상처를 입으며 싸운 장수
  caocan(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[28, 54], [31, 67], [40, 78], [48, 82], [56, 78], [65, 67], [68, 54], [60, 64], [48, 66], [36, 64]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.tan, { brow: 1.4, thick: 3, mouth: 'calm', nose: 11 });
    moustache(p, 3);
    p.line(INK.tan, 0, 62, 50, 67, 58).line(INK.tan, 4, 63, 50, 68, 58);
    p.paint(ellipse(48, 6, 6, 9), team, { tone: 0.4, detail: strands });
    warHelmet(p, team, INK.leather);
    p.paint(limb(37, 24, 2.2, 59, 24, 2.2), INK.bronze, { tone: 0.5 });
  },
  // 키가 크고 잘생긴 책사
  chenping(p, team) {
    robe(p, INK.far);
    p.paint(shape([[38, 71], [47, 90], [44, 100], [30, 76]], { round: 0.3 }), team, { tone: 0.3 });
    head(p, INK.pale, { wide: 19, chin: 73, jaw: 8 });
    p.paint(curve([[45, 67], [48, 66], [51, 67], [50, 78], [48, 84], [46, 78]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.pale, { brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 12 });
    moustache(p, 1);
    hairline(p, 34);
    p.paint(shape([[32, 25], [30, 7], [66, 7], [64, 25]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(flat(28, 5, 40, 4), INK.black, { tone: 1.2 });
    p.paint(limb(32, 25, 2.4, 64, 25, 2.4), team, { tone: 0.6 });
  },
  // 유방과 한날에 태어난 고향 친구
  luwan(p, team) {
    p.paint(curve([[4, 102], [8, 74], [24, 64], [72, 64], [88, 74], [92, 102]]), team, { tone: -0.6, detail: strands });
    armor(p, team, INK.bronze);
    head(p, INK.skin, { wide: 22, chin: 74, jaw: 14 });
    p.paint(curve([[30, 58], [34, 70], [42, 77], [48, 79], [54, 77], [62, 70], [66, 58], [58, 65], [48, 66], [38, 65]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: -0.5, open: 4, thick: 2, mouth: 'smile', nose: 10 });
    moustache(p, 1);
    p.paint(ellipse(48, 9, 9, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(39, 12, 2.4, 57, 12, 2.4), team, { tone: 0.6 });
    p.paint(limb(29, 6, 1.4, 67, 10, 1.4), INK.bamboo, { tone: 0.6 });
  },
  // 가장 먼저 성에 오른 장수
  lishang(p, team) {
    p.paint(limb(84, 14, 2.4, 74, 100, 2.8), INK.leather, { tone: 0.5 });
    p.paint(curve([[82, 14], [70, 10], [60, 18], [70, 20], [82, 24]]), team, { tone: 0.5, detail: strands });
    armor(p, team, INK.steel);
    head(p, INK.tan, { wide: 20, chin: 72, jaw: 12 });
    p.paint(curve([[36, 66], [48, 68], [60, 66], [57, 75], [48, 79], [39, 75]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.2, open: 4, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 5);
    p.paint(limb(48, 14, 3, 48, 0, 1.6), INK.bronze, { tone: 0.6 });
    p.paint(ellipse(48, 1, 7, 4), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(limb(30, 27, 1.8, 66, 27, 1.8), team, { tone: 0.8 });
  },
  // 유방의 옷을 입고 나선 장수
  jixin(p, team) {
    robe(p, INK.bronze);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.skin, { brow: 1.4, thick: 3, mouth: 'calm', nose: 12 });
    p.paint(curve([[37, 65], [48, 64], [59, 65], [55, 77], [48, 84], [41, 77]]), INK.hair, { tone: 0.6, detail: strands });
    p.line(INK.skin, -1, 43, 61, 53, 61);
    moustache(p, 3);
    hairline(p, 35);
    p.paint(shape([[35, 24], [36, 11], [60, 11], [61, 24]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(shape([[24, 11], [30, 6], [66, 6], [72, 11]], { round: 0.2 }), INK.black, { tone: 1 });
    for (const x of [26, 32, 64, 70]) p.line(INK.cream, 3, x, 12, x, 22).dot(team, 3, x - 1, 15, 3, 2).dot(team, 3, x - 1, 20, 3, 2);
    p.paint(limb(32, 25, 2.4, 64, 25, 2.4), INK.bronze, { tone: 0.6 });
  },
  // 고을 관리 출신의 재상
  xiaohe(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 73, jaw: 10 });
    p.paint(curve([[34, 62], [38, 74], [44, 90], [48, 94], [52, 90], [58, 74], [62, 62], [56, 66], [48, 67], [40, 66]]), INK.iron, { tone: -0.3, detail: strands });
    features(p, INK.skin, { brow: -0.4, open: 3, thick: 2, mouth: 'calm', nose: 11 });
    moustache(p, 6, INK.iron);
    hairline(p, 34);
    p.paint(shape([[33, 25], [37, 6], [59, 6], [63, 25]], { round: 0.6 }), INK.black, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? 0.8 : 0) });
    p.paint(limb(31, 25, 2.6, 65, 25, 2.6), INK.black, { tone: 1 });
    // 귀에 꽂은 붓
    p.paint(limb(70, 24, 1.5, 78, 50, 1.5), INK.bamboo).paint(ellipse(69, 21, 2, 4, -15), INK.hair, { tone: 0.6 });
  },
  lvhou(p, team) {
    robe(p, team);
    p.paint(curve([[27, 34], [23, 54], [27, 70], [34, 68], [32, 50], [32, 40]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [73, 54], [69, 70], [62, 68], [64, 50], [64, 40]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 18, chin: 71, jaw: 8 });
    features(p, INK.pale, { brow: 1.6, open: 4, thick: 1, mouth: 'calm', nose: 10, lash: true });
    p.dot(INK.han, 2, 44, 60, 8, 3).dot(INK.han, 0, 44, 61, 8, 1);
    p.paint(curve([[30, 22], [22, 8], [36, -2], [48, 4], [60, -2], [74, 8], [66, 22], [48, 18]]), INK.hair, { tone: 0.6, detail: strands });
    hairline(p, 33);
    p.paint(limb(18, 12, 1.4, 78, 12, 1.4), INK.bronze, { tone: 0.8 });
    for (const x of [19, 77]) p.line(INK.bronze, 4, x, 14, x, 26).paint(ellipse(x, 28, 2.4, 3), INK.chu, { tone: 1 });
    p.paint(ellipse(48, 14, 7, 6), INK.bronze, { tone: 0.6 }).paint(ellipse(48, 14, 2.6, 2.6), team, { tone: 1 });
  },
  // 예순이 넘은 유학자
  liyiji(p, team) {
    robe(p, INK.leather);
    head(p, INK.tan, { wide: 19, chin: 73, jaw: 11 });
    p.paint(curve([[28, 56], [30, 70], [38, 84], [48, 92], [58, 84], [66, 70], [68, 56], [59, 64], [48, 65], [37, 64]]), INK.silver, { tone: -0.3, detail: strands });
    features(p, INK.tan, { brow: 2, open: 5, thick: 2, mouth: 'shout', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 2, x, x < 48 ? 38 : 41, x + 11, x < 48 ? 41 : 37, 3);
    moustache(p, 3, INK.silver);
    hairline(p, 33, INK.silver);
    p.paint(curve([[29, 24], [31, 8], [40, 3], [56, 3], [65, 8], [67, 24], [48, 20]]), INK.black, { tone: 0.9 });
    p.paint(limb(28, 24, 3, 68, 24, 3), team, { tone: 0.2 });
  },
  liujing(p, team) {
    // 양가죽 옷
    robe(p, INK.cream);
    p.paint(curve([[20, 78], [36, 70], [46, 92], [40, 100], [26, 98]]), INK.sand, { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(curve([[76, 78], [60, 70], [50, 92], [56, 100], [70, 98]]), INK.sand, { detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    head(p, INK.tan, { wide: 19, chin: 71, jaw: 10 });
    features(p, INK.tan, { brow: 0.2, open: 5, thick: 2, mouth: 'frown', nose: 10 });
    p.paint(curve([[43, 65], [48, 64], [53, 65], [51, 73], [48, 76], [45, 73]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(ellipse(48, 9, 7, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(28, 30, 3, 68, 30, 3), team, { tone: 0.4 });
  },
  // 사수를 맡은 진나라 관리
  sishuiPing(p, team) {
    armor(p, team, INK.black);
    head(p, INK.pale, { wide: 20, chin: 72, jaw: 11 });
    features(p, INK.pale, { brow: 1, open: 3, thick: 2, mouth: 'frown', nose: 11 });
    moustache(p, 7);
    hairline(p, 35);
    p.paint(shape([[32, 26], [28, 6], [68, 10], [64, 26]], { round: 0.6 }), INK.black, { tone: 0.9 });
    p.paint(limb(30, 26, 2.8, 66, 26, 2.8), team, { tone: 0.8 });
    for (const x of [27, 69]) p.line(team, 3, x, 28, x === 27 ? 36 : 60, 72);
  },
  // 진나라의 마지막 명장
  zhanghan(p, team) {
    p.paint(curve([[6, 100], [10, 68], [22, 60], [74, 60], [86, 68], [90, 100]]), INK.black, { tone: -0.4, detail: strands });
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[30, 58], [33, 70], [42, 84], [48, 89], [54, 84], [63, 70], [66, 58], [58, 65], [48, 66], [38, 65]]), INK.iron, { tone: -0.2, detail: strands });
    features(p, INK.tan, { brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 12 });
    moustache(p, 5, INK.iron);
    p.paint(curve([[40, 12], [28, 2], [40, 0], [48, -6], [56, 0], [68, 2], [56, 12]]), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.iron);
    p.paint(shape([[40, 18], [56, 18], [53, 32], [43, 32]], { round: 0.6 }), INK.bronze, { tone: 0.5 });
  },
  // 털모자를 쓴 흉노의 선우
  modu(p, team) {
    p.paint(curve([[2, 104], [6, 78], [24, 68], [72, 68], [90, 78], [94, 104]]), INK.leather, { tone: 0.2, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(shape([[34, 72], [62, 72], [54, 100], [42, 100]], { round: 0.4 }), team, { tone: 0.2 });
    for (const x of [26, 70]) p.paint(curve([[x - 4, 50], [x + 4, 50], [x + 3, 82], [x, 90], [x - 3, 82]]), INK.hair, { tone: 0.6, detail: (px, y) => (Math.floor(y) % 7 < 1 ? -1.3 : 0.2) });
    head(p, INK.tan, { wide: 22, chin: 73, jaw: 13 });
    features(p, INK.tan, { brow: 2.6, open: 3, thick: 3, mouth: 'smile', nose: 11 });
    p.paint(curve([[43, 66], [48, 65], [53, 66], [51, 76], [48, 81], [45, 76]]), INK.hair, { tone: 0.6, detail: strands });
    moustache(p, 6);
    p.paint(curve([[28, 26], [32, 8], [48, 0], [64, 8], [68, 26]]), team, { tone: 0.2, detail: (x) => (Math.floor(x - 48) % 10 === 0 ? -1.1 : 0) });
    p.paint(curve([[20, 36], [22, 24], [48, 18], [74, 24], [76, 36], [48, 32]]), INK.cream, { tone: -0.6, detail: (x, y) => (tuft(x, y) ? -1 : 0.3) });
    p.paint(ellipse(48, 13, 5, 6), INK.bronze, { tone: 0.8 });
  },
  // 얼굴에 먹물로 새기는 형벌을 받았던 장수
  yingbu(p, team) {
    armor(p, team, INK.black);
    head(p, INK.tan, { wide: 23, chin: 75, jaw: 15 });
    p.paint(curve([[25, 54], [28, 68], [38, 79], [48, 82], [58, 79], [68, 68], [71, 54], [62, 65], [48, 67], [34, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.4, thick: 4, mouth: 'shout', nose: 11 });
    p.line(INK.night, 2, 60, 53, 67, 53, 2).line(INK.night, 2, 63, 50, 63, 57, 2).line(INK.night, 2, 30, 53, 36, 53, 2).line(INK.night, 2, 31, 56, 35, 56);
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(26, 29, 4.6, 70, 29, 4.6), INK.bronze, { tone: 0.2 });
    p.paint(shape([[48, 16], [55, 30], [41, 30]], { round: 0.6 }), team, { tone: 0.7 });
  },
  // 의심받으면서도 끝까지 싸운 장수
  zhonglimo(p, team) {
    p.paint(limb(82, 18, 2.6, 88, 50, 2.6), INK.bamboo).paint(limb(88, 50, 2.6, 80, 92, 2.6), INK.bamboo).line(INK.cream, 4, 81, 18, 79, 92);
    armor(p, team, INK.bronze);
    head(p, INK.tan, { wide: 19, chin: 74, jaw: 9 });
    p.paint(curve([[40, 65], [48, 66], [56, 65], [53, 80], [48, 90], [43, 80]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 6);
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 3.8, 69, 30, 3.8), INK.black, { tone: 0.8 });
    p.paint(ellipse(48, 30, 5, 4), team, { tone: 1 });
  },
  // 약속을 어기지 않기로 이름난 장수
  jibu(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.skin, { wide: 22, chin: 75, jaw: 14 });
    p.paint(curve([[30, 57], [33, 70], [42, 78], [48, 80], [54, 78], [63, 70], [66, 57], [58, 65], [48, 67], [38, 65]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: 0.9, open: 4, thick: 4, mouth: 'calm', nose: 12 });
    moustache(p, 2);
    p.paint(curve([[42, 14], [44, -2], [52, -2], [54, 14]]), team, { tone: 0.6, detail: strands });
    warHelmet(p, team, INK.steel);
    p.paint(shape([[38, 20], [58, 20], [48, 34]], { round: 0.5 }), team, { tone: 0.7 });
  },
  // 앞장서 달리는 맹장
  longju(p, team) {
    p.paint(limb(10, 10, 2.6, 20, 100, 3), INK.leather, { tone: 0.6 });
    p.paint(shape([[2, 6], [12, -4], [20, 8], [12, 24]], { round: 0.6 }), INK.steel);
    armor(p, team, INK.black);
    head(p, INK.tan, { wide: 22, chin: 73, jaw: 13 });
    p.paint(curve([[34, 64], [48, 67], [62, 64], [60, 73], [48, 79], [36, 73]]), INK.hair, { tone: 0.5, detail: strands });
    features(p, INK.tan, { brow: 2.8, open: 5, thick: 4, mouth: 'smile', nose: 10 });
    moustache(p, 0);
    p.paint(curve([[30, 22], [14, 12], [8, -2], [24, 2], [38, 14]]), INK.cream, { tone: 0.2 });
    p.paint(curve([[66, 22], [82, 12], [88, -2], [72, 2], [58, 14]]), INK.cream);
    warHelmet(p, team, INK.iron);
    p.paint(ellipse(48, 25, 6, 7), team, { tone: 0.8 });
  },
  // 못 가운데 숨어 지내던 호걸
  huanchu(p, team) {
    armor(p, team, INK.leather);
    p.paint(curve([[25, 40], [16, 52], [20, 74], [30, 78], [30, 56]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[71, 40], [80, 52], [76, 74], [66, 78], [66, 56]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.tan, { wide: 23, chin: 76, jaw: 15 });
    p.paint(curve([[25, 52], [27, 68], [36, 82], [48, 88], [60, 82], [69, 68], [71, 52], [62, 64], [48, 66], [34, 64]]), INK.leather, { tone: -0.6, detail: strands });
    features(p, INK.tan, { brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 10 });
    hairline(p, 35);
    p.paint(limb(26, 30, 4, 70, 30, 4), team, { tone: 0.6 });
    p.paint(curve([[70, 28], [84, 36], [86, 52], [79, 44], [70, 36]]), team, { tone: 0.1 });
    p.line(INK.tan, -1, 34, 49, 38, 58).line(INK.tan, 4, 35, 49, 39, 58);
  },
  // 이름이 전하지 않는 장군
  pujiangjun(p, team) {
    for (const [x, y] of [[8, 34], [15, 30], [22, 28]]) {
      p.line(INK.leather, 3, x, y, x + 8, y + 40, 2);
      p.paint(ellipse(x, y, 3, 7, -14), INK.cream);
    }
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 12 });
    p.paint(curve([[44, 66], [48, 65], [52, 66], [51, 82], [48, 90], [45, 82]]), INK.iron, { tone: -0.2, detail: strands });
    features(p, INK.skin, { brow: 0.6, open: 3, thick: 3, mouth: 'frown', nose: 11 });
    moustache(p, 7, INK.iron);
    warHelmet(p, team, INK.leather);
    p.paint(curve([[34, 14], [48, 2], [62, 14], [58, 20], [38, 20]]), INK.bronze, { tone: 0.5 });
  },
  dinggong(p, team) {
    p.paint(curve([[6, 100], [10, 70], [24, 62], [72, 62], [86, 70], [90, 100]]), INK.leather, { tone: -0.3, detail: strands });
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 72, jaw: 10 });
    features(p, INK.skin, { brow: -0.6, open: 4, thick: 2, mouth: 'frown', nose: 11 });
    moustache(p, 3);
    p.paint(ellipse(48, 8, 8, 9), INK.hair, { tone: 0.5 });
    hairline(p, 35);
    p.paint(limb(28, 29, 2.8, 68, 29, 2.8), INK.bronze, { tone: 0.6 });
    p.paint(shape([[40, 6], [56, 6], [54, 15], [42, 15]], { round: 0.5 }), team, { tone: 0.8 });
  },
  // 항우를 기른 작은아버지
  xiangliang(p, team) {
    armor(p, team, INK.bronze);
    p.paint(curve([[34, 74], [48, 82], [62, 74], [66, 84], [48, 94], [30, 84]]), INK.cream, { tone: -0.2 });
    head(p, INK.tan, { wide: 21, chin: 75, jaw: 12 });
    p.paint(curve([[29, 56], [32, 70], [41, 86], [48, 91], [55, 86], [64, 70], [67, 56], [59, 65], [48, 66], [37, 65]]), INK.iron, { tone: -0.1, detail: strands });
    features(p, INK.tan, { brow: 2, open: 3, thick: 3, mouth: 'calm', nose: 12 });
    moustache(p, 6, INK.iron);
    hairline(p, 34, INK.iron);
    p.paint(shape([[33, 25], [36, 4], [60, 4], [63, 25]], { round: 0.6 }), team, { tone: 0.5 });
    p.paint(limb(30, 25, 2.8, 66, 25, 2.8), INK.bronze, { tone: 0.6 });
  },
  songyi(p, team) {
    robe(p, INK.far);
    head(p, INK.pale, { wide: 21, chin: 72, jaw: 13 });
    features(p, INK.pale, { brow: 0.2, open: 2, thick: 2, mouth: 'smile', nose: 10 });
    p.paint(curve([[45, 67], [48, 66], [51, 67], [48, 80]]), INK.hair, { tone: 0.6 });
    moustache(p, 5);
    hairline(p, 33);
    p.paint(shape([[30, 25], [34, 2], [62, 2], [66, 25]], { round: 0.6 }), INK.black, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? 0.9 : 0) });
    p.paint(limb(28, 25, 3, 68, 25, 3), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(48, 17, 4, 5), team, { tone: 1 });
  },
  yuji(p, team) {
    robe(p, team);
    p.paint(curve([[27, 34], [21, 56], [22, 84], [32, 86], [33, 60], [31, 42]]), INK.hair, { tone: 0.5, detail: strands });
    p.paint(curve([[69, 34], [75, 56], [74, 84], [64, 86], [63, 60], [65, 42]]), INK.hair, { tone: 0.2, detail: strands });
    head(p, INK.pale, { wide: 17, chin: 70, jaw: 6 });
    features(p, INK.pale, { brow: 0.2, open: 4, thick: 1, mouth: 'calm', nose: 9, lash: true });
    p.dot(INK.han, 3, 45, 60, 6, 2).dot(INK.han, 1, 45, 62, 6, 1);
    hairline(p, 33);
    p.paint(ellipse(35, 11, 9, 9), INK.hair, { tone: 0.6 }).paint(ellipse(61, 11, 9, 9), INK.hair, { tone: 0.4 });
    p.paint(limb(33, 20, 1.8, 63, 20, 1.8), INK.bronze, { tone: 0.8 });
    for (const [x, y] of [[72, 14], [77, 18], [70, 20]]) p.paint(ellipse(x, y, 3.6, 3.6), INK.han, { tone: 1.2 });
    p.paint(ellipse(73, 17, 2, 2), INK.bronze, { tone: 1 });
  },
  // 진나라 승상 이사의 아들
  liyou(p, team) {
    armor(p, team, INK.black);
    head(p, INK.pale, { wide: 20, chin: 73, jaw: 10 });
    p.paint(curve([[42, 66], [48, 65], [54, 66], [52, 76], [48, 81], [44, 76]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.pale, { brow: 1.8, open: 3, thick: 2, mouth: 'calm', nose: 12 });
    moustache(p, 4);
    warHelmet(p, team, INK.iron);
    p.paint(shape([[42, 16], [44, 0], [52, 0], [54, 16]], { round: 0.6 }), team, { tone: 0.9 });
    p.paint(limb(36, 17, 2, 60, 17, 2), INK.bronze, { tone: 0.6 });
  },
  // 명장 왕전의 손자
  wangli(p, team) {
    armor(p, team, INK.steel);
    head(p, INK.skin, { wide: 21, chin: 74, jaw: 13 });
    p.paint(curve([[31, 60], [36, 72], [48, 78], [60, 72], [65, 60], [57, 66], [48, 67], [39, 66]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.skin, { brow: 2.2, open: 4, thick: 3, mouth: 'frown', nose: 12 });
    moustache(p, 2);
    p.paint(curve([[44, 12], [26, -2], [20, 14], [30, 12], [42, 20]]), team, { tone: 0.6, detail: strands });
    p.paint(curve([[52, 12], [70, -2], [76, 14], [66, 12], [54, 20]]), team, { tone: 0.4, detail: strands });
    warHelmet(p, team, INK.bronze);
    p.paint(ellipse(48, 24, 5, 8), INK.steel, { tone: 0.8 });
  },
  // 스스로 왕이 된 제나라 사람
  tianrong(p, team) {
    robe(p, team);
    p.paint(curve([[12, 80], [30, 70], [40, 96], [20, 100]]), INK.cream, { tone: -0.4, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    p.paint(curve([[84, 80], [66, 70], [56, 96], [76, 100]]), INK.cream, { tone: -0.6, detail: (x, y) => (tuft(x, y) ? -0.9 : 0.3) });
    head(p, INK.tan, { wide: 22, chin: 74, jaw: 14 });
    p.paint(curve([[28, 55], [31, 70], [40, 82], [48, 86], [56, 82], [65, 70], [68, 55], [60, 65], [48, 67], [36, 65]]), INK.hair, { tone: 0.6, detail: strands });
    features(p, INK.tan, { brow: 2.4, open: 4, thick: 3, mouth: 'shout', nose: 11 });
    hairline(p, 34);
    p.paint(shape([[34, 24], [30, 6], [48, 0], [66, 6], [62, 24]], { round: 0.6 }), INK.bronze, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0) });
    p.paint(ellipse(48, 14, 4, 5), team, { tone: 1 });
  },
  // 성을 지키다 끝내 항복하지 않은 관리
  zhouke(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 20, chin: 74, jaw: 12 });
    p.paint(curve([[33, 62], [37, 74], [44, 86], [48, 89], [52, 86], [59, 74], [63, 62], [56, 66], [48, 67], [40, 66]]), INK.silver, { tone: -0.7, detail: strands });
    features(p, INK.skin, { brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 12 });
    moustache(p, 4, INK.silver);
    hairline(p, 34);
    p.paint(shape([[32, 25], [34, 8], [62, 8], [64, 25]], { round: 0.6 }), INK.black, { tone: 0.8 });
    p.paint(limb(30, 25, 2.8, 66, 25, 2.8), team, { tone: 0.8 });
    p.paint(limb(62, 8, 1.6, 78, 2, 1.6), INK.bronze, { tone: 0.8 });
  },
  // 일흔 살의 책사
  fanzeng(p, team) {
    robe(p, team);
    head(p, INK.pale, { wide: 18, chin: 72, jaw: 8 });
    p.paint(curve([[31, 56], [33, 68], [37, 86], [48, 99], [59, 86], [63, 68], [65, 56], [58, 65], [48, 66], [38, 65]]), INK.silver, { detail: strands });
    features(p, INK.pale, { brow: 2, open: 3, thick: 2, mouth: 'frown', nose: 12 });
    for (const x of [33, 53]) p.line(INK.silver, 3, x, x < 48 ? 39 : 41, x + 11, x < 48 ? 42 : 38, 2);
    for (const x of [36, 55]) p.line(INK.pale, 1, x, 52, x + 6, 53);
    moustache(p, 8, INK.silver);
    hairline(p, 33, INK.silver);
    p.paint(curve([[33, 24], [36, 8], [48, 5], [60, 8], [63, 24], [48, 21]]), INK.black, { tone: 0.6 });
    p.paint(limb(32, 24, 2.4, 64, 24, 2.4), INK.bronze);
  },
  xiangzhuang(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 19, chin: 71, jaw: 8 });
    features(p, INK.skin, { brow: 2.6, thick: 2, mouth: 'frown' });
    p.paint(curve([[54, 10], [70, 8], [82, 20], [84, 40], [77, 34], [70, 22], [56, 18]]), INK.hair, { tone: 0.6, detail: strands });
    p.paint(ellipse(49, 11, 8, 7), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 30, 3.6, 69, 30, 3.6), team, { tone: 0.6 });
    p.paint(limb(12, 34, 2.8, 24, 98, 3.4), INK.steel).paint(limb(14, 74, 2.6, 27, 71, 2.6), INK.bronze);
  },
  xiangbo(p, team) {
    robe(p, team);
    head(p, INK.skin, { wide: 20, chin: 72 });
    p.paint(curve([[40, 65], [48, 64], [56, 65], [54, 80], [48, 86], [42, 80]]), INK.hair, { tone: 0.7, detail: strands });
    features(p, INK.skin, { brow: -1, thick: 2, mouth: 'calm' });
    moustache(p, 4);
    hairline(p, 34);
    p.paint(shape([[34, 24], [38, 8], [58, 8], [62, 24]], { round: 0.6 }), INK.black, { tone: 0.6 });
    p.paint(limb(32, 24, 2.6, 64, 24, 2.6), team, { tone: 0.7 });
  },
  soldierCavalry(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.tan, { wide: 19, chin: 71 });
    features(p, INK.tan, { brow: 1, thick: 2 });
    p.paint(curve([[46, 12], [34, 0], [20, 2], [12, 14], [22, 12], [36, 18]]), team, { tone: 0.3, detail: strands });
    warHelmet(p, team, INK.iron);
  },
  soldierInfantry(p, team) {
    armor(p, team, INK.iron);
    head(p, INK.skin, { wide: 19, chin: 71 });
    features(p, INK.skin, { brow: 0, thick: 2 });
    p.paint(ellipse(48, 7, 7, 6), team, { tone: 0.3 });
    warHelmet(p, team, INK.iron);
  },
  soldierArcher(p, team) {
    for (const [x, y] of [[76, 40], [83, 44], [89, 50]]) {
      p.line(INK.leather, 3, x, y, x - 8, y + 34, 2);
      p.paint(ellipse(x, y, 3, 7, 14), INK.cream);
    }
    armor(p, team, INK.leather);
    head(p, INK.skin, { wide: 19, chin: 71, jaw: 9 });
    features(p, INK.skin, { brow: 0.6, thick: 2 });
    p.paint(ellipse(48, 9, 8, 8), INK.hair, { tone: 0.5 });
    hairline(p, 34);
    p.paint(limb(27, 31, 4, 69, 31, 4), team, { tone: 0.5 });
  },
};

const ALL = { ...DRAW, ...CHUHAN, ...WEST, ...ROME, ...JOSEON, ...MONGOL, ...ALEXANDER, ...CAESAR, ...GORYEO, ...CAOCAO, ...NAPOLEON, ...TANG, ...SALADIN, ...JEANNE, ...WANGGEON, ...NOBUNAGA, ...WASHINGTON, ...LIUBEI, ...WELLINGTON, ...RICHARD, ...SCIPIO, ...GYEONHWON, ...VERCINGETORIX, ...GUANYU, ...ZHUGELIANG, ...HANXIN, ...GWANGGAETO, ...GIMYUSIN, ...GYEBAEK, ...EULJI, ...GANGGAMCHAN, ...BOLIVAR, ...SULEIMAN, ...BELISARIUS, ...TIMUR, ...TRANHUNGDAO, ...BABUR, ...HIDEYOSHI, ...NELSON, ...THUTMOSE, ...LAKSHMIBAI, ...GUANYIWU, ...CYRUS, ...CHANDRAGUPTA, ...CHARLEMAGNE, ...ZHUYUANZHANG, ...SUNDIATA, ...PACHACUTI, ...ASHURBANIPAL, ...JAYAVARMAN, ...SHAPUR, ...YUEFEI, ...SUVOROV, ...BAIQI, ...NURHACI, ...HUOQUBING, ...QIJIGUANG, ...LIUYU, ...GUOZIYI, ...LIYUANHAO, ...AGUDA, ...YANGSU, ...XIUGE, ...SURENA, ...ABUMUSLIM, ...KRISHNADEVARAYA, ...ITZCOATL, ...CHARLES5, ...BAIBARS, ...GUSTAV, ...SOBIESKI, ...BAYINNAUNG, ...ISMAIL, ...SHERSHAH, ...TUOBATAO, ...LICUNXU, ...RAJENDRA, ...THEODORIC, ...CLOVIS, ...YUSUF, ...ABDRAHMAN, ...SUPPILULIUMA, ...SAMUDRAGUPTA, ...EZANA, ...HENRIIV, ...SELEUKOS, ...KULTEGIN, ...TRINRING, ...MURONGKE, ...GHORID, ...SONNIALI, ...SVYATOSLAV, ...CHARLESBOLD, ...JAGIELLO, ...ASKIA, ...JAUME, ...DAVIT, ...ALOOMA, ...KALOYAN, ...AFONSO, ...RANJIT, ...BELA, ...AHMADSHAH, ...OTTOKAR, ...EUPATOR, ...MUMIN, ...YAQUB, ...YANGGYU, ...ELCID, ...HAYREDDIN, ...DORIA, ...CORDOBA, ...BAYARD, ...CHEOK, ...GANNING, ...MASAYUKI, ...XENOPHON, ...BAYEZID, ...KOXINGA, ...AURELIAN, ...GOSEONJI, ...DERUYTER, ...PHILIP, ...LYTHUONGKIET, ...DUSAN };

import { person as campaignPerson } from './portraits-goryeo.js';
import { pagri as campaignWrap } from './portraits-timur.js';
import { folded as headcloth } from './portraits-caocao.js';
for (const [id,[book,rank]] of Object.entries({
  "zhouyuGuard": [
    0,
    1
  ],
  "zhouyuBow": [
    0,
    2
  ],
  "zhouyuScout": [
    0,
    3
  ],
  "zhouyuAid": [
    0,
    4
  ],
  "yeon": [
    1,
    0
  ],
  "yeonGuard": [
    1,
    1
  ],
  "yeonBow": [
    1,
    2
  ],
  "yeonScout": [
    1,
    3
  ],
  "yeonAid": [
    1,
    4
  ],
  "guiscard": [
    2,
    0
  ],
  "guiscardGuard": [
    2,
    1
  ],
  "guiscardBow": [
    2,
    2
  ],
  "guiscardScout": [
    2,
    3
  ],
  "guiscardAid": [
    2,
    4
  ],
  "sunce": [
    3,
    0
  ],
  "sunceGuard": [
    3,
    1
  ],
  "sunceBow": [
    3,
    2
  ],
  "sunceScout": [
    3,
    3
  ],
  "sunceAid": [
    3,
    4
  ],
  "basilII": [
    4,
    0
  ],
  "basilIIGuard": [
    4,
    1
  ],
  "basilIIBow": [
    4,
    2
  ],
  "basilIIScout": [
    4,
    3
  ],
  "basilIIAid": [
    4,
    4
  ],
  "shivaji": [
    5,
    0
  ],
  "shivajiGuard": [
    5,
    1
  ],
  "shivajiBow": [
    5,
    2
  ],
  "shivajiScout": [
    5,
    3
  ],
  "shivajiAid": [
    5,
    4
  ],
  "williamI": [
    6,
    0
  ],
  "williamIGuard": [
    6,
    1
  ],
  "williamIBow": [
    6,
    2
  ],
  "williamIScout": [
    6,
    3
  ],
  "williamIAid": [
    6,
    4
  ],
  "subutaiGuard": [
    7,
    1
  ],
  "subutaiBow": [
    7,
    2
  ],
  "subutaiScout": [
    7,
    3
  ],
  "subutaiAid": [
    7,
    4
  ],
  "jangbogo": [
    8,
    0
  ],
  "jangbogoGuard": [
    8,
    1
  ],
  "jangbogoBow": [
    8,
    2
  ],
  "jangbogoScout": [
    8,
    3
  ],
  "jangbogoAid": [
    8,
    4
  ],
  "shaka": [
    9,
    0
  ],
  "shakaGuard": [
    9,
    1
  ],
  "shakaBow": [
    9,
    2
  ],
  "shakaScout": [
    9,
    3
  ],
  "shakaAid": [
    9,
    4
  ]
})) {
  const metal = [INK.bronze, INK.iron, INK.steel, INK.silver, INK.iron][rank];
  const plain = book === 9 || rank === 4;
  const hat = book === 9 ? (p, team) => {
    hairline(p,29);
    p.paint(limb(25,30,3,71,30,3), team);
    if (!rank) p.paint(ellipse(60,17,4,14,20),INK.cream);
  } : book === 5 ? campaignWrap({cloth:null,gem:INK.bronze})
    : plain || book === 8 || rank === 2 ? headcloth(null) : (p,t)=>warHelmet(p,t,metal);
  ALL[id] = campaignPerson({
    frame:[19+(book+rank)%4,72+rank,10+(book+2*rank)%4],
    skin:book===9?INK.mahogany:book===5?INK.umber:INK.skin,
    brow:1.6-rank*.25, nose:10+book%3, open:rank===1?3:4,
    beard:!rank && [2,4,5].includes(book)?1:null, lip:rank===1||(!rank&&[1,8].includes(book))?2:null,
    wear:plain?robe:(p,t)=>armor(p,t,metal), hat,
  });
}
// 윤관과 별무반. 장수는 짙은 눈썹과 수염, 치료관과 궁수는 두건으로 구분한다.
for (const [rank, suffix] of ['', 'Guard', 'Bow', 'Scout', 'Aid'].entries()) {
  const metal = [INK.steel, INK.iron, INK.steel, INK.silver, INK.iron][rank];
  ALL['yungwan'+suffix] = campaignPerson({
    frame:[22-rank,71+rank,10+(3+2*rank)%4], skin:INK.skin,
    brow:1.8-rank*.27, nose:12, open:rank===1?3:4,
    beard:rank===0?1:null, lip:rank===1?2:null,
    wear:rank===4?robe:(p,t)=>armor(p,t,metal),
    hat:rank===4||rank===2?headcloth(null):(p,t)=>warHelmet(p,t,metal),
  });
}

// 왈라키아 왕공의 붉은 모자와 구슬 띠
function princeCap(p,team) {
  hairline(p,32);
  p.paint(ellipse(48,19,23,13),team);
  p.paint(limb(25,26,4,71,26,4),INK.bronze);
  for(let x=28;x<71;x+=5) p.paint(ellipse(x,26,1.6,1.6),INK.cream);
  p.paint(ellipse(48,23,5,6),INK.bronze).paint(ellipse(48,23,2.8,4),INK.rome);
}
ALL.vladIII = campaignPerson({frame:[20,76,11],skin:INK.skin,brow:2,open:5,nose:14,lip:7,wear:robe,hat:princeCap});
for (const [rank,suffix] of ['Guard','Bow','Scout','Aid'].entries()) {
  const metal=[INK.iron,INK.steel,INK.bronze,INK.silver][rank];
  ALL['vladIII'+suffix]=campaignPerson({frame:[23-rank,76-rank,13-rank],brow:1.8-rank*.23,open:3+rank%2,nose:12-rank,
    lip:rank===0?5:1,beard:rank===3?3:null,wear:rank===3?robe:(p,t)=>armor(p,t,metal),
    hat:rank%2?headcloth(metal):(p,t)=>warHelmet(p,t,metal)});
}

ALL.zizka = campaignPerson({frame:[22,77,12],skin:INK.pale,brow:2,open:2,nose:13,beard:7,hair:INK.silver,wear:(p,t)=>armor(p,t,INK.iron),hat:(p,t)=>warHelmet(p,t,INK.steel)});
for (const [rank,suffix] of ['Guard','Bow','Scout','Aid'].entries()) {
  const metal=[INK.iron,INK.steel,INK.bronze,INK.silver][rank];
  ALL['zizka'+suffix]=campaignPerson({frame:[22-rank,75-rank,13-rank],brow:1.8-rank*.23,open:3+rank%2,nose:14-rank,
    lip:rank===0?5:1,beard:rank===3?3:null,wear:rank===3?robe:(p,t)=>armor(p,t,metal),
    hat:rank%2?headcloth(metal):(p,t)=>warHelmet(p,t,metal)});
}
// 열전 118~130의 신규 장수. 기존 장수는 원래 그림을 유지한다.
import { man as uniformPortrait } from './portraits-napoleon.js';
const campaignFaces = [
  ['hamilcar',22,13,5], ['spartacus',24,15,3], ['jeongji',21,14,4],
  ['akbar',22,12,5], ['banchao',20,12,4], ['garibaldi',22,12,5],
  ['leloi',21,13,3], ['peterI',19,12,4], ['charlesXII',20,10,3],
  ['hodong',18,9,5], ['haraldIII',24,14,4], ['khalid',23,12,4],
];
for (const [i,[hero,width,jaw,eyes]] of campaignFaces.entries()) {
  for (const [rank,suffix] of ['','Guard','Bow','Scout','Aid'].entries()){
    const id=hero+suffix;
    const frame=[width-(rank%2),72+rank,jaw];
    const look={frame,brow:2-i*.09-rank*.16,open:eyes,nose:10+(i+rank)%6};
    if(['garibaldi','peterI','charlesXII'].includes(hero)){
      const coat=({garibaldi:'rome',peterI:'russia',charlesXII:'vasa'})[hero];
      ALL[id]=uniformPortrait({...look,skin:INK.pale,hair:hero==='charlesXII'?'straw':hero==='garibaldi'?'hazel':'hair',
        thick:rank%3+2,whisker:hero==='charlesXII'||rank===2?undefined:'w',
        hat:rank===4||hero==='garibaldi'?'bare:short':'bicorne:snow',wear:'coat:'+coat+':cream'});
      continue;
    }
    const metal=i<2?INK.bronze:INK.steel;
    const wrapped=['akbar','khalid'].includes(hero);
    const plain=rank===4||hero==='hodong'||hero==='spartacus';
    ALL[id]=campaignPerson({...look,
      skin:wrapped?INK.tan:hero==='haraldIII'?INK.pale:INK.skin,
      beard:rank||hero==='hodong'?null:hero==='haraldIII'?10:4+i%5,
      wear:plain?robe:(p,t)=>armor(p,t,metal),
      hat:wrapped?campaignWrap({cloth:null,gem:INK.bronze}):plain||rank===2?headcloth(null):(p,t)=>warHelmet(p,t,metal)});
  }
}

// 라우타로 편의 직물과 배색은 게임용이다. 멕시카의 관과 귀 장식은 쓰지 않는다.
for (const [rank,suffix] of ['', 'Guard', 'Bow', 'Scout', 'Aid'].entries()) {
  const band = [INK.rome,INK.leaf,INK.sand,INK.night,INK.cream][rank];
  const cloth = [INK.night,INK.adobe,INK.leaf,INK.sand,INK.night][rank];
  const stitch = (x,y) => Math.floor(x + y * .3) % 5 === 0 ? -1 : 0;
  ALL['lautaro'+suffix] = campaignPerson({
    skin:INK.tan,frame:[20+rank%3,72+rank,10+rank%4],open:rank===4?3:5,
    brow:1.6-rank*.24,thick:rank===1?3:2,nose:11+rank%3,
    under:rank===2?portraitBow:null,
    wear(p) {
      p.paint(curve([[1,104],[8,83],[32,73],[64,73],[88,83],[95,104]]),cloth,{tone:.6,detail:stitch});
      for (const side of [-1,1]) {
        p.paint(limb(48+side*22,76,5,48+side*12,101,5),band,{tone:.4,detail:stitch});
        for (let j=0;j<3;j++) p.line(INK.cream,4,48+side*(22-3*j),80+8*j,48+side*(16-3*j),82+8*j,1.6);
      }
    },
    hat(p) {
      looseHair(rank===4?INK.silver:INK.hair,78-rank*4)(p);
      p.paint(limb(23,28,5,73,28,5),band,{tone:.6,detail:stitch});
      for(let x=27;x<=67;x+=8) p.line(INK.cream,4,x,30,x+4,26,1.8);
    },
  });
}

const laterFaces = [
  ["alaung", 182, false],
  ["quangTrung", 181, false],
  ["cortesC5", 178, true],
  ["nzinga", 177, false],
  ["menelikII", 176, false],
  ["samori", 175, false],
  ["uzunAq", 172, false],
  ["tipu", 171, true],
  ["bajirao", 170, false],
  ["ghazniM", 169, false],
  ["jalal", 168, true],
  ["batu", 167, false],
  ["jebe", 166, true],
  ["ney", 165, true],
  ["savoyE", 164, false],
  ["hunyadi", 163, false],
  ["guesclin", 162, false],
  ["blackPrince", 161, false],
  ["skanderbeg", 160, false],
  ["trajan", 159, false],
  ["germanicus", 158, false],
  ["sulla", 157, true],
  ["antonius", 156, true],
  ["yuanKhan", 155, false],
  ["moriM", 154, false],
  ["honda", 153, true],
  ["shimazu", 152, true],
  ["sanadaN", 151, true],
  ["xuda", 150, true],
  ["xuerengui", 149, true],
  ["limu", 148, false],
  ["wangjian", 147, false],
  ["xuhuang", 146, true],
  ["xiahouyuan", 145, true],
  ["dengai", 144, false],
  ["lvmeng", 143, true],
  ["zhanghe", 142, true],
  ["sunjian", 141, false],
  ["eungha", 140, false],
  ["giryong", 139, false],
  ["gwakjaeu", 138, true],
  ["sinrip", 137, false],
  ["daejo", 136, false],
  ["heukchi", 135, true],
  ["ansiLord", 134, true],
  ["kimjong", 133, false],
];
for (const [hero,n,existing] of laterFaces) {
  for (const [rank,suffix] of ['','Guard','Bow','Scout','Aid'].entries()) {
    if (!rank && existing) continue;
    const face={frame:[18+n%6,71+rank,9+Math.floor(n/6)%7],open:3+(n+rank)%3,
      brow:.35+((n+3*rank)%13)*.13,nose:10+(n+rank)%6};
    const id=hero+suffix;
    if([164,165,171].includes(n)){
      ALL[id]=uniformPortrait({...face,skin:INK.pale,hair:'hazel',thick:3,hat:rank===4?'bare:short':'bicorne:snow',wear:'coat:france:cream'});
      continue;
    }
    const warm=n>=168 && n!==181 && n!==178;
    const plain=rank===4||[133,175,176,177].includes(n);
    const metal=n>=147&&n<=148||n>=156&&n<=159?INK.bronze:INK.steel;
    ALL[id]=campaignPerson({...face,skin:n>=175&&n<=177?INK.umber:warm?INK.tan:INK.skin,
      beard:rank||n===177?null:3+n%6,
      hat:n>=168&&n<=172?campaignWrap({cloth:null,gem:INK.bronze}):plain||rank===2?headcloth(null):(p,t)=>warHelmet(p,t,metal),
      wear:plain?robe:(p,t)=>armor(p,t,metal)});
  }
}
import { close as cropHair, sash as khmerSash, jacket as khmerJacket, topknot as khmerKnot } from './portraits-jayavarman.js';
import { both, kulah, lamellae, spangen, caftan as reliefCaftan } from './portraits-belisarius.js';
import { wound as reliefTurban, coat as punjabCoat } from './portraits-timur.js';
import { quilted as reliefQuilt, draped as tamilDrape, sideKnot as tamilKnot, turban as tamilWrap } from './portraits-chandragupta.js';
import { kullayi, padded as reliefPadded, letterVj } from './portraits-krishnadevaraya.js';
import { cotton as cottonIz, cottonHat, knot as knotIz, tilma, buckler as bucklerIz, bow as bowIz, blade as bladeIz } from './portraits-itzcoatl.js';
import { cuirass as reliefCuirass, beret as reliefBeret, morion as reliefMorion, musket as reliefMusket, burgonet as reliefBurgonet } from './portraits-suleiman.js';

// 33묶음까지의 얼굴 번호는 유지한다. 앞에 새 열전을 넣어도 다른 편의 장수가 바뀌지 않게 편별로 센다.
const originalFaces={
  charlemagne:0, zhuyuanzhang:3, sundiata:5, pachacuti:7, ashurbanipal:9, timur:12, tranhungdao:18,
  babur:23, hashiba:28, nelson:32, eulji:35, ganggamchan:42, suleiman:46, gimyusin:50, gyebaek:54,
  jiangwei:55, choiyeong:59, zhangliao:63, gimchunchu:67, simayi:71, luxun:75, zhaoyun:79,
  zhangfei:83, lvbu:87, weiqing:90, shingen:94, lijingTang:97, pompey:101,
};
// 대역도 소속 열전의 옷과 장비를 유지한다. 도감에서 같은 배경을 씌워도 역할을 알아볼 수 있게 한다.
function reliefGear(book,name,i){
  const base={baiqi:INK.qinguo,nurhaci:INK.manju,huoqubing:INK.han,qijiguang:INK.daming,liuyu:INK.beifu,
    guoziyi:INK.tang,yangsu:INK.sui,liyuanhao:INK.tangut,xiuge:INK.khitan,aguda:INK.wanyan,
    surena:INK.parthia,abumuslim:INK.abbasid,krishnadevaraya:INK.vijaya,itzcoatl:INK.mexica,charles5:INK.kaiser,
    dusan:INK.nemanjic,ahmadshah:INK.durrani,ottokar:INK.premysl,mumin:INK.muwahhid,
    alooma:INK.bornu,kaloyan:INK.asenid,afonso:INK.borgonha,ranjit:INK.khalsa,bela:INK.arpad,
    charlesbold:INK.toison,jagiello:INK.jagiellon,askia:INK.songhai,jaume:INK.aragon,davit:INK.georgia,
    trinring:INK.tubo,murongke:INK.murong,ghorid:INK.ghorid,sonniali:INK.songhai,svyatoslav:INK.rusi,
    samudragupta:INK.gupta,ezana:INK.aksum,henriIV:INK.navarre,kultegin:INK.turk,
    theodoric:INK.goth,clovis:INK.merovi,yusuf:INK.murabit,abdrahman:INK.umayyad,suppiluliuma:INK.hatti,
    ismail:INK.safavid,shershah:INK.sur,tuobatao:INK.tuoba,licunxu:INK.hedong,rajendra:INK.chola,
    baibars:INK.bahri,gustav:INK.vasa,sobieski:INK.rzecz,bayinnaung:INK.taungoo,ieyasu:INK.tokugawa}[book];
  const cloth=[base,INK.night,INK.leather,INK.jujube,INK.water][i%5];
  const trim=[INK.bronze,INK.silver,INK.rome][i%3];
  const steel=i%2?INK.iron:INK.steel;
  const mounted=/기병|기마|기수/.test(name);
  const advisor=/참모|서기|군정관|막료|서리|사신/.test(name);
  const carried=advisor?scroll:/궁기병|궁수/.test(name)?portraitBow:mounted?reins:/창병|장창|창대장/.test(name)?staffSpear:longSword;
  const medic=/의무|의원|군의/.test(name);
  if(book==='dusan'||book==='ottokar'){
    const hair=[INK.hair,INK.leather,INK.ginger,INK.sand][i%4];
    const surcoat=book==='dusan'?serbianCoat(i%3?INK.rome:cloth,base,'eagle'):
      bohemianCoat(i%2?INK.rome:base,i%3?INK.snow:cloth,'bar');
    return {skin:i%3?INK.pale:INK.skin,hair,wear:advisor?furCoat(cloth,INK.hide):surcoat,
      hat:advisor?looseLocks(hair):i%3?nasals(steel,cloth):mailed(steel),over:carried};
  }
  if(book==='ahmadshah'){
    return {skin:i%3?INK.tan:INK.skin,hair:i%4?INK.hair:INK.iron,beard:4+i%7,lip:5+i%5,
      wear:reliefCaftan(cloth,trim),hat:afghanWrap({cloth:i%2?INK.cream:cloth,peak:base,left:i%3===0}),
      under:/총병/.test(name)?reliefMusket:carried};
  }
  if(book==='mumin'){
    return {skin:i%3?INK.tan:INK.umber,hair:i%4?INK.hair:INK.iron,
      wear:advisor?reliefCaftan(INK.cream,trim):i%2?desertJacket(cloth,trim):fieldQuilt(cloth,base),
      hat:mounted&&i%2?spires(steel,cloth):wrappedCloth(i%3?INK.snow:INK.sand,{tail:true,cap:cloth}),over:carried};
  }
  if(book==='alooma'){
    const over=medic?fieldBandage:/총병/.test(name)?gun:carried;
    return {skin:i%2?INK.mahogany:INK.umber,over,
      wear:medic||advisor?boubou(cloth,INK.sand):aksumPad(i%2?base:cloth,i%3?INK.cream:INK.sand),
      hat:mounted&&i%2?riverCap(steel,{band:cloth}):riverWrap(i%3?cloth:INK.cream,{tail:true})};
  }
  if(book==='ranjit'){
    const under=/총병/.test(name)?reliefMusket:/포병|화포/.test(name)?artilleryRod:medic?fieldBandage:carried;
    return {skin:i%3?INK.tan:INK.umber,hair:i%4?INK.hair:INK.iron,beard:5+i%7,lip:5+i%6,
      wear:punjabCoat(i%2?INK.cream:cloth,base,trim),hat:dastar({cloth:i%3?cloth:base,under:i%2?INK.snow:INK.sand}),under};
  }
  if(book==='kaloyan'||book==='afonso'||book==='bela'){
    const hair=[INK.hair,INK.leather,INK.ginger,INK.sand][i%4],steppe=/궁기병|정찰궁수/.test(name);
    const civil=medic||advisor;
    const tabard=book==='kaloyan'?asenMail(base,trim,i%2?'bar':'cross'):
      book==='afonso'?condadoMail(i%2?INK.snow:cloth,i%2?base:INK.snow,'bar'):
      arpadMail(undefined,i%3?base:cloth,i%2?INK.cream:trim);
    return {skin:book==='afonso'&&i%3===0||steppe?INK.tan:i%2?INK.pale:INK.skin,hair,
      wear:civil?furCoat(cloth,INK.hide):steppe?reliefCaftan(cloth,trim):tabard,
      hat:civil?looseLocks(hair):steppe?cumanCap(cloth,INK.hide):i%3?nasals(steel,cloth):mailed(steel),
      over:medic?fieldBandage:carried};
  }
  if(book==='charlesbold'||book==='jagiello'){
    const hair=[INK.leather,INK.ginger,INK.sand,INK.hair][i%4];
    const civil=advisor||/의원|의무|군의/.test(name), engineer=/공성|포병|화포|공병/.test(name);
    const light=/궁수|궁병|석궁/.test(name)||engineer;
    const over=civil?(advisor?scroll:fieldBandage):engineer?fieldHammer:/석궁/.test(name)?fieldCrossbow:
      /창병|창대장|장창/.test(name)?longPike:carried;
    if(book==='charlesbold')return {skin:i%3?INK.pale:INK.skin,hair,over,
      wear:civil?furCoat(cloth,INK.hide):light||!mounted?burgundyCross(INK.water,INK.snow):steelPlate(steel,base),
      hat:civil?chaperons(cloth,trim):burgundyHelm(steel,cloth,i%2?null:INK.snow)};
    const east=/리투아니아|루테니아|궁기병/.test(name);
    return {skin:i%3?INK.pale:INK.skin,hair,over,
      wear:civil?furCoat(cloth,INK.hide):east?balticScales(steel,base):light?fieldJack(cloth):steelPlate(steel,cloth),
      hat:civil?kepure(cloth,INK.hide,hair):east?shelom(steel,trim):light?kettles(steel,base):bascinet(steel,trim,i%2?null:base)};
  }
  if(book==='jaume'){
    const light=advisor||/의무|공성|공병|투석/.test(name);
    return {skin:i%2?INK.tan:INK.skin,hair:i%3?INK.leather:INK.hair,
      wear:light?fieldJack(cloth):aragonCoat(cloth,i%2?INK.rome:base,'bar'),
      hat:advisor?looseLocks(INK.leather):light?kettles(steel,cloth):i%3?nasals(steel,base):mailed(steel),
      over:/공성|공병|투석/.test(name)?fieldHammer:/의무/.test(name)?fieldBandage:carried};
  }
  if(book==='davit'){
    const steppe=/궁기병/.test(name),civil=advisor||/의무|의원|군의/.test(name);
    return {skin:i%3?INK.skin:INK.tan,wear:civil||steppe?caucasusCoat(cloth,trim):caucasusScales(cloth,trim),
      hat:steppe?steppeHat(base,INK.hide,INK.hair):civil?looseLocks(INK.leather):i%2?spires(steel,base):mailed(steel),
      over:civil&&!advisor?fieldBandage:carried};
  }
  if(book==='trinring'){
    return {skin:i%2?INK.tan:INK.umber,wear:advisor?chuba(cloth,trim):scaled(steel,base),
      hat:advisor||i%3===1?tuboWrap(cloth,trim):tuboHelm(steel,cloth),over:carried};
  }
  if(book==='murongke'){
    return {skin:i%2?INK.skin:INK.tan,wear:advisor?felted(cloth,INK.cream):scaled(steel,cloth),
      hat:advisor?headcloth(base):yanHelm(steel,i%3?base:null,i%2?INK.hide:INK.sand),over:carried};
  }
  if(book==='ghorid'){
    return {skin:i%3?INK.tan:INK.umber,wear:advisor?reliefCaftan(cloth,trim):fieldQuilt(cloth,trim),
      hat:advisor||i%4===2?wrappedCloth(INK.cream,{tail:true,cap:base}):ghurHelm(cloth,steel,trim),over:carried};
  }
  if(book==='askia'){
    const lining=i%2?INK.sand:INK.water;
    return {skin:i%2?INK.umber:INK.mahogany,
      wear:advisor?boubou(cloth,lining):aksumPad(lining,i%3?cloth:INK.leather),
      hat:advisor||i%2?riverWrap(i%3?INK.cream:cloth,{tail:true}):riverCap(cloth,{band:lining}),over:carried};
  }
  if(book==='sonniali'){
    return {skin:i%2?INK.mahogany:INK.umber,wear:advisor||i%3===2?boubou(cloth,INK.cream):aksumPad(i%2?INK.cream:cloth,base),
      hat:i%3?riverWrap(i%2?base:INK.cream,{tail:true}):riverCap(cloth,{band:trim}),over:carried};
  }
  if(book==='svyatoslav'){
    const hair=[INK.sand,INK.leather,INK.ginger][i%3];
    return {skin:INK.pale,hair,wear:advisor?gothWoven(cloth,trim):rusMail(cloth),
      hat:advisor||i%3===2?looseLocks(hair):rusHelm(steel,trim,i%2?null:base),over:carried};
  }
  if(book==='samudragupta'){
    return {skin:i===2?INK.umber:INK.tan,wear:advisor?tamilDrape(INK.tan,INK.cream,base,1):reliefQuilt(cloth,trim),
      hat:tamilWrap(advisor?INK.cream:base,trim,null,40+i*8),over:advisor?leafPages:mounted?reins:longSword};
  }
  if(book==='ezana'){
    return {skin:i?INK.mahogany:INK.umber,wear:i?aksumDrape(INK.cream,false):aksumPad(INK.cream,base),
      hat:i?aksumBand(base):aksumWrap(base,INK.bronze),under:i?portraitBow:reins,over:i?null:aksumShield(base)};
  }
  if(book==='henriIV'){
    const gun=/총병/.test(name),hair=[INK.leather,INK.ginger,INK.hair,INK.sand][i%4];
    return {skin:i%4?INK.pale:INK.skin,hair,wear:advisor||gun?officerCoat(cloth,trim):reliefCuirass(steel,base),
      hat:advisor?reliefBeret(cloth):mounted?reliefBurgonet(steel,i%3?base:cloth,trim):reliefMorion(steel,i%2?null:cloth),
      over:advisor?campaignMap:gun?reliefMusket:/포병/.test(name)?staff:/창병|장창|창대장/.test(name)?staffSpear:mounted?reins:rapier};
  }
  if(book==='kultegin'){
    return {skin:i%2?INK.skin:INK.tan,wear:i%2?lamellae(steel,base):turkLapel(cloth,INK.cream,trim),
      hat:turkFur(i%3?base:cloth,i%2?INK.sand:INK.leather,trim),
      over:advisor?scroll:/궁기병/.test(name)?portraitBow:mounted?reins:staffSpear};
  }
  if(book==='theodoric'||book==='clovis'){
    const colors=book==='clovis'?[INK.ginger,INK.sand,INK.leather]:[INK.leather,INK.ginger,INK.black];
    const hair=colors[i%3];
    return {skin:i%2?INK.skin:INK.pale,hair,
      wear:advisor?gothWoven(base,trim):i%2?gothScales(steel,base):lamellae(steel,cloth),
      hat:advisor||i%3===2?looseLocks(hair):spangen({metal:steel,band:trim,plume:i%2?base:null}),
      over:advisor?scroll:mounted?reins:/창병|장창/.test(name)?staffSpear:longSword};
  }
  if(book==='yusuf'||book==='abdrahman'){
    const veil=book==='yusuf';
    const wrap=veil?[INK.cream,INK.black,base][i%3]:cloth;
    return {skin:veil?[INK.tan,INK.umber,INK.mahogany][i%3]:[INK.tan,INK.skin,INK.umber][i%3],
      wear:veil&&i%2?desertJacket(cloth,trim):advisor?reliefCaftan(base,trim):fieldQuilt(cloth,trim),
      hat:wrappedCloth(wrap,{tail:!veil,cap:i%2?base:INK.cream}),
      under:advisor?null:/궁기/.test(name)?portraitBow:/창병/.test(name)?staffSpear:mounted?null:longSword,
      over:veil?both(faceVeil(wrap),mounted?reins:desertShield(cloth)):advisor?scroll:mounted?reins:null};
  }
  if(book==='suppiluliuma'){
    const hair=i%3?INK.hair:INK.leather;
    return {hair,skin:i%3?INK.tan:INK.skin,lip:null,chin:null,beard:null,
      wear:advisor?hattiMantle(base,trim):hattiCorslet(INK.bronze,cloth),
      hat:advisor||i%3===2?hattiCap(cloth,hair,trim):hattiCrest(cloth,hair,base),
      under:advisor?hattiLetter:/전차/.test(name)?hattiReins:/궁수/.test(name)?portraitBow:/창병/.test(name)?staffSpear:hattiSword};
  }
  if(book==='ismail'||book==='shershah'){
    const civil=advisor||/의관/.test(name);
    const clothBand=book==='ismail'?INK.rome:base;
    return {skin:book==='shershah'?[INK.tan,INK.umber,INK.mahogany][i%3]:i%2?INK.tan:INK.skin,
      wear:civil?reliefCaftan(cloth,trim):i%2?lamellae(steel,base):reliefQuilt(cloth,trim),
      hat:civil||i%3?reliefTurban({cloth,peak:clothBand}):spangen({metal:steel,band:clothBand}),
      over:/의관/.test(name)?herbs:civil?scroll:/궁|사냥/.test(name)?portraitBow:mounted?reins:longSword};
  }
  if(book==='tuobatao'||book==='licunxu'){
    const north=book==='tuobatao';
    if(advisor)return {wear:north?felted(cloth,base):round(cloth),hat:north?headcloth(base):p=>putou(p,INK.black,trim),over:scroll};
    return {wear:north&&i%3===0?felted(cloth,base):north||i%2?scaled(steel,base):mirror(steel,trim),
      hat:north?kulah({cloth,band:trim}):p=>strapHelm(p,steel,cloth),
      over:/궁/.test(name)?portraitBow:mounted?reins:longSword};
  }
  if(book==='rajendra'){
    const skin=[INK.umber,INK.tan,INK.mahogany][i%3];
    const sash=name==='산길 수비장'?INK.odra:cloth;
    return {skin,wear:i%3===1?reliefQuilt(sash,trim):tamilDrape(skin,sash,trim,1+i%2),
      hat:i%2?tamilKnot(INK.black,sash):tamilWrap(sash,trim),over:/궁/.test(name)?portraitBow:mounted?reins:longSword};
  }
  if(book==='baibars'){
    const civil=advisor||/의관|담당관/.test(name);
    return {wear:civil?reliefCaftan(cloth,trim):lamellae(steel,base),
      hat:civil?reliefTurban({cloth,peak:base}):spangen({metal:steel,band:cloth}),
      over:/의관/.test(name)?herbs:civil?scroll:mounted?reins:portraitBow};
  }
  if(book==='gustav'||book==='sobieski'){
    const civil=advisor||/의관|군목/.test(name);
    return {skin:i%2?INK.pale:INK.skin,wear:civil?officerCoat(cloth,trim):breastplate(steel,base),
      hat:civil||i%4===0?fieldCap(cloth):potHelm(steel,trim,mounted?cloth:null),
      over:/의관/.test(name)?herbs:civil?scroll:mounted?reins:i%2?staff:rapier};
  }
  if(book==='bayinnaung'){
    if(/포르투갈|용병/.test(name))return {wear:breastplate(steel,base),hat:reliefMorion(steel,cloth),over:rapier};
    return {skin:i%3?INK.tan:INK.umber,wear:advisor?fieldJacket(base,trim):reliefQuilt(cloth,trim),
      hat:i%2?monKnot(INK.hair,trim):monCap(cloth,trim),
      over:advisor?leafPages:/코끼리/.test(name)?hookBN:/수군|물길/.test(name)?oarBN:longSword};
  }
  if(book==='ieyasu'){
    return {skin:INK.skin,wear:advisor?formalDress(base):lacedArmor(steel),
      hat:advisor?p=>topHair(p):fieldKabuto(steel,undefined,cloth),over:advisor?campaignMap:mounted?reins:longSword};
  }
  if(book==='surena'){
    const guide=/길잡이|전령/.test(name);
    return {wear:guide?reliefCaftan(cloth,trim):lamellae(steel,base),
      hat:guide?kulah({cloth,band:trim}):spangen({metal:steel,band:base,plume:cloth}),
      over:/길잡이/.test(name)?campaignMap:/궁기병/.test(name)?portraitBow:reins};
  }
  if(book==='abumuslim'){
    return {wear:advisor?reliefCaftan(base,trim):lamellae(steel,base),
      hat:advisor||i%2?reliefTurban({cloth:base,peak:INK.night}):spangen({metal:steel,band:base}),
      over:advisor?scroll:mounted?reins:i%2?portraitBow:longSword};
  }
  if(book==='krishnadevaraya'){
    return {skin:[INK.tan,INK.umber,INK.mahogany][i%3],wear:advisor?robe:reliefQuilt(cloth,trim),
      hat:advisor||i%2?kullayi({cloth,band:trim,plain:!advisor}):reliefPadded(cloth,trim),
      over:advisor?letterVj(base):/궁병/.test(name)?portraitBow:mounted||/코끼리/.test(name)?reins:longSword};
  }
  if(book==='itzcoatl'){
    const colors=[base,INK.snow,INK.leaf,INK.rome];
    const mark=colors[i%4];
    return {skin:i%2?INK.tan:INK.umber,lip:null,chin:null,beard:null,
      wear:i%3?cottonIz(mark):tilma(mark,base),
      hat:i%2?knotIz({band:mark,ears:base}):cottonHat({inks:[mark,INK.snow,base]}),
      over:/궁수/.test(name)?bowIz:/방패|전령/.test(name)?bucklerIz(mark):bladeIz};
  }
  if(book==='charles5'){
    const civil=advisor||/의관/.test(name);
    return {skin:i%2?INK.pale:INK.skin,wear:civil?robe:reliefCuirass(steel,cloth),
      hat:civil?reliefBeret(cloth):reliefMorion(steel,cloth),
      over:advisor?scroll:civil?herbs:mounted?reins:longSword};
  }
  if(book==='guoziyi'||book==='yangsu'){
    if(advisor)return {wear:round(base),hat:p=>putou(p,INK.black,trim),over:/사신/.test(name)?scroll:campaignMap};
    const river=/강상|강변|수군|회수/.test(name);
    const tang=book==='guoziyi';
    return {wear:tang||i%2?mirror(steel,trim):scaled(steel,base),
      hat:river?banded(cloth):tang&&i%3!==0?p=>wingHelm(p,steel,base,trim):p=>strapHelm(p,steel,tang?cloth:base),
      over:mounted?reins:river||i%3===1?portraitBow:longSword};
  }
  if(book==='liyuanhao'){
    if(advisor)return {wear:round(cloth),hat:headcloth(INK.night),over:/서기|막료/.test(name)?scroll:campaignMap};
    const scout=/길잡이|척후|순찰|부족/.test(name);
    return {wear:scout?felted(cloth,base):scaled(steel,i%2?base:INK.jujube),
      hat:scout?banded(cloth):hanHelmet(steel,i%2?base:INK.jujube),
      over:mounted?reins:/길잡이/.test(name)?campaignMap:scout||i%2?portraitBow:longSword};
  }
  if(book==='aguda'){
    const elder=/원로/.test(name);
    return {wear:advisor||elder?felted(cloth,base):both(scaled(steel,cloth),pelts),
      hat:advisor||elder||i%2?furred(cloth,INK.leather,trim):hanHelmet(steel,base),
      over:advisor?scroll:mounted?reins:elder?campaignMap:i%3?portraitBow:longSword};
  }
  if(book==='xiuge'){
    return {wear:i%2?both(scaled(steel,base),pelts):felted(cloth,base),
      hat:i%3?khitanHat(cloth,INK.leather,trim):both(khitanLocks(trim),hanHelmet(steel,base)),
      over:/전령/.test(name)?scroll:mounted?(i%2?portraitBow:reins):longSword};
  }
  if(book==='baiqi'){
    const advisor=/객장|길잡이/.test(name);
    return {wear:advisor?deep(cloth,INK.qinguo):lacquer(i%2?INK.qinguo:INK.leather,trim),
      hat:advisor||i%3===0?coiffure(cloth,trim):bronze(i%2?INK.rome:INK.qinguo),
      over:advisor?campaignMap:/정찰/.test(name)?portraitBow:/전차/.test(name)?reins:i%3===0?slips:longSword};
  }
  if(book==='huoqubing'){
    if(/참모/.test(name))return {wear:deep(INK.night,base),hat:headcloth(base),over:slips};
    return {wear:lacquer(steel,trim),hat:hanHelmet(steel,i%2?INK.rome:base),
      over:/궁기/.test(name)?portraitBow:i%2?reins:longSword};
  }
  if(book==='liuyu'){
    const mounted=/기병/.test(name);
    return {wear:paired(steel,base),hat:mounted?dome(steel,base):headcloth(INK.night),over:mounted?portraitBow:campaignMap};
  }
  if(book==='nurhaci'){
    if(/서기|담당관|의원/.test(name))return {wear:deep(cloth,base),hat:i%2?felt:headcloth(cloth),
      over:/의원/.test(name)?herbs:/군중/.test(name)?brush:/장계/.test(name)?scroll:campaignMap};
    return {wear:brigandine(base,trim),hat:i%2?kettle(steel,cloth):winged2(steel,trim),
      over:/화포/.test(name)?cannon:/몽골/.test(name)?portraitBow:i%2?longSword:reins};
  }
  if(/공방|참모|병비관|감군/.test(name))return {
    wear:deep(cloth,base),hat:/공방/.test(name)?banded(cloth):headcloth(INK.black),
    over:/공방/.test(name)?chisel:/병비관/.test(name)?abacus:/참모/.test(name)?campaignMap:scroll};
  return {wear:brigandine(i%2?base:cloth,trim),
    hat:/산길|정찰|수군/.test(name)?banded(cloth):i%3?kettle(steel,cloth):winged2(steel,trim),
    over:/기병/.test(name)?reins:/대오|장성|중군 부장/.test(name)?gun:[longSword,portraitBow,campaignMap][i%3]};
}
const nextFace=new Map();
for (const {id,book,side,name} of relief) {
  const i=nextFace.get(book)??originalFaces[book]??0;
  nextFace.set(book,i+1);
  const face={frame:[18+i%5,72+i%4,10+i%6],open:3+i%3,brow:.35+(i%9)*.1,nose:10+i%5};
  const scholar = name.endsWith('참모') || id==='ashurbanipalRelief_adadShum';
  const metal = side === 'pompey' ? INK.bronze : INK.steel;
  if(book==='eupator'){
    const civil=/참모|서기|군의관|의원/.test(name),horse=/기병|기마/.test(name),archer=/궁수|궁기병/.test(name);
    const light=civil||archer||horse&&i%2;
    ALL[id]=reliefMacedonian({skin:i%3?INK.tan:INK.skin,hair:[INK.hair,INK.leather,INK.iron,INK.sand][i%4],
      body:light?ponticTunic(i%2?INK.pontos:INK.sand,INK.cream):horse?'scale':i%2?'linen':'bronze',
      style:i%3?'curls':'short',whisker:i%2?'short':'full',long:1+i%4,
      face:{wide:face.frame[0],jaw:face.frame[2],chin:face.frame[1]},look:{brow:face.brow,open:face.open,nose:face.nose,thick:2+i%3},
      hat:light?i%2?'hood':'band':horse?'boeotian':i%2?'phrygian':'crested',metal:i%2?INK.bronze:INK.iron,
      behind:archer?['bow']:horse||/창병|장창/.test(name)?['spear']:[],extra:civil?['scroll']:horse||archer?[]:['shield']});
  }else if(book==='seleukos'){
    const civil=/참모|군의관/.test(name),mounted=/기병|기마/.test(name),pike=/창병|장창/.test(name);
    ALL[id]=reliefMacedonian({skin:i%2?INK.tan:INK.skin,hair:[INK.hair,INK.leather,INK.sand][i%3],
      body:civil?'persian':mounted?'scale':i%2?'linen':'bronze',style:i%3?'short':'curls',
      face:{wide:face.frame[0],jaw:face.frame[2],chin:face.frame[1]},look:{brow:face.brow,open:face.open,nose:face.nose,thick:2+i%3},
      hat:civil?'band':mounted?'boeotian':i%2?'phrygian':'crested',metal:i%2?INK.iron:INK.bronze,
      behind:pike?['sarissa']:mounted?[/궁기병/.test(name)?'bow':'spear']:[],extra:civil?['scroll']:mounted?[]:['shield']});
  }else if(['dusan','ahmadshah','ottokar','mumin','alooma','kaloyan','afonso','ranjit','bela','charlesbold','jagiello','askia','jaume','davit','trinring','murongke','ghorid','sonniali','svyatoslav','samudragupta','ezana','henriIV','kultegin','baiqi','nurhaci','huoqubing','qijiguang','liuyu','guoziyi','yangsu','liyuanhao','xiuge','aguda','surena','abumuslim','krishnadevaraya','itzcoatl','charles5','baibars','gustav','sobieski','bayinnaung','ieyasu','ismail','shershah','tuobatao','licunxu','rajendra','theodoric','clovis','yusuf','abdrahman','suppiluliuma'].includes(book)){
    ALL[id]=campaignPerson({...face,skin:[INK.tan,INK.skin,INK.pale][i%3],thick:2+i%3,
      mouth:i%4===1?'smile':'calm',lip:1+i%5,chin:i%3===1?4+i%7:null,beard:i%3===2?3+i%6:null,
      ...reliefGear(book,name,i)});
  }else if(book==='jayavarman'){
    ALL[id]=campaignPerson({...face,skin:INK.tan,wear:khmerJacket(INK.khmer),
      hat:i%2?khmerKnot():both(cropHair(),khmerSash(INK.khmer))});
  }else if(book==='shapur'){
    ALL[id]=campaignPerson({...face,skin:INK.tan,beard:3+i%6,wear:lamellae(metal,INK.sasan),
      hat:i%2?spangen({metal,band:INK.sasan}):kulah({cloth:INK.sasan})});
  }else if(book==='suvorov'){
    ALL[id]=uniformPortrait({...face,skin:INK.pale,hair:i%2?'hazel':'hair',thick:2+i%3,
      whisker:i%3?'w':undefined,hat:name==='군의관'?'bare:short':'tricorn:lace',wear:'coat:catherine:rome'});
  }else if(book==='yuefei'){
    const civil=scholar||/기록관|담당관|막료/.test(name);
    ALL[id]=campaignPerson({...face,lip:1+i%5,beard:i%2?null:3+i%6,
      hat:civil?headcloth(INK.yuejia):(p)=>warHelmet(p,INK.yuejia,INK.iron),
      wear:civil?robe:(p)=>armor(p,INK.yuejia,INK.iron)});
  }else{
    ALL[id]=campaignPerson({...face,beard:i%2?null:4+i%5,
      hat:scholar?headcloth(null):(p,t)=>warHelmet(p,t,metal),
      wear:scholar?robe:(p,t)=>armor(p,t,metal)});
  }
}
export const PORTRAITS = Object.keys(ALL);

// Portrait age is a gallery illustration, never a level or a historical date.
const steelHair = INK.hair.map((rgb,i)=>rgb.map((v,k)=>Math.round(v*.24+INK.silver[i][k]*.76)));
const heraldry=new Map();
function banner(h){
  if(!heraldry.has(h.id)){
    const base=[1,3,5].map(i=>parseInt(h.color.slice(i,i+2),16));
    heraldry.set(h.id,[.24,.46,.76,1,1.35,1.7].map(f=>base.map(v=>Math.min(255,Math.round(f*v)))));
  }
  return heraldry.get(h.id);
}
export function drawPortrait(officer, side, age='adult', expression='normal') {
  const p = new Pixels({ mirror: side !== 'han' });
  const bust = new Pixels({ mirror: side !== 'han' });
  const hero=kits.get(officer);
  bust.age=age;
  bust.expression=expression;
  background(p,hero?banner(hero):INK[side]);
  ALL[officer](bust, INK[side]);
  if(age==='elder'){
    for(let i=0;i<bust.ink.length;i++){
      if(bust.ink[i]!==INK.hair)continue;
      const x=i%bust.size/bust.fine,y=Math.floor(i/bust.size)/bust.fine;
      // Keep eyelashes and pupils dark.
      if(y>43&&y<54&&Math.abs(x-48)<17)continue;
      bust.ink[i]=steelHair;
    }
  }
  return p.over(bust.finish(1));
}
