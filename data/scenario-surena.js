import { at } from './battles/army.js';
import { armenianRoad, babylonHungry, bridgeFell, cityOfTwoTongues, crownAgain, crownFamily, goldOnScales, hairyPalm, thousandCamels, twoBrothers } from './stories/surena/crown.js';
import { fathersVoice, kindGuide, oneNight, shoutAtTheWall, springsOfCampania, twoGreeks, underTheCloaks } from './stories/surena/sand.js';
import { bacchaeAtTheFeast, bagInFront, beforeThirty, crassusGoesDown, farMargiana, goldenBit, mockTriumph, scorpionAndArcher, unstrungBow, whoKilledHim } from './stories/surena/horse.js';
import { returnRoad, scoutsLost, seleuciaWall, wallTop, winterTowns } from './battles/surena/exile.js';
import { arrowCamels, drumsAndArmor, gaulsBelow, lightTroops, publiusLured, sandHill } from './battles/surena/carrhae.js';
import { abgarBehind, drumsAgain, twentySwords, untilNight } from './battles/surena/night.js';
import { goldenBridle, marshDawn, octaviusDown } from './battles/surena/sinnaca.js';

// 수레나 편의 순서. 플루타르코스가 적은 차례를 따르고, 압가르가 등 뒤를 친 일은 디오에게서 가져왔다. 수레나가 직접 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'crownFamily', name: '관을 드는 집안', lines: crownFamily },
  { id: 'twoBrothers', name: '두 형제', lines: twoBrothers },
  { id: 'returnRoad', name: '쫓겨난 왕의 길', battle: at(returnRoad, 1, 3.25) },
  { id: 'crownAgain', name: '다시 씌운 관', lines: crownAgain },
  { id: 'seleuciaWall', name: '셀레우키아의 성벽', battle: at(seleuciaWall, 2, 3.25) },
  { id: 'wallTop', name: '맨 먼저 오른 사람', battle: at(wallTop, 3, 6.25) },
  { id: 'cityOfTwoTongues', name: '두 말을 쓰는 도시', lines: cityOfTwoTongues },
  { id: 'babylonHungry', name: '굶주린 바빌론', lines: babylonHungry },
  { id: 'goldOnScales', name: '신전의 저울', lines: goldOnScales },
  { id: 'winterTowns', name: '겨울의 수비대', battle: at(winterTowns, 5, 8.25) },
  { id: 'hairyPalm', name: '손바닥의 털', lines: hairyPalm },
  { id: 'thousandCamels', name: '낙타 천 마리', lines: thousandCamels },
  { id: 'armenianRoad', name: '아르메니아 왕의 충고', lines: armenianRoad },
  { id: 'bridgeFell', name: '끊어진 다리', lines: bridgeFell },
  { id: 'kindGuide', name: '친절한 길잡이', lines: kindGuide },
  { id: 'scoutsLost', name: '돌아오지 않은 척후', battle: at(scoutsLost, 9, 10.25) },
  { id: 'springsOfCampania', name: '캄파니아의 샘', lines: springsOfCampania },
  { id: 'underTheCloaks', name: '외투 밑의 갑옷', lines: underTheCloaks },
  { id: 'drumsAndArmor', name: '북과 번개', battle: at(drumsAndArmor, 11, 14.75) },
  { id: 'lightTroops', name: '가벼운 군사들', battle: at(lightTroops, 14, 18) },
  { id: 'arrowCamels', name: '화살 실은 낙타', battle: at(arrowCamels, 16, 18) },
  { id: 'publiusLured', name: '달아나는 척', battle: at(publiusLured, 19, 16.75) },
  { id: 'gaulsBelow', name: '말 밑의 갈리아인', battle: at(gaulsBelow, 20, 16) },
  { id: 'sandHill', name: '모래 언덕', battle: at(sandHill, 21, 19.75) },
  { id: 'twoGreeks', name: '떠나지 않은 사람', lines: twoGreeks },
  { id: 'drumsAgain', name: '다시 울린 북', battle: at(drumsAgain, 22, 23.25) },
  { id: 'fathersVoice', name: '아버지의 목소리', lines: fathersVoice },
  { id: 'abgarBehind', name: '등 뒤의 벗', battle: at(abgarBehind, 23, 24.75) },
  { id: 'untilNight', name: '밤이 갈라놓을 때까지', battle: at(untilNight, 24, 24.25) },
  { id: 'oneNight', name: '하룻밤의 말미', lines: oneNight },
  { id: 'twentySwords', name: '스무 자루의 칼', battle: at(twentySwords, 26, 29) },
  { id: 'shoutAtTheWall', name: '성벽에 대고 부른 이름', lines: shoutAtTheWall },
  { id: 'scorpionAndArcher', name: '전갈과 궁수', lines: scorpionAndArcher },
  { id: 'marshDawn', name: '늪가의 아침', battle: at(marshDawn, 29, 31) },
  { id: 'octaviusDown', name: '달려 내려온 옥타비우스', battle: at(octaviusDown, 32, 34) },
  { id: 'unstrungBow', name: '시위를 푼 활', lines: unstrungBow },
  { id: 'crassusGoesDown', name: '내려가는 사람', lines: crassusGoesDown },
  { id: 'goldenBit', name: '금 재갈', lines: goldenBit },
  { id: 'goldenBridle', name: '금 재갈의 말', battle: at(goldenBridle, 35, 37.5) },
  { id: 'whoKilledHim', name: '누구의 손인가', lines: whoKilledHim },
  { id: 'mockTriumph', name: '우스운 개선식', lines: mockTriumph },
  { id: 'bagInFront', name: '앞에 멘 자루', lines: bagInFront },
  { id: 'bacchaeAtTheFeast', name: '잔치의 비극', lines: bacchaeAtTheFeast },
  { id: 'beforeThirty', name: '서른이 되기 전에', lines: beforeThirty },
  { id: 'farMargiana', name: '동쪽 끝의 물길', lines: farMargiana },
];
