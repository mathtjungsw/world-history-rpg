import { at } from './battles/army.js';
import { goatEyes, horseTrade, poetVerse, sesameOil, threeForts } from './stories/krishnadevaraya/throne.js';
import { auntGuest, chinnaTown, dreamGod, fallingDam, gajapatiBride, pillarWords, princeCaptive, sixteenChests, swordMatch } from './stories/krishnadevaraya/kalinga.js';
import { asadTongue, bijapurSmoke, boyKing, darkRoom, dryRiver, emptySeat, fridayOmen, kissFoot, lastGallop, oneGoodMan, runawayGold, spareRiver } from './stories/krishnadevaraya/doab.js';
import { riverIsland, tentRopes } from './battles/krishnadevaraya/south.js';
import { boulderRoad, fiftyChannels, ghatArchers, kondapalli, kondavidu, saltFord } from './battles/krishnadevaraya/orissa.js';
import { gulbargaFort, lastFiveHundred, ringOath, stonePrice, twentyMuskets } from './battles/krishnadevaraya/raichur.js';

// 크리슈나데바라야 편의 순서. 누니스가 적은 차례를 따르고 왕이 된 직후의 싸움과 산고개의 싸움은 『라야바차카무』를 따른다. 왕이 몸소 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'goatEyes', name: '염소의 눈', lines: goatEyes },
  { id: 'threeForts', name: '유언장의 세 성', lines: threeForts },
  { id: 'sesameOil', name: '참기름과 칼', lines: sesameOil },
  { id: 'horseTrade', name: '바다 건너온 말', lines: horseTrade },
  { id: 'riverIsland', name: '카베리강의 섬', battle: at(riverIsland, 1, 2.75) },
  { id: 'tentRopes', name: '천막 줄을 끊어라', battle: at(tentRopes, 2, 2.5) },
  { id: 'poetVerse', name: '진영의 시인들', lines: poetVerse },
  { id: 'boulderRoad', name: '바위를 깨는 길', battle: at(boulderRoad, 4, 3.75) },
  { id: 'auntGuest', name: '가마를 탄 포로', lines: auntGuest },
  { id: 'saltFord', name: '짠물 강의 여울', battle: at(saltFord, 5, 4.25) },
  { id: 'kondavidu', name: '콘다비두의 두 달', battle: at(kondavidu, 7, 7.75) },
  { id: 'princeCaptive', name: '돌려받은 목숨', lines: princeCaptive },
  { id: 'dreamGod', name: '꿈에 온 신', lines: dreamGod },
  { id: 'kondapalli', name: '콘다팔리의 석 달', battle: at(kondapalli, 10, 7.5) },
  { id: 'ghatArchers', name: '고갯길의 궁수들', battle: at(ghatArchers, 11, 11.25) },
  { id: 'sixteenChests', name: '느린 나귀의 금 상자', lines: sixteenChests },
  { id: 'pillarWords', name: '기둥에 새긴 말', lines: pillarWords },
  { id: 'swordMatch', name: '칼 겨루기', lines: swordMatch },
  { id: 'gajapatiBride', name: '가자파티의 딸', lines: gajapatiBride },
  { id: 'fiftyChannels', name: '쉰 갈래의 물길', battle: at(fiftyChannels, 14, 13.5) },
  { id: 'chinnaTown', name: '친나 데비의 도시', lines: chinnaTown },
  { id: 'fallingDam', name: '밤마다 무너지는 둑', lines: fallingDam },
  { id: 'runawayGold', name: '금을 들고 달아난 사람', lines: runawayGold },
  { id: 'dryRiver', name: '말라 버린 강', lines: dryRiver },
  { id: 'stonePrice', name: '성벽 돌 하나에 얼마', battle: at(stonePrice, 16, 16) },
  { id: 'fridayOmen', name: '금요일은 안 됩니다', lines: fridayOmen },
  { id: 'ringOath', name: '반지를 맡긴 왕', battle: at(ringOath, 19, 19.25) },
  { id: 'lastFiveHundred', name: '살라바트 칸의 오백 명', battle: at(lastFiveHundred, 21, 20.25) },
  { id: 'spareRiver', name: '강가에서 거둔 손', lines: spareRiver },
  { id: 'twentyMuskets', name: '스무 자루의 총', battle: at(twentyMuskets, 23, 25.25) },
  { id: 'oneGoodMan', name: '훌륭한 한 사람', lines: oneGoodMan },
  { id: 'kissFoot', name: '발에 입을 맞춘다면', lines: kissFoot },
  { id: 'bijapurSmoke', name: '비자푸르의 장작', lines: bijapurSmoke },
  { id: 'asadTongue', name: '아사드 칸의 혀', lines: asadTongue },
  { id: 'gulbargaFort', name: '굴바르가의 성', battle: at(gulbargaFort, 25, 25.25) },
  { id: 'boyKing', name: '여섯 살 왕', lines: boyKing },
  { id: 'darkRoom', name: '어두운 방', lines: darkRoom },
  { id: 'lastGallop', name: '혼자 달린 길', lines: lastGallop },
  { id: 'emptySeat', name: '코끼리 위의 빈자리', lines: emptySeat },
];
