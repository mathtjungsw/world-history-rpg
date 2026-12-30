import { EARLY, FIRST, G, O, P, X, come, fight, startle, weaken } from './kit.js';
// 1248~1251년. 아버지와 다툰 왕자, 바이에른으로 들어간 변경백
export const brux = fight('새벽에 온 손님', 'vaclav', `
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ff...........ff
  .f...........f.
  fff.........fff`, {
  me: [['ottokar', 7, 5], ['ctiborOT', 6, 5]],
  foe: [['boresOT', 7, 10, 2, 'guard'], ['ogerOT', 3, 9, 1], ['havelOT', 7, 0, 1, 'guard'], ['cavalry', 5, 9], ['cavalry', 11, 9], ['spear', 9, 10], ['infantry', 5, 10], ['archer', 9, 0]],
  size: [3, 5], spots: [[5, 5], [8, 5], [9, 5], [6, 4], [7, 4], [8, 4]], choose: FIRST,
  names: { cavalry: '작센에서 온 기병', spear: '브란덴부르크 창병' },
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '1248년 가을, 왕자의 군대는 아버지 편에 남은 다리의 도시 모스트를 에워싸고 있었다. 날이 막 밝으려 할 때, 숲에서 군대가 쏟아져 나왔다.'), X('ctiborOT', '젊은 왕이시여! 아침 식사가 도착했습니다! …아니, 저건 식사가 아닌데요!'), G('일어나! 신발은 나중에 신어!')],
    [3, [come('cavalry-1', 'cavalry-2', 'ogerOT')], P(null, '늙은 왕의 궁내대신 보레시가 작센과 브란덴부르크에서 돈을 주고 모은 병사들이었다.'), X('ogerOT', '왕자님! 마상 시합은 제가 가르쳐 드렸지요! 오늘은 점수를 안 매깁니다!')],
    [5, [come('spear-1', 'infantry-1')], O(null, '보헤미아와 모라비아 사람들이 다리의 도시에서 져서 달아났다.'), X('boresOT', '왕자님은 다치게 하지 마라! 아버님이 직접 혼내실 거다!'), G('…저 사람은 이기면서도 말을 저렇게 하네. 물러난다! 다 데리고!')],
  ],
});
export const cham = fight('소를 세는 군대', 'wittel', `
  ff...c...c...ff
  f.............f
  ...............
  .ff.........ff.
  ...............
  ddddBBdddrrdddd
  ddddBBdddrrdddd
  ...............
  .f...........f.
  ...............
  f.............f`, {
  build: 'timber',
  me: [['ottokar', 7, 8], ['vokOT', 5, 8]],
  foe: [['chamOT', 7, 1, 2, 'guard'], ['regenOT', 4, 3, 1], ['cavalry', 10, 3], ['cavalry', 9, 2], ['spear', 5, 3], ['infantry', 8, 3], ['archer', 6, 2], ['archer', 10, 2]],
  size: [3, 5], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: EARLY,
  win: 'chamOT regenOT',
  turns: [
    [1, [], O(null, '1251년 봄, 아들은 전군을 이끌고 바이에른으로 들어가 넓은 땅을 휩쓸었다. 왕이 먼저 큰 군대로 떠났다가 돌아온 뒤였다.'), X('vokOT', '변경백 전하, 저 강만 건너면 캄입니다. 다리가 하나, 얕은 데가 하나입니다.'), G('둘 다 쓰자. 줄 서는 건 질색이야.')],
    [3, [come('regenOT', 'cavalry-1')], X('regenOT', '소를 두고 가라! 그 얼룩소는 이름도 있다!')],
    [5, [startle('wittel'), weaken(0.82, 'chamOT', 'regenOT')], O(null, '공작의 부탁으로 5월 1일까지 휴전했다. 군대는 가축을 잔뜩 몰고 돌아왔다. 플젠 사람들이 특히 많이 가져갔다.'), G('이게 군대야, 우시장이야? …주인 이름을 아는 소는 돌려보내라.')],
  ],
});
