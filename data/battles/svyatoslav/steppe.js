import { G, HOME, P, X, YOUNG, come, fight, startle, weaken } from './kit.js';
// 965~968년. 볼가와 돈, 캅카스의 들판에서 키이우의 초원까지
// 965년. 하자르의 들판.
export const kagan = fight('카간의 깃발', 'khazar', `
  ...............
  ..f.........f..
  ...............
  .......f.......
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  me: [['svyatoslav', 7, 7]],
  foe: [['kaganRU', 7, 1, 2, 'guard'], ['tarkhanRU', 10, 2, 1], ['horsearcher', 3, 2], ['cavalry', 12, 3], ['spear', 6, 3], ['infantry', 8, 3], ['archer', 5, 2]],
  size: [5, 7], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [6, 8], [8, 8], [7, 8]], choose: YOUNG,
  win: 'tarkhanRU kaganRU',
  turns: [
    [1, [], P(null, '스뱌토슬라프가 하자르로 나아갔다. 하자르 사람들은 이를 듣고 제 임금 카간과 함께 맞으러 나왔다.'), X('kaganRU', '온다고 미리 알린 자가 너냐? 그래서 나도 미리 와서 기다렸다. 햇볕이 꽤 뜨겁더구나.'), G('알렸으니까 왔지. 안 왔으면 거짓말이 되잖아.')],
    [3, [come('horsearcher-1', 'cavalry-1', 'spear-1')], X('tarkhanRU', '수레가 없다! 솥도 없다! 저것들은 대체 뭘 먹고 여기까지 왔느냐?')],
    [6, [startle('khazar'), weaken(0.86, 'kaganRU', 'tarkhanRU')], X('kaganRU', '쟁기마다 은화 한 닢. 그걸 받던 사람이 나였지. …셈이 끝난 모양이다.')],
  ],
});
// 965년. 벨라야 베자(사르켈).
export const sarkel = fight('하얀 벽돌의 성', 'khazar', `
  ...............
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  ..f.........f..
  ...............
  rrrrrr...rrrrrr
  ...............
  ...............`, {
  me: [['svyatoslav', 7, 8]],
  foe: [['sarkelRU', 7, 0, 2, 'guard'], ['brickRU', 9, 1, 1], ['archer', 5, 1], ['spear', 4, 3], ['spear', 10, 3], ['infantry', 7, 3], ['infantry', 6, 1], ['horsearcher', 12, 4]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 9]], choose: YOUNG,
  win: 'brickRU sarkelRU',
  turns: [
    [1, [], P(null, '스뱌토슬라프는 하자르를 이기고 그들의 성과 벨라야 베자를 빼앗았다.'), X('sarkelRU', '이 벽돌은 백 년 넘게 여기 쌓여 있었다. 너는 몇 살이냐?'), G('스물 좀 넘었어. 벽돌은 나이 들면 무거워지나? 나는 천막도 없어서 모르겠네.')],
    [3, [come('spear-1', 'spear-2', 'horsearcher-1')], X('brickRU', '저 사람들, 안장을 깔고 자더라! 밤에 다 봤다! 성을 줘도 못 쓸 사람들이야!')],
    [6, [startle('khazar'), weaken(0.86, 'sarkelRU', 'brickRU')], X('sarkelRU', '문 쪽 셋째 줄 벽돌은 헐겁다. 조심해라. …왜 알려 주는지는 나도 모르겠다.')],
  ],
});
// 965년. 야시의 산기슭.
export const yas = fight('야시의 산바람', 'alania', `
  mmm.........mmm
  mm...........mm
  ...............
  ....f.....f....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  ...............`, {
  me: [['svyatoslav', 7, 8]],
  foe: [['yasRU', 7, 1, 2, 'guard'], ['yasBowRU', 9, 2, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['horsearcher', 5, 2], ['spear', 6, 3], ['spear', 8, 3], ['archer', 7, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: YOUNG,
  win: 'yasBowRU yasRU',
  turns: [
    [1, [], P(null, '그는 야시와 카소그도 이겼다.'), X('yasRU', '강 사람이 산에는 왜 왔느냐? 여기는 배를 댈 데도 없는데.'), G('배는 두고 왔어. 말도 빌린 거고. …산이 이렇게 높은 줄은 몰랐네. 고개가 아프다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('yasBowRU', '바람이 내려간다! 바람보다 먼저 쏘지 마라, 바람이 화낸다!')],
    [6, [startle('alania'), weaken(0.86, 'yasRU', 'yasBowRU')], X('yasRU', '됐다. 바람이 너희 쪽으로 돌아섰다. 바람과는 싸우지 않는다.')],
  ],
});
// 965년. 카소그의 강가.
export const kasog = fight('카소그의 사슬 옷', 'alania', `
  ...............
  ..f.........f..
  ...............
  ...............
  rrrrrr...rrrrrr
  ...............
  ...f.......f...
  ...............
  ...............
  ...............`, {
  name: '카소그',
  me: [['svyatoslav', 7, 8]],
  foe: [['kasogRU', 7, 1, 3, 'guard'], ['kasogRiderRU', 11, 2, 1], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 7, 3], ['cavalry', 3, 2], ['cavalry', 4, 3], ['archer', 5, 2], ['archer', 9, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: YOUNG,
  win: 'kasogRiderRU kasogRU',
  turns: [
    [1, [], X('kasogRU', '이 옷의 고리가 몇 개인지 아느냐? 할아버지가 세다가 돌아가셨다. 아버지도 세다가 돌아가셨다.'), G('그럼 세지 마. 입고만 있어.')],
    [3, [come('cavalry-1', 'cavalry-2', 'kasogRiderRU')], X('kasogRiderRU', '여울로 몰아라! 저들은 신발이 젖는 걸 싫어할… 뭐야, 벌써 다 벗고 건너네!')],
    [6, [startle('alania'), weaken(0.86, 'kasogRU', 'kasogRiderRU')], X('kasogRU', '고리가 하나 빠졌다. 이제 셈이 하나 줄었군. 아들놈이 좋아하겠다.')],
  ],
});
// 966년. 오카강의 숲.
export const vyatichi = fight('쟁기와 은화', 'vyatich', `
  fff.........fff
  ff...........ff
  ....f.....f....
  ...............
  ff.........ff..
  ...............
  ....f....f.....
  ...............
  f.............f
  ...............`, {
  build: 'stockade',
  me: [['svyatoslav', 7, 8]],
  foe: [['vyatichRU', 7, 1, 3, 'guard'], ['vyatichBowRU', 5, 2, 1], ['archer', 9, 2], ['archer', 4, 3], ['infantry', 6, 3], ['infantry', 8, 3], ['infantry', 10, 3], ['spear', 7, 3], ['spear', 3, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: YOUNG,
  win: 'vyatichBowRU vyatichRU',
  turns: [
    [1, [], P(null, '966년, 스뱌토슬라프는 뱌티치를 이기고 공물을 매겼다.'), X('vyatichRU', '하자르가 없어졌다기에 잔치를 했다. 이틀 만에 네가 왔다. 누가 오든 은화는 쟁기 하나에 하나로구나.'), G('…그 말이 맞아서 할 말이 없네. 그래도 온다고 한 건 온 거야.')],
    [3, [come('spear-2', 'infantry-1', 'infantry-3')], X('vyatichBowRU', '나무 뒤에 서라! 나무가 많다! 한 사람에 두 그루씩은 돌아간다!')],
    [6, [startle('vyatich'), weaken(0.86, 'vyatichRU', 'vyatichBowRU')], X('vyatichRU', '알았다. 다만 셀 때는 부러진 쟁기는 빼 다오. 하자르 놈들은 그것까지 셌다.')],
  ],
});
// 968년. 키이우 밖의 초원.
export const steppe = fight('돌아온 공', 'pecheneg', `
  ...............
  .f...........f.
  ...............
  ...............
  ....s.....s....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  build: 'yurt',
  me: [['svyatoslav', 7, 7], ['preticzRU', 5, 7]],
  foe: [['pechenegRU', 7, 1, 3, 'guard'], ['pechenegRiderRU', 11, 2, 2], ['horsearcher', 2, 3], ['horsearcher', 12, 3], ['horsearcher', 5, 2], ['horsearcher', 9, 2], ['cavalry', 4, 3], ['cavalry', 10, 3], ['archer', 7, 3], ['spear', 6, 3]],
  size: [7, 9], spots: [[6, 7], [8, 7], [4, 7], [9, 7], [6, 8], [8, 8], [7, 8], [5, 8], [10, 7]], choose: HOME,
  win: 'pechenegRiderRU pechenegRU',
  turns: [
    [1, [], P(null, '그는 어머니와 아이들에게 입을 맞추고, 페체네그에게 당한 일을 슬퍼했다. 그리고 군사를 모아 그들을 초원으로 몰아냈다.'), X('pechenegRU', '프레티치, 너냐? 우리는 칼과 화살을 바꾼 사이 아니냐! 왜 거기 서 있느냐?'), X('preticzRU', '그 칼 잘 쓰고 있네! 미안하네만 오늘은 우리 공이 정말로 오셨네!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X('pechenegRiderRU', '돌아라! 돌면서 쏴라! 멈추면 저 사람하고 이야기를 해야 한다!')],
    [6, [startle('pecheneg'), weaken(0.86, 'pechenegRU', 'pechenegRiderRU')], X('pechenegRU', '초원은 넓다. 오늘 비켜 준 자리는 내일도 거기 있다. 스뱌토슬라프, 길에서 다시 보자.')],
  ],
});
