import { B, G, LONG, S, W, X, by, come, fight, startle, weaken } from './kit.js';

// 기원전 260년. 장평. 백기는 왕흘의 군대에 몰래 와서 상장군이 되었다. 여섯 전투로 나눈 것은 각색이고, 그 차례는 열전을 따랐다.

// 거짓으로 져서 달아났다.
export const falseRetreat = fight('거짓으로 지다', 'zhaoguo', `
  mmm......mmmmm
  mm........mmmm
  ccc.........mm
  ..c...........
  ......r.......
  ......r.......
  ..c...r.......
  ccc.........mm
  mm........mmmm
  mmm......mmmmm`, {
  me: [['baiqi', 3, 4], ['wangheQin', 4, 6]],
  foe: [['zhaokuo', 13, 5, 7, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 6], ['infantry', 8, 4], ['infantry', 8, 5], ['spear', 10, 4], ['spear', 10, 5], ['horsearcher', 11, 2], ['horsearcher', 11, 7], ['archer', 12, 4], ['cavalry', 13, 4, 0, 'hold']],
  size: [7, 9], spots: [[3, 5], [4, 5], [4, 4], [3, 3], [4, 3], [3, 6], [4, 7]], choose: LONG,
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '조괄이 이르러 곧바로 군사를 내어 진나라 군대를 쳤다. 진나라 군대는 거짓으로 져서 달아나며, 따로 두 갈래 군사를 펼쳐 옆을 노리게 했다.'), G('오늘은 지는 날이다. 잘 져야 한다. 깃발을 끌고 북을 버리되, 줄은 놓치지 마라.')],
    [4, [come('cavalry-3')], X('zhaokuo', '보아라, 달아난다! 염파는 이런 군대가 무서워서 벽 뒤에 숨어 있었단 말이냐!')],
    [7, [weaken(0.88, 'zhaokuo')], S(null, '조나라 군대는 이긴 기세로 진나라의 보루까지 쫓아왔으나, 보루가 굳게 막아 들어갈 수 없었다.'), by('wangheQin')('다 들어왔습니다. 이제 문을 닫으셔도 됩니다.')],
  ],
});

// 이만 오천 명이 조나라 군대의 뒤를 끊었다.
export const behindArmy = fight('이만 오천 명의 뒷길', 'zhaoguo', `
  mmmm...mmmmmm
  mmm.....mmmmm
  mm...m....mmm
  m...mmm....mm
  ....mmmm.....
  .....mm......
  .............
  mm.........mm
  mmm..mm...mmm
  mmmmmmmm.mmmm`, {
  theme: 'night',
  me: [['baiqi', 1, 5]],
  foe: [['rearCaptain', 11, 5, 6, 'hold'], ['spear', 9, 5, 0, 'guard'], ['spear', 9, 6, 0, 'guard'], ['infantry', 7, 1], ['infantry', 8, 6], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['cavalry', 9, 3], ['infantry', 6, 7], ['cavalry', 12, 6, 0, 'hold']],
  names: { infantry: '양식 수레를 지키는 군사' },
  size: [6, 8], spots: [[0, 4], [1, 4], [0, 5], [2, 5], [1, 6], [2, 6], [0, 6]], choose: LONG,
  win: 'rearCaptain', bonus: 10,
  turns: [
    [1, [], S(null, '진나라의 기습 군사 이만 오천 명이 조나라 군대의 뒤를 끊었다.'), G('산등성이를 타고 돌아간다. 말에는 재갈을 물리고, 창끝은 천으로 감싸라. 저 고개만 막으면 사십만이 먹을 길이 없다.')],
    [4, [come('infantry-1', 'infantry-3')], X('rearCaptain', '뒤쪽에서 왜 말발굽 소리가 나느냐? 뒤는 우리 땅이 아니냐!')],
    [7, [startle('zhaoguo'), weaken(0.86, 'rearCaptain')], X('baiqi', '여기에 돌을 쌓아라. 한 사람도, 쌀 한 톨도 지나가지 못하게.')],
  ],
});

// 기병 오천이 조나라의 진영과 보루 사이에 끼어들었다.
export const betweenWalls = fight('기병 오천', 'zhaoguo', `
  mm.........cc
  m..........cc
  ..........cc.
  .............
  ....f........
  .......f.....
  .............
  cc...........
  .cc.........m
  .cc........mm`, {
  me: [['baiqi', 1, 4], ['simageng', 2, 3]],
  foe: [['gapCaptain', 11, 3, 6, 'hold'], ['cavalry', 8, 3], ['cavalry', 9, 6], ['horsearcher', 9, 2], ['horsearcher', 8, 8], ['infantry', 7, 4], ['infantry', 7, 7], ['spear', 10, 4, 0, 'guard'], ['archer', 10, 2, 0, 'hold'], ['spear', 6, 6], ['archer', 11, 1, 0, 'hold']],
  size: [7, 9], spots: [[1, 3], [2, 4], [1, 5], [2, 5], [0, 4], [3, 3], [3, 4]], choose: LONG,
  win: 'gapCaptain', bonus: 10,
  turns: [
    [1, [], S(null, '또 기병 오천이 조나라 보루 사이를 끊으니, 조나라 군대는 둘로 갈라지고 양식 길이 끊어졌다.'), by('simageng')('오천으로 사십만을 가르라니, 칼 한 자루로 강을 가르라는 말씀 같습니다.'), G('강은 가를 수 없지만, 다리는 끊을 수 있네. 저 두 보루 사이에 버티고 서게.')],
    [4, [come('horsearcher-2', 'infantry-2')], X('gapCaptain', '겨우 오천이다! 밀어내라, 저것만 밀어내면 다시 이어진다!')],
    [7, [startle('zhaoguo'), weaken(0.86, 'gapCaptain')], X('gapCaptain', '…왜 밀리지 않느냐. 왜 우리가 두 개가 되었느냐.')],
  ],
});

// 가벼운 군사로 거듭 치니, 조나라 군대는 벽을 쌓고 구원을 기다렸다.
export const lightTroops = fight('벽 안에 갇힌 군대', 'zhaoguo', `
  mmmm.....mmmm
  mm.........mm
  m...ccccc...m
  ....c...c....
  ....c...c....
  ....c........
  ....cc.cc....
  m...........m
  mm.........mm
  mmmm.....mmmm`, {
  me: [['baiqi', 6, 9]],
  foe: [['fengting', 6, 4, 6, 'hold'], ['spear', 6, 6, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['archer', 5, 5, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['infantry', 5, 7], ['infantry', 7, 7], ['cavalry', 10, 5], ['cavalry', 2, 5], ['infantry', 7, 4, 0, 'guard']],
  names: { infantry: '상당의 군사' },
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [7, 8], [4, 9], [8, 9], [6, 8]], choose: LONG,
  win: 'fengting',
  turns: [
    [1, [], S(null, '진나라가 가벼운 군사를 내어 쳤다. 조나라 군대는 싸워서 불리하자 벽을 쌓고 굳게 지키며 구원을 기다렸다.'), X('fengting', '상당을 조나라에 넘긴 사람이 나요. 여기 있는 사람들은 모두 나 때문에 여기 있소. 그러니 물러설 수가 없소.')],
    [4, [come('cavalry-1', 'cavalry-2')], G('벽을 넘으려 들지 마라. 건드리고 물러나고, 다시 건드려라. 쉬지 못하게만 하면 된다.')],
    [7, [startle('zhaoguo'), weaken(0.85, 'fengting')], X('baiqi', '풍정이라 했소? 진나라가 싫다고 열일곱 고을을 남에게 준 사람. …그 고을 사람들은 지금 저 벽 안에 있소.')],
  ],
});

// 진나라 왕이 하내에 직접 가서 열다섯 살 넘은 남자를 모두 보내, 구원군과 양식을 막았다.
export const reliefRoad = fight('구원군이 오는 길', 'zhaoguo', `
  mmm.......mmmm
  mm..........mm
  m......f.....m
  ..............
  ..............
  ....f.........
  ..............
  m........f...m
  mm..........mm
  mmm.......mmmm`, {
  name: '구원군', names: { infantry: '구원군 보병', cavalry: '구원군 기병', chariot: '양식 수레', spear: '구원군 창병', horsearcher: '조나라 궁기병', archer: '구원군 궁병' },
  me: [['baiqi', 4, 4]],
  foe: [['reliefCaptain', 13, 4, 7, 'hold'], ['cavalry', 10, 2], ['cavalry', 10, 6], ['infantry', 10, 4], ['infantry', 10, 5], ['spear', 11, 3], ['spear', 11, 5], ['chariot', 11, 7], ['horsearcher', 12, 2], ['archer', 12, 4], ['horsearcher', 12, 6]],
  size: [6, 8], spots: [[3, 4], [4, 3], [4, 6], [3, 5], [5, 4], [3, 3], [3, 6]], choose: LONG,
  win: { hold: 9 },
  turns: [
    [1, [], S(null, '진나라 왕은 조나라의 양식 길이 끊겼다는 말을 듣고 직접 하내로 갔다. 백성에게 벼슬을 한 등급씩 주고, 열다섯 살 넘은 사람을 모두 장평으로 보내 조나라의 구원군과 양식을 막았다.'), G('뒤에 선 저 아이들은 어제까지 밭을 갈던 손이다. 싸움은 우리가 하고, 저 아이들은 깃발만 들고 있게 하라.')],
    [5, [come('horsearcher-1', 'horsearcher-2')], X('reliefCaptain', '고개 하나만 넘으면 된다! 저 너머에서 사십만이 굶고 있다!')],
    [8, [weaken(0.88, 'reliefCaptain')], B('염파·인상여 열전')(null, '사십여 일이 지나자 군대가 굶주렸다.')],
  ],
});

// 네 부대가 번갈아 네다섯 번 나왔으나 뚫지 못했고, 조괄이 날랜 군사를 이끌고 나왔다.
export const lastCharge = fight('마흔엿새', 'zhaoguo', `
  mmm.......mmmm
  mm..........mm
  ccc...........
  ..c.........cc
  ............c.
  ............c.
  ..c.........cc
  ccc...........
  mm..........mm
  mmm.......mmmm`, {
  me: [['baiqi', 1, 4], ['wangheQin', 3, 6], ['simajin', 3, 3]],
  foe: [['zhaokuo', 11, 4, 8], ['columnA', 9, 2, 4], ['columnB', 9, 7, 4], ['cavalry', 9, 4], ['cavalry', 9, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['spear', 10, 3], ['spear', 10, 6], ['horsearcher', 11, 2], ['archer', 11, 5], ['infantry', 13, 4, 0, 'hold']],
  names: { cavalry: '굶주린 기병', infantry: '굶주린 보병', spear: '굶주린 창병', archer: '굶주린 궁병', horsearcher: '굶주린 궁기병' },
  size: [8, 9], spots: [[3, 4], [3, 5], [2, 4], [2, 5], [4, 4], [4, 5]], choose: LONG,
  win: 'zhaokuo',
  turns: [
    [1, [], S(null, '구월이 되자 조나라 군사가 먹지 못한 지 마흔엿새였다. 안에서는 몰래 서로 죽여 먹었다. 네 부대로 나누어 네다섯 번이나 되풀이해 쳤으나 나갈 수 없었다.'), G('불쌍하다고 문을 열면 우리가 저 자리에 선다. 쇠뇌를 당겨라. 눈은 피하지 말고.')],
    [4, [weaken(0.9, 'columnA', 'columnB')], X('zhaokuo', '책에는 이런 때에 어떻게 하라고 적혀 있지 않았다. 그러니 내가 앞에 서겠다. 나를 따르라!')],
    [7, [startle('zhaoguo'), weaken(0.85, 'zhaokuo')], S(null, '장군 조괄이 날랜 군사를 이끌고 나와 몸소 싸우다가, 진나라 군사가 쏜 화살에 맞아 죽었다.'), by('simajin')('…대장이 쓰러졌습니다. 저쪽에서 창을 내려놓고 있습니다. 끝이 보이지 않습니다.')],
  ],
});
