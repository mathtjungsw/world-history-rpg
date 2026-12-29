import { at } from './battles/army.js';
import { bag, belt, council, darial, daughters, flood, forty, gelati, quake, tail } from './stories/davit/youth.js';
import { angel, ani, debate, friday, lastMark, marks, spoils, stoneDay, winter } from './stories/davit/late.js';
import { agarani, araxes, ertsukhi, gishi, lore, tao, trialeti, zeda } from './battles/davit/hills.js';
import { ashorni, avchala, barda, botora, didgori, khunan, qabala, sevgel, tbilisi } from './battles/davit/riders.js';
import { bigrit, dmanisi, gagi, gulistan, oltisi, shaburan, shamakhi } from './battles/davit/east.js';

// 다비트 4세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'flood', name: '불탄 쿠타이시', lines: flood },
  { id: 'quake', name: '귀에 걸리는 왕관', lines: quake },
  { id: 'tail', name: '펴지지 않는 꼬리', lines: tail },
  { id: 'zeda', name: '작은 언덕 너머', battle: at(zeda, 1, 2) },
  { id: 'council', name: '문으로 들어오는 사람', lines: council },
  { id: 'ertsukhi', name: '네 번째 말', battle: at(ertsukhi, 2, 3) },
  { id: 'belt', name: '허리띠를 푼 밤', lines: belt },
  { id: 'gelati', name: '짧은 이불', lines: gelati },
  { id: 'trialeti', name: '밤새 달린 천오백 명', battle: at(trialeti, 3, 4) },
  { id: 'bag', name: '비지 않은 자루', lines: bag },
  { id: 'tao', name: '쿠타이시에 간 척', battle: at(tao, 4, 5) },
  { id: 'daughters', name: '동쪽 별과 서쪽 별', lines: daughters },
  { id: 'gishi', name: '형제의 성', battle: at(gishi, 5, 6) },
  { id: 'araxes', name: '부활절에 온 소식', battle: at(araxes, 6, 7) },
  { id: 'lore', name: '골짜기 사이의 도시', battle: at(lore, 7, 8) },
  { id: 'agarani', name: '이틀째 새벽', battle: at(agarani, 8, 9) },
  { id: 'darial', name: '양을 세는 문', lines: darial },
  { id: 'forty', name: '마흔 날', lines: forty },
  { id: 'avchala', name: '읽다가 잊은 일', battle: at(avchala, 9, 10) },
  { id: 'marks', name: '스물네 개의 표', lines: marks },
  { id: 'botora', name: '안 자는 사람', battle: at(botora, 10, 11) },
  { id: 'qabala', name: '사순절 첫날', battle: at(qabala, 11, 12) },
  { id: 'ashorni', name: '초겨울의 천막', battle: at(ashorni, 12, 13) },
  { id: 'sevgel', name: '돌아오는 길', battle: at(sevgel, 13, 14) },
  { id: 'khunan', name: '눈 속에 판 길', battle: at(khunan, 14, 15) },
  { id: 'barda', name: '강물이 불어서', battle: at(barda, 15, 16) },
  { id: 'didgori', name: '두 산 사이', battle: at(didgori, 16, 17) },
  { id: 'spoils', name: '소가 들어가는 냄비', lines: spoils },
  { id: 'tbilisi', name: '사백 년 만의 문', battle: at(tbilisi, 17, 18) },
  { id: 'friday', name: '긴 설교', lines: friday },
  { id: 'debate', name: '못 배운 사람의 말', lines: debate },
  { id: 'shamakhi', name: '숲의 왕에게 온 편지', battle: at(shamakhi, 18, 19) },
  { id: 'gulistan', name: '장미의 성', battle: at(gulistan, 19, 20) },
  { id: 'angel', name: '사흘 동안의 책', lines: angel },
  { id: 'dmanisi', name: '두 강 사이의 언덕', battle: at(dmanisi, 20, 21) },
  { id: 'shaburan', name: '킵차크와 킵차크', battle: at(shaburan, 21, 22) },
  { id: 'gagi', name: '여섯 성의 오월', battle: at(gagi, 22, 23) },
  { id: 'oltisi', name: '보름의 말발굽', battle: at(oltisi, 23, 24) },
  { id: 'ani', name: '세다가 우는 도시', lines: ani },
  { id: 'bigrit', name: '마지막 성', battle: at(bigrit, 24, 25) },
  { id: 'winter', name: '처음 쉬는 겨울', lines: winter },
  { id: 'lastMark', name: '접어 둔 세 장', lines: lastMark },
  { id: 'stoneDay', name: '밟고 가는 돌', lines: stoneDay },
];
