import { D, G, S, X, come, fight, sail, startle, weaken } from './kit.js';

// 1780년과 1783년. 스물한 살의 함장이 니카라과의 밀림에서, 스물네 살의 함장이 카리브해의 섬에서 싸웠다.

// 1780년 4월 9일. 산후안강의 산바르톨로메섬
export const sanBartolome = fight('맨발로 뛰어오른 포대', 'spain', `
  ffffrrrrrrffff
  fff.rrrrrrr.ff
  ff...rrrrr...f
  f....rr..c.c.f
  f...rr...c...f
  f...rr...c...f
  f....rr..c.c.f
  ff...rrrrr...f
  fff.rrrrrrr.ff
  ffffrrrrrrffff`, {
  bonus: 9, ours: '산후안 원정대',
  me: [['nelson', 3, 4], ['despardE', 3, 5]],
  foe: [['bartoloCaptain', 11, 4, 3, 'guard'], ['cannon', 9, 3, 0, 'guard', '회전포'], ['cannon', 9, 6, 0, 'guard', '회전포'], ['musket', 9, 4, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['infantry', 8, 3, 0, undefined, '에스파냐 보병'], ['infantry', 8, 6, 0, undefined, '에스파냐 보병']],
  size: [3, 4], spots: [[2, 4], [2, 5], [3, 3]], choose: 'polsonJ dancerT lawrieJ mounseyJ',
  win: 'bartoloCaptain',
  turns: [
    [1, [], S(null, '1780년 4월 9일. 산후안강의 물살 센 곳에 작은 섬이 있고, 반달 모양 포대에 회전포 아홉이나 열 문이 놓여 있었다. 강을 오르려면 여기부터 지나야 했다.'), G('nelson')('강에서 오래 머뭇거리면 포에 맞습니다. 한 번에 건너서 옆구리로 붙읍시다. 데스파드 대위, 왼쪽을 부탁하오!')],
    [3, [], S(null, '뛰어내린 곳이 진흙이라 넬슨의 신발이 박혀 빠지지 않았다. 그는 맨발로 나아갔다. 뒷날 그는 이 일을 “포대에 뱃전을 넘듯 올라탔다”고 말했다.')],
    [5, [weaken(0.9, 'cannon-1', 'cannon-2')], X('nelson', '배에 오르나 포대에 오르나 다를 것 없다! 난간만 넘으면 우리 것이다!')],
  ],
});

// 1780년 4월 11일부터 29일까지. 산후안 요새
export const castleSanJuan = fight('밀림 속의 산후안 요새', 'spain', `
  ffffffffffffff
  fff.fccccccf.f
  ff...c....c..f
  f....c....c..r
  ff.......cc.rr
  f....c....c.rr
  ff...cccccc.rr
  f.f........rrr
  ...f..f...rrrr
  f.......rrrrrr`, {
  ours: '산후안 원정대',
  me: [['nelson', 2, 5], ['despardE', 2, 7]],
  foe: [['ayssaJ', 8, 3, 4, 'guard'], ['cannon', 5, 2, 0, 'guard'], ['cannon', 5, 5, 0, 'guard'], ['musket', 5, 3, 0, 'guard'], ['musket', 7, 6, 0, 'guard'], ['infantry', 6, 4, 0, undefined, '에스파냐 보병'], ['infantry', 7, 4, 0, undefined, '에스파냐 보병'], ['musket', 9, 4, 0, 'guard']],
  size: [3, 4], spots: [[1, 5], [2, 3], [3, 7], [1, 7]], choose: 'polsonJ dancerT lawrieJ mounseyJ',
  win: 'ayssaJ', bonus: 11,
  turns: [
    [1, [], X(null, '4월 11일, 요새 앞에 닿았다. 넬슨은 비가 오기 전에 바로 들이치자고 했지만, 원정대는 땅을 파고 포를 놓는 쪽을 골랐다. 그 사이 열병이 먼저 왔다.'), G('nelson')('포는 데스파드 대위와 내가 겨누겠소. 성벽의 포부터 하나씩 잠재우고, 그다음에 문으로 갑시다.')],
    [4, [weaken(0.88, 'cannon-1', 'cannon-2')], X(null, '쏘는 포마다 겨눈 이는 넬슨 아니면 데스파드였다고, 함께 간 군의관 댄서가 적었다.')],
    [7, [startle('spain')], X('ayssaJ', '우물이 말랐다. 강은 바로 저 아래인데, 한 모금도 길어 올 수가 없구나.')],
  ],
});

// 1783년 3월 8일. 터크스섬
export const turksIsland = sail('터크스섬의 숨은 포대', 'france', `
  ssssssssssssss
  sssssssssssmms
  ssssssssss.f.m
  sssssssss....m
  sssssssss.c..f
  sssssssss....m
  ssssssssss.f.m
  sssssssssss.ms
  ssssssssssssss`, {
  ship: 'frigate', ships: { nelson: 'frigate' }, ashore: 'cannon-1 cannon-2 cannon-3 turksCaptain musket-1 musket-2',
  me: [['nelson', 2, 4], ['hintonM', 4, 3]],
  foe: [['turksCaptain', 10, 4, 3, 'guard'], ['cannon', 9, 3, 0, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['musket', 10, 3, 0, 'guard'], ['musket', 10, 5, 0, 'guard'], ['frigate', 8, 1, 0], ['frigate', 8, 7, 0], ['frigate', 7, 4, 0]],
  size: [3, 4], spots: [[3, 5], [2, 3], [2, 5]], choose: 'dixonC kingJ cunninghamC',
  win: { hold: 7 }, bonus: 0,
  turns: [
    [1, [], D(null, '1783년 3월. 프랑스군 백오십 명이 터크스섬을 빼앗았다. 앨버말호의 넬슨은 지나가던 배 몇 척을 모아 섬으로 갔다. 항복하라는 말에 프랑스 대장은 스스로 지키겠다고 답했다.'), G('nelson')('딕슨이 군사를 데리고 저편에 내렸소. 우리는 마을 앞에서 저들의 눈을 붙들어 둡시다. 무리해서 다가가지는 마시오.')],
    [3, [come('frigate-1')], D('nelson', '포대가 있을 줄은 몰랐다. 대포 셋이 한꺼번에 불을 뿜는 것을 보고 몹시 놀랐다.')],
    [6, [], D('nelson', '언덕 옆에도 대포가 있고 자리도 단단하다. 이 군사로는 더 해 볼 수 있는 것이 없겠다.')],
  ],
});
