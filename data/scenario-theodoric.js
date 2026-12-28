import { at } from './battles/army.js';
import { acrossRiver, cutWater, cyrrhus, fathersRoad, fourLetters, goodNews, homecoming, hostage, keptCity, lostWagons, sisterBed, twoClothes, twoTheodorics, westward } from './stories/theodoric/boy.js';
import { crowdedCity, farDaughters, goldPlate, laurelYard, motherRobe, riverAgain, romanVisit, sixThousand, smallShips, stoneRoof, twiceTurned } from './stories/theodoric/italy.js';
import { babai, bulgar, singidunum, stobi, ulca } from './battles/theodoric/danube.js';
import { adda, isonzo, pineta, verona } from './battles/theodoric/italy.js';

// 테오도리크 편의 순서. 그가 몸소 이끌었다고 볼 근거가 있는 싸움만 전투로 담고, 싸우지 않고 항복한 도시와 장군들이 맡은 시르미움·갈리아는 이야기나 문서(docs/theodoric.md)에 적는다.
export const steps = [
  { id: 'goodNews', name: '좋은 소식 둘', lines: goodNews },
  { id: 'hostage', name: '금을 그은 막대기', lines: hostage },
  { id: 'fourLetters', name: '글자 네 개', lines: fourLetters },
  { id: 'homecoming', name: '좁은 어깨의 옷', lines: homecoming },
  { id: 'babai', name: '아버지 몰래 건넌 강', battle: at(babai, 1, 5) },
  { id: 'singidunum', name: '두 강이 만나는 성', battle: at(singidunum, 3, 10) },
  { id: 'keptCity', name: '돌려주지 않은 도시', lines: keptCity },
  { id: 'fathersRoad', name: '창보다 긴 수레', lines: fathersRoad },
  { id: 'cyrrhus', name: '아버지가 센 밤', lines: cyrrhus },
  { id: 'twoTheodorics', name: '이름이 같은 사람', lines: twoTheodorics },
  { id: 'stobi', name: '두 강 사이의 스토비', battle: at(stobi, 5, 13) },
  { id: 'sisterBed', name: '누이의 병상', lines: sisterBed },
  { id: 'acrossRiver', name: '강 건너의 목소리', lines: acrossRiver },
  { id: 'lostWagons', name: '끊은 다리', lines: lostWagons },
  { id: 'bulgar', name: '처음 보는 기마대', battle: at(bulgar, 7, 14) },
  { id: 'twoClothes', name: '옷 두 벌', lines: twoClothes },
  { id: 'cutWater', name: '돌 세 개', lines: cutWater },
  { id: 'westward', name: '바퀴 기름 두 통', lines: westward },
  { id: 'ulca', name: '떨리는 늪', battle: at(ulca, 9, 18) },
  { id: 'isonzo', name: '이손초강의 다리', battle: at(isonzo, 11, 26) },
  { id: 'motherRobe', name: '긴 천', lines: motherRobe },
  { id: 'verona', name: '베로나의 작은 들', battle: at(verona, 13, 25) },
  { id: 'twiceTurned', name: '잘 굴러가는 혀', lines: twiceTurned },
  { id: 'crowdedCity', name: '사백 명의 코 고는 소리', lines: crowdedCity },
  { id: 'adda', name: '아다강의 친척들', battle: at(adda, 15, 29) },
  { id: 'pineta', name: '소나무 숲의 밤', battle: at(pineta, 17, 27) },
  { id: 'smallShips', name: '사공의 딸', lines: smallShips },
  { id: 'laurelYard', name: '월계수 뜰', lines: laurelYard },
  { id: 'sixThousand', name: '육천 켤레', lines: sixThousand },
  { id: 'romanVisit', name: '흉내 내는 사람들', lines: romanVisit },
  { id: 'riverAgain', name: '발이 기억하는 길', lines: riverAgain },
  { id: 'farDaughters', name: '짧은 편지', lines: farDaughters },
  { id: 'goldPlate', name: '뚫린 네 글자', lines: goldPlate },
  { id: 'stoneRoof', name: '돌 하나로 덮은 지붕', lines: stoneRoof },
];
