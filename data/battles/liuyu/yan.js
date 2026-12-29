import { G, J, S, T, X, YAN, B, come, fight, startle, weaken } from './kit.js';

// 409년 6월, 거멸수. 적이 물을 먼저 차지하려 했다.
export const jumieWater = fight('거멸수의 물', 'yan', `
  .....f......
  ...........f
  ..f.........
  rrr..rrrr..r
  rrrr.rrrrr.r
  .rrr..rrr..r
  ............
  ....f....f..
  ............
  mm........mm`, {
  me: [['liuyu', 5, 9], ['menglongfu', 6, 7]],
  foe: [['gongsunwulou', 6, 2, 1], ['heilailu', 9, 2, 1], ['cavalry', 5, 2], ['cavalry', 4, 1], ['horsearcher', 7, 2], ['horsearcher', 10, 2], ['cavalry', 8, 1], ['spear', 4, 3], ['cavalry', 10, 1]],
  size: [6, 7], spots: [[4, 8], [5, 8], [6, 8], [7, 8], [4, 9], [7, 9], [5, 7]], choose: YAN,
  win: 'gongsunwulou', bonus: 9,
  turns: [
    [1, [], S(null, '임구 가까이 거멸수가 있었다. 모용초는 공손오루에게 “급히 가서 차지하라. 진나라 군사가 물을 얻으면 치기 어렵다.” 했다. 맹용부가 기병을 이끌고 앞서 달려 물을 다투었다.'), G('물통이 비었다. 저 물은 우리가 마신다.')],
    [4, [come('cavalry-1', 'cavalry-2')], B('맹용부')(null, '맹용부는 홀로 말을 번개같이 달려 가는 곳마다 꺾었다. 창을 휘두르며 깊이 들어가 죽음을 아끼지 않았다.')],
    [7, [startle('yan'), weaken(0.86, 'gongsunwulou')], S(null, '공손오루가 물러났다.'), X('gongsunwulou', '대현을 지키라 할 때 듣지 않으시더니…. 물마저 내주었다.')],
  ],
});

// 임구 남쪽의 벌판. 수레 사천 대가 두 날개가 되어 천천히 나아갔다.
export const linquWagons = fight('수레 사천 대', 'yan', `
  ....cccc....
  ....c..c....
  ....cc.c....
  ............
  .f........f.
  ............
  ............
  ..f.........
  .........f..
  ............`, {
  me: [['liuyu', 5, 8]],
  foe: [['duanhui', 6, 3, 1, 'guard'], ['heilailu', 2, 3, 1], ['cavalry', 3, 4], ['cavalry', 8, 4], ['cavalry', 1, 6], ['cavalry', 10, 6], ['horsearcher', 4, 3], ['horsearcher', 9, 3], ['spear', 5, 4], ['archer', 7, 2, 0, 'hold'], ['cavalry', 11, 5]],
  size: [7, 8], spots: [[4, 8], [6, 8], [4, 7], [6, 7], [5, 7], [3, 8], [7, 8], [5, 9]], choose: YAN,
  win: 'duanhui',
  turns: [
    [1, [], S(null, '수레 사천 대를 두 날개로 나누어 나란히 천천히 나아갔다. 수레마다 휘장을 치고 모는 이는 긴 창을 들었으며, 날랜 기병이 그 사이를 돌았다.'), G('말은 벽에 부딪히지 않는다. 그러니 걸어 다니는 벽이 되자.')],
    [4, [come('cavalry-3', 'cavalry-4', 'cavalry-5')], S(null, '임구에서 몇 리 못 미쳐 적의 철기 만여 명이 앞뒤에서 함께 덮쳤다. 유유는 여러 장수에게 힘을 모아 치게 했다. 해가 기울도록 승부가 나지 않았다.')],
    [8, [startle('yan'), weaken(0.88, 'duanhui')], X('duanhui', '저 수레 사이로 들어간 말이 하나도 나오지 않는다! 바퀴를 노려라, 바퀴를!')],
  ],
});

// 호번의 꾀. 성 밖의 군사가 다 나와 싸우는 틈에 임구성을 빼앗았다.
export const linquCity = fight('비어 있는 임구성', 'yan', `
  ..mmm...mmm.
  .mm.cccc.mm.
  .m..c..c..m.
  ....c..c....
  ....cc.c....
  ............
  ..f......f..
  ............
  .....f......
  ............`, {
  me: [['liuyu', 6, 9], ['hufan', 1, 4], ['xiangmi', 1, 5], ['tanshao', 0, 4]],
  foe: [['murongchao', 6, 6, 1, 'guard'], ['spear', 6, 4, 0, 'guard'], ['archer', 5, 3, 0, 'hold'], ['infantry', 6, 2, 0, 'guard'], ['cavalry', 5, 6], ['cavalry', 7, 6], ['cavalry', 8, 7], ['horsearcher', 4, 7], ['cavalry', 3, 6], ['horsearcher', 9, 5]],
  size: [7, 8], spots: [[5, 9], [7, 9], [6, 8], [4, 9], [8, 9], [7, 8], [4, 8]], choose: YAN,
  win: 'murongchao',
  turns: [
    [1, [], B('호번')('hufan', '적이 성 밖에 모여 있으니 남아 지키는 이가 적을 것입니다. 지금 가서 성을 빼앗고 깃발을 꺾읍시다. 한신이 조나라를 이긴 방법입니다.'), G('좋다. 몰래 돌아가라. 우리는 여기서 북을 크게 치겠다.')],
    [4, [weaken(0.86, 'spear-1', 'archer-1', 'infantry-1')], T(null, '“바닷길로 온 날랜 군사가 닿았다!” 하고 외치며, 향미가 갑옷을 입고 먼저 올라 성을 빼앗았다.')],
    [7, [startle('yan'), weaken(0.84, 'murongchao')], S(null, '모용초는 임구가 이미 떨어졌다는 말을 듣고 군사를 끌고 달아났다. 유유가 몸소 북을 치자 적이 크게 무너졌다. 단휘 등 큰 장수 십여 명을 베고 옥새와 표범 꼬리를 얻었다.')],
  ],
});

// 이튿날 광고의 큰 성을 무찔렀다.
export const guangguOuter = fight('광고의 큰 성', 'yan', `
  mmmcccccmmmm
  mm.c...c..mm
  m..c...c...m
  cccc...ccccc
  c..........c
  c...f......c
  ccccc..ccccc
  ............
  .f.......f..
  ............`, {
  me: [['liuyu', 6, 9]],
  foe: [['murongzhen', 6, 4, 1, 'guard'], ['heilailu', 9, 4, 1], ['spear', 5, 6, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 3, 6, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 3, 4], ['infantry', 7, 5], ['cavalry', 8, 4], ['archer', 5, 3, 0, 'hold']],
  size: [7, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [8, 9], [4, 8]], choose: YAN,
  win: 'murongzhen', bonus: 11,
  turns: [
    [1, [], S(null, '이튿날 큰 군사가 광고로 나아가 곧바로 큰 성을 무찔렀다. 모용초는 작은 성으로 물러났다.'), G('숨 돌릴 틈을 주지 마라. 어제 진 사람은 오늘도 진다.')],
    [4, [come('cavalry-1', 'infantry-1')], J('murongzhen', '올해 나라가 망하면 나는 반드시 죽을 것이다.')],
    [8, [startle('yan'), weaken(0.86, 'murongzhen')], S(null, '작은 성을 둘러 높이 세 길의 긴 담을 쌓고 세 겹의 구덩이를 팠다. 강과 회수에서 식량 나르기를 멈추고 제나라 옛 땅의 곡식을 먹었다.')],
  ],
});

// 410년 2월, 장강이 만든 기구로 작은 성을 깨뜨렸다.
export const guangguFall = fight('가면 망하는 날', 'yan', `
  mmmmcccccmmm
  mmm.c...c.mm
  mm..c...c..m
  mm..c...c..m
  m...cc.cc...
  ............
  ..f......f..
  ............
  ............
  .f.......f..`, {
  me: [['liuyu', 6, 8], ['zhanggang', 5, 9]],
  foe: [['murongchao', 6, 1, 1, 'hold'], ['gongsunwulou', 7, 2, 1, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['archer', 4, 2, 0, 'hold'], ['infantry', 5, 5], ['cavalry', 8, 5], ['infantry', 5, 2, 0, 'guard'], ['infantry', 3, 5]],
  size: [7, 8], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 7], [7, 7], [6, 7], [6, 9]], choose: YAN,
  win: 'murongchao',
  turns: [
    [1, [], T(null, '누군가 “오늘은 왕망일, 가면 망하는 날이라 군사를 움직이기에 나쁩니다.” 했다.'), T('liuyu', '내가 가면 저쪽이 망한다. 무엇이 나쁘단 말인가!')],
    [4, [weaken(0.88, 'archer-1', 'archer-2', 'spear-1')], J(null, '장강이 수레 위에 널집을 덮고 가죽을 씌워 불과 돌과 화살이 모두 소용없게 했다. 나는 다락과 매단 사다리가 성 위를 내려다보았다. 모용초는 장강의 어머니를 성에 매달아 죽였다.')],
    [8, [startle('yan'), weaken(0.84, 'murongchao')], J('murongchao', '망하고 흥하는 것은 하늘의 뜻이다. 칼을 휘두르다 죽을지언정 구슬을 물고 살기를 빌지는 않겠다.'), J(null, '열수가 끝내 문을 열었다.')],
  ],
});
