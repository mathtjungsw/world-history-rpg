import { EIGHT, G, S, WEI, X, by, come, fight, startle, weaken } from './kit.js';

// 기원전 123년 봄. 외삼촌 위청을 따라 처음 싸움터에 나갔다.
export const dingxiang = fight('외삼촌의 군대', `
  mmm......mmm
  mm........mm
  ............
  ...f.....f..
  ............
  ............
  ..f....f....
  ............
  mm........mm
  mmm......mmm`, {
  us: '한나라', me: [['huoqubing', 2, 5], ['weiqing', 1, 4]],
  foe: [['dingxiangKing', 10, 5, 1, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 9, 4, 0, 'guard'], ['infantry', 9, 6, 0, 'guard']],
  size: [5, 7], spots: [[2, 4], [2, 6], [1, 5], [3, 5], [1, 6]], choose: WEI,
  win: 'dingxiangKing', bonus: 10,
  turns: [
    [1, [], S(null, '이듬해 봄, 대장군 위청이 정양에서 나갔다. 여섯 장군이 모두 대장군에게 딸렸다.'), by('weiqing')('거병아, 오늘은 내 깃발이 보이는 곳에서만 달려라. 활 쏘는 기병은 먼저 쫓아가면 지고, 이쪽으로 끌어들이면 이긴다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('dingxiangKing', '한나라 놈들은 수레를 끌고 다닌다. 뒤로 돌아가 굶겨라!')],
    [6, [startle('hunnu'), weaken(0.86, 'dingxiangKing')], S(null, '적의 머리 수천을 베고 돌아왔다.')],
  ],
});

// 기원전 123년 여름. 팔백 기병만 데리고 대군을 수백 리 앞질렀다.
export const eightHundred = fight('팔백 기병', `
  mm....f......
  m......ccc...
  .......c.....
  .......ccc...
  .............
  ..f..........
  .........ccc.
  ...........c.
  m........ccc.
  mm...f.......`, {
  theme: 'night', me: [['huoqubing', 0, 5]],
  foe: [['chanXiongnu', 9, 2, 1, 'hold'], ['luogubi', 10, 7, 1, 'hold'], ['infantry', 6, 2, 0, 'guard'], ['infantry', 8, 7, 0, 'guard'], ['archer', 7, 1, 0, 'hold'], ['archer', 9, 8, 0, 'hold'], ['cavalry', 11, 4], ['cavalry', 12, 5], ['horsearcher', 12, 1]],
  size: [5, 7], spots: [[0, 4], [1, 4], [1, 5], [0, 6], [1, 6], [2, 4]], choose: EIGHT,
  win: 'chanXiongnu luogubi',
  turns: [
    [1, [], S(null, '날랜 기병 팔백과 함께 곧장 대군을 버려두고 수백 리를 달려 이로운 곳으로 나아갔다.'), G('천막이 두 무리다. 불빛이 작은 쪽부터. 소리는 내지 마라.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('luogubi', '한나라 군대는 남쪽 수백 리 밖에 있다. 저것들은 대체 어디서 솟았느냐?')],
    [7, [startle('hunnu'), weaken(0.86, 'chanXiongnu', 'luogubi')], S('hanwudi', '표요교위 거병이 벤 머리와 사로잡은 이가 이천스물여덟이다. 상국과 당호를 얻고, 단우의 할아버지뻘인 적약후 산을 베고, 작은아버지 나고비를 사로잡았다.')],
  ],
});
