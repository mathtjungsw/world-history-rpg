import { J, T, X, come, fight, startle, weaken } from './kit.js';

// 622년. 두건덕의 옛 장수 유흑달이 하북에서 다시 일어났다.
const HAN = { name: '유흑달', names: { infantry: '한동 보병', spear: '한동 창병', archer: '한동 궁병', cavalry: '한동 기병' } };

// 명수성 옆의 높은 무덤. 깃발로 왕군곽을 불러내고 스무 살 나사신이 대신 들어갔다. 게임은 길을 열어 두는 동안을 다룬다.
export const mingshuiMound = fight('명수성의 깃발', 'xia', `
  ff.......rrrrr
  f........rcccr
  .....f...rc.cr
  .........rc.cr
  ...ff.....c.cr
  ...f..........
  .....f....c.cr
  .........rc.cr
  .........rcccr
  f....f...rrrrr
  ff............`, {
  ...HAN,
  me: [['lishimin', 3, 6], ['luoshixin', 5, 5], ['wangjunguo', 11, 5]],
  foe: [['liuheita', 11, 10, 5, 'hold'], ['fanyuan', 9, 5, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 8, 3], ['cavalry', 8, 7], ['archer', 8, 4], ['archer', 8, 6], ['spear', 10, 10, 0, 'hold'], ['spear', 12, 10, 0, 'hold'], ['cavalry', 9, 10, 0, 'hold'], ['cavalry', 7, 1], ['archer', 13, 5]],
  size: [7, 8], spots: [[4, 6], [5, 4], [2, 5], [4, 7], [2, 7]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling lishiji lidaozong zhaizhangsun lijunxian duruhui',
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '명수성은 사방이 물이고 너비가 쉰 걸음이 넘었다. 유흑달이 성 동북쪽에 길 두 개를 쌓으며 쳤다. 세민이 세 번 구하러 갔지만 막혀 나아가지 못했다.'), T('luoshixin', '제가 왕군곽을 대신해 지키겠습니다.')],
    [3, [], T(null, '세민이 성 남쪽 높은 무덤에 올라 깃발로 왕군곽을 불렀다. 왕군곽은 힘껏 싸워 포위를 뚫고 나왔고, 나사신은 이백 명을 이끌고 그 틈에 들어갔다.'), X('wangjunguo', '깃발이 보인다! 나사신 장군, 성을 부탁합니다!')],
    [5, [come('fanyuan', 'cavalry-3')], X('fanyuan', '성에 들어간 자가 누구든, 물 안에 갇힌 것은 같다.')],
    [7, [come('liuheita', 'spear-1', 'spear-2')], T(null, '큰 눈이 내려 구원병이 갈 수 없었다. 여드레 만에 성이 떨어졌다. 유흑달이 나사신의 용맹을 듣고 살리려 했으나 굽히지 않아 죽였다. 스무 살이었다.')],
  ],
});

// 나흘 뒤, 명수성을 되찾았다.
export const mingshuiRetake = fight('명수성을 되찾다', 'xia', `
  ff......rrrrrr
  f.......rccccr
  ....f...rc..cr
  .........c..cr
  ..f......cc.cr
  ..............
  ..f......cc.cr
  .........c..cr
  ....f...rc..cr
  f.......rccccr
  ff......rrrrrr`, {
  ...HAN, bonus: 12,
  me: [['lishimin', 1, 5], ['wangjunguo', 2, 4]],
  foe: [['fanyuan', 12, 5, 5, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 7, 2], ['cavalry', 7, 8], ['spear', 9, 5, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['spear', 10, 5, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['archer', 11, 2, 0, 'guard'], ['archer', 11, 8, 0, 'guard']],
  size: [7, 8], spots: [[2, 6], [2, 5], [1, 4], [1, 6], [3, 5], [3, 3]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling lishiji lidaozong zhaizhangsun lijunxian duruhui',
  win: 'fanyuan',
  turns: [
    [1, [], X('wangjunguo', '저 성을 나온 사람은 저이고, 남은 사람은 나사신입니다. 제가 앞장서겠습니다.'), T(null, '신사일에 세민이 명수성을 빼앗았다.')],
    [4, [come('spear-1', 'archer-1', 'archer-2')], X('lishimin', '성벽에 붙거든 먼저 나사신을 찾아라. 여기 두고 갈 수 없다.')],
    [7, [come('fanyuan', 'infantry-3', 'infantry-4')], X('fanyuan', '한동왕께서 돌아오실 때까지다. 한 사람도 물로 뛰어들지 마라!')],
  ],
});

// 이세적의 진영이 습격당하자 구하러 갔다가 도리어 에워싸였다.
export const shijiCamp = fight('이세적의 진영을 구하다', 'xia', `
  ffff.......ffm
  ff..........ff
  f.....f......f
  ...f.....f....
  ......ccc.....
  ......c.c.....
  ......ccc.....
  ...f.....f....
  f.....f......f
  ff..........ff
  ffff.......ffm`, {
  ...HAN, bonus: 11,
  me: [['lishimin', 2, 5], ['lishiji', 7, 5]],
  foe: [['liuheita', 12, 5, 6, 'hold'], ['wangxiaohu', 10, 5, 5, 'hold'], ['gaoyaxian', 7, 8, 5, 'hold'], ['cavalry', 5, 2], ['cavalry', 5, 8], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 7, 2], ['archer', 10, 3], ['archer', 10, 7], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['spear', 12, 3, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 6], [1, 5], [3, 5], [1, 4], [1, 6]], choose: 'yuchijingde lidaozong qinshubao chengzhijie fangxuanling zhaizhangsun lijunxian wangjunguo duruhui',
  win: 'wangxiaohu gaoyaxian',
  turns: [
    [1, [], T(null, '유흑달이 몰래 이세적의 진영을 덮쳤다. 세민이 군사를 이끌고 그 뒤를 쳐서 구하려다 유흑달에게 에워싸였다.'), X('lishiji', '왕께서 오셨는데 어째서 제가 구해야 할 분이 한 분 더 는 것 같습니까!')],
    [3, [come('gaoyaxian')], T(null, '고아현이 취한 채로 홀로 말을 달려 쫓아오다가 창에 찔려 떨어졌다. 다른 날의 일이다.')],
    [5, [come('wangxiaohu', 'cavalry-3', 'cavalry-4')], T(null, '위지경덕이 장사들을 이끌고 포위를 뚫고 들어왔다. 세민은 이도종과 함께 그 틈으로 빠져나왔다.')],
  ],
});

// 둑이 터지면 강가의 군사가 흔들린다.
const flood = weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3', 'spear-1', 'spear-2', 'spear-3', 'archer-1', 'archer-2', 'archer-3');

// 명수. 상류에 둑을 쌓고 적이 건너오기를 기다렸다.
export const mingshui = fight('명수의 둑', 'xia', `
  f......f......f
  ...............
  ..f........f...
  ...............
  .....f...f.....
  ...............
  f......f......f
  ...............
  rrrrrr...rrrrrr
  rrrrrrr.rrrrrrr
  ff...........ff`, {
  ...HAN, bonus: 15,
  me: [['lishimin', 6, 1], ['lidaozong', 4, 2], ['yuchijingde', 8, 2]],
  foe: [['liuheita', 7, 10, 7, 'hold'], ['wangxiaohu', 9, 10, 5, 'hold'], ['cavalry', 5, 6], ['cavalry', 9, 6], ['cavalry', 2, 7], ['cavalry', 12, 7], ['infantry', 6, 7], ['infantry', 8, 7], ['spear', 7, 7], ['archer', 6, 8], ['archer', 8, 8], ['spear', 7, 8, 0, 'hold'], ['infantry', 7, 9, 0, 'hold'], ['spear', 6, 10, 0, 'hold'], ['archer', 10, 10, 0, 'hold']],
  size: [7, 8], spots: [[5, 1], [7, 1], [5, 2], [7, 2], [3, 1], [9, 1]], choose: 'qinshubao chengzhijie fangxuanling lishiji zhaizhangsun lijunxian wangjunguo qiuxinggong duruhui',
  win: 'liuheita wangxiaohu',
  turns: [
    [1, [], T('lishimin', '내가 적과 싸우기를 기다렸다가 둑을 터라.'), J(null, '두 달을 맞선 끝에 양식이 떨어진 유흑달이 보병과 기병 이만을 이끌고 명수를 건너, 새벽에 당나라 진영을 눌러 왔다.')],
    [5, [], T(null, '세민이 날랜 기병으로 적의 기병을 깨뜨리고, 이긴 기세로 보병을 짓밟았다. 유흑달의 무리는 죽기로 싸워 한낮부터 저물 때까지 이어졌다.')],
    [7, [flood, come('liuheita', 'wangxiaohu', 'spear-2', 'infantry-3')], T(null, '둑이 터져 물이 크게 밀려오니 깊이가 한 길이 넘었다.'), X('wangxiaohu', '꾀도 힘도 다했습니다. 어서 몸을 피하십시오!')],
    [10, [startle('xia')], T(null, '유흑달은 이백 기와 함께 돌궐로 달아났다. 남은 무리는 그것도 모르고 싸우고 있었다. 물에 빠져 죽은 사람이 수천이었다.')],
  ],
});

// 산동의 서원랑. 열 성을 얻고 돌아왔다.
export const jiyin = fight('서원랑의 열 성', 'bandit', `
  ff.....rr..cccc
  f......rr..c..c
  ....f..rr..c..c
  .......rr..cc.c
  ...f...........
  ...............
  ...f...........
  .......rr..cc.c
  ....f..rr..c..c
  f......rr..c..c
  ff.....rr..cccc`, {
  name: '서원랑의', bonus: 11,
  me: [['lishimin', 1, 5], ['lishiji', 2, 4]],
  foe: [['xuyuanlang', 13, 5, 6, 'hold'], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 9, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 4], ['archer', 10, 6], ['spear', 12, 4, 0, 'hold'], ['infantry', 12, 5, 0, 'hold'], ['spear', 12, 6, 0, 'hold'], ['archer', 12, 2, 0, 'guard'], ['archer', 12, 8, 0, 'guard']],
  size: [7, 8], spots: [[2, 6], [2, 5], [1, 4], [1, 6], [3, 5], [2, 3]], choose: 'yuchijingde qinshubao chengzhijie fangxuanling lidaozong zhaizhangsun wangjunguo qiuxinggong lijunxian',
  win: 'xuyuanlang',
  turns: [
    [1, [], T(null, '세민은 유흑달을 친 뒤 장안으로 불려 갔다. 서원랑을 칠 형세를 설명하자 고조는 다시 세민을 여양으로 보내 제음에 모이는 대군에 합류하게 했다.'), X('xuyuanlang', '하왕도 정왕도 한동왕도 갔다. 이제 산동에 왕은 나 하나인가?')],
    [4, [come('infantry-2', 'spear-3', 'spear-4')], X('lishiji', '남은 성은 제가 맡겠습니다. 왕께서는 장안을 살피십시오. 그쪽이 더 걱정입니다.')],
    [7, [come('xuyuanlang')], T(null, '세민은 이세적 등에게 뒤를 맡기고 군사를 돌렸다. 서원랑은 이듬해 성을 버리고 달아나다 들사람들에게 죽었다.')],
  ],
});
