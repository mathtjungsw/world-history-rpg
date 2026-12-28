import { at } from './battles/army.js';
import { courtDay, debtBook, firstKnot, kotaRope, oldPillar, seaView, southRoad, sunLamp, tideNight, tigerCoin, vinaString, wetLedger } from './stories/samudragupta/south.js';
import { borderLetters, cutRope, farthest, forestGate, horseDay, lankaGuest, lastNote, lyreCoin, northNews, sealClay, stoneWords, twelveKnots } from './stories/samudragupta/north.js';
import { ahichhatra, atavika, mathura, matila, susunia } from './battles/samudragupta/north.js';
import { kaurala, kosala, mahakantara } from './battles/samudragupta/forest.js';
import { avamukta, devarashtra, eranda, kanchi, kottura, kusthala, palakka, pishtapura, vengi } from './battles/samudragupta/coast.js';

// 사무드라굽타 편의 순서. 기둥 글에 이름이 있고 자리를 짐작할 수 있는 왕과의 싸움만 전투로 담는다. 군대를 보낸 일과 조공은 이야기로 적는다(docs/samudragupta.md).
export const steps = [
  { id: 'courtDay', name: '눈물이 난 아버지', lines: courtDay },
  { id: 'vinaString', name: '풀린 줄', lines: vinaString },
  { id: 'ahichhatra', name: '두 왕의 이름', battle: at(ahichhatra, 1, 1) },
  { id: 'kotaRope', name: '반 음 낮은 줄', lines: kotaRope },
  { id: 'oldPillar', name: '비어 있는 아래쪽', lines: oldPillar },
  { id: 'southRoad', name: '접은 지도', lines: southRoad },
  { id: 'kosala', name: '남쪽 길의 첫 이름', battle: at(kosala, 2, 4) },
  { id: 'firstKnot', name: '첫 번째 매듭', lines: firstKnot },
  { id: 'mahakantara', name: '호랑이라는 이름의 왕', battle: at(mahakantara, 3, 6) },
  { id: 'tigerCoin', name: '맞힐 뻔한 호랑이', lines: tigerCoin },
  { id: 'kaurala', name: '강이 넓어지는 곳', battle: at(kaurala, 4, 8) },
  { id: 'wetLedger', name: '젖은 장부', lines: wetLedger },
  { id: 'kottura', name: '바다가 보이는 산', battle: at(kottura, 5, 10) },
  { id: 'seaView', name: '건너편이 없는 강', lines: seaView },
  { id: 'eranda', name: '야자 숲의 활', battle: at(eranda, 6, 11) },
  { id: 'devarashtra', name: '곳간 문', battle: at(devarashtra, 7, 12) },
  { id: 'debtBook', name: '재물 신의 빚', lines: debtBook },
  { id: 'pishtapura', name: '이름을 잘못 읽은 도시', battle: at(pishtapura, 8, 14) },
  { id: 'tideNight', name: '하루에 두 번 그리는 지도', lines: tideNight },
  { id: 'avamukta', name: '갈대와 푸른 왕', battle: at(avamukta, 9, 15) },
  { id: 'vengi', name: '해를 모시는 도시', battle: at(vengi, 10, 16) },
  { id: 'sunLamp', name: '거르지 않은 등불', lines: sunLamp },
  { id: 'palakka', name: '먼저 달려 나온 사람', battle: at(palakka, 11, 18) },
  { id: 'kanchi', name: '칸치로 가는 길', battle: at(kanchi, 12, 19) },
  { id: 'farthest', name: '음식 이야기', lines: farthest },
  { id: 'kusthala', name: '열두 번째 이름', battle: at(kusthala, 13, 20) },
  { id: 'twelveKnots', name: '매듭 열둘', lines: twelveKnots },
  { id: 'northNews', name: '닫힌 상자', lines: northNews },
  { id: 'matila', name: '도장 하나 남긴 왕', battle: at(matila, 14, 22) },
  { id: 'sealClay', name: '점토 가루', lines: sealClay },
  { id: 'mathura', name: '야무나의 뱀 깃발', battle: at(mathura, 15, 23) },
  { id: 'cutRope', name: '물길로 열흘', lines: cutRope },
  { id: 'susunia', name: '바위에 이름을 새긴 왕', battle: at(susunia, 16, 24) },
  { id: 'atavika', name: '열여덟 숲', battle: at(atavika, 17, 26) },
  { id: 'forestGate', name: '소금과 꿀', lines: forestGate },
  { id: 'borderLetters', name: '늦게 간 사람', lines: borderLetters },
  { id: 'lankaGuest', name: '외양간에서 잔 손님', lines: lankaGuest },
  { id: 'horseDay', name: '콩밭으로 간 말', lines: horseDay },
  { id: 'lyreCoin', name: '줄 하나 모자란 돈', lines: lyreCoin },
  { id: 'stoneWords', name: '한 문장', lines: stoneWords },
  { id: 'lastNote', name: '열한 번째 매듭', lines: lastNote },
];
