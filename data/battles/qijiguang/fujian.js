import { B, G, J, M, MIN, X, come, fight, startle, weaken } from './kit.js';

// 1561년 겨울, 강서로 넘어간 산적을 쳤다.
export const shangfangNest = fight('상방의 산적', 'haidao', `
  mmmmmmmmmmmm
  mm..cccc..mm
  m...c..c...m
  m...c......m
  mm..cc.c..mm
  mmm......mmm
  mm...f....mm
  m..........m
  ....f...f...
  mm........mm`, {
  name: '산적', me: [['qijiguang', 5, 8]],
  foe: [['shangfangChief', 6, 2, 1, 'hold'], ['spear', 6, 4, 0, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 3, 6], ['infantry', 8, 6], ['musket', 5, 4, 0, 'hold'], ['infantry', 5, 5]],
  size: [6, 7], spots: [[3, 8], [6, 8], [5, 7], [4, 7], [6, 7], [7, 7]], choose: MIN,
  win: 'shangfangChief',
  turns: [
    [1, [], M(null, '복건과 광동의 도적이 강서로 흘러들자, 총독 호종헌이 척계광에게 돕게 했다. 상방의 소굴을 깨뜨렸다.'), G('바다가 아니라 산이다. 그래도 하는 일은 같다. 문은 하나, 우리는 열두 명씩이다.')],
    [4, [come('infantry-2', 'infantry-3')], X('shangfangChief', '바닷가 군대가 왜 산까지 왔느냐? 우리는 왜구가 아니다. 세금 낼 것이 없어 산에 왔을 뿐이다!')],
    [7, [startle('haidao'), weaken(0.86, 'shangfangChief')], X('qijiguang', '…알고 있다. 그래도 네가 태운 마을에도 세금 낼 것이 없는 사람들이 살았다.')],
  ],
});

// 1562년 8월, 영덕 앞바다의 횡서. 썰물의 갯벌을 풀로 메우며 건넜다.
export const hengyuMud = fight('갯벌을 건너, 횡서', 'wokou', `
  ...mmmm.....
  ..cccccc..m.
  ..c....c....
  ..c...cc....
  ..cc.cc.....
  ............
  rrrrrrrrrrrr
  rrrrrrrrrrrr
  rrrrrrrrrrrr
  ............
  .....f......`, {
  me: [['qijiguang', 5, 9], ['mudGuide', 5, 10]],
  foe: [['hengyuChief', 4, 2, 1, 'hold'], ['archer', 4, 5, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['musket', 5, 4, 0, 'hold'], ['spear', 4, 4, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['infantry', 2, 5, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 9, 3]],
  size: [6, 8], spots: [[4, 9], [6, 9], [3, 9], [7, 9], [4, 10], [6, 10], [8, 9]], choose: MIN,
  win: 'hengyuChief',
  turns: [
    [1, [], M(null, '영덕성에서 십 리 떨어진 횡서는 사방이 험한 물길이었다. 관군은 감히 치지 못하고 한 해가 넘도록 마주 보기만 했다.'), G('저마다 풀을 한 단씩 졌으면 북소리에 맞춰 깔아라. 다음 밀물이 들어오기 전에 끝낸다. 돌아갈 길은 없다.')],
    [4, [come('infantry-4')], X('hengyuChief', '걸어서 온다고? 저 뻘을? 활을 쏘아라, 뻘에 서 있을 때 쏘아라!')],
    [7, [startle('wokou'), weaken(0.86, 'hengyuChief')], X('mudGuide', '장군, 물때가 바뀝니다. 발목이 젖기 시작하면 늦은 겁니다!')],
  ],
});

// 9월, 복청의 우전. 잔치를 벌이는 척하고 밤에 달려갔다.
export const oxField = fight('우전의 밤', 'wokou', `
  mm.........mm
  m...ccccc...m
  ....c...c....
  ....c...c....
  ....cc.cc....
  ..f.......f..
  .............
  cc.........cc
  c....f.f....c
  .............`, {
  theme: 'night', me: [['qijiguang', 6, 9], ['wangrulong', 5, 8]],
  foe: [['niutianChief', 6, 2, 1, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 5, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 1, 7], ['infantry', 11, 7], ['musket', 4, 5], ['musket', 8, 5], ['infantry', 6, 6], ['spear', 3, 6]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [6, 8], [4, 8], [8, 8]], choose: MIN,
  win: 'niutianChief',
  turns: [
    [1, [], M(null, '이긴 기세로 복청에 이르러 우전의 적을 쳐서 그 소굴을 뒤엎었다.'), G('오늘 밤은 아무도 안 온다고 믿고 잔다. 그러니 오늘 밤이다.')],
    [4, [come('infantry-2', 'infantry-3')], X('niutianChief', '새로 온 군사들이라 쉬어야 한다고 하지 않았느냐! 성안의 첩자는 무엇을 본 것이냐!')],
    [7, [startle('wokou'), weaken(0.86, 'niutianChief')], X('wangrulong', '의오 사람은 잠이 없소! 광에서는 낮도 밤이었소!')],
  ],
});

// 임돈의 적. 한밤에 울타리에 닿아 예순 진영을 잇달아 깨뜨렸다.
export const lindunCamps = fight('임돈의 예순 진영', 'wokou', `
  cc..ccc..ccc
  c....c....c.
  ............
  rrrr.rrrrrrr
  .cc...cc..c.
  .c....c...c.
  ............
  rrrrrr.rrrrr
  ...f........
  ........f...`, {
  theme: 'night', me: [['qijiguang', 6, 9], ['hushouren', 8, 8]],
  foe: [['lindunChief', 6, 1, 1, 'hold'], ['infantry', 5, 2, 0, 'guard'], ['infantry', 8, 2, 0, 'guard'], ['spear', 4, 4, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 2, 5, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['musket', 3, 2, 0, 'hold'], ['infantry', 4, 6], ['infantry', 9, 6], ['infantry', 9, 5]],
  size: [7, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [4, 8]], choose: MIN,
  win: 'lindunChief',
  turns: [
    [1, [], M(null, '남은 적이 흥화로 달아나자 급히 쫓아, 밤 사경에 적의 울타리에 닿았다. 잇달아 예순 진영을 깨뜨렸다.'), G('다리는 하나다. 첫 진영이 비명을 지르기 전에 둘째 진영에 닿아야 한다.')],
    [4, [come('infantry-3', 'infantry-4', 'infantry-5')], X('lindunChief', '어느 진영이 당한 것이냐? 다섯째? 열째? …왜 불빛이 이쪽으로 오느냐!')],
    [7, [startle('wokou'), weaken(0.86, 'lindunChief')], X('hushouren', '쉰아홉… 예순! 장군, 더 셀 진영이 없습니다!')],
  ],
});

// 돌아오는 길에 복청의 동영오에서 새로 내린 왜구를 만났다.
export const dongyingBay = fight('동영오에 닿은 배', 'wokou', `
  rrrrrrrrrrr.
  rrrr.rrr....
  rrr.......f.
  rr..........
  r...........
  ..f.........
  ............
  .......f....
  ....f.......
  mm........mm`, {
  me: [['qijiguang', 9, 7]],
  foe: [['dongyingChief', 4, 2, 1], ['infantry', 5, 3], ['infantry', 3, 4], ['archer', 4, 3], ['archer', 8, 1], ['spear', 5, 5], ['musket', 6, 3], ['infantry', 7, 2], ['spear', 3, 6]],
  size: [6, 7], spots: [[10, 7], [9, 6], [10, 6], [8, 7], [9, 8], [8, 8]], choose: MIN,
  win: 'dongyingChief', bonus: 9,
  turns: [
    [1, [], J(null, '척계광이 군사를 이끌고 절강으로 돌아가다가, 복청의 동영오에서 뭍에 오르는 왜구를 만났다. 군사를 휘몰아 쳤다.'), G('지친 것은 안다. 저쪽은 뱃멀미를 한다. 우리가 조금 덜 지쳤다.')],
    [4, [come('archer-1', 'musket-1')], X('dongyingChief', '먼저 온 배들이 그랬다. 여기는 비어 있다고. 누가 그런 소리를 했느냐!')],
    [7, [startle('wokou'), weaken(0.86, 'dongyingChief')], B('명사 유현 열전')(null, '유현도 여러 번 적을 깨뜨려, 복건에 오래 머물던 도적은 거의 다 없어졌다.')],
  ],
});
