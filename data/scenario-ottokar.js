import { styria, devin, vineyards, danube, rab, laa } from './battles/ottokar/expeditions.js';
import { at } from './battles/army.js';
import { ark, bread, feast, marg, tower, vienna, young } from './stories/ottokar/young.js';
import { cologne, crown, leave, names, neighbor, suburb, walk } from './stories/ottokar/king.js';
import { fischa, offer, peace, snow, vitus, weights } from './stories/ottokar/gold.js';
import { bells, daughter, depart, elect, island, night, purple, today } from './stories/ottokar/last.js';
import { brux, cham } from './battles/ottokar/young.js';
import { marchfeld, muhldorf, rudau, stauf } from './battles/ottokar/king.js';
import { laibach, pressb, rabnitz, sopron, wiesel } from './battles/ottokar/gold.js';
import { drosen, durnkrut } from './battles/ottokar/last.js';

// 오타카르 2세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'bread', name: '성문마다 다른 저울', lines: bread },
  { id: 'young', name: '눈이 둘인 왕', lines: young },
  { id: 'brux', name: '새벽에 온 손님', battle: at(brux, 1, 2) },
  { id: 'feast', name: '물 한 잔', lines: feast },
  { id: 'tower', name: '문 앞의 시종', lines: tower },
  { id: 'cham', name: '소를 세는 군대', battle: at(cham, 2, 3) },
  { id: 'vienna', name: '무기 소리 없이', lines: vienna },
  { id: 'marg', name: '종이와 한 혼인', lines: marg },
  { id: 'styria', name: '어느 쪽의 봉화인가', battle: at(styria, 3, 4) },
  { id: 'ark', name: '노아의 방주', lines: ark },
  { id: 'rudau', name: '얼어붙은 물길', battle: at(rudau, 3, 4) },
  { id: 'names', name: '같은 이름 두 사람', lines: names },
  { id: 'cologne', name: '먼지 쌓인 의자', lines: cologne },
  { id: 'suburb', name: '성벽 밖의 구두장이', lines: suburb },
  { id: 'muhldorf', name: '다리 앞의 하룻밤', battle: at(muhldorf, 4, 5) },
  { id: 'walk', name: '먼저 온 말', lines: walk },
  { id: 'marchfeld', name: '강을 비워 준 날', battle: at(marchfeld, 5, 6) },
  { id: 'neighbor', name: '이웃이라는 말', lines: neighbor },
  { id: 'leave', name: '두고 간 종이', lines: leave },
  { id: 'crown', name: '이틀 동안의 식탁', lines: crown },
  { id: 'fischa', name: '배로 놓은 다리', lines: fischa },
  { id: 'stauf', name: '늦게 온 수레', battle: at(stauf, 6, 7) },
  { id: 'weights', name: '왕의 도장이 찍힌 추', lines: weights },
  { id: 'vitus', name: '아직 어제인 사람', lines: vitus },
  { id: 'laibach', name: '사흘 만에 열린 문', battle: at(laibach, 7, 8) },
  { id: 'snow', name: '염소도 안 가는 길', lines: snow },
  { id: 'devin', name: '두 물줄기가 만나는 곳', battle: at(devin, 7, 8) },
  { id: 'pressb', name: '첫 시간과 셋째 시간 사이', battle: at(pressb, 8, 9) },
  { id: 'vineyards', name: '옆 고을로 가는 열쇠', battle: at(vineyards, 8, 9) },
  { id: 'danube', name: '다리 끝의 못', battle: at(danube, 8, 9) },
  { id: 'wiesel', name: '두 강 사이', battle: at(wiesel, 9, 10) },
  { id: 'rabnitz', name: '거짓으로 달아난 날', battle: at(rabnitz, 10, 11) },
  { id: 'peace', name: '닦아 놓은 열쇠', lines: peace },
  { id: 'offer', name: '하늘에는 하느님', lines: offer },
  { id: 'rab', name: '칼을 찰 자리', battle: at(rab, 10, 11) },
  { id: 'sopron', name: '투석기 열네 대', battle: at(sopron, 11, 12) },
  { id: 'elect', name: '쫓아온 의자', lines: elect },
  { id: 'island', name: '다섯에서 둘', lines: island },
  { id: 'daughter', name: '안에서 잠그는 문', lines: daughter },
  { id: 'depart', name: '나무 말', lines: depart },
  { id: 'drosen', name: '열엿새', battle: at(drosen, 12, 13) },
  { id: 'laa', name: '열이틀째 걷는 천막', battle: at(laa, 12, 13) },
  { id: 'night', name: '무기 없이 선 밤', lines: night },
  { id: 'durnkrut', name: '프라하, 프라하', battle: at(durnkrut, 13, 14) },
  { id: 'purple', name: '서른 주', lines: purple },
  { id: 'bells', name: '백 개의 종', lines: bells },
  { id: 'today', name: '한 파운드', lines: today },
];
