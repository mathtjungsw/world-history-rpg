import { romeYears } from './events-rome.js';
import { liaoYears } from './events-liao.js';
import { qinYears } from './events-qin.js';

// [기준 연도, 그해의 게임상 나이, 설정 이유]. 연대와 직무를 참고한 창작이다.
// 생년으로 확정하거나 사료로 인용하지 않는다. 나이가 알려진 인물은 등록하지 않는다.
export const assumedAges = {
  ganning: [194, 25, '유장에게 맞서 무리를 이끈 장수로 나오는 때를 기준으로 삼았어요. 이전에 관리로 일했다는 기록을 고려한 설정이에요.'],
  cheok: [1104, 30, '숙종이 계림공이던 때부터 시종으로 일하고 추밀원 별가를 거쳐 정주에서 싸운 경력을 고려했어요.'],
  yanggyu: [1010, 40, '목종 때 여러 관직을 거쳐 형부낭중이 되었고, 현종 원년에 서북면의 여러 성을 맡을 만큼 경력을 쌓은 점을 고려했어요.'],
  kaloyan: [1188, 20, '태어난 해는 알 수 없어요. 형들이 싸움을 멈추고 막내를 볼모로 보낸 때의 행적을 바탕으로 스무 살 청년으로 그렸어요.'],
  trinring: [670, 30, '대비천의 총지휘를 맡았고, 아들 논궁인의 비문에서 짐작한 세대 차를 고려했어요.'],
  murongke: [338, 17, '형 모용준과 아우 모용수 사이에 태어나 어린 나이에 군사를 맡은 기록을 참고했어요.'],
  ghorid: [1173, 24, '형과 함께 싸운 뒤 가즈니의 술탄이 됐어요. 형의 나이와 두 형제의 활동 시기를 참고했어요.'],
  sonniali: [1465, 30, '왕이 될 때의 기력에 관한 묘사와 이후 스물일곱 해 동안 원정을 이끈 경력을 고려했어요.'],
  shapur: [224, 18, '호르미즈다간에서 아버지와 함께 기마전에 나선 부조와 전승을 따라 무기를 다룰 청년으로 잡았어요.'],
  gyebaek: [660, 45, '황산벌에서 결사대를 지휘하는 백제의 고위 장수로 잡았어요.'],
  eulji: [612, 50, '수나라 진영에서 교섭하고 퇴각전을 지휘하는 노련한 장수로 잡았어요.'],
  baiqi: [-294, 32, '신성을 칠 때 이미 군대를 이끌었고 이후에도 수십 년간 출전해요.'],
  suppiluliuma: [-1344, 33, '왕이 되기 전에 아버지를 대신해 여러 해 군대를 이끌었고, 그 뒤로 스무 해쯤 다스린 경력을 고려했어요.'],
  samudragupta: [335, 22, '아버지가 여러 왕자 가운데 골랐고, 그 뒤로 긴 원정을 치르며 마흔 해쯤 다스린 것으로 본 경력을 고려했어요.'],
  ezana: [330, 20, '우사나스의 뒤를 이어 서른 해쯤 다스리며 먼 원정까지 직접 다녀온 것으로 본 경력을 고려했어요.'],
  rajendra: [1012, 37, '1003년 무렵 이미 두 고을의 군대를 맡았고 1012년에 아버지와 함께 왕이 된 경력을 고려했어요.'],
  xiuge: [979, 36, '고량하에서 구원군을 지휘할 때 이미 여러 전장을 겪은 장수로 잡았어요.'],
  surena: [-53, 29, '플루타르코스가 전한 서른 미만이라는 범위 안에서 정했어요.'],
  yeon: [642, 36, '정변으로 권력을 장악할 무렵부터 사수 전투까지의 경력을 고려했어요.'],
  jangbogo: [828, 38, '청해진을 설치하기 전에 이미 당에서 군인으로 활동한 경력을 고려했어요.'],
  yungwan: [1104, 55, '1087년 시찰과 1103년 이부상서를 거쳐 국경의 군사를 맡은 경력을 고려했어요.'],
  gangisik: [598, 42, '전승 속 강이식이 국왕 앞에서 대응책을 논하는 지휘관이라는 설정을 따랐어요.'],
  lvbu: [191, 32, '동탁을 섬길 무렵 이미 기병을 지휘하는 무장으로 잡았어요.'],
  zhaoyun: [191, 23, '공손찬을 따르던 젊은 기병이 훗날 기곡에서 후퇴를 지휘하기까지의 간격을 고려했어요.'],
  zhangfei: [196, 28, '유비와 함께 군사를 일으킨 뒤 하비를 맡은 시점에 맞췄어요.'],
  weiqing: [-129, 30, '상곡에서 출정할 때 이미 황실에서 경력을 쌓은 지휘관으로 잡았어요.'],
  spartacus: [-73, 33, '카푸아를 벗어난 검투사들을 이끄는 숙련된 전사로 잡았어요.'],
  hodong: [32, 19, '옥저에서 혼인하는 설화 속 젊은 왕자의 모습에 맞췄어요.'],
  ansiLord: [645, 45, '안시성의 방어를 맡은 경험 많은 성주로 설정했어요.'],
  daejo: [698, 40, '유민을 이끌고 동쪽으로 이동한 뒤 나라를 다스린 기간을 고려했어요.'],
  zhanghe: [184, 19, '황건군과 싸우며 군에 들어간 때부터 목문까지 긴 복무 기간을 고려했어요.'],
  dengai: [263, 65, '둔전과 변경 근무를 거쳐 말년에 촉으로 진격한 경력을 고려했어요.'],
  xiahouyuan: [189, 26, '조조가 군사를 일으킬 무렵부터 정군산까지 복무한 기간을 고려했어요.'],
  xuhuang: [196, 30, '황제를 호위한 경험을 쌓고 조조 진영에 들어온 장수로 잡았어요.'],
  wangjian: [-236, 45, '조나라 원정 때 이미 대군을 이끌었고 훗날 은퇴했다가 초나라로 출전해요.'],
  limu: [-244, 42, '북쪽 변방을 지키며 기병을 훈련한 경험을 쌓은 장수로 잡았어요.'],
  jebe: [1201, 25, '적군의 궁수에서 칭기즈 칸의 원정군 지휘관이 되는 과정을 고려했어요.'],
  jalal: [1221, 27, '왕위를 이어받고 몽골군과 싸운 젊은 군주로 잡았어요.'],
  piye: [-725, 42, '승전비가 전하는 재위 21년 무렵을 기준으로 즉위 당시를 청년으로 잡았어요.'],
  ahmoseI: [-1550, 10, '어린 나이에 왕위에 올라 성장한 뒤 전쟁을 이끄는 설정이에요. 이집트 연대도 추정이에요.'],
  cuauhtemoc: [1521, 24, '테노치티틀란의 마지막 방어를 맡은 젊은 통치자로 잡았어요.'],
  lautaro: [1553, 19, '칠레 국립도서관이 소개하는 1534년 무렵 출생설을 참고해 정했어요.'],
};

// 사건의 절대 연도가 불명확한 경우에만, 나이 계산에 사용할 연도를 따로 정한다.
// 사료에 표시하는 연도는 그대로 둔다. 같은 사건을 다른 열전에서 다뤄도 한 해를 쓴다.
export const assumedEventYears = {
  ganning: { bell:193, boat:195, xiakou:203, offer:206, upstream:208, yiling:208, shield:210, kitchen:215, cup:217, raid:217, echo:217 },
  // 앞뒤 장면과 같은 시기라고 두고 나이만 계산한다. 언기·황중·설교의 실제 연도는 미상이다.
  trinring: { openGate: 675, yanqi: 687 },
  ghorid: { sermon: 1206 },
  shapur: { fireTower:260, hiddenSon:214, gilanMountains:240, khwarazmPlain:240, camelsRiver:260,
    caesarsDam:267, bishapurFloor:267, severedHand:267, cliffKing:267 },
  // 돌굴 전승은 열두 살로 가정한다. 후일담은 마지막으로 확인된 출전 해를 돌아본다.
  eulji: {stoneCave:574,blankPage:612,bonesReturned:612,laterReaders:612},
  gyebaek: { tigerChild: 625 }, // 설화 속 어린이를 열 살로 둔 게임 설정이다.
  jangbogo:{jbXu:818,jbLi:819,jbSlave:827,convoyStory:837,jbWed:840,jbDate:841},
  yeon: { ygHeirs: 665 },
  ...romeYears,
  xiuge: liaoYears,
  baiqi: { ...qinYears, meiVillage:-313, emptyVillage:-292, bqLin:-286, bqLishi:-286, bqQi:-286,
    willowArcher:-286, wuanTitle:-278, bqJin:-273, huangxieLetter:-273, unblinkingEyes:-262,
    sudaiWords:-259, threeRefusals:-258 },
  zhaoyun: { zyTian: 192 },
  zhangfei: { zfQu: 215 },
  weiqing: { wqPrison: -139, wqLong: -129, wqFour: -129, wqGuest: -119 },
  daejo: { ep136x0: 698, ep136x1: 698 },
  zhanghe: { ep142x0: 195, ep142Yongnu: 206, ep142Donglai: 208, ep142Wudu: 213, ep142x6: 215,
    ep142Guangshi: 218, ep142Lushui: 221, ep142Jiangling: 223, ep142Qikou: 227 },
  dengai: { ep144x4: 257 },
  xiahouyuan: { ep145x2: 207, ep145Wudu: 213, ep145Xiabian: 215 },
  xuhuang: { ep146x0: 195, ep146Juan: 197, ep146Pingyuan: 205, ep146Jing: 208, ep146Hanjin: 208,
    ep146x5: 209, ep146Daling: 211, ep146Shun: 216, ep146Chen: 217, ep146Xiangyang: 221 },
  wangjian: { ep147x6: -224 },
  limu: { ep148x0: -255, ep148Return: -253, ep148Decoy: -250, ep148x1: -250,
    ep148Donghu: -250, ep148x2: -244, ep148Fangcheng: -244 },
  jalal: { ep168x5: 1228 },
  piye: { ep173Opet: -725, ep173x0: -725, ep173x1: -725, ep173Queen: -725,
    ep173Harbour: -725, ep173x2: -725, ep173Oath: -725 },
  ahmoseI: { ep174Mother: -1540, ep174Foot: -1535, ep174x0: -1535, ep174Four: -1535,
    ep174x1: -1532, ep174x2: -1531, ep174x3: -1530, ep174Tetian: -1529 }
};
