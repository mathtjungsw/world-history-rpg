import { G, K, X, come, fight, startle, weaken } from './kit.js';

// 임금이 되기 전의 참파 원정. 산성과 산기슭의 싸움은 반테아이 츠마르 비문(K.227)을 따랐다.
// 비문은 왕자 스린드라쿠마라가 이끌었다고 적고 해를 밝히지 않는다. 아버지 자야바르만의 원정과 한 번으로 묶은 것은 각색이다.

// 참 왕이 체크 카탕이라는 산에 세운 성.
export const chekKatang = fight('체크 카탕 산성', 'cham', `
  mmf....mmm..
  mf....mmccm.
  f......mccm.
  ........cc..
  ...f....cc..
  ........cc..
  f......mccm.
  mf....mmccm.
  mmf....mmm..`, {
  me: [['jayavarman', 1, 4], ['srindra', 2, 3]],
  foe: [['chekLord', 9, 4, 3, 'hold'], ['chekArcher', 8, 3, 2, 'guard'], ['spear', 7, 4], ['infantry', 7, 5], ['archer', 8, 6, 0, 'guard'], ['infantry', 6, 3], ['spear', 8, 5]],
  size: [4, 6], spots: [[2, 5], [1, 3], [1, 5], [3, 4], [2, 4]], choose: 'sanjakDeva sanjakArjuna jayakirti sanjakVardhana jayamangala sanjakDharadeva',
  win: 'chekLord',
  turns: [
    [1, [], K(null, '왕자는 참파로 나아가, 참 왕이 체크 카탕이라는 산에 세운 성으로 향했다.'), G('성벽 위의 활은 코끼리를 노린다. 방패 든 사람을 앞에 세우고, 나는 문이 열린 뒤에 들어가겠다.')],
    [3, [come('infantry-2')], X('srindra', '아버지, 산이 가팔라 코끼리는 가운데 길로만 오를 수 있습니다. 제가 먼저 오르겠습니다!')],
    [6, [startle('cham'), weaken(0.88, 'chekLord')], K(null, '왕자는 산 위의 성을 빼앗고, 왔던 길로 내려가기 시작했다.')],
  ],
});

// 돌아오는 길. 참 군대가 꾀를 써서 뒤따르던 군사를 끊었다.
export const thirtyMen = fight('남은 서른 명', 'cham', `
  mmmf....ff...
  mmf......f...
  mf...........
  f....f.......
  .............
  .....f.......
  f............
  mf.......f...
  mmf.....ff...
  mmmf...fff...`, {
  me: [['jayavarman', 2, 4], ['srindra', 4, 4], ['sanjakDeva', 4, 3], ['sanjakVardhana', 4, 5]],
  foe: [['tavalVira', 10, 4, 4], ['chamRider', 11, 2, 2], ['spear', 7, 4], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 9, 3], ['archer', 9, 6], ['horsearcher', 8, 1], ['spear', 8, 7]],
  size: [6, 7], spots: [[3, 3], [3, 5], [3, 4], [2, 5]], choose: 'sanjakArjuna jayakirti jayamangala sanjakDharadeva',
  win: 'tavalVira',
  turns: [
    [1, [], K(null, '참 군대는 꾀를 써서 뒤따르던 군사를 가로막았다. 뒤를 지키던 군사는 서른 명만 남고 모두 쓰러졌다.'), G('서른 명이 아직 싸우고 있다. 앞서 내려가던 군사를 모두 돌려라. 산을 등지면 뒤는 막힌다.')],
    [3, [come('horsearcher-1', 'spear-2')], K(null, '왕자는 산을 내려가며 싸웠다. 산기슭에 이르자 참 군대가 왕자를 에워쌌다.')],
    [5, [], X('sanjakDeva', '왕자님을 지키겠다고 맹세한 몸이다. 바르다나, 내 왼쪽을 맡아라!'), X('sanjakVardhana', '맹세는 한 번이면 되네. 가세!')],
    [7, [startle('cham'), weaken(0.86, 'tavalVira')], K(null, '두 사람의 모습을 본 군사들이 용기를 되찾아 맞서 싸웠다.')],
  ],
});
