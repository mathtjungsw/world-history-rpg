import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group38-baibars.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import { acreNight, aloneIGo, burningTower, greenCity, hamaCell, hareDay, headOverWall, market, twoKings, whoKilled } from './stories/baibars/youth.js';
import { arsufWood, blackBanner, giraffes, hillPromise, jaffaDay, pickaxe, pyre, slowerThanOx, stoppedRiver, taborScolding, tiedGuest } from './stories/baibars/sultan.js';
import { boyInOrchard, countingBones, edwardNight, emptyLitter, ifYouHadSeen, lanceGames, lastCup, meccaHunt, oneDayThrone, vanished, whiteCup, wreckedShips } from './stories/baibars/north.js';
import { fariskur, mansurah, salihiyya } from './battles/baibars/youth.js';
import { ainJalut, baysan, elbistan, euphrates, gazaVanguard } from './battles/baibars/mongol.js';
import { acreGate, arsuf, beaufort, borrowedFlags, caesarea, krak, montfort, safed } from './battles/baibars/coast.js';
import { antioch, meadow, sisRoad } from './battles/baibars/north.js';

// 바이바르스 편의 순서. 장수들을 대신 보낸 싸움은 이야기로 넘기고, 바이바르스가 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'market', name: '팔백 디르함', lines: market },
  { id: 'hamaCell', name: '하마의 감방', lines: hamaCell },
  { id: 'mansurah', name: '만수라의 골목', battle: at(mansurah, 1, -2.75) },
  { id: 'fariskur', name: '파리스쿠르로 가는 길', battle: at(fariskur, 2, 0.75) },
  { id: 'burningTower', name: '강가의 불타는 탑', lines: burningTower },
  { id: 'headOverWall', name: '성벽에서 떨어진 것', lines: headOverWall },
  { id: 'greenCity', name: '초록 도시', lines: greenCity },
  { id: 'salihiyya', name: '살리히야의 모래', battle: at(salihiyya, 3, 2.25) },
  { id: 'twoKings', name: '두 왕 사이', lines: twoKings },
  { id: 'aloneIGo', name: '나는 간다', lines: aloneIGo },
  { id: 'gazaVanguard', name: '가자의 선봉', battle: at(gazaVanguard, 5, 7.75) },
  { id: 'acreNight', name: '아크레 성 밖의 하룻밤', lines: acreNight },
  { id: 'ainJalut', name: '아인잘루트', battle: at(ainJalut, 7, 7.75) },
  { id: 'baysan', name: '바이산의 두 번째 싸움', battle: at(baysan, 10, 10.25) },
  { id: 'hareDay', name: '토끼를 쫓던 날', lines: hareDay },
  { id: 'whoKilled', name: '누가 그분을 죽였소', lines: whoKilled },
  { id: 'blackBanner', name: '검은 터번', lines: blackBanner },
  { id: 'tiedGuest', name: '손님을 묶다', lines: tiedGuest },
  { id: 'taborScolding', name: '타보르산의 꾸지람', lines: taborScolding },
  { id: 'acreGate', name: '아크레의 문 앞', battle: at(acreGate, 12, 12) },
  { id: 'giraffes', name: '북쪽으로 간 기린', lines: giraffes },
  { id: 'arsufWood', name: '사자가 없는 사냥', lines: arsufWood },
  ...mission('bbWall','고삐를 걸 자리','caesarea','fort','pair','프랑크군','외벽 수비장',[
    explain('마크리지 1권 2부 · 카이사레아',null,'1265년 2월 말. 프랑크인들이 지키던 해안 도시 카이사레아에 술탄이 나타났다. 투석기를 조립하기도 전에 병사들이 말 매는 쇠말뚝을 빼 들었다.',{scene:'bbOuterWall'}),
    say('bilikBB','벌써 말을 풀어 주면 저녁엔 걸어가야 합니다.'),
    say('baibars','그 말뚝을 벽에 박고 고삐를 걸어라. 오늘은 성안에서 묵겠다.')
  ],'먼저 올라간 병사 곁에 길을 내라. 선봉과 외벽을 거느린 자를 노려라.'),
  { id: 'caesarea', name: '카이사레아', battle: at(caesarea, 13, 15.5) },
  { id: 'pickaxe', name: '곡괭이를 든 술탄', lines: pickaxe },
  { id: 'arsuf', name: '아르수프의 마흔 날', battle: at(arsuf, 15, 17.25) },
  { id: 'pyre', name: '장작더미 앞에서', lines: pyre },
  ...mission('bbAcre','아크레에서 사라진 군대','safed','grove','hold','아크레 수비군','성 밖 기병장',[
    explain('스티븐슨 『동방의 십자군』 · 1266년',null,'1266년 초여름, 바이바르스가 아크레 근방을 공격했다. 해안에 적의 눈길이 쏠린 사이 군대가 내륙의 사파드로 향했다.',{scene:'bbOrchardRoad'}),
    say('baysariBB','지난번 이곳을 밟았을 때도 저 문이 닫혔습니다. 이번엔 사다리를 보낼까요?'),
    say('baibars','저들이 우리 사다리를 세고 있다면 더 좋겠군. 소들은 벌써 산으로 떠났으니.')
  ],'기병을 붙들어 두어라. 네 턴 뒤면 짐수레가 산길로 접어든다.'),
  { id: 'slowerThanOx', name: '소들 사이에서', lines: slowerThanOx },
  { id: 'safed', name: '사파드의 산성', battle: at(safed, 19, 19.5) },
  { id: 'hillPromise', name: '언덕 위의 약속', lines: hillPromise },
  { id: 'borrowedFlags', name: '빌려 온 깃발', battle: at(borrowedFlags, 21, 22.25) },
  { id: 'stoppedRiver', name: '하룻밤 멈춘 강', lines: stoppedRiver },
  ...mission('bbJaffa','야파의 아침','beaufort','fort','leader','야파 수비군','바닷문 수비장',[
    explain('마크리지 1권 2부 · 야파',null,'1268년 3월. 남의 밭에 든 병사들을 벌하며 해안으로 내려온 바이바르스는 야파와 맺은 휴전이 끝났다고 선언하고 성을 쳤다.',{scene:'bbJaffa'}),
    say('aframBB','농부의 밭 한 뙈기 밟는 것도 금하셨는데, 저기는 집이 몇 채입니까?'),
    say('baibars','성문이 열리면 나가는 길부터 내라. 안에서 집을 챙기는 이가 있을 테니.')
  ],'바다로 난 쪽을 맡은 자를 쳐라. 성 밖으로 나오는 사람은 보내 주어라.'),
  { id: 'jaffaDay', name: '하루 걸린 야파', lines: jaffaDay },
  { id: 'beaufort', name: '벼랑 위의 보포르', battle: at(beaufort, 23, 25.5) },
  ...mission('bbTripoli','트리폴리 곁의 탑','beaufort','plain','pair','트리폴리군','망루 수비장',[
    explain('마크리지 1권 2부 · 트리폴리',null,'보포르를 떠나 여러 고개에 군대를 보낸 술탄은 트리폴리 성벽 아래 진을 쳤다. 성 밖에서 여러 차례 충돌한 끝에 이웃한 탑 하나를 겨냥했다.',{scene:'bbCoastWatch'}),
    say('qalawunBB','저 탑에서는 우리가 어느 고개로 말을 보내는지 다 보이겠습니다.'),
    say('baibars','주인도 보겠지. 정작 지켜야 할 곳이 어딘지 알아차리기 전에 떠난다.')
  ],'성벽과 탑 사이를 갈라라. 탑을 지키는 장수와 앞에서 맞서는 부대를 친다.'),
  { id: 'antioch', name: '안티오키아', battle: at(antioch, 26, 26.5) },
  { id: 'ifYouHadSeen', name: '그대가 보았더라면', lines: ifYouHadSeen },
  { id: 'vanished', name: '사라진 술탄', lines: vanished },
  { id: 'meccaHunt', name: '메카로 간 사냥', lines: meccaHunt },
  { id: 'meadow', name: '풀밭의 매복', battle: at(meadow, 28, 25.5) },
  { id: 'boyInOrchard', name: '과수원 길의 아이', lines: boyInOrchard },
  { id: 'krak', name: '크라크 데 슈발리에', battle: at(krak, 29, 31.5) },
  ...mission('bbAkkar','천막까지 날아온 돌','krak','fort','leader','구호기사단','아카르 수비장',[
    explain('마크리지 1권 2부 · 아카르',null,'1271년 라마단. 크라크를 떠난 술탄이 산성 아카르 앞에 투석기를 세웠다. 돌을 주고받던 중 서무를 맡은 장수 만쿠르스가 천막에서 기도하다 날아든 돌에 맞아 숨졌다.',{scene:'bbAkkarCamp'}),
    say('aframBB','저기까지 닿을 줄은 몰랐습니다. 천막을 얼마나 더 물려야 할까요?'),
    say('baibars','서기부터 옮겨라. 오늘 집으로 보낼 편지가 한 장 더 생겼다.')
  ],'투석기의 사선을 벗어나 벽에 붙어라. 수비장을 압박해 성문을 열겠다.'),
  { id: 'montfort', name: '몽포르의 비둘기', battle: at(montfort, 31, 32.75) },
  { id: 'wreckedShips', name: '부서진 배와 나쁜 눈', lines: wreckedShips },
  { id: 'edwardNight', name: '에드워드의 밤', lines: edwardNight },
  { id: 'euphrates', name: '유프라테스를 헤엄치다', battle: at(euphrates, 32, 29.25) },
  { id: 'whiteCup', name: '하얀 술', lines: whiteCup },
  { id: 'sisRoad', name: '시스로 가는 고갯길', battle: at(sisRoad, 34, 37) },
  { id: 'lanceGames', name: '창 놀이', lines: lanceGames },
  { id: 'elbistan', name: '엘비스탄', battle: at(elbistan, 37, 34.75) },
  { id: 'oneDayThrone', name: '닷새짜리 옥좌', lines: oneDayThrone },
  { id: 'countingBones', name: '뼈를 세다', lines: countingBones },
  { id: 'lastCup', name: '마지막 잔', lines: lastCup },
  { id: 'emptyLitter', name: '빈 가마', lines: emptyLitter },
];
prepareCampaign(steps);
