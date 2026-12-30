import { D, F, G, K, RHINE, V, X, YOUNG, come, fight, startle, weaken } from './kit.js';

// 486~496년. 솜강에서 라인강까지, 세례 받기 전의 싸움

// 486년. 싸움터를 정하자고 한 스무 살의 왕과 ‘로마 사람들의 왕’ 시아그리우스
export const soissons = fight('수아송의 약속한 들판', 'syagrius', `
  .f.........f.
  ......f......
  .............
  ..f.......f..
  .............
  .....f.......
  rrrrr..rrrrrr
  .............
  f.........f..
  .............
  ...f.........`, {
  me: [['clovis', 6, 10], ['ragnacharCL', 8, 9]],
  foe: [['syagriusCL', 6, 1, 2, 'hold'], ['romanCL', 6, 3, 1], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 4, 4], ['infantry', 9, 4], ['cavalry', 1, 3], ['cavalry', 11, 3]],
  size: [4, 6], spots: [[4, 9], [5, 9], [6, 9], [7, 9], [5, 10], [7, 10]], choose: YOUNG,
  win: 'syagriusCL romanCL',
  turns: [
    [1, [], F(null, '클로비스는 친척 라그나카르와 함께 와서 싸울 들판을 준비하라고 요구했다. 시아그리우스는 미루지도 겁내지도 않았다.'), X('ragnacharCL', '저 언덕을 봐라. 카라리크가 군대를 끌고 와서는 서 있기만 한다. 구경하러 왔나?'), G('이긴 쪽에 인사하려는 거겠지. 오늘 일은 기억해 둔다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('romanCL', '줄을 맞춰라! 저쪽은 줄이 없다. 줄이 없는 쪽이 진다고 책에 있다!')],
    [7, [weaken(0.86, 'syagriusCL', 'romanCL')], X('syagriusCL', '책이 틀렸군. …툴루즈로 가는 길이 어느 쪽이냐?')],
  ],
});

// 486~487년 무렵으로 보거나 500년 앞뒤로 늦춰 보는 베르됭 포위
export const verdun = fight('뫼즈강의 베르됭', 'syagrius', `
  .f..sss......
  ....sss...f..
  .ccccccccc...
  .c.......c...
  .c.......c.f.
  .c.......c...
  .cccc.cccc...
  .............
  ..f......f...
  .............
  ....f........
  .............`, {
  name: '베르됭',
  me: [['clovis', 6, 10], ['wakoCL', 5, 9]],
  foe: [['wallCL', 5, 3, 2, 'hold'], ['gateCL', 5, 6, 1], ['archer', 3, 5, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['spear', 4, 5], ['spear', 6, 5], ['infantry', 11, 5], ['infantry', 3, 7], ['infantry', 8, 7]],
  size: [4, 5], spots: [[4, 9], [6, 9], [7, 9], [5, 10], [7, 10]], choose: YOUNG,
  win: 'gateCL wallCL',
  turns: [
    [1, [], V(null, '프랑크 군대가 성을 빙 둘러 울타리를 치고, 충차로 벽을 두드리기 시작했다. 화살이 비처럼 날았다.'), D(null, '이 이야기는 뒷날 쓴 성인의 전기에만 나온다. 싸운 해도 487년 무렵과 500년 앞뒤로 갈린다.'), X('wakoCL', '이 통나무는 제 도끼로 벴습니다. 벽도 도끼로 될 줄 알았는데 안 되더군요.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('gateCL', '밖에 있는 사람들을 들여라! 문은 내가 붙들고 있겠다!')],
    [7, [weaken(0.84, 'wallCL', 'gateCL')], V(null, '성이 에워싸인 동안 앓던 주교가 숨을 거두었다. 성안 사람들의 마음이 흔들렸다.')],
  ],
});

// 491년 무렵. 그레고리우스가 한 줄로 적은 튀링겐 싸움
export const thuringia = fight('어머니가 떠나온 이름', 'thoring', `
  mm.f..f...f.m
  m..........f.
  ..f...f......
  f.........f..
  ....f...f....
  .f...........
  ......f....f.
  sss.rrr.sssss
  .............
  ..f.......f..
  .............`, {
  me: [['clovis', 5, 9], ['leudoCL', 6, 8]],
  foe: [['thoringCL', 6, 1, 2, 'hold'], ['forestCL', 5, 3, 1], ['spear', 4, 5, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 3, 3], ['archer', 8, 3], ['infantry', 7, 4], ['cavalry', 2, 4], ['cavalry', 10, 4], ['horsearcher', 9, 2]],
  size: [4, 5], spots: [[4, 9], [6, 9], [7, 9], [5, 10], [7, 8]], choose: YOUNG,
  win: 'thoringCL forestCL',
  turns: [
    [1, [], F(null, '재위 열 해째에 그는 튀링겐 사람들에게 전쟁을 걸어 다스림 아래 두었다.'), K(null, '기록은 이 한 줄이 전부다. 큰 튀링겐 왕국이 아니라 라인강 서쪽 통그르 언저리에 살던 이웃이었으리라고 본다.'), X('leudoCL', '배는 묶어 뒀습니다. 이 여울은 제가 아이 때 건너던 데입니다. 가운데만 밟으십시오.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('forestCL', '숲이 우리 성벽이다. 나무 하나마다 하나씩 서라!')],
    [7, [weaken(0.86, 'thoringCL', 'forestCL')], X('thoringCL', '바시나의 아들이라고? …그 이름을 아는 자가 왜 칼을 들고 왔나.'), G('어머니 이야기는 이긴 다음에 듣겠소.')],
  ],
});

// 496년으로 적힌 알라만 싸움. 장소는 전하지 않는다
export const alamanni = fight('이름 없는 들의 기도', 'alaman', `
  ....f...f....
  .f.........f.
  .............
  ...f.....f...
  .............
  f.....f.....f
  .............
  ..f.......f..
  .............
  .....f.......
  .f.........f.
  .............`, {
  me: [['clovis', 6, 10], ['aurelianCL', 5, 11]],
  foe: [['alamankingCL', 6, 1, 2, 'hold'], ['wedgeCL', 6, 3, 1], ['dukeCL', 3, 4, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 6, 4], ['spear', 4, 5], ['spear', 8, 5], ['cavalry', 1, 6], ['cavalry', 11, 6], ['archer', 5, 2], ['archer', 7, 2]],
  size: [5, 6], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [6, 11], [7, 11]], choose: RHINE,
  win: 'alamankingCL',
  turns: [
    [1, [], F(null, '두 군대가 거세게 맞붙어 많은 사람이 죽었다. 클로비스의 군대가 무너지기 시작했다.'), D(null, '흔히 톨비아크 싸움이라 하지만 그레고리우스는 장소를 적지 않았다. 그 이름은 쾰른의 왕이 다리를 다친 대목에 나온다. 두 싸움이 같았는지는 의견이 갈린다.'), X('aurelianCL', '전하, 왼쪽이 밀립니다! 오른쪽은… 오른쪽은 어디 갔습니까?')],
    [3, [startle('merovi'), come('wedgeCL', 'infantry-1', 'infantry-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], F('clovis', '클로틸드가 살아 계신 하느님의 아들이라 하는 예수 그리스도여, 저를 도와주신다면 믿고 세례를 받겠습니다. 저의 신들을 불렀으나 멀리 있습니다.')],
    [6, [weaken(0.82, 'alamankingCL', 'wedgeCL', 'dukeCL')], X('dukeCL', '저들이 왜 다시 일어서지? 방금까지 등을 보였는데!'), X('aurelianCL', '줄이 다시 섰습니다. 지금입니다!')],
  ],
});
