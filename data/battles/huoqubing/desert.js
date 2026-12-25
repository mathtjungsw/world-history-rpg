import { B, CROSS, G, NORTH, S, X, come, fight, startle, weaken } from './kit.js';

// 기원전 119년. 오만 기병으로 대군에서 나가 큰 사막을 건넜다. 단우의 신하 장거를 사로잡았다.
export const zhangquCatch = fight('사막을 건너는 가벼운 짐', `
  ..............
  ...f......f...
  ..............
  .......m......
  ......mmm.....
  .......m......
  ..............
  ..f........f..
  ..............
  ..............`, {
  theme: 'sand', me: [['huoqubing', 1, 4]],
  foe: [['zhangquH', 12, 4, 1, 'guard'], ['horsearcher', 9, 2], ['horsearcher', 9, 7], ['cavalry', 9, 4], ['cavalry', 10, 5], ['cavalry', 10, 3], ['horsearcher', 12, 1], ['horsearcher', 12, 8], ['infantry', 11, 4, 0, 'guard']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [1, 6]], choose: CROSS,
  win: 'zhangquH', bonus: 11,
  turns: [
    [1, [], S('hanwudi', '짐을 가볍게 묶고 큰 사막을 가로질러, 물을 건너 장거를 사로잡았다.'), G('양식은 저쪽 천막에 있다. 우리 것은 물만 챙겨라.')],
    [4, [come('horsearcher-3', 'horsearcher-4')], X('zhangquH', '조신은 한나라 군대가 사막을 못 건넌다고 했다. 그럼 저 먼지는 무엇이냐!')],
    [7, [startle('hunnu'), weaken(0.86, 'zhangquH')], S(null, '적에게서 먹을 것을 얻으니 아주 멀리 가도 양식이 끊어지지 않았다.')],
  ],
});

// 비거기를 베었다.
export const bijuqiFight = fight('비거기를 쫓아', `
  mmm.......mmm
  m...........m
  ....ccc......
  ....c........
  ....ccc...f..
  .............
  ..f.....ccc..
  ..........c..
  m.......ccc.m
  mmm.......mmm`, {
  theme: 'sand', me: [['huoqubing', 0, 5]],
  foe: [['bijuqi', 9, 7, 2, 'hold'], ['spear', 7, 7, 0, 'guard'], ['archer', 6, 2, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 5, 5], ['cavalry', 6, 6], ['cavalry', 9, 4], ['horsearcher', 10, 2], ['horsearcher', 11, 5], ['infantry', 5, 3, 0, 'guard']],
  size: [6, 8], spots: [[0, 4], [1, 4], [1, 5], [0, 6], [1, 6], [2, 4], [2, 5]], choose: CROSS,
  win: 'bijuqi',
  turns: [
    [1, [], S('hanwudi', '비거기를 베고, 옮겨 가며 좌대장을 쳤다.'), X('huoqubing', '노 태수는?'), X(null, '우북평 태수 노박덕은 여성에서 만나기로 했고, 날짜를 어기지 않았다. 이 싸움이 끝난 날 약속한 곳에 와 있었다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('bijuqi', '앞의 천막은 미끼다. 거기 붙들려 있는 동안 옆을 쳐라!')],
    [7, [startle('hunnu'), weaken(0.86, 'bijuqi')], X('huoqubing', '다음.')],
  ],
});

// 이감이 좌현왕의 깃발과 북을 빼앗았다.
export const drumAndFlag = fight('깃발과 북', `
  .....f........
  ..............
  .f........f...
  ..............
  ..............
  ..............
  ..............
  .f........f...
  ..............
  .....f........`, {
  me: [['huoqubing', 1, 5], ['ligan', 3, 4]],
  foe: [['leftGeneral', 11, 5, 1], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 7, 8], ['horsearcher', 9, 1], ['horsearcher', 9, 8], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['spear', 9, 5], ['infantry', 9, 4]],
  size: [7, 8], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [1, 3], [0, 5]], choose: NORTH.replace('ligan ', ''),
  win: 'leftGeneral', bonus: 11,
  turns: [
    [1, [], B('사기 이장군열전')(null, '이감은 교위로 표기장군을 따라 좌현왕을 쳤다. 힘껏 싸워 깃발과 북을 빼앗고 많은 적을 베었다.'), X('ligan', '아버지는 평생 흉노와 일흔 번을 싸우셨습니다. 저는 오늘 저 북 하나면 됩니다.'), G('북이 멎으면 저들은 귀가 먼다. 가라. 옆은 내가 막는다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'horsearcher-4')], X('leftGeneral', '북을 더 크게 쳐라! 소리가 닿는 데까지가 우리 군대다!')],
    [7, [startle('hunnu'), weaken(0.86, 'leftGeneral')], X('ligan', '북을 잡았습니다! …가죽이 아직 따뜻합니다.')],
  ],
});

// 궁려수를 건너 둔두왕과 한왕을 사로잡았다.
export const gongluRiver = fight('궁려수를 건너', `
  ....f....rr...
  .........rr...
  .f......rr.f..
  ........rr....
  .........c....
  ........rr....
  .f.....rr.....
  .......rr..f..
  ......rr......
  ......rr......`, {
  me: [['huoqubing', 1, 4]],
  foe: [['tuntouKing', 12, 3, 1, 'guard'], ['hanKingX', 11, 6, 1, 'guard'], ['spear', 9, 4, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 5, 0, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 6], ['cavalry', 11, 1], ['cavalry', 9, 8], ['horsearcher', 7, 4], ['horsearcher', 13, 5]],
  size: [7, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [1, 6]], choose: NORTH,
  win: 'tuntouKing hanKingX',
  turns: [
    [1, [], S('hanwudi', '산을 지나 궁려를 건너 둔두왕과 한왕 등 세 사람을 얻었다. 장군과 상국, 당호, 도위가 여든세 명이다.'), G('다리는 수레를 이어 만든 것이다. 불지르지 마라. 돌아올 때 쓴다.')],
    [4, [come('cavalry-3', 'cavalry-4')], X('tuntouKing', '강 이쪽은 한나라의 지도에 없는 땅이다!'), X('huoqubing', '이제 그린다.')],
    [7, [startle('hunnu'), weaken(0.86, 'tuntouKing', 'hanKingX')], X('hanKingX', '왕이 몇이나 남았느냐. …나 하나냐?')],
  ],
});

// 낭거서산 아래에서 좌현왕과 싸웠다.
export const leftWiseKing = fight('낭거서산의 좌현왕', `
  mmmmmmm..mmmmm
  mmmm.....cccmm
  mm.......c.c.m
  m........c.c..
  ..............
  ...f..........
  ........f.....
  ..............
  .f............
  ...........f..`, {
  me: [['huoqubing', 1, 6]],
  foe: [['zuoxianKing', 10, 2, 2, 'guard'], ['spear', 9, 3, 0, 'guard'], ['spear', 11, 3, 0, 'guard'], ['cavalry', 6, 4], ['cavalry', 7, 5], ['cavalry', 7, 7], ['cavalry', 8, 8], ['horsearcher', 8, 4], ['horsearcher', 10, 6], ['horsearcher', 12, 5], ['horsearcher', 11, 8], ['archer', 9, 1, 0, 'hold']],
  size: [7, 8], spots: [[1, 5], [2, 5], [2, 6], [1, 7], [2, 7], [0, 6], [2, 4]], choose: NORTH,
  win: 'zuoxianKing',
  turns: [
    [1, [], B('한서 흉노전')(null, '표기장군은 대에서 이천 리 남짓을 나가 좌현왕과 맞붙었다.'), G('왼쪽 땅의 주인이다. 여기서 이기면 북쪽에는 바람밖에 없다. 전부 나간다.')],
    [4, [come('horsearcher-3', 'horsearcher-4')], X('zuoxianKing', '수염도 안 난 아이가 여기까지 왔느냐. …좋다. 초원에서 죽는 법을 가르쳐 주마.')],
    [8, [startle('hunnu'), weaken(0.86, 'zuoxianKing')], B('한서 흉노전')(null, '벤 머리와 사로잡은 이가 칠만 남짓이었고, 좌현왕과 장수들은 모두 달아났다.')],
  ],
});
