import { at } from './battles/army.js';
import { askiaName, cairoTurban, fishCity, jinnClass, nanaPrayer, potBehind, secondBowl, threeLetters, whiteCamel } from './stories/askia/hidden.js';
import { longHorn, mariam, nightQadi, nightRide, share, shrine, tenServants, umarTears } from './stories/askia/empire.js';
import { aliEyes, bellaDrum, feast, home, island, todayTomb } from './stories/askia/island.js';
import { anfao, bakar, donogha, kanki, kobi } from './battles/askia/rise.js';
import { air, baghana, borgu, kilanbut, mossi, zalen } from './battles/askia/sahel.js';
import { agadez, katsina, leka, zara } from './battles/askia/east.js';

// 아스키아 무함마드 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'secondBowl', name: '한 그릇 더', lines: secondBowl },
  { id: 'kobi', name: '왕 뒤의 두 형제', battle: at(kobi, 1, 2) },
  { id: 'potBehind', name: '항아리 뒤의 사람', lines: potBehind },
  { id: 'kanki', name: '툰디파르마의 갈대밭', battle: at(kanki, 2, 3) },
  { id: 'nanaPrayer', name: '어머니의 심부름', lines: nanaPrayer },
  { id: 'donogha', name: '진 밤', battle: at(donogha, 4, 5) },
  { id: 'threeLetters', name: '세 번 간 사람', lines: threeLetters },
  { id: 'anfao', name: '안파오의 월요일', battle: at(anfao, 5, 6) },
  { id: 'askiaName', name: '그는 아니다', lines: askiaName },
  { id: 'bakar', name: '이름만 남은 싸움', battle: at(bakar, 6, 7) },
  { id: 'fishCity', name: '생선 먹는 도시', lines: fishCity },
  { id: 'jinnClass', name: '한밤의 글방', lines: jinnClass },
  { id: 'whiteCamel', name: '대추를 빠뜨린 날', lines: whiteCamel },
  { id: 'cairoTurban', name: '나흘째 날의 터번', lines: cairoTurban },
  { id: 'shrine', name: '무덤에 묻다', lines: shrine },
  { id: 'mossi', name: '조상의 대답', battle: at(mossi, 8, 9) },
  { id: 'baghana', name: '바게나파리의 깃발', battle: at(baghana, 9, 10) },
  { id: 'air', name: '긴 나팔의 산', battle: at(air, 10, 11) },
  { id: 'longHorn', name: '사람보다 긴 나팔', lines: longHorn },
  { id: 'zalen', name: '아우가 못 넘은 담', battle: at(zalen, 11, 12) },
  { id: 'mariam', name: '궁에서 나온 사람', lines: mariam },
  { id: 'borgu', name: '백 아들의 울타리', battle: at(borgu, 13, 14) },
  { id: 'umarTears', name: '아우의 눈물', lines: umarTears },
  { id: 'kilanbut', name: '이름이 여럿인 고을', battle: at(kilanbut, 14, 15) },
  { id: 'tenServants', name: '열과 백', lines: tenServants },
  { id: 'nightQadi', name: '혼자 오시오', lines: nightQadi },
  { id: 'zara', name: '자라의 텡겔라', battle: at(zara, 16, 17) },
  { id: 'katsina', name: '붉은 흙의 성문', battle: at(katsina, 17, 18) },
  { id: 'agadez', name: '엘 오달라의 고을', battle: at(agadez, 19, 20) },
  { id: 'share', name: '전리품을 기다리며', lines: share },
  { id: 'leka', name: '몫을 달라던 사람', battle: at(leka, 20, 21) },
  { id: 'nightRide', name: '열이틀의 비밀', lines: nightRide },
  { id: 'bellaDrum', name: '북을 찢겠다는 맹세', lines: bellaDrum },
  { id: 'aliEyes', name: '눈이 되어 준 사람', lines: aliEyes },
  { id: 'feast', name: '축제날 아침', lines: feast },
  { id: 'island', name: '모기와 개구리', lines: island },
  { id: 'home', name: '가오로 돌아온 배', lines: home },
  { id: 'todayTomb', name: '말뚝이 박힌 무덤', lines: todayTomb },
];
