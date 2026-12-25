import { B, G, Q, RIVER, S, X, by, come, fight, startle, weaken } from './kit.js';

// 황하를 건너 한나라의 안읍 동쪽을 빼앗고 간하에 이르렀다.
export const anyiEast = fight('황하를 건너', 'hanguo', `
  ....rrr......
  f...rrr.....f
  ....rrr......
  .............
  .............
  ....rrr......
  ....rrr...ccc
  f...rrr......
  ....rrr...ccc
  ....rrr.....f`, {
  me: [['baiqi', 1, 4]],
  foe: [['anyiKeeper', 11, 7, 4, 'hold'], ['spear', 8, 3], ['spear', 8, 4], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 9, 6], ['infantry', 9, 8], ['cavalry', 10, 1], ['chariot', 9, 4]],
  names: { archer: '한나라 쇠뇌병' },
  size: [5, 7], spots: [[1, 3], [2, 3], [2, 4], [1, 5], [2, 5], [0, 4]], choose: RIVER,
  win: 'anyiKeeper',
  turns: [
    [1, [], S(null, '백기는 황하를 건너 한나라의 안읍 동쪽을 빼앗고 간하에 이르렀다.'), G('배다리는 하나다. 앞이 막히면 뒤가 모두 물 위에 선다. 건너편의 쇠뇌부터 치워라.')],
    [4, [come('cavalry-1', 'infantry-1')], X('anyiKeeper', '이궐이 지난 지 몇 달이나 되었다고 벌써 여기까지 왔단 말이냐.')],
    [7, [startle('hanguo'), weaken(0.86, 'anyiKeeper')], X('baiqi', '물이 마른 내라서 간하라고 부른다더군. 오늘은 여기까지다.')],
  ],
});

// 기원전 292년. 원성을 빼앗았다가 돌려주었다(진본기).
export const yuanWall = fight('빼앗고 돌려준 원성', 'weiguo', `
  mmm.....mmmm
  mm.....ccccc
  m......c...c
  .......c...c
  ...........c
  ...........c
  .......c...c
  m......c...c
  mm.....ccccc
  mmm.....mmmm`, {
  me: [['baiqi', 1, 5]],
  foe: [['yuanKeeper', 10, 4, 5, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 5, 2], ['infantry', 5, 7], ['infantry', 9, 5, 0, 'guard'], ['chariot', 5, 5]],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [1, 3]], choose: RIVER,
  win: 'yuanKeeper',
  turns: [
    [1, [], Q(null, '소양왕 십오년, 대량조 백기가 위나라를 쳐서 원을 빼앗았다가 다시 돌려주었다.'), G('산 사이에 문이 하나뿐인 성이다. 사다리를 옆으로 돌리고, 문 앞에서는 시끄럽게 굴어라.')],
    [4, [come('infantry-3')], X('yuanKeeper', '성벽이 버티는 동안은 우리도 버틴다. 화살을 아껴라!')],
    [7, [startle('weiguo'), weaken(0.86, 'yuanKeeper')], X('baiqi', '빼앗으라는 명도, 돌려주라는 명도 대궐에서 온다. 나는 문을 여는 쪽만 맡았소.')],
  ],
});

// 크고 작은 성 예순하나. 열전은 백기의 공으로, 위세가와 육국연표는 소양왕 십팔년 무렵의 일로 적는다.
export const sixtyTowns = fight('예순한 개의 성', 'weiguo', `
  .....f.....cc
  .cc........cc
  .cc..........
  ......cc.....
  ......cc.....
  .............
  ..........ccc
  ...cc.....c.c
  ...cc........
  f.........ccc`, {
  me: [['baiqi', 0, 5]],
  foe: [['hexiKeeper', 11, 8, 5, 'hold'], ['archer', 7, 3, 0, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 4, 7, 0, 'guard'], ['infantry', 11, 1, 0], ['infantry', 9, 5], ['infantry', 9, 8], ['chariot', 8, 2], ['chariot', 9, 6], ['archer', 11, 6, 0, 'hold']],
  size: [6, 7], spots: [[0, 4], [1, 4], [1, 5], [0, 6], [1, 6], [2, 5]], choose: RIVER,
  win: 'hexiKeeper', bonus: 10,
  turns: [
    [1, [], S(null, '이듬해 백기는 대량조가 되었다. 위나라를 쳐서 크고 작은 성 예순하나를 빼앗았다.'), G('예순하나를 하나씩 두드리면 늙어 죽는다. 큰 성 하나가 꺾이는 것을 나머지가 보게 하자.')],
    [4, [come('infantry-1', 'chariot-1')], X('hexiKeeper', '옆 성에 봉화를 올려라! …왜 아무 데서도 연기가 오르지 않느냐?')],
    [7, [startle('weiguo'), weaken(0.86, 'hexiKeeper')], B('위세가')(null, '진나라가 우리의 성, 크고 작은 것 예순하나를 빼앗았다.')],
  ],
});

// 완. 쇠를 만드는 초나라의 큰 고을.
export const wanForge = fight('쇠를 두드리는 고을', 'chuguo', `
  ff..rr.......
  f...rr..ccccc
  ....rr..c...c
  ........c...c
  ............c
  ............c
  ........c...c
  ....rr..c...c
  f...rr..ccccc
  ff..rr.......`, {
  me: [['baiqi', 1, 5]],
  foe: [['wanKeeper', 11, 4, 5, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['infantry', 7, 2], ['infantry', 7, 7], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['chariot', 6, 4], ['spear', 10, 5, 0, 'guard']],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [3, 4]], choose: RIVER,
  win: 'wanKeeper',
  turns: [
    [1, [], Q(null, '초나라를 쳐서 완을 빼앗았다.'), G('완은 쇠로 이름난 고을이다. 저쪽 창끝은 우리 것보다 단단하니 정면으로 대지 마라.')],
    [4, [come('infantry-1', 'infantry-2')], X('wanKeeper', '이 성의 화로는 백 년 동안 꺼진 적이 없다. 오늘도 끄지 않는다!')],
    [7, [startle('chuguo'), weaken(0.86, 'wanKeeper')], X('baiqi', '화로는 그대로 두어라. 끄지 않아도 된다.')],
  ],
});

// 기원전 291년. 객경 사마조와 함께 원성을 쳤다.
export const yuanAgain = fight('사마조와 함께', 'weiguo', `
  mmm.....mmmmm
  mm......ccccc
  m.......c...c
  ....rr......c
  ....rr..c...c
  ....rr..c...c
  ....rr......c
  m.......c...c
  mm......ccccc
  mmm.....mmmmm`, {
  me: [['baiqi', 1, 3], ['simacuo', 1, 7]],
  foe: [['yuanNewKeeper', 11, 4, 5, 'hold'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['chariot', 7, 1], ['cavalry', 7, 8], ['infantry', 10, 5, 0, 'guard']],
  size: [6, 8], spots: [[1, 4], [2, 3], [2, 2], [1, 6], [2, 6], [2, 7]], choose: RIVER,
  win: 'yuanNewKeeper',
  turns: [
    [1, [], S(null, '이듬해 백기는 객경 사마조와 함께 원성을 쳐서 빼앗았다.'), by('simacuo')('촉을 칠 때는 산을 넘었는데, 이번에는 강만 건너면 되니 편하군요. 다리 쪽은 제가 맡겠습니다.')],
    [4, [come('chariot-1', 'cavalry-1')], X('yuanNewKeeper', '작년에 돌려준 성을 또 빼앗으러 왔다고? 진나라는 셈이 왜 이 모양이냐!')],
    [7, [startle('weiguo'), weaken(0.86, 'yuanNewKeeper')], X('simacuo', '이 물에 놓인 다리를 끊으면 성은 섬이 됩니다. 싸움은 가끔 톱질 몇 번으로 끝나지요.')],
  ],
});
