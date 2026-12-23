import { J, T, X, D, come, fight, startle, weaken } from './kit.js';

// 620년 가을부터 621년 여름. 낙양과 호뢰관

// 자간. 가볍게 정찰 나갔다가 왕세충의 삼만에 에워싸였다.
export const cijian = fight('자간의 포위', 'zheng', `
  mmff.....ffmmm
  mf.........fmm
  f....f......fm
  ........f....f
  ...f..........
  ..............
  ...f..........
  ........f....f
  f....f......fm
  mf.........fmm
  mmff.....ffmmm`, {
  bonus: 11,
  me: [['lishimin', 2, 5], ['luoshixin', 3, 3]],
  foe: [['wangshichong', 12, 5, 5, 'hold'], ['yanqi', 11, 5, 3, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 9, 5, 0, 'hold'], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 5], [3, 6], [1, 5]], choose: 'qinshubao yuchijingde lijunxian fangxuanling chengzhijie qututong zhaizhangsun duanzhixuan duruhui',
  win: 'yanqi',
  turns: [
    [1, [], T(null, '세민이 가벼운 기병을 거느리고 왕세충을 살피다가 갑자기 마주쳤다. 수가 맞지 않고 길은 험해 에워싸였다.'), J('lishimin', '너희가 먼저 돌아가라. 뒤는 내가 막는다.')],
    [3, [come('yanqi', 'infantry-1')], T(null, '세민이 좌우로 달리며 활을 쏘니 시위 소리마다 적이 쓰러졌다.'), X('yanqi', '저 활 든 자가 진왕이다! 사로잡으면 벼슬이다!')],
    [6, [come('wangshichong', 'spear-3', 'spear-4')], T(null, '진영에 돌아왔을 때 얼굴이 먼지로 덮여 군사들이 알아보지 못하고 막으려 했다. 투구를 벗고 말하고서야 들어갔다.')],
  ],
});

// 선무릉. 의심받던 위지경덕이 단웅신을 창으로 떨어뜨렸다.
export const xuanwuling = fight('선무릉의 단웅신', 'zheng', `
  mmff......ffmmm
  mf..........fmm
  f.....f......fm
  ...........f..f
  ....f..........
  .......f.......
  ....f..........
  ...........f..f
  f.....f......fm
  mf..........fmm
  mmff......ffmmm`, {
  bonus: 12,
  me: [['lishimin', 3, 5], ['yuchijingde', 2, 5]],
  foe: [['shanxiongxin', 9, 5, 5, 'hold'], ['chenzhilue', 12, 5, 4, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 10, 4], ['archer', 10, 6], ['spear', 11, 5, 0, 'hold'], ['cavalry', 13, 4, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold'], ['spear', 12, 3, 0, 'hold'], ['spear', 12, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 5], [3, 4], [3, 6]], choose: 'qututong qinshubao chengzhijie fangxuanling zhaizhangsun yinkaishan lijunxian luoshixin duruhui',
  win: 'shanxiongxin chenzhilue',
  turns: [
    [1, [], T(null, '세민이 오백 기로 싸움터를 살피며 위나라 선무제의 무덤에 올랐다. 왕세충이 만여 명을 이끌고 갑자기 들이닥쳐 에워쌌다.'), X('shanxiongxin', '저기 있다! 내 창으로 끝을 내겠다!')],
    [3, [come('shanxiongxin', 'cavalry-1', 'cavalry-2')], T(null, '단웅신이 창을 끌고 곧장 세민에게 달려들었다. 위지경덕이 말을 뛰어 크게 소리치며 옆에서 찔러 단웅신을 말에서 떨어뜨렸다.'), X('yuchijingde', '왕께서는 제 뒤로 나오십시오!')],
    [6, [come('chenzhilue', 'spear-3', 'spear-4', 'spear-5')], T(null, '굴돌통이 큰 군사를 이끌고 뒤이어 왔다. 배창병 육천을 사로잡았다.')],
    [8, [], T('lishimin', '공의 갚음이 어찌 이리도 빠른가!')],
  ],
});

// 검은 옷과 검은 갑옷의 천 기
export const xuanjia = fight('검은 갑옷 천 기', 'zheng', `
  fff......cccc.
  ff.......c..c.
  .....f...c..c.
  .........cc.c.
  ...f..........
  .......f......
  ...f..........
  .........cc.c.
  .....f...c..c.
  ff.......c..c.
  fff......cccc.`, {
  bonus: 12,
  me: [['lishimin', 1, 5], ['qututong', 6, 4], ['dougui', 6, 6]],
  foe: [['geyanzhang', 12, 5, 5, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 9, 5, 0, 'hold'], ['spear', 10, 4, 0, 'hold'], ['spear', 10, 6, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'], ['archer', 11, 3, 0, 'guard'], ['cavalry', 13, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: 'qinshubao chengzhijie yuchijingde zhaizhangsun fangxuanling luoshixin qiuxinggong duruhui lijunxian',
  win: 'geyanzhang',
  turns: [
    [1, [], T(null, '세민은 날랜 기병 천여 명을 뽑아 모두 검은 옷에 검은 갑옷을 입혔다. 진숙보, 정지절, 위지경덕, 적장손이 나누어 거느렸고, 싸울 때마다 세민이 몸소 검은 갑옷을 입고 앞장섰다.'), X('qututong', '왕세충의 군사와 마주쳤다! 진영까지 물러설 틈이 없구나.')],
    [4, [come('geyanzhang', 'spear-3', 'spear-4', 'infantry-1')], X('geyanzhang', '검은 말, 검은 갑옷... 저것은 사람이냐, 먹구름이냐?')],
    [8, [], T(null, '왕세충이 크게 져서 육천여 명을 잃고 달아났다. 기병 장수 갈언장이 사로잡혔다.')],
  ],
});

// 곡수. 구행공이 말을 내주고, 단지현이 두 기병을 끌어내렸다.
export const gushui = fight('곡수의 연기', 'zheng', `
  mmm.......ff...
  mm.............
  m...f.......f..
  ....r..........
  rrrrr..........
  ....rrr........
  ......r........
  ......rrr......
  .f......rrrrrrr
  .........ccc.cc
  ff.......c....c`, {
  bonus: 14,
  me: [['lishimin', 2, 3], ['qiuxinggong', 3, 3], ['qututong', 3, 2]],
  foe: [['wangshichong', 12, 6, 6, 'hold'], ['spear', 6, 4], ['spear', 7, 5], ['cavalry', 7, 2], ['spear', 8, 4], ['archer', 9, 5], ['archer', 9, 3], ['cavalry', 9, 1], ['infantry', 10, 5, 0, 'hold'], ['spear', 11, 5, 0, 'hold'], ['spear', 11, 7, 0, 'hold'], ['cavalry', 13, 4, 0, 'hold'], ['cavalry', 13, 7, 0, 'hold'], ['archer', 13, 6, 0, 'hold']],
  size: [7, 8], spots: [[3, 1], [4, 1], [1, 3], [2, 2], [5, 3]], choose: 'duanzhixuan qinshubao yuchijingde fangxuanling chengzhijie zhaizhangsun luoshixin duruhui lijunxian',
  win: 'wangshichong',
  turns: [
    [1, [], T('lishimin', '적은 궁지에 몰렸다. 다 끌고 나와 요행을 바라는 것이니, 오늘 깨뜨리면 뒤에는 감히 나오지 못한다.'), T('lishimin', '굴돌통은 보병 오천으로 물을 건너 쳐라. 군사가 맞붙거든 연기를 올려라.')],
    [3, [], T(null, '세민이 탄 말이 화살에 맞아 쓰러졌다. 구행공이 뒤돌아 쏘니 빗나가는 화살이 없었다.'), X('qiuxinggong', '제 말에 오르십시오. 저는 칼을 들고 앞에서 뛰겠습니다!')],
    [6, [come('wangshichong', 'infantry-1', 'spear-4', 'spear-5')], D(null, '단지현의 말이 넘어져 사로잡혔다. 두 기병이 상투를 잡고 낙수를 건너려 할 때, 단지현이 몸을 솟구쳐 둘을 함께 말에서 떨어뜨리고 달려 돌아왔다.')],
    [9, [], T(null, '흩어졌다 다시 모이기를 네 번, 아침부터 한낮까지 싸워서야 왕세충의 군사가 물러났다. 마침내 낙양을 에워쌌다.')],
  ],
});

// 환원. 낙구에서 맞선 왕군곽을 도우러 갔다.
export const huanyuan = fight('환원 고갯길', 'zheng', `
  mmmmff....ffmm
  mmff........fm
  mf....ff.....f
  f.....f.......
  ..........f...
  ....f.........
  ..........f...
  f.....f.......
  mf....ff.....f
  mmff........fm
  mmmmff....ffmm`, {
  bonus: 11,
  me: [['lishimin', 1, 5], ['wangjunguo', 5, 5]],
  foe: [['shanxiongxin', 12, 5, 6, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 9, 5], ['infantry', 7, 5], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling zhaizhangsun lishiji luoshixin lijunxian duruhui',
  win: 'shanxiongxin',
  turns: [
    [1, [], T(null, '단웅신이 낙구에서 왕군곽과 맞섰다. 세민이 보병과 기병 오천을 이끌고 도우러 환원에 이르렀다.'), X('wangjunguo', '열세 사람으로 만 명을 깨뜨린 적도 있습니다. 조금 늦으셔도 괜찮습니다!')],
    [4, [come('shanxiongxin', 'spear-3', 'archer-2')], X('shanxiongxin', '그 검은 창잡이는 어디 있느냐? 무덤 위의 빚을 갚으러 왔다!')],
    [7, [startle('zheng')], T(null, '단웅신이 달아나자 왕군곽이 쫓아가 깨뜨렸다.')],
  ],
});

// 낙양 궁성. 한 달을 쳐도 떨어지지 않은 성
export const luoyangWall = fight('떨어지지 않는 낙양 궁성', 'zheng', `
  ..ff....cccccc
  .f......c....c
  ....f...cc...c
  ........c....c
  ..f.....cc...c
  ..............
  ..f.....cc...c
  ........c....c
  ....f...cc...c
  .f......c....c
  ..ff....cccccc`, {
  me: [['lishimin', 1, 5], ['qututong', 2, 3], ['qinwutong', 2, 7]],
  foe: [['wangshichong', 12, 5, 6, 'guard'], ['wangxuanying', 10, 3, 4, 'hold'], ['yanggongqing', 10, 7, 4, 'hold'], ['guoshiheng', 9, 4, 4, 'guard'], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 7, 1], ['cavalry', 7, 9], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['spear', 9, 2, 0, 'hold'], ['spear', 9, 8, 0, 'hold'], ['archer', 9, 6, 0, 'guard']],
  size: [7, 8], spots: [[2, 4], [2, 6], [3, 5], [1, 4], [1, 6]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling zhaizhangsun lishiji luoshixin yuwenshiji duruhui',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '낙양 궁성은 지키는 도구가 몹시 엄했다. 쉰 근짜리 돌을 이백 걸음 밖으로 날리고, 수레바퀴살 같은 여덟 활이 큰 도끼 같은 화살을 오백 걸음 밖으로 쏘았다.'), T('lishimin', '크게 일으켜 왔으니 한 번 힘들고 오래 편해야 한다. 낙양이 깨지지 않으면 군대는 돌아가지 않는다. 감히 돌아가자는 자는 벤다!')],
    [4, [come('wangxuanying', 'yanggongqing', 'infantry-1')], X('wangxuanying', '포위를 끊어라! 양식 길만 열면 산다!')],
    [7, [come('archer-1', 'archer-2', 'spear-3', 'spear-4')], T(null, '사방에서 밤낮으로 치기를 열흘 넘게 했지만 떨어지지 않았다. 성안에서 응하려던 사람이 열셋이었으나 모두 들켜 죽었다.')],
  ],
});

// 호뢰관 동쪽 이십 리. 네 사람만 남기고 적의 진영까지 갔다.
export const hulaoScout = fight('네 기병의 정찰', 'xia', `
  mmff......ffmmm
  mf...........fm
  f.....f.......f
  ...f......f....
  ...............
  .......f.......
  ...............
  ...f......f....
  f.....f.......f
  mf...........fm
  mmff......ffmmm`, {
  bonus: 12,
  me: [['lishimin', 7, 4], ['yuchijingde', 6, 4], ['lishiji', 3, 2]],
  foe: [['yinqiu', 12, 4, 5, 'hold'], ['shizan', 12, 6, 5, 'hold'], ['cavalry', 10, 4], ['cavalry', 10, 5], ['cavalry', 10, 6], ['cavalry', 11, 2], ['cavalry', 11, 8], ['horsearcher', 11, 4], ['horsearcher', 11, 6], ['cavalry', 12, 5, 0, 'hold'], ['cavalry', 13, 3, 0, 'hold'], ['cavalry', 13, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 8], [2, 4], [2, 6], [4, 6]], choose: 'qinshubao chengzhijie fangxuanling zhaizhangsun lijunxian wangjunguo houjunji xueshou duruhui',
  win: 'yinqiu shizan',
  turns: [
    [1, [], T('lishimin', '나는 활을 들고 공은 창을 들어 따르니, 백만 대군인들 나를 어찌하겠는가! 적이 나를 보고 돌아가면 그것이 상책이다.'), T('lishimin', '내가 바로 진왕이다!')],
    [2, [], T(null, '두건덕의 군중이 크게 놀라 오륙천 기가 쫓아 나왔다. 세민은 고삐를 늦추고 천천히 걸으며, 가까이 오는 자마다 쏘아 쓰러뜨렸다.'), X('yuchijingde', '먼저들 가라. 나와 왕께서 뒤를 맡는다.')],
    [4, [come('yinqiu', 'shizan', 'cavalry-6')], T(null, '세민이 조금씩 물러나 적을 숨은 군사 속으로 끌어들였다. 이세적과 진숙보, 정지절이 일어나 크게 깨뜨리고 은추와 석찬을 사로잡았다.')],
  ],
});

// 호뢰관. 아침부터 한낮까지 기다렸다.
export const hulao = fight('호뢰관', 'xia', `
  mmm..r.........
  mcc..r......f..
  mc...rr........
  mc....r...f....
  mcc...r........
  ......r........
  mcc...r....f...
  mc....rr.......
  mc.....r.......
  mcc....r....f..
  mmm....rr......`, {
  bonus: 15,
  me: [['lishimin', 2, 5], ['yuwenshiji', 4, 3], ['shidanai', 4, 7]],
  foe: [['doujiande', 13, 5, 6, 'hold'], ['spear', 7, 5], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 8, 2], ['cavalry', 9, 9], ['archer', 9, 5], ['archer', 9, 3], ['archer', 9, 7], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'], ['cavalry', 13, 3, 0, 'hold'], ['cavalry', 13, 7, 0, 'hold'], ['spear', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[3, 5], [3, 4], [3, 6], [4, 5], [4, 6]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling zhaizhangsun lishiji wangjunguo lidaoxuan duruhui',
  win: 'doujiande',
  turns: [
    [1, [], T('lishimin', '적은 산동에서 일어나 큰 적을 만난 적이 없다. 험한 곳을 건너며 떠드니 기율이 없고, 성 가까이 진을 치니 우리를 얕보는 것이다.'), T('lishimin', '우리가 나가지 않으면 저들의 기운은 저절로 쇠하고, 오래 서 있으면 굶주려 물러날 것이다. 그대들과 약속하건대 한낮이 지나면 반드시 깨뜨린다!')],
    [3, [weaken(0.9, 'spear-1', 'spear-2', 'spear-3', 'archer-1', 'archer-2', 'archer-3')], T(null, '아침부터 한낮까지 늘어서 있던 두건덕의 군사가 굶주리고 지쳐 모두 주저앉고, 물을 다투어 마시며 머뭇머뭇 물러나려 했다.'), T('lishimin', '칠 때다!')],
    [6, [come('doujiande', 'infantry-1', 'infantry-2', 'infantry-3', 'spear-4')], T(null, '두건덕의 신하들이 마침 아침 인사를 드리고 있었다. 당나라 기병이 갑자기 들이닥치자 신하들이 두건덕에게 몰려와 길을 막았다.')],
    [9, [startle('xia')], T(null, '세민이 사대내, 정지절, 진숙보를 이끌고 깃발을 말아 들고 들어가 적진 뒤로 나와 당나라 깃발을 폈다. 돌아본 군사들이 크게 무너졌다.')],
  ],
});

// 우구저. 두건덕이 창에 맞아 갈대밭에 숨었다.
export const niukou = fight('우구저의 두건덕', 'xia', `
  ff......rrrrrrr
  f........rrrrrr
  ....f......rrrr
  ........f..frrr
  ..........ff.rr
  ..........f....
  ....f....ff..f.
  ........f...ff.
  .f.......ff..f.
  ff.........f...
  fff......f...ff`, {
  bonus: 11,
  me: [['lishimin', 1, 5], ['shidanai', 2, 4]],
  foe: [['doujiande', 13, 5, 6, 'hold'], ['cavalry', 6, 4], ['cavalry', 6, 7], ['infantry', 7, 5], ['infantry', 7, 6], ['spear', 8, 4], ['spear', 9, 7], ['archer', 9, 5], ['spear', 11, 5, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['infantry', 12, 4, 0, 'hold'], ['cavalry', 12, 8, 0, 'hold'], ['infantry', 13, 6, 0, 'hold'], ['spear', 11, 8, 0, 'hold']],
  size: [7, 8], spots: [[2, 6], [2, 5], [1, 4], [1, 6], [3, 5], [3, 3]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling zhaizhangsun lishiji wangjunguo lidaoxuan duruhui',
  win: 'doujiande',
  turns: [
    [1, [], T(null, '삼십 리를 쫓았다. 두건덕은 창에 맞아 우구저에 숨었다.'), X('shidanai', '갈대가 흔들리는 곳이 셋입니다. 셋 다 가 보면 됩니다!')],
    [4, [come('infantry-3', 'infantry-4', 'spear-3', 'spear-4')], X('doujiande', '하왕이 여기서 갈대를 베고 눕는구나.')],
    [7, [come('doujiande')], T('doujiande', '죽이지 마라. 나는 하왕이다. 너를 부귀하게 해 줄 수 있다.')],
    [9, [], T(null, '세민이 꾸짖었다. “내가 왕세충을 치는데 너와 무슨 상관이기에 국경을 넘어 내 칼끝을 범했는가?” 두건덕이 답했다. “오늘 스스로 오지 않으면 멀리 잡으러 오시는 수고를 끼칠까 두려웠습니다.”')],
  ],
});
