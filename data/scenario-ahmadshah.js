import { farrah, ghazni, sohdara, nun, mashhadFirst, mashhadAgain, mastung, dig, aligarh } from './battles/ahmadshah/expeditions.js';
import { at } from './battles/army.js';
import { barley, ear, jail, nephew, sabir, seal, tents } from './stories/ahmadshah/rise.js';
import { blind, iron, mosque, snow } from './stories/ahmadshah/west.js';
import { delhi, mathura, quran, son } from './stories/ahmadshah/india.js';
import { camel, ditch, letter, yamuna } from './stories/ahmadshah/plain.js';
import { chenab, cloak, kup, last, nose, thirty, today } from './stories/ahmadshah/last.js';
import { camp, lahore, manupur } from './battles/ahmadshah/rise.js';
import { cannon, herat, nisha } from './battles/ahmadshah/west.js';
import { ballabh, kalat, ravi } from './battles/ahmadshah/india.js';
import { barari, panipat, taraori } from './battles/ahmadshah/plain.js';
import { amritsar, beas, mashhad } from './battles/ahmadshah/last.js';

// 아흐마드 샤 두라니 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'jail', name: '이름을 지어 준 말', lines: jail },
  { id: 'ear', name: '귀에 낸 표시', lines: ear },
  { id: 'tents', name: '작은 천막을 짓는 수도승', lines: tents },
  { id: 'camp', name: '네 시간 만에 사라진 진영', battle: at(camp, 1, 2) },
  { id: 'farrah', name: '왕관을 쓰기 전의 길', battle: at(farrah, 1, 2) },
  { id: 'barley', name: '보리 이삭 왕관', lines: barley },
  { id: 'seal', name: '공작새 도장', lines: seal },
  { id: 'ghazni', name: '통행을 거절한 총독', battle: at(ghazni, 2, 3) },
  { id: 'sabir', name: '강을 건너온 천막', lines: sabir },
  { id: 'lahore', name: '싸우지 말라는 날', battle: at(lahore, 2, 3) },
  { id: 'manupur', name: '한 걸음씩 물러난 날', battle: at(manupur, 3, 4) },
  { id: 'nephew', name: '형의 아들', lines: nephew },
  { id: 'sohdara', name: '움직이지 않는 절반', battle: at(sohdara, 4, 5) },
  { id: 'herat', name: '계단 쪽 벽', battle: at(herat, 4, 5) },
  { id: 'nun', name: '돌아오지 않는 원군', battle: at(nun, 5, 6) },
  { id: 'mashhadFirst', name: '첫 번째로 닫힌 문', battle: at(mashhadFirst, 5, 6) },
  { id: 'nisha', name: '덮어 둔 구덩이', battle: at(nisha, 5, 6) },
  { id: 'snow', name: '안고 잔 말', lines: snow },
  { id: 'iron', name: '안장에 실은 대포', lines: iron },
  { id: 'cannon', name: '딱 한 번 쏜 대포', battle: at(cannon, 6, 7) },
  { id: 'mosque', name: '집이 없는 도시', lines: mosque },
  { id: 'mashhadAgain', name: '답이 없는 편지', battle: at(mashhadAgain, 6, 7) },
  { id: 'blind', name: '귀를 만져 본 손', lines: blind },
  { id: 'ravi', name: '벽돌 가마 언덕', battle: at(ravi, 7, 8) },
  { id: 'son', name: '장사꾼과 백정과 왕', lines: son },
  { id: 'delhi', name: '또 털린 도시', lines: delhi },
  { id: 'ballabh', name: '거미줄이라던 성', battle: at(ballabh, 8, 9) },
  { id: 'mathura', name: '붉은 강물', lines: mathura },
  { id: 'mastung', name: '도움을 청한 재상', battle: at(mastung, 9, 10) },
  { id: 'kalat', name: '기도 깔개에 떨어진 포탄', battle: at(kalat, 9, 10) },
  { id: 'quran', name: '도장을 찍은 약속', lines: quran },
  { id: 'taraori', name: '세 갈래로 도는 말', battle: at(taraori, 10, 11) },
  { id: 'barari', name: '갈대가 우는 나루', battle: at(barari, 11, 12) },
  { id: 'dig', name: '성 밖으로 향한 눈', battle: at(dig, 11, 12) },
  { id: 'aligarh', name: '건너편의 불빛', battle: at(aligarh, 11, 12) },
  { id: 'camel', name: '목을 내밀고 데려온 손님', lines: camel },
  { id: 'yamuna', name: '먼저 들어간 강', lines: yamuna },
  { id: 'ditch', name: '밤에 들리는 소리', lines: ditch },
  { id: 'panipat', name: '가득 찬 잔', battle: at(panipat, 12, 13) },
  { id: 'letter', name: '진 사람에게 쓴 편지', lines: letter },
  { id: 'kup', name: '신발 한 짝', lines: kup },
  { id: 'amritsar', name: '등불 없는 등불 명절', battle: at(amritsar, 13, 14) },
  { id: 'thirty', name: '서른 사람', lines: thirty },
  { id: 'beas', name: '산처럼 서라', battle: at(beas, 14, 15) },
  { id: 'chenab', name: '여덟 갈래의 강', lines: chenab },
  { id: 'cloak', name: '기운 자국이 많은 외투', lines: cloak },
  { id: 'nose', name: '두 마리의 주인', lines: nose },
  { id: 'mashhad', name: '대포를 쏘지 않은 성', battle: at(mashhad, 15, 16) },
  { id: 'last', name: '종이 위의 세모', lines: last },
  { id: 'today', name: '휘장을 친 가마', lines: today },
];
