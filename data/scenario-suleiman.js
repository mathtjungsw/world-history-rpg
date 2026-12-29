import { mission, prepareMissions } from './campaigns/group30-missions.js';
import { adapted as A, commentary as C, record as R } from './stories/lines.js';
import { at } from './battles/army.js';
import { englishBastion, flagOnWall, greatTower, lastBastion, lowerTown } from './battles/suleiman/danube.js';
import { esztergom, fehervar, riverNight, snowPass, van } from './battles/suleiman/east.js';
import { buda1529, koszeg, mohacsCharge, mohacsKing, viennaGate, viennaSortie } from './battles/suleiman/hungary.js';
import { causeway, twoTowns } from './battles/suleiman/sziget.js';
import { burningTents, coldBreakfast, dravaBridge, emperorsShadow, falconKeeper, kettles, laughingOne, oldKnight, tenthSultan, threeCoffins, threeStatues, youngKing } from './stories/suleiman/dawn.js';
import { babyKing, clayBowl, emptyRoom, forestQuran, fourMinarets, lastMarch, lastSupper, lawgiver, redBeard, roundCity, runawayPrince, silentDrum, silentTent, starClock, statuesOfMen, thirteenDays, zrinyiSortie } from './stories/suleiman/dusk.js';

// 술레이만 대제 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 술레이만이 몸소 나간 원정의 싸움만 담는다.
// snowPass와 riverNight는 지형·이전 저장 처리 뒤 재현으로 분리한다. 본편 대체 장면은 group30-suleiman.js에 둔다.
const vienna='쉼머 『빈 포위』 제1부';
export const steps = [
  { id: 'tenthSultan', name: '열 번째 술탄', lines: tenthSultan },
  { id: 'lowerTown', name: '베오그라드의 아랫성', battle: at(lowerTown, 1, 5) },
  { id: 'greatTower', name: '성채의 큰 탑', battle: at(greatTower, 3, 4.5) },
  { id: 'threeCoffins', name: '개선과 작은 관', lines: threeCoffins },
  { id: 'englishBastion', name: '로도스, 잉글랜드 보루', battle: at(englishBastion, 4, 2.75, 'ayasP sinanM hamonM ahmedH kasimP ilyasY piriM baliAga') },
  { id: 'flagOnWall', name: '벽 위의 깃발', battle: at(flagOnWall, 6, 9, 'ilyasY ayasP sinanM mustafaC kurtogluM kasimP hamonM piriM ahmedH') },
  ...mission('sgRhodes','가을비에 잠긴 참호','lastBastion','fort','beat','성 요한 기사단','참호 수비대',[
    C('로도스 포위전 · 11월 공세',null,'9월의 돌격으로도 기사단을 몰아내지 못했다. 11월 말, 포위한 쪽도 병과 추위에 시달리며 다시 성벽을 향했다.',{scene:'oldKnight'}),
    A('ahmedH','첫 줄이 무릎까지 젖었습니다. 다음 줄은 어디에 세웁니까?'),
    A('suleiman','같은 구덩이에 들이밀지 말게. 마른 발로 저쪽 보루에 닿을 길이 하나쯤은 있겠지.'),
  ],'두 길을 살펴 참호 수비대를 물려라.'),
  { id: 'lastBastion', name: '겨울비 속의 보루', battle: at(lastBastion, 8, 8) },
  { id: 'oldKnight', name: '늙은 기사단장', lines: oldKnight },
  { id: 'falconKeeper', name: '매를 돌보던 벗', lines: falconKeeper },
  { id: 'kettles', name: '뒤엎은 솥', lines: kettles },
  { id: 'dravaBridge', name: '끊어 버린 다리', lines: dravaBridge },
  { id: 'mohacsCharge', name: '모하치, 쇠의 돌격', battle: at(mohacsCharge, 10, 7.5, 'baliBey behramP hamonM husrevB skenderC ayasP sinanM kasimP mihaloglu') },
  { id: 'mohacsKing', name: '모하치, 비 내리는 저녁', battle: at(mohacsKing, 11, 14, 'ilyasY sinanM behramP hamonM husrevB kasimP skenderC ayasP mihaloglu') },
  { id: 'youngKing', name: '스무 살의 왕', lines: youngKing },
  { id: 'threeStatues', name: '조각상 셋', lines: threeStatues },
  { id: 'laughingOne', name: '웃는 이', lines: laughingOne },
  { id: 'buda1529', name: '부다를 되찾다', battle: at(buda1529, 13, 14.25) },
  { id: 'coldBreakfast', name: '빈의 식은 아침밥', lines: coldBreakfast },
  ...mission('sgScots','빈 북쪽의 작은 싸움','viennaGate','plain','pair','빈 수비대','북문 경비대',[
    R(vienna,null,'10월 2일. 케른트너 탑 아래의 갱도가 발각됐다. 같은 무렵 오스만군의 다른 부대가 스코틀랜드 수도원 쪽 문 가까이 나아갔다.',{scene:'coldBreakfast'}),
    A('ibrahimP','남쪽에서는 땅굴 파는 소리를 알아챘답니다. 어느 문에 병사를 더 둘지 저들도 고민하겠지요.'),
    A('suleiman','그럼 북쪽에선 발소리를 들려주게. 문 앞까지 가 보고 돌아오라고.'),
  ],'북문 경비대와 선봉대를 꺾어라. 성안으로 깊이 들어가지 마라.'),
  { id: 'viennaSortie', name: '빈, 새벽의 출격', battle: at(viennaSortie, 15, 12.25, 'baliBey hamonM husrevB skenderC ayasP kasimP sinanM behramP mihaloglu') },
  ...mission('sgBreach','탑 위의 나팔 소리','viennaGate','fort','pair','빈 수비대','성문 엄호대',[
    R(vienna,null,'10월 9일 오후. 케른트너 문 양옆에서 화약이 터졌다. 도시 쪽 대포들이 뒤따라오는 오스만 기병을 겨눴다.',{scene:'burningTents'}),
    A('ilyasY','저쪽 탑에 나팔수가 올라갔습니다. 아직 우리가 올라가지도 않았는데요.'),
    A('suleiman','탑을 올려다보느라 발밑을 잊지 말게. 말이 지나는 길부터 열어야 하네.'),
  ],'성문 엄호대와 선봉대를 먼저 쳐서 뒤따르는 기병을 지켜라.'),
  ...mission('sgStuben','두 문 사이의 기수','viennaGate','fort','beat','빈 수비대','슈투벤 문 총병대',[
    R(vienna,null,'10월 11일 아침. 케른트너 문과 슈투벤 문 사이에 새 틈이 났다. 슈투벤 문 근처에서도 폭발이 일었다.',{scene:'coldBreakfast'}),
    A('ibrahimP','한쪽에서 깃발이 보여도 다른 쪽은 모를 겁니다. 두 곳이 너무 멉니다.'),
    A('suleiman','그럼 먼저 오른 이에게 부탁하게. 기를 눕히지 말고 높이 쳐들라고.'),
  ],'슈투벤 문 총병대를 흩어 기수가 다가갈 길을 열어라.'),
  ...mission('sgCloth','돌무더기 위의 깃발','viennaGate','plain','hold','빈 수비대','에스파냐 보병대',[
    R(vienna,null,'이튿날. 다시 화약이 터지자 성벽 잔해 위에 에스파냐 병사들이 깃발을 들고 나타났다.',{scene:'burningTents'}),
    A('ilyasY','어제 우리 기수가 있던 자립니다. 또 올라가라는 명령입니까?'),
    A('suleiman','네 뒤의 병사들부터 내려보내게. 흩어진 이들이 돌아올 때까지 여기서 버티자.'),
  ],'돌무더기 앞을 네 턴 지키거나 맞선 부대를 모두 물려라.'),
  { id: 'viennaGate', name: '빈, 케른트너 문', battle: at(viennaGate, 17, 16, 'sinanM behramP hamonM ayasP kasimP mihaloglu baliBey husrevB skenderC') },
  { id: 'burningTents', name: '불타는 천막', lines: burningTents },
  ...mission('sgMines','쾨세그의 작은 대포','koszeg','fort','pair','쾨세그 수비대','흉벽 수비대',[
    R('젠킨스 『이브라힘 파샤』 4장',null,'1532년 8월. 먼저 온 이브라힘의 진에 술탄이 합류했다. 작은 포들이 성벽 꼭대기를 허무는 동안 아래에서는 갱도를 팠다.',{scene:'emperorsShadow'}),
    A('ibrahimP','기억하십니까? 저 성의 지휘관이 사신으로 와서 우리 앞에 섰던 날을요.'),
    A('suleiman','기억하네. 그날은 그가 날 기다렸지. 오늘은 얼마나 나를 기다리게 할까?'),
  ],'두 통로로 접근해 흉벽 수비대와 선봉대를 꺾어라.'),
  { id: 'koszeg', name: '쾨세그, 여덟 개의 깃발', battle: at(koszeg, 18, 17.75, 'ilyasY nasuhM sinanM behramP husrevB ayasP kasimP baliBey hamonM skenderC') },
  { id: 'emperorsShadow', name: '만나지 못한 두 황제', lines: emperorsShadow },
  { id: 'snowPass', name: '자그로스의 눈길', battle: at(snowPass, 20, 21.75, 'hamonM sinanM ayasP husrevB behramP ilyasY ulamaP skenderC') },
  { id: 'roundCity', name: '칼리프의 도시', lines: roundCity },
  { id: 'lastSupper', name: '벗과 먹은 저녁', lines: lastSupper },
  { id: 'redBeard', name: '붉은 수염', lines: redBeard },
  { id: 'thirteenDays', name: '열사흘 만의 다리', lines: thirteenDays },
  { id: 'riverNight', name: '부다, 강가의 밤', battle: at(riverNight, 21, 21.5, 'orhanT nasuhM hadimSP hamonM rustemP ulamaP ilyasY karaAhmed') },
  { id: 'babyKing', name: '천막에 온 아기 왕', lines: babyKing },
  { id: 'starClock', name: '별을 보여 주는 시계', lines: starClock },
  ...mission('sgSiklos','두 성의 열쇠','esztergom','fort','beat','시클로시 수비대','시클로시 성문대',[
    C('튀르키예 이슬람 백과 · 페치',null,'1543년 여름. 술탄은 부다를 둘러싼 성들을 차례로 압박했다. 시클로시를 포위한 진영에 성의 열쇠를 들고 손님들이 찾아왔다.',{scene:'babyKing'}),
    A('orhanT','열쇠가 왔는데 왜 저 문 위에서는 아직도 총을 쏘지요?'),
    A('suleiman','그 사람들에게 어느 도시에서 왔느냐고 먼저 물어보게.'),
  ],'시클로시 성문대를 꺾어라. 다른 성에서 온 사절은 보내 주어라.'),
  { id: 'esztergom', name: '에스테르곰, 강 위의 바위', battle: at(esztergom, 24, 26.5, 'nasuhM karaAhmed ulamaP hamonM rustemP hadimSP ilyasY yahyaoglu') },
  { id: 'fehervar', name: '왕들의 도시', battle: at(fehervar, 26, 26.5) },
  { id: 'runawayPrince', name: '도망 온 왕자', lines: runawayPrince },
  { id: 'van', name: '호숫가의 바위산, 반', battle: at(van, 28, 33) },
  { id: 'silentTent', name: '소리 없는 천막', lines: silentTent },
  { id: 'statuesOfMen', name: '조각상 같은 사람들', lines: statuesOfMen },
  { id: 'fourMinarets', name: '시난의 돔', lines: fourMinarets },
  { id: 'emptyRoom', name: '비어 버린 방', lines: emptyRoom },
  { id: 'clayBowl', name: '질그릇', lines: clayBowl },
  { id: 'lastMarch', name: '열세 번째 원정', lines: lastMarch },
  ...mission('sgSziget','물이 빠지는 옛 도시','twoTowns','river','pair','시게트 수비대','옛 도시 방어대',[
    C('튀르키예 이슬람 백과 · 시게트바르',null,'1566년 8월. 북쪽 언덕에 술탄의 천막이 섰다. 물길을 사이에 두고 성채와 두 도시가 다리로 이어져 있었다.',{scene:'lastMarch'}),
    A('sokolluM','어젯밤 물 위에 떠 있던 나뭇가지가 바닥에 걸렸습니다.'),
    A('suleiman','해자의 물이 빠지는군. 가마를 조금 더 돌려 주게. 병사들 발이 보이도록.'),
  ],'물이 낮은 길로 나가 옛 도시 방어대와 선봉대를 물리쳐라.'),
  { id: 'twoTowns', name: '시게트바르의 새 도시', battle: at(twoTowns, 31, 31.25) },
  { id: 'causeway', name: '늪을 건너는 둑길', battle: at(causeway, 33, 31.5) },
  { id: 'silentDrum', name: '울리지 않는 큰북', lines: silentDrum },
  { id: 'zrinyiSortie', name: '즈리니의 마지막 옷', lines: zrinyiSortie },
  { id: 'forestQuran', name: '숲속의 목소리', lines: forestQuran },
  { id: 'lawgiver', name: '법을 세운 이', lines: lawgiver },
];
prepareMissions(steps);
