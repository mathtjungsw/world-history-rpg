import { at } from './battles/army.js';
import { earring, kingsBrother, letter, lordsLetter, paganCrown, rings, toddy } from './stories/bayinnaung/youth.js';
import { boatBridge, dampHides, monks, noKingdom, queenBN, refusal, twoElephants, whiteForest, wine } from './stories/bayinnaung/road.js';
import { bronzeBell, forgiven, goblet, lacquer, lastConfession, thirtyNine, villageGirl } from './stories/bayinnaung/crown.js';
import { ashes, bambooCages, crows, fourElephants, kamani, littleHostage, monkKing, onlyOne, twentyGates } from './stories/bayinnaung/empire.js';
import { buddhaTooth, evening, goldFetters, newKing, thatchGrass } from './stories/bayinnaung/dusk.js';
import { martaban, naungyo, padaung, peguRiver, promeNorth, sevenLords } from './battles/bayinnaung/rise.js';
import { lakeElephant, mrohaung, yazathein } from './battles/bayinnaung/siam.js';
import { delta, duel, lowTide, prome, taungoo } from './battles/bayinnaung/throne.js';
import { ava, chiangmai, hsipaw, salween, snowPass } from './battles/bayinnaung/shan.js';
import { dalla, kamphaeng, longkali, phitsanulok, warBoats } from './battles/bayinnaung/elephants.js';
import { bends, lastSnow, mekong, mound, openGate } from './battles/bayinnaung/last.js';

// 바인나웅 편의 순서. 부하들이 이끈 싸움과 싸우지 않고 들어간 성은 이야기로 넘기고, 바인나웅이 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'toddy', name: '종려나무 아래', lines: toddy },
  { id: 'earring', name: '귀 뚫는 날', lines: earring },
  { id: 'peguRiver', name: '페구의 강', battle: at(peguRiver, 1, 2.5) },
  { id: 'letter', name: '흘리고 간 편지', lines: letter },
  { id: 'naungyo', name: '나웅요의 뗏목', battle: at(naungyo, 2, 1.75) },
  { id: 'kingsBrother', name: '왕의 형', lines: kingsBrother },
  { id: 'martaban', name: '마르타반의 대나무 탑', battle: at(martaban, 4, 3) },
  { id: 'lordsLetter', name: '밤에 온 편지', lines: lordsLetter },
  { id: 'promeNorth', name: '프롬의 북쪽 길', battle: at(promeNorth, 5, 3.5) },
  { id: 'padaung', name: '빠다웅 고개의 편지', battle: at(padaung, 6, 6.75) },
  { id: 'rings', name: '반지와 방석', lines: rings },
  { id: 'sevenLords', name: '일곱 소브와', battle: at(sevenLords, 8, 7.25) },
  { id: 'paganCrown', name: '버강의 왕관', lines: paganCrown },
  { id: 'mrohaung', name: '므라욱우의 물', battle: at(mrohaung, 10, 6.5) },
  { id: 'monks', name: '물 위의 스님들', lines: monks },
  { id: 'boatBridge', name: '배로 이은 다리', lines: boatBridge },
  { id: 'yazathein', name: '야자테인의 숲', battle: at(yazathein, 11, 9.5) },
  { id: 'queenBN', name: '왕비의 코끼리', lines: queenBN },
  { id: 'dampHides', name: '젖은 가죽', lines: dampHides },
  { id: 'lakeElephant', name: '못에 들어간 코끼리', battle: at(lakeElephant, 13, 13) },
  { id: 'twoElephants', name: '흰 코끼리 두 마리', lines: twoElephants },
  { id: 'wine', name: '꿀을 탄 술', lines: wine },
  { id: 'refusal', name: '왕위를 거절하다', lines: refusal },
  { id: 'delta', name: '삼각주의 스밈 토', battle: at(delta, 15, 14) },
  { id: 'whiteForest', name: '없는 흰 코끼리', lines: whiteForest },
  { id: 'noKingdom', name: '왕국 없는 왕', lines: noKingdom },
  { id: 'thirtyNine', name: '서른아홉 사람', lines: thirtyNine },
  { id: 'taungoo', name: '따웅우, 아우의 성', battle: at(taungoo, 16, 18) },
  { id: 'forgiven', name: '어머니의 잔소리', lines: forgiven },
  { id: 'prome', name: '프롬의 성문', battle: at(prome, 18, 20.75) },
  { id: 'goblet', name: '금잔의 물', lines: goblet },
  { id: 'duel', name: '페구의 코끼리 결투', battle: at(duel, 22, 21) },
  { id: 'lastConfession', name: '디오구의 마지막', lines: lastConfession },
  { id: 'lowTide', name: '썰물의 갯골', battle: at(lowTide, 23, 24.5) },
  { id: 'villageGirl', name: '산골의 남편', lines: villageGirl },
  { id: 'ava', name: '아바의 황금 오리', battle: at(ava, 26, 28) },
  { id: 'hsipaw', name: '산 위의 소브와들', battle: at(hsipaw, 28, 30.5) },
  { id: 'snowPass', name: '눈 덮인 고개', battle: at(snowPass, 32, 31) },
  { id: 'bronzeBell', name: '세 나라 말의 종', lines: bronzeBell },
  { id: 'chiangmai', name: '치앙마이의 붉은 벽', battle: at(chiangmai, 33, 35.25) },
  { id: 'salween', name: '끊어진 살윈의 다리', battle: at(salween, 35, 32) },
  { id: 'lacquer', name: '옻칠하는 사람', lines: lacquer },
  { id: 'onlyOne', name: '한 마리만', lines: onlyOne },
  { id: 'kamphaeng', name: '깜팽펫의 붉은 흙벽', battle: at(kamphaeng, 36, 33.25) },
  { id: 'phitsanulok', name: '핏사눌록의 엿새', battle: at(phitsanulok, 37, 38.75) },
  { id: 'warBoats', name: '마힌의 싸움배', battle: at(warBoats, 39, 41.5) },
  { id: 'longkali', name: '롱깔리의 목책', battle: at(longkali, 43, 46.75) },
  { id: 'fourElephants', name: '흰 코끼리 네 마리', lines: fourElephants },
  { id: 'littleHostage', name: '닭을 안은 볼모', lines: littleHostage },
  { id: 'ashes', name: '불탄 페구', lines: ashes },
  { id: 'dalla', name: '보석 신발의 왕', battle: at(dalla, 46, 46.5) },
  { id: 'bambooCages', name: '대나무 우리', lines: bambooCages },
  { id: 'twentyGates', name: '문이 스무 개인 도시', lines: twentyGates },
  { id: 'monkKing', name: '가사를 벗은 왕', lines: monkKing },
  { id: 'mound', name: '성벽보다 높은 흙산', battle: at(mound, 49, 50.5) },
  { id: 'kamani', name: '벗의 가마', lines: kamani },
  { id: 'bends', name: '굽은 길의 란상군', battle: at(bends, 51, 49.75) },
  { id: 'crows', name: '까마귀의 진영', lines: crows },
  { id: 'openGate', name: '밤에 열린 문', battle: at(openGate, 53, 54.75) },
  { id: 'newKing', name: '무거운 왕관', lines: newKing },
  { id: 'mekong', name: '메콩의 배 오백 척', battle: at(mekong, 56, 57.5) },
  { id: 'thatchGrass', name: '풀을 먹는 군대', lines: thatchGrass },
  { id: 'lastSnow', name: '예순에 오른 눈 산', battle: at(lastSnow, 60, 60.5) },
  { id: 'goldFetters', name: '금 족쇄', lines: goldFetters },
  { id: 'buddhaTooth', name: '부처의 이', lines: buddhaTooth },
  { id: 'evening', name: '페구의 저녁', lines: evening },
];
