import { D, FIRST, G, K, NORTH, P, X, but, come, fight, startle, weaken } from './kit.js';

// 340년 무렵으로 가정한 첫 전쟁과, 남쪽에서 돌아온 뒤의 북쪽 전쟁

// 기둥 글 13~14줄. 아추타와 나가세나
export const ahichhatra = fight('두 왕의 이름', 'naga', `
  ..f...........
  .....cccc.....
  .....c..c...f.
  .....cc.c.....
  .f............
  ..........f...
  ..............
  ....f.........
  ............f.
  .f............
  ..............
  ..............`, {
  name: '아추타와 나가세나',
  names: { infantry: '아히차트라 보병', spear: '아히차트라 창병', archer: '파드마바티 궁병', cavalry: '파드마바티 기병' },
  me: [['samudragupta', 6, 10], ['harishenaSG', 7, 10]],
  foe: [['achyutaSG', 7, 2, 0, 'hold'], ['nagasenaSG', 10, 4], ['infantry', 5, 5], ['infantry', 8, 5], ['spear', 7, 4, 0, 'guard'], ['archer', 11, 3], ['cavalry', 2, 5]],
  size: [4, 5], spots: [[5, 10], [8, 10], [6, 11], [7, 11]], choose: but(FIRST, 'harishenaSG'),
  win: 'nagasenaSG achyutaSG',
  turns: [
    [1, [], P(null, '왕은 끝을 모르고 솟는 제 팔의 힘으로, 남의 도움 없이 아추타와 나가세나를 뿌리째 뽑았다고 적혔다.'), D(null, '아추타는 아히차트라, 나가세나는 파드마바티의 왕으로 짐작한다. 둘이 한자리에서 싸웠는지는 알 수 없다.'), X('harishenaSG', '‘남의 도움 없이’라고 적으면 되겠습니까? 저도 여기 있는데요.'), G('자네는 적는 사람이잖나. 적는 사람은 안 세는 법일세.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('nagasenaSG', '우리가 오늘 나온다는 걸 어떻게 알았지? 방에는 나하고 새밖에 없었는데.')],
    [6, [weaken(0.86, 'achyutaSG', 'nagasenaSG')], X('achyutaSG', '내 동전에는 바퀴를 새겼다. 굴러가라고 새긴 건데, 이쪽으로 굴러올 줄이야.')],
  ],
});

// 기둥 글 21줄. 가나파티 나가. 동전이 많이 나온 마투라를 싸움터로 골랐다
export const mathura = fight('야무나의 뱀 깃발', 'naga', `
  ss.........f..
  ss...ccccc....
  .s...c...c....
  .ss..c...c..f.
  ..s..cc.cc....
  ..ss..........
  ...s......f...
  ...s..........
  ..ss....f.....
  ..s...........
  .ss...........
  .s............`, {
  name: '마투라',
  me: [['samudragupta', 8, 10], ['tilabhattakaSG', 7, 10]],
  foe: [['ganapatiSG', 7, 2, 1, 'hold'], ['yamunaHeadSG', 7, 5, 1], ['spear', 6, 3, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['infantry', 5, 6], ['infantry', 9, 6], ['cavalry', 11, 5], ['cavalry', 12, 7], ['elephant', 10, 4]],
  size: [5, 7], spots: [[6, 10], [9, 10], [6, 11], [7, 11], [8, 11], [9, 11]], choose: but(NORTH, 'tilabhattakaSG'),
  win: 'yamunaHeadSG ganapatiSG',
  turns: [
    [1, [], P(null, '북쪽 땅의 왕들을 힘으로 뿌리째 뽑았다는 글에 가나파티 나가의 이름이 있다.'), D(null, '그의 동전은 마투라에서 가장 많이 나왔다. 비디샤의 왕이라고 보는 의견도 있다.'), X('tilabhattakaSG', '저 깃발은 뱀이고 우리 깃발은 가루다입니다. 뱀 잡는 새지요. 깃발끼리 벌써 싸웁니다.'), G('깃발은 바람하고 싸우는 거네. 우리는 저 문하고 싸우고.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('yamunaHeadSG', '남쪽 왕들은 풀어 줬다면서? 그럼 우리도 좀 잡혔다가 풀려나면 안 되나?')],
    [7, [weaken(0.84, 'ganapatiSG', 'yamunaHeadSG')], X('ganapatiSG', '우리 집안은 이 강에서 말 제사를 열 번 지냈다. 뽑는다고 뽑힐 뿌리가 아니다.')],
  ],
});

// 기둥 글 21줄. 마틸라. 불란드샤르에서 나온 ‘마틸라’ 도장에 기대어 자리를 골랐다
export const matila = fight('도장 하나 남긴 왕', 'naga', `
  ..f......f....
  ..............
  ...f......f...
  ..............
  .....f..f.....
  ..f.........f.
  ..............
  .....f........
  ..........f...
  .f............
  ..............
  ..............`, {
  name: '마틸라',
  me: [['samudragupta', 6, 10], ['gopalaSG', 8, 10]],
  foe: [['matilaSG', 6, 1, 1, 'hold'], ['sealHeadSG', 8, 4, 1], ['spear', 5, 2, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 4, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['cavalry', 1, 4], ['cavalry', 12, 4], ['cavalry', 10, 3], ['infantry', 4, 5], ['infantry', 9, 5], ['elephant', 6, 4]],
  size: [5, 7], spots: [[5, 10], [7, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(NORTH, 'gopalaSG'),
  win: 'sealHeadSG matilaSG',
  turns: [
    [1, [], P(null, '뿌리째 뽑힌 왕들 가운데 두 번째 이름이 마틸라다.'), D(null, '불란드샤르에서 ‘마틸라’라고 새긴 도장이 나왔다. 왕이라는 말이 없어 다른 사람의 도장이라고 보는 의견도 있다.'), X('gopalaSG', '저쪽 기병이 양옆에서 옵니다. 넓은 들이라 숨을 데가 없습니다. 저희도, 저쪽도요.'), G('그럼 서로 공평하군. 말은 말한테 맡기고 우리는 가운데로 가세.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('sealHeadSG', '도장은 잘 뒀지? 싸움에 져도 도장만 있으면 다시 시작할 수 있다!')],
    [6, [startle('naga'), weaken(0.84, 'matilaSG', 'sealHeadSG')], X('matilaSG', '점토에 찍은 이름이 돌에 새긴 이름보다 오래갈지 누가 아느냐.')],
  ],
});

// 기둥 글 21줄. 찬드라바르만. 수수니아 바위 글의 왕
export const susunia = fight('바위에 이름을 새긴 왕', 'pushkara', `
  mmm...mmmm..mm
  mm....mmm....m
  m.....mm......
  ..............
  ..f........f..
  ..............
  m.....f......m
  mm...........m
  ..............
  ...f......f...
  ..............
  ..............`, {
  name: '푸슈카라나',
  me: [['samudragupta', 6, 10], ['bhadrakaSG', 7, 10]],
  foe: [['chandravarmanSG', 4, 1, 2, 'hold'], ['rockHeadSG', 10, 3, 1], ['elephant', 4, 4], ['elephant', 8, 4], ['spear', 3, 2, 0, 'guard'], ['spear', 5, 2, 0, 'guard'], ['archer', 3, 1, 0, 'guard'], ['archer', 11, 1, 0, 'guard'], ['archer', 10, 1, 0, 'guard'], ['infantry', 3, 5], ['infantry', 10, 5], ['infantry', 6, 5]],
  size: [5, 7], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(NORTH, 'bhadrakaSG'),
  win: 'rockHeadSG chandravarmanSG',
  turns: [
    [1, [], P(null, '뿌리째 뽑힌 왕들 가운데 네 번째 이름이 찬드라바르만이다.'), K(null, '벵골 서쪽 수수니아 언덕의 바위에 푸슈카라나의 왕 찬드라바르만의 글이 남아 있다. 다모다르강 가의 포카란 마을이 그의 도읍이었을 것이다.'), X('bhadrakaSG', '저 바위에 벌써 자기 이름을 새겨 놨습니다. 싸우기도 전에요. 부지런도 하지.'), G('이름은 새겨 두면 그만이지만 코끼리는 그늘을 찾는다네. 해가 높아질 때 치세.')],
    [4, [come('elephant-1', 'elephant-2', 'infantry-1', 'infantry-2')], X('rockHeadSG', '돌에 새긴 건 안 지워진다. 사람만 버티면 된다!')],
    [7, [weaken(0.84, 'chandravarmanSG', 'rockHeadSG')], X('chandravarmanSG', '그대도 돌에 새기겠지. 그때 내 이름을 빼지는 말게. 이긴 상대가 없으면 자랑도 못 하니.')],
  ],
});

// 기둥 글 21줄. 숲 나라의 모든 왕
export const atavika = fight('열여덟 숲', 'atavi', `
  mmff...ffmmmmm
  mf......fffmmm
  ff.......ffffm
  f....ff....fff
  ....ffff.....f
  ff...ff....f..
  fff.......fff.
  .f.........f..
  ....f....f....
  ..............
  ..f........f..
  ..............`, {
  me: [['samudragupta', 6, 10], ['virakaSG', 7, 10]],
  foe: [['rootHeadSG', 5, 1, 2, 'hold'], ['drumHeadSG', 9, 3, 1], ['archer', 2, 4], ['archer', 11, 4], ['archer', 4, 2, 0, 'guard'], ['archer', 7, 1, 0, 'guard'], ['infantry', 1, 6], ['infantry', 12, 6], ['infantry', 6, 4], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['elephant', 4, 4], ['elephant', 9, 5]],
  size: [6, 8], spots: [[5, 10], [8, 10], [9, 10], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(NORTH, 'virakaSG'),
  win: 'drumHeadSG rootHeadSG',
  turns: [
    [1, [], P(null, '왕은 숲 나라의 모든 왕을 섬기는 사람으로 삼았다고 적혔다.'), K(null, '뒷날의 글에는 다바라 땅과 함께 열여덟 숲 나라가 나온다. 빈디아 산줄기의 숲이었을 것이다.'), X('virakaSG', '북소리가 네 군데서 납니다. …이제 다섯 군데입니다.'), G('북 치는 사람이 많은지, 한 사람이 뛰어다니는지 가 보면 알겠지.')],
    [3, [come('archer-1', 'archer-2', 'infantry-1', 'infantry-2')], X('drumHeadSG', '나 혼자다! 숨차 죽겠다!')],
    [7, [weaken(0.82, 'rootHeadSG', 'drumHeadSG')], X('rootHeadSG', '숲에는 임금이 없다. 나무가 있을 뿐이다. 나무를 다 이길 수 있겠느냐.')],
  ],
});
