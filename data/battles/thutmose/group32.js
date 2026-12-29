import { A, G, M, X, come, fight, weaken } from './kit.js';

// 출정과 전과의 출전은 docs/thutmose.md에 정리했다. 부대명·배치·턴·목표는 각색.
// 재위 30년. 연대기 §465의 마지막 지명은 브레스티드의 아르바드를 최근 연구의 아르다타로 바로잡았다.
export const arvadReturn = fight('다시 꺾인 아르다타의 가지', 'canaan', `
  ..ff....m..ff.
  ...f........f.
  .f....f...f...
  .....fff....f.
  ..f...m.......
  .....mm..f..f.
  .f........f...
  ...ff.f.....f.
  .....ff..ff...`, {
  theme: undefined, name: '아르다타',
  me: [['thutmose', 1, 4], ['sennefer', 2, 4]],
  foe: [['arvadKing', 11, 4, 5, 'guard'], ['spear', 9, 1, 3, 'guard', '북쪽 길목 창병'], ['spear', 10, 7, 3, 'guard', '남쪽 길목 창병'],
    ['archer', 8, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['chariot', 8, 4, 0, 'advance'], ['infantry', 6, 1, 0, 'advance'],
    ['infantry', 6, 6, 0, 'advance'], ['archer', 10, 3], ['chariot', 12, 5]],
  size: [5, 7], spots: [[1, 3], [1, 5], [2, 3], [2, 5], [0, 4], [2, 6]],
  choose: 'pekhsukher yamunedjeh amenemheb nehiK dediM thutyG nebamunD tjaneni intefH montuiywy',
  win: 'spear-1 spear-2', aim: '북쪽 길목 창병과 남쪽 길목 창병 격파', bonus: 12,
  turns: [
    [1, [], A(null, '시미라를 거쳐 아르다타에 가서도 카데시에서와 같이 했다.'), G('sennefer')('가운데 바위 너머에 왕이 있습니다. 우리 목표는 그 양옆의 창병입니다. 과수원으로 난 길을 여십시오.')],
    [3, [come('chariot-2', 'archer-3')], X('arvadKing', '그루터기마다 돋은 새순이 보이느냐. 더 자라도록 두고 가라!')],
    [6, [weaken(0.87, 'archer-1', 'archer-2')], X('sennefer', '나무를 베는 일은 제가 잘 압니다. 저 높이의 가지를 다시 보려면 몇 해를 기다려야 하는지도요.')],
  ],
});

// 아메넴하브 전기 §581. 나하린에서 포로 셋을 바친 싸움은 완과 카르케미시에 앞서 따로 적었다.
export const naharin = {
  ...fight('왕 앞의 포로 셋', 'mitanni', `
    ....m..f......
    .ff.....m....f
    .........f....
    ..m..m........
    ............f.
    ...f....f.....
    .....m....m...
    .f.....m......
    ....f.......f.`, {
    name: '나하린', me: [['thutmose', 3, 4], ['amenemheb', 4, 4]],
    foe: [['naharinChief', 11, 4, 6, 'guard'], ['chariot', 8, 2, 2, 'advance'], ['chariot', 9, 7, 2, 'advance'],
      ['infantry', 8, 4, 0, 'advance'], ['infantry', 8, 6, 0, 'advance'], ['spear', 6, 1, 0, 'advance'], ['archer', 9, 3],
      ['archer', 10, 5], ['archer', 6, 7], ['chariot', 12, 1], ['spear', 11, 7], ['spear', 10, 4]],
    size: [5, 7], spots: [[3, 3], [3, 6], [2, 4], [4, 3], [2, 5], [4, 5]],
    choose: 'pekhsukher thutyG nebamunD nehiK yamunedjeh dediM intefH minmoseB montuiywy tjaneni',
    win: 'naharinChief', aim: '7턴까지 버티거나 나하린군 전멸',
    turns: [
      [1, [], M('amenemheb', '폐하께서 나하린에 이르셨을 때 저도 그 땅에서 싸웠습니다.'), G('amenemheb')('전차가 양쪽으로 돕니다. 뒤로 파고들면 궁병까지 막지 못합니다. 먼저 진을 좁히십시오.')],
      [3, [come('archer-1', 'archer-2', 'archer-3', 'spear-2')], X('thutmose', '포로를 데리고 뛰지 마라. 우리 대열이 저들한테 가면 된다.')],
      [5, [come('chariot-3', 'naharinChief', 'spear-3')], X('amenemheb', '저 먼지가 마지막 전차입니다. 방패를 붙여라!')],
    ],
  }),
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'mitanni' }],
};

// 전기 §587. 메리우로 옮기는 지명은 일부가 깨졌고 어느 해인지도 적지 않았다.
export const tikhsi = fight('티크시의 지워진 지명', 'canaan', `
  ....m..mm.....
  ...mm....f..m.
  .......f......
  .f..m..mm.....
  .....f..m.....
  .f..m.....f...
  ......m.......
  .m......f..f..
  .....mm.....f.`, {
  name: '티크시', me: [['thutmose', 2, 4], ['amenemheb', 3, 4]],
  foe: [['tikhsiChief', 11, 3, 7, 'guard'], ['infantry', 10, 3, 3, 'guard'], ['spear', 9, 2, 2, 'guard'], ['spear', 9, 5, 2, 'guard'],
    ['archer', 10, 2, 0, 'guard'], ['archer', 11, 4, 0, 'guard'], ['infantry', 6, 2, 0, 'advance'], ['infantry', 6, 5, 0, 'advance'],
    ['archer', 7, 6], ['chariot', 9, 6], ['chariot', 12, 2]],
  size: [5, 7], spots: [[2, 3], [2, 5], [3, 3], [3, 5], [1, 4], [2, 6]],
  choose: 'yamunedjeh pekhsukher nehiK thutyG minmoseB sennefer dediM nebamunD intefH amenmoseC',
  win: 'tikhsiChief', bonus: 12,
  turns: [
    [1, [], M('amenemheb', '티크시 땅의 한 도시에서 왕께서 보시는 앞에서 맞붙어 싸웠습니다.'), G('amenemheb')('바위 북쪽으로 나가면 적 궁병과 바로 만납니다. 남쪽으로 돌면 전차가 있습니다. 어느 쪽을 맡을까요?')],
    [4, [come('archer-3', 'chariot-1', 'chariot-2')], X('tikhsiChief', '그들이 내 얼굴을 보았으면 나도 그 왕의 눈을 볼 수 있다. 활을 다오.')],
    [7, [weaken(0.87, 'spear-1', 'spear-2')], X('thutmose', '앞줄을 비워라. 끌려 나오는 자들이 무기를 놓았다.')],
  ],
});

// 연대기 §§489~490. 자히 원정에서 함락한 둘과 스스로 항복한 한 곳을 구별한다.
export const twoTowns = {
  ...fight('자히에서 잡혀 온 사람들', 'canaan', `
    .f...ff..m....
    ............f.
    ....m..ff.....
    ...f.....f....
    ...........m..
    .....mm....m..
    ...f.....f....
    ......f....f..
    ..f..f..mm....
    ............f.`, {
    name: '자히', me: [['thutmose', 2, 4], ['tjaneni', 1, 5]],
    foe: [['spear', 9, 1, 5, 'guard', '윗마을 수비대장'], ['spear', 10, 7, 5, 'guard', '아랫마을 수비대장'],
      ['archer', 10, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 6, 1, 0, 'advance'], ['infantry', 7, 7, 0, 'advance'],
      ['chariot', 8, 4, 1, 'advance'], ['chariot', 11, 2], ['chariot', 11, 8], ['infantry', 8, 3], ['infantry', 8, 6]],
    size: [6, 8], spots: [[2, 3], [2, 5], [1, 4], [3, 4], [2, 6], [3, 5], [1, 3]],
    choose: 'pekhsukher amenemheb nehiK yamunedjeh dediM thutyG minmoseB intefH nebamunD montuiywy',
    win: 'spear-1 spear-2', aim: '두 마을의 적군 전멸', bonus: 13,
    turns: [
      [1, [], A(null, '재위 34년, 왕이 자히에 있었다. 그해 얻은 성읍 가운데 둘은 함락되고 하나는 스스로 항복했다.'), G('tjaneni')('항복한 이들은 길을 비웠습니다. 남은 두 마을 수비대는 가운데 길을 통해 서로 도울 수 있습니다.')],
      [3, [come('chariot-2', 'chariot-3', 'infantry-3', 'infantry-4')], X('thutmose', '길 건너로 손짓하는 자들은 보내 주어라. 따라붙는 전차를 끊을 테니.')],
      [6, [come('spear-1', 'spear-2', 'archer-1', 'archer-2')], X('tjaneni', '폐하, 한집 식구인데 포로 명부가 다릅니다. 아비는 싸우다 잡혔고 나머지는 제 발로 왔답니다.')],
    ],
  }),
  win: [{ type: 'rout', side: 'canaan' }],
};

// 연대기 §531. 본성 포함 여부는 불확실하다. 다음 두 장면은 카데시 공격의 세부 일화다.
export const kadeshTowns = fight('카데시 땅의 세 고을', 'kadesh', `
  .f....mm...f...
  ...............
  ....f....ff..m.
  ...m...mm......
  .f.....f.......
  ............f..
  ...f..mm...m...
  ....m...f....f.
  ......f........
  .f......m..mm..`, {
  theme: undefined, me: [['thutmose', 1, 5], ['minmoseB', 2, 4]],
  foe: [['spear', 10, 1, 6, 'guard', '북쪽 고을 창병'], ['spear', 12, 4, 6, 'guard', '가운데 고을 창병'], ['spear', 10, 8, 6, 'guard', '남쪽 고을 창병'],
    ['archer', 11, 2, 1, 'guard'], ['archer', 12, 3, 1, 'guard'], ['archer', 11, 7, 1, 'guard'], ['chariot', 7, 1, 1, 'advance'], ['chariot', 7, 8, 1, 'advance'],
    ['chariot', 10, 5, 2], ['infantry', 6, 4, 0, 'advance'], ['infantry', 6, 5, 0, 'advance'], ['infantry', 7, 7], ['infantry', 8, 2]],
  size: [6, 8], spots: [[1, 3], [2, 5], [2, 6], [1, 4], [1, 6], [3, 5], [2, 3]],
  choose: 'pekhsukher amenemheb nehiK thutyG yamunedjeh dediM tjaneni montuiywy nebamunD intefH',
  win: 'spear-1 spear-2 spear-3', aim: '북쪽·가운데·남쪽 고을 창병 모두 격파', bonus: 14,
  turns: [
    [1, [], A(null, '왕은 튜니프를 지나 카데시 땅에 이르렀다. 그곳에서 세 성읍을 차지했다.'), G('minmoseB')('세 고을 창병을 보십시오. 양 끝은 조금 나왔고 가운데는 물러나 있습니다. 한쪽을 열고 옆구리부터 찌르시지요.')],
    [3, [come('chariot-3', 'infantry-3', 'infantry-4')], X('thutmose', '하나를 치니 세 곳에서 전차가 나오는군. 뒤에서 오는 전차의 말부터 떼어 놓아라.')],
    [7, [weaken(0.86, 'archer-1', 'archer-2', 'archer-3')], X('minmoseB', '옆 고을에 화살을 나르던 자들까지 싸움에 붙었습니다. 지금 붙으면 오래 못 버틸 겁니다.')],
  ],
});
