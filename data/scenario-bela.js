import { hoflein } from './battles/bela/expeditions.js';
import { at } from './battles/army.js';
import { father, hunger, pilis, shine } from './stories/bela/young.js';
import { chairs, julian, koten, ransom, rumor } from './stories/bela/king.js';
import { castles, danilo, dogs, island, nun, offer, wolves } from './stories/bela/build.js';
import { garlic, last, sons, today, worm } from './stories/bela/old.js';
import { bodon, dniester, halics, jaroslav, luck } from './battles/bela/east.js';
import { mohi, rakos } from './battles/bela/flood.js';
import { krislo, lajta, pettau, sopron } from './battles/bela/west.js';
import { morva, olmutz, vidin } from './battles/bela/north.js';

// 벨러 4세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'pilis', name: '숲속의 천막', lines: pilis },
  { id: 'father', name: '아버지의 명령으로', lines: father },
  { id: 'bodon', name: '매부의 성', battle: at(bodon, 1, 2) },
  { id: 'halics', name: '하늘의 문이 열린 날', battle: at(halics, 2, 3) },
  { id: 'luck', name: '셀 수 없는 짐', battle: at(luck, 3, 4) },
  { id: 'dniester', name: '데려다주지 않는 강', battle: at(dniester, 4, 5) },
  { id: 'hunger', name: '마지막 배의 빈자리', lines: hunger },
  { id: 'jaroslav', name: '돌 두 개', battle: at(jaroslav, 5, 6) },
  { id: 'shine', name: '번쩍이는 성벽', lines: shine },
  { id: 'hoflein', name: '모든 성인의 축일', battle: at(hoflein, 5, 6) },
  { id: 'chairs', name: '태운 의자', lines: chairs },
  { id: 'julian', name: '팔리지 않은 수도사', lines: julian },
  { id: 'koten', name: '나라 끝까지 나간 마중', lines: koten },
  { id: 'rakos', name: '달아나는 사람을 쫓지 마라', battle: at(rakos, 6, 7) },
  { id: 'rumor', name: '해마다 듣던 소문', lines: rumor },
  { id: 'mohi', name: '천막 줄에 걸린 군대', battle: at(mohi, 7, 8) },
  { id: 'ransom', name: '저당 잡힌 왕', lines: ransom },
  { id: 'island', name: '좁은 바다 하나', lines: island },
  { id: 'wolves', name: '도토리 빵', lines: wolves },
  { id: 'sopron', name: '저당 잡힌 세 고을', battle: at(sopron, 8, 9) },
  { id: 'castles', name: '목걸이로 쌓은 성벽', lines: castles },
  { id: 'lajta', name: '얼굴 하나만 남은 싸움', battle: at(lajta, 9, 10) },
  { id: 'dogs', name: '두 번째 약속', lines: dogs },
  { id: 'krislo', name: '이름을 부를 수 없는 성', battle: at(krislo, 10, 11) },
  { id: 'danilo', name: '왕의 바지를 입은 손님', lines: danilo },
  { id: 'nun', name: '솥 닦는 공주', lines: nun },
  { id: 'olmutz', name: '추수할 사람이 없는 들', battle: at(olmutz, 11, 12) },
  { id: 'pettau', name: '돈으로 끝난 성', battle: at(pettau, 12, 13) },
  { id: 'offer', name: '좋은 말씀 두 장', lines: offer },
  { id: 'garlic', name: '마늘 한 바구니', lines: garlic },
  { id: 'morva', name: '강 건너에서 본 것', battle: at(morva, 13, 14) },
  { id: 'vidin', name: '서른세 해 만의 성', battle: at(vidin, 14, 15) },
  { id: 'sons', name: '아들의 빈 의자', lines: sons },
  { id: 'worm', name: '같은 하늘 아래 벌거벗고', lines: worm },
  { id: 'last', name: '이긴 사람에게 쓴 편지', lines: last },
  { id: 'today', name: '꿀과 피', lines: today },
];
