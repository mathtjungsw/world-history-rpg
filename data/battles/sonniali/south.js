import { F, G, LAST, LATE, T, X, come, fight, startle, weaken } from './kit.js';
// 1480~1492년. 두의 산에서 실라와 코비, 돔, 구르마까지
// 1480년. 두.
export const du = fight('두의 한 달', 'dogon', `
  mmmm.......mmmm
  mm...........mm
  m....m...m....m
  ...............
  ...............
  mmm..mm.mm..mmm
  ...............
  ....f.....f....
  ...............
  mm...........mm
  mmm.........mmm`, {
  me: [['sonniali', 7, 9]],
  foe: [['duSN', 7, 1, 3, 'guard'], ['tondiSN', 8, 2, 2], ['archer', 4, 2, 1], ['archer', 10, 2, 1], ['archer', 7, 3], ['spear', 4, 5], ['spear', 10, 5], ['infantry', 7, 5], ['infantry', 5, 4], ['spear', 9, 4]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 8], [8, 8], [7, 8], [4, 9]], choose: LATE,
  win: 'tondiSN duSN',
  turns: [
    [1, [], F(null, '축제 이튿날 그는 가오를 떠나 툰디로 갔다. 그 사람들과 싸우고 두에 내려가 한 달을 머물렀다.'), X('tondiSN', '바가지 왕이 또 왔구나. 무릎은 괜찮은가? 나는 작년부터 왼쪽이 말을 안 듣네.'), G('저 어르신 아직 정정하시네. …인사는 받고 싸우자. 저분한테는 그래야 할 것 같아.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], X('duSN', '한 달 치 밥을 지고 왔다고? 그럼 한 달만 버티면 되겠군! 얘들아, 양파 말려 둔 것 꺼내라!')],
    [6, [startle('dogon'), weaken(0.86, 'duSN', 'tondiSN')], X('tondiSN', '내가 어릴 때는 말리가 왔고, 이제는 자네가 왔네. 다음에는 누가 오려나.')],
  ],
});
// 1480년. 실라.
export const silla = fight('실라의 나루', 'kita', `
  ...............
  ..f.........f..
  ...............
  cccc.cccc.ccccc
  ...............
  ssrrsssssrrssss
  ssrrsssssrrssss
  ...............
  ...............
  ...............
  ...............`, {
  me: [['sonniali', 7, 8], ['askiaSN', 9, 8]],
  foe: [['sillaSN', 7, 1, 3, 'guard'], ['sillaFerrySN', 9, 2, 2], ['archer', 5, 2, 1], ['archer', 7, 2, 1], ['spear', 4, 4], ['spear', 9, 4], ['infantry', 6, 4], ['infantry', 2, 4], ['cavalry', 12, 4], ['cavalry', 12, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: LATE,
  win: 'sillaFerrySN sillaSN',
  turns: [
    [1, [], F(null, '두에 있던 그는 모시의 왕이 비로로 갔다는 소식을 들었다. 그 뒤를 쫓아 실라에 이르러 실라의 우두머리를 죽였다.'), X('sillaSN', '모시의 왕? 지나갔다. 손니의 왕? 지금 왔다. 다들 우리 나루로만 다니니 배가 남아나질 않는구나.'), G('모시 왕을 건네준 배가 어느 거야? …다 똑같이 생겼네. 그럼 다 봐야겠다.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('sillaFerrySN', '배삯도 안 내고 건너는 놈들이 제일 밉다! 양쪽 다 안 냈어, 양쪽 다!')],
    [6, [startle('kita'), weaken(0.86, 'sillaSN', 'sillaFerrySN')], X('sillaSN', '큰 나라 둘 사이에 나루 하나. 어느 쪽 말에 밟혔는지는 적어 다오.')],
  ],
});
// 1483년. 지니키토오이.
export const djiniki = fight('지니키토오이', 'mossi', `
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ..f.........f..
  ...............
  srrsssssssssrrs`, {
  me: [['sonniali', 7, 8], ['askiaSN', 9, 8]],
  foe: [['nasereSN', 7, 1, 3, 'guard'], ['drumMossiSN', 5, 2, 2], ['cavalry', 2, 3, 1], ['cavalry', 12, 3, 1], ['cavalry', 4, 3], ['cavalry', 10, 3], ['horsearcher', 8, 2], ['spear', 6, 3], ['spear', 8, 3], ['archer', 9, 2], ['infantry', 7, 4]],
  size: [7, 9], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [4, 8], [6, 9], [8, 9], [7, 9], [11, 8]], choose: LATE,
  win: 'drumMossiSN nasereSN',
  turns: [
    [1, [], T(null, '물길을 파던 그에게 모시의 왕이 군대를 이끌고 온다는 소식이 닿았다. 두 군대는 코비 가까이, 강 뒤의 지니키토오이에서 만났다.'), X('nasereSN', '사마에서 네 군대를 보고 돌아섰던 것은 짐이 많아서였다. 오늘은 빈손으로 왔다.'), G('여기서 멀지 않은 데가 첫 싸움터야. 그때도 저 북이었어. …바람이 이번에는 우리 쪽으로 부네.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('drumMossiSN', '둥, 둥! 열아홉 해 전에는 방향을 잃었습니다! 이번에는 땅에 표시를 해 두었습니다!')],
    [7, [startle('mossi'), weaken(0.86, 'nasereSN', 'drumMossiSN')], T(null, '그는 모시의 왕을 무찌르고 그 나라의 경계까지 쫓아가 안으로 들어갔다.'), X('nasereSN', '말머리를 돌려라. 북은 두고 가라. 무거운 것은 다 두고 가라!')],
  ],
});
// 1483~1484년. 돔의 산.
export const dom = fight('돔의 산', 'dogon', `
  mmmmm.....mmmmm
  mm...........mm
  m...m.....m...m
  mmmm..m.m..mmmm
  ...............
  ...............
  mmm...mmm...mmm
  ...............
  ....f.....f....
  ...............
  mm...........mm`, {
  name: '돔',
  me: [['sonniali', 7, 9]],
  foe: [['domSN', 7, 0, 3, 'guard'], ['domStoneSN', 5, 2, 2], ['archer', 7, 2, 1], ['archer', 9, 2, 1], ['archer', 3, 2, 1], ['spear', 4, 4, 1], ['spear', 10, 4, 1], ['spear', 7, 4], ['infantry', 5, 5], ['infantry', 9, 5], ['infantry', 7, 5]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10], [4, 9]], choose: LATE,
  win: { hold: 8 },
  turns: [
    [1, [], T(null, '디라에 머문 뒤 그는 산들을 얻으러 떠났다. 모든 산이 그의 것이 되었으나, 돔만은 맞서 버텼다.'), X('domSN', '손님, 산은 처음이시오? 다른 산들은 다 고개를 숙였다지. 우리 산은 목이 뻣뻣해서 못 숙인다오.'), G('바위가 다 헐거워 보이는데. …누가 위에서 웃는 소리 못 들었어?')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('domStoneSN', '큰 놈 간다! 비켜라! …아니, 비키지 마라!')],
    [6, [come('spear-3', 'infantry-3', 'domStoneSN')], X('domSN', '해가 지오. 내려가는 길은 어두우면 위험하니 지금 가시는 게 좋겠소. 진심이오.')],
  ],
});
// 1484~1485년. 구르마.
export const gurma = fight('구르마의 풀숲', 'mossi', `
  .f....f....f...
  ...............
  f...f.....f...f
  ...............
  ..f.........f..
  ...............
  f.....f.f.....f
  ...............
  ...............
  .f...........f.
  ...............`, {
  name: '구르마',
  me: [['sonniali', 7, 9]],
  foe: [['gurmaSN', 7, 1, 3, 'guard'], ['gurmaBowSN', 10, 2, 2], ['archer', 4, 2, 1], ['archer', 6, 2, 1], ['cavalry', 2, 3, 1], ['cavalry', 12, 3, 1], ['spear', 5, 4], ['spear', 9, 4], ['infantry', 7, 4], ['infantry', 7, 3]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10], [4, 9]], choose: LATE,
  win: 'gurmaBowSN gurmaSN',
  turns: [
    [1, [], T(null, '그 뒤 그는 구르마로 나아가 이기고, 그 땅을 휩쓸었다.'), X('gurmaSN', '풀이 사람보다 크다. 이 안에서는 왕도 풀이고 졸병도 풀이다. 들어와 보거라.'), G('발밑을 봐. 물이 고였던 자리는 금이 갈라져 있어. 금을 따라가면 풀 밖으로 나간다.')],
    [3, [come('archer-1', 'archer-2', 'cavalry-1')], X('gurmaBowSN', '재채기한 놈 누구냐! 우리 자리가 다 들켰잖아!')],
    [6, [startle('mossi'), weaken(0.86, 'gurmaSN', 'gurmaBowSN')], X('gurmaSN', '풀을 태우지는 마라. 돌아올 짐승이 있다. …돌아올 사람도 있고.')],
  ],
});
// 1492년. 다시 구르마.
export const lastGurma = fight('자그라니와 풀라니', 'fula', `
  ...............
  ..f.........f..
  ...............
  ssssrrsssrrssss
  ...............
  ...............
  .f....f.f....f.
  ...............
  ...............
  ...............
  ...............`, {
  build: 'yurt',
  me: [['sonniali', 7, 8], ['askiaSN', 9, 8], ['baruSN', 5, 8]],
  foe: [['zaghraniSN', 7, 1, 3, 'guard'], ['sonfotirSonSN', 10, 2, 3], ['cavalry', 2, 2, 1], ['cavalry', 12, 2, 1], ['archer', 5, 2, 1], ['archer', 9, 1, 1], ['spear', 5, 4, 1], ['spear', 9, 4, 1], ['infantry', 7, 4], ['archer', 3, 1], ['cavalry', 7, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [10, 8], [4, 8], [6, 9], [8, 9], [7, 9], [5, 9]], choose: LAST,
  win: 'sonfotirSonSN zaghraniSN',
  turns: [
    [1, [], T(null, '1492년, 그는 구르마로 나가 자그라니와 풀라니를 상대로 싸웠다.'), X('zaghraniSN', '우리는 장사꾼과 농사꾼 사이에서 났다. 셈도 하고 밭도 간다. 오늘은 둘 다 접어 두마.'), G('강이 얕네. 비가 올 때가 지났는데… 산 쪽 하늘이 검어. 아스키아, 저 하늘 좀 봐 둬.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], X('sonfotirSonSN', '아버지가 이름을 다 부르고 잤습니다. 밤마다요. 저는 그 이름을 다 외웁니다!')],
    [7, [startle('fula'), weaken(0.86, 'zaghraniSN', 'sonfotirSonSN')], X('askiaSN', '이제 그만 쫓으시지요. 다들 지쳤습니다. 저도 말도… 전하도요.')],
  ],
});
