import { at } from './battles/army.js';
import { backToRiver, chengyangChase, linziGate, lixiaRaid, redFlags, riverRaiders, sandbags, thirtyMyriad } from './battles/hanxin/east.js';
import { anyiRaid, chencangRoad, dongzhang, jingAndSuo, weiKing, yanyuPass } from './battles/hanxin/west.js';
import { bellRoom, brokenPromise, cloudDream, falseKing, friendHead, handInYard, moreTheBetter, takenArmy, thirdOfWorld, thousandGold, tombOnHill } from './stories/hanxin/king.js';
import { altarDay, crawlUnder, eastSeat, launderedRice, longjuLaugh, moonChase, stolenSeal, supperAfter, moreTroops, threeInchTongue, unheardPlans, waterLesson, whiteColt } from './stories/hanxin/road.js';

// 한신 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 모두 한신이 직접 지휘한 전투다.
export const steps = [
  { id: 'launderedRice', name: '빨래터의 밥', lines: launderedRice },
  { id: 'crawlUnder', name: '가랑이 밑으로', lines: crawlUnder },
  { id: 'unheardPlans', name: '창을 든 낭중', lines: unheardPlans },
  { id: 'moonChase', name: '달밤에 쫓아온 사람', lines: moonChase },
  { id: 'altarDay', name: '단 위에 오른 사람', lines: altarDay },
  { id: 'chencangRoad', name: '옛길로 돌아온 군대', battle: at(chencangRoad, 1, 5.25) },
  { id: 'jingAndSuo', name: '경현과 삭정 사이', battle: at(jingAndSuo, 5, 5.25) },
  { id: 'whiteColt', name: '문틈을 지나는 흰 망아지', lines: whiteColt },
  { id: 'dongzhang', name: '나무통으로 건넌 강', battle: at(dongzhang, 7, 9) },
  { id: 'anyiRaid', name: '비어 있던 안읍', battle: at(anyiRaid, 12, 11.5) },
  { id: 'weiKing', name: '무원까지 쫓긴 왕', battle: at(weiKing, 15, 15) },
  { id: 'moreTroops', name: '삼만을 더 주십시오', lines: moreTroops },
  { id: 'yanyuPass', name: '알여의 하열', battle: at(yanyuPass, 20, 20.25, 'zhanger chenhe fukuan zhangcang guanying kongcong') },
  { id: 'supperAfter', name: '저녁은 이기고 나서', lines: supperAfter },
  { id: 'backToRiver', name: '등 뒤의 강', battle: at(backToRiver, 24, 25.25) },
  { id: 'redFlags', name: '붉은 깃발 이천 폭', battle: at(redFlags, 28, 30.5, 'zhangcang chenhe fukuan guanying kongcong') },
  { id: 'waterLesson', name: '병법에 있는 말', lines: waterLesson },
  { id: 'eastSeat', name: '동쪽을 보고 앉은 포로', lines: eastSeat },
  { id: 'riverRaiders', name: '황하를 건너온 기병', battle: at(riverRaiders, 33, 35.25) },
  { id: 'stolenSeal', name: '잠든 사이에 사라진 인장', lines: stolenSeal },
  { id: 'threeInchTongue', name: '세 치 혀와 칠십여 성', lines: threeInchTongue },
  { id: 'lixiaRaid', name: '술 냄새 나는 진영', battle: at(lixiaRaid, 36, 39.25) },
  { id: 'linziGate', name: '임치의 늦은 성문', battle: at(linziGate, 40, 41, 'lizuoche fukuan kongcong kuaitong guanying chenhe') },
  { id: 'longjuLaugh', name: '용저의 웃음', lines: longjuLaugh },
  { id: 'sandbags', name: '모래주머니 일만 개', battle: at(sandbags, 43, 49.25, 'guanying lizuoche kongcong chenhe fukuan kuaitong') },
  { id: 'chengyangChase', name: '성양까지', battle: at(chengyangChase, 48, 46, 'lizuoche fukuan kongcong chenhe caocan kuaitong') },
  { id: 'falseKing', name: '가짜 왕', lines: falseKing },
  { id: 'thirdOfWorld', name: '셋으로 나눈 천하', lines: thirdOfWorld },
  { id: 'brokenPromise', name: '오지 않은 두 사람', lines: brokenPromise },
  { id: 'thirtyMyriad', name: '해하의 삼십만', battle: at(thirtyMyriad, 50, 50.25) },
  { id: 'takenArmy', name: '다시 가져간 군대', lines: takenArmy },
  { id: 'thousandGold', name: '밥 한 그릇의 값', lines: thousandGold },
  { id: 'friendHead', name: '찾아온 옛 벗', lines: friendHead },
  { id: 'cloudDream', name: '운몽으로 가는 수레', lines: cloudDream },
  { id: 'moreTheBetter', name: '많을수록 좋다', lines: moreTheBetter },
  { id: 'handInYard', name: '뜰에서 잡은 손', lines: handInYard },
  { id: 'bellRoom', name: '종을 매단 방', lines: bellRoom },
  { id: 'tombOnHill', name: '만 집이 들어설 언덕', lines: tombOnHill },
];
