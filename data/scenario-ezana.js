import { at } from './battles/army.js';
import { boyTeacher, breadCount, caravan, chairBearer, emptyStool, gifts, stoneSeat, threeHands } from './stories/ezana/hills.js';
import { afterStone, fourTowns, goldMark, lastLine, saturday, sheCamel, thriceOath, twoSeats, unknownNumber, wrongLetter } from './stories/ezana/rivers.js';
import { agwezat, alaha, fourTribes } from './battles/ezana/hills.js';
import { kasu, kemalke, seda } from './battles/ezana/rivers.js';

// 에자나 편의 순서. 왕이 군대와 함께 갔다고 비문에 적힌 싸움만 전투로 담는다. 형제와 군대만 보낸 원정은 이야기로 적는다(docs/ezana.md).
export const steps = [
  { id: 'emptyStool', name: '등받이 없는 의자', lines: emptyStool },
  { id: 'breadCount', name: '하루 이만 이천 개', lines: breadCount },
  { id: 'threeHands', name: '돌 하나, 글자 셋', lines: threeHands },
  { id: 'gifts', name: '가벼운 선물', lines: gifts },
  { id: 'agwezat', name: '사흘째의 짐', battle: at(agwezat, 1, 1) },
  { id: 'chairBearer', name: '의자를 드는 사람', lines: chairBearer },
  { id: 'caravan', name: '저울만 돌아왔다', lines: caravan },
  { id: 'alaha', name: '알라하의 진', battle: at(alaha, 3, 5) },
  { id: 'fourTribes', name: '네 이름과 알리타', battle: at(fourTribes, 5, 8) },
  { id: 'stoneSeat', name: '아무도 앉지 않는 자리', lines: stoneSeat },
  { id: 'boyTeacher', name: '장부를 맡은 사람', lines: boyTeacher },
  { id: 'goldMark', name: '손톱만 한 십자', lines: goldMark },
  { id: 'wrongLetter', name: '형제가 하나 늘다', lines: wrongLetter },
  { id: 'thriceOath', name: '맹세 세 번', lines: thriceOath },
  { id: 'saturday', name: '여드레, 토요일', lines: saturday },
  { id: 'kemalke', name: '못 건넌다던 강', battle: at(kemalke, 7, 11) },
  { id: 'sheCamel', name: '암낙타를 탄 소금 장수', lines: sheCamel },
  { id: 'seda', name: '스물사흘째 강가', battle: at(seda, 8, 13) },
  { id: 'unknownNumber', name: '비워 둔 숫자', lines: unknownNumber },
  { id: 'kasu', name: '두 강이 만나는 곳', battle: at(kasu, 9, 15) },
  { id: 'fourTowns', name: '흐린 물과 맑은 물', lines: fourTowns },
  { id: 'twoSeats', name: '심은 의자', lines: twoSeats },
  { id: 'lastLine', name: '숫자가 없는 끝줄', lines: lastLine },
  { id: 'afterStone', name: '두 번 읽은 줄', lines: afterStone },
];
