import { B, G, Q, S, X, YOUNG, Z, by, come, fight, startle, weaken } from './kit.js';

// 기원전 294년(열전). 이름이 처음 적힌 싸움.
export const xinchengGate = fight('신성의 문', 'hanguo', `
  mmm.........f
  mm.......cccc
  m........c..c
  ............c
  .........c..c
  .........c..c
  ............c
  ff.......c..c
  fff......cccc
  mmm.........f`, {
  me: [['baiqi', 1, 5]],
  foe: [['xinchengKeeper', 11, 4, 3, 'hold'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 5], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['chariot', 5, 1, 0]],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [2, 3]], choose: YOUNG,
  win: 'xinchengKeeper',
  turns: [
    [1, [], S(null, '백기는 미현 사람이다. 군사를 잘 부렸고 진 소양왕을 섬겼다. 소양왕 십삼년에 좌서장이 되어, 군사를 이끌고 한나라의 신성을 쳤다.'), G('성문이 둘이다. 한쪽으로 몰리지 마라. 문 앞의 창병을 먼저 걷어 내고 함께 들어간다.')],
    [4, [come('infantry-1', 'infantry-2')], X('xinchengKeeper', '저 장수 이름이 무엇이냐? …백기? 처음 듣는구나.')],
    [7, [startle('hanguo'), weaken(0.86, 'xinchengKeeper')], X('baiqi', '처음 들었으면 오늘 외워 두시오.')],
  ],
});

// 기원전 293년. 이궐. 한나라와 위나라가 서로 먼저 싸우라고 미루는 틈에, 거짓 군사로 한나라 군사를 묶어 두었다.
export const yiqueDecoy = fight('이궐의 거짓 군사', 'hanguo', `
  mmmm..rr..mmm
  mmm...rr...mm
  mm....rr....m
  m...........m
  ....f.......m
  ....f........
  m............
  mm....rr....m
  mmm...rr...mm
  mmmm..rr..mmm`, {
  me: [['baiqi', 1, 5]],
  foe: [['hanVanguard', 11, 5, 4, 'hold'], ['spear', 8, 4], ['spear', 8, 5], ['spear', 8, 6], ['archer', 9, 3], ['archer', 9, 6], ['infantry', 8, 3], ['chariot', 10, 4], ['cavalry', 10, 6, 0, 'hold']],
  names: { archer: '한나라 쇠뇌병' },
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [3, 3]], choose: YOUNG,
  win: { hold: 8 },
  turns: [
    [1, [], Z('baiqi', '한나라는 홀로 서서 위나라를 돌아보며 제 군사를 먼저 쓰려 하지 않았고, 위나라는 한나라의 날랜 군사를 믿고 앞세우려 했다.'), G('저 둘은 서로 먼저 가라고 미루고 있다. 깃발을 늘려 세워라. 한나라는 우리가 모두 여기 있는 줄 알 것이다.')],
    [4, [come('cavalry-1')], X('hanVanguard', '진나라 놈들이 정면에 다 모였다! 위나라 쪽에 전해라. 이제 너희가 옆을 칠 차례라고!')],
    [7, [weaken(0.88, 'hanVanguard')], Z('baiqi', '두 나라의 군사가 유리한 것을 다투느라 힘을 합치지 못했다. 그래서 나는 거짓 군사를 세워 한나라의 진을 기다리게 할 수 있었다.')],
  ],
});

// 그 사이 날랜 군사를 모아 방심한 위나라 군대를 쳤다. 서무는 『전국책』에 이궐에서 죽었다고 나오는 위나라 장수다.
export const yiqueFlank = fight('기다리던 쪽을 치다', 'weiguo', `
  ffmm.....mmff
  fm.........mm
  ............m
  .....f......m
  ...........f.
  .............
  .....f.......
  ............m
  fm.........mm
  ffmm.....mmff`, {
  me: [['baiqi', 1, 5]],
  foe: [['xiwu', 11, 5, 5, 'hold'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['spear', 9, 3], ['chariot', 9, 7], ['chariot', 10, 2, 0, 'hold'], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 6, 0, 'guard']],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [1, 3]], choose: YOUNG,
  win: 'xiwu', bonus: 9,
  turns: [
    [1, [], Z('baiqi', '군사를 모으고 날랜 이를 한데 합쳐, 위나라가 생각하지 못한 때에 부딪쳤다.'), G('위나라는 한나라가 먼저 싸우기만 기다리고 있다. 아직 밥을 먹는 중일 것이다. 소리 내지 말고 가자.')],
    [3, [startle('weiguo')], X('xiwu', '한나라 쪽에서 싸운다고 하지 않았느냐! 저 검은 옷은 어디서 나온 것이냐!')],
    [6, [come('chariot-2'), weaken(0.86, 'xiwu')], Z('baiqi', '위나라 군대가 무너지자 한나라 군대도 저절로 흩어졌다.')],
  ],
});

// 공손희를 사로잡았다. 한나라 세가는 공손희가 주나라와 위나라의 군사를 이끌었다고 적었다.
export const yiqueChase = fight('용문의 좁은 길', 'hanguo', `
  mmmmm.....mmm
  mmm........mm
  mm....rr....m
  m.....rr.....
  ......rr.....
  .............
  .............
  m.....rr....m
  mm....rr...mm
  mmmm..rr.mmmm`, {
  name: '연합군',
  names: { chariot: '주나라 전차', spear: '한나라 창병', infantry: '위나라 보병', archer: '한나라 쇠뇌병', cavalry: '한나라 기병' },
  me: [['baiqi', 1, 5]],
  foe: [['gongsunxi', 11, 5, 6, 'hold'], ['chariot', 9, 5], ['chariot', 9, 6], ['spear', 8, 5, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['infantry', 8, 3], ['infantry', 9, 8], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['cavalry', 11, 3, 0, 'hold']],
  size: [6, 7], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [3, 5]], choose: YOUNG,
  win: 'gongsunxi',
  turns: [
    [1, [], B('한세가')(null, '한 이왕 삼년, 공손희에게 주나라와 위나라의 군사를 이끌고 진나라를 치게 했다.'), G('달아나는 군사는 이 물가의 길로만 갈 수 있다. 쉬지 말고 따라붙어라.')],
    [4, [come('infantry-2')], X('gongsunxi', '한나라도 위나라도 내 말을 듣지 않는구나. 깃발만 많았지 군대는 하나도 아니었어.')],
    [7, [startle('hanguo'), weaken(0.85, 'gongsunxi')], S(null, '한나라와 위나라를 이궐에서 쳐서 이십사만의 머리를 베고, 장수 공손희를 사로잡았다.'), X('baiqi', '이십사만. 서기가 적는 손을 멈추었다. 나도 그 수를 다시 물었다.')],
  ],
});

// 이어 다섯 성을 빼앗고 국위가 되었다.
export const fiveTowns = fight('이궐 뒤의 다섯 성', 'hanguo', `
  ff....cc...ff
  f.....cc....f
  .............
  ..cc......cc.
  ..cc......cc.
  .............
  .............
  .....cc......
  f....cc...ccc
  ff........ccc`, {
  me: [['baiqi', 1, 6]],
  foe: [['wusuiKeeper', 11, 8, 4, 'hold'], ['infantry', 6, 1, 0, 'guard'], ['archer', 7, 0, 0, 'hold'], ['spear', 6, 7, 0, 'guard'], ['archer', 6, 8, 0, 'hold'], ['spear', 10, 3, 0, 'guard'], ['archer', 11, 4, 0, 'hold'], ['infantry', 9, 5], ['cavalry', 8, 3], ['chariot', 9, 7]],
  names: { archer: '한나라 쇠뇌병' },
  size: [5, 7], spots: [[1, 5], [2, 5], [2, 6], [1, 7], [2, 7], [0, 6]], choose: YOUNG,
  win: 'wusuiKeeper', bonus: 10,
  turns: [
    [1, [], S(null, '또 다섯 성을 빼앗았다. 백기는 벼슬이 올라 국위가 되었다.'), G('성이 다섯이어도 지킬 군사는 이제 하나 몫밖에 없다. 가까운 곳부터 차례로 걷자.')],
    [4, [come('infantry-1')], X('wusuiKeeper', '이궐에서 돌아온 사람이 없으니, 성벽에 세울 사람도 없다…')],
    [7, [startle('hanguo'), weaken(0.86, 'wusuiKeeper')], X('baiqi', '문을 여시오. 더 셀 것이 없으면 나도 좋소.')],
  ],
});
