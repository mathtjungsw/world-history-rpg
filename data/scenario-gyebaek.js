import { mission, prepareMissions } from './campaigns/group29-missions.js';
import { adapted, record } from './stories/lines.js';
import { at } from './battles/army.js';
import { fourVictories, lastStand, leftCamp, middleCamp, rightValley, twoYouths } from './battles/gyebaek/hwangsan.js';
import {
  exileAnswer,
  farewellGate,
  fathersAndSons,
  fiveThousand,
  helmetOff,
  horseReturns,
  kindPrince,
  lateRegret,
  nightCount,
  prisonLetter,
  sharedRice,
  strengthGone,
  threeCamps,
  tigerChild,
  tombUnderSurak,
  turtleBack,
  twoCounsels,
  twoReaders,
} from './stories/gyebaek/tale.js';

// 계백 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 계백이 이끌었다고 전하는 싸움은 황산벌뿐이라 짧은 열전이다.
export const steps = [
  { id: 'tigerChild', name: '호랑이 등에 탄 아이', lines: tigerChild },
  { id: 'kindPrince', name: '해동증자', lines: kindPrince },
  { id: 'prisonLetter', name: '옥에서 보낸 글', lines: prisonLetter },
  { id: 'turtleBack', name: '거북 등의 글', lines: turtleBack },
  { id: 'twoCounsels', name: '누구를 먼저 칠 것인가', lines: twoCounsels },
  { id: 'exileAnswer', name: '귀양지의 대답', lines: exileAnswer },
  { id: 'fiveThousand', name: '오천 명', lines: fiveThousand },
  { id: 'farewellGate', name: '돌아보지 않은 문', lines: farewellGate },
  { id: 'threeCamps', name: '세 진영과 맹세', lines: threeCamps },
  { id: 'leftCamp', name: '첫 번째 싸움', battle: at(leftCamp, 1, 3.5, 'dochim satak boksin sangyeong jisusin') },
  { id: 'sharedRice', name: '반으로 나눈 주먹밥', lines: sharedRice },
  { id: 'rightValley', name: '두 번째 싸움', battle: at(rightValley, 4, 4.75, 'chungsang dochim satak boksin jisusin heukchi') },
  { id: 'middleCamp', name: '세 번째 싸움', battle: at(middleCamp, 6, 3.25) },
  { id: 'nightCount', name: '등불을 들고 센 사람', lines: nightCount },
  { id: 'fourVictories', name: '네 번째 싸움', battle: at(fourVictories, 7, 5.75, 'dochim jisusin heukchi heungsu boksin satak') },
  { id: 'fathersAndSons', name: '두 아버지와 두 아들', lines: fathersAndSons },
  { id: 'twoYouths', name: '홀로 달려온 두 젊은이', battle: at(twoYouths, 8, 7.5) },
  { id: 'helmetOff', name: '투구를 벗기니', lines: helmetOff },
  ...mission('gbRider','다시 돌아온 기마','twoYouths','plain','beat','신라군','관창',[
    record('삼국사기 권47 관창전',null,'신라 진영으로 돌아간 관창이 손으로 우물물을 떠 마시고 다시 백제 진영을 향해 말을 달렸다.',{scene:'wellOfGwanchang'}),
    adapted('chungsang','아까 저희가 길을 비켜 준 그 말입니다. 기수도 같습니다.'),
    adapted('gyebaek','혼자 돌아왔느냐? 뒤에 더 오는 이가 있는지 봐라.'),
  ],'관창의 두 번째 돌격을 막아라.'),
  { id: 'horseReturns', name: '돌아간 말', lines: horseReturns },
  { id: 'lastStand', name: '마지막 싸움', battle: at(lastStand, 11, 8.75) },
  { id: 'strengthGone', name: '힘이 다한 저녁', lines: strengthGone },
  { id: 'lateRegret', name: '늦은 후회', lines: lateRegret },
  { id: 'twoReaders', name: '책을 편 두 사람', lines: twoReaders },
  { id: 'tombUnderSurak', name: '수락산 아래의 무덤', lines: tombUnderSurak },
];
prepareMissions(steps);
