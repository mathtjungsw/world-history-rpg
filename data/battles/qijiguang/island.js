import { B, G, ISLAND, M, X, come, fight, startle, weaken } from './kit.js';

// 복녕에서 진 왜구를 영녕까지 쫓았다.
export const yongningChase = fight('영녕까지 쫓아서', 'wokou', `
  rrrrr......r
  rrr........r
  rr..ccc.....
  r...c.c.....
  r...c.c...f.
  ............
  ..f.........
  .......f....
  ............
  mm......f..m`, {
  me: [['qijiguang', 9, 8], ['lichaoM', 11, 7]],
  foe: [['yongningChief', 5, 3, 1, 'guard'], ['infantry', 6, 5], ['infantry', 4, 5], ['spear', 5, 5, 0, 'guard'], ['archer', 6, 2, 0, 'hold'], ['musket', 7, 4], ['infantry', 8, 5], ['spear', 3, 6], ['archer', 3, 5], ['infantry', 8, 3]],
  size: [6, 8], spots: [[10, 8], [9, 7], [10, 7], [8, 8], [8, 7], [9, 9], [11, 8]], choose: ISLAND,
  win: 'yongningChief', bonus: 10,
  turns: [
    [1, [], M(null, '왜구가 절강에서 복녕으로 쳐들어왔다. 척계광이 참장 이초 등을 거느려 깨뜨리고, 이긴 기세로 영녕의 적을 쫓았다.'), G('여기가 끝이면 좋겠다. 매번 그렇게 말했지.')],
    [4, [come('infantry-3', 'infantry-4')], X('yongningChief', '복건은 이제 틀렸다. 척가 깃발이 없는 바다로 가야 한다.')],
    [7, [startle('wokou'), weaken(0.86, 'yongningChief')], X('lichaoM', '삼백 남짓입니다. 예전 같으면 큰 싸움이라 했을 텐데, 이제는 군사들이 휘파람을 붑니다.')],
  ],
});

// 1565년 가을, 해적 오평이 차지한 남오섬에 올랐다.
export const nanaoLanding = fight('남오에 오르다', 'haidao', `
  mmmm....mmmm
  mm........mm
  m...cccc...m
  ....c..c....
  ....c..c....
  .f..cc.c..f.
  ............
  ..........f.
  rrr..rrr..rr
  rrrrrrrrrrrr`, {
  me: [['qijiguang', 3, 8]],
  foe: [['zengyiben', 5, 4, 1, 'guard'], ['lindaoqian', 7, 2, 1, 'hold'], ['archer', 4, 5, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['spear', 6, 6, 0, 'guard'], ['infantry', 3, 6], ['infantry', 8, 6], ['infantry', 9, 4], ['archer', 9, 6], ['infantry', 2, 4], ['spear', 7, 5, 0, 'guard']],
  size: [7, 8], spots: [[4, 8], [3, 7], [4, 7], [5, 7], [8, 8], [9, 8], [8, 7]], choose: ISLAND,
  win: 'zengyiben lindaoqian',
  turns: [
    [1, [], B('척소보연보기편을 인용한 산동 지방지')(null, '척계광은 작은 배로 남오를 살핀 뒤 육군을 거느리고 용안사에 올라 목책을 세웠다.'), G('가져온 나무를 내려라. 먼저 내린 이들이 마지막 배가 닿을 자리를 지킨다.')],
    [4, [come('infantry-3', 'infantry-4')], X('zengyiben', '바다에서 태어난 우리를 뭍에서 잡겠다고? 이 섬은 바위 하나까지 우리 것이다!')],
    [7, [startle('haidao'), weaken(0.86, 'zengyiben', 'lindaoqian')], X('lindaoqian', '형님께 가 보시오. 나는… 배를 볼 줄 아는 사람은 살아야 하지 않겠소.')],
  ],
});

// 낭낭궁 앞에 세운 집과 누각. 오평은 작은 배로 달아났다.
export const wupingHall = fight('오평의 누각', 'haidao', `
  rrrr....rrrr
  rr..cccc..rr
  r...c..c...r
  ....c..c....
  ....cc.c....
  .cc......cc.
  .c........c.
  ............
  ...f....f...
  mm........mm
  mmmm....mmmm`, {
  me: [['qijiguang', 5, 9]],
  foe: [['wuping', 5, 2, 1, 'hold'], ['spear', 6, 4, 0, 'guard'], ['infantry', 6, 3, 0, 'guard'], ['archer', 5, 4, 0, 'hold'], ['archer', 2, 5, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['cannon', 4, 4, 0, 'hold'], ['infantry', 4, 6], ['infantry', 7, 6], ['musket', 5, 5], ['spear', 3, 7], ['infantry', 8, 7]],
  size: [7, 8], spots: [[4, 9], [6, 9], [3, 9], [7, 9], [4, 8], [5, 8], [6, 8]], choose: ISLAND,
  win: 'wuping',
  turns: [
    [1, [], B('고금도서집성')(null, '오평은 섬을 차지하고 집을 지었다. 낭낭궁 앞뒤에 누각을 세우고, 큰 배를 깊은 물에 대었다. 관군이 쳐도 이기지 못했다.'), G('앞문에서 북을 치고 뒷산으로 간다. 저 누각은 바다만 보고 지었다.')],
    [4, [come('infantry-2', 'infantry-3')], X('wuping', '한 번 항복했더니 땅은 안 주고 이름만 적어 가더라. 두 번은 안 속는다!')],
    [7, [startle('haidao'), weaken(0.86, 'wuping')], B('명사 유대유 열전')(null, '오평은 몸을 빼어 요평의 봉황산으로 달아났다. 척계광은 남오에 남았다.')],
  ],
});
