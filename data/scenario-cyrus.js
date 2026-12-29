import { at } from './battles/army.js';
import { feastTrap, opisBank, riverBed, sparethraHost, tomyrisField } from './battles/cyrus/king.js';
import { camelPlain, pteriaDusk, sardisCliff } from './battles/cyrus/lydia.js';
import { harpagosHost, hyrba, pasargadaeHill } from './battles/cyrus/revolt.js';
import { clayCylinder, dancingFish, eyeOfEgypt, fourGardens, gyndesRiver, lyreInsteadOfSword, manyEndings, openGate, peopleGoHome, sunOath, swapPrisoners, tombOfCyrus, turningWheel, wingedSon, writingOnWall } from './stories/cyrus/king.js';
import { croesusPyre, fallenHelmet, grandfatherCaught, hareLetter, harpagosTable, herderHut, mandaneHall, oracleGold, pantheiaArmor, snakesAndHorses, thornField, villageKing, vineDream, whoseTreasure } from './stories/cyrus/young.js';

// 원본 ID와 순서를 유지한다. 공성 처리 뒤 sparethraHost와 riverBed는 같은 ID의 장면과 별도 재현으로 나뉜다.
// 각 기록의 관계와 현장 지휘 여부는 docs/cyrus.md에서 대조한다.
export const steps = [
  { id: 'vineDream', name: '포도나무 꿈', lines: vineDream },
  { id: 'herderHut', name: '소몰이의 오두막', lines: herderHut },
  { id: 'villageKing', name: '임금 놀이', lines: villageKing },
  { id: 'harpagosTable', name: '하르파고스의 저녁상', lines: harpagosTable },
  { id: 'mandaneHall', name: '두 어머니', lines: mandaneHall },
  { id: 'hareLetter', name: '토끼 배 속의 편지', lines: hareLetter },
  { id: 'thornField', name: '가시밭과 잔치', lines: thornField },
  { id: 'hyrba', name: '히르바의 삼백 기병', battle: at(hyrba, 1, 1.75) },
  { id: 'harpagosHost', name: '하르파고스의 군대', battle: at(harpagosHost, 2, 1.5) },
  { id: 'pasargadaeHill', name: '파사르가다이의 언덕', battle: at(pasargadaeHill, 4, 1.75, 'harpagos cambysesI pharnaspes spaco artabazos hystaspes tabalos') },
  { id: 'grandfatherCaught', name: '사로잡힌 할아버지', lines: grandfatherCaught },
  { id: 'oracleGold', name: '델포이의 노새', lines: oracleGold },
  { id: 'pteriaDusk', name: '프테리아의 해 질 녘', battle: at(pteriaDusk, 6, 6.5, 'oebaras hystaspes mazares pharnaspes tabalos spaco artabazos') },
  { id: 'snakesAndHorses', name: '뱀을 먹는 말', lines: snakesAndHorses },
  { id: 'pantheiaArmor', name: '판테이아의 금빛 갑옷', lines: pantheiaArmor },
  { id: 'camelPlain', name: '짐을 내린 낙타', battle: at(camelPlain, 7, 9.5, 'hystaspes oebaras spaco hyroiades tabalos chrysantas abradatas mazares artabazos') },
  { id: 'fallenHelmet', name: '구르는 투구', lines: fallenHelmet },
  { id: 'sardisCliff', name: '사르디스의 절벽', battle: at(sardisCliff, 10, 9.25) },
  { id: 'croesusPyre', name: '세 번 부른 이름', lines: croesusPyre },
  { id: 'whoseTreasure', name: '누구의 재물인가', lines: whoseTreasure },
  { id: 'dancingFish', name: '춤추지 않은 물고기', lines: dancingFish },
  { id: 'lyreInsteadOfSword', name: '칼 대신 키타라', lines: lyreInsteadOfSword },
  { id: 'sparethraHost', name: '스파레트라의 오십만', battle: at(sparethraHost, 11, 9.5) },
  { id: 'swapPrisoners', name: '바꾼 포로', lines: swapPrisoners },
  { id: 'eyeOfEgypt', name: '이집트의 눈 의사', lines: eyeOfEgypt },
  { id: 'gyndesRiver', name: '삼백예순 갈래의 강', lines: gyndesRiver },
  { id: 'opisBank', name: '티그리스 강가의 오피스', battle: at(opisBank, 13, 13.5, 'amorges hystaspes croesus mazares gadatas hyroiades harpagos eyeDoctor cambysesII chrysantas') },
  { id: 'writingOnWall', name: '벽에 쓴 글씨', lines: writingOnWall },
  { id: 'riverBed', name: '강바닥으로 난 길', battle: at(riverBed, 15, 13.25, 'harpagos hystaspes eyeDoctor mazares croesus hyroiades chrysantas amorges cambysesII') },
  { id: 'openGate', name: '왕보다 먼저 열린 문', lines: openGate },
  { id: 'clayCylinder', name: '진흙 원통', lines: clayCylinder },
  { id: 'peopleGoHome', name: '집으로 가는 사람들', lines: peopleGoHome },
  { id: 'fourGardens', name: '파사르가다이의 정원', lines: fourGardens },
  { id: 'turningWheel', name: '돌고 도는 바퀴', lines: turningWheel },
  { id: 'wingedSon', name: '날개 달린 젊은이', lines: wingedSon },
  { id: 'feastTrap', name: '차려 놓은 잔치', battle: at(feastTrap, 16, 19.25, 'mazares cambysesII eyeDoctor gobryas tabalos gadatas amorges hystaspes hyroiades chrysantas') },
  { id: 'sunOath', name: '해에 걸고 한 맹세', lines: sunOath },
  { id: 'tomyrisField', name: '토미리스의 벌판', battle: at(tomyrisField, 17, 13.25, 'mazares eyeDoctor hyroiades chrysantas tabalos artabazos amorges gobryas gadatas') },
  { id: 'manyEndings', name: '여러 가지 마지막', lines: manyEndings },
  { id: 'tombOfCyrus', name: '시기하지 말라', lines: tombOfCyrus },
];
