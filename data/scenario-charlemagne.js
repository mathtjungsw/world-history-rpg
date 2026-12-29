import { adapted as say, commentary as explain } from './stories/lines.js';
import { mission } from './campaigns/group24-missions.js';
import { prepareFranks } from './campaigns/group33-charlemagne.js';
import { at } from './battles/army.js';
import { avarWall, elbeBridges } from './battles/charlemagne/east.js';
import { bocholt, detmold, eresburg, hadeln, haseRiver, lidbachRescue, sigiburg, weserCrossing } from './battles/charlemagne/saxony.js';
import { alpineWall, friuliRevolt, hunaldChase, paviaSiege, twoEmperors } from './battles/charlemagne/south.js';
import { christmasCrown, elephantRoad, fallenHorse, greatDitch, harborTears, hotSprings, lastWinter, lechCamp, leoFlight, nettleGarden, nineRings, pillowTablet, tenThousand, threeKingdoms, waterClock } from './stories/charlemagne/emperor.js';
import { afternoonNap, blankPage, closedGate, hildegardSpring, ironCrown, ironKing, irminsul, jesterSong, lombardBride, lupusChoice, oneDayChapel, paderborn, roncesvalles, sheepskin, snowyPope, suntel, twoBrothers, twoRows, verden, widukindBaptism, wisdomForSale } from './stories/charlemagne/king.js';

// 기존 전장 여섯 곳은 archive/reenactments.js에서 같은 ID의 이야기와 재현으로 나뉜다.
// 그가 없던 론세스바예스와 쥔텔산의 패배, 싸움 없이 끝난 바이에른의 일은 이야기로 넘어간다.
export const steps = [
  { id: 'blankPage', name: '빈칸으로 남은 첫 장', lines: blankPage },
  { id: 'snowyPope', name: '눈길을 넘어온 교황', lines: snowyPope },
  { id: 'twoBrothers', name: '두 형제', lines: twoBrothers },
  { id: 'hunaldChase', name: '후날트를 뒤쫓아', battle: at(hunaldChase, 1, 5.25, 'eggihard isembard fulrad kingHunter bernard roland anselm') },
  { id: 'lupusChoice', name: '루푸스의 선택', lines: lupusChoice },
  { id: 'lombardBride', name: '돌려보낸 신부', lines: lombardBride },
  { id: 'eresburg', name: '에레스부르크', battle: at(eresburg, 3, 5.5) },
  { id: 'irminsul', name: '하늘을 떠받친 기둥', lines: irminsul },
  { id: 'jesterSong', name: '광대의 노래', lines: jesterSong },
  { id: 'alpineWall', name: '골짜기의 방벽', battle: at(alpineWall, 6, 6.5) },
  { id: 'ironKing', name: '쇠의 왕', lines: ironKing },
  { id: 'oneDayChapel', name: '하루 만에 지은 예배당', lines: oneDayChapel },
  { id: 'paviaSiege', name: '쇠의 파비아', battle: at(paviaSiege, 8, 9.25) },
  { id: 'ironCrown', name: '두 나라의 왕', lines: ironCrown },
  { id: 'sigiburg', name: '지기부르크의 벽', battle: at(sigiburg, 10, 8.25, 'fulrad wallClimber theodericK geilo kingHunter audulf roland isembard anselm martinDeacon eggihard bernard') },
  { id: 'weserCrossing', name: '베저강을 건너', battle: at(weserCrossing, 12, 14.5, 'fulrad wallClimber theodericK kingHunter audulf eggihard roland isembard geilo anselm martinDeacon adalgisK') },
  { id: 'afternoonNap', name: '낮잠 자는 진영', lines: afternoonNap },
  { id: 'lidbachRescue', name: '뤼베케로 달려가다', battle: at(lidbachRescue, 14, 14.75) },
  { id: 'friuliRevolt', name: '눈길을 넘은 정예', battle: at(friuliRevolt, 17, 19.25, 'isembard fulrad geilo audulf eggihard roland anselm martinDeacon wallClimber kingHunter adalgisK') },
  { id: 'sheepskin', name: '양가죽 외투', lines: sheepskin },
  { id: 'paderborn', name: '오지 않은 한 사람', lines: paderborn },
  ...mission('cmPamplona','산 너머의 첫 성','friuliRevolt','fort','beat','바스크 수비대','팜플로나 성문대',[
    explain('778년 원정 연구',null,'이듬해 초여름, 두 갈래로 내려온 프랑크군 가운데 산맥 서쪽을 넘은 왕의 군대가 팜플로나 앞에 섰다.',{scene:'closedGate'}),
    say('roland','산을 넘는 동안 수레가 두 번이나 멎었습니다. 밀가루를 쏟아 내고 나서야 움직이더군요.'),
    say('charlemagne','들어갈 때 사흘이 걸리면 돌아갈 때는 엿새를 잡아라. 다음 성에서 우리를 얼마나 먹여 줄지도 모르니.')
  ],'산길을 등지고 싸운다. 두 문 중 길이 먼저 트인 곳으로 들어가 성문대를 물려라.'),
  ...mission('cmZaragoza','문 앞에서 걸린 여름','friuliRevolt','fort','hold','사라고사 수비군','성 밖 경비대',[
    explain('778년 원정 연구',null,'에브로강을 건너자 사라고사가 나타났다. 두 원정군은 만났지만 성 안의 통치자가 이븐 알아라비와 같은 뜻인지는 분명하지 않았다.',{scene:'closedGate'}),
    say('ibnArabi','성 위에서 저를 보았습니다. 조금만 더 기다려 주십시오.'),
    say('charlemagne','그대가 안으로 들어갈 자리를 비워 두지. 그동안 우리 군대가 여기서 얼마나 버틸 수 있을지 세어 보겠소.')
  ],'포위망을 지켜라. 성에서 나오는 병사들을 막으며 네 턴 동안 진영을 유지한다.'),
  { id: 'closedGate', name: '닫힌 문', lines: closedGate },
  { id: 'roncesvalles', name: '롤랑의 뿔나팔', lines: roncesvalles },
  { id: 'twoEmperors', name: '발리강의 군대', battle: at(twoEmperors, 21, 23.25, 'fulrad geoffreyAnjou thierryD wallClimber geilo bernard ogierD isembard kingHunter audulf martinDeacon adalgisK') },
  { id: 'bocholt', name: '보홀트의 진지', battle: at(bocholt, 24, 24.25, 'geroldB isembard fulrad theodericK kingHunter audulf wallClimber hessi geilo martinDeacon adalgisK bernard') },
  { id: 'wisdomForSale', name: '지혜를 팝니다', lines: wisdomForSale },
  { id: 'twoRows', name: '오른쪽 줄과 왼쪽 줄', lines: twoRows },
  { id: 'suntel', name: '쥔텔산의 경주', lines: suntel },
  { id: 'verden', name: '페르덴', lines: verden },
  { id: 'hildegardSpring', name: '힐데가르트의 봄', lines: hildegardSpring },
  { id: 'detmold', name: '데트몰트의 들판', battle: at(detmold, 26, 31, 'isembard fulrad wallClimber angilbert martinDeacon audulf geroldB hessi kingHunter bernard') },
  { id: 'haseRiver', name: '하제강의 두 번째 싸움', battle: at(haseRiver, 29, 29.5, 'geroldB isembard fulrad theodericK martinDeacon audulf bernard wallClimber hessi kingHunter angilbert') },
  ...mission('cmWinter','에레스부르크의 겨울길','haseRiver','fort','pair','작센 수비대','숲길 수비대',[
    explain('왕국 연대기 784~785년',null,'홍수로 길이 끊긴 해였다. 아들 카를은 서쪽에서 싸웠다. 왕은 겨울에도 돌아가지 않고 에레스부르크에서 거점을 하나씩 압박했다.',{scene:'widukindBaptism'}),
    say(null,'병사가 장작을 내려놓았다. 나무 중간에 희미한 칼자국이 났다.'),
    say('charlemagne','처음 이곳에 왔을 때 길을 찾으라고 내가 나무에 새기게 한 금이다. 그 나무로 이제 불을 피우는구나.')
  ],'울타리 앞에 나온 선봉을 먼저 막고 숲길 수비대를 밀어내라.'),
  { id: 'widukindBaptism', name: '비두킨트의 하얀 옷', lines: widukindBaptism },
  { id: 'lechCamp', name: '레흐강 가의 진영', lines: lechCamp },
  ...mission('cmWilzi','두 다리 너머의 길','elbeBridges','river','beat','빌치군','빌치 전위대',[
    explain('왕국 연대기 789년',null,'엘베강에 놓은 다리 두 개로 프랑크군과 작센군이 건넜다. 오보드리트의 비찬도 함께했다. 하펠강에는 아군의 배가 보였다.',{scene:'lechCamp'}),
    say('witzan','저 숲에서 길이 둘로 갈라집니다. 그다음 마을은 작아서 지도에 없겠지요.'),
    say('charlemagne','그 마을에서 우리에게 길을 일러 줄 사람을 만날 수 있겠소?'),
    say('witzan','불 지르지 않고 지나가시겠다고 약속하면요.')
  ],'여울 남북으로 군사를 나눈다. 적이 길을 막고 있는 동안 앞선 대열부터 밀어내라.'),
  { id: 'elbeBridges', name: '엘베강의 두 다리', battle: at(elbeBridges, 31, 32) },
  { id: 'avarWall', name: '캄프강의 방벽', battle: at(avarWall, 33, 32.75, 'isembard hildebold wallClimber witzan kingHunter angilbert hessi charlesYounger audulf') },
  { id: 'nineRings', name: '아홉 겹의 고리', lines: nineRings },
  { id: 'nettleGarden', name: '쐐기풀 뽑는 아들', lines: nettleGarden },
  { id: 'greatDitch', name: '강과 강을 잇는 도랑', lines: greatDitch },
  { id: 'pillowTablet', name: '베개 밑의 서판', lines: pillowTablet },
  { id: 'hotSprings', name: '따뜻한 물의 도시', lines: hotSprings },
  { id: 'hadeln', name: '둑과 도랑의 땅', battle: at(hadeln, 35, 35.5) },
  { id: 'leoFlight', name: '밤에 도망친 교황', lines: leoFlight },
  { id: 'christmasCrown', name: '성탄절의 왕관', lines: christmasCrown },
  { id: 'elephantRoad', name: '바그다드에서 온 코끼리', lines: elephantRoad },
  { id: 'tenThousand', name: '만 명의 길', lines: tenThousand },
  { id: 'waterClock', name: '물시계의 기사들', lines: waterClock },
  { id: 'harborTears', name: '창가의 눈물', lines: harborTears },
  { id: 'fallenHorse', name: '고꾸라진 말', lines: fallenHorse },
  { id: 'lastWinter', name: '마지막 겨울', lines: lastWinter },
  { id: 'threeKingdoms', name: '셋으로 나뉜 나라', lines: threeKingdoms },
];

prepareFranks(steps);
