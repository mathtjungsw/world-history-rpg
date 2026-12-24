import { at } from './battles/army.js';
import { brokenLadders, darkNight, orchhaSiege, seventeenDays, streetByStreet } from './battles/lakshmibai/jhansi.js';
import { bhander, golauli, kotahKiSerai, kunch, morar } from './battles/lakshmibai/north.js';
import { balladNight, gardenPyre, gopalpurTrees, phoolBagh, summerWell } from './stories/lakshmibai/gwalior.js';
import { adoptionDay, betwaFires, burnedBooks, juneEighth, notMyJhansi, riverGirl, theatreKing, towerWindow, twoLetters, unsentLetter, widowMorning } from './stories/lakshmibai/jhansi.js';

// 락슈미바이 편의 순서. 라니가 몸소 나선 싸움만 담았다. 카레라와 마우라니푸르, 베트와강, 괄리오르 함락처럼 그 자리에 없던 싸움은 이야기로 전한다.
export const steps = [
  { id: 'riverGirl', name: '강가의 아이', lines: riverGirl },
  { id: 'theatreKing', name: '책을 모으는 왕', lines: theatreKing },
  { id: 'adoptionDay', name: '다섯 살의 왕', lines: adoptionDay },
  { id: 'notMyJhansi', name: '내 잔시를 내놓지 않겠다', lines: notMyJhansi },
  { id: 'widowMorning', name: '읽히지 않는 청원', lines: widowMorning },
  { id: 'juneEighth', name: '1857년 6월 8일', lines: juneEighth },
  { id: 'twoLetters', name: '맡겨진 나라', lines: twoLetters },
  { id: 'orchhaSiege', name: '잔시를 에워싼 오르차', battle: at(orchhaSiege, 1, 2.25, 'raghunathSingh laluBakhshi moropant jawahirSingh motiBai khudaBakhsh mardanSingh kashiBai') },
  { id: 'unsentLetter', name: '보내지 않은 편지', lines: unsentLetter },
  { id: 'seventeenDays', name: '성벽을 고치는 여인들', battle: at(seventeenDays, 4, 6.75) },
  { id: 'betwaFires', name: '베트와강의 불빛', lines: betwaFires },
  { id: 'brokenLadders', name: '부러진 사다리', battle: at(brokenLadders, 10, 12, 'jawahirSingh gulMuhammad deshmukh laluBakhshi moropant khudaBakhsh motiBai kashiBai raghunathSingh mundar') },
  { id: 'streetByStreet', name: '집에서 집으로', battle: at(streetByStreet, 13, 13.25, 'raghunathSingh khudaBakhsh deshmukh mundar jawahirSingh kashiBai motiBai laluBakhshi moropant') },
  { id: 'towerWindow', name: '탑의 창문', lines: towerWindow },
  { id: 'darkNight', name: '처음으로 캄캄한 밤', battle: at(darkNight, 16, 23, 'gulMuhammad raghunathSingh jawahirSingh moropant deshmukh kashiBai') },
  { id: 'bhander', name: '먹다 만 아침', battle: at(bhander, 18, 19.5) },
  { id: 'burnedBooks', name: '사라진 책들', lines: burnedBooks },
  { id: 'kunch', name: '줄지어 물러난 길', battle: at(kunch, 21, 23.5) },
  { id: 'summerWell', name: '우물가의 여름', lines: summerWell },
  { id: 'golauli', name: '열 시의 골짜기', battle: at(golauli, 25, 30) },
  { id: 'gopalpurTrees', name: '고팔푸르의 나무 아래', lines: gopalpurTrees },
  { id: 'morar', name: '딘, 딘! 넘어온 군대', battle: at(morar, 33, 38.75) },
  { id: 'phoolBagh', name: '풀바그의 밤', lines: phoolBagh },
  { id: 'kotahKiSerai', name: '뛰어넘지 못한 물길', battle: at(kotahKiSerai, 39, 37.5) },
  { id: 'gardenPyre', name: '담 너머의 정원', lines: gardenPyre },
  { id: 'balladNight', name: '분델칸드의 노래', lines: balladNight },
];
