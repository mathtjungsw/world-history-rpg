import { at } from './battles/army.js';
import { fatherVow, lampVillage, manijaName, namingStar, otherStone, templeWall, youngTusker } from './stories/rajendra/prince.js';
import { foreignTemple, kanchiNight, lankaCrowns, sheElephant, sonShade, twoUmbrellas } from './stories/rajendra/king.js';
import { elephantBridge, farGuests, godavariBath, hiddenChild, lastLine, manyShips, nephewCrown, riceStudy, threeShrines, waterErrand, waterPillar } from './stories/rajendra/water.js';
import { donur, iditurai, kollipakkai, mannai, tuluva, vanavasi } from './battles/rajendra/west.js';
import { kandalur, kerala, pandya } from './battles/rajendra/south.js';
import { musangi, odda } from './battles/rajendra/north.js';

// 라젠드라 1세 편의 순서. 왕이나 왕세자가 몸소 이끌었다고 볼 근거가 있는 싸움만 전투로 담고, 장군만 보낸 갠지스·스리랑카·바다 원정은 이야기나 문서(docs/rajendra.md)에 적는다.
export const steps = [
  { id: 'namingStar', name: '이름이 긴 아이', lines: namingStar },
  { id: 'youngTusker', name: '어금니 코끼리', lines: youngTusker },
  { id: 'tuluva', name: '바다를 낀 길', battle: at(tuluva, 1, 7) },
  { id: 'manijaName', name: '사람보다 긴 이름', lines: manijaName },
  { id: 'fatherVow', name: '입으로만 한 맹세', lines: fatherVow },
  { id: 'iditurai', name: '두 강 사이의 땅', battle: at(iditurai, 3, 10) },
  { id: 'vanavasi', name: '숲이 울타리인 성', battle: at(vanavasi, 5, 13) },
  { id: 'kollipakkai', name: '가시나무 성벽', battle: at(kollipakkai, 7, 15) },
  { id: 'mannai', name: '만나이의 요새', battle: at(mannai, 9, 24) },
  { id: 'lampVillage', name: '꺼지지 않는 등잔', lines: lampVillage },
  { id: 'donur', name: '돌아가는 길', battle: at(donur, 11, 26) },
  { id: 'otherStone', name: '저쪽의 돌', lines: otherStone },
  { id: 'templeWall', name: '성벽을 쌓은 사람', lines: templeWall },
  { id: 'twoUmbrellas', name: '우산 두 개', lines: twoUmbrellas },
  { id: 'foreignTemple', name: '항구의 절', lines: foreignTemple },
  { id: 'lankaCrowns', name: '맡겨 둔 왕관', lines: lankaCrowns },
  { id: 'sheElephant', name: '암코끼리의 산책', lines: sheElephant },
  { id: 'pandya', name: '남쪽 별을 보고', battle: at(pandya, 13, 21) },
  { id: 'kerala', name: '도끼가 만든 땅', battle: at(kerala, 15, 26) },
  { id: 'kandalur', name: '바닷가의 살라이', battle: at(kandalur, 17, 29) },
  { id: 'sonShade', name: '우산의 그늘', lines: sonShade },
  { id: 'kanchiNight', name: '불 놓은 손', lines: kanchiNight },
  { id: 'musangi', name: '불붙은 깃발', battle: at(musangi, 19, 28) },
  { id: 'waterErrand', name: '물 심부름', lines: waterErrand },
  { id: 'elephantBridge', name: '코끼리로 놓은 다리', lines: elephantBridge },
  { id: 'godavariBath', name: '항아리가 온 날', lines: godavariBath },
  { id: 'odda', name: '덤벼드는 코끼리', battle: at(odda, 21, 30) },
  { id: 'nephewCrown', name: '절을 몇 번 할까', lines: nephewCrown },
  { id: 'waterPillar', name: '물로 된 기둥', lines: waterPillar },
  { id: 'manyShips', name: '흔들리는 바다로', lines: manyShips },
  { id: 'riceStudy', name: '문밖의 일흔여섯째', lines: riceStudy },
  { id: 'hiddenChild', name: '숨겨 기른 이름', lines: hiddenChild },
  { id: 'farGuests', name: '바다를 건넌 이름', lines: farGuests },
  { id: 'threeShrines', name: '사당 세 채', lines: threeShrines },
  { id: 'lastLine', name: '비워 둔 줄', lines: lastLine },
];
