import { A, ASIA, EARLY, G, L, P, PORT, X, come, fight, startle, weaken } from './kit.js';
// 기원전 96~85년. 카파도키아의 왕자, 로마의 총독, 섬의 도시와 배로 빠져나온 항구
export const kappa = fight('동생이 온 날', 'kappadok', `
  .mm.........mm.
  m.............m
  ...............
  ....f.....f....
  ...............
  .f...........f.
  ...............
  ....f.....f....
  ...............
  m.............m
  .m...........m.`, {
  build: 'timber',
  me: [['eupator', 7, 8], ['gordiosEU', 5, 8]],
  foe: [['ariaEU', 7, 1, 2, 'guard'], ['sisinaEU', 4, 3, 1], ['cavalry', 10, 3], ['cavalry', 2, 3], ['spear', 6, 3], ['infantry', 8, 3], ['archer', 5, 2], ['archer', 9, 2]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [8, 9], [9, 9]], choose: EARLY,
  win: 'ariaEU sisinaEU',
  turns: [
    [1, [], L(null, '폰토스에서 온 관리들이 모질게 굴자 카파도키아가 들고일어났다. 사람들은 먼저 왕의 동생을 불러와 왕으로 세웠다. 미트리다테스는 새 군대를 이끌고 달려왔다.'), X('gordiosEU', '폐하, 저 언덕의 젊은이가 폐하의 조카입니다. 죽은 왕의 동생이고요.'), G('알아. 그래서 말이 잘 안 나와. …스물두 가지 말을 아는데도.')],
    [3, [come('sisinaEU', 'cavalry-1')], X('sisinaEU', '형님을 해친 손으로 악수하자고? 우리 집안은 이제 악수 안 한다!')],
    [5, [startle('kappadok'), weaken(0.82, 'ariaEU', 'sisinaEU')], L(null, '왕은 맞선 왕자를 이기고 카파도키아에서 몰아냈다. 젊은 왕자는 얼마 뒤 병으로 죽었고, 그 집안의 남자는 끊겼다.'), G('쫓지 마라. 저 아이는… 그냥 가게 둬.')],
  ],
});
export const laodi = fight('성벽 앞의 전령', 'rome', `
  ...............
  .....f...f.....
  cccc.ccccc.cccc
  ...............
  .f...........f.
  ...............
  rrrrBrrrrrBrrrr
  ...............
  ...............
  .f...........f.
  f.............f`, {
  me: [['eupator', 7, 9], ['archelaosEU', 5, 8]],
  foe: [['oppiusEU', 7, 1, 2, 'guard'], ['lictorEU', 4, 3, 1], ['infantry', 10, 4], ['spear', 6, 4], ['cavalry', 12, 3], ['archer', 5, 3], ['archer', 9, 3], ['spear', 8, 0, 0, 'guard']],
  size: [4, 6], spots: [[6, 8], [7, 8], [8, 8], [9, 8], [6, 9], [8, 9], [9, 9]], choose: ASIA,
  names: { spear: '프리기아 창병', cavalry: '도시가 고용한 기병', archer: '프리기아 궁병' },
  win: 'oppiusEU lictorEU',
  turns: [
    [1, [], A(null, '기원전 88년, 로마의 총독 오피우스는 리코스강 가의 라오디케이아로 들어가 문을 닫았다. 다른 로마 군대는 이미 흩어진 뒤였다.'), X('archelaosEU', '며칠째 벽을 두드렸습니다. 벽도 지치고 저희도 지쳤습니다.'), G('그럼 말로 해 보자. 목이 큰 사람을 불러와.')],
    [3, [come('lictorEU', 'infantry-1')], X('lictorEU', '총독님 앞에서는 길을 비켜라! …습관이 돼서 그만.')],
    [5, [startle('rome'), weaken(0.82, 'oppiusEU', 'lictorEU')], A(null, '왕의 전령이 외쳤다. “오피우스만 내주면 라오디케이아 사람들은 벌하지 않겠다.” 도시 사람들은 병사들을 내보내고 총독을 데려왔다.'), G('다치게 하지 마라. 손님으로 데리고 다닐 거다.')],
  ],
});
export const strato = fight('빗장을 건 도시', 'karia', `
  mm...........mm
  m......c......m
  cccc.ccccc.cccc
  ...............
  .f...........f.
  ....f.....f....
  ...............
  ...............
  .f...........f.
  ...............
  mf...........fm`, {
  me: [['eupator', 7, 8], ['neoptolemosEU', 5, 8]],
  foe: [['eubouEU', 7, 3, 1, 'guard'], ['hekateEU', 4, 3, 1], ['spear', 10, 4], ['spear', 6, 4], ['infantry', 8, 4], ['archer', 4, 1], ['archer', 10, 1], ['infantry', 2, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [8, 9], [9, 9]], choose: ASIA,
  names: { infantry: '카리아 시민병' },
  win: 'eubouEU hekateEU',
  turns: [
    [1, [], L(null, '아시아의 거의 모든 도시가 왕을 반겼지만, 카리아의 스트라토니케이아는 로마 편에 남아 문을 닫았다. 왕은 직접 도시를 에워쌌다.'), X('neoptolemosEU', '환영 꽃다발이 없는 도시는 처음입니다.'), G('꽃다발보다 저 화살이 솔직하지. 사다리를 가져와라.')],
    [3, [come('hekateEU', 'infantry-2')], X('hekateEU', '갈림길의 여신께서 우리에게 길을 하나만 주셨다. 안 비켜 주는 길!')],
    [5, [startle('karia'), weaken(0.82, 'eubouEU', 'hekateEU')], A(null, '왕은 도시를 빼앗아 벌금을 물리고 군대를 두었다.'), X('eubouEU', '문은 열렸소. 하지만 이건 연 게 아니라 부서진 거요.')],
  ],
});
export const rhodos = fight('섬이 안 비켜 준다', 'rhodos', `
  ssc.........css
  sscccc.c.ccccss
  ss...........ss
  ss.f.......f.ss
  ss...........ss
  sss.........sss
  ss...........ss
  ss.f.......f.ss
  ss...........ss
  sss.........sss
  ssss.......ssss`, {
  me: [['eupator', 7, 7], ['leonikosEU', 5, 7]],
  foe: [['damagorasEU', 7, 3, 2, 'guard'], ['cassiusEU', 6, 0, 1, 'guard'], ['infantry', 5, 3], ['infantry', 9, 3], ['spear', 4, 4], ['archer', 10, 2], ['archer', 4, 2], ['spear', 8, 0, 0, 'guard']],
  size: [4, 6], spots: [[6, 7], [8, 7], [9, 7], [5, 8], [6, 8], [8, 8], [9, 8]], choose: ASIA,
  names: { infantry: '로도스 선원', spear: '섬으로 피한 로마 병사' },
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '기원전 88년 가을, 로도스만 로마 편에 남았다. 왕은 다섯 줄로 노를 젓는 배를 타고 직접 함대 사이를 돌며 선원들을 북돋웠다.'), X('leonikosEU', '폐하, 저희 선원 반은 지난달까지 양치기였습니다.'), G('양도 말을 잘 듣는데 파도라고 못 듣겠어? …뭍에 올라간다!')],
    [3, [come('damagorasEU', 'infantry-1')], X('damagorasEU', '우리 광장에 당신 동상이 아직 서 있소! 동상은 얌전한데 본인은 왜 이러시오?')],
    [5, [come('infantry-2', 'spear-1')], A(null, '배 두 척에 얹은 큰 다리 삼부카를 이시스 신전 쪽 성벽에 댔지만, 제 무게를 못 이기고 무너졌다. 사람들은 여신이 불을 던지는 것을 보았다고 했다.'), G('겨울이 온다. 다 태워라. 아니, 저 기계 말고 사람을! 배에 태우라고!')],
  ],
});
export const patara = fight('자르지 않은 나무', 'lykia', `
  mmm..........ss
  mcccc.ccc.cccss
  m............ss
  .............ss
  .ff.....ff...ss
  .ff.....ff...ss
  .............ss
  ............sss
  m...........sss
  mm..........sss
  mmm........ssss`, {
  me: [['eupator', 6, 8], ['pelopidasEU', 4, 8]],
  foe: [['glaukosEU', 6, 2, 2, 'guard'], ['sarpeEU', 9, 3, 1], ['infantry', 4, 3], ['spear', 5, 3], ['infantry', 1, 3], ['archer', 3, 0, 0, 'guard'], ['archer', 8, 2], ['infantry', 11, 3]],
  size: [4, 6], spots: [[5, 8], [7, 8], [8, 8], [4, 9], [5, 9], [7, 9], [8, 9]], choose: ASIA,
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '로도스에서 물러난 왕은 리키아의 파타라를 에워쌌다. 성벽을 칠 기계를 만들려고 레토 여신의 숲에서 나무를 베기 시작했다.'), X('pelopidasEU', '좋은 나무입니다. 곧고, 마르고, …신전 소유라고 적혀 있고요.'), G('여신께는 나중에 묘목으로 갚자.')],
    [3, [come('sarpeEU', 'infantry-2')], X('sarpeEU', '그 나무 밑에서 우리 할머니가 청혼을 받으셨다! 도끼 내려놔라!')],
    [5, [come('infantry-3', 'infantry-1')], A(null, '꿈에서 경고를 받은 왕은 나무를 더 베지 말라고 했다. 그리고 리키아 싸움을 펠로피다스에게 맡기고 떠났다.'), G('밤새 혼났어. 여신이 아니라 할머니 같던데. …도끼 다 돌려줘라. 가자.')],
  ],
});
export const pitane = fight('바다 쪽 문', 'rome', `
  ......f.f......
  f.............f
  ...............
  ....f.....f....
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  s.............s
  ss...........ss
  ssss.......ssss`, {
  me: [['eupator', 7, 7], ['taxilesEU', 5, 7]],
  foe: [['fimbriaEU', 7, 1, 2, 'guard'], ['ditchEU', 4, 3, 1], ['infantry', 9, 3], ['infantry', 6, 3], ['spear', 10, 4], ['spear', 3, 2], ['cavalry', 12, 2], ['archer', 8, 2]],
  size: [4, 6], spots: [[6, 7], [8, 7], [9, 7], [5, 8], [6, 8], [8, 8], [9, 8]], choose: PORT,
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '기원전 85년 봄, 로마 장군 핌브리아가 왕을 페르가몬에서 몰아내고 바닷가 피타네에 가두었다. 뭍은 모두 막혔고 바다만 남았다.'), X('taxilesEU', '핌브리아는 땅을 파고 있습니다. 바다에는 루쿨루스의 배가 보이고요.'), G('둘이 같은 편이지? …둘이 친해?')],
    [3, [come('ditchEU', 'infantry-1')], X('ditchEU', '도랑은 다 팠다! 이제 배만 오면 끝… 배가 왜 저쪽으로 가지?')],
    [5, [come('cavalry-1', 'spear-1')], P(null, '핌브리아는 바다만 막아 달라고 루쿨루스에게 빌다시피 했다. 그러나 다른 파벌이던 루쿨루스는 들은 척도 하지 않고 지나갔다.'), G('안 친하구나! 타라, 지금이다! 남의 집 싸움이 우리 바람이다!')],
  ],
});
