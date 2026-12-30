import { G, K, LATER, NORTH, Q, X, come, fight, weaken } from './kit.js';

// 780~785년 무렵. 에브로강과 산길, 그리고 마지막 원정

// 780~781년 무렵. 카롤루스가 돌아간 뒤의 사라고사
export const zaragoza = fight('에브로강의 사라고사', 'ansar', `
  ..f.......f..
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .c.........c.
  .ccccc.ccccc.
  .............
  .............
  rrrr..rr..rrr
  .............
  .f.........f.
  .............`, {
  region: 'mediterranean',
  me: [['abdrahman', 6, 10], ['aysunDK', 5, 10]],
  foe: [['husaynDK', 6, 3, 2, 'hold'], ['saidDK', 6, 6, 1], ['spear', 6, 5, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 4, 6], ['infantry', 8, 6], ['cavalry', 2, 6], ['cavalry', 11, 6], ['spear', 5, 3], ['infantry', 7, 3]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: NORTH + ' baziDK',
  win: 'saidDK husaynDK',
  turns: [
    [1, [], Q(null, '아이순은 아버지를 죽인 자가 강둑으로 나온 것을 보고 말 ‘불같은 놈’을 물에 뛰어들게 했다. 그 자리를 아이순의 여울이라 불렀다. 아미르는 그를 곁에 두었다.'), X('aysunDK', '이 말은 물을 싫어합니다. 그날만 들어갔습니다. 저도 왜인지 모르겠습니다.'), G('말한테도 그런 날이 있겠지. 오늘은 내 옆에서 가게.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], Q(null, '성에서 군대가 나와 문 앞에서 거세게 싸웠다. 아미르는 싸움터를 돌며 눈에 띄게 싸운 사람에게 그 자리에서 상을 주었다.')],
    [7, [weaken(0.84, 'husaynDK', 'saidDK')], X('husaynDK', '프랑크 왕한테도 안 연 문이다. 너는 우리말을 하니까 더 못 열겠다.')],
  ],
});

// 781년 무렵. 팜플로나와 바스콘, 세르다냐의 산
export const pyrenees = fight('산 밑의 이븐 벨라스코트', 'vascon', `
  mmmm..f..mmmm
  mmm.......mmm
  mm..f...f..mm
  m...........m
  ..mm.....mm..
  ..m.......m..
  .....f.f.....
  .............
  .f.........f.
  .............
  .............`, {
  region: 'highland',
  me: [['abdrahman', 6, 9], ['habibDK', 5, 9]],
  foe: [['belascotDK', 6, 1, 2, 'hold'], ['passDK', 6, 4, 1], ['archer', 4, 3], ['archer', 8, 3], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['infantry', 1, 4], ['infantry', 11, 4], ['infantry', 4, 5], ['infantry', 8, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: NORTH.replace('habibDK', 'aysunDK') + ' baziDK',
  win: 'passDK belascotDK',
  turns: [
    [1, [], Q(null, '아미르는 팜플로나를 짓밟고 바스콘과 세르다냐의 땅으로 돌아 들어가 이븐 벨라스코트의 땅에 진을 쳤다.'), X('habibDK', '몇 해 전 프랑크 왕이 돌아갈 때도 산길에서 뒤를 공격당했다지요. 이 고개에도 누가 숨어 있으면 어쩝니까?'), G('그럼 우리는 뒤꿈치를 맨 앞에 두고 가자.')],
    [4, [come('infantry-1', 'infantry-2', 'archer-1', 'archer-2')], X('passDK', '북쪽에서 온 놈들 다음엔 남쪽에서 온 놈들이냐! 우리 집이 길목이라는 걸 누가 정했어!')],
    [7, [weaken(0.84, 'belascotDK', 'passDK')], X('belascotDK', '한 해에 얼마를 달라는 거냐. …치즈로 내도 되나?')],
  ],
});

// 783년 무렵. 투석기를 끌고 다시 간 사라고사
export const zaragoza2 = fight('투석기 서른여섯 대', 'ansar', `
  ..f.......f..
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .cc.cccc.ccc.
  .............
  .............
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  region: 'mediterranean',
  me: [['abdrahman', 6, 10], ['qaqaaDK', 5, 10]],
  foe: [['husaynDK', 6, 2, 2, 'hold'], ['rizqDK', 5, 5, 1], ['spear', 3, 4, 0, 'guard'], ['spear', 8, 4, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 7, 5], ['cavalry', 1, 5], ['cavalry', 11, 5], ['horsearcher', 10, 6], ['infantry', 4, 2]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: NORTH.replace('qaqaaDK', 'baziDK'),
  win: 'rizqDK husaynDK',
  turns: [
    [1, [weaken(0.9, 'spear-1', 'spear-2')], Q(null, '아미르가 다시 사라고사로 가서 도시를 에워쌌다. 성을 칠 기계가 서른여섯 대였다고 전한다.'), X('qaqaaDK', '하나, 둘… 서른여섯. 돌이 모자라서 병사들이 밭담을 헐고 있습니다.'), G('밭 임자에게 값을 적어 주게. 이 싸움이 끝나도 콩은 심어야 하니까.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1'), weaken(0.92, 'archer-1', 'archer-2', 'archer-3')], X('rizqDK', '돌이 떨어질 때마다 아이들이 센다. 어제는 백까지 셌어. 백 다음을 모르더라고.')],
    [7, [weaken(0.84, 'husaynDK', 'rizqDK')], X('husaynDK', '아들아, 너는 달아나길 잘했다. 이번에는 돌아오지 마라.')],
  ],
});

// 784~785년 무렵. 마지막 원정이 된 카즐로나
export const cazlona = fight('붉은 강의 카즐로나', 'fihr', `
  .cc.........f.
  .c....f.......
  .cc...........
  ..............
  ....f.....f...
  ..............
  rrrr..rrr..rrr
  ..............
  .f..........f.
  ..............
  ..............`, {
  region: 'mediterranean',
  name: '아불 아스와드 편',
  me: [['abdrahman', 6, 9], ['baziDK', 5, 9]],
  foe: [['aswadDK', 7, 1, 2, 'hold'], ['rightWingDK', 3, 4, 1], ['cavalry', 1, 4], ['cavalry', 12, 4], ['infantry', 5, 4], ['infantry', 9, 4], ['spear', 6, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 9, 2], ['horsearcher', 11, 3], ['infantry', 7, 5]],
  size: [5, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: LATER.replace('baziDK', 'qaqaaDK'),
  win: 'rightWingDK aswadDK',
  turns: [
    [1, [], Q(null, '아불 아스와드가 따르는 이들과 카즐로나 옆에 자리를 잡았다. 아미르가 나가 며칠 동안 그를 에워쌌다.'), X('baziDK', '저 사람은 감옥에서 앞을 못 보는 척했다지요. 그 긴 세월을요. 저라면 하루도 못 합니다.'), G('나도 그 아이의 눈을 들여다본 적이 있다. 깜빡하지도 않더군.')],
    [4, [weaken(0.8, 'rightWingDK'), come('cavalry-2', 'horsearcher-1', 'infantry-3')], K(null, '도지는 오른쪽 날개를 맡은 장수가 아불 아스와드를 저버렸다고 했다. 누구였는지는 적지 않았다.'), X('rightWingDK', '…말고삐를 늦춰라. 묻지 말고.')],
    [7, [weaken(0.84, 'aswadDK')], X('aswadDK', '잘 보인다. 네 수염이 하얀 것까지 다 보여. 나는 오래전부터 다 보고 있었다!')],
  ],
});
