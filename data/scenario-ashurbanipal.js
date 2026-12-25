import { at } from './battles/army.js';
import { ahsheriStreet, grandmotherOath, gygesDream, lionWine, scribePrince, seizedLetters, tabletOpening, tallReeds, twoObelisks, twoThrones, tyreSon, wifeHomework } from './stories/ashurbanipal/youth.js';
import { arbelaPrayer, beardSweep, brotherFire, closedGates, gardenPine, grainElam, moonWriting, ninevehParade, quietStreets, sisterRoad, sixtyExiles } from './stories/ashurbanipal/brothers.js';
import { cheapCamels, nanayaHome, nightLament, saltedCity, stoneLioness, tabletClosing, thirstyRoad, twiceBetrayed, worldLibrary, yokedKings } from './stories/ashurbanipal/world.js';
import { izirtuWalls, karbanitiField, nightCamp, reedLions, thebesRoad, tyreEarthwork } from './battles/ashurbanipal/west.js';
import { babylonGate, shapiBel, tilTuba, undashiRevenge, urtakuSwarm } from './battles/ashurbanipal/elam.js';
import { bitImbi, hukkurinaPeak, ididaTorrent, kurasitiWells, susaLast } from './battles/ashurbanipal/last.js';

// 아슈르바니팔 편의 순서. 연대기가 왕이 이끌었다고 적은 싸움과 사자 사냥만 전투로 만들었다.
// 실제로는 장군이 이끈 싸움이 많았을 것이라는 점은 첫 이야기와 아르벨라의 기도에서 밝힌다.
export const steps = [
  { id: 'tabletOpening', name: '점토판의 첫 줄', lines: tabletOpening },
  { id: 'scribePrince', name: '글 읽는 왕자', lines: scribePrince },
  { id: 'twoThrones', name: '두 개의 왕좌', lines: twoThrones },
  { id: 'wifeHomework', name: '올케의 숙제', lines: wifeHomework },
  { id: 'grandmotherOath', name: '할머니의 맹세', lines: grandmotherOath },
  { id: 'tallReeds', name: '비가 많은 해', lines: tallReeds },
  { id: 'reedLions', name: '갈대밭의 사자', battle: at(reedLions, 1, 0.25) },
  { id: 'lionWine', name: '사자 위의 포도주', lines: lionWine },
  { id: 'karbanitiField', name: '카르바니티 들판', battle: at(karbanitiField, 2, 3.25) },
  { id: 'seizedLetters', name: '빼앗은 편지', lines: seizedLetters },
  { id: 'thebesRoad', name: '테베로 가는 길', battle: at(thebesRoad, 6, 2.5) },
  { id: 'twoObelisks', name: '두 오벨리스크', lines: twoObelisks },
  { id: 'tyreEarthwork', name: '티로스의 흙둑', battle: at(tyreEarthwork, 7, 6.5) },
  { id: 'tyreSon', name: '돌아간 아들', lines: tyreSon },
  { id: 'gygesDream', name: '기게스의 꿈', lines: gygesDream },
  { id: 'nightCamp', name: '아흐셰리의 밤길', battle: at(nightCamp, 9, 6.25) },
  { id: 'izirtuWalls', name: '이지르투의 산성', battle: at(izirtuWalls, 10, 9.5) },
  { id: 'ahsheriStreet', name: '거리에 버린 왕', lines: ahsheriStreet },
  { id: 'grainElam', name: '엘람에 보낸 곡식', lines: grainElam },
  { id: 'urtakuSwarm', name: '메뚜기 떼의 진영', battle: at(urtakuSwarm, 12, 10.75) },
  { id: 'sixtyExiles', name: '예순 명의 망명객', lines: sixtyExiles },
  { id: 'arbelaPrayer', name: '아르벨라의 기도', lines: arbelaPrayer },
  { id: 'tilTuba', name: '틸투바의 언덕', battle: at(tilTuba, 14, 11.75) },
  { id: 'gardenPine', name: '정원의 잔치', lines: gardenPine },
  { id: 'shapiBel', name: '물속의 샤피벨', battle: at(shapiBel, 15, 16.5) },
  { id: 'ninevehParade', name: '떨리는 글씨', lines: ninevehParade },
  { id: 'closedGates', name: '닫힌 성문', lines: closedGates },
  { id: 'sisterRoad', name: '누이의 길', lines: sisterRoad },
  { id: 'moonWriting', name: '달에 적힌 글', lines: moonWriting },
  { id: 'undashiRevenge', name: '운다시의 복수', battle: at(undashiRevenge, 18, 11.5) },
  { id: 'beardSweep', name: '수염으로 쓴 바닥', lines: beardSweep },
  { id: 'babylonGate', name: '바빌론의 닫힌 문', battle: at(babylonGate, 19, 16) },
  { id: 'brotherFire', name: '불길 속의 형', lines: brotherFire },
  { id: 'quietStreets', name: '조용한 거리', lines: quietStreets },
  { id: 'bitImbi', name: '비트임비의 겹성벽', battle: at(bitImbi, 20, 19) },
  { id: 'twiceBetrayed', name: '두 번 쫓겨난 왕', lines: twiceBetrayed },
  { id: 'ididaTorrent', name: '이디데의 급류', battle: at(ididaTorrent, 21, 14.25) },
  { id: 'susaLast', name: '수사의 마지막 날', battle: at(susaLast, 22, 24.5) },
  { id: 'saltedCity', name: '소금 뿌린 도시', lines: saltedCity },
  { id: 'nanayaHome', name: '집으로 가는 여신', lines: nanayaHome },
  { id: 'thirstyRoad', name: '목마른 땅', lines: thirstyRoad },
  { id: 'kurasitiWells', name: '쿠라시티의 우물', battle: at(kurasitiWells, 24, 20.75) },
  { id: 'hukkurinaPeak', name: '후쿠리나의 비탈', battle: at(hukkurinaPeak, 26, 24.25) },
  { id: 'cheapCamels', name: '헐값의 낙타', lines: cheapCamels },
  { id: 'yokedKings', name: '수레를 끈 왕들', lines: yokedKings },
  { id: 'worldLibrary', name: '세상의 모든 글', lines: worldLibrary },
  { id: 'stoneLioness', name: '돌 속의 암사자', lines: stoneLioness },
  { id: 'nightLament', name: '밤의 한탄', lines: nightLament },
  { id: 'tabletClosing', name: '불에 구워진 책', lines: tabletClosing },
];
