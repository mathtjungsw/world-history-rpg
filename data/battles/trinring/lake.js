import { G, J, LAKE, N, VALLEY, X, YOUNG, Z, come, fight, startle, weaken } from './kit.js';

// 670~682년. 오해의 수레에서 송주의 골짜기까지

// 670년. 뒤처진 수레.
export const wuhai = fight('오해로 가는 수레', 'tang', `
  sssss.........
  ssss........f.
  sss...........
  .............m
  ............mm
  ..............
  ..f...........
  ..............
  ........f.....
  ..............`, {
  name: '곽대봉군', theme: 'fog', names: { spear: '수레 창병', infantry: '수레 보병' },
  me: [['trinring', 6, 7]],
  foe: [['guodaifengTR', 9, 0, 2, 'guard'], ['loadsTR', 6, 2, 1], ['infantry', 8, 1], ['infantry', 10, 2], ['spear', 5, 3], ['spear', 9, 3], ['archer', 7, 1], ['cavalry', 11, 3]],
  size: [5, 7], spots: [[5, 7], [7, 7], [4, 7], [8, 7], [6, 8], [5, 8], [7, 8]], choose: YOUNG,
  win: 'loadsTR guodaifengTR',
  turns: [
    [1, [], J(null, '곽대봉은 짐을 고개에 두라는 설인귀의 말을 듣지 않고 수레를 끌고 천천히 따라왔다. 오해에 닿기도 전에 토번의 20만이 앞을 막았다.'), X('guodaifengTR', '수레를 둥글게 세워라! 짐을 두고 왔으면 저 사람 말이 맞았다는 소리나 들을 것 아니냐!'), G('사람보다 수레를 봐라. 바퀴가 진흙에 반 뼘 들어갔다. 저쪽은 오늘 달아날 수도, 달려들 수도 없다.')],
    [3, [come('cavalry-1', 'infantry-1', 'infantry-2', 'spear-1')], X('loadsTR', '밧줄을 풀어라! 아니, 묶어라! 장군, 풉니까 묶습니까?'), X('trinring', '저 사람 고생이 많구나. 저쪽으로는 화살을 아껴라.')],
    [6, [startle('tang'), weaken(0.84, 'guodaifengTR', 'loadsTR')], J(null, '곽대봉은 져서 산으로 달아났다. 군량과 짐은 모두 빼앗겼다.'), X('guodaifengTR', '산으로 올라간다! 짐은… 짐은 두고 간다!')],
  ],
});

// 670년 음력 8월. 대비천.
export const dafei = fight('대비천', 'tang', `
  ..f.........f..
  ...............
  .......f.......
  ...............
  f.............f
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  name: '설인귀군', names: { cavalry: '돌궐 기병' },
  me: [['trinring', 7, 8]],
  foe: [['xuerengui', 7, 1, 3, 'guard'], ['ashinaTR', 11, 2, 1], ['spear', 5, 2], ['spear', 9, 2], ['infantry', 6, 3], ['infantry', 8, 3], ['archer', 7, 0], ['archer', 4, 1], ['cavalry', 2, 3], ['cavalry', 12, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: YOUNG,
  win: 'ashinaTR xuerengui',
  turns: [
    [1, [], Z(null, '설인귀는 대비천으로 물러났다. 토번의 재상 논흠릉이 40만을 이끌고 다가왔다고 당나라 책은 적었다.'), X('xuerengui', '저 깃발 아래가 흠릉인가. 서두르지 않는군. 서두르는 상대가 상대하기 쉬운데.'), G('앞줄이 버티면 뒷줄이 나아간다. 우리 싸움은 그게 전부다. 저 흰옷 입은 장수하고 일대일은 하지 마라. 나도 안 한다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], N(null, '토번의 갑옷은 온몸을 덮고 두 눈만 내놓아, 센 활과 날카로운 칼도 깊이 상하게 하지 못했다.'), X('ashinaTR', '사람이 아니라 쇠로 만든 담이다. 눈구멍을 겨눠라!')],
    [6, [startle('tang'), weaken(0.84, 'xuerengui', 'ashinaTR')], X('xuerengui', '올해가 경오년이지. 서쪽으로 가지 말라는 해에 왔구나. …아니다. 해 탓이 아니다.')],
  ],
});

// 678년 음력 9월. 청해 가.
export const qinghai = fight('청해의 도랑', 'tang', `
  ...............
  .f...........f.
  ...............
  .....sssss.....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  sss.........sss
  sssss.....sssss`, {
  name: '유심례군', names: { cavalry: '당나라 용사' },
  me: [['trinring', 7, 7]],
  foe: [['liushenliTR', 7, 1, 2, 'guard'], ['wangxiaojieTR', 11, 3, 1], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 6, 2], ['infantry', 8, 2], ['archer', 5, 1], ['archer', 9, 1], ['cavalry', 3, 3]],
  size: [6, 8], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [6, 8], [7, 8], [8, 8]], choose: LAKE,
  win: 'wangxiaojieTR liushenliTR',
  turns: [
    [1, [], Z(null, '이경현이 18만을 이끌고 청해로 왔다. 앞장선 유심례는 깊이 들어와 도랑을 두르고 섰다.'), X('liushenliTR', '뒤의 본대가 곧 온다. 그때까지만 이 도랑을 지키면 된다.'), G('뒤를 봐라. 먼지가 안 인다. 저 노인의 본대는 오지 않는다. 저 사람만 그걸 아직 모른다.')],
    [3, [come('wangxiaojieTR', 'cavalry-1', 'spear-1', 'spear-2')], Z(null, '이경현은 겁이 나서 군대를 멈추고 구하지 않았다.'), X('wangxiaojieTR', '장군, 제가 길을 열겠습니다! 본대는… 본대 이야기는 나중에 하시지요!')],
    [6, [startle('tang'), weaken(0.84, 'liushenliTR', 'wangxiaojieTR')], X('liushenliTR', '집에 식구가 이백 명일세. 한 솥 밥을 먹지. 오늘 저녁에도 내 자리를 비워 둘 텐데.')],
  ],
});

// 682년 음력 9월. 송주로 가는 골짜기.
export const songzhou = fight('송주의 골짜기', 'tang', `
  mmmm.....mmmm
  mmm..f....mmm
  mm.........mm
  mm.........mm
  m....rrr....m
  sssssrrrsssss
  m...........m
  mm.........mm
  mm.........mm
  mmm.......mmm`, {
  name: '당나라 구원군', theme: 'fog',
  me: [['trinring', 6, 7]],
  foe: [['lixiaoyiTR', 6, 0, 2, 'guard'], ['weipushanTR', 8, 2, 1], ['spear', 5, 3], ['spear', 7, 3], ['archer', 4, 2], ['archer', 9, 3], ['infantry', 6, 2], ['infantry', 3, 3]],
  size: [5, 7], spots: [[5, 7], [7, 7], [4, 7], [8, 7], [5, 8], [6, 8], [7, 8]], choose: VALLEY,
  win: 'weipushanTR lixiaoyiTR',
  turns: [
    [1, [], Z(null, '682년, 토번의 장수 논흠릉이 자주와 송주, 익주로 들어왔다. 조정은 이효일과 위포산에게 진주와 위주의 군사로 길을 나누어 막게 했다.'), X('weipushanTR', '골짜기 위에서 활을 쏘면 물을 못 건넌다. 물이 얕은 곳은 세 걸음뿐이야.'), G('산이 가까우면 군대가 길어진다. 앞이 넘어지면 뒤가 모른다. 한 사람 건너고, 돌아보고, 또 건너라.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], X('lixiaoyiTR', '우리도 길을 나눠 왔다. 저쪽 길로 간 사람들은 지금쯤 무엇을 하고 있을까.')],
    [6, [startle('tang'), weaken(0.84, 'lixiaoyiTR', 'weipushanTR')], X(null, '산비탈의 밭에서 메밀이 다 익어 있었다. 거둘 사람은 모두 숨고 없었다.'), X('trinring', '밭으로는 말을 넣지 마라. 저건 이긴 사람의 것도 진 사람의 것도 아니다.')],
  ],
});
