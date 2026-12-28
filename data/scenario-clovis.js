import { at } from './battles/army.js';
import { bishopLetter, brokenVase, chosenField, goldenBees, grainBoats, halfCoin, marchField, ringBeggar, sentBack, sisterName, takenHand, threeTimes, whiteClothes } from './stories/clovis/north.js';
import { cutHair, deepChest, deerFord, falseGold, fourParts, handfulHay, harpPlayer, islandSupper, noKin, oldStandards, openHands, purpleCoins, secretOffer, yearlyPrice } from './stories/clovis/south.js';
import { alamanni, soissons, thuringia, verdun } from './battles/clovis/north.js';
import { angouleme, cambrai, dijon, vouille } from './battles/clovis/south.js';

// 클로비스 1세 편의 순서. 그가 몸소 군대를 이끌었다고 적은 싸움만 전투로 담고, 싸운 기록이 없는 파리·아비뇽·쾰른과 속임수로 붙잡은 카라리크의 일은 이야기로 적는다(docs/clovis.md).
export const steps = [
  { id: 'halfCoin', name: '쪼갠 금화', lines: halfCoin },
  { id: 'goldenBees', name: '금으로 만든 벌', lines: goldenBees },
  { id: 'bishopLetter', name: '주교의 편지', lines: bishopLetter },
  { id: 'chosenField', name: '싸움터를 고르시오', lines: chosenField },
  { id: 'soissons', name: '수아송의 약속한 들판', battle: at(soissons, 1, 5) },
  { id: 'sentBack', name: '비워 둔 줄', lines: sentBack },
  { id: 'brokenVase', name: '항아리', lines: brokenVase },
  { id: 'marchField', name: '삼월의 들', lines: marchField },
  { id: 'grainBoats', name: '곡식을 실은 배', lines: grainBoats },
  { id: 'verdun', name: '뫼즈강의 베르됭', battle: at(verdun, 3, 11) },
  { id: 'takenHand', name: '손을 잡고 걷는 노인', lines: takenHand },
  { id: 'thuringia', name: '어머니가 떠나온 이름', battle: at(thuringia, 5, 10) },
  { id: 'ringBeggar', name: '반지를 든 거지', lines: ringBeggar },
  { id: 'whiteClothes', name: '흰 옷', lines: whiteClothes },
  { id: 'alamanni', name: '이름 없는 들의 기도', battle: at(alamanni, 7, 12) },
  { id: 'threeTimes', name: '태우던 것과 섬기던 것', lines: threeTimes },
  { id: 'sisterName', name: '부레풀 한 통', lines: sisterName },
  { id: 'oldStandards', name: '구멍 난 깃발', lines: oldStandards },
  { id: 'secretOffer', name: '두 번 한 약속', lines: secretOffer },
  { id: 'dijon', name: '우슈강의 두 형제', battle: at(dijon, 9, 15) },
  { id: 'yearlyPrice', name: '올리브나무의 값', lines: yearlyPrice },
  { id: 'islandSupper', name: '섬의 저녁', lines: islandSupper },
  { id: 'harpPlayer', name: '끊어진 줄 하나', lines: harpPlayer },
  { id: 'handfulHay', name: '건초 한 줌', lines: handfulHay },
  { id: 'deerFord', name: '사슴이 건넌 자리', lines: deerFord },
  { id: 'vouille', name: '열 번째 이정표', battle: at(vouille, 11, 21) },
  { id: 'openHands', name: '모자라는 종이', lines: openHands },
  { id: 'angouleme', name: '무너진 앙굴렘 성벽', battle: at(angouleme, 13, 24) },
  { id: 'purpleCoins', name: '동전을 뿌리는 사람', lines: purpleCoins },
  { id: 'deepChest', name: '궤짝 바닥', lines: deepChest },
  { id: 'cutHair', name: '푸른 나무의 가지', lines: cutHair },
  { id: 'falseGold', name: '긁지 않은 팔찌', lines: falseGold },
  { id: 'cambrai', name: '캉브레의 친척', battle: at(cambrai, 15, 29) },
  { id: 'noKin', name: '맞춰 볼 사람', lines: noKin },
  { id: 'fourParts', name: '넷으로 그은 줄', lines: fourParts },
];
