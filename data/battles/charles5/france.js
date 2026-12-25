import { A, FRANCE, G, LAST, S, X, come, fight, startle, weaken } from './kit.js';

// 1543년 클레베와 란드르시, 1544년 생디지에, 1552년 메스, 1554년 랑티. 서쪽 이웃과의 싸움

// 8월 24일. 세 시간 반의 맹공. 요새의 대장은 무너진 지붕에 깔렸다.
export const duren = fight('뒤렌의 흙벽', 'cleves', `
  f..rrrrrrr..f
  .rrr.....rrr.
  .r.cc.c.cc.r.
  rr.c.....c.rr
  r..c..c..c..r
  rr.cc...cc.rr
  .r....c....r.
  .rrr.....rrr.
  ...rr...rr...
  .f.........f.
  .............
  ff.........ff`, {
  me: [['charles5', 6, 10], ['gonzagaC5', 5, 9]],
  foe: [['vlattenC5', 6, 4, 5, 'hold'], ['powderC5', 5, 3, 2, 'hold'], ['musket', 4, 5, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['infantry', 6, 6], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 6, 7], ['cannon', 7, 3, 0, 'hold'], ['spear', 7, 7]],
  size: [6, 8], spots: [[6, 9], [7, 9], [4, 9], [8, 9], [5, 10], [7, 10], [4, 10], [8, 10]], choose: FRANCE,
  win: 'vlattenC5',
  turns: [
    [1, [], S(null, '1543년 8월 24일, 뒤렌. 항복하라는 말에 수비대는 비웃었다. 성벽은 창 한 자루 높이의 흙벽이었고, 한 사람씩만 오를 수 있었다.'), G('대포가 뜨거워져 쉬는 참이다. 흙벽에 오르는 사람은 뒷사람 손부터 잡아 주어라.')],
    [3, [come('spear-1', 'infantry-1', 'infantry-2')], S(null, '기수 넷이 벽에 갇히자, 살아 돌아갈 생각은 않고 깃발만은 밖으로 던져 빼앗기지 말자고 서로 다짐했다.'), X('vlattenC5', '황제는 알제 바다에서 빠져 죽었다! 저건 깃발만 든 유령이다!')],
    [6, [weaken(0.84, 'vlattenC5'), startle('cleves')], S(null, '곤사가가 대장이 선 높은 집을 겨누게 했다. 지붕이 무너져 내리고, 다섯 번째 돌격에 흙벽이 뚫렸다.')],
  ],
});

// 11월. 프랑수아 1세가 들판의 진영에서 나오지 않아 네 시간을 마주 섰다.
export const landrecies = fight('란드르시 앞의 네 시간', 'lily', `
  ff.ccc..f..ff
  f..c.c......f
  ....c....f...
  .f.........f.
  .............
  ...m.....m...
  .mm.......mm.
  .............
  .f...........
  ........f....
  f...........f`, {
  me: [['charles5', 6, 9], ['quijadaC5', 6, 8]],
  foe: [['annebautC5', 6, 3, 4], ['dauphinC5', 9, 3, 3], ['lalandeC5', 4, 1, 2, 'hold'], ['cavalry', 4, 4], ['cavalry', 8, 4], ['musket', 5, 3], ['musket', 7, 3], ['spear', 6, 4], ['cavalry', 10, 5], ['cannon', 5, 2, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 9], [7, 9], [4, 9], [8, 8], [4, 8], [6, 10]], choose: FRANCE,
  win: 'annebautC5 dauphinC5',
  turns: [
    [1, [], S(null, '1543년 11월, 통풍을 앓던 황제가 투구만 벗은 채 말을 타고 나왔다. 나라마다 그 나라말로 병사들을 북돋웠다. “내 말이 쓰러지고 키하다가 든 깃발이 쓰러지거든, 나보다 깃발을 먼저 일으켜라.”'), G('저쪽 왕이 세상 끝까지 나를 쫓겠다고 했단다. 세상 끝이 여기니 이제 오라고 해라.')],
    [3, [come('cavalry-1', 'cavalry-2')], S(null, '황제는 한낮부터 네 시간을 말 위에서 기다렸다. 왕은 진영에서 나오지 않고 기병만 내보내 다투었다.'), X('quijadaC5', '폐하, 이 깃발 말입니다. 네 시간째 들고 있으니 제가 먼저 쓰러질 것 같습니다.')],
    [6, [come('dauphinC5', 'cavalry-3', 'spear-1'), weaken(0.88, 'annebautC5')], X('dauphinC5', '아버님은 쉬십시오. 숲가의 말들은 제가 맡겠습니다!')],
    [8, [startle('lily')], S(null, '그날 밤 프랑스군은 연기를 피워 놓고 말의 방울까지 떼어 낸 채 조용히 떠났다.')],
  ],
});

// 7월. 마른강의 작은 요새가 한 달 넘게 버텼다.
export const saintDizier = fight('생디지에의 성벽', 'lily', `
  f..........rr
  ..ccccccc.rr.
  ..c.....c.r..
  ..c..c..c.rr.
  ..cc...cc..r.
  ....c.c....rr
  .rr.....rr..r
  ...rr.rr.....
  .f.........f.
  .............
  ..f.......f..`, {
  me: [['charles5', 6, 10], ['bravoC5', 5, 8], ['sandeC5', 7, 9]],
  foe: [['sancerreC5', 5, 2, 5, 'guard'], ['lalandeC5', 6, 5, 4, 'guard'], ['musket', 4, 5, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['cannon', 3, 2, 0, 'hold'], ['cannon', 7, 2, 0, 'hold'], ['spear', 5, 5], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 7, 5]],
  size: [6, 8], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [6, 9], [8, 9], [4, 9], [3, 9]], choose: FRANCE,
  win: 'sancerreC5 lalandeC5',
  turns: [
    [1, [], S(null, '1544년 7월, 생디지에. 브라보의 부대가 숨은 참호는 가림 가지를 걷어 낸 탓에 훤히 드러났다. 서른 명이 쓰러지자 브라보는 물러서느니 앞으로 가는 쪽을 골랐다.'), G('아무도 부르지 않았는데 돌격이 시작됐다. 꾸짖는 건 살아 돌아온 다음에 하겠다. 어서 따라가라!')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1')], S('bravoC5', '산티아고, 돌격하라!'), X('lalandeC5', '란드르시에서도 못 들어온 사람들이 왔구나. 문패만 바꿔 달았더니 또 속네!')],
    [6, [weaken(0.86, 'lalandeC5', 'sancerreC5')], S(null, '말에서 내린 기사 팔백 명이 성벽에 붙고, 독일 군사가 뒤를 이어 두 시간을 싸웠다. 그래도 요새는 버텼다.')],
    [8, [startle('lily')], S(null, '도우러 오던 군대가 비트리에서 흩어지고 나서야 상세르는 문을 열기로 했다. 프랑스 책은 가짜 편지에 속았다고 적었다.')],
  ],
});

// 1552년 겨울. 메스의 수비대가 틈만 나면 쳐 나왔다.
export const metzSnow = fight('메스의 눈밭', 'lily', `
  rr.ccccccc.rr
  r..c.....c..r
  rr.c..c..c.rr
  .r.ccc.ccc.r.
  .rr.......rr.
  ..rr.....rr..
  .............
  .f...f.....f.
  .............
  ...f.....f...
  ff.........ff`, {
  me: [['charles5', 6, 9], ['albaC5', 5, 8], ['manriqueC5', 7, 9]],
  foe: [['guiseC5', 6, 2, 6, 'guard'], ['strozziC5', 7, 4, 4], ['musket', 4, 3, 0, 'guard'], ['musket', 8, 3, 0, 'guard'], ['cavalry', 5, 4], ['cavalry', 8, 5], ['cannon', 5, 2, 0, 'hold'], ['spear', 6, 4], ['spear', 4, 5], ['infantry', 6, 5]],
  size: [6, 8], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [4, 9], [8, 9], [7, 8], [6, 10]], choose: LAST,
  theme: 'snow', win: 'strozziC5 guiseC5',
  turns: [
    [1, [], S(null, '1552년 11월, 통풍으로 누워 있던 황제가 메스 앞 진영에 왔다. 대포 소리가 열여덟 마일 밖까지 들렸다. 그러나 성은 버텼고, 겨울이 성을 도왔다.'), G('성벽보다 추위가 먼저 온다. 불 옆에 있는 사람은 자리를 바꿔 주어라. 나와 오는 적은 눈밭에서 맞자.')],
    [3, [come('strozziC5', 'cavalry-1', 'cavalry-2')], X('strozziC5', '피렌체 사람은 눈이 신기해서 매일 나옵니다. 오늘도 구경 왔소!')],
    [6, [come('spear-1', 'infantry-1'), weaken(0.86, 'guiseC5')], S(null, '무너진 성벽 뒤에는 새 벽이 서 있었다. 기즈 공작은 귀족들까지 흙을 나르게 했다.'), X('guiseC5', '벽이 하나 무너지면 둘을 쌓는다. 우리는 손이 시려서라도 일을 해야 하거든.')],
    [8, [startle('lily')], X('manriqueC5', '폐하, 대포는 아직 쏠 수 있습니다. 쏘는 사람이 얼어서 그렇지요.')],
  ],
});

// 1554년 8월. 황제의 마지막 싸움터. 숲이 있는 언덕을 두 번 뺏고 빼앗겼다.
export const renty = fight('랑티의 언덕', 'lily', `
  f....f...f..f
  .............
  ..f.fff......
  ...fffff..f..
  .f.ffmff.....
  ....ffff..f..
  .......f.....
  f...........f
  ..c..........
  .ccc....f....
  ..c........ff`, {
  me: [['charles5', 4, 8], ['savoyC5', 5, 8], ['navarreteC5', 6, 7]],
  foe: [['neversC5', 6, 1, 5], ['guiseC5', 9, 2, 5], ['cavalry', 4, 1], ['cavalry', 8, 2], ['cavalry', 10, 3], ['musket', 5, 3], ['musket', 7, 3], ['spear', 6, 2], ['cannon', 7, 1, 0, 'hold'], ['spear', 9, 4], ['infantry', 3, 2]],
  size: [6, 8], spots: [[5, 9], [6, 8], [7, 8], [4, 9], [6, 9], [5, 7], [7, 9], [8, 8]], choose: LAST,
  win: 'neversC5 guiseC5',
  turns: [
    [1, [], S(null, '1554년 8월, 앙리 2세가 랑티를 에워쌌다. 가마에 실려 온 황제가 성을 구하려고 군대를 바짝 붙였다. 두 군대 사이에는 작은 언덕과 숲이 있었다.'), G('저 언덕이 문이다. 총병이 먼저 숲을 비우고 기병은 그늘에서 기다려라. 나는… 오늘은 앉아서 보겠다.')],
    [3, [come('musket-1', 'musket-2', 'cavalry-1')], S(null, '스페인 총병과 독일 보병이 언덕을 차지하고, 숨어 있던 프랑스 군사를 숲에서 몰아냈다.')],
    [5, [come('cavalry-2', 'cavalry-3', 'guiseC5'), startle('kaiser')], S(null, '이겼다고 줄을 흩뜨린 사이에 프랑스 기병이 되돌아왔다. 이긴 사람들이 진 사람들이 되었다.'), X('guiseC5', '메스의 겨울을 기억하시오? 여름에도 우리는 그 자리에 있소!')],
    [8, [weaken(0.86, 'neversC5', 'guiseC5')], A(null, '두 편 모두 이겼다고 했다. 다만 물러난 쪽은 프랑스였고, 랑티는 그대로 남았다.')],
  ],
});
