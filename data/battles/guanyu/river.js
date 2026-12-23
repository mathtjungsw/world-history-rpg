import { N, S, X, come, fight, weaken } from '../liubei/kit.js';

// 208년. 한진에서 유비를 만나고, 화용도의 길목을 지켰다. 배를 이끌고 한진에서 만난 일은 『삼국지』에, 조조와 마주친 두 싸움은 『삼국지연의』에 있다.

// 한진. 장판에서 쫓긴 유비가 나루에 이르렀다.
export const hanjinShips = fight('한진에 닿은 배', 'wei', `
  sss.......fff
  sss........ff
  ss...f......f
  ss...........
  ss...........
  ss...........
  ss...........
  ss...f......f
  sss........ff
  sss.......fff`, {
  me: [['guanyu', 3, 4]],
  foe: [['caochun', 9, 4, 4], ['wenpin', 10, 6, 3], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 8, 1], ['cavalry', 8, 8], ['horsearcher', 10, 3], ['spear', 9, 5]],
  names: { cavalry: '호표기', horsearcher: '조조군 궁기병' },
  size: [5, 6], spots: [[3, 5], [2, 4], [2, 5], [3, 3], [3, 6]], choose: 'liuqi zhaoyun zhangfei zhugeliang chendao liufeng jianyong',
  win: 'caochun wenpin', bonus: 10,
  turns: [
    [1, [], S('관우전')(null, '유비는 번성에서 남쪽으로 건너며, 따로 관우에게 배 수백 척을 주어 강릉에서 만나게 했다. 유비가 당양에서 쫓겨 한진으로 비켜 나왔을 때, 마침 관우의 배와 만났다.')],
    [3, [], N(42)('guanyu', '내가 여기서 기다린 지 오래다!')],
    [6, [weaken(0.9, 'caochun', 'wenpin')], N(42)('caocao', '또 제갈량의 꾀에 걸렸구나! 물러나라!')],
  ],
});

// 화용도. 연의에서는 관우가 군령장을 쓰고 이 길목을 지켰다.
export const huarongBlade = fight('화용도의 길목', 'wei', `
  mmmmm...mmmmm
  mmmm.....mmmm
  mmf.......fmm
  mm.........mm
  mm.mm...mm.mm
  mf..m...m..fm
  mm.........mm
  mmf..m.m..fmm
  mm...m.m...mm
  mmm.......mmm
  mmmf.....fmmm
  mmmmm...mmmmm`, {
  theme: 'night', me: [['guanyu', 6, 2]],
  foe: [['caocao', 6, 9, 4, 'hold'], ['zhangliao', 6, 7, 3], ['xuchu', 4, 6, 4], ['xuhuang', 8, 6, 3], ['cavalry', 5, 9], ['cavalry', 7, 9], ['spear', 6, 6], ['archer', 6, 10]],
  names: { cavalry: '지친 기병', spear: '진흙투성이 창병', archer: '활을 든 패잔병' },
  size: [4, 5], spots: [[5, 2], [7, 2], [5, 1], [7, 1]], choose: 'guanping zhoucang liaohua chendao mifang',
  win: { hold: 8 },
  turns: [
    [1, [], N(50)(null, '조조가 채찍을 들고 웃었다. “여기에 군사 한 떼만 숨겨 두었어도 우리는 꼼짝없이 잡혔을 것이다.” 말이 끝나기 전에 포성이 울리고, 큰 칼을 든 5백 명이 길 양쪽에 늘어섰다.')],
    [4, [weaken(0.9, 'zhangliao', 'xuchu', 'xuhuang')], N(50)('caocao', '이렇게 된 바에는 죽기로 싸울 수밖에!'), X('zhangliao', '사람은 겁내지 않아도 말이 더 걷지 못합니다.')],
    [8, [come('caocao')], N(50)('caocao', '(말 위에서 몸을 굽히며) 장군, 그동안 별고 없으셨소?')],
  ],
});
