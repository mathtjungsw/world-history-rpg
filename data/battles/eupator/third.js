import { A, FLEET, FOREST, G, L, P, THIRD, X, come, fight, startle, weaken } from './kit.js';
// 기원전 73~71년. 사슬을 끊은 항구, 포위한 쪽이 포위된 도시, 사슴 때문에 시작된 싸움
export const chalke = fight('닫힌 문 앞', 'rome', `
  ssss.......ssss
  cccc.ccccc.cccc
  ...............
  ..f.........f..
  .....f...f.....
  ...............
  .f...........f.
  ...............
  ...............
  .f...........f.
  f.............f`, {
  me: [['eupator', 7, 8], ['klonEU', 5, 8]],
  foe: [['nudusEU', 7, 2, 2, 'guard'], ['manliusEU', 4, 4, 1], ['infantry', 10, 4], ['infantry', 6, 3], ['spear', 8, 3], ['cavalry', 12, 3], ['archer', 5, 2], ['archer', 9, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: FLEET,
  win: 'nudusEU manliusEU',
  turns: [
    [1, [], A(null, '기원전 73년, 왕은 비티니아로 들어갔다. 집정관 코타는 바닷가 칼케돈에 숨었고, 함대 사령관 누두스가 대신 들판으로 나왔다.'), X('klonEU', '폐하. 저 울타리 너머에서 빵 냄새가 납니다.'), G('바스타르나이는 배고플 때 제일 빠르지. 울타리부터 넘어라!')],
    [3, [come('manliusEU', 'infantry-1')], X('manliusEU', '나는 원로원 의원이다! 줄을 서서 덤벼라!')],
    [5, [startle('rome'), weaken(0.82, 'nudusEU', 'manliusEU')], A(null, '로마군이 문으로 몰리자 안에서는 빗장을 내렸다. 누두스는 밧줄에 묶여 성벽 위로 끌려 올라갔고, 남은 사람들은 문밖에서 손을 내밀다 죽었다.'), G('…문을 닫은 건 저쪽 사람이다. 똑똑히 봐 둬. 우리는 저러지 말자.')],
  ],
});
export const kyzikos = fight('포위한 쪽이 포위된 날', 'kyzikos', `
  ss..ccccccc..ss
  ss...........ss
  s..f.......f..s
  s.............s
  ...............
  s.............s
  ss...........ss
  ss.f.......f.ss
  s.............s
  ...............
  .f.f.f...f.f.f.`, {
  build: 'timber',
  me: [['eupator', 7, 5], ['nikonidesEU', 6, 5]],
  foe: [['peisiEU', 7, 1, 1, 'guard'], ['wheelEU', 4, 2, 1], ['spear', 10, 2], ['archer', 5, 1], ['archer', 9, 1], ['lucullusEU', 7, 10, 2, 'guard'], ['infantry', 5, 9], ['cavalry', 11, 9]],
  size: [5, 7], spots: [[5, 5], [8, 5], [9, 5], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6]], choose: FLEET,
  name: '키지코스와 로마', names: { infantry: '루쿨루스의 보병', cavalry: '루쿨루스의 기병', spear: '키지코스 창병', archer: '키지코스 궁병' },
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '왕은 비 오는 밤을 틈타 섬 도시 키지코스로 달려와 다리와 성 밖 마을을 차지했다. 그런데 뒤따라온 루쿨루스가 먹을 것이 들어오는 언덕을 차지해 버렸다.'), X('nikonidesEU', '폐하, 제 백 큐빗짜리 탑을 보십시오! 앞은 완벽합니다! …뒤는 왜 시끄럽지요?'), G('앞에도 벽, 뒤에도 벽이네. 이거 누가 누구를 포위한 거야?')],
    [3, [come('wheelEU', 'spear-1')], X('wheelEU', '굴려라! 이 가시 바퀴는 우리 할아버지들이 발명… 하는 걸 구경만 하셨다!')],
    [5, [come('infantry-1', 'cavalry-1')], P(null, '큰 바람이 불어 탑과 기계가 한 시간도 안 되어 무너졌다. 겨울이 되자 먹을 것이 떨어졌는데, 장군들은 왕에게 그 말을 하지 못했다.'), G('왜 아무도 배고프다고 말을 안 해? …내가 무서웠구나. 배를 띄워라. 다 태워.')],
  ],
});
export const perin = fight('한 층 더 높은 집', 'perinthos', `
  sssssc.c.csssss
  sssss.....sssss
  ssssc.....cssss
  sssscc.c.ccssss
  sss.........sss
  ...............
  .f...........f.
  ...............
  ...............
  .f...........f.
  sss.........sss`, {
  region: 'mediterranean',
  me: [['eupator', 7, 8], ['metrophanesEU', 5, 8]],
  foe: [['phidoEU', 7, 1, 2, 'guard'], ['roofEU', 7, 4, 1], ['infantry', 5, 5], ['spear', 9, 5], ['archer', 5, 2], ['archer', 9, 2], ['infantry', 3, 4], ['spear', 11, 4]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: THIRD,
  win: { hold: 7 },
  turns: [
    [1, [], L(null, '기원전 72년, 배로 빠져나온 왕은 프로폰티스 바다를 돌며 페린토스를 에워싸고 비잔티온을 위협했다. 배 모양 언덕에 집들이 층층이 선 도시였다.'), X('metrophanesEU', '한 줄을 넘으면 뒷집 지붕이 성벽입니다. 이 도시는 층마다 이웃이 화를 냅니다.'), G('이백 년도 더 전에 알렉산드로스 아버지도 여기서 돌아갔다던데.')],
    [3, [come('roofEU', 'infantry-1')], X('roofEU', '필리포스도 못 들어온 집이다! 신발이나 털고 가라!')],
    [5, [come('infantry-2', 'spear-2')], L(null, '바닷가의 시도는 별 성과 없이 끝났다. 가까이에 로마군이 오자 왕은 니코메데이아로 배를 돌렸다.'), G('필리포스보다 하루 먼저 포기한다. 이것도 기록이다. 돛 올려!')],
  ],
});
export const kabeira = fight('사슴 한 마리', 'rome', `
  .m...........m.
  ....f.....f....
  ...............
  .f...........f.
  ...............
  dddrrdddddrrddd
  ...............
  .f...........f.
  ...............
  f.............f
  .f...........f.`, {
  build: 'timber', name: '루쿨루스',
  me: [['eupator', 7, 8], ['menandrosEU', 5, 8]],
  foe: [['lucullusEU', 7, 1, 2, 'guard'], ['pomponiusEU', 11, 3, 1], ['hadrianusEU', 3, 2, 1], ['infantry', 5, 3], ['infantry', 9, 3], ['spear', 7, 3], ['cavalry', 12, 2], ['archer', 6, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: FOREST,
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '기원전 71년, 두 군대는 카비라의 숲에서 서로 마주 보았다. 왕의 병사들이 사슴을 쫓다가 로마의 앞줄과 마주쳤고, 양쪽에서 사람이 계속 달려왔다.'), X('menandrosEU', '폐하, 사슴 한 마리에 삼천 명이 모였습니다.'), G('사슴은?'), X('menandrosEU', '…제일 먼저 집에 갔습니다.')],
    [3, [come('pomponiusEU', 'cavalry-1')], X('pomponiusEU', '왕이 앞에 있다! 저 큰 사람! 다른 큰 사람 말고!')],
    [5, [come('hadrianusEU', 'infantry-1')], P(null, '먹을 것을 노린 기병이 산길에서 크게 졌다. 밤에 왕의 신하들이 제 짐부터 빼내려다 문에서 엉켰고, 놀란 진영이 통째로 무너졌다.'), G('짐을 놔! 접시는 다시 사면 돼! 사람은…! 다들 어디로 가는 거야!')],
  ],
});
