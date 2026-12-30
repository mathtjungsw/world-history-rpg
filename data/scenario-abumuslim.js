import { at } from './battles/army.js';
import { greatRock, healedPrisoner, lineage, saddleBoy, seventyJudges, tooYoung, twoBanners, waterBelow } from './stories/abumuslim/banner.js';
import { ablution, ashesFire, barkathDoor, darkLedger, oathMerv, samarkandWall, secretOrder } from './stories/abumuslim/east.js';
import { countSpoils, hulwanSide, meOrYou, notDead, pilgrimRoad, rumiyya, sasanWord, sealedDeath, shroudUnder, strongestPeople, syriaFeint } from './stories/abumuslim/west.js';
import { firstRiders, mervWall, nasrCamp, nightChase, tusanVillage } from './battles/abumuslim/merv.js';
import { oxusCrossing, sogdRoad } from './battles/abumuslim/oxus.js';
import { bareHorses, emptyCamp, lastCamp, platformMonths, strippedWing, theReturn } from './battles/abumuslim/nisibin.js';

// 아부 무슬림 편의 순서. 타바리가 적은 차례를 따른다. 자세한 참전 판단은 docs/abumuslim.md 참조. 가상 교전과 파견은 보관 목록에서 이야기와 재현으로 분리한다.
export const steps = [
  { id: 'saddleBoy', name: '쿠파의 마구장이', lines: saddleBoy },
  { id: 'greatRock', name: '온 땅의 바위', lines: greatRock },
  { id: 'tooYoung', name: '너무 어린 사람', lines: tooYoung },
  { id: 'twoBanners', name: '그늘과 구름', lines: twoBanners },
  { id: 'firstRiders', name: '알린의 첫 싸움', battle: at(firstRiders, 1, 3) },
  { id: 'healedPrisoner', name: '치료받은 포로', lines: healedPrisoner },
  { id: 'lineage', name: '족보보다 나은 소식', lines: lineage },
  { id: 'waterBelow', name: '물길 아래의 마을', lines: waterBelow },
  { id: 'tusanVillage', name: '투산의 닭과 비둘기', battle: at(tusanVillage, 2, 2.25) },
  { id: 'seventyJudges', name: '일흔 사람의 판결', lines: seventyJudges },
  { id: 'mervWall', name: '메르브의 문', battle: at(mervWall, 5, 7.25) },
  { id: 'ablution', name: '몸을 씻고 오겠소', lines: ablution },
  { id: 'nasrCamp', name: '주인 없는 진영', battle: at(nasrCamp, 8, 8.75) },
  { id: 'nightChase', name: '나스라니야의 밤길', battle: at(nightChase, 10, 8.25) },
  { id: 'oathMerv', name: '메르브의 서약', lines: oathMerv },
  { id: 'ashesFire', name: '재 속의 불씨', lines: ashesFire },
  { id: 'darkLedger', name: '줄 그은 이름들', lines: darkLedger },
  { id: 'sogdRoad', name: '소그드의 성', battle: at(sogdRoad, 12, 12.75) },
  { id: 'samarkandWall', name: '사마르칸트의 성벽', lines: samarkandWall },
  { id: 'secretOrder', name: '소매 속의 칙서', lines: secretOrder },
  { id: 'oxusCrossing', name: '아물의 나루', battle: at(oxusCrossing, 14, 13.5) },
  { id: 'barkathDoor', name: '바르카스의 손님방', lines: barkathDoor },
  { id: 'pilgrimRoad', name: '메카로 가는 길', lines: pilgrimRoad },
  { id: 'meOrYou', name: '나 아니면 그대', lines: meOrYou },
  { id: 'sealedDeath', name: '제 목이 적힌 편지', lines: sealedDeath },
  { id: 'syriaFeint', name: '시리아로 갑니다', lines: syriaFeint },
  { id: 'emptyCamp', name: '비워 둔 진영', battle: at(emptyCamp, 17, 18.25) },
  { id: 'theReturn', name: '돌아온 시리아군', battle: at(theReturn, 19, 20.25) },
  { id: 'strongestPeople', name: '누가 가장 강한가', lines: strongestPeople },
  { id: 'bareHorses', name: '무너진 줄', battle: at(bareHorses, 22, 24.5) },
  { id: 'platformMonths', name: '다락 위의 다섯 달', battle: at(platformMonths, 25, 22.75) },
  { id: 'strippedWing', name: '비운 오른쪽', battle: at(strippedWing, 26, 23.25) },
  { id: 'lastCamp', name: '내버린 진영', battle: at(lastCamp, 27, 27.75) },
  { id: 'countSpoils', name: '피는 맡기고', lines: countSpoils },
  { id: 'sasanWord', name: '사산 왕들의 말', lines: sasanWord },
  { id: 'hulwanSide', name: '훌완 이쪽', lines: hulwanSide },
  { id: 'rumiyya', name: '루미야의 천막', lines: rumiyya },
  { id: 'shroudUnder', name: '옷 밑의 수의', lines: shroudUnder },
  { id: 'notDead', name: '죽지 않은 사람', lines: notDead },
];
