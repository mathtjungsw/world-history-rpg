import { at } from './battles/army.js';
import { canalDiggers, eastwardExiles, emptyVillage, meiVillage, nightCount, stinkPond, weiranPick, willowArcher, wuanTitle } from './stories/baiqi/young.js';
import { huangxieLetter, lianpoWall, mothersPlea, secretGeneral, seventeenTowns, sharedStream, thousandGold, unblinkingEyes, weiranLeaves } from './stories/baiqi/war.js';
import { bedGeneral, duyouSword, fortyMyriad, plainSoldier, sudaiWords, threeRefusals, twoHundredForty, villageRite } from './stories/baiqi/last.js';
import { fiveTowns, xinchengGate, yiqueChase, yiqueDecoy, yiqueFlank } from './battles/baiqi/yique.js';
import { anyiEast, sixtyTowns, wanForge, yuanAgain, yuanWall } from './battles/baiqi/wei.js';
import { dengTown, guanglangHill, jinglingMarsh, longCanal, wuGorge, yanWater, yilingFire, yingGate } from './battles/baiqi/chu.js';
import { huayangMarch, mangmaoFlight, taihangRoad, twoTowns, xingWall, yellowRiver, yewangSurrender } from './battles/baiqi/east.js';
import { behindArmy, betweenWalls, falseRetreat, lastCharge, lightTroops, reliefRoad } from './battles/baiqi/changping.js';

// 백기 편의 순서. 『사기』 백기 열전의 차례를 따르고, 진본기와 『전국책』, 『수경주』로 보탰다. 백기가 이끌었다고 적힌 싸움만 전투로 담는다.
// 한단 싸움은 백기가 끝까지 거절했으므로 이야기로만 전하고, 장평에서 항복한 군사를 죽인 일도 싸움이 아니므로 이야기로 적는다.
export const steps = [
  { id: 'meiVillage', name: '미현의 아이', lines: meiVillage },
  { id: 'xinchengGate', name: '신성의 문', battle: at(xinchengGate, 1, 5.75) },
  { id: 'weiranPick', name: '위염이 뽑은 사람', lines: weiranPick },
  { id: 'yiqueDecoy', name: '이궐의 거짓 군사', battle: at(yiqueDecoy, 3, 6) },
  { id: 'yiqueFlank', name: '기다리던 쪽을 치다', battle: at(yiqueFlank, 5, 7.75) },
  { id: 'yiqueChase', name: '용문의 좁은 길', battle: at(yiqueChase, 8, 8) },
  { id: 'nightCount', name: '밤새 세는 수', lines: nightCount },
  { id: 'fiveTowns', name: '이궐 뒤의 다섯 성', battle: at(fiveTowns, 9, 10.25) },
  { id: 'anyiEast', name: '황하를 건너', battle: at(anyiEast, 11, 11.5) },
  { id: 'yuanWall', name: '빼앗고 돌려준 원성', battle: at(yuanWall, 13, 16.75) },
  { id: 'sixtyTowns', name: '예순한 개의 성', battle: at(sixtyTowns, 15, 16.5) },
  { id: 'emptyVillage', name: '감나무가 있는 집', lines: emptyVillage },
  { id: 'wanForge', name: '쇠를 두드리는 고을', battle: at(wanForge, 17, 21.5) },
  { id: 'yuanAgain', name: '사마조와 함께', battle: at(yuanAgain, 21, 23.75) },
  { id: 'willowArcher', name: '버들잎을 쏘는 사람', lines: willowArcher },
  { id: 'guanglangHill', name: '산 위의 광랑성', battle: at(guanglangHill, 23, 23.25) },
  { id: 'dengTown', name: '돌아갈 배를 불사르고', battle: at(dengTown, 24, 24) },
  { id: 'canalDiggers', name: '물길을 파는 사람', lines: canalDiggers },
  { id: 'longCanal', name: '백 리 물길을 지켜라', battle: at(longCanal, 25, 26.25) },
  { id: 'yanWater', name: '물에 무너진 언성', battle: at(yanWater, 27, 31.25) },
  { id: 'stinkPond', name: '냄새나는 못', lines: stinkPond },
  { id: 'yingGate', name: '초나라의 서울', battle: at(yingGate, 29, 29.75) },
  { id: 'eastwardExiles', name: '동쪽으로 가는 사람들', lines: eastwardExiles },
  { id: 'yilingFire', name: '이릉의 불', battle: at(yilingFire, 32, 34.75) },
  { id: 'jinglingMarsh', name: '경릉의 늪', battle: at(jinglingMarsh, 34, 34.5) },
  { id: 'wuanTitle', name: '싸움으로 편안하게 한다', lines: wuanTitle },
  { id: 'wuGorge', name: '무와 검중의 골짜기', battle: at(wuGorge, 35, 38.5) },
  { id: 'twoTowns', name: '무안군이 빼앗은 두 성', battle: at(twoTowns, 38, 40.25) },
  { id: 'huayangMarch', name: '여드레 만에 화양', battle: at(huayangMarch, 41, 45) },
  { id: 'mangmaoFlight', name: '달아나는 망묘', battle: at(mangmaoFlight, 44, 43.75) },
  { id: 'yellowRiver', name: '황하에 빠진 이만', battle: at(yellowRiver, 45, 47.25) },
  { id: 'huangxieLetter', name: '군대를 멈춘 글', lines: huangxieLetter },
  { id: 'weiranLeaves', name: '수레 천 대', lines: weiranLeaves },
  { id: 'xingWall', name: '분수 가의 형성', battle: at(xingWall, 48, 49.25) },
  { id: 'taihangRoad', name: '태항산의 길을 끊다', battle: at(taihangRoad, 50, 52.75) },
  { id: 'yewangSurrender', name: '야왕의 항복', battle: at(yewangSurrender, 53, 53.5) },
  { id: 'seventeenTowns', name: '열일곱 고을', lines: seventeenTowns },
  { id: 'unblinkingEyes', name: '돌리지 않는 눈길', lines: unblinkingEyes },
  { id: 'lianpoWall', name: '염파의 벽', lines: lianpoWall },
  { id: 'thousandGold', name: '천금의 소문', lines: thousandGold },
  { id: 'mothersPlea', name: '조괄의 어머니', lines: mothersPlea },
  { id: 'secretGeneral', name: '몰래 온 상장군', lines: secretGeneral },
  { id: 'falseRetreat', name: '거짓으로 지다', battle: at(falseRetreat, 55, 55) },
  { id: 'behindArmy', name: '이만 오천 명의 뒷길', battle: at(behindArmy, 57, 59.5) },
  { id: 'betweenWalls', name: '기병 오천', battle: at(betweenWalls, 61, 59.5) },
  { id: 'lightTroops', name: '벽 안에 갇힌 군대', battle: at(lightTroops, 63, 61) },
  { id: 'reliefRoad', name: '구원군이 오는 길', battle: at(reliefRoad, 64, 59.5) },
  { id: 'sharedStream', name: '함께 마신 시내', lines: sharedStream },
  { id: 'lastCharge', name: '마흔엿새', battle: at(lastCharge, 65, 62.5) },
  { id: 'fortyMyriad', name: '장평의 밤', lines: fortyMyriad },
  { id: 'twoHundredForty', name: '이백사십 명', lines: twoHundredForty },
  { id: 'sudaiWords', name: '소대의 말', lines: sudaiWords },
  { id: 'threeRefusals', name: '갈 수 없습니다', lines: threeRefusals },
  { id: 'bedGeneral', name: '누워서라도 이끌라', lines: bedGeneral },
  { id: 'plainSoldier', name: '보통 군사 백기', lines: plainSoldier },
  { id: 'duyouSword', name: '두우의 칼', lines: duyouSword },
  { id: 'villageRite', name: '마을의 밥상', lines: villageRite },
];
