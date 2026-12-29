import { G, N, X, YOUNG, come, fight, startle, weaken } from './kit.js';
// 1201년. 로도페의 콘스탄티아와 흑해의 바르나
export const constantia = fight('하루 만에 연 문', 'romaioi', `
  m....f...f....m
  ...............
  ...............
  cccc.ccccc.cccc
  ...............
  ..f.........f..
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  region: 'highland',
  me: [['kaloyan', 7, 8], ['groomKL', 5, 8]],
  foe: [['captainKL', 7, 1, 1, 'guard'], ['keyKL', 9, 2, 1], ['spear', 5, 2], ['archer', 3, 2], ['archer', 11, 2], ['infantry', 6, 4], ['infantry', 9, 4]],
  size: [3, 5], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [8, 9]], choose: YOUNG,
  win: 'keyKL captainKL',
  turns: [
    [1, [], N(null, '요한이 온통 청동으로 번쩍이는 아주 큰 군대를 이끌고 무시아에서 나왔다. 먼저 로도페 둘레에서 이름난 고을 콘스탄티아로 갔다.'), X('keyKL', '문 닫아라! 그런데 열쇠는… 아, 내가 들고 있구나.'), G('저 사람 허둥대네. 서두르지 말고, 저쪽보다 조금만 빨리 갑시다.')],
    [3, [come('infantry-1', 'infantry-2', 'keyKL')], X('groomKL', '전하, 말이 다 신났습니다. 마구간에서 같이 자란 놈들이라 전하만 보면 뜁니다.')],
    [5, [startle('romaioi'), weaken(0.84, 'captainKL', 'keyKL')], N(null, '고을은 아주 쉽게 떨어졌다. 요한은 성벽을 헐고 곧바로 자리를 떴다. 다음은 바닷가의 바르나였다.')],
  ],
});
export const varna = fight('눕히면 다리, 세우면 사다리', 'romaioi', `
  c....c...c....c
  ...............
  ...............
  cccc.ccccc.cccc
  ...............
  dddd..ddd..dddd
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  name: '바르나',
  me: [['kaloyan', 7, 8], ['towerKL', 5, 7]],
  foe: [['varnaKL', 7, 1, 2, 'guard'], ['hiredKL', 9, 2, 2], ['archer', 3, 1], ['archer', 11, 1], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 5, 2], ['infantry', 8, 2]],
  size: [4, 6], spots: [[6, 8], [8, 8], [4, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: YOUNG,
  names: { infantry: '라틴 용병' },
  win: 'hiredKL varnaKL',
  turns: [
    [1, [], N(null, '성안에는 싸움 잘하는 이가 많았고, 라틴 사람들의 부대도 있었다. 요한은 바퀴 달린 네모난 기계를 만들게 했다. 길이는 해자의 너비만 하고 높이는 성벽만 했다.'), X('towerKL', '전하, 이게 눕히면 다리고 세우면 사다리입니다. 세워 두면… 바람에 넘어지고요.'), G('넘어질 때 저쪽으로만 넘어지게 해 주게.')],
    [4, [come('spear-1', 'spear-2', 'hiredKL')], X('hiredKL', '저 궤짝이 걸어온다! 상자가 왜 걸어와!')],
    [6, [startle('romaioi'), weaken(0.84, 'varnaKL', 'hiredKL')], N(null, '기계를 해자 곁에 세우고 넘어뜨리자 양쪽 끝이 걸렸다. 한 기계로 다리와 사다리를 함께 삼은 것이다. 사흘 만에 바르나를 얻었다. 부활절을 하루 앞둔 토요일이었다.')],
  ],
});
