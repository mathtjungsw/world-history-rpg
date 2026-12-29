import { at } from './battles/army.js';
import { baptism, bridle, gold, letter, middle, olga, plough, pretich, saddlePillow, sparrows, spearEars, threeSons } from './stories/svyatoslav/rus.js';
import { advice, council, cup, envoys, gifts, moonRite, oath, preslav, rower, threeHundred, todayRiver, twoBooks, winter } from './stories/svyatoslav/danube.js';
import { kagan, kasog, sarkel, steppe, vyatichi, yas } from './battles/svyatoslav/steppe.js';
import { landing, pereyaslavets, philippopolis, thrace } from './battles/svyatoslav/danube.js';
import { engines, george, ikmor, lastDay, rapids, riders, sphengel, storm } from './battles/svyatoslav/dorostolon.js';

// 스뱌토슬라프 편의 순서. 그가 직접 싸우거나 이끌었다고 적힌 싸움만 전투로 담는다. 어린 날의 싸움과 부하가 맡은 싸움, 책마다 말이 다른 싸움은 넣지 않는다. 근거는 docs/svyatoslav.md에 적었다.
export const steps = [
  { id: 'spearEars', name: '말의 두 귀 사이', lines: spearEars },
  { id: 'sparrows', name: '비둘기 셋, 참새 셋', lines: sparrows },
  { id: 'baptism', name: '비웃음은 못 막아요', lines: baptism },
  { id: 'saddlePillow', name: '안장 베개', lines: saddlePillow },
  { id: 'plough', name: '쟁기 하나에 은화 하나', lines: plough },
  { id: 'kagan', name: '카간의 깃발', battle: at(kagan, 1, 2) },
  { id: 'sarkel', name: '하얀 벽돌의 성', battle: at(sarkel, 2, 3) },
  { id: 'yas', name: '야시의 산바람', battle: at(yas, 4, 5) },
  { id: 'kasog', name: '카소그의 사슬 옷', battle: at(kasog, 5, 6) },
  { id: 'vyatichi', name: '쟁기와 은화', battle: at(vyatichi, 7, 8) },
  { id: 'gold', name: '노새가 싣고 온 말', lines: gold },
  { id: 'landing', name: '배에서 뛰어내려', battle: at(landing, 8, 9) },
  { id: 'bridle', name: '내 말 못 봤소?', lines: bridle },
  { id: 'pretich', name: '바꾼 칼', lines: pretich },
  { id: 'letter', name: '남의 땅, 네 땅', lines: letter },
  { id: 'steppe', name: '돌아온 공', battle: at(steppe, 10, 11) },
  { id: 'middle', name: '땅의 한가운데', lines: middle },
  { id: 'olga', name: '여름까지도 괜찮고요', lines: olga },
  { id: 'threeSons', name: '세 아들', lines: threeSons },
  { id: 'pereyaslavets', name: '저녁에 이긴 싸움', battle: at(pereyaslavets, 12, 13) },
  { id: 'philippopolis', name: '필리포폴리스', battle: at(philippopolis, 13, 14) },
  { id: 'envoys', name: '황제의 사절', lines: envoys },
  { id: 'thrace', name: '죽은 이는 부끄럽지 않다', battle: at(thrace, 15, 16) },
  { id: 'twoBooks', name: '두 나라의 책', lines: twoBooks },
  { id: 'gifts', name: '비단과 칼', lines: gifts },
  { id: 'preslav', name: '알리지 않고 온 봄', lines: preslav },
  { id: 'threeHundred', name: '삼백 명', lines: threeHundred },
  { id: 'george', name: '열두 번의 물결', battle: at(george, 17, 18) },
  { id: 'riders', name: '처음 타는 말', battle: at(riders, 18, 19) },
  { id: 'sphengel', name: '쇠몽둥이와 방패', battle: at(sphengel, 20, 21) },
  { id: 'storm', name: '우박이 치던 밤', battle: at(storm, 21, 22) },
  { id: 'engines', name: '돌 던지는 기계', battle: at(engines, 23, 24) },
  { id: 'ikmor', name: '두 번째로 큰 사람', battle: at(ikmor, 24, 25) },
  { id: 'moonRite', name: '보름달 아래', lines: moonRite },
  { id: 'council', name: '코멘톤', lines: council },
  { id: 'lastDay', name: '성문을 닫고', battle: at(lastDay, 26, 27) },
  { id: 'oath', name: '금처럼 누렇게', lines: oath },
  { id: 'rower', name: '노 젓는 사람', lines: rower },
  { id: 'advice', name: '말로 돌아서 가십시오', lines: advice },
  { id: 'winter', name: '말 머리 하나', lines: winter },
  { id: 'rapids', name: '강의 문턱', battle: at(rapids, 28, 29) },
  { id: 'cup', name: '온다고 하신 적은', lines: cup },
  { id: 'todayRiver', name: '오늘의 강', lines: todayRiver },
];
