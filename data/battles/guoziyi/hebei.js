import { B, FRONTIER, G, HEBEI, N, O, T, X, come, fight, startle, weaken } from './kit.js';

// 755년 12월, 진무군. 안녹산의 대동군사 고수암이 쳐들어왔다.
export const zhenwuPost = fight('진무군의 겨울', 'dayan', `
  mm...f....mm
  m..........m
  ..f......f..
  ............
  .....f......
  ............
  ...ccc.cc...
  ...c....c...
  ...c....c...
  mm.cccccc.mm`, {
  me: [['guoziyi', 6, 7], ['puguhuaien', 5, 7]],
  foe: [['gaoxiuyan', 6, 1, 1, 'guard'], ['cavalry', 4, 3], ['cavalry', 8, 3], ['spear', 6, 3], ['infantry', 5, 2], ['archer', 7, 2], ['horsearcher', 2, 3], ['horsearcher', 10, 3]],
  size: [4, 5], spots: [[4, 7], [7, 7], [6, 6], [4, 8]], choose: FRONTIER,
  win: 'gaoxiuyan',
  turns: [
    [1, [], T(null, '안녹산의 대동군사 고수암이 진무군을 쳤다. 새로 삭방절도사가 된 곽자의가 맞아 싸웠다.'), G('저 깃발은 지난달까지 우리와 같은 깃발이었다. 화살은 아끼지 말되, 이름을 부르며 항복을 권해라.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('gaoxiuyan', '곽자의라면 예순이 다 된 이름 없는 늙은이 아니냐? 삭방에 그리도 사람이 없더냐!')],
    [7, [weaken(0.88, 'gaoxiuyan')], T(null, '곽자의가 쳐서 물리치고, 이긴 기세를 몰아 정변군으로 나아갔다.')],
  ],
});

// 같은 달, 정변군. 주만경을 베고 성을 되찾았다.
export const jingbianFort = fight('정변군의 주만경', 'dayan', `
  mmm.cccc.mmm
  mm..c..c..mm
  m...c..c...m
  ....c.cc....
  ............
  .f........f.
  ............
  ....f.......
  ............
  mm........mm`, {
  me: [['guoziyi', 6, 8], ['puguhuaien', 5, 7]],
  foe: [['zhouwanqing', 6, 1, 1, 'guard'], ['spear', 5, 3, 0, 'guard'], ['infantry', 4, 4], ['infantry', 7, 4], ['archer', 4, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 9, 4], ['cavalry', 2, 4]],
  size: [4, 6], spots: [[7, 8], [4, 8], [6, 7], [7, 7], [5, 8]], choose: FRONTIER,
  win: 'zhouwanqing',
  turns: [
    [1, [], O(null, '곽자의는 군사를 일으켜 선우부를 나와 정변군을 거두고 적장 주만경을 베어 그 머리를 서울로 보냈다.'), X('puguhuaien', '성문이 열려 있습니다. 지난 싸움에서 달아난 놈들이 아직 다 못 들어갔습니다!')],
    [3, [], G('닫히기 전에 들어간다. 다만 문턱을 넘거든 창고와 민가에는 손대지 마라.')],
    [6, [startle('dayan'), weaken(0.88, 'zhouwanqing')], X('zhouwanqing', '폐하께서 곧 장안에 드신다! …어느 폐하냐고? 그야 이기는 쪽이지!')],
  ],
});

// 같은 달, 대동 병마사 설충의의 기병이 정변군을 되찾으러 왔다.
export const seventhousand = fight('되돌아온 기병 칠천', 'dayan', `
  ....f.....f...
  ..............
  ..f......f....
  ..............
  ......f.......
  ..............
  .f..........f.
  ..............
  mmm..cccc..mmm
  mmmm.c..c.mmmm`, {
  me: [['guoziyi', 6, 8], ['puguhuaien', 4, 7]],
  foe: [['xuezhongyi', 7, 1, 1], ['cavalry', 5, 2], ['cavalry', 8, 2], ['cavalry', 3, 1], ['cavalry', 11, 1], ['horsearcher', 6, 0], ['horsearcher', 9, 1], ['spear', 7, 3]],
  size: [4, 6], spots: [[7, 8], [8, 7], [5, 7], [6, 7], [7, 7]], choose: FRONTIER,
  win: 'xuezhongyi',
  turns: [
    [1, [], T(null, '대동 병마사 설충의가 정변군을 치자 곽자의는 이광필과 고준, 복고회은, 혼석지 들에게 맞아 치게 했다.'), G('저쪽은 말이 빠르고 우리는 담이 있다. 담을 등지고 버티다가 숨이 찰 때 나간다.')],
    [4, [come('cavalry-3', 'cavalry-4')], B('복고회은')(null, '배도산 아래에서 적의 기병 칠천과 맞섰다. 복고회은이 설충의의 아들을 사로잡았다.')],
    [7, [startle('dayan'), weaken(0.86, 'xuezhongyi')], T(null, '크게 깨뜨리고 그 기병 칠천을 구덩이에 묻었다. 운중을 에워싸고 마읍을 빼앗아 동형관을 열었다.')],
  ],
});

// 756년 4월, 상산의 이광필과 만나 구문성 남쪽에서 사사명과 처음 싸웠다.
export const jiumenField = fight('구문성 남쪽', 'dayan', `
  mm..cccc....
  m...c..c..f.
  ....cc.c....
  ............
  .f.......f..
  ............
  ......f.....
  ............
  rrr......f..
  rrrrr.......`, {
  me: [['guoziyi', 7, 8], ['liguangbi', 9, 8], ['hunzhen', 8, 7]],
  foe: [['shisiming', 6, 3, 1], ['caixide', 9, 3, 1], ['lilijie', 4, 4, 1], ['cavalry', 7, 4], ['cavalry', 10, 4], ['spear', 5, 5], ['infantry', 8, 3], ['archer', 5, 2, 0, 'hold'], ['horsearcher', 3, 5], ['infantry', 7, 2, 0, 'guard']],
  size: [5, 7], spots: [[6, 7], [10, 8], [6, 8], [9, 7], [10, 7]], choose: HEBEI,
  win: 'shisiming',
  turns: [
    [1, [], T(null, '이광필이 상산에서 사사명과 마흔 날 넘게 맞서다 풀이 떨어져 말이 깔개를 먹었다. 곽자의가 정형을 나와 이광필과 만나니 모두 십여만이었다.'), T('liguangbi', '사사명이 양식 길을 끊어 도움을 청했소. 와 주어 고맙소, 곽 공.')],
    [4, [weaken(0.86, 'lilijie')], T(null, '중랑장 혼감이 이입절을 쏘아 죽였다. 혼감은 혼석지의 아들이다.'), X('hunzhen', '아버지, 보셨습니까? 저 멀리 말 위에 있던 사람입니다!')],
    [7, [startle('dayan'), weaken(0.86, 'shisiming')], T(null, '사사명은 크게 져서 남은 무리를 거두어 조군으로 달아나고, 채희덕은 거록으로 달아났다.')],
  ],
});

// 같은 달, 조군. 하루 만에 성이 떨어졌다.
export const zhaoCity = fight('하루 만의 조군', 'dayan', `
  .cccccccccc.
  .c...cc...c.
  .c........c.
  .cccc..cccc.
  .rrrr..rrrr.
  ............
  ..f......f..
  ............
  .....f......
  ............`, {
  me: [['guoziyi', 6, 8], ['liguangbi', 5, 7], ['puguhuaien', 7, 7]],
  foe: [['guoxianqiu', 6, 1, 1, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['archer', 3, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 4, 2], ['infantry', 7, 2], ['infantry', 5, 5], ['cavalry', 8, 5], ['archer', 2, 2, 0, 'hold']],
  size: [5, 7], spots: [[4, 8], [7, 8], [4, 7], [8, 7], [5, 9]], choose: HEBEI,
  win: 'guoxianqiu', bonus: 12,
  turns: [
    [1, [], T(null, '하북의 백성들은 적의 사나움을 견디다 못해 곳곳에 이만, 만 명씩 모여 저마다 막고 있었다. 곽자의와 이광필의 군대가 오자 다투어 나와 힘을 보탰다.'), X('liguangbi', '해가 지기 전에 끝냅시다. 밤이 되면 군사들이 성안에서 무슨 짓을 할지 모르오.')],
    [5, [weaken(0.88, 'spear-1', 'spear-2')], G('사다리는 나중이다. 문을 지키는 창병부터 치워라. 끌려온 사람이 많으니 창을 버리면 살려 준다고 외쳐라.')],
    [8, [startle('dayan')], O(null, '적 사천 명을 사로잡아 모두 놓아 주고, 가짜 태수 곽헌구를 베었다. 얻은 병장기가 수만이었다.')],
  ],
});

// 5월, 행당. 날랜 기병 오백으로 사흘 동안 번갈아 싸움을 걸었다.
export const xingtangRiders = fight('기병 오백의 사흘', 'dayan', `
  ..............
  ..f.......f...
  ..............
  .....f........
  ..........f...
  ..............
  .f......f.....
  ..............
  .....f......f.
  ..............`, {
  me: [['guoziyi', 7, 8], ['puguhuaien', 5, 7]],
  foe: [['shisiming', 7, 0, 1], ['cavalry', 5, 1], ['cavalry', 9, 1], ['cavalry', 2, 2], ['cavalry', 12, 2], ['horsearcher', 4, 0], ['horsearcher', 11, 0], ['infantry', 6, 2], ['infantry', 8, 2]],
  size: [5, 6], spots: [[6, 8], [8, 8], [9, 7], [6, 7], [8, 7]], choose: HEBEI,
  win: { hold: 7 },
  turns: [
    [1, [], T(null, '상산으로 돌아가는데 사사명이 흩어진 군사 수만을 거두어 뒤를 밟았다. 우리가 가면 따라오고 서면 섰다. 곽자의는 날랜 기병을 뽑아 번갈아 싸움을 걸게 했다.'), G('이기지 않아도 된다. 저들이 밥을 못 먹고 잠을 못 자면 그것으로 됐다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('puguhuaien', '오백으로 수만을 놀리라니, 이런 명령은 처음입니다. 재미있군요!')],
    [5, [come('cavalry-3', 'cavalry-4', 'infantry-1', 'infantry-2'), weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '사흘 만에 행당에 이르니 적이 지쳐 물러났다.')],
  ],
});

// 물러나는 사사명을 사하에서 쳤다.
export const shaheFord = fight('사하의 물가', 'dayan', `
  .....f......
  ..f......f..
  ............
  rrrr..rrrr..
  rrrrr.rrrrr.
  ..rr...rr...
  ............
  ....f....f..
  ............
  ............`, {
  me: [['guoziyi', 5, 8], ['puguhuaien', 6, 7], ['liguangbi', 8, 8]],
  foe: [['shisiming', 5, 1, 1], ['spear', 5, 3, 0, 'guard'], ['cavalry', 4, 6], ['cavalry', 9, 6], ['infantry', 5, 5], ['infantry', 6, 2], ['archer', 4, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['horsearcher', 10, 2]],
  size: [5, 7], spots: [[4, 8], [7, 8], [4, 7], [7, 7], [6, 8]], choose: HEBEI,
  win: 'shisiming',
  turns: [
    [1, [], O(null, '적이 지쳐 물러나자 우리 군사가 올라타 사하에서 또 깨뜨렸다.'), G('물을 반쯤 건넜을 때다. 앞서간 놈은 돌아오지 못하고 뒤에 선 놈은 건너지 못한다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2')], X('shisiming', '사흘을 쫓은 게 누구였더냐? 이제 보니 우리가 쫓긴 것이구나!')],
    [7, [startle('dayan')], T(null, '안녹산은 사사명이 졌다는 말을 듣고 채희덕에게 이만, 우정개에게 만여 명을 주어 보탰다. 모두 오만이 넘었고, 다섯에 하나는 동라와 예락하의 날랜 군사였다.')],
  ],
});

// 항양. 낮에는 군사를 벌여 보이고 밤에는 진영을 쳤다.
export const sleeplessHengyang = fight('잠 못 드는 항양', 'dayan', `
  ............
  ..ccc...ccc.
  ..c.......c.
  ............
  .....f......
  ............
  ............
  rrrrrr.rrrrr
  ...cccccc...
  ...c....c...`, {
  theme: 'night', me: [['guoziyi', 6, 8], ['puguhuaien', 6, 6]],
  foe: [['niutingjie', 9, 2, 1, 'guard'], ['caixide', 3, 2, 1, 'guard'], ['infantry', 5, 2], ['infantry', 7, 2], ['spear', 4, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 2, 1, 0, 'hold'], ['archer', 10, 1, 0, 'hold'], ['cavalry', 6, 1], ['cavalry', 11, 4]],
  size: [6, 7], spots: [[5, 8], [7, 8], [5, 6], [7, 6], [6, 9]], choose: `liguangbi ${HEBEI}`,
  win: 'niutingjie caixide',
  turns: [
    [1, [], T(null, '곽자의는 항양에서 도랑을 깊이 파고 담을 높였다. 적이 오면 지키고 가면 쫓았다. 낮에는 군사를 벌여 보이고 밤에는 그 진영을 치니 적이 쉬지 못했다.'), N('guoziyi', '저들은 군사가 늘었으니 우리를 쉽게 볼 것이다. 쉽게 보면 마음이 단단하지 않다. 싸우면 이긴다.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'spear-1')], X('niutingjie', '또 북소리냐! 어젯밤에는 북만 치고 갔는데, 오늘은 진짜냐 가짜냐?')],
    [7, [startle('dayan'), weaken(0.88, 'niutingjie', 'caixide')], X('puguhuaien', '오늘은 진짜다!')],
  ],
});

// 5월 29일, 가산. 하북의 형세를 뒤집은 싸움이다.
export const jiashanNoon = fight('가산의 대낮', 'dayan', `
  mmmm......mmmm
  mm..........mm
  m....f...f...m
  ..............
  ..............
  ....f....f....
  ..............
  ..............
  mm....f.....mm
  mmmm......mmmm`, {
  me: [['guoziyi', 6, 8], ['liguangbi', 8, 8], ['puguhuaien', 5, 7]],
  foe: [['shisiming', 7, 1, 1, 'guard'], ['caixide', 4, 2, 1], ['yinziqi', 10, 2, 1], ['cavalry', 5, 3], ['cavalry', 9, 3], ['cavalry', 3, 3], ['cavalry', 11, 3], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 7, 4], ['horsearcher', 5, 1], ['horsearcher', 9, 1]],
  size: [7, 8], spots: [[7, 8], [6, 7], [8, 7], [7, 7], [9, 8]], choose: HEBEI,
  win: 'shisiming',
  turns: [
    [1, [], T('liguangbi', '적이 지쳤습니다. 이제 나가 싸울 만합니다.'), G('낮이다. 오늘은 숨을 것도 속일 것도 없다. 북을 쳐라!')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], O(null, '곽자의와 이광필은 복고회은, 혼석지, 진회광을 거느리고 가산에 진을 쳤다. 사사명과 채희덕, 윤자기도 진을 이루고 왔다.')],
    [8, [startle('dayan'), weaken(0.84, 'shisiming')], T(null, '크게 깨뜨려 사만을 베었다. 사사명은 말에서 떨어져 상투가 풀린 채 맨발로 달아나, 저물녘에 부러진 창을 짚고 진영에 돌아갔다가 박릉으로 달아났다.'), O(null, '하북의 십여 고을이 모두 적의 장수를 죽이고 관군을 맞았다.')],
  ],
});

// 756년 11월, 유림하 북쪽. 장안에서 달아난 동라의 추장이 여러 부족을 꾀어 영무를 노렸다.
export const yulinRiver = fight('유림하의 북쪽', 'turk', `
  ..f.........f.
  ..............
  .....f........
  ..............
  ...........f..
  ..f...........
  rrrrr..rrrrrrr
  rrrrrr..rrrrrr
  ..............
  .....f....f...`, {
  me: [['guoziyi', 7, 8], ['puguhuaien', 6, 8]],
  foe: [['ashinacongli', 7, 1, 1, 'guard'], ['tuoluoChief', 4, 2, 1], ['cavalry', 6, 3], ['cavalry', 9, 3], ['horsearcher', 3, 4], ['horsearcher', 10, 2], ['cavalry', 2, 2], ['horsearcher', 8, 1], ['infantry', 7, 5], ['cavalry', 12, 4]],
  size: [6, 7], spots: [[5, 8], [8, 8], [9, 8], [6, 9], [7, 9]], choose: `gelouzhi ${HEBEI}`,
  win: 'ashinacongli tuoluoChief',
  turns: [
    [1, [], T(null, '아사나종례가 구성부와 여섯 호주의 무리 수만을 꾀어 경략군 북쪽에 모이니, 곽자의가 천덕군에서 군사를 내었다. 회흘의 군대가 대한곡에 이르러 함께했다.'), T(null, '복고회은의 아들 복고분이 싸우다 항복했다가 빠져나와 돌아왔다. 회은은 꾸짖고 아들을 베었다. 장수와 군사들이 두려워 떨며 모두 하나가 백을 당했다.')],
    [3, [], X('puguhuaien', '…아무 말씀도 마십시오. 앞장서겠습니다.'), G('오늘은 내 곁에 있게. 이것은 명령일세.')],
    [7, [startle('turk'), weaken(0.86, 'ashinacongli', 'tuoluoChief')], T(null, '유림하 북쪽에서 크게 깨뜨려 삼만을 베고 만 명을 사로잡으니 하곡이 모두 평안해졌다.')],
  ],
});
