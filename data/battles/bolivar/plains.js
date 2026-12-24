import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 1817년 7월부터 1818년 4월까지. 오리노코강과 초원에서 모리요의 군대와 싸운다.

// 강가를 말 타고 돌다가 상륙한 적에게 쫓긴다.
export const casacoima = fight('카사코이마의 늪', `
  rrrrrrrrrrrrr
  ..rr...rr....
  .f....f....f.
  ......rr.....
  ff....rr...f.
  .........r...
  .f....f......
  ....rr.....f.
  f..frr..f..ff
  ffff..fff.fff`, {
  me: [['bolivar', 5, 5], ['soublette', 6, 6]],
  foe: [['marineCaptain', 10, 2, 5], ['infantry', 9, 3, 0, 'advance'], ['infantry', 11, 5, 0, 'advance'], ['musket', 10, 4], ['musket', 12, 3], ['infantry', 2, 2, 0, 'advance'], ['infantry', 3, 2], ['musket', 1, 3]],
  size: [5, 6], spots: [[4, 5], [5, 6], [4, 6], [5, 4]], choose: 'arismendi lara torresP palacios briceno', name: '왕당파', names: { infantry: '상륙한 왕당파 수병', musket: '왕당파 해병 총병' },
  win: { hold: 9 },
  turns: [
    [1, [], P(null, '1817년 7월. 볼리바르는 배를 지키러 온 부대에서 떨어져 장군 몇과 강가를 말 타고 돌아보고 있었다. 그때 강을 거슬러 온 왕당파의 배에서 군사들이 뛰어내렸다.'), G('soublette')('적을 다 물리치지 않아도 됩니다. 늪과 숲을 끼고 버티면 우리 군사가 옵니다.')],
    [3, [come('marineCaptain', 'musket-1', 'musket-2')], P(null, '전하는 바로는, 볼리바르는 사로잡히느니 스스로 목숨을 끊을 준비를 하고 있었다고 한다.')],
    [7, [weaken(0.85, 'marineCaptain'), startle('spain')], P(null, '아슬아슬한 때에 그의 군사들이 나타나 장군들을 구했다. 다만 지키려던 배는 이미 적의 손에 넘어간 뒤였다.')],
  ],
});

// 칼라보소에서 모리요를 놀라게 한다.
export const calabozo = fight('칼라보소의 아침', `
  ...f.......f..
  ..........cc..
  .f........cc..
  .....f........
  ............c.
  ..............
  .....f......c.
  .f........cc..
  ..........cc..
  ...f.......f..`, {
  me: [['bolivar', 1, 5], ['paez', 3, 5]],
  foe: [['morillo', 11, 5, 6, 'guard'], ['cavalry', 8, 4], ['cavalry', 8, 6], ['infantry', 9, 5], ['infantry', 9, 3], ['musket', 10, 7, 0, 'guard'], ['musket', 10, 2, 0, 'guard'], ['cavalry', 9, 8], ['cannon', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [3, 4], [3, 6], [1, 4]], choose: 'aramendi cedeno urdaneta torresP palacios soublette briceno valdesM anzoategui',
  win: 'morillo', bonus: 13,
  turns: [
    [1, [], P(null, '1818년 2월 12일. 볼리바르가 칼라보소 앞에 나타났다. 산페르난도에 있는 줄 알았던 모리요는 크게 놀랐다.'), X('paez', '우리 창기병은 고삐를 무릎에 걸고 두 손으로 창을 쓴다. 들판에서는 누구에게도 지지 않아.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X('morillo', '볼리바르가 여기에? 산페르난도에서 여기까지 아무도 보지 못했단 말이냐!')],
    [8, [weaken(0.85, 'morillo', 'infantry-1', 'infantry-2'), startle('spain')], P(null, '모리요는 아라멘디의 창기병에게 쫓겨 가까스로 성으로 들어갔고, 이튿날 밤 성을 버리고 북쪽으로 물러났다. 파에스는 말이 지쳤다며 쫓기를 마다했다.')],
  ],
});

// 이기다가 진 세멘 골짜기. 모랄레스의 앞선 부대를 깨뜨리고 물러난다.
export const semen = fight('세멘 골짜기의 세 시간', `
  mmm...rr..f.mmm
  mm....rr.....mm
  m..f...r...f..m
  .......rr......
  ....f...r......
  ........r......
  .......rr......
  m..f...r...f..m
  mm....rr.....mm
  mmm...rr..f.mmm`, {
  me: [['bolivar', 2, 5], ['urdaneta', 5, 4]],
  foe: [['moralesF', 10, 5, 6], ['infantry', 9, 4, 0, 'advance'], ['infantry', 9, 6, 0, 'advance'], ['musket', 10, 3], ['musket', 10, 7], ['cavalry', 11, 5], ['infantry', 12, 3, 3], ['infantry', 12, 6, 3], ['cavalry', 13, 5, 3]],
  size: [6, 7], spots: [[5, 5], [5, 6], [4, 5], [3, 4], [3, 6]], choose: 'torresP valdesM palacios cedeno soublette briceno lara anzoategui', names: { infantry: '왕당파 보병', musket: '왕당파 경보병' },
  win: 'moralesF', bonus: 12,
  turns: [
    [1, [], P(null, '1818년 3월 16일 새벽. 볼리바르의 짐수레가 세멘의 마른 내를 건너고 있을 때 모랄레스의 앞선 부대가 나타났다. 볼리바르는 건너편 언덕에 줄을 세웠다.'), G('urdaneta')('모리요의 본대가 오기 전에 모랄레스를 꺾어야 합니다.')],
    [4, [come('moralesF', 'cavalry-1')], X('moralesF', '조금만 버텨라. 뒤에서 장군이 배낭을 버리고 달려오고 계신다!')],
    [8, [weaken(0.85, 'moralesF'), come('infantry-3', 'infantry-4', 'cavalry-2')], P(null, '아홉 시까지 모랄레스의 부대는 거의 무너졌다. 그때 모리요의 본대가 들이닥쳤다. 모리요는 숨어 있던 군사의 창에 배를 찔렸지만, 볼리바르는 군사의 절반을 잃었다.')],
  ],
});

// 밤에 해먹을 노린 여덟 명
export const rincon = fight('링콘 데 로스 토로스의 밤', `
  fff...f....f.ff
  ff.........f..f
  ....f....f.....
  ..f.....f......
  .....f.........
  ...ff....f..f..
  .....f.........
  ..f.....f......
  ....f....f.....
  fff...f....f.ff`, {
  me: [['bolivar', 11, 4], ['santander', 10, 6]],
  foe: [['renovales', 13, 3, 5, 'advance'], ['lopezR', 13, 6, 6], ['musket', 13, 5, 0, 'advance'], ['musket', 12, 7], ['cavalry', 14, 4], ['cavalry', 9, 1], ['cavalry', 7, 3], ['cavalry', 6, 7], ['musket', 3, 4, 0, 'guard'], ['musket', 3, 6, 0, 'guard']],
  size: [5, 6], spots: [[11, 5], [10, 4], [9, 4], [9, 6]], choose: 'infante cedeno palacios briceno torresP soublette',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '서쪽 덤불 너머' }, bonus: 9, theme: 'night',
  turns: [
    [1, [], P(null, '1818년 4월 17일 밤. 왕당파의 레노발레스가 여덟 명을 데리고 진영에 숨어들었다. 사로잡은 군사에게서 암호와 볼리바르의 해먹이 걸린 자리까지 알아 둔 뒤였다.'), G('santander')('장군, 이상합니다! 서쪽 덤불로 달리십시오. 거기에 닿으면 이 전투는 끝납니다.')],
    [3, [come('lopezR', 'cavalry-1', 'cavalry-2')], P(null, '총알이 빈 해먹을 꿰뚫었다. 볼리바르의 말은 다쳤고, 병사가 내준 노새는 그의 다리를 걷어찼다.')],
    [6, [weaken(0.86, 'lopezR', 'renovales')], P(null, '로페스가 싸우다 쓰러졌다. 인판테라는 병사가 그 말을 빼앗아 볼리바르에게 주었다. 볼리바르는 외투도 모자도 없이 달렸다.')],
  ],
});
