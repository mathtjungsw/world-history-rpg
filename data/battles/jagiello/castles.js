import { CROWN, D, G, GRODNO, OPOLE, X, come, fight, startle, weaken } from './kit.js';
// 1390~1396년. 겨울의 강가 성들과 오폴레 공의 성들
// 1390년 2월. 부크강가의 브제시치.
export const brest = fight('창 백서른 자루', 'trakai', `
  ..c.........c..
  ...............
  ...............
  cccc.cccccc.ccc
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  .f...........f.
  ...............`, {
  name: '브제시치 수비대',
  me: [['jagiello', 7, 8]],
  foe: [['brestkeepJG', 7, 1, 2, 'guard'], ['brestbowJG', 5, 2, 1], ['spear', 4, 4], ['spear', 11, 4], ['infantry', 7, 2], ['infantry', 9, 2], ['archer', 6, 2], ['archer', 10, 2]],
  size: [6, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: CROWN,
  win: 'brestbowJG brestkeepJG', theme: 'snow',
  turns: [
    [1, [], D(null, '1389년 겨울 비타우타스가 다시 갈라섰다. 왕이 된 야기에우워는 이듬해 2월 초, 폴란드 군대를 이끌고 부크강가의 브제시치를 에워쌌다.'), X('brestkeepJG', '이 추위에 누가 싸우러 온다던가. 폴란드 왕? 그 사람 따뜻한 데로 장가갔다며.'), G('나는 추운 데서 컸소. …같이 온 사람들이 문제지.')],
    [4, [come('spear-1', 'spear-2')], D(null, '열흘이 되지 않아 성벽 곳곳이 뚫렸다. 양식은 그보다 먼저 줄었다.')],
    [6, [startle('trakai'), weaken(0.86, 'brestkeepJG', 'brestbowJG')], D(null, '성이 떨어지자 많은 기사가 집에 보내 달라고 했다. 왕은 허락했다. 곁에 남은 창은 백서른 자루였다.')],
  ],
});
// 1390년 3월. 하얀 탑의 카미에니에츠.
export const kamieniec = fight('나무 사이의 탑', 'trakai', `
  fff....c....fff
  ff...........ff
  f.....c.c.....f
  ...............
  ....c.....c....
  ...............
  ...............
  f.............f
  ...............
  ff...........ff
  fff.........fff`, {
  name: '카미에니에츠 수비대',
  me: [['jagiello', 7, 8]],
  foe: [['kamkeepJG', 7, 1, 2, 'guard'], ['towerwatchJG', 7, 3, 1], ['spear', 5, 4], ['spear', 9, 4], ['infantry', 4, 2], ['infantry', 10, 2], ['archer', 6, 1], ['archer', 8, 1]],
  size: [6, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: CROWN,
  win: 'towerwatchJG kamkeepJG', theme: 'snow',
  turns: [
    [1, [], D(null, '구백 명이 되지 않는 사람들이 숲을 지나 카미에니에츠로 갔다. 돈을 받지 않고 남겠다고 한 이들이었다.'), X('towerwatchJG', '숲에서 연기가 난다! 열… 스물… 밥 짓는 연기뿐이잖아. 저게 군대냐, 소풍이냐?'), G('적어 보이면 됐어. 얕보고 나오면 더 좋고.')],
    [4, [come('spear-1', 'infantry-2')], X('towerwatchJG', '저기 저 사람은 왜 탑을 재고 있어? 벌써 어느 방에서 잘지 고르는 거야?')],
    [6, [startle('trakai'), weaken(0.86, 'kamkeepJG', 'towerwatchJG')], D(null, '성은 쉽게 떨어졌다. 왕은 성을 마슈코비체의 진드람에게 맡기고 네만강으로 갔다.')],
  ],
});
// 1390년 3~4월. 네만강가의 그로드노.
export const grodno = fight('소나무가 끊은 사슬', 'trakai', `
  ...............
  ....c.....c....
  ...............
  ...............
  cccc.cc..c.cccc
  ...............
  ...............
  .....f...f.....
  ...............
  ...............
  dddddd...dddddd`, {
  me: [['jagiello', 7, 8]],
  foe: [['grodkeepJG', 7, 1, 2, 'guard'], ['marshalrabeJG', 10, 3, 2], ['spear', 4, 5], ['spear', 10, 5], ['infantry', 6, 3], ['infantry', 7, 5], ['archer', 5, 3], ['archer', 9, 3], ['cannon', 8, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8], [10, 8]], choose: GRODNO,
  win: 'marshalrabeJG grodkeepJG',
  turns: [
    [1, [], D(null, '그로드노를 에워싼 지 며칠, 강 건너에 비타우타스와 기사단의 원수 라베가 왔다. 그들은 쇠사슬에 배를 묶어 성으로 건너갈 다리를 놓기 시작했다.'), X('marshalrabeJG', '사슬 하나에 배 서른 척! 물 위의 길이다. 폴란드 사람들, 구경들 하시오!'), G('저 사슬에 무거운 걸 하나 걸어 주면 어떨까. 강이 알아서 갖다줄 만한 걸로.')],
    [4, [come('spear-1', 'spear-2')], D(null, '폴란드 사람들이 상류에서 소나무를 뿌리째 베어 띄웠다. 나무들이 떠내려가 사슬에 엉겼고, 사슬이 끊어졌다.')],
    [6, [startle('trakai'), weaken(0.86, 'grodkeepJG', 'marshalrabeJG')], D(null, '강 건너의 군대는 보고만 있었다. 부활절이 지나고 닷새째, 그로드노가 문을 열었다.')],
  ],
});
// 1396년 8월. 바위 위의 올슈틴.
export const olsztyn = fight('거짓 소문', 'opole', `
  mm...c...c...mm
  mmm.........mmm
  mm...........mm
  m...cc...cc...m
  ...............
  ....m.....m....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  me: [['jagiello', 7, 8]],
  foe: [['pozyJG', 7, 1, 2, 'guard'], ['pozyyJG', 9, 2, 2], ['spear', 6, 4], ['spear', 8, 4], ['infantry', 4, 2], ['infantry', 7, 3], ['archer', 5, 2], ['archer', 10, 2]],
  size: [6, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: OPOLE,
  win: 'pozyyJG pozyJG',
  turns: [
    [1, [], D(null, '1396년 여름, 왕은 북쪽 도브진으로 간다고 소문을 냈다. 진짜 가는 곳을 아는 이는 다섯뿐이었다. 군대는 갑자기 방향을 돌려 오폴레 공의 성 올슈틴 앞에 나타났다.'), X('pozyyJG', '형! 도브진으로 간다던 왕이 왜 우리 바위 밑에서 밥을 먹고 있어?'), G('길을 잘못 들었소. …들어온 김에 성이나 좀 봅시다.')],
    [4, [come('spear-1', 'spear-2')], D(null, '바위는 높고 길은 하나였다. 왕의 사람들은 사흘째에 성벽을 넘었다.')],
    [6, [startle('opole'), weaken(0.86, 'pozyJG', 'pozyyJG')], D(null, '왕은 끝까지 버틴 성주 형제를 벌하지 않았다. 도리어 살 땅을 나누어 주었다.')],
  ],
});
// 1396년. 비엘룬.
export const wielun = fight('돌이 떨어진 성주', 'opole', `
  ...............
  ...cccc.cccc...
  ...............
  ....c.....c....
  ...............
  ccccc.ccc.ccccc
  ...............
  ...............
  ...f.......f...
  ...............
  ...............`, {
  me: [['jagiello', 7, 8]],
  foe: [['janczykJG', 7, 2, 2, 'guard'], ['wielbowJG', 9, 4, 1], ['spear', 5, 6], ['spear', 9, 6], ['infantry', 6, 4], ['infantry', 5, 3], ['infantry', 9, 3], ['archer', 7, 4], ['archer', 8, 3]],
  size: [6, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: OPOLE,
  win: 'wielbowJG janczykJG',
  turns: [
    [1, [], D(null, '이레 사이에 크제피체와 오스트제슈프, 그 둘레의 성들이 차례로 문을 열었다. 볼레스와비에츠는 끝내 버텼다. 비엘룬 성에는 얀치크가 있었다.'), X('janczykJG', '이웃 성들이 다 열었다고? 우리는 돌이 아직 남았다. 돌이 떨어지거든 그때 물어라!'), G('돌이 떨어질 때까지 몇 개나 남았는지 세어 봐. 저 사람, 정말로 그때까지 할 거야.')],
    [4, [come('spear-1', 'spear-2')], D(null, '얀치크는 성벽에서 돌을 던지며 마지막까지 버텼다.')],
    [6, [startle('opole'), weaken(0.86, 'janczykJG', 'wielbowJG')], D(null, '성이 떨어지고 얀치크가 목을 내밀었을 때, 왕이 그를 용서했다.')],
  ],
});
// 1396년 가을. 오데르강가의 오폴레.
export const opole = fight('상인의 자루', 'opole', `
  ..ddddddddddd..
  ..d.........d..
  ..d..c...c..d..
  ..d.........d..
  ...............
  cccc.cc.cc.cccc
  ...............
  ...............
  ....f.....f....
  ...............
  ...............`, {
  me: [['jagiello', 7, 8]],
  foe: [['bernardJG', 7, 2, 2, 'guard'], ['opolgunJG', 7, 4, 2], ['spear', 4, 6], ['spear', 10, 6], ['infantry', 5, 4], ['infantry', 9, 4], ['cavalry', 6, 3], ['archer', 4, 4], ['archer', 8, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [3, 8], [11, 8]], choose: OPOLE,
  win: 'opolgunJG bernardJG',
  turns: [
    [1, [], D(null, '브로츠와프의 장에 가던 폴란드 상인들이 오폴레 공의 사람들에게 털렸다. 항의하러 간 기사 라파엘은 지하 감옥의 구덩이에 던져져 죽었다. 그해 가을 왕의 군대가 오폴레를 에워쌌다.'), X('bernardJG', '삼촌이 한 일을 왜 우리가 막고 있지? 돈은 삼촌이 썼는데.'), G('자루 값과 사람 값은 다르다. 자루 값부터 물어보자.')],
    [4, [come('spear-1', 'spear-2')], D(null, '대포가 성벽을 헐기 시작했다. 젊은 공들이 서로를 쳐다보았다.')],
    [6, [startle('opole'), weaken(0.86, 'bernardJG', 'opolgunJG')], D(null, '조카들이 나서서 손해를 물어 주겠다고 했다. 왕은 받아들이고 물러났다.')],
  ],
});
