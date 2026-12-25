import { at } from './battles/army.js';
import { blindEye, boulogneBoats, copenhagen, genereux, nileVan, orientFire, redoutable, trafalgar } from './battles/nelson/admiral.js';
import { alassio, bastia, caIra, calvi, melpomene, sabina, siegeTrain } from './battles/nelson/agamemnon.js';
import { cadizBoats, patentBridge, stVincent, tenerife } from './battles/nelson/captain.js';
import { castleSanJuan, sanBartolome, turksIsland } from './battles/nelson/young.js';
import { boyOnDeck, caracciolo, huntForFleet, ownGazette, rightArm, swordsToNorwich, uselessAdmiral } from './stories/nelson/captain.js';
import { boulogneNight, cockpit, homeward, lastMorning, longWatch, nelsonTouch, twoHouses, waxSeal } from './stories/nelson/glory.js';
import { goldenOrb, halfPay, iceBear, lawOfSea, noFear, riverFever, snowRoad, threeRules, twelveBoard } from './stories/nelson/young.js';
import { nelsonMeets } from './stories/wellington/young.js';

// 허레이쇼 넬슨 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 넬슨이 몸소 싸우거나 지휘한 싸움만 넣었다.
// 몸소 가지 않은 불로뉴의 밤 습격과 트라팔가르의 마지막은 이야기로 전한다. 대기실에서 웰링턴을 만나는 이야기는 웰링턴 편의 것을 다시 쓴다.
export const steps = [
  { id: 'noFear', name: '두려움이 무엇인가요', lines: noFear },
  { id: 'snowRoad', name: '명예에 맡긴 눈길', lines: snowRoad },
  { id: 'twelveBoard', name: '열두 살의 갑판', lines: twelveBoard },
  { id: 'iceBear', name: '흰곰과 소년', lines: iceBear },
  { id: 'goldenOrb', name: '빛나는 구슬', lines: goldenOrb },
  { id: 'sanBartolome', name: '맨발로 뛰어오른 포대', battle: at(sanBartolome, 1, 0.25) },
  { id: 'castleSanJuan', name: '밀림 속의 산후안 요새', battle: at(castleSanJuan, 3, 2.5) },
  { id: 'riverFever', name: '이긴 사람이 없는 강', lines: riverFever },
  { id: 'turksIsland', name: '터크스섬의 숨은 포대', battle: at(turksIsland, 5, 6.75) },
  { id: 'lawOfSea', name: '섬에서 가장 미움받는 함장', lines: lawOfSea },
  { id: 'halfPay', name: '순무밭의 다섯 해', lines: halfPay },
  { id: 'threeRules', name: '소년들에게 준 규칙 셋', lines: threeRules },
  { id: 'melpomene', name: '사르데냐 앞바다의 네 척', battle: at(melpomene, 6, 10) },
  { id: 'bastia', name: '바스티아의 언덕 포대', battle: at(bastia, 10, 10) },
  { id: 'calvi', name: '칼비의 모래와 자갈', battle: at(calvi, 12, 10.75) },
  { id: 'ownGazette', name: '나 혼자만의 관보', lines: ownGazette },
  { id: 'caIra', name: '제 키의 곱절인 배, 사이라', battle: at(caIra, 13, 14) },
  { id: 'alassio', name: '알라시오만의 보트들', battle: at(alassio, 15, 16.5) },
  { id: 'siegeTrain', name: '만토바로 가던 대포', battle: at(siegeTrain, 18, 18.75) },
  { id: 'sabina', name: '한밤의 두 프리깃', battle: at(sabina, 20, 25) },
  { id: 'stVincent', name: '세인트빈센트곶, 줄을 벗어난 배', battle: at(stVincent, 24, 25.5) },
  { id: 'patentBridge', name: '산니콜라스를 건너서', battle: at(patentBridge, 26, 25.5) },
  { id: 'swordsToNorwich', name: '겨드랑이에 낀 칼들', lines: swordsToNorwich },
  { id: 'cadizBoats', name: '카디스의 밤, 보트 위의 칼', battle: at(cadizBoats, 29, 31.25) },
  { id: 'tenerife', name: '산타크루스의 방파제', battle: at(tenerife, 32, 28.5, 'bowenR troubridgeT hosteW jeffersonM fremantleT thompsonTB millerR hoodSam') },
  { id: 'rightArm', name: '다리 둘과 팔 하나', lines: rightArm },
  { id: 'uselessAdmiral', name: '왼손잡이 제독', lines: uselessAdmiral },
  { id: 'huntForFleet', name: '사라진 함대를 찾아서', lines: huntForFleet },
  { id: 'nileVan', name: '아부키르만, 해 질 녘의 닻', battle: at(nileVan, 33, 38, 'hoodSam berryE troubridgeT thompsonTB jeffersonM saumarezJ millerR louisT ballA') },
  { id: 'orientFire', name: '불타는 오리앙', battle: at(orientFire, 36, 39) },
  { id: 'boyOnDeck', name: '바다가 멈춘 몇 분', lines: boyOnDeck },
  { id: 'caracciolo', name: '나폴리의 얼룩', lines: caracciolo },
  { id: 'genereux', name: '제네뢰를 뒤쫓아', battle: at(genereux, 39, 43.25, 'berryE parkerET foleyT jeffersonM ballA louisT hallowellB') },
  { id: 'twoHouses', name: '뜯긴 채 돌아온 편지', lines: twoHouses },
  { id: 'copenhagen', name: '코펜하겐, 왕의 물길', battle: at(copenhagen, 42, 45) },
  { id: 'blindEye', name: '보이지 않는 신호', battle: at(blindEye, 44, 47.5, 'riouE blighW fremantleT stewartCol jeffersonM murrayNav thompsonTB gravesR hardyT') },
  { id: 'waxSeal', name: '밀랍으로 봉한 편지', lines: waxSeal },
  { id: 'boulogneBoats', name: '불로뉴 앞의 떠 있는 포대', battle: at(boulogneBoats, 47, 50.75) },
  { id: 'boulogneNight', name: '쇠사슬에 묶인 배들', lines: boulogneNight },
  { id: 'longWatch', name: '두 해의 기다림', lines: longWatch },
  { id: 'nelsonMeets', name: '대기실의 두 사람', lines: nelsonMeets },
  { id: 'nelsonTouch', name: '넬슨 터치', lines: nelsonTouch },
  { id: 'lastMorning', name: '영국은 기대한다', lines: lastMorning },
  { id: 'trafalgar', name: '트라팔가르, 두 줄의 기둥', battle: at(trafalgar, 48, 49.25, 'harveyE fremantleT pellewI hardyT berryE scottA blackwoodH pascoJ beattyW') },
  { id: 'redoutable', name: '르두타블의 돛대 위', battle: at(redoutable, 52, 56) },
  { id: 'cockpit', name: '닻을 내려, 하디', lines: cockpit },
  { id: 'homeward', name: '찢어 나눈 깃발', lines: homeward },
];
