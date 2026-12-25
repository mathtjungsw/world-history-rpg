import { G, HUAI, S, T, X, ZHOU, come, early, startle, weaken } from './kit.js';

// 575년 8월, 하음. 대나무 채찍을 받고 처음 나선 싸움이다.
export const heyinWall = early('대나무 채찍', 'beiqi', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .............
  ....f...f....
  m...........m`, {
  me: [['yangsu', 6, 8], ['fatherVeteran', 5, 7]],
  foe: [['heyinCaptain', 6, 1, 1, 'guard'], ['infantry', 6, 3], ['infantry', 5, 4], ['spear', 7, 4], ['spear', 3, 4], ['cavalry', 9, 4], ['cavalry', 10, 3], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [5, 7], spots: [[6, 7], [7, 7], [4, 7], [8, 7], [6, 9]], choose: ZHOU,
  win: 'heyinCaptain',
  turns: [
    [1, [], T(null, '주 무제가 하음의 큰 성을 쳐서 빼앗았다.'), S(null, '양소는 아버지가 거느리던 군사를 이끌고 맨 앞에 서기를 청했다. 제왕 헌을 따라 하음에서 싸웠다.'), X('fatherVeteran', '이 창은 정양에서 어르신과 함께 부러졌던 것입니다. 다시 갈았습니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], G('채찍은 말을 때리라고 주신 것이 아니다. 나를 때리라고 주신 것이다. 앞으로!')],
    [7, [weaken(0.86, 'heyinCaptain')], T(null, '중단성을 지키던 부복이 배다리가 끊어지기 전에 밤에 건너와 스무 날을 버텼다. 무제가 병이 나 9월에 군사를 돌렸다.')],
  ],
});

// 576년 10월, 진주(평양성). 최경숭이 밤에 북쪽 성을 열었다.
export const jinzhouNight = early('진주성의 북쪽 문', 'beiqi', `
  mmmm.....mmmm
  m...........m
  ..ccccccccc..
  ..c...c...c..
  ..c.......c..
  ..c...c...c..
  ..ccc...ccc..
  .............
  ..f.......f..
  .............
  m...........m`, {
  theme: 'night', me: [['yangsu', 6, 9], ['duanwenzhen', 6, 8]],
  foe: [['yuxianggui', 6, 3, 1, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 5, 6], ['infantry', 7, 6], ['infantry', 6, 5], ['cavalry', 3, 7], ['cavalry', 9, 7], ['archer', 3, 5, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['spear', 8, 5]],
  size: [5, 7], spots: [[5, 9], [7, 9], [5, 8], [7, 8], [4, 9], [8, 9]], choose: ZHOU,
  win: 'yuxianggui',
  turns: [
    [1, [], T(null, '북쪽 성을 지키던 최경숭이 밤에 사람을 보내 항복하겠다고 했다. 날이 밝기 전에 단문진이 긴 창을 짚고 수십 명과 먼저 올랐다.'), X('duanwenzhen', '문이 열려 있소. 닫히기 전에 스무 걸음!')],
    [4, [come('infantry-3', 'spear-3', 'cavalry-1', 'cavalry-2')], T(null, '단문진이 최경숭과 함께 위상귀에게 다가가 허리에 찬 칼을 빼앗고 위협했다.')],
    [7, [startle('beiqi'), weaken(0.84, 'yuxianggui')], T(null, '성 위에서 북을 울리며 소리치니 북제 군사가 크게 무너졌다. 위상귀와 갑사 팔천 명을 사로잡았다. 북제의 임금은 그때 사냥을 하고 있었다.')],
  ],
});

// 576년 10월, 계서원. 밤에 물러나는 제왕 헌의 뒤를 십여 명이 지켰다.
export const henRoost = early('계서원의 열몇 사람', 'beiqi', `
  mmm.....mmmmm
  mm..f......mm
  m.........f.m
  ....f........
  .............
  ......f......
  ..f..........
  ........f....
  m..........mm
  mmm......mmmm`, {
  theme: 'night', me: [['yangsu', 6, 3], ['yuwenxian', 5, 6]],
  foe: [['gaoanahong', 7, 0, 1], ['cavalry', 5, 0, 1], ['cavalry', 6, 1], ['cavalry', 8, 2], ['cavalry', 9, 3], ['horsearcher', 4, 1], ['horsearcher', 9, 1], ['cavalry', 3, 2], ['infantry', 7, 2], ['infantry', 5, 2], ['spear', 7, 1]],
  size: [4, 6], spots: [[5, 4], [7, 4], [4, 5], [7, 5]], choose: ZHOU,
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '헌이 계서원에 머물 때 북제의 임금이 큰 군대로 왔다. 헌이 두려워 밤에 물러나다가 뒤를 밟혀 많은 군사가 흩어졌다.'), G('잣나무를 베어 움막을 지어 두었다. 저들은 저것이 비었다는 것을 아침에야 알 것이다. 그때까지 버틴다.')],
    [4, [], S(null, '양소가 날랜 장수 십여 명과 힘을 다해 싸웠다.'), X('yuwenxian', '처도, 그만 물러나게! 자네까지 잃으면 형님께 드릴 말씀이 없네!')],
    [7, [startle('beiqi')], S(null, '헌은 겨우 벗어났다.'), G('열두 사람이 왔고 열두 사람을 세었습니다. …이제 가시지요.')],
  ],
});

// 576년 12월, 평양성 남쪽의 큰 싸움. 풍숙비가 “졌다”고 외쳤다.
export const pingyangDitch = early('메운 해자', 'beiqi', `
  mm.........mm
  m...........m
  ...f.....f...
  .............
  .............
  rrr..rrr..rrr
  .............
  .............
  ...f.....f...
  .............
  m...........m`, {
  me: [['yangsu', 6, 9], ['yuwenxian', 7, 8]],
  foe: [['gaowei', 6, 0, 0, 'guard'], ['gaoanahong', 8, 2, 1], ['gaoyanzong', 3, 3, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 4, 6], ['spear', 9, 6], ['cavalry', 2, 3], ['cavalry', 10, 3], ['horsearcher', 5, 1], ['archer', 6, 3], ['cavalry', 7, 1]],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [8, 8], [4, 8]], choose: ZHOU,
  win: 'gaowei', bonus: 10,
  turns: [
    [1, [], T(null, '팔만 명이 동서 이십여 리에 걸쳐 섰다. 헌이 적을 살피고 와 말했다.'), T('yuwenxian', '쉬운 상대입니다. 깨뜨리고 나서 밥을 먹겠습니다.')],
    [4, [come('gaoyanzong', 'cavalry-1', 'cavalry-2')], T(null, '북제의 환관들이 “저쪽도 천자, 이쪽도 천자인데 왜 해자를 지키며 약함을 보입니까?” 하자, 임금이 해자를 메우고 남쪽으로 나왔다.')],
    [7, [startle('beiqi'), weaken(0.84, 'gaowei', 'gaoanahong')], T(null, '동쪽이 조금 물러나자 풍숙비가 “군대가 졌다!” 하고 외쳤다. 임금이 먼저 달아나니 대군이 크게 무너졌다. 고연종만이 군사를 온전히 이끌고 돌아갔다.')],
  ],
});

// 576년 12월, 고벽과 낙녀채
export const luonvStockade = early('낙녀채', 'beiqi', `
  mmmm...mmmmmm
  mmm..c..cmmmm
  mm.c.....c.mm
  m..c..f..c..m
  ...cc...cc...
  .............
  ....f....f...
  .............
  m...........m
  mmm.......mmm`, {
  build: 'stockade', me: [['yangsu', 6, 8], ['yuwenxian', 5, 8]],
  foe: [['luonvCaptain', 6, 1, 1, 'guard'], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 6, 5], ['spear', 6, 2], ['spear', 5, 3], ['cavalry', 9, 5], ['cavalry', 2, 5], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['horsearcher', 10, 4]],
  size: [5, 7], spots: [[7, 8], [4, 8], [8, 8], [5, 7], [7, 7]], choose: ZHOU,
  win: 'luonvCaptain', bonus: 10,
  turns: [
    [1, [], T(null, '고아나굉이 만 명으로 고벽을 지키고, 남은 무리는 낙녀채를 지켰다. 무제가 고벽으로 다가가자 고아나굉은 바람만 보고 달아났다.'), X('yuwenxian', '큰 고기는 바람만 불어도 도망쳤네. 남은 목책은 우리 몫일세.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], G('이 고개를 잘 보아 두어라. 앞은 좁고 뒤로는 곽산이다. 누가 여기를 막으면… 뒤로 돌아야겠구나.')],
    [7, [weaken(0.84, 'luonvCaptain')], T(null, '제왕 헌이 낙녀채를 쳐서 빼앗았다.')],
  ],
});

// 576년 12월, 진양. 고연종이 성 북쪽에서 헌의 군대와 싸웠다.
export const jinyangNorth = early('검은 구름, 하루의 황제', 'beiqi', `
  ..cccc.cccc..
  ..c.......c..
  ..c..f....c..
  ..c.......c..
  ..cccc.cccc..
  .............
  .............
  ...f.....f...
  .............
  .............
  mm.........mm`, {
  me: [['yangsu', 6, 9], ['yuwenxian', 7, 9]],
  foe: [['gaoyanzong', 6, 5, 2], ['moduolou', 6, 2, 1], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 3, 6], ['cavalry', 9, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 5, 2], ['cavalry', 6, 3]],
  size: [6, 8], spots: [[5, 9], [4, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: ZHOU,
  win: 'gaoyanzong',
  turns: [
    [1, [], T(null, '북주 군사가 진양을 에워싸니 사방이 검은 구름 같았다. 고연종이 몸소 성 북쪽에서 제왕 헌을 막았다. 큰 창을 휘두르며 오가는데 나는 듯했다.'), T(null, '아이와 여자들까지 지붕에 올라 소매를 걷고 벽돌과 돌을 던졌다.')],
    [4, [come('moduolou', 'cavalry-3')], T(null, '동쪽 문으로 들어간 무제가 갇혀 이천 명을 잃고 겨우 빠져나왔다. 그날 밤 성안에서는 이긴 줄 알고 술에 취해 누웠다.'), X('yuwenxian', '폐하께서 살아 계신다! 날이 밝으면 다시 친다!')],
    [7, [weaken(0.84, 'gaoyanzong')], T(null, '이튿날 새벽 동문을 다시 쳤다. 고연종은 힘이 다해 잡혔다. 무제가 말에서 내려 손을 잡았다. “두 나라 천자가 원한이 있어서가 아니라 백성을 위해 왔을 뿐이오.”')],
  ],
});

// 577년 정월, 업성
export const yePalace = early('임금 없는 궁', 'beiqi', `
  ccccc.ccccc
  c.........c
  c..cc.cc..c
  c..c...c..c
  c..cc.cc..c
  c.........c
  ccccc.ccccc
  ...........
  .f.......f.
  ...........
  ...........`, {
  theme: 'snow', me: [['yangsu', 5, 9]],
  foe: [['murongsanzang', 5, 3, 2, 'guard'], ['moduolou', 5, 7, 1], ['spear', 5, 5], ['spear', 4, 5], ['infantry', 6, 5], ['infantry', 5, 1], ['cavalry', 2, 7], ['cavalry', 8, 7], ['archer', 3, 5, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['spear', 6, 3]],
  size: [6, 8], spots: [[4, 9], [6, 9], [3, 9], [7, 9], [4, 10], [5, 10], [6, 10]], choose: ZHOU,
  win: 'murongsanzang moduolou',
  turns: [
    [1, [], T(null, '정월에 무제가 업성에 이르러 에워싸고 서문을 불태웠다. 북제의 임금은 백 기를 데리고 동쪽으로 달아난 뒤였다.'), G('성은 남았는데 지킬 사람이 없다고 했다. 저 깃발은 누구냐? …한 사람이 남았구나.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1')], T(null, '업성의 왕공들이 모두 항복했으나 모용삼장은 혼자 막아 싸웠다.')],
    [8, [weaken(0.84, 'murongsanzang', 'moduolou')], T(null, '무제가 모용삼장을 불러 예로 대했다. 막다루경현은 꾸짖어 죽였다. “진양에서 달아날 때 어머니를 버리고 첩을 데려갔으니 불효요, 겉으로 북제를 돕고 속으로 나와 통했으니 불충이다.”')],
  ],
});

// 578년 2월, 여량. 쇠사슬로 꿴 수레바퀴가 강을 막았다.
export const luliangWheels = early('강을 막은 수레바퀴', 'chen', `
  ....rrrrr....
  ....rrrrr....
  ...rrrrrr..f.
  ...rrrr......
  ..crrrc......
  ...rr........
  ..........f..
  .f...........
  .............
  mm.........mm`, {
  build: 'stockade', me: [['yangsu', 7, 8], ['wangguiZhou', 6, 7]],
  foe: [['wumingche', 10, 2, 1, 'guard'], ['xiaomohe', 8, 3, 2], ['cavalry', 9, 2, 1], ['cavalry', 10, 4], ['cavalry', 11, 3], ['infantry', 8, 5], ['infantry', 10, 5], ['spear', 9, 4], ['spear', 11, 5], ['archer', 9, 1], ['archer', 11, 1], ['infantry', 12, 4]],
  size: [6, 8], spots: [[5, 8], [6, 8], [8, 8], [7, 7], [8, 7], [5, 7]], choose: HUAI,
  win: 'wumingche',
  turns: [
    [1, [], T(null, '왕궤가 가볍게 달려 회수 어귀를 차지하고, 쇠사슬로 수레바퀴 수백 개를 꿰어 청수에 가라앉혔다. 배가 돌아갈 길이 끊겼다.'), T('xiaomohe', '저들이 아직 성을 다 쌓지 못했습니다. 지금 치지 않으면 우리는 모두 포로가 됩니다.')],
    [4, [come('xiaomohe', 'cavalry-1', 'cavalry-2')], T(null, '오명철이 수염을 떨치며 말했다. “깃발을 뽑고 진을 무너뜨리는 것은 장군의 일이고, 멀리 내다보는 것은 늙은 나의 일일세.”'), G('물이 줄기를 기다리면 된다. 배는 저절로 땅이 된다.')],
    [7, [startle('chen'), weaken(0.82, 'wumingche')], T(null, '둑을 터서 물살을 타고 물러났으나, 물이 줄자 배가 바퀴에 걸렸다. 오명철과 삼만 명이 사로잡혔다. 소마하는 여든 기로 앞을 뚫고 회남으로 돌아갔다.')],
  ],
});

// 578년 4월, 사수 어귀. 번의가 쌓은 성을 허물었다.
export const siMouthWall = early('사수 어귀의 새 성', 'chen', `
  rrrrrrrrrrrrr
  rrrr.....rrrr
  ...c..c..c...
  ...c.....c...
  ...ccc.ccc...
  .............
  ..f.......f..
  .............
  .....f.......
  m...........m`, {
  build: 'stockade', me: [['yangsu', 6, 8]],
  foe: [['fanyiChen', 6, 2, 2, 'guard'], ['infantry', 6, 4], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 5, 3], ['spear', 7, 3], ['spear', 3, 5], ['cavalry', 9, 5], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 10, 4]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [6, 9], [4, 8]], choose: HUAI,
  win: 'fanyiChen',
  turns: [
    [1, [], T(null, '번의가 군사를 보내 회수를 건너 청수 어귀 맞은편에 성을 쌓았다.'), G('흙이 아직 마르지 않았다. 마르기 전에 허물면 삽으로 되고, 마른 뒤에는 목숨으로 해야 한다.')],
    [4, [come('infantry-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], X('fanyiChen', '쌓은 지 며칠이라고 벌써 왔느냐! 삽을 놓고 창을 들어라!')],
    [7, [weaken(0.84, 'fanyiChen')], S(null, '진나라 장수 번의가 사구에 성을 쌓자 양소가 쳐서 달아나게 하고, 쌓은 것을 평평하게 허물었다.')],
  ],
});

// 579년, 회남. 위효관을 따라가 따로 우이와 종리를 떨어뜨렸다.
export const xuyiFall = early('우이성', 'chen', `
  mm..rrrrrrrrr
  m.ccccccc.rrr
  ..c.....c...r
  ..c..c..c....
  ..ccc.ccc....
  .............
  ...f.....f...
  .............
  .............
  m..........mm`, {
  me: [['yangsu', 6, 8]],
  foe: [['xuyiCaptain', 5, 2, 2, 'guard'], ['infantry', 5, 4], ['infantry', 4, 5], ['spear', 6, 5], ['spear', 4, 3], ['spear', 6, 3], ['cavalry', 9, 4], ['cavalry', 10, 5], ['archer', 3, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['infantry', 9, 2]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [4, 8], [8, 8]], choose: HUAI,
  win: 'xuyiCaptain', bonus: 11,
  turns: [
    [1, [], S(null, '위효관을 따라 회남을 돌았다. 양소는 따로 우이와 종리를 떨어뜨렸다.'), G('노장께서 두 성을 나에게 맡기셨다. 두 성이면 두 번 배울 수 있겠구나.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('xuyiCaptain', '건강에서 구원이 온다! 사흘만, 사흘만 버텨라!')],
    [7, [weaken(0.84, 'xuyiCaptain')], T(null, '우이와 산양을 비롯한 아홉 고을 백성이 스스로 빠져나와 강남으로 돌아갔다.')],
  ],
});

export const zhongliFall = early('종리성', 'chen', `
  rrrrrrrrrrrrr
  ..ccccccccc..
  ..c.......c..
  ..c..ccc..c..
  ..c.......c..
  ..ccc...ccc..
  .............
  .f.........f.
  .............
  .............
  mm.........mm`, {
  me: [['yangsu', 6, 9]],
  foe: [['zhongliCaptain', 6, 2, 2, 'guard'], ['infantry', 6, 5], ['infantry', 5, 6], ['spear', 7, 6], ['spear', 5, 4], ['spear', 7, 4], ['cavalry', 2, 6], ['cavalry', 10, 6], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['infantry', 4, 2], ['infantry', 8, 2]],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [8, 9]], choose: HUAI,
  win: 'zhongliCaptain', bonus: 11,
  turns: [
    [1, [], G('옛날 여기서 위나라 수십만이 회수에 빠져 죽었다. 이긴 옛일을 믿는 성은 지키는 법을 잊는다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X('zhongliCaptain', '이 강물 밑에 위나라 군사가 얼마나 누워 있는지 아느냐? 자리는 아직 남았다!')],
    [7, [weaken(0.84, 'zhongliCaptain')], T(null, '이때부터 장강 북쪽의 땅은 모두 북주의 것이 되었다.')],
  ],
});

// 580년, 석제. 울지형을 따라 호뢰를 막은 우문주를 깨뜨렸다.
export const shijiBank = early('석제의 우문주', 'warlord', `
  mmmmm...mmmmm
  mmm.......mmm
  mm..c.c.c..mm
  m...c...c...m
  ....cc.cc....
  .............
  ...f.....f...
  .............
  .............
  rrrrr...rrrrr`, {
  build: 'stockade', me: [['yangsu', 6, 8]],
  foe: [['yuwenzhou', 6, 2, 2, 'guard'], ['cavalry', 5, 5, 1], ['cavalry', 7, 5], ['cavalry', 3, 4], ['cavalry', 9, 4], ['infantry', 6, 4], ['infantry', 6, 3], ['spear', 5, 3], ['spear', 7, 3], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['horsearcher', 10, 3]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [4, 8], [8, 8]], choose: 'yangyue fatherVeteran yuwenxinZhou liangshiyan weixiaokuan duanwenzhen junyiSui licheSui',
  win: 'yuwenzhou',
  turns: [
    [1, [], S(null, '변주자사로 가다가 낙양에 이르렀을 때 울지형이 일어났다. 형주자사 우문주가 호뢰를 차지하고 그에게 붙으니 양소가 나아갈 수 없었다.'), G('승상께서 하내의 군사를 주셨다. 길을 막은 자를 치우지 않으면 우리는 낙양에서 구경만 하게 된다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('yuwenzhou', '나는 황실의 성을 가졌다. 너는 누구의 성을 위해 싸우느냐, 양소!')],
    [8, [weaken(0.84, 'yuwenzhou')], T(null, '석제에서 양소가 우문주를 쳐 죽였다. 그 공으로 서주총관이 되고 청하군공에 봉해졌다.')],
  ],
});
