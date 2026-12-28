import { C, G, I, RIVER, S, SOUTH, T, W, X, come, fight, startle, weaken } from './kit.js';

// 450~451년. 여남에서 회수까지, 송나라와 싸운 두 겨울 사이

// 450년 2~4월. 마흔이틀 버틴 천 명의 성
export const xuanhu = fight('벽 뒤의 벽', 'beifu', `
  .............
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .c.ccc.ccc.c.
  .c.........c.
  .ccccc.ccccc.
  .............
  .............
  .f.........f.
  .............
  .............`, {
  me: [['tuobatao', 6, 9], ['yuanheTW', 5, 9]],
  foe: [['chenxianTW', 6, 4, 3, 'guard'], ['spear', 6, 6, 0, 'guard'], ['spear', 5, 7], ['spear', 7, 7], ['archer', 3, 5, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 5, 5], ['infantry', 7, 5], ['infantry', 6, 3]],
  size: [6, 8], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: SOUTH,
  name: '송나라', win: { reach: [[5, 5], [6, 5], [7, 5], [4, 5], [8, 5]], to: '무너진 남쪽 성벽 안' },
  turns: [
    [1, [], S(null, '현호성 안에는 싸울 사람이 천 명도 되지 않았다. 진헌이 바깥 성에 올라 몸소 지휘했다.'), X('yuanheTW', '천 명이 지키는 성치고는 화살이 너무 많이 옵니다.'), G('저 벽을 열어라. 안이 어떻게 생겼는지 보자.')],
    [3, [come('spear-2', 'spear-3')], S(null, '높은 누각을 세워 성을 내려다보며 쏘니 화살이 비처럼 떨어졌다. 성안 사람들은 화살을 피하며 버텼다.'), X('chenxianTW', '문짝을 뜯어 머리에 이고 다녀라! 물은 길어야 할 것 아니냐!')],
    [6, [weaken(0.86, 'spear-1', 'infantry-1', 'infantry-2')], S(null, '충차가 남쪽 성벽을 무너뜨렸다. 진헌은 그 안쪽에 새 성벽을 쌓고 울타리를 세워 메웠다.'), X('yuanheTW', '폐하, 벽 뒤에 벽이 또 있습니다!')],
  ],
});

// 450년 10월 을축일 밤. 북소리에 떠난 군대
export const huatai = fight('황하의 북소리', 'beifu', `
  .cccccccccc..
  .c........c..
  .cccccccccc..
  .............
  ..f.......f..
  .............
  .............
  ...n..n..n...
  sssssssssssss
  sssssssssssss
  ...n..n..n...
  .............`, {
  me: [['tuobatao', 6, 7], ['changsunzhenTW', 9, 7]],
  foe: [['xuanmoTW', 6, 4, 3, 'guard'], ['huzhiTW', 2, 5, 2], ['infantry', 4, 4], ['infantry', 8, 4], ['spear', 5, 5], ['spear', 7, 5], ['archer', 4, 3], ['archer', 8, 3], ['archer', 6, 3, 0, 'hold'], ['cavalry', 10, 5], ['infantry', 3, 6], ['spear', 10, 4]],
  size: [6, 8], spots: [[5, 7], [7, 7], [4, 7], [8, 7], [3, 7], [10, 7]], choose: SOUTH,
  name: '송나라', win: 'xuanmoTW', theme: 'night',
  turns: [
    [1, [], W(null, '왕현모가 활대를 여러 달 에워쌌으나 떨어뜨리지 못했다. 10월 을축일, 황제가 황하를 건넜다.'), X('changsunzhenTW', '저쪽은 배를 뭍에 매어 두고 불도 안 껐습니다.'), G('북을 있는 대로 쳐라. 우리가 몇인지 저들이 세게 하자.')],
    [3, [startle('beifu'), come('cavalry-1', 'spear-1', 'spear-2')], T(null, '북소리가 하늘과 땅을 울렸다. 왕현모는 두려워 달아나려 했다.'), X('xuanmoTW', '수레로 진을 두르라던 게 누구였지? …아니다, 이제 늦었다.')],
    [6, [weaken(0.84, 'xuanmoTW', 'infantry-1', 'infantry-2')], T(null, '위나라는 빼앗은 배를 쇠사슬 세 겹으로 묶어 원호지의 퇴로를 막았다. 원호지는 쇠사슬에 닿을 때마다 긴 도끼로 끊으며 내려갔다.'), X('huzhiTW', '도끼를 다오! 사슬 하나에 한 사람씩 붙어라!')],
  ],
});

// 451년 1~2월. 회수 가의 서른 날
export const xuyi = fight('답장이 온 성', 'beifu', `
  .............
  sssssssssBsss
  .............
  .cccccc....mm
  .c....c...mmm
  .c....c....mm
  .c....c......
  .cc.ccc......
  .............
  .............
  .............`, {
  me: [['tuobatao', 2, 10], ['lixiaoboTW', 3, 10]],
  foe: [['zangzhiTW', 3, 4, 3, 'guard'], ['shenpuTW', 4, 5, 2, 'guard'], ['spear', 3, 7, 0, 'guard'], ['spear', 2, 8], ['infantry', 4, 8], ['archer', 2, 5, 0, 'hold'], ['archer', 5, 5, 0, 'hold'], ['infantry', 8, 6], ['spear', 9, 4], ['archer', 8, 3], ['spear', 9, 2], ['infantry', 10, 6]],
  size: [6, 8], spots: [[1, 10], [4, 10], [5, 10], [1, 9], [5, 9], [6, 10]], choose: SOUTH,
  name: '송나라', win: { reach: [[9, 0], [9, 1]], to: '군산 앞의 뜬다리' },
  turns: [
    [1, [], T(null, '황제는 돌아가는 길에 우이를 에워쌌다. 긴 울타리를 하룻밤에 잇고 동쪽 산의 흙과 돌로 해자를 메웠다. 군산 앞에 뜬다리를 놓아 물길과 뭍길을 끊었다.'), X('lixiaoboTW', '술을 달라 청하셨지요. 답이… 술이 아닌 것 같습니다.'), G('뚜껑을 닫아라. 다리부터 놓는다.')],
    [3, [come('spear-2', 'infantry-1')], X('zangzhiTW', '봉한 그릇은 잘 받았소? 모자라면 더 있소!')],
    [5, [weaken(0.88, 'spear-3', 'infantry-2', 'infantry-3')], T(null, '갈고리 수레로 성의 누각을 걸자, 성안에서 수백 명이 밧줄을 걸고 소리치며 당겼다. 수레는 물러날 수가 없었다.'), X('shenpuTW', '당겨라! 저 수레는 이제 우리 것이다!')],
    [8, [], X('lixiaoboTW', '폐하, 남쪽 배가 바다에서 회수로 들어온다는 말이 있습니다. 군중에 병도 돕니다.')],
  ],
});
