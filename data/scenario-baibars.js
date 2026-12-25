import { at } from './battles/army.js';
import { acreNight, aloneIGo, burningTower, greenCity, hamaCell, hareDay, headOverWall, market, twoKings, whoKilled } from './stories/baibars/youth.js';
import { arsufWood, blackBanner, giraffes, hillPromise, jaffaDay, pickaxe, pyre, slowerThanOx, stoppedRiver, taborScolding, tiedGuest } from './stories/baibars/sultan.js';
import { boyInOrchard, countingBones, edwardNight, emptyLitter, ifYouHadSeen, lanceGames, lastCup, meccaHunt, oneDayThrone, vanished, whiteCup, wreckedShips } from './stories/baibars/north.js';
import { fariskur, mansurah, salihiyya } from './battles/baibars/youth.js';
import { ainJalut, baysan, elbistan, euphrates, gazaVanguard } from './battles/baibars/mongol.js';
import { acreGate, arsuf, beaufort, borrowedFlags, caesarea, krak, montfort, safed } from './battles/baibars/coast.js';
import { antioch, meadow, sisRoad } from './battles/baibars/north.js';

// 바이바르스 편의 순서. 장수들을 대신 보낸 싸움은 이야기로 넘기고, 바이바르스가 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'market', name: '팔백 디르함', lines: market },
  { id: 'hamaCell', name: '하마의 감방', lines: hamaCell },
  { id: 'mansurah', name: '만수라의 골목', battle: at(mansurah, 1, -2.75) },
  { id: 'fariskur', name: '파리스쿠르로 가는 길', battle: at(fariskur, 2, 0.75) },
  { id: 'burningTower', name: '강가의 불타는 탑', lines: burningTower },
  { id: 'headOverWall', name: '성벽에서 떨어진 것', lines: headOverWall },
  { id: 'greenCity', name: '초록 도시', lines: greenCity },
  { id: 'salihiyya', name: '살리히야의 모래', battle: at(salihiyya, 3, 2.25) },
  { id: 'twoKings', name: '두 왕 사이', lines: twoKings },
  { id: 'aloneIGo', name: '나는 간다', lines: aloneIGo },
  { id: 'gazaVanguard', name: '가자의 선봉', battle: at(gazaVanguard, 5, 7.75) },
  { id: 'acreNight', name: '아크레 성 밖의 하룻밤', lines: acreNight },
  { id: 'ainJalut', name: '아인잘루트', battle: at(ainJalut, 7, 7.75) },
  { id: 'baysan', name: '바이산의 두 번째 싸움', battle: at(baysan, 10, 10.25) },
  { id: 'hareDay', name: '토끼를 쫓던 날', lines: hareDay },
  { id: 'whoKilled', name: '누가 그분을 죽였소', lines: whoKilled },
  { id: 'blackBanner', name: '검은 터번', lines: blackBanner },
  { id: 'tiedGuest', name: '손님을 묶다', lines: tiedGuest },
  { id: 'taborScolding', name: '타보르산의 꾸지람', lines: taborScolding },
  { id: 'acreGate', name: '아크레의 문 앞', battle: at(acreGate, 12, 12) },
  { id: 'giraffes', name: '북쪽으로 간 기린', lines: giraffes },
  { id: 'arsufWood', name: '사자가 없는 사냥', lines: arsufWood },
  { id: 'caesarea', name: '카이사레아', battle: at(caesarea, 13, 15.5) },
  { id: 'pickaxe', name: '곡괭이를 든 술탄', lines: pickaxe },
  { id: 'arsuf', name: '아르수프의 마흔 날', battle: at(arsuf, 15, 17.25) },
  { id: 'pyre', name: '장작더미 앞에서', lines: pyre },
  { id: 'slowerThanOx', name: '소들 사이에서', lines: slowerThanOx },
  { id: 'safed', name: '사파드의 산성', battle: at(safed, 19, 19.5) },
  { id: 'hillPromise', name: '언덕 위의 약속', lines: hillPromise },
  { id: 'borrowedFlags', name: '빌려 온 깃발', battle: at(borrowedFlags, 21, 22.25) },
  { id: 'stoppedRiver', name: '하룻밤 멈춘 강', lines: stoppedRiver },
  { id: 'jaffaDay', name: '하루 걸린 야파', lines: jaffaDay },
  { id: 'beaufort', name: '벼랑 위의 보포르', battle: at(beaufort, 23, 25.5) },
  { id: 'antioch', name: '안티오키아', battle: at(antioch, 26, 26.5) },
  { id: 'ifYouHadSeen', name: '그대가 보았더라면', lines: ifYouHadSeen },
  { id: 'vanished', name: '사라진 술탄', lines: vanished },
  { id: 'meccaHunt', name: '메카로 간 사냥', lines: meccaHunt },
  { id: 'meadow', name: '풀밭의 매복', battle: at(meadow, 28, 25.5) },
  { id: 'boyInOrchard', name: '과수원 길의 아이', lines: boyInOrchard },
  { id: 'krak', name: '크라크 데 슈발리에', battle: at(krak, 29, 31.5) },
  { id: 'montfort', name: '몽포르의 비둘기', battle: at(montfort, 31, 32.75) },
  { id: 'wreckedShips', name: '부서진 배와 나쁜 눈', lines: wreckedShips },
  { id: 'edwardNight', name: '에드워드의 밤', lines: edwardNight },
  { id: 'euphrates', name: '유프라테스를 헤엄치다', battle: at(euphrates, 32, 29.25) },
  { id: 'whiteCup', name: '하얀 술', lines: whiteCup },
  { id: 'sisRoad', name: '시스로 가는 고갯길', battle: at(sisRoad, 34, 37) },
  { id: 'lanceGames', name: '창 놀이', lines: lanceGames },
  { id: 'elbistan', name: '엘비스탄', battle: at(elbistan, 37, 34.75) },
  { id: 'oneDayThrone', name: '닷새짜리 옥좌', lines: oneDayThrone },
  { id: 'countingBones', name: '뼈를 세다', lines: countingBones },
  { id: 'lastCup', name: '마지막 잔', lines: lastCup },
  { id: 'emptyLitter', name: '빈 가마', lines: emptyLitter },
];
