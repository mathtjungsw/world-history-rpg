import { at, built } from '../battles/army.js';
import { balbusValley, clupeaRiver, hippoRaid, insubria, locriLadder, mezetulusField, syphaxTaken, thapsusRoad, threeSquadrons } from '../battles/scipio/africa.js';
import { auringis, ausetani, blackStones, cissa, ebroMouth, ibera, iliturgiCamps, iliturgiRun, intibili, marciusFar, marciusNear, marciusWall, munda, nightMarch, oakumCoast, saddleWall, saguntumBack, victoryHill } from '../battles/scipio/fathers.js';
import { astapa, bareHill, carteia, celtiberians, hannoBaetis, indibilisLast, novaNight, orongis } from '../battles/scipio/spain.js';
import { cannaeWedge, trebiaBreak } from '../battles/scipio/youth.js';
import { envoyShip, magnesia, magnesiaCamp, myonnesus, pergamonDusk, pergamonFirst, phrygiaRiver, thermusConvoy } from '../battles/scipio/zama.js';
import { splitArmy } from '../stories/scipio/youth.js';

// 스키피오 편에서 빼어 따로 모아 둔 차례. 스키피오가 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = built('classic', [
  { id: 'trebiaBreak', name: '눈보라 속의 만 명', next: 'cannaeRiver', battle: at(trebiaBreak, 9, 10.25, 'bibulus philus archagathos trebellius laelius scipioLucius') },
  { id: 'cannaeWedge', name: '쐐기꼴의 육백', next: 'busaHouse', battle: at(cannaeWedge, 12, 13.25, 'laelius appius trebellius archagathos philus digitius') },
  { id: 'cissa', name: '키사의 첫 승리', next: 'whiteToga', battle: at(cissa, 15, 14.25, 'fonteius digitius archagathos trebellius massiliaCaptain abilyx') },
  { id: 'ausetani', name: '넉 자나 쌓인 눈', next: 'whiteToga', battle: at(ausetani, 19, 21.25, 'digitius abilyx archagathos marciusL fonteius massiliaCaptain') },
  { id: 'ebroMouth', name: '강어귀의 배 마흔 척', next: 'whiteToga', battle: at(ebroMouth, 23, 23.5, 'marciusL digitius archagathos fonteius trebellius') },
  { id: 'oakumCoast', name: '롱군티카의 밧줄 창고', next: 'whiteToga', battle: at(oakumCoast, 26, 28.25, 'fonteius abilyx archagathos marciusL trebellius massiliaCaptain') },
  { id: 'ibera', name: '이베라의 두 싸움', next: 'whiteToga', battle: at(ibera, 31, 27.5, 'fonteius trebellius digitius archagathos marciusL massiliaCaptain abilyx') },
  { id: 'iliturgiCamps', name: '세 진영 사이의 곡식', next: 'whiteToga', battle: at(iliturgiCamps, 32, 29.75, 'marciusL fonteius trebellius abilyx digitius massiliaCaptain archagathos') },
  { id: 'intibili', name: '인티빌리의 두 번째 싸움', next: 'whiteToga', battle: at(intibili, 33, 35, 'marciusL massiliaCaptain abilyx archagathos scipioElder trebellius digitius') },
  { id: 'victoryHill', name: '언덕에 갇힌 집정관', next: 'whiteToga', battle: at(victoryHill, 38, 40.25) },
  { id: 'iliturgiRun', name: '두 진영 사이로', next: 'whiteToga', battle: at(iliturgiRun, 41, 43.25, 'scipioElder trebellius abilyx archagathos fonteius digitius massiliaCaptain') },
  { id: 'munda', name: '문다의 네 시간', next: 'whiteToga', battle: at(munda, 44, 45.25) },
  { id: 'auringis', name: '들것 위의 장군', next: 'whiteToga', battle: at(auringis, 49, 51, 'scipioElder marciusL massiliaCaptain archagathos fonteius digitius abilyx') },
  { id: 'saguntumBack', name: '여덟 해 만의 사군툼', next: 'whiteToga', battle: at(saguntumBack, 54, 53.75, 'marciusL digitius massiliaCaptain archagathos fonteius trebellius abilyx') },
  { id: 'splitArmy', name: '나누어진 군대', next: 'spainNews', lines: splitArmy },
  { id: 'nightMarch', name: '한밤의 마지막 행군', next: 'spainNews', battle: at(nightMarch, 58, 55) },
  { id: 'saddleWall', name: '안장으로 쌓은 울타리', next: 'spainNews', battle: at(saddleWall, 59, 55.75, 'digitius massiliaCaptain abilyx archagathos marciusL trebellius') },
  { id: 'marciusWall', name: '울다가 달려 나간 군대', next: 'spainNews', battle: at(marciusWall, 61, 63, 'digitius massiliaCaptain abilyx archagathos trebellius') },
  { id: 'marciusNear', name: '잠든 진영의 짚 지붕', next: 'spainNews', battle: at(marciusNear, 65, 69.5) },
  { id: 'marciusFar', name: '피 묻은 방패', next: 'spainNews', battle: at(marciusFar, 70, 71.75, 'digitius massiliaCaptain abilyx archagathos trebellius') },
  { id: 'blackStones', name: '안개 낀 검은 돌', next: 'spainNews', battle: at(blackStones, 73, 66.25, 'fonteius trebellius digitius archagathos massiliaCaptain abilyx') },
  { id: 'celtiberians', name: '켈티베리아의 갈라진 땅', next: 'ilipaAmbush', battle: at(celtiberians, 99, 100, 'trebellius digitius flaminiusG archagathos scipioLucius edeco allucius laelius') },
  { id: 'orongis', name: '오롱기스의 두 겹 구덩이', next: 'ilipaAmbush', battle: at(orongis, 103, 103.75, 'digitius flaminiusG archagathos silanusM laelius marciusL edeco allucius') },
  { id: 'bareHill', name: '벌거벗은 언덕의 육천', next: 'sigaHarbor', battle: at(bareHill, 120, 123, 'trebellius digitius flaminiusG archagathos laelius scipioLucius edeco allucius culchas') },
  { id: 'astapa', name: '아스타파의 성문', next: 'sucroCamp', battle: at(astapa, 139, 142.25, 'trebellius flaminiusG archagathos culchas scipioLucius digitius edeco allucius') },
  { id: 'hannoBaetis', name: '돈으로 모은 사천 명', next: 'sucroCamp', battle: at(hannoBaetis, 143, 148.75, 'trebellius digitius flaminiusG archagathos silanusM scipioLucius allucius culchas abilyx') },
  { id: 'carteia', name: '해협의 물살', next: 'sucroCamp', battle: at(carteia, 150, 149.5) },
  { id: 'novaNight', name: '호수 쪽 성벽의 밤', next: 'fabiusDebate', battle: at(novaNight, 161, 166.75, 'silanusM allucius culchas abilyx flaminiusG archagathos edeco massiliaCaptain') },
  { id: 'indibilisLast', name: '인디빌리스의 마지막 싸움', next: 'emptyHands', battle: at(indibilisLast, 167, 169.75, 'serviusC marciusL edeco allucius archagathos digitius culchas abilyx massiliaCaptain fonteius') },
  { id: 'hippoRaid', name: '밤에 닿은 히포의 바닷가', next: 'twoCitadels', battle: at(hippoRaid, 169, 172.75, 'sergiusM trebellius catoQ scipioLucius matienus archagathos') },
  { id: 'locriLadder', name: '성채에서 내려온 사다리', next: 'twoCitadels', battle: at(locriLadder, 173, 173.25, 'laelius digitius catoQ archagathos trebellius scipioLucius') },
  { id: 'thapsusRoad', name: '돌아온 왕자', next: 'sophonisbaWedding', battle: at(thapsusRoad, 180, 171.5, 'dacamas balbusHerder galaVeteran') },
  { id: 'mezetulusField', name: '갈라의 노병들', next: 'sophonisbaWedding', battle: at(mezetulusField, 181, 176.25) },
  { id: 'balbusValley', name: '발부스산의 좁은 골짜기', next: 'sophonisbaWedding', battle: at(balbusValley, 183, 172.25) },
  { id: 'clupeaRiver', name: '넷이 남은 강가', next: 'sophonisbaWedding', battle: at(clupeaRiver, 184, 178.25) },
  { id: 'threeSquadrons', name: '세 갈래로 흩어져라', next: 'sophonisbaWedding', battle: at(threeSquadrons, 187, 179.5) },
  { id: 'syphaxTaken', name: '말에서 떨어진 왕', next: 'kingFalls', battle: at(syphaxTaken, 242, 246, 'galaVeteran balbusHerder baebius thermusQ trebellius dacamas massiva digitius archagathos') },
  { id: 'insubria', name: '마고의 마지막 전투', next: 'hannibalRecalled', battle: at(insubria, 246, 241.75, 'varusM serviusC lentulusL marciusL archagathos fonteius fabiusYoung philus acidinus') },
  { id: 'envoyShip', name: '사절의 배', next: 'hannibalRecalled', battle: at(envoyShip, 247, 245.75) },
  { id: 'thermusConvoy', name: '산마루의 보급대', next: 'threeSpies', battle: at(thermusConvoy, 255, 261, 'laelius catoQ baebius archagathos masinissa octaviusG digitius') },
  { id: 'pergamonFirst', name: '페르가몬 성문 앞의 천 명', next: 'sonReturned', battle: at(pergamonFirst, 280, 282.75) },
  { id: 'pergamonDusk', name: '해 질 녘의 뒤쫓기', next: 'sonReturned', battle: at(pergamonDusk, 284, 289) },
  { id: 'myonnesus', name: '불 단지를 매단 배', next: 'sonReturned', battle: at(myonnesus, 287, 281, 'massiliaCaptain archagathos aemiliusM octaviusG digitius cretanArcher') },
  { id: 'phrygiaRiver', name: '프뤼기아강의 천 기병', next: 'brotherWins', battle: at(phrygiaRiver, 288, 286.75, 'diophanes aemiliusM archagathos digitius eumenesKing cretanArcher regillus') },
  { id: 'magnesia', name: '마그네시아의 안개', next: 'brotherWins', battle: at(magnesia, 289, 285.5, 'attalusP cretanArcher archagathos digitius regillus diophanes aemiliusM trebellius') },
  { id: 'magnesiaCamp', name: '진영 앞의 아이밀리우스', next: 'brotherWins', battle: at(magnesiaCamp, 290, 292.5, 'attalusP cretanArcher digitius regillus domitiusG diophanes trebellius') },
]);
