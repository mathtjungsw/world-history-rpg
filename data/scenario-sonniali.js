import { maliAgain } from './battles/sonniali/ford.js';
import { yanu, ankand } from './battles/sonniali/late.js';
import { at } from './battles/army.js';
import { burnt, calabash, camels, emptySaddle, fivePrayers, fourCorners, hiddenMan, oneShoe, sameCarpet, sleepingKing, sonniHill, theHill, throne, twoLetters, twoTeachers } from './stories/sonniali/water.js';
import { aisha, arafat, askiaCry, hauki, koui, sandRiver, tilaWall, todayGao, twoDeaths, walata } from './stories/sonniali/flood.js';
import { azawad, barkana, bisma, dagha, kobi, mali, tondi } from './battles/sonniali/bend.js';
import { bara, chiti, djondjo, fulani, jenne, kona, kunta, suriya } from './battles/sonniali/jenne.js';
import { djiniki, dom, du, gurma, lastGurma, silla } from './battles/sonniali/south.js';

// 손니 알리 편의 순서. 알리가 직접 싸우거나 이끌었다고 적힌 싸움만 전투로 담는다. 장수를 따로 보낸 원정과 그가 죽은 뒤의 싸움은 넣지 않는다. 근거는 docs/sonniali.md에 적었다.
export const steps = [
  { id: 'calabash', name: '금을 그은 바가지', lines: calabash },
  { id: 'twoTeachers', name: '두 스승', lines: twoTeachers },
  { id: 'throne', name: '달리!', lines: throne },
  { id: 'kobi', name: '코비의 먼지', battle: at(kobi, 1, 2) },
  { id: 'bisma', name: '비스마의 골짜기', battle: at(bisma, 2, 3) },
  { id: 'dagha', name: '다가로 가는 발자국', battle: at(dagha, 4, 5) },
  { id: 'tondi', name: '툰디의 바위 마을', battle: at(tondi, 5, 6) },
  { id: 'twoLetters', name: '아버지의 편지, 아들의 편지', lines: twoLetters },
  { id: 'oneShoe', name: '신발 한 짝', lines: oneShoe },
  { id: 'theHill', name: '아마다가 언덕', lines: theHill },
  { id: 'camels', name: '낙타를 못 타는 어른들', lines: camels },
  { id: 'burnt', name: '재가 덮은 금', lines: burnt },
  { id: 'azawad', name: '아자와드의 모래', battle: at(azawad, 7, 8) },
  { id: 'emptySaddle', name: '혼자 돌아온 말', lines: emptySaddle },
  { id: 'fivePrayers', name: '기도의 이름', lines: fivePrayers },
  { id: 'barkana', name: '모시 왕의 집', battle: at(barkana, 9, 10) },
  { id: 'hiddenMan', name: '기침하는 자루', lines: hiddenMan },
  { id: 'fourCorners', name: '소문이 빠른 도성', lines: fourCorners },
  { id: 'chiti', name: '시티의 밤', battle: at(chiti, 10, 11) },
  { id: 'kona', name: '코나의 갈대밭', battle: at(kona, 12, 13) },
  { id: 'suriya', name: '셀 수 없는 군대', battle: at(suriya, 13, 14) },
  { id: 'sleepingKing', name: '잠자는 왕', lines: sleepingKing },
  { id: 'sonniHill', name: '손니의 언덕', lines: sonniHill },
  { id: 'jenne', name: '물에 갇힌 성', battle: at(jenne, 15, 16) },
  { id: 'sameCarpet', name: '같은 양탄자', lines: sameCarpet },
  { id: 'mali', name: '갈대에 걸린 사자', battle: at(mali, 16, 17) },
  { id: 'maliAgain', name: '북이 그칠 때까지', battle: at(maliAgain, 17, 18) },
  { id: 'fulani', name: '풀밭의 소 떼', battle: at(fulani, 18, 19) },
  { id: 'aisha', name: '아침별', lines: aisha },
  { id: 'bara', name: '바라의 여왕', battle: at(bara, 19, 20) },
  { id: 'djondjo', name: '말 탄 사람은 둘뿐', battle: at(djondjo, 20, 21) },
  { id: 'kunta', name: '쿤타의 우물', battle: at(kunta, 22, 23) },
  { id: 'du', name: '두의 한 달', battle: at(du, 23, 24) },
  { id: 'walata', name: '달아난 사람이 쫓은 날', lines: walata },
  { id: 'silla', name: '실라의 나루', battle: at(silla, 25, 26) },
  { id: 'sandRiver', name: '강을 데려가는 길', lines: sandRiver },
  { id: 'djiniki', name: '지니키토오이', battle: at(djiniki, 26, 27) },
  { id: 'dom', name: '돔의 산', battle: at(dom, 28, 29) },
  { id: 'gurma', name: '구르마의 풀숲', battle: at(gurma, 29, 30) },
  { id: 'tilaWall', name: '틸라의 문', lines: tilaWall },
  { id: 'arafat', name: '아라파의 저주', lines: arafat },
  { id: 'hauki', name: '오늘 밤 자는 이는', lines: hauki },
  { id: 'yanu', name: '야누의 숲길', battle: at(yanu, 30, 31) },
  { id: 'ankand', name: '배 이백 척', battle: at(ankand, 31, 32) },
  { id: 'lastGurma', name: '자그라니와 풀라니', battle: at(lastGurma, 31, 32) },
  { id: 'koui', name: '어제는 없던 강', lines: koui },
  { id: 'twoDeaths', name: '또 하나의 마지막', lines: twoDeaths },
  { id: 'askiaCry', name: '아스키아!', lines: askiaCry },
  { id: 'todayGao', name: '셋째 금', lines: todayGao },
];
