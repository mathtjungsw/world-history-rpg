import { at } from './battles/army.js';
import { bhaddasalaHost, flowerCity, guardedRear, sevenMothers } from './battles/chandragupta/magadha.js';
import { fourWalls, wildElephant } from './battles/chandragupta/rise.js';
import { indusFord, lastSatrap, twoKings } from './battles/chandragupta/west.js';
import { antsRice, autumnMoon, changingRooms, drawnDrop, fallingGate, fiveHundredElephants, friendForFriend, grandsonStone, lakeSudarshana, oneCart, poisonMaiden, sealRing, twelveYears, unseenGuests, weaverFire, whiteHill, woodenCity } from './stories/chandragupta/king.js';
import { almsHall, boyAndKing, boyCourt, buriedCoins, cattlePen, forestElephant, hotPorridge, lionTongue, lotusPond, moonCup, mountainPact, waxLion } from './stories/chandragupta/rise.js';

// 기존 순서와 ID를 유지한다. lastSatrap·indusFord는 공성 처리 뒤 본편 이야기와 별도 재현으로 나뉜다.
// 난다 전쟁의 전승별 차이와 셀레우코스 원정의 각색 범위는 docs/chandragupta.md에 정리했다.
export const steps = [
  { id: 'moonCup', name: '달을 마신 어머니', lines: moonCup },
  { id: 'cattlePen', name: '소 우리 앞의 항아리', lines: cattlePen },
  { id: 'boyCourt', name: '왕 놀이', lines: boyCourt },
  { id: 'almsHall', name: '풀어 헤친 머리', lines: almsHall },
  { id: 'buriedCoins', name: '땅에 묻은 동전', lines: buriedCoins },
  { id: 'waxLion', name: '밀랍 사자', lines: waxLion },
  { id: 'boyAndKing', name: '알렉산드로스를 만난 소년', lines: boyAndKing },
  { id: 'lionTongue', name: '사자의 혀', lines: lionTongue },
  { id: 'forestElephant', name: '숲에서 나온 코끼리', lines: forestElephant },
  { id: 'wildElephant', name: '등을 내준 코끼리', battle: at(wildElephant, 1, 4.75) },
  { id: 'fourWalls', name: '한가운데로 뛰어든 군대', battle: at(fourWalls, 4, 6) },
  { id: 'lotusPond', name: '연못에 숨은 왕', lines: lotusPond },
  { id: 'hotPorridge', name: '뜨거운 죽', lines: hotPorridge },
  { id: 'mountainPact', name: '산의 왕', lines: mountainPact },
  { id: 'sevenMothers', name: '일곱 어머니의 성', battle: at(sevenMothers, 8, 10, 'simhabala hunterC purushadatta jivasiddhi vairodhaka dingarata malayaketu balagupta') },
  { id: 'guardedRear', name: '등 뒤에 남겨 둔 군대', battle: at(guardedRear, 11, 15.25, 'chanakya bhadrabhata purushadatta hunterC malayaketu rohitaksha simhabala vairodhaka jivasiddhi dingarata balagupta') },
  { id: 'bhaddasalaHost', name: '대장 바다살라', battle: at(bhaddasalaHost, 15, 14.25, 'chanakya hunterC bhadrabhata rajasena jivasiddhi malayaketu simhabala purushadatta vairodhaka dingarata rohitaksha vijayavarman balagupta') },
  { id: 'flowerCity', name: '꽃의 도시를 에워싸다', battle: at(flowerCity, 17, 18, 'hunterC bhadrabhata jivasiddhi purushadatta malayaketu simhabala rajasena vairodhaka dingarata vijayavarman balagupta rohitaksha') },
  { id: 'oneCart', name: '수레 한 대', lines: oneCart },
  { id: 'poisonMaiden', name: '독을 먹고 자란 사람', lines: poisonMaiden },
  { id: 'fallingGate', name: '무너지는 문', lines: fallingGate },
  { id: 'antsRice', name: '벽 틈의 개미', lines: antsRice },
  { id: 'weaverFire', name: '베 짜는 사람', lines: weaverFire },
  { id: 'autumnMoon', name: '꾸며 낸 다툼', lines: autumnMoon },
  { id: 'sealRing', name: '도장 반지', lines: sealRing },
  { id: 'friendForFriend', name: '벗 대신 내놓은 목숨', lines: friendForFriend },
  { id: 'lastSatrap', name: '마지막 총독', battle: at(lastSatrap, 20, 21.5) },
  { id: 'lakeSudarshana', name: '보기 좋은 호수', lines: lakeSudarshana },
  { id: 'indusFord', name: '인더스강을 건너온 군대', battle: at(indusFord, 22, 25.5) },
  { id: 'twoKings', name: '두 왕의 벌판', battle: at(twoKings, 24, 26.25, 'bhadrabhata womanGuard hunterC jivasiddhi pushyagupta rohitaksha rakshasa simhabala purushadatta weaverChief vijayavarman balagupta') },
  { id: 'fiveHundredElephants', name: '코끼리 오백 마리', lines: fiveHundredElephants },
  { id: 'woodenCity', name: '메가스테네스가 본 도시', lines: woodenCity },
  { id: 'changingRooms', name: '밤마다 옮기는 잠자리', lines: changingRooms },
  { id: 'drawnDrop', name: '이마의 한 방울', lines: drawnDrop },
  { id: 'unseenGuests', name: '보이지 않는 손님', lines: unseenGuests },
  { id: 'twelveYears', name: '열두 해의 가뭄', lines: twelveYears },
  { id: 'whiteHill', name: '하얀 언덕', lines: whiteHill },
  { id: 'grandsonStone', name: '손자가 새긴 바위', lines: grandsonStone },
];
