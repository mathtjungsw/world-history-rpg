import { C, F, T, X, come, fight, weaken } from './kit.js';

// 1430년 봄. 믈룅에서 콩피에뉴까지

// 믈룅의 도랑. 목소리가 사로잡힐 것을 알려 주었다는 곳이다. 싸움이 어떠했는지는 기록이 없어 각색했다.
export const melun = fight('믈룅의 도랑', 'burgundy', `
  f......rrr....
  .......rrr..f.
  ...ccc.rrr....
  ...c.c.rrr....
  ...c..........
  ...c..........
  ...c.c.rrr....
  ...ccc.rrr....
  .......rrr..f.
  ..f....rrr....`, {
  bonus: 10,
  me: [['jeanne', 5, 4], ['aulon', 5, 5]],
  foe: [['melunCaptain', 12, 4, 5, 'hold'], ['spear', 9, 4], ['spear', 9, 5], ['cavalry', 11, 1], ['cavalry', 11, 8], ['archer', 10, 3], ['archer', 10, 6], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'], ['archer', 12, 5, 0, 'hold']],
  size: [5, 6], spots: [[4, 4], [4, 5], [6, 4], [6, 5]], choose: 'baretta pierreArc pasquerel kennedy xaintrailles foucault metz lore maitreJean',
  win: 'melunCaptain',
  turns: [
    [1, [], F(null, '1430년 4월, 부활절 무렵. 잔은 왕에게 아무 말도 하지 않고 떠나 용병들과 함께 믈룅에 닿았다. 휴전이 막 끝난 때였다.')],
    [4, [come('melunCaptain', 'infantry-1')], T('jeanne', '믈룅의 도랑에 있을 때 목소리가 들렸어요. “성 요한의 날 전에 너는 사로잡힌다. 그래야 한다. 놀라지 마라. 하느님이 도우신다.”')],
    [7, [], T('jeanne', '사로잡히면 오래 갇혀 있지 말고 곧 죽게 해 달라고 빌었어요. 언제인지 물었지만 알려 주지 않았어요.')],
  ],
});

// 라니. 프랑케 다라스
export const lagny = fight('라니의 산울타리', 'burgundy', `
  ff..........f.
  f.............
  ....f....f....
  .........f....
  ..........f...
  ..............
  ..........f...
  .........f....
  ....f....f....
  f.............
  ff..........f.`, {
  bonus: 9, name: '프랑케 편',
  me: [['jeanne', 2, 5], ['foucault', 2, 4]],
  foe: [['franquet', 11, 5, 5, 'hold'], ['archer', 9, 3], ['archer', 9, 7], ['archer', 10, 4], ['archer', 10, 6], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 9, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold'], ['cavalry', 7, 1]],
  size: [6, 7], spots: [[2, 6], [3, 5], [1, 5], [3, 4], [3, 6]], choose: 'kennedy baretta pasquerel pierreArc aulon xaintrailles metz lore maitreJean',
  win: 'franquet',
  turns: [
    [1, [], F(null, '약탈한 물건을 싣고 돌아가던 프랑케 다라스의 삼사백 명과 라니 가까이에서 마주쳤다. 그들은 잉글랜드 사람들처럼 산울타리를 등지고 활을 겨누었다.')],
    [3, [come('archer-1', 'archer-2')], F(null, '두 번 돌격해 두 번 밀려났다. 세 번째에야 산울타리가 무너졌다.')],
    [6, [come('franquet', 'infantry-2', 'infantry-3')], X('franquet', '저 아이가 귀신을 부린다 해도 좋다. 화살은 귀신도 뚫는다. 버텨라!')],
    [8, [], T('jeanne', '프랑케를 파리의 우리 편 한 사람과 바꾸려고 했어요. 그런데 그 사람이 이미 죽었대요. 그래서 바이이에게 넘겼고, 프랑케는 제 죄를 인정하고 재판을 받아 죽었어요.')],
  ],
});

// 퐁레베크. 새벽에 쳤으나 누아용에서 도우러 왔다.
export const pontLeveque = fight('퐁레베크의 새벽', 'england', `
  f....f...f....
  ..............
  ........ccc...
  ......c...c...
  ......c...c...
  ..........c...
  ......c...c...
  rrrrrrrr.rrrrr
  rrrrrrrr.rrrrr
  ..............
  .f.........f..`, {
  theme: 'fog',
  me: [['jeanne', 2, 4], ['xaintrailles', 2, 3], ['chabannes', 1, 5]],
  foe: [['montgomery', 8, 4, 5, 'hold'], ['spear', 6, 5], ['infantry', 5, 4], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['brimeu', 12, 3, 5, 'hold'], ['cavalry', 13, 2, 0, 'hold', '부르고뉴 기사'], ['cavalry', 13, 5, 0, 'hold', '부르고뉴 기사'], ['archer', 9, 4, 0, 'guard']],
  size: [6, 7], spots: [[2, 5], [1, 4], [3, 4], [1, 3], [3, 3]], choose: 'baretta kennedy pasquerel aulon pierreArc regnault foucault vendome maitreJean lore',
  win: { hold: 8 },
  turns: [
    [1, [], F(null, '1430년 5월, 천 명쯤이 새벽에 퐁레베크의 다리를 덮쳤다. 강을 건너 슈아지를 구하려는 것이었다.')],
    [4, [come('brimeu', 'cavalry-1', 'cavalry-2')], X('brimeu', '누아용에서 왔다! 옆구리를 쳐라!'), X('xaintrailles', '조금만 더 있었으면 다리가 우리 것이었는데!')],
    [6, [come('montgomery', 'infantry-2', 'infantry-3')], F(null, '두 쪽 다 서른 명쯤 쓰러졌다. 그때로서는 꽤 피비린내 나는 싸움이었다고 한다. 슈아지로 가는 길은 끝내 열리지 않았다.')],
  ],
});

// 5월 23일 저녁. 마르니
export const margny = fight('마르니의 언덕', 'burgundy', `
  mm...f.....mmm
  m...........mm
  .....cc.c....m
  .....c.......f
  .......f......
  ..............
  .......f......
  ..............
  rrrrrr.rrrrrrr
  rrrrrr.rrrrrrr
  ..............`, {
  bonus: 9,
  me: [['jeanne', 6, 10], ['aulon', 5, 10]],
  foe: [['noyelles', 6, 3, 5, 'guard'], ['luxembourg', 11, 2, 5, 'hold'], ['crequy', 10, 3, 4, 'hold'], ['infantry', 6, 6], ['spear', 7, 5], ['infantry', 5, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 7, 3, 0, 'hold'], ['cavalry', 12, 4, 0, 'hold'], ['spear', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 10], [4, 10], [8, 10], [3, 10], [9, 10]], choose: 'baretta pierreArc pasquerel xaintrailles flavy kennedy regnault chabannes foucault maitreJean',
  win: 'noyelles',
  turns: [
    [1, [], C(null, '한밤에 크레피를 떠날 때 사람들이 군사가 너무 적다고 말렸다.'), C('jeanne', '이만하면 됐어요. 콩피에뉴의 좋은 친구들을 보러 갈 거예요.')],
    [3, [], F(null, '5월 23일 저녁 다섯 시, 회색 얼룩말을 타고 금빛 겉옷을 입은 잔이 다리를 건넜다. 마르니의 부르고뉴 군사들은 갑옷도 벗고 흩어져 있었다.')],
    [5, [come('luxembourg', 'crequy', 'cavalry-1')], F(null, '마침 뤽상부르가 갑옷도 없이 언덕을 살피러 올라오던 길이었다. 그는 곧 클레루아에 있던 군사를 불렀다.'), X('luxembourg', '갑옷을 가져와라! 저 금빛 옷이 누구인지 모르겠느냐!')],
  ],
});

// 같은 날. 콩피에뉴의 다리
export const compiegne = fight('올라간 다리', 'burgundy', `
  ....f.....f...
  ..............
  ..............
  ......f.......
  ..............
  ..............
  .....c...c....
  .....cc.cc....
  rrrrrrr.rrrrrr
  rrrrrrr.rrrrrr
  ....ccc.ccc...`, {
  me: [['jeanne', 7, 5], ['aulon', 6, 5], ['pierreArc', 8, 5]],
  foe: [['luxembourg', 9, 1, 6], ['wandomme', 5, 1, 5], ['lyonnel', 7, 2, 4], ['montgomery', 1, 7, 5], ['noyelles', 11, 4, 5], ['cavalry', 4, 3], ['cavalry', 10, 3], ['infantry', 6, 2], ['spear', 8, 2], ['archer', 2, 6, 0, undefined, '잉글랜드 장궁병'], ['infantry', 1, 6, 0, undefined, '잉글랜드 보병'], ['archer', 9, 2]],
  size: [6, 7], spots: [[7, 6], [6, 6], [8, 6], [7, 7]], choose: 'baretta pasquerel xaintrailles kennedy chabannes foucault maitreJean',
  win: { hold: 7 },
  turns: [
    [1, [], C(null, '사람들이 외쳤다. “성으로 돌아가야 합니다! 아니면 당신도 우리도 끝입니다!”'), C('jeanne', '조용히 해요! 저들을 이기는 건 여러분에게 달렸어요. 칠 생각만 해요!')],
    [3, [], T('jeanne', '저는 뤽상부르 편을 두 번이나 진영까지 밀어냈어요. 세 번째에는 둑길 가운데까지였어요. 그때 잉글랜드 사람들이 와서 저와 다리 사이를 끊었어요.')],
    [5, [weaken(0.93, 'jeanne', 'aulon', 'pierreArc')], C(null, '적이 다리 끝까지 밀려왔다. 성을 맡은 플라비는 도시를 잃을까 두려워 다리를 올리고 문을 닫게 했다. 잔은 몇 사람과 함께 밖에 남았다.')],
    [7, [], C(null, '대여섯이 한꺼번에 잔에게 달려들어 “항복해라!” 하고 외쳤다. 누군가 금빛 겉옷을 잡아당겨 말에서 끌어내렸다.'), C('jeanne', '저는 당신이 아닌 분께 이미 맹세했어요. 그분께 한 맹세를 지키겠어요.')],
  ],
});
