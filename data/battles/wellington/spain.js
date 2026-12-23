import { B, G, H, M, N, O, X, come, fight, startle, weaken } from './kit.js';

// 1812년. 두 성을 빼앗고 살라망카에서 이기고 마드리드에 들어갔다가, 부르고스에서 물러난 해. 오만의 『반도 전쟁사』 5·6권을 따른다.

// 1812년 1월 8일 밤. 르노 보루
export const renaud = fight('눈밭의 르노 보루', 'france', `
  ff......ccc
  f......cc.c
  ....ccc....
  ....c.c....
  ......c....
  ....c.c....
  ....ccc....
  f......cc.c
  ff......ccc`, {
  theme: 'snow',
  me: [['colborne', 1, 4]],
  foe: [['redoubtRenaud', 5, 4, 4, 'hold'], ['musket', 5, 3, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['cannon', 9, 4, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 5]], choose: 'craufurd napierG kincaid barnard fletcherR harrySmith guthrie rossH',
  win: 'redoubtRenaud', bonus: 6,
  turns: [
    [1, [], O(null, '1812년 1월 8일. 눈 쌓인 시우다드로드리고에 닿은 바로 그날 밤, 콜본이 사백오십 명을 이끌고 성 밖의 보루를 덮쳤다.'), G('colborne')('네 중대는 둑 위에 엎드려 총구멍마다 쏘아라. 나머지는 사다리를 들고 뛴다.')],
    [3, [weaken(0.86, 'redoubtRenaud', 'musket-1', 'musket-2')], O(null, '이십 분 만에 끝났다. 한 프랑스 하사가 던지려던 포탄이 발밑에 굴러 뒷문을 날려 버렸고, 그 틈으로 뛰어들었다.')],
  ],
});

// 1812년 1월 19일. 시우다드로드리고
export const rodrigo = fight('시우다드로드리고의 두 돌파구', 'france', `
  ff....rccccccc
  f.....r.c....c
  .........c...c
  ......rc.c...c
  ......rc.....c
  .........cc..c
  ......rc.....c
  ......rc.c...c
  .........c...c
  f.....r.c....c
  ff....rccccccc`, {
  theme: 'night',
  me: [['craufurd', 3, 2], ['mackinnon', 3, 8], ['gurwood', 2, 2]],
  foe: [['barrieGov', 12, 5, 5, 'hold'], ['infantry', 8, 2, 1, 'guard'], ['infantry', 8, 8, 1, 'guard'], ['musket', 8, 3, 0, 'hold'], ['musket', 8, 7, 0, 'hold'], ['cannon', 8, 5, 0, 'hold'], ['infantry', 10, 3], ['infantry', 10, 7], ['musket', 11, 5]],
  size: [6, 7], spots: [[2, 3], [2, 7], [2, 8], [3, 3], [3, 7]], choose: 'napierG colborne picton grattan kincaid harrySmith fletcherR guthrie dickson pack',
  win: 'barrieGov',
  turns: [
    [1, [], O(null, '1812년 1월 19일 저녁. “시우다드로드리고를 오늘 저녁에 공격할 것.” 명령은 그 한 줄로 시작했다.'), G('craufurd')('제군, 조국의 눈이 너희를 보고 있다. 침착하라. 차분하라. 벽에 오르거든 길부터 치워라.')],
    [3, [weaken(0.86, 'infantry-1', 'musket-1')], O(null, '포도탄이 돌격대를 이끌던 조지 네이피어의 팔을 부수었다. 앞장선 거우드가 돌파구를 기어올랐다.')],
    [5, [weaken(0.86, 'infantry-2', 'musket-2')], O(null, '큰 돌파구 옆에서 화약 더미가 터졌다. 매키넌 장군과 가장 앞에 있던 사람들이 함께 사라졌다.')],
    [8, [weaken(0.86, 'barrieGov')], X('gurwood', '이 칼은 총독의 것입니다. 장군께 가져가겠습니다.')],
  ],
});

// 1812년 3월 25일 밤. 피쿠리나 보루
export const picurina = fight('피쿠리나 보루의 사다리', 'france', `
  ff.....f...
  f....cccc..
  .....c..c..
  ....r......
  ....r...cc.
  ....r......
  .....c..c..
  f....cccc..
  ff.....f...`, {
  theme: 'night',
  me: [['kempt', 1, 4]],
  foe: [['gaspardThierry', 7, 4, 4, 'hold'], ['musket', 6, 2, 0, 'hold'], ['musket', 6, 6, 0, 'hold'], ['infantry', 5, 4, 0, 'guard'], ['cannon', 7, 3, 0, 'hold'], ['infantry', 9, 5], ['musket', 7, 5, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 5]], choose: 'fletcherR picton grattan wallaceA ridge guthrie dickson kincaid harrySmith',
  win: 'gaspardThierry', bonus: 7,
  turns: [
    [1, [], O(null, '1812년 3월 25일 밤. 바다호스를 지키는 바깥 보루 피쿠리나로 오백 명이 나아갔다. 해자가 깊어 사다리를 세워도 벽 위에 닿지 않았다.'), G('kempt')('사다리를 세우지 말고 눕혀라! 해자에 걸쳐 다리로 써라!')],
    [4, [weaken(0.86, 'infantry-1', 'musket-1', 'musket-2')], O(null, '한 시간의 싸움 뒤에 안에 있던 이백여 명 가운데 한 사람과 몇 명의 군사만이 성으로 돌아갔다. 공격한 오백 명도 절반 넘게 쓰러졌다.')],
  ],
});

// 1812년 4월 6일 밤. 바다호스. 성을 오르다
export const badajozCastle = fight('바다호스 성벽의 짧은 사다리', 'france', `
  ..r..mccccccc
  ..r..mc.....c
  ..rr..c.....c
  ...r..c..cc.c
  .........cc.c
  ......c.....c
  .........c..c
  ...r..c..c..c
  ..rr..c.....c
  ..r..mc.....c
  ..r..mccccccc`, {
  theme: 'night',
  me: [['picton', 1, 5]],
  foe: [['veiland', 11, 5, 5, 'hold'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 7, 2, 0, 'hold'], ['musket', 7, 8, 0, 'hold'], ['infantry', 8, 5], ['cannon', 10, 2, 0, 'hold'], ['infantry', 10, 8]],
  names: { infantry: '헤센 수비병' },
  size: [5, 6], spots: [[1, 4], [0, 5], [1, 6], [0, 4], [0, 6]], choose: 'ridge kempt grattan wallaceA fletcherR colville mcgrigor dickson kincaid',
  win: 'veiland',
  turns: [
    [1, [], O(null, '1812년 4월 6일 밤 열 시가 되기 전. 3사단이 물길을 건너 높다란 성벽 밑에 섰다. 켐프트가 먼저 쓰러지고 픽턴도 사타구니를 맞았다.'), G('picton')('살아 있는 한 나는 여기 있다. 사다리를 다시 세워라!')],
    [4, [], O(null, '사다리는 자꾸 넘어지고 돌과 포탄이 쏟아졌다. 5연대의 리지 중령이 벽이 낮은 곳을 찾아 사다리를 다시 세웠다.')],
    [6, [weaken(0.86, 'infantry-1', 'infantry-2', 'musket-1')], N(null, '성은 우리 것이 되었다. 리지는 그 자리에서 쓰러졌고, 그날 밤 그보다 더 큰 영광 속에 죽은 이는 없었다.')],
  ],
});

// 같은 밤. 세 돌파구
export const badajozBreach = fight('칼날이 박힌 돌파구', 'france', `
  ff.....rrcccc
  f......rcc..c
  .......r.....
  .......rc.c..
  ....c...c....
  .........cc..
  ....c...c....
  .......rc.c..
  .......r.....
  f......rcc..c
  ff.....rrcccc`, {
  theme: 'night',
  me: [['barnard', 2, 5], ['colville', 2, 3]],
  foe: [['philippon', 12, 5, 6, 'hold'], ['infantry', 8, 5, 1, 'hold'], ['infantry', 9, 4, 1, 'hold'], ['infantry', 9, 6, 1, 'hold'], ['musket', 8, 2, 0, 'hold'], ['musket', 8, 8, 0, 'hold'], ['cannon', 11, 4, 0, 'hold'], ['cannon', 11, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 5], [2, 7], [1, 4], [1, 6]], choose: 'harrySmith kincaid pakenham gurwood fletcherR mcgrigor dickson rossH elderG colborne',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '같은 밤 열 시. 경보병 사단과 4사단이 해자로 뛰어내렸다. 그 순간 해자 바닥이 한꺼번에 터지며 대낮처럼 밝아졌다.'), G('barnard')('소리치지 마라! 흩어진 사람은 내게로 오라! 다시 올라간다!')],
    [4, [], N(null, '돌파구 위에는 칼날을 촘촘히 박은 굵은 나무가 쇠사슬로 매여 있었다. 앞사람이 그 위로 쓰러져도 넘어갈 수 없었다.')],
    [7, [], N(null, '두 시간 동안 마흔 번 가까이 덤볐다. “바다호스로 들어오지 않고 뭘 하나?” 벽 위의 사람이 소리쳤다.')],
  ],
});

// 같은 밤. 산비센테
export const sanVicente = fight('산비센테의 나팔 소리', 'france', `
  rrr..ccccc...
  .rr..c....c..
  ..r..c....c..
  ..r...c......
  .......c..c..
  ..........c..
  .......c.....
  ..r...c...c..
  ..r..c....c..
  .rr..c.......
  rrr..ccccc...`, {
  theme: 'night',
  me: [['leith', 1, 5], ['walkerG', 3, 5]],
  foe: [['philippon', 12, 5, 6, 'hold'], ['infantry', 7, 5, 1, 'guard'], ['musket', 6, 2, 0, 'hold'], ['musket', 6, 8, 0, 'hold'], ['infantry', 8, 3], ['infantry', 8, 7], ['musket', 11, 4], ['cannon', 11, 6, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 5], [2, 4], [2, 6], [1, 4]], choose: 'pringleW hayA fletcherR mcgrigor dickson pakenham wellington fitzroy barnard',
  win: 'philippon',
  turns: [
    [1, [], O(null, '밤 열한 시 반. 길을 잃어 한 시간 늦은 리스의 사단이 성 서쪽 끝 산비센테에 닿았다. 지키던 군사 절반은 돌파구로 불려 가고 없었다.'), G('walkerG')('서른 자 벽이다. 세 군데에서 한꺼번에 사다리를 걸어라.')],
    [4, [weaken(0.86, 'infantry-1', 'musket-1')], O(null, '벽 위를 달리던 군사가 불붙은 화승을 보고 “지뢰다!” 하고 외쳤다. 워커가 쓰러지고 줄이 무너졌으나, 뒤에 남겨 둔 대대가 다시 밀어 냈다.')],
    [7, [startle('france'), weaken(0.86, 'philippon')], N(null, '밝게 불 켜진 빈 거리를 나팔을 불며 걸었다. 사람은 보이지 않고 소곤거리는 소리만 들렸다. 돌파구 쪽에서는 아직도 총소리가 났다.')],
  ],
});

// 1812년 4월 11일. 비야가르시아
export const villagarcia = fight('비야가르시아의 새벽 기병', 'france', `
  mm...f.....m
  m........f..
  .....m......
  ............
  .f..........
  ............
  .....m......
  .........f..
  m...........
  mm...f.....m`, {
  me: [['cotton', 1, 4], ['lemarchant', 3, 8]],
  foe: [['lallemandF', 7, 4, 5], ['perreimond', 9, 5, 4], ['cavalry', 6, 3], ['cavalry', 6, 5], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cannon', 11, 4, 0, 'hold']],
  names: { cavalry: '프랑스 용기병' },
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [3, 7]], choose: 'ponsonbyF anson altenV graham vivian slade guthrie',
  win: 'lallemandF perreimond', bonus: 8,
  turns: [
    [1, [], O(null, '1812년 4월 11일. 랄망의 용기병이 언덕 앞에 있던 폰손비의 두 연대를 얕보고 다가왔다. 르마르샹의 여단은 언덕 뒤를 돌고 있었다.'), G('cotton')('천천히 물러나며 끌어들여라. 돌담에 이를 때까지다.')],
    [4, [weaken(0.86, 'lallemandF', 'cavalry-1', 'cavalry-2')], O(null, '5근위용기병이 옆 언덕 위에서 한 줄로 내려왔다. 프랑스 기병은 두 연대가 앞뒤로 부딪히며 사 마일을 달아났다.')],
  ],
});

// 1812년 5월 19일. 알마라스
export const almaraz = fight('알마라스의 배다리', 'france', `
  mmmm..rr...
  mm....rr...
  m.....rr.c.
  ...cc....c.
  ...cc......
  ...........
  ...cc.rr.c.
  m.....rr.c.
  mm....rr...
  mmmm..rr...`, {
  me: [['hill', 0, 5]],
  foe: [['aubertA', 4, 5, 4, 'guard'], ['musket', 3, 3, 0, 'hold'], ['infantry', 4, 6, 0, 'hold'], ['infantry', 5, 4], ['cannon', 8, 4, 0, 'hold'], ['infantry', 8, 5], ['musket', 8, 6, 0, 'hold']],
  size: [5, 6], spots: [[0, 4], [1, 5], [1, 4], [0, 6], [1, 6]], choose: 'cadogan cameronJ dickson stewartW ashworth mcgrigor longR',
  win: 'aubertA', bonus: 8,
  turns: [
    [1, [], O(null, '1812년 5월 19일. 두 프랑스 군대를 잇는 하나뿐인 배다리. 산길로 대포를 옮길 수 없자 힐은 사다리만 지고 밤새 걸었다.'), G('hill')('사다리가 길어 굽은 길을 못 돌면 톱으로 잘라라. 벽 밑에서 다시 이으면 된다.')],
    [4, [weaken(0.86, 'aubertA', 'musket-1')], O(null, '50연대와 71연대가 나폴레옹 보루로 올랐다. 지휘관 오베르는 칼을 놓지 않고 싸우다 쓰러졌다.')],
    [6, [startle('france')], O(null, '강 건너 라귀사 보루의 군사는 겁을 먹고 달아났다. 고지 연대의 두 사람이 헤엄쳐 가서 배를 끌고 왔다.')],
  ],
});

// 1812년 6월 23~27일. 살라망카의 수도원 요새
export const salamancaForts = fight('살라망카의 수도원 요새', 'france', `
  ff...cccc..
  f....c..c..
  .....c.....
  ........cc.
  ....r......
  ...........
  ....r...cc.
  .....c.....
  f....c..c..
  ff...cccc..`, {
  me: [['wellington', 0, 4], ['clinton', 1, 5]],
  foe: [['duchemin', 7, 4, 5, 'hold'], ['musket', 6, 2, 0, 'hold'], ['musket', 6, 7, 0, 'hold'], ['cannon', 6, 4, 0, 'hold'], ['infantry', 5, 5, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['infantry', 9, 4], ['cannon', 9, 2, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 4], [1, 3], [1, 6]], choose: 'dickson burgoyneJF pack mcgrigor alava cole bock picton cotton',
  win: 'duchemin',
  turns: [
    [1, [], O(null, '1812년 6월. 살라망카에 들어가니 프랑스군이 수도원 열셋을 헐어 만든 요새 셋이 있었다. 6월 23일 밤의 첫 공격에서 보우스 장군이 쓰러졌다.'), G('clinton')('붉게 달군 포탄을 지붕에 쏘아라. 목재가 산더미다.')],
    [5, [weaken(0.86, 'duchemin', 'musket-1', 'musket-2')], O(null, '6월 27일, 산비센테에 불이 붙었다. 세 시간을 주면 항복하겠다는 말에 웰링턴은 오 분을 주겠다고 했다.')],
  ],
});

// 1812년 7월 18일. 카스트레혼
export const castrejon = fight('카스트레혼의 먼지 속', 'france', `
  ff......f..f
  f..f........
  ......r.....
  .....rr..f..
  .....r......
  ............
  .....r......
  .....rr..f..
  f..f..r.....
  ff......f..f`, {
  me: [['wellington', 2, 5], ['cotton', 3, 4]],
  foe: [['marmont', 11, 5, 6, 'hold'], ['maucune', 9, 6, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cavalry', 8, 7], ['infantry', 9, 3], ['infantry', 9, 5], ['cannon', 10, 2, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [1, 5], [1, 4], [3, 6], [2, 6]], choose: 'beresford altenV cole rossH ponsonbyF anson alava arentsschildt mcgrigor',
  win: { reach: [[0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]], to: '구아레냐 강변' },
  turns: [
    [1, [], O(null, '1812년 7월 18일. 전초를 살피러 나온 웰링턴과 베리스퍼드의 한복판으로 두 나라 기병이 뒤엉켜 달려들었다. 두 사람도 칼을 뽑아 들어야 했다.'), G('cotton')('총사령관께서 여기 계신다! 문에 선 문지기처럼 버텨라!')],
    [4, [come('maucune', 'infantry-1', 'infantry-2')], O(null, '두 군대는 십 마일을 나란히 걸었다. 총을 쏘면 닿을 거리에서 장교들은 모자를 들어 서로 인사했다.')],
  ],
});

// 1812년 7월 18일 오후. 카스트리요
export const castrillo = fight('카스트리요의 강가', 'france', `
  ff.....rr..f
  f.......r...
  ....f..rr...
  .......r..f.
  ............
  ............
  .......r....
  ....f..rr.f.
  f.......r...
  ff.....rr..f`, {
  me: [['altenV', 1, 4], ['cole', 2, 6]],
  foe: [['clausel', 11, 5, 5, 'hold'], ['brennier', 8, 5, 4], ['carrieB', 6, 3, 4], ['cavalry', 5, 4], ['cavalry', 6, 5], ['infantry', 9, 4], ['infantry', 9, 6]],
  names: { cavalry: '카리에의 용기병' },
  size: [5, 6], spots: [[1, 5], [2, 5], [2, 4], [1, 3], [1, 6]], choose: 'arentsschildt ponsonbyF wellington inglis rossH cotton anson mcgrigor',
  win: 'brennier carrieB', bonus: 8,
  turns: [
    [1, [], O(null, '강에 먼저 닿으려고 두 군대가 달렸다. 목이 마른 군사들이 강물에 엎드려 마실 때, 클로젤이 명령도 없이 건너왔다.')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'carrieB')], O(null, '빅토어 알텐의 후사르가 용기병을 막아 내고 카리에 장군을 사로잡았다. 27연대와 40연대는 총검을 들고 비탈을 달려 내려갔다.')],
  ],
});

// 1812년 7월 22일. 살라망카. 패크넘의 세 사단
export const salamancaPakenham = fight('사십 분의 패크넘', 'france', `
  ff.....m....
  f.....mm...f
  ..f....m....
  ............
  ......f.....
  ............
  ...........f
  ..f....m....
  f.....mm....
  ff.....m...f`, {
  me: [['pakenham', 1, 5], ['urban', 1, 7], ['wellington', 1, 4]],
  foe: [['thomieres', 7, 5, 5], ['maucune', 10, 3, 4, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['infantry', 8, 6], ['cannon', 8, 4], ['cavalry', 9, 8], ['musket', 9, 5]],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 6], [2, 3]], choose: 'wallaceA grattan arentsschildt fitzroy dickson mcgrigor alava colville',
  win: 'thomieres', bonus: 7,
  turns: [
    [1, [], H(null, '1812년 7월 22일 오후. 점심으로 닭다리를 뜯던 웰링턴이 망원경을 들여다보더니, 닭다리를 어깨 너머로 던지고 말에 올랐다.'), X('wellington', '네드, 저 언덕 위의 녀석들이 보이나? 사단을 종대로 세워 저들을 덮치고 앞의 모든 것을 몰아내게.'), N('pakenham', '하겠습니다. 다만 그 이기는 손을 한 번 잡게 해 주십시오.')],
    [3, [weaken(0.84, 'thomieres', 'infantry-1', 'infantry-2')], O(null, '행군하던 토미에르의 종대 머리를 3사단이 정면으로 막았다. 토미에르는 전사하고 사단은 사라지다시피 했다.')],
    [5, [startle('france')], B(null, '연기가 걷히자 적의 줄이 통째로 없어져 있었다.')],
  ],
});

// 같은 날. 르마르샹의 돌격
export const salamancaLeMarchant = fight('르마르샹의 중기병', 'france', `
  ff...m...f..
  f.........f.
  ....f.......
  ......f...f.
  ............
  ............
  ......f...f.
  ....f.......
  f.........ff
  ff...m...fff`, {
  me: [['cotton', 1, 4], ['lemarchant', 2, 5], ['wellington', 1, 5]],
  foe: [['maucune', 7, 5, 5], ['taupin', 10, 5, 5, 'guard'], ['infantry', 5, 4], ['infantry', 5, 5], ['infantry', 7, 3], ['musket', 8, 7], ['infantry', 9, 4], ['cannon', 9, 2, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 3], [1, 6], [2, 3]], choose: 'leith ponsonby anson ponsonbyF rossH fitzroy mcgrigor pringleW',
  win: 'maucune', bonus: 7,
  turns: [
    [1, [], O(null, '리스의 5사단이 모퀸의 보병과 총을 주고받을 때, 르마르샹의 중기병 천 기가 그 옆으로 나왔다.'), G('lemarchant')('보병이 방진을 짜지 않았다. 두 번 다시 없을 기회다!')],
    [3, [weaken(0.84, 'infantry-1', 'infantry-2', 'maucune')], X('wellington', '세상에, 코튼! 내 평생 저렇게 아름다운 광경은 처음일세. 오늘은 자네의 날이네.')],
    [5, [], O(null, '여덟 대대가 짓밟혔다. 그러나 르마르샹은 마지막 방진 앞에서 총에 맞아 말에서 떨어졌다. 그 아들도 같은 싸움터에 있었다.')],
  ],
});

// 같은 날. 큰 아라필
export const salamancaArapil = fight('큰 아라필의 저녁', 'france', `
  f.....f....f.
  ..mm.....mm..
  ..m......mmc.
  .........mm..
  ........f....
  .............
  .............
  ....f....f...
  .........mm..
  ..f......m...
  f.....f....f.`, {
  me: [['wellington', 1, 4], ['cole', 3, 4]],
  foe: [['clausel', 11, 5, 6, 'guard'], ['bonnet', 9, 5, 4], ['foy', 12, 2, 4, 'hold'], ['ferey', 11, 8, 4, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 8, 5], ['infantry', 10, 3, 0, 'hold'], ['cannon', 11, 4, 0, 'hold'], ['cavalry', 8, 9]],
  size: [6, 7], spots: [[2, 4], [2, 5], [3, 5], [3, 6], [2, 6], [3, 3]], choose: 'pack clinton inglis beresford dickson rossH mcgrigor spryW colborne alava',
  win: 'bonnet clausel',
  turns: [
    [1, [], O(null, '마르몽은 싸움이 시작되자마자 포탄에 팔을 맞았고, 뒤를 이은 보네도 곧 쓰러졌다. 지휘는 다친 클로젤에게 넘어갔다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], O(null, '팩의 포르투갈 여단이 큰 아라필을 오르다 꼭대기 몇 걸음 앞에서 굴러떨어졌다. 콜의 사단도 밀렸다. 클로젤이 한복판으로 쳐들어왔다.'), G('wellington')('6사단, 자리를 메워라. 이런 때를 위해 뒤에 아껴 두었다.')],
    [7, [weaken(0.86, 'clausel', 'bonnet', 'ferey'), startle('france')], O(null, '해가 진 뒤에도 페레의 사단이 숲 앞에서 버텨 군대를 빠져나가게 했다. 다리를 지켜야 할 에스파냐 수비대는 말없이 떠나고 없었다.')],
  ],
});

// 1812년 7월 23일. 가르시아 에르난데스
export const garcia = fight('부서진 방진', 'france', `
  ff.r.....mm
  f..r....mm.
  ...r.....m.
  ........f..
  ...........
  ...........
  ...r....f..
  ...r.....m.
  f..r....mm.
  ff.r.....mm`, {
  me: [['bock', 1, 4]],
  foe: [['foy', 10, 4, 5], ['cavalry', 5, 5], ['infantry', 6, 3, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['infantry', 8, 4, 0, 'guard'], ['cavalry', 6, 7]],
  names: { infantry: '프랑스 방진' },
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [1, 3]], choose: 'anson cotton arentsschildt ponsonbyF wellington rossH mcgrigor vivian',
  win: { reach: [[9, 4], [9, 5], [9, 6], [10, 5], [10, 6]], to: '언덕 위' }, bonus: 8,
  turns: [
    [1, [], O(null, '1812년 7월 23일. 달아나는 군대를 뒤쫓던 보크의 독일 중용기병이 언덕 비탈의 방진과 마주쳤다. 보크는 눈이 몹시 나빴다. “적이 어디 있는지 친절히 보여 주시겠소?”')],
    [3, [weaken(0.82, 'infantry-1', 'infantry-2')], O(null, '총에 맞은 말이 달리던 그대로 방진 위에 쓰러져 벽에 구멍을 냈다. 뒤따르던 기병이 그 틈으로 뛰어들었다. 굳게 선 방진을 기병이 깬 드문 날이었다.')],
  ],
});

// 1812년 8월 11일. 마하다온다
export const majadahonda = fight('마하다온다의 세 문', 'france', `
  ff....f....f
  f..........f
  ....cc......
  ....cc...f..
  ............
  ............
  ....c....f..
  ....c.......
  f..........f
  ff....f...ff`, {
  me: [['urban', 3, 5]],
  foe: [['treillard', 8, 4, 5], ['cavalry', 6, 4], ['cavalry', 6, 5], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 9, 5], ['cavalry', 9, 7]],
  names: { cavalry: '프랑스 용기병' },
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 5], [1, 4], [2, 6]], choose: 'bock ponsonby anson cotton dickson wellington mcgrigor',
  win: 'treillard', bonus: 8,
  turns: [
    [1, [], O(null, '1812년 8월 11일. 마드리드를 하루 앞두고 앞서 간 더반의 포르투갈 기병이 트레야르의 두 배 넘는 용기병과 부딪쳤다.')],
    [3, [come('cavalry-3', 'cavalry-4')], O(null, '포르투갈 기병은 칼끝이 닿기 직전에 돌아서 달아났고 기마 포대의 대포 세 문을 빼앗겼다. 마을에서 쉬던 보크의 용기병이 옷도 갖춰 입지 못한 채 달려 나왔다.'), G('urban')('살라망카에서 한 것처럼 하면 된다. 다시 모여라!')],
  ],
});

// 1812년 8월 13~14일. 마드리드 레티로
export const retiro = fight('마드리드의 레티로', 'france', `
  f..ccccccccc
  ...c.......c
  ...c..ccc..c
  .......c...c
  ...c.......c
  ........cc.c
  .......c...c
  ...c..ccc..c
  ...c.......c
  f..ccccccccc`, {
  me: [['wellington', 1, 4]],
  foe: [['lafonB', 10, 4, 5, 'hold'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['musket', 4, 4, 0, 'hold'], ['musket', 7, 5, 0, 'guard'], ['cannon', 9, 3, 0, 'hold'], ['infantry', 8, 6, 0, 'guard']],
  size: [5, 6], spots: [[1, 5], [0, 4], [2, 4], [1, 3], [1, 6]], choose: 'pakenham alava dickson houstonW burgoyneJF mcgrigor grattan fitzroy',
  win: 'lafonB', bonus: 9,
  turns: [
    [1, [], O(null, '1812년 8월 13일 밤. 온 도시가 잔치를 벌이는 동안, 왕궁 정원 레티로에는 이천 명이 남아 버티고 있었다. 물은 한 우물에서만 나왔다.')],
    [4, [weaken(0.84, 'lafonB', 'infantry-1', 'infantry-2')], O(null, '바깥 담을 뚫자 라퐁이 백기를 올렸다. 대포 백팔십 문과 총 이만 자루, 그리고 독수리 깃발 둘이 나왔다.')],
  ],
});

// 1812년 9월 19일 밤. 부르고스의 산미겔
export const sanMiguel = fight('산미겔의 뒷문', 'france', `
  ff....ccccc
  f....cc...c
  .....c....c
  .....c.....
  ...........
  .....c.....
  .....c....c
  f....cc...c
  ff....ccccc`, {
  theme: 'night',
  me: [['cocks', 1, 4]],
  foe: [['hornworkMajor', 8, 4, 5, 'hold'], ['musket', 6, 3, 0, 'hold'], ['musket', 6, 5, 0, 'hold'], ['infantry', 7, 2, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['infantry', 9, 4], ['cannon', 8, 3, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 3], [2, 5]], choose: 'pack macara dickson burgoyneJF wellington jonesJ mcgrigor alava',
  win: 'hornworkMajor', bonus: 8,
  turns: [
    [1, [], O(null, '1812년 9월 19일 밤. 부르고스 성 밖의 산미겔 보루. 앞을 맡은 42연대는 사다리가 짧아 벽을 넘지 못하고 이백 명을 잃었다.'), G('cocks')('적의 눈은 모두 앞에 쏠려 있다. 우리는 뒷문으로 간다.')],
    [4, [weaken(0.84, 'hornworkMajor', 'infantry-1', 'infantry-2')], O(null, '콕스의 경보병이 뒤쪽 울타리를 타고 넘었다. 하사 한 명과 병사 하나가 어깨를 디뎌 준 덕분에 문이 열렸다.')],
  ],
});

// 1812년 9~10월. 부르고스 성
export const burgos = fight('부르고스 성의 가을비', 'france', `
  ff....mccccccc
  f....mm.c....c
  .....m..c.cc.c
  ......c....c.c
  ......c..c...c
  .........c.c..
  ......c..c...c
  ......c....c.c
  .....m..c.cc.c
  f....mm.c....c
  ff....mccccccc`, {
  me: [['wellington', 1, 5], ['cocks', 3, 5], ['burgoyneJF', 2, 5]],
  foe: [['dubreton', 12, 5, 6, 'hold'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 7, 3, 0, 'hold'], ['musket', 7, 7, 0, 'hold'], ['cannon', 10, 4, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['infantry', 10, 2], ['infantry', 10, 8]],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [3, 4]], choose: 'dickson jonesJ pack macara clinton mcgrigor alava fitzroy pakenham',
  win: { hold: 10 },
  turns: [
    [1, [], O(null, '큰 대포는 단 세 문이었다. 군사들은 그 셋을 천둥, 번개, 그리고 절름발이 넬슨이라고 불렀다.'), G('burgoyneJF')('땅굴에 화약을 넣었습니다. 터지는 순간 뛰어야 합니다.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2')], O(null, '10월 4일, 24연대가 돌파구 둘로 바깥 벽을 빼앗았다. 그러나 안쪽에 벽이 또 있었다.')],
    [7, [come('infantry-1', 'infantry-2', 'infantry-3')], O(null, '뒤브르통이 비 오는 새벽에 치고 나왔다. 웰링턴이 가장 아끼던 콕스 소령이 비탈에서 가슴을 맞고 쓰러졌다.')],
    [10, [], X('wellington', '이제껏 겪은 가운데 가장 나쁜 일이다. 잘못은 내게 있다.')],
  ],
});

// 1812년 10월 23일. 벤타 델 포소
export const ventaPozo = fight('벤타 델 포소의 두 대대', 'france', `
  ff....r....f
  f.....r.....
  ............
  ...f..r...f.
  ............
  ............
  ...f..r...f.
  ............
  f.....r.....
  ff....r....f`, {
  me: [['halkettC', 4, 4], ['cotton', 5, 5]],
  foe: [['curto', 10, 4, 5], ['boyerD', 10, 6, 5], ['cavalry', 8, 3], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 7]],
  names: { cavalry: '프랑스 추격기병' },
  size: [5, 6], spots: [[4, 5], [5, 4], [4, 3], [4, 6], [3, 4]], choose: 'anson bock ramsayN ponsonbyF arentsschildt wellington mcgrigor pakenham',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '1812년 10월 23일. 부르고스를 버리고 물러나는 길. 후위의 두 기병 여단이 다리목에서 뒤엉켜 무너졌다.'), G('halkettC')('경보병 대대는 방진을 짜라. 우리가 서 있으면 기병이 그 뒤로 숨을 수 있다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '독일 경보병 두 대대는 세 번의 돌격을 막아 내고 어둠 속으로 걸어 물러났다.')],
  ],
});

// 1812년 10월 25일. 비야무리엘
export const villamuriel = fight('비야무리엘의 여울', 'france', `
  f....rr....f
  .....rr.....
  .cc...r..f..
  .cc...r.....
  .......r....
  ............
  ............
  .cc...r..f..
  .c...rr.....
  f....rr...ff`, {
  me: [['wellington', 1, 5], ['oswald', 3, 5]],
  foe: [['maucune', 9, 5, 5], ['foy', 11, 4, 4, 'guard'], ['infantry', 7, 5], ['infantry', 7, 6], ['musket', 8, 3], ['infantry', 9, 7], ['cannon', 10, 3, 0, 'hold'], ['cavalry', 9, 1]],
  size: [5, 6], spots: [[2, 5], [2, 6], [3, 4], [3, 6], [2, 4]], choose: 'pringleW hayA alava dickson pakenham halkettC mcgrigor anson',
  win: 'maucune', bonus: 9,
  turns: [
    [1, [], O(null, '1812년 10월 25일. 다리를 부수었는데도 모퀸이 여울을 찾아 건너왔다. 알라바가 달아나는 동포를 멈춰 세우다 크게 다쳤다.'), G('oswald')('도랑과 물길이 많은 땅이다. 비탈에서 굴러 내려가듯 한 번에 밀어라.')],
    [5, [weaken(0.86, 'maucune', 'infantry-1', 'infantry-2')]],
  ],
});

// 1812년 11월 17일. 산무뇨스
export const sanMunoz = fight('산무뇨스의 도토리 숲', 'france', `
  fff.f...f.ff
  ff...f....ff
  f..r....f..f
  ...rr..f....
  ....r.......
  ............
  ....r..f....
  ...rr....f..
  f..r....f..f
  fff.f..f..ff`, {
  me: [['altenC', 7, 5]],
  foe: [['soult', 11, 4, 6, 'hold'], ['maransin', 10, 5, 4], ['cavalry', 9, 3], ['cavalry', 9, 6], ['infantry', 10, 7], ['musket', 10, 2], ['cannon', 11, 6]],
  size: [5, 6], spots: [[6, 4], [6, 5], [7, 4], [6, 6], [5, 5]], choose: 'pagetE kincaid barnard harrySmith wellington rossH colborne mcgrigor vandeleur kempt',
  win: { reach: [[1, 4], [1, 5], [1, 6], [2, 4], [2, 5], [2, 6]], to: '우에브라강 건너편' },
  turns: [
    [1, [], O(null, '1812년 11월 17일. 나흘째 비가 왔고 빵은 다른 길로 가 버렸다. 군사들은 숲에서 도토리를 주워 먹으며 걸었다.'), G('altenC')('경보병 사단이 마지막이다. 강을 건널 때까지 뒤돌아 쏘아라.')],
    [3, [come('cavalry-1', 'cavalry-2')], O(null, '사단 사이가 벌어졌다. 그 틈을 살피러 가던 외팔의 에드워드 패짓이 길 위에서 용기병 셋에게 붙잡혔다.')],
  ],
});
