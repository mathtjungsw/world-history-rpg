import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group37-krishnadevaraya.js';
import { diwani, raichur, gulbarga, bidar, ummattur, meduru, sagar } from './stories/krishnadevaraya/campaign.js';
import { at } from './battles/army.js';
import { goatEyes, horseTrade, poetVerse, sesameOil, threeForts } from './stories/krishnadevaraya/throne.js';
import { auntGuest, chinnaTown, dreamGod, fallingDam, gajapatiBride, pillarWords, princeCaptive, sixteenChests, swordMatch } from './stories/krishnadevaraya/kalinga.js';
import { asadTongue, bijapurSmoke, boyKing, darkRoom, dryRiver, emptySeat, fridayOmen, kissFoot, lastGallop, oneGoodMan, runawayGold, spareRiver } from './stories/krishnadevaraya/doab.js';
import { riverIsland, tentRopes } from './battles/krishnadevaraya/south.js';
import { boulderRoad, fiftyChannels, ghatArchers, kondapalli, kondavidu, saltFord } from './battles/krishnadevaraya/orissa.js';
import { gulbargaFort, lastFiveHundred, ringOath, stonePrice, twentyMuskets } from './battles/krishnadevaraya/raichur.js';

// 재현으로 빠질 전승 두 곳도 옛 출전과 저장 복원을 위해 이 단계에서 지형과 병력을 먼저 만든다.
export const steps = [
  { id: 'goatEyes', name: '염소의 눈', lines: goatEyes },
  { id: 'threeForts', name: '유언장의 세 성', lines: threeForts },
  { id: 'sesameOil', name: '참기름과 칼', lines: sesameOil },
  ...mission('kdDiwani','디와니의 북소리','riverIsland','plain','pair','바흐마니 연합군','중군 기병장',diwani,'앞서 오는 선봉대와 그 뒤의 중군 기병장을 막아라.'),
  { id: 'horseTrade', name: '바다 건너온 말', lines: horseTrade },
  ...mission('kdRaichur','처음 본 라이추르','riverIsland','fort','beat','비자푸르','해자 수비장',raichur,'성문 사이로 돌아 해자 수비장을 밀어낸다.'),
  ...mission('kdGulbarga','굴바르가의 팔찌','riverIsland','plain','hold','굴바르가 구원군','구원군 기병장',gulbarga,'뒤로 밀려도 흩어지지 마라. 네 턴을 버티거나 적을 모두 물리쳐라.'),
  ...mission('kdBidar','비다르의 빈 방석','riverIsland','fort','pair','바리드군','비다르 성장',bidar,'선봉대를 물리고 성문을 지나 비다르 성장을 친다.'),
  ...mission('kdUmmattur','우마투르의 수레 자국','riverIsland','fort','beat','우마투르','성문 수비장',ummattur,'강과 바위 사이를 지나 안쪽의 성문 수비장을 친다.'),
  { id: 'riverIsland', name: '카베리강의 섬', battle: at(riverIsland, 1, 2.75) },
  { id: 'tentRopes', name: '천막 줄을 끊어라', battle: at(tentRopes, 2, 2.5) },
  { id: 'poetVerse', name: '진영의 시인들', lines: poetVerse },
  { id: 'boulderRoad', name: '바위를 깨는 길', battle: at(boulderRoad, 4, 3.75) },
  { id: 'auntGuest', name: '가마를 탄 포로', lines: auntGuest },
  { id: 'saltFord', name: '짠물 강의 여울', battle: at(saltFord, 5, 4.25) },
  { id: 'kondavidu', name: '콘다비두의 두 달', battle: at(kondavidu, 7, 7.75) },
  { id: 'princeCaptive', name: '돌려받은 목숨', lines: princeCaptive },
  { id: 'dreamGod', name: '꿈에 온 신', lines: dreamGod },
  { id: 'kondapalli', name: '콘다팔리의 석 달', battle: at(kondapalli, 10, 7.5) },
  ...mission('kdMeduru','메두루의 닳은 이름','kondapalli','river','beat','메두루 상대군','기마 지휘관',meduru,'두 여울 가운데 하나를 건너 적의 기마 지휘관을 쓰러뜨린다.'),
  { id: 'ghatArchers', name: '고갯길의 궁수들', battle: at(ghatArchers, 11, 11.25) },
  { id: 'sixteenChests', name: '느린 나귀의 금 상자', lines: sixteenChests },
  { id: 'pillarWords', name: '기둥에 새긴 말', lines: pillarWords },
  { id: 'swordMatch', name: '칼 겨루기', lines: swordMatch },
  { id: 'gajapatiBride', name: '가자파티의 딸', lines: gajapatiBride },
  { id: 'fiftyChannels', name: '쉰 갈래의 물길', battle: at(fiftyChannels, 14, 13.5) },
  { id: 'chinnaTown', name: '친나 데비의 도시', lines: chinnaTown },
  { id: 'fallingDam', name: '밤마다 무너지는 둑', lines: fallingDam },
  { id: 'runawayGold', name: '금을 들고 달아난 사람', lines: runawayGold },
  { id: 'dryRiver', name: '말라 버린 강', lines: dryRiver },
  { id: 'stonePrice', name: '성벽 돌 하나에 얼마', battle: at(stonePrice, 16, 16) },
  { id: 'fridayOmen', name: '금요일은 안 됩니다', lines: fridayOmen },
  { id: 'ringOath', name: '반지를 맡긴 왕', battle: at(ringOath, 19, 19.25) },
  { id: 'lastFiveHundred', name: '살라바트 칸의 오백 명', battle: at(lastFiveHundred, 21, 20.25) },
  { id: 'spareRiver', name: '강가에서 거둔 손', lines: spareRiver },
  { id: 'twentyMuskets', name: '스무 자루의 총', battle: at(twentyMuskets, 23, 25.25) },
  { id: 'oneGoodMan', name: '훌륭한 한 사람', lines: oneGoodMan },
  { id: 'kissFoot', name: '발에 입을 맞춘다면', lines: kissFoot },
  { id: 'bijapurSmoke', name: '비자푸르의 장작', lines: bijapurSmoke },
  { id: 'asadTongue', name: '아사드 칸의 혀', lines: asadTongue },
  ...mission('kdSagar','사가르의 물동이','gulbargaFort','fort','pair','사가르 수비대','사가르 수비장',sagar,'선봉대와 성벽 뒤 사가르 수비장을 물리치면 앞길이 열린다.'),
  { id: 'gulbargaFort', name: '굴바르가의 성', battle: at(gulbargaFort, 25, 25.25) },
  { id: 'boyKing', name: '여섯 살 왕', lines: boyKing },
  { id: 'darkRoom', name: '어두운 방', lines: darkRoom },
  { id: 'lastGallop', name: '혼자 달린 길', lines: lastGallop },
  { id: 'emptySeat', name: '코끼리 위의 빈자리', lines: emptySeat },
];

prepareCampaign(steps);
