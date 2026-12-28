import { FIRST, G, R, SHIRVAN, X, come, fight, startle, weaken } from './kit.js';

// 1500~1501년. 열세 살의 첫 싸움에서 알완드의 낙타 줄까지

// 1500년 여름. 짐을 뒤지는 사이 되돌아온 요새 사람들
export const mantash = fight('짐을 뒤지는 사이', 'iran', `
  mmmm..f..mmmm
  mm.........mm
  m..cc.cc...fm
  ...c...c.....
  ...c...c..f..
  ...cc.cc.....
  .f...........
  m.........f.m
  m...........m
  mm...ff....mm
  mmmm.....mmmm`, {
  me: [['ismail', 5, 4], ['husaynLalaIS', 5, 6]],
  foe: [['deputyIS', 10, 3, 1], ['cavalry', 11, 4], ['cavalry', 1, 3], ['infantry', 9, 5], ['infantry', 9, 2], ['spear', 10, 6], ['archer', 5, 1], ['archer', 1, 5], ['infantry', 6, 9]],
  size: [5, 7], spots: [[4, 4], [6, 4], [4, 6], [6, 6], [5, 3], [5, 7]], choose: FIRST,
  name: '만타시군', names: { cavalry: '요새의 기병', infantry: '요새의 보병', spear: '요새의 창병', archer: '비탈의 활잡이' },
  win: 'deputyIS',
  turns: [
    [1, [], R(null, '만타시는 요새를 부하들에게 맡기고 달아났다. 주인 없는 방에 짐이 가득했고, 이스마일의 사람들은 자루를 뒤지느라 바빴다. 그때 문밖에서 함성이 났다.'), G('자루를 놓고 활을 들어라. 요새는 우리가 뺏은 게 아니라, 아직 비어 있을 뿐이다.')],
    [3, [come('cavalry-1', 'infantry-1', 'spear-1')], X('deputyIS', '봐라, 두 손에 짐을 들고 있다! 칼은 어느 손으로 뽑겠느냐?')],
    [5, [weaken(0.86, 'deputyIS')], X('husaynLalaIS', '도련님, 다들 자루를 버렸습니다. 이제야 손이 열 개로 늘었군요.')],
  ],
});

// 1500년 겨울. 배도 다리도 없는 쿠르강
export const kurFord = fight('말을 탄 채 강으로', 'iran', `
  .f...f...f...
  ..........f..
  .............
  ..f..........
  rrrrrrrrrrrrr
  ddddrrrdddddd
  ddddrrrdddddd
  rrrrrrrrrrrrr
  .............
  ...f.....f...
  .............`, {
  me: [['ismail', 5, 8], ['bayramIS', 6, 8]],
  foe: [['shakiIS', 5, 1, 2], ['infantry', 4, 3], ['infantry', 6, 3], ['archer', 3, 3], ['archer', 8, 3], ['cavalry', 9, 2], ['cavalry', 2, 2], ['spear', 5, 2], ['horsearcher', 7, 1]],
  size: [6, 7], spots: [[4, 8], [3, 8], [7, 8], [5, 9], [6, 9], [4, 9]], choose: SHIRVAN,
  name: '샤키군', names: { cavalry: '샤키 기병', infantry: '강둑의 보병', spear: '강둑의 창병', archer: '강둑의 활잡이', horsearcher: '샤키 궁기병' },
  win: 'shakiIS', theme: 'snow',
  turns: [
    [1, [], R(null, '먼저 간 바이람 베그는 쿠윤 울루미의 여울이 군대가 건널 만한 곳이 아니라며 멈춰 서 있었다. 뒤따라온 이스마일은 강을 한 번 보고, 말을 탄 채 물에 들어갔다.'), X('bayramIS', '깊습니다! 그쪽은 정말로 깊습니다!'), G('말의 귀가 보이는 동안은 깊지 않다. 가운데 여울로 와라.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('shakiIS', '강이 막아 준다더니, 저 아이는 강을 못 봤단 말이냐?')],
    [5, [weaken(0.86, 'shakiIS', 'spear-1')], X('bayramIS', '모두 건넜습니다. 앞으로는 깊이를 재지 않고 등을 보고 따라가겠습니다.')],
  ],
});

// 1500년 12월 무렵. 아버지와 할아버지가 쓰러진 땅의 왕
export const jabani = fight('시르반의 왕', 'iran', `
  ff..f...f..ff
  f...........f
  .............
  ...f.....f...
  .............
  .............
  ..f.......f..
  .............
  f...........f
  .............
  ff...f.f...ff`, {
  me: [['ismail', 6, 8], ['muhammadUIS', 5, 8]],
  foe: [['farrukhIS', 6, 1, 3], ['cavalry', 3, 3], ['cavalry', 9, 3], ['cavalry', 2, 4], ['cavalry', 10, 4], ['spear', 5, 2], ['spear', 7, 2], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 5, 3], ['archer', 7, 3]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: SHIRVAN,
  men: 'shirvan', name: '시르반군', win: 'farrukhIS',
  turns: [
    [1, [], R(null, '시르반의 왕 파루흐 야사르가 기병 이만과 보병 육천을 끌고 자바니로 왔다. 이스마일의 군사는 칠천이었다. 왕은 “그의 아버지가 받은 것을 그도 받게 하겠다”고 말하고 다녔다.'), G('아버지가 받은 것은 내가 안다. 오늘은 내가 드릴 것이 있어서 왔다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('farrukhIS', '아이 하나에 모자 칠천 개라. 밀어라, 날이 저물기 전에 끝내자.')],
    [5, [weaken(0.84, 'farrukhIS', 'spear-1', 'spear-2'), startle('iran')], X('muhammadUIS', '가운데가 열렸습니다. 숫자가 많으니 돌아설 자리가 없는 모양입니다!')],
  ],
});

// 1501년 봄. 세금을 내지 않겠다는 바다 곁의 성
export const baku = fight('망루가 무너진 자리', 'iran', `
  sssssssssssss
  ss..ccccc..ss
  s...c...c...s
  ....c...c....
  ....c...c....
  ....cc.cc....
  .............
  .f.........f.
  .............
  ...f.....f...
  .............`, {
  me: [['ismail', 6, 8], ['iliasIS', 5, 8]],
  foe: [['bakuIS', 6, 2, 3, 'guard'], ['spear', 6, 5, 1, 'guard'], ['spear', 5, 4], ['infantry', 7, 4], ['infantry', 5, 3], ['archer', 7, 2, 0, 'hold'], ['archer', 5, 2, 0, 'hold'], ['archer', 6, 3, 0, 'hold'], ['infantry', 7, 3]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [3, 7]], choose: SHIRVAN,
  men: 'shirvan', name: '바쿠 수비대', win: 'bakuIS',
  turns: [
    [1, [], R(null, '바쿠의 성주는 자리에 없었고, 성은 그의 아내가 지키고 있었다. 항복하라고 간 사람들은 돌아오지 못했다. 카스피해의 바람이 성벽을 때리는 동안 땅 밑에서는 굴을 파는 소리가 났다.'), G('굴이 다 될 때까지 성문을 두드려라. 저쪽이 문만 보고 있게.')],
    [4, [startle('iran')], R(null, '굴 끝에서 큰 돌이 나왔다. 그 밑에 화약을 놓고 터뜨리자 망루 하나가 주저앉았다. 성안 사람들은 천막 깔개를 들고 나와 그 틈을 막았다.'), X('minerIS', '돌은 무너뜨렸는데 양탄자가 버팁니다. 이런 벽은 배운 적이 없습니다.')],
    [6, [weaken(0.84, 'bakuIS', 'spear-1')], X('bakuIS', '깔개가 남았느냐? 없으면 문짝이라도 떼어 와라!')],
  ],
});

// 1501년 여름. 돌아설 길을 스스로 묶어 버린 군대
export const sharur = fight('낙타로 만든 벽', 'steppe', `
  mm.........mm
  m...........m
  .............
  ..f.......f..
  .............
  .............
  .f.........f.
  .............
  m...........m
  .............
  mm..f...f..mm`, {
  me: [['ismail', 6, 8], ['piriIS', 7, 8]],
  foe: [['alwandIS', 6, 1, 4], ['qarchaghayIS', 4, 3, 2], ['cavalry', 3, 2], ['cavalry', 9, 2], ['cavalry', 8, 3], ['horsearcher', 2, 4], ['horsearcher', 10, 4], ['spear', 5, 2], ['spear', 7, 2], ['infantry', 6, 3], ['archer', 5, 1], ['archer', 7, 1]],
  size: [7, 9], spots: [[4, 8], [5, 8], [8, 8], [5, 9], [6, 9], [7, 9], [3, 8], [9, 8]], choose: SHIRVAN,
  men: 'white', name: '백양왕조군', win: 'alwandIS', theme: 'sand',
  turns: [
    [1, [], R(null, '1501년 여름, 샤루르의 들판. 백양왕조의 알완드는 군사 삼만을 이끌고 왔다. 그는 제 군사들이 달아나지 못하게, 낙타들을 사슬로 이어 등 뒤에 줄지어 세웠다.'), X('piriIS', '저 낙타들은 우리를 막는 겁니까, 자기들을 막는 겁니까?'), G('우리는 등 뒤에 아무것도 두지 않았다. 그게 다른 점이다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2')], X('alwandIS', '사촌아, 우리 할아버지의 나라를 두고 할아버지의 손자끼리 이러는구나.')],
    [6, [weaken(0.84, 'alwandIS', 'spear-1', 'spear-2'), startle('steppe')], R(null, '밀린 군사들이 뒤로 물러서다가 제 편의 낙타 줄에 부딪혔다. 앞은 칼이고 뒤는 사슬이었다.')],
  ],
});
