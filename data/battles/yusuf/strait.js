import { D, EAST, FOUR, G, H, HILLS, M, Q, SPAIN, X, come, fight, startle, weaken } from './kit.js';

// 1070~1090년. 물루야강에서 톨레도까지

// 1070년 끝. 물루야강 가의 우타트
export const wattat = fight('물루야강 위의 우타트', 'zenata', `
  .ccc.....ccc.
  .c.c.....c.c.
  .c.c.....c.c.
  .......f.....
  ..f.......f..
  .............
  sss.rrr.sssss
  .............
  ..f.......f..
  .............
  .............`, {
  region: 'highland',
  name: '우타트',
  me: [['yusuf', 6, 9], ['harunYU', 5, 9]],
  foe: [['wattatYU', 2, 2, 2, 'hold'], ['muluyaYU', 10, 2, 1, 'hold'], ['spear', 4, 4, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 2, 3, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['infantry', 5, 3], ['infantry', 8, 3], ['horsearcher', 11, 4], ['cavalry', 1, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: FOUR,
  win: 'muluyaYU wattatYU',
  turns: [
    [1, [], Q(null, '히즈라력 463년 사파르 달에 그는 물루야 땅으로 나가 우타트의 성들을 얻었다.'), X('harunYU', '성이 하나가 아닙니다. 이웃끼리 마주 보고 지어 놓고, 서로 믿지 못해 문도 마주 냈답니다.'), G('그럼 하나씩 물어보자. 누구를 더 못 믿는지.')],
    [4, [come('cavalry-1', 'horsearcher-1', 'infantry-1', 'infantry-2')], X('muluyaYU', '강물이 불면 저놈들은 못 돌아간다. 비가 올 때까지만 버텨라!')],
    [7, [weaken(0.84, 'wattatYU', 'muluyaYU')], X('wattatYU', '건너편 성에서 왜 도우러 안 오나? …하긴, 나라도 안 갔겠다.')],
  ],
});

// 1072~1073년. 탕헤르 언저리의 뎀나
export const demna = fight('탕헤르 언저리의 뎀나', 'zenata', `
  .f.........f.
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..cc.ccc.cc..
  .............
  ....f...f....
  .............
  .rr..rr..rrr.
  .............
  ..f.......f..
  .............`, {
  region: 'mediterranean',
  name: '뎀나',
  me: [['yusuf', 6, 10], ['yubaYU', 5, 10]],
  foe: [['demnaYU', 6, 2, 2, 'hold'], ['maghrawaYU', 6, 5, 1], ['spear', 4, 4, 0, 'guard'], ['spear', 8, 4, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['infantry', 4, 3], ['infantry', 8, 3], ['cavalry', 1, 4], ['cavalry', 11, 4], ['infantry', 9, 6]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: FOUR,
  win: 'maghrawaYU demnaYU',
  turns: [
    [1, [], H(null, '페스에서 달아난 마그라와 사람들이 뎀나에 숨었다. 유수프는 그곳을 에워싸고 탕헤르의 수쿠트에게 도우라고 했다.'), D(null, '이븐 할둔은 책의 한 곳에서 이 일을 히즈라력 471년으로 적었으나, 번역한 이는 히즈라력 465년, 곧 1072~1073년이 맞다고 고쳤다.'), X('yubaYU', '도와 달라는 편지에 답이 없습니다. 심부름꾼이 밥만 잘 얻어먹고 왔습니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('maghrawaYU', '페스에서 도망쳐 여기까지 왔다. 이제 뒤는 바다다. 더 갈 데가 없어!')],
    [7, [weaken(0.84, 'demnaYU', 'maghrawaYU')], X('demnaYU', '탕헤르에서 돕는다더니, 안개만 왔구나.')],
  ],
});

// 1074~1075년. 타자 둘레의 산지
export const ghiyata = fight('기야타의 고갯길', 'ghomara', `
  mm.f.....f.mm
  mmm.......mmm
  mm...f.f...mm
  .............
  .mm..f...mm..
  .mmm....mmm..
  ......f......
  ..f.......f..
  .............
  m...........m
  .............`, {
  region: 'highland',
  name: '기야타',
  me: [['yusuf', 6, 9], ['dawudYU', 5, 9]],
  foe: [['ghiyataYU', 6, 1, 2, 'hold'], ['mekudYU', 6, 4, 1], ['archer', 4, 2], ['archer', 8, 2], ['spear', 5, 5, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['infantry', 4, 3], ['infantry', 8, 3], ['infantry', 0, 5], ['infantry', 12, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: HILLS,
  win: 'mekudYU ghiyataYU',
  turns: [
    [1, [], Q(null, '히즈라력 467년에 그는 기야타와 베니 메쿠드, 베니 레히나의 산들을 얻었고, 거기 살던 많은 사람이 죽었다.'), X('dawudYU', '동쪽으로 가는 길은 이 고개뿐입니다. 여기 사람들은 지나가는 이에게 값을 받아 살아왔고요.'), G('값을 물으러 왔는데 돌부터 굴러오는군.')],
    [4, [come('infantry-3', 'infantry-4', 'archer-1', 'archer-2')], X('mekudYU', '길을 지키는 건 우리 할아버지의 할아버지 때부터다. 통행료를 내라!')],
    [7, [weaken(0.84, 'ghiyataYU', 'mekudYU')], X('ghiyataYU', '왕은 지나가고 산은 남는다. 두고 봐라, 우리 아이들이 또 여기 앉아 있을 거다.')],
  ],
});

// 1080년. 게르시프와 멜리야, 나쿠르
export const nakur = fight('리프의 바닷가 나쿠르', 'zenata', `
  sssssssssssss
  ssss....sssss
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..cccc.cccc..
  .............
  .f.........f.
  .....f.......
  .............
  ..f.......f..
  .............`, {
  region: 'mediterranean',
  name: '나쿠르',
  me: [['yusuf', 6, 10], ['salihYU', 5, 10]],
  foe: [['nakurYU', 6, 3, 2, 'hold'], ['garsifYU', 6, 6, 1], ['spear', 6, 5, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 4, 6], ['infantry', 8, 6], ['cavalry', 1, 6], ['cavalry', 11, 6], ['horsearcher', 10, 8], ['infantry', 7, 3]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: EAST,
  win: 'garsifYU nakurYU',
  turns: [
    [1, [], H(null, '유수프는 리프로 들어가 게르시프와 멜리야를 비롯한 도시들을 얻고, 나쿠르를 무너뜨렸다.'), D(null, '『루드 알키르타스』에는 무너진 도시가 타크루르로 적혀 있다. 여기서는 이븐 할둔이 적은 나쿠르를 따랐다.'), X('salihYU', '아주 오래된 도시라고 합니다. 바다 도적에게도 견뎠다는데요.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('garsifYU', '게르시프는 졌어도 나는 아직 안 졌다! 말을 몰아라!')],
    [7, [weaken(0.84, 'nakurYU', 'garsifYU')], X('nakurYU', '배를 띄워라. 사람부터 태워. 책이랑 그릇은… 사람부터 태우라니까!')],
  ],
});

// 1081년. 마그라와의 마지막 큰 도시
export const tlemcen = fight('올리브 숲의 틀렘센', 'zenata', `
  mmm.f...f.mmm
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .c.........c.
  .ccccc.ccccc.
  .............
  .f..f...f..f.
  .............
  f...........f
  .............
  .............`, {
  region: 'mediterranean',
  name: '틀렘센',
  me: [['yusuf', 6, 10], ['mazdaliYU', 5, 10]],
  foe: [['abbasYU', 6, 2, 2, 'hold'], ['tlemcenYU', 6, 5, 1], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['archer', 6, 4, 0, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['cavalry', 2, 6], ['cavalry', 10, 6], ['infantry', 4, 7], ['infantry', 8, 7], ['horsearcher', 11, 8]],
  size: [5, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: EAST,
  win: 'tlemcenYU abbasYU',
  turns: [
    [1, [], H(null, '유수프는 우즈다와 베니 이즈나센의 땅을 거쳐 틀렘센으로 갔다. 성에는 마그라와의 압바스 이븐 야흐야가 있었다.'), X('mazdaliYU', '두 해 전 마즈달리 장군의 원정 때 저 성주의 아들 야알라가 죽었습니다. 벌써부터 장군의 이름을 부릅니다.'), G('이번에는 내가 왔다고 전하라. 그 장군을 찾으려고 문을 열지 말라고도.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('abbasYU', '마즈달리가 왔느냐! 내 아들의 이름을 아느냐? 야알라다. 똑똑히 외워라!')],
    [7, [weaken(0.84, 'abbasYU', 'tlemcenYU')], X('tlemcenYU', '페스에서 온 사람들이 울면서 그러더군. 저 북이 울리면 이레 안에 문이 열린다고.')],
  ],
});

// 1086년 10월 23일. 바다호스 근처의 잘라카
export const zallaqa = fight('잘라카의 금요일', 'castile', `
  .ff..........f.
  ....f.....f....
  ...............
  .f...........f.
  ...............
  .......f.......
  rrrr..rrr..rrrr
  ...............
  ..f.........f..
  ...............
  ....f.....f....
  ...............`, {
  region: 'mediterranean',
  build: 'west',
  me: [['yusuf', 9, 11], ['mutamidYU', 4, 8], ['dawudYU', 9, 8]],
  foe: [['alfonsoYU', 10, 4, 2], ['alvarYU', 4, 4, 1], ['sanchoYU', 6, 4, 1], ['campYU', 7, 1, 1, 'hold'], ['cavalry', 3, 5], ['cavalry', 5, 5], ['cavalry', 9, 5], ['cavalry', 11, 5], ['infantry', 2, 4], ['infantry', 12, 4], ['spear', 6, 2, 0, 'guard'], ['spear', 8, 2, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 9, 2, 0, 'guard']],
  size: [6, 7], spots: [[7, 10], [8, 10], [10, 11], [8, 11], [11, 10], [6, 9], [11, 9]], choose: SPAIN,
  win: 'campYU alvarYU alfonsoYU',
  turns: [
    [1, [], M(null, '월요일에 싸우자던 알폰소의 기병이 금요일 기도 때 달려들었다. 마라쿠시는 무타미드가 기습을 의심해 미리 병사들을 무장시켜 둔 덕분에 무라비트군이 말을 탈 시간을 벌었다고 전한다.'), X('mutamidYU', '다들 바다호스로 달아났소! 나는 못 가오. 말이 셋째인데, 이놈은 뒤로 가는 법을 모르오!'), G('다우드, 앞을 버텨라. 나는 저들이 비워 둔 데로 간다.')],
    [4, [startle('castile'), come('infantry-1', 'infantry-2')], Q(null, '유수프는 렘투나 사람들과 함께 알폰소의 진영으로 곧장 달려가 불을 질렀다. 깃발을 펴고 북을 치며 나아갔다.'), X('alfonsoYU', '저 연기는 뭐냐? …우리 천막이라고? 말 머리를 돌려라!')],
    [7, [weaken(0.84, 'alfonsoYU', 'alvarYU', 'sanchoYU', 'campYU')], Q('yusuf', '굳세어라. 참아라. 오늘 죽는 사람은 상을 받고, 죽지 않는 사람도 큰 상을 받는다.'), X('alvarYU', '전하, 말에서 떨어지시면 안 됩니다! 저 산까지만 가십시오. 산까지만요!')],
  ],
});

// 1088년. 넉 달을 버틴 바위 위의 성
export const aledo = fight('알레도의 넉 달', 'castile', `
  mmf........fmm
  mm.cccccccc..m
  m..c......c..m
  m..c......c...
  ...ccc.cccc...
  mmm........mmm
  mm...f...f..mm
  ..............
  .f..........f.
  ..............
  ..............`, {
  region: 'mediterranean',
  build: 'west', name: '알레도',
  me: [['yusuf', 6, 9], ['mutamidYU', 4, 9], ['wassuYU', 7, 9]],
  foe: [['garciaYU', 6, 2, 2, 'hold'], ['towerYU', 6, 4, 1], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['spear', 6, 3], ['infantry', 5, 5], ['infantry', 8, 5], ['cavalry', 12, 3], ['cavalry', 1, 4]],
  size: [5, 6], spots: [[5, 9], [8, 9], [9, 9], [5, 10], [7, 10]], choose: SPAIN,
  win: 'towerYU garciaYU',
  turns: [
    [1, [], Q(null, '성은 넉 달 동안 밤낮으로 공격을 받았다. 부른 토후 가운데 온 사람은 둘뿐이었다.'), D(null, '『루드 알키르타스』와 이븐 할둔은 히즈라력 481년, 곧 1088년의 일로 적고, 도지는 1090년 봄으로 보았다.'), X('wassuYU', '저 위에는 샘이 없습니다. 제가 우물을 좀 압니다. 빗물 받는 통이 마르면 끝납니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('towerYU', '왕께서 오신다! 겨울까지만 버티면 오신다!')],
    [7, [weaken(0.84, 'garciaYU', 'towerYU')], X('mutamidYU', '저쪽 천막에서 이븐 라시크가 나를 보고 웃었소. 성은 그만 보고 저자부터 어떻게 좀 해 주시오.'), G('성 하나에 군대가 셋이고, 싸움은 넷이로군.')],
  ],
});

// 1090년. 아무 토후도 오지 않은 톨레도 공격
export const toledo = fight('타호강이 감싼 톨레도', 'castile', `
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..ccc.ccccc..
  s...........s
  ss.........ss
  .sssrrrsssss.
  .............
  ..f.......f..
  .....f.......
  .............
  .............`, {
  region: 'mediterranean',
  name: '톨레도',
  me: [['yusuf', 6, 10], ['sirYU', 4, 10]],
  foe: [['alfonsoYU', 6, 1, 2, 'hold'], ['bridgeYU', 5, 4, 1], ['spear', 5, 3, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['infantry', 7, 4], ['infantry', 4, 5], ['cavalry', 6, 5], ['cavalry', 8, 5], ['spear', 7, 7]],
  size: [5, 6], spots: [[5, 10], [7, 10], [8, 10], [9, 10], [5, 11], [7, 11]], choose: SPAIN,
  win: 'bridgeYU alfonsoYU',
  turns: [
    [1, [], Q(null, '히즈라력 483년에 유수프는 세 번째로 바다를 건너 톨레도까지 갔다. 안달루스의 토후는 아무도 도우러 오지 않았다.'), X('sirYU', '기다릴까요? 깃발 꽂을 자리도 비워 두었는데요.'), G('비워 둬라. 누가 안 왔는지 잘 보이게.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('bridgeYU', '강이 세 쪽을 지킨다! 다리만 막아라, 다리만!')],
    [7, [weaken(0.84, 'alfonsoYU', 'bridgeYU')], X('alfonsoYU', '저 늙은이는 여든이 넘었다던데, 왜 아직 말 위에 있나?'), D(null, '여든이 넘었다는 나이는 히즈라력 400년에 태어났다는 말을 그대로 믿을 때의 셈이다.')],
  ],
});
