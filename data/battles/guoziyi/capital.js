import { B, CAPITAL, G, N, O, RIVERS, T, X, come, fight, startle, weaken } from './kit.js';

// 757년 2월 11일 밤, 하동성(포주). 적에게 붙잡힌 관리들이 안에서 문을 열었다.
export const hedongNight = fight('하동의 밤 성문', 'dayan', `
  rr.ccccccc.m
  rr.c.....c.m
  rr.c..c..c..
  rr.c.....c..
  rr.cccc.cc..
  rr..........
  r....f...f..
  r...........
  ............
  rrr......f..`, {
  theme: 'night', me: [['guoziyi', 6, 8], ['zhaofu', 7, 5]],
  foe: [['cuiqianyou', 6, 1, 1, 'guard'], ['infantry', 5, 3], ['infantry', 8, 3], ['spear', 7, 4, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['infantry', 4, 2], ['spear', 7, 2, 0, 'guard'], ['cavalry', 10, 6], ['cavalry', 3, 6]],
  size: [6, 7], spots: [[7, 8], [5, 8], [7, 7], [6, 7], [8, 7], [8, 8]], choose: 'puguhuaien hanmin ' + RIVERS.replace('zhaofu ', ''),
  win: 'cuiqianyou',
  turns: [
    [1, [], T(null, '하동은 두 서울 사이의 목이었다. 곽자의는 몰래 사람을 들여보내 적에게 잡혀 있던 당나라 관리들과 짜고, 관군이 오면 안에서 돕기로 했다.'), O('zhaofu', '파수꾼을 베고 문을 열었습니다. 저와 한민, 서경, 이장봉 넷입니다. 어서 드십시오!')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'spear-1')], T(null, '사호 한민 등이 성을 뒤집어 관군을 맞고 적 천 명 가까이를 죽였다. 최건우는 성을 넘어 빠져나가 성 북쪽의 군사로 성을 쳤다.')],
    [7, [startle('dayan'), weaken(0.86, 'cuiqianyou')], X('cuiqianyou', '동관에서 이십만을 깬 나를 서기 네 놈이 몰아낸단 말이냐!')],
  ],
});

// 달아나는 최건우를 안읍까지 쫓았다.
export const anyiGate = fight('안읍의 내린 문', 'dayan', `
  mmmm.cccc.mm
  mmm..c..c..m
  mm...c..c...
  .....c.cc...
  ............
  ..f.......f.
  ............
  .....f......
  ............
  mm.......mmm`, {
  me: [['guoziyi', 6, 8], ['puguhuaien', 5, 7]],
  foe: [['cuiqianyou', 8, 4, 1], ['cavalry', 6, 5], ['cavalry', 10, 5], ['spear', 7, 5], ['infantry', 5, 4], ['infantry', 9, 4], ['archer', 4, 3], ['archer', 9, 2], ['infantry', 4, 5]],
  size: [6, 7], spots: [[7, 8], [4, 8], [6, 7], [7, 7], [5, 8], [4, 7]], choose: RIVERS,
  win: 'cuiqianyou', bonus: 10,
  turns: [
    [1, [], T(null, '최건우가 달아나자 곽자의가 쫓아가 쳐서 사천을 베고 오천을 사로잡았다.'), G('성안 사람들이 어느 편인지 모른다. 문 앞에서 끝내자.')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2', 'archer-1')], T(null, '최건우가 안읍에 이르니 고을 사람들이 문을 열어 맞아들였다. 반쯤 들어갔을 때 문을 내리고 쳐서 들어온 이를 다 죽였다.')],
    [7, [startle('dayan'), weaken(0.86, 'cuiqianyou')], T(null, '최건우는 아직 들어가지 않았던 덕에 백경령 길로 달아났다. 이로써 하동이 평정되었다.')],
  ],
});

// 3월, 안수충이 기병 이만으로 하동을 되찾으러 왔다.
export const twentyThousand = fight('안수충의 기병 이만', 'dayan', `
  ...f......f...
  ..............
  .f..........f.
  ..............
  ......f.......
  ..............
  ...f......f...
  ..............
  rrr.cccccc.rrr
  rrr.c....c.rrr`, {
  me: [['guoziyi', 7, 8], ['puguhuaien', 6, 7]],
  foe: [['anshouzhong', 7, 1, 1], ['cavalry', 5, 2], ['cavalry', 9, 2], ['cavalry', 3, 1], ['cavalry', 11, 1], ['cavalry', 7, 3], ['horsearcher', 4, 0], ['horsearcher', 10, 0], ['cavalry', 1, 3], ['cavalry', 13, 3]],
  size: [6, 7], spots: [[5, 8], [8, 8], [8, 7], [5, 7], [7, 7], [6, 8]], choose: RIVERS,
  win: 'anshouzhong',
  turns: [
    [1, [], T(null, '안수충이 기병 이만을 거느리고 하동을 쳤다.'), G('동관에서 잃은 군사가 만 명이다. 그 빈자리를 보고 온 것이다. 비지 않았다는 것을 보여 주자.')],
    [4, [come('cavalry-6', 'cavalry-7')], X('anshouzhong', '성 뒤에 숨은 줄 알았더니 나와 있구나! 달려라! 창끝이 닿기 전에 짓밟아라!')],
    [8, [startle('dayan'), weaken(0.86, 'anshouzhong')], T(null, '곽자의가 쳐서 쫓아내니 팔천을 베고 오천을 사로잡았다.')],
  ],
});

// 4월, 봉상으로 가는 길. 삼원 북쪽의 백거에서 이귀인의 철기 오천을 기다렸다.
export const whiteCanal = fight('백거의 유운교', 'dayan', `
  ..f.......f...
  ..............
  .....f........
  rrrrrr.rrrrrrr
  rrrrrr.rrrrrrr
  ..f........f..
  ..............
  .......f......
  .f..........f.
  ..............`, {
  me: [['guoziyi', 7, 8], ['puguhuaien', 10, 6], ['wangzhongsheng', 3, 6]],
  foe: [['liguiren', 7, 2, 1], ['cavalry', 6, 5], ['cavalry', 7, 5], ['cavalry', 6, 4], ['cavalry', 6, 2], ['cavalry', 8, 1], ['horsearcher', 5, 1], ['horsearcher', 9, 2], ['cavalry', 5, 6], ['cavalry', 4, 1]],
  size: [6, 8], spots: [[4, 7], [9, 7], [8, 8], [6, 8], [11, 6], [2, 7]], choose: RIVERS.replace('wangzhongsheng ', ''),
  win: 'liguiren',
  turns: [
    [1, [], T(null, '곽자의가 군사를 거느리고 봉상으로 가는데 이귀인이 철기 오천으로 삼원 북쪽에서 막았다. 곽자의는 복고회은과 왕중승, 혼석지, 이약유에게 백거의 유운교에 숨어 기다리게 했다.'), G('다리가 하나다. 다 건너게 두지 말고, 다 못 건너게도 하지 마라. 반이면 된다.')],
    [3, [weaken(0.84, 'cavalry-1', 'cavalry-2', 'cavalry-3')], X('puguhuaien', '반이 건넜다! 갈대에서 일어나라!')],
    [7, [startle('dayan'), weaken(0.86, 'liguiren')], T(null, '적이 거의 다 죽거나 다쳤다. 이귀인은 물에 뛰어들어 헤엄쳐 달아났다.')],
  ],
});

// 5월 6일, 청거. 거짓으로 달아나는 적을 쫓다가 크게 졌다. 무공 쪽으로 빠져나가면 이긴다.
export const clearCanal = fight('청거의 긴 뱀', 'dayan', `
  mmm...f.....mm
  mm...........m
  .......f......
  ..............
  ...f......f...
  ..............
  rrrr..rrrrr.rr
  rrrr..rrrrr.rr
  .....f........
  ..............`, {
  me: [['guoziyi', 9, 4], ['wangsili', 10, 3], ['puguhuaien', 8, 3]],
  foe: [['anshouzhong', 12, 2, 1], ['liguiren', 12, 5, 1], ['cavalry', 11, 1], ['cavalry', 12, 4], ['cavalry', 9, 1], ['cavalry', 11, 7], ['cavalry', 6, 2], ['horsearcher', 11, 6], ['cavalry', 5, 4], ['spear', 4, 7, 0, 'guard'], ['horsearcher', 7, 1], ['spear', 5, 6, 0, 'guard']],
  size: [6, 8], spots: [[8, 4], [9, 3], [10, 4], [8, 5], [9, 5], [7, 4]], choose: CAPITAL.replace('wangsili ', '').replace('lisiye yehu ', ''),
  win: { reach: [[0, 8], [0, 9], [1, 9]], to: '무공으로 가는 길' }, bonus: 12,
  turns: [
    [1, [], T(null, '이레 동안 맞서다가 안수충이 거짓으로 물러났다. 곽자의가 모든 군사로 쫓으니, 적은 날랜 기병 구천으로 긴 뱀 같은 진을 쳤다.'), T(null, '가운데를 치자 머리와 꼬리가 두 날개가 되어 양쪽에서 죄어들었다. 관군이 크게 무너졌다.'), G('내가 속았다. 병장기는 버려도 좋다. 사람을 데리고 서쪽으로, 무공으로 간다!')],
    [4, [come('spear-1', 'spear-2')], O(null, '무리가 크게 무너져 병장기를 모두 청거 위에 버렸다.')],
    [7, [], X('anshouzhong', '하하! 삭방의 늙은 여우가 꼬리를 다 버리고 가는구나!'), X('puguhuaien', '웃게 두십시오. 살아서 갚으면 됩니다.')],
  ],
});

// 9월 27일, 장안 서쪽의 향적사. 십오만과 십만이 하루를 싸웠다.
export const xiangjiTemple = fight('향적사의 북쪽', 'dayan', `
  ...f......f...
  ..............
  ..............
  ......f.......
  ..............
  ............f.
  .f............
  ..............
  rr...ccc....mm
  rrr..c.c...mmm`, {
  me: [['guoziyi', 7, 7], ['lisiye', 7, 5], ['puguhuaien', 10, 6], ['yehu', 11, 7]],
  foe: [['anshouzhong', 7, 0, 1, 'guard'], ['liguiren', 7, 2, 1], ['tianqianzhen', 3, 1, 1], ['cavalry', 6, 3], ['cavalry', 8, 3], ['cavalry', 12, 2], ['cavalry', 13, 3], ['spear', 5, 2], ['spear', 9, 2], ['infantry', 4, 2], ['infantry', 10, 1], ['archer', 6, 1, 0, 'hold'], ['archer', 8, 1, 0, 'hold']],
  size: [7, 9], spots: [[6, 7], [8, 7], [5, 7], [6, 6], [8, 6], [9, 7], [4, 7]], choose: CAPITAL.replace('lisiye yehu ', ''),
  win: 'anshouzhong liguiren',
  turns: [
    [1, [], T(null, '이사업이 앞, 곽자의가 가운데, 왕사례가 뒤에 섰다. 이귀인이 싸움을 걸고 물러나자 관군이 쫓다가 그 진에 바싹 붙었다. 적이 한꺼번에 나아오니 관군이 놀라 어지러워졌다.'), T('lisiye', '오늘 이 몸을 적의 먹이로 주지 않으면 한 사람도 남지 못한다!')],
    [3, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'liguiren')], T(null, '이사업이 웃통을 벗고 긴 칼을 쥐고 진 앞에 서서 크게 외치며 치니, 그 칼을 맞은 사람과 말이 모두 부서졌다. 앞 군대가 저마다 긴 칼을 쥐고 담장처럼 나아갔다.')],
    [5, [weaken(0.84, 'cavalry-3', 'cavalry-4')], T(null, '적이 진 동쪽에 기병을 숨겨 관군의 뒤를 치려 했다. 복고회은이 회흘을 이끌고 쳐서 거의 다 없앴다.'), X('yehu', '숨은 놈들은 다 찾았소. 이제 저 큰 진의 등을 치러 가오!')],
    [9, [startle('dayan'), weaken(0.84, 'anshouzhong')], T(null, '낮부터 저녁까지 육만을 베었다. 남은 무리가 성으로 달아나 밤새 시끄러운 소리가 그치지 않았다. 이튿날 대군이 장안에 들어갔다.')],
  ],
});

// 동관까지 쫓아가 화음과 홍농을 되찾았다.
export const tongguanRoad = fight('동관까지', 'dayan', `
  mmmmm.ccc.mm
  mmmm..c.c..m
  mmm...c.c..m
  mm.........m
  m...f.....rr
  .........rrr
  ..f.....rrrr
  .......rrrrr
  ......rrrrrr
  ....rrrrrrrr`, {
  me: [['guoziyi', 2, 8], ['puguhuaien', 3, 7]],
  foe: [['tianqianzhen', 7, 1, 1, 'guard'], ['spear', 7, 3, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['infantry', 5, 5], ['infantry', 7, 5], ['cavalry', 4, 5], ['cavalry', 8, 4], ['archer', 6, 1, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['infantry', 5, 3]],
  size: [6, 8], spots: [[1, 8], [3, 8], [2, 7], [1, 7], [4, 8], [2, 9]], choose: CAPITAL,
  win: 'tianqianzhen', bonus: 12,
  turns: [
    [1, [], T(null, '곽자의가 번족과 한족의 군사를 이끌고 적을 쫓아 동관에 이르러 오천을 베고 화음과 홍농 두 고을을 되찾았다.'), G('봄에 여기서 간이를 잃었다. …가자. 이번에는 문을 닫아걸고 나올 것이다.')],
    [5, [weaken(0.88, 'spear-1', 'spear-2')], X('tianqianzhen', '장안에서 여기까지 한 번도 쉬지 않고 왔단 말이냐? 저 늙은이는 말도 잠을 안 자나!')],
    [8, [startle('dayan')], T(null, '관동에서 잡혀 온 이들을 모두 베라 하자 감찰어사 이면이 말했다. “적에게 더럽혀진 이가 천하의 반입니다. 다 죽이면 적을 따르라고 내모는 것입니다.” 황제가 급히 놓아 주게 했다.')],
  ],
});

// 10월 15일, 섬주 서쪽의 신점. 산을 등진 십오만과 싸웠다.
export const xindianDust = fight('신점의 흙먼지', 'dayan', `
  mmmmmm...mmmm
  mmm.........m
  mm....f......
  m............
  .............
  ......f......
  ..........f..
  ..f..........
  .............
  rrrrrrrrrrrrr`, {
  me: [['guoziyi', 5, 8], ['lisiye', 7, 7], ['yehu', 11, 4]],
  foe: [['zhangtongru', 7, 1, 1, 'guard'], ['yanzhuangTang', 5, 1, 1, 'guard'], ['cavalry', 6, 5], ['cavalry', 8, 5], ['cavalry', 4, 4], ['cavalry', 9, 3], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 5, 3], ['infantry', 7, 4], ['archer', 6, 1, 0, 'hold'], ['archer', 8, 1, 0, 'hold'], ['horsearcher', 3, 3]],
  size: [7, 9], spots: [[4, 8], [6, 8], [5, 7], [6, 7], [3, 8], [8, 8], [12, 5]], choose: 'puguhuaien ' + CAPITAL.replace('lisiye yehu ', ''),
  win: 'zhangtongru yanzhuangTang',
  turns: [
    [1, [], T(null, '적은 산을 등지고 진을 쳤다. 곽자의가 처음 싸워 불리하니 적이 쫓아 산을 내려왔다.'), N(null, '적이 이백 기로 덮쳤다가 싸우지도 않고 달아났다. 곽자의가 모든 군사로 그 진을 가로지르자 적이 두 날개를 벌려 감싸니 관군이 물러섰다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], G('또 두 날개로군. 청거에서 배운 수다. 이번에는 우리 등 뒤가 아니라 저들 등 뒤를 보아라!')],
    [6, [startle('dayan'), weaken(0.84, 'zhangtongru', 'yanzhuangTang')], T(null, '회흘이 남쪽 산에서 그 등을 치며 누런 먼지 속에서 화살 여남은 대를 쏘았다. 적이 놀라 돌아보며 말했다. “회흘이 왔다!” 마침내 무너졌다.')],
  ],
});
