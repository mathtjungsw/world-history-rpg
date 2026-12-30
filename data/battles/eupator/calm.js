import { A, G, HOMELAND, L, X, come, fight, startle, weaken } from './kit.js';
// 기원전 82~80년. 편지보다 먼저 온 군대, 눈 덮인 바닷가
export const halys = fight('강가의 두 진영', 'rome', `
  .f...mmmmm...f.
  .....m...m.....
  ...............
  .f...........f.
  ...............
  ddddBBdddrrdddd
  ddddBBdddrrdddd
  ...............
  .f...........f.
  ...............
  ff...........ff`, {
  build: 'timber', name: '무레나',
  me: [['eupator', 7, 9], ['gordiosEU', 5, 8]],
  foe: [['murenaEU', 7, 1, 2, 'guard'], ['cowEU', 4, 3, 1], ['infantry', 9, 3], ['infantry', 6, 3], ['spear', 5, 2], ['cavalry', 11, 3], ['archer', 7, 3], ['archer', 9, 2]],
  size: [4, 6], spots: [[6, 8], [7, 8], [8, 8], [9, 8], [6, 9], [8, 9], [9, 9]], choose: HOMELAND,
  win: 'murenaEU cowEU',
  turns: [
    [1, [], A(null, '평화를 맺은 뒤에도 무레나는 할리스강을 건너 마을 사백 곳을 털었다. 왕은 로마에 편지를 보내고 기다렸다. 무레나는 또 왔다.'), X('gordiosEU', '사흘째 강을 두고 서로 보고만 있습니다. 저쪽 요리사와는 벌써 인사하는 사이입니다.'), G('인사는 끝났다. 편지는 두 번 보냈어. 세 번째 편지는 내가 직접 전한다.')],
    [3, [come('cowEU', 'cavalry-1')], X('cowEU', '조약 문서? 그런 거 본 적 없다! 종이에 안 적힌 약속은 약속이 아니다!')],
    [5, [startle('rome'), weaken(0.82, 'murenaEU', 'cowEU')], A(null, '힘든 싸움 끝에 왕은 강을 건넜다. 언덕으로 물러난 무레나를 다시 쳤고, 로마군은 산길로 프리기아까지 달아났다.'), G('소는 두고 가라! 그 사백 마을 사람들 거다!')],
  ],
});
export const achaioi = fight('눈길의 이웃', 'achaioi', `
  mmmffmmmmmffmmm
  mm..f.....f..mm
  m.............m
  ...f.......f...
  ...............
  .f...........f.
  ...............
  ...............
  .f...........f.
  s.............s
  sss.........sss`, {
  build: 'timber',
  me: [['eupator', 7, 7], ['diophantosEU', 5, 7]],
  foe: [['koraxEU', 7, 1, 2, 'guard'], ['kamaraEU', 3, 2, 1], ['infantry', 5, 3], ['infantry', 9, 3], ['infantry', 1, 3], ['infantry', 13, 3], ['archer', 6, 2], ['archer', 10, 2]],
  size: [4, 6], spots: [[6, 7], [8, 7], [9, 7], [5, 8], [6, 8], [8, 8], [9, 8]], choose: HOMELAND,
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '보스포로스를 되찾은 왕은 콜키스 너머 바닷가에 사는 아카이아이를 쳤다. 트로이에서 돌아오다 길을 잃은 그리스 사람의 자손이라고 했다.'), X('diophantosEU', '그리스 말로 인사했더니 화살이 왔습니다.'), G('사투리가 심하네. …눈까지 오는데 길은 어디 갔어?')],
    [3, [come('kamaraEU', 'infantry-3')], X('kamaraEU', '길 물어보는 군대는 처음이다! 길은 우리가 겨울마다 집어넣는다!')],
    [5, [come('infantry-4', 'infantry-2')], A(null, '왕은 싸움과 추위와 매복으로 군대의 셋 가운데 둘을 잃고 돌아왔다.'), G('한 사람씩 앞사람 허리띠를 잡아라. 놓지 마. 나도 잡았다. 돌아간다.')],
  ],
});
