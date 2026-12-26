import { EMPIRE, F, G, H, M, X, come, fight, startle, weaken } from './kit.js';

// 1555~1558년. 아바를 얻고 북쪽 산의 샨을 지나 치앙마이까지

// 1555년. 한쪽은 들길로, 한쪽은 물길로
export const ava = fight('아바의 황금 오리', 'ava', `
  rrrrrrrrrrrrrr
  rrrrrrrrrrrrrr
  ...cccccccc...
  ..cc......cc..
  ..c........c..
  ..c........c..
  ..cccc..cccc..
  ..............
  .f....f.....f.
  ..............
  ...f......f...
  ff..........ff`, {
  me: [['bayinnaung', 6, 9], ['minkhaungBN', 5, 9]],
  foe: [['sithuBN', 7, 4, 6, 'guard'], ['sagaingBN', 4, 7, 3], ['spear', 6, 6, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['cavalry', 11, 8], ['cavalry', 2, 7], ['elephant', 9, 7], ['elephant', 6, 5], ['archer', 4, 5, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['infantry', 8, 7], ['cannon', 5, 4, 0, 'hold']],
  size: [7, 9], spots: [[4, 10], [5, 10], [6, 10], [7, 10], [7, 9], [8, 9], [8, 10], [4, 9]], choose: `${EMPIRE} mobyeBN`,
  win: 'sithuBN',
  turns: [
    [1, [], H(null, '1555년, 군대의 반은 들길로, 반은 이라와디강으로 올라갔다. 말과 오리, 악어와 코끼리, 상어와 용 모양의 싸움배들 앞에 황금 오리 모양의 큰 배가 바인나웅을 태우고 있었다.'), X('minkhaungBN', '형님, 적이 저 오리를 보고 웃다가 활을 놓치겠습니다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'elephant-1', 'sagaingBN')], X('sithuBN', '다른 소브와들은 왜 답이 없느냐? 지난번 회의 때 다들 오겠다고 했잖은가!')],
    [6, [weaken(0.84, 'sithuBN', 'spear-1', 'spear-2'), startle('ava')], H(null, '아바는 첫 번째 공격에 떨어졌다. 도와 달라는 편지를 받은 소브와들은 성이 떨어진 뒤에야 움직였다.')],
  ],
});

// 1557년. 북쪽 산의 여러 소브와
export const hsipaw = fight('산 위의 소브와들', 'shan', `
  mmm..f.ff..mmm
  mm..........mm
  m...cc..cc...m
  ....c....c....
  ....c....c....
  ....cc..cc....
  .f..........f.
  mm....f.....mm
  mmf........mmm
  mm..........mm
  mmm..f..f..mmm`, {
  me: [['bayinnaung', 6, 9], ['nandaBN', 5, 9]],
  foe: [['momeikBN', 7, 3, 5, 'guard'], ['onbaungBN', 5, 4, 4, 'guard'], ['cavalry', 3, 6], ['cavalry', 10, 6], ['cavalry', 11, 4], ['horsearcher', 2, 4], ['spear', 6, 5], ['spear', 7, 5], ['infantry', 8, 6], ['archer', 8, 4, 0, 'hold'], ['elephant', 6, 3]],
  size: [6, 8], spots: [[4, 9], [7, 9], [8, 9], [3, 9], [9, 9], [4, 8], [8, 8]], choose: EMPIRE,
  win: 'momeikBN onbaungBN', build: 'timber',
  turns: [
    [1, [], H(null, '1557년 초, 바인나웅은 아바의 북동쪽 산으로 올라가 띠보와 모메익부터 쳤다. 두 세기 동안 내려오기만 하던 샨의 산에, 이번에는 아래에서 사람들이 올라갔다.'), G('산의 성은 문이 좁다. 코끼리는 하나씩, 욕심은 반씩만 내라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('onbaungBN', '골짜기마다 왕이 있는 게 뭐가 나쁘냐? 우리는 이대로 좋았다!')],
    [6, [weaken(0.84, 'momeikBN', 'onbaungBN'), startle('shan')], H(null, '모메익에서는 해마다 루비를 바치게 되었다. 바인나웅은 항복한 소브와들을 제자리에 앉혀 두고 절을 지었다.')],
  ],
});

// 1557년. 눈 덮인 산으로 달아난 두 성주
export const snowPass = fight('눈 덮인 고개', 'shan', `
  mmmm..mm..mmm
  mmm........mm
  mm..f...f...m
  m...........m
  ....f.......m
  mm.......f..m
  mmm........mm
  mm...f......m
  m...........m
  m..f....f..mm
  mm........mmm`, {
  me: [['bayinnaung', 5, 9], ['minsawBN', 6, 9]],
  foe: [['mogaungBN', 6, 1, 5], ['monyinBN', 8, 2, 4], ['cavalry', 4, 3], ['cavalry', 9, 3], ['horsearcher', 5, 2], ['horsearcher', 10, 3], ['spear', 6, 3], ['spear', 7, 4], ['infantry', 8, 4], ['archer', 7, 1], ['infantry', 4, 6]],
  size: [6, 8], spots: [[4, 9], [7, 9], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8]], choose: EMPIRE, theme: 'snow',
  win: 'mogaungBN monyinBN',
  turns: [
    [1, [], F(null, '모가웅과 모닌의 성주는 성을 버리고 눈 덮인 산으로 달아났다. 더운 평야에서 온 군사들은 난생처음 눈을 밟았다.'), X('minsawBN', '형님, 하늘에서 소금이 내립니다. 그런데 짜지가 않습니다.')],
    [3, [come('cavalry-1', 'horsearcher-1', 'infantry-2')], X('mogaungBN', '저 맨발들이 여기까지 따라왔다고? 내일이면 발가락이 도망칠 거다.')],
    [6, [weaken(0.84, 'mogaungBN', 'monyinBN'), startle('shan')], F(null, '두 성주는 마침내 내려와 왕들의 왕에게 충성을 맹세했다.')],
  ],
});

// 1558년 4월. 마흔닷새를 걸어 치앙마이에 닿았다.
export const chiangmai = fight('치앙마이의 붉은 벽', 'lanna', `
  mm.cccccccc.mm
  m..c......c..m
  ...c......c...
  ...c......c...
  ...cc.cccc....
  rrrrr.rrrrrrrr
  ..............
  .f..........f.
  ..............
  ...f.....f....
  ..............`, {
  me: [['bayinnaung', 6, 8], ['spearBN', 5, 8]],
  foe: [['mekutiBN', 7, 2, 6, 'guard'], ['lannaBN', 5, 3, 4, 'guard'], ['spear', 5, 4, 0, 'guard'], ['spear', 6, 3], ['infantry', 5, 6], ['infantry', 8, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['cavalry', 11, 7], ['elephant', 7, 3], ['musket', 9, 2], ['infantry', 4, 6]],
  size: [6, 8], spots: [[4, 9], [5, 9], [6, 9], [7, 9], [7, 8], [8, 8], [4, 8]], choose: EMPIRE, build: 'timber',
  win: 'mekutiBN',
  turns: [
    [1, [], M(null, '1558년, 모네를 떠난 군대는 살윈강 다섯 나루에 다리를 놓고 마흔닷새를 걸어 란나의 서울 치앙마이에 닿았다.'), M('mekutiBN', '솔개가 병아리를 채듯 내 도시를 채 가겠다는 것이냐?')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'cavalry-1')], G('성이 넓으니 지킬 곳도 넓다. 한 곳에만 모여 들이쳐라.')],
    [6, [weaken(0.84, 'mekutiBN', 'lannaBN', 'spear-1'), startle('lanna')], M(null, '버마군이 한 곳을 뚫고 들어가 도시의 반을 차지했다. 메꾸티 왕은 비단과 호박을 들고 나와 항복했고, 바인나웅은 붙잡은 사람들을 풀어 주었다.')],
  ],
});

// 1558년. 돌아오는 길, 다리가 끊어져 있었다.
export const salween = fight('끊어진 살윈의 다리', 'shan', `
  mm..f....f..mm
  m............m
  ...f..cc..f...
  ......cc......
  ..............
  rrrrrr..rrrrrr
  rrrrrr..rrrrrr
  ..............
  ..f........f..
  m............m
  mm...f..f...mm`, {
  me: [['bayinnaung', 6, 8], ['kamaniBN', 7, 8]],
  foe: [['moneBN', 7, 2, 6], ['yawngBN', 4, 3, 4], ['yaukBN', 10, 3, 4], ['spear', 6, 4], ['spear', 7, 4], ['archer', 5, 4], ['archer', 8, 4], ['cavalry', 2, 3], ['cavalry', 12, 3], ['horsearcher', 11, 4], ['infantry', 6, 3], ['infantry', 5, 2]],
  size: [6, 8], spots: [[4, 8], [5, 8], [8, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: EMPIRE.replace('spearBN ', ''), build: 'timber',
  win: 'moneBN yawngBN yaukBN',
  turns: [
    [1, [], M(null, '바인나웅이 치앙마이에 가 있는 동안, 모네와 냥쉐와 욕속의 소브와가 남겨 둔 군사 오백을 죽이고 살윈강의 다리를 부수었다.'), G('다리 하나는 다시 놓으면 된다. 그러나 약속은 다시 놓기 어렵다.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('moneBN', '강이 우리 편이다! 저 코끼리들은 헤엄을… 잠깐, 코끼리가 헤엄을 치던가?')],
    [6, [weaken(0.84, 'moneBN', 'yawngBN', 'yaukBN'), startle('shan')], M(null, '세 소브와는 벌을 받았다. 바인나웅은 갔던 길을 되짚어 아바로 돌아왔다.')],
  ],
});
