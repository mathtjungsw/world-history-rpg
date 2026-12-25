import { G, GORGE, S, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 588년 12월, 낭미탄. 밤에 입에 재갈을 물고 내려가 푸른 용의 배를 덮쳤다.
export const wolfTailNight = sail('이리 꼬리 여울의 밤', 'chen', `
  mmmssssssmmm
  mmsssssssmmm
  mssswwssssmm
  mssswwwsssmm
  mmsssswsssmm
  mmssssssssmm
  mssswsssssmm
  msssssssssmm
  mmssssssssmm
  mmssssssssmm`, {
  theme: 'night', me: [['yangsu', 5, 8], ['liurenen', 7, 8]],
  foe: [['qixin', 5, 1, 1, 'guard'], ['nuseon', 4, 1], ['nuseon', 7, 2], ['kwaeseon', 3, 2], ['kwaeseon', 6, 3], ['kwaeseon', 8, 3], ['nuseon', 6, 1], ['kwaeseon', 3, 5], ['kwaeseon', 7, 4]],
  size: [6, 7], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [6, 9], [4, 9]], choose: GORGE,
  win: 'qixin',
  turns: [
    [1, [], S(null, '척흔이 푸른 용을 그린 배 백여 척과 군사 수천으로 여울을 지켰다. 물이 험하고 가팔라 장수들이 걱정했다.'), S('yangsu', '이기고 지는 큰일이 이 한 번에 달렸다. 낮에 내려가면 저들이 우리를 본다. 물살은 빠르고 세어 우리 마음대로 할 수 없으니, 밤에 덮치는 것만 못하다.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2')], S(null, '양소가 몸소 황룡 수천 척을 이끌고 입에 재갈을 물고 내려갔다. 왕장습의 보병은 남쪽 언덕의 목책을, 유인은의 기병은 북쪽 언덕의 백사를 쳤다.'), X('liurenen', '새벽에 말을 배에서 내립니다. 북쪽은 저에게 맡기십시오.')],
    [7, [startle('chen'), weaken(0.84, 'qixin')], S(null, '날이 샐 무렵 모두 이르러 치니 척흔이 져 달아났다. 잡은 무리를 모두 달래어 보내고 털끝만큼도 건드리지 않으니 진나라 사람이 크게 기뻐했다.')],
  ],
});

// 589년 정월, 기정. 강에 걸린 쇠사슬 세 줄을 끊었다.
export const ironChains = fight('쇠사슬 세 줄', 'chen', `
  mmmm..c..mmmm
  mmm..ccc..mmm
  mm..c...c..mm
  m...c...c...m
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .............
  rrrrrr.rrrrrr
  rrrrr...rrrrr`, {
  theme: 'night', build: 'stockade', me: [['yangsu', 6, 8], ['liurenen', 7, 7]],
  foe: [['luzhongsu', 6, 2, 2, 'guard'], ['spear', 6, 4], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 5, 3], ['infantry', 7, 3], ['infantry', 3, 4], ['infantry', 9, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 6, 3, 0, 'hold'], ['infantry', 10, 5]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [4, 8], [8, 8], [8, 7]], choose: GORGE,
  win: 'luzhongsu',
  turns: [
    [1, [], S(null, '여중숙이 기정에 진을 치고, 북쪽 언덕의 바위를 뚫어 쇠사슬 세 줄을 걸어 강의 위쪽을 가로막았다.'), T(null, '양소가 유인은과 뭍에 올라 함께 목책을 쳤다. 마흔 번 넘게 싸우는 동안 여중숙이 험한 곳을 지켜 수나라 군사 오천여 명이 죽었다.')],
    [4, [come('infantry-3', 'infantry-4', 'spear-2', 'spear-3')], T(null, '진나라 사람들은 죽은 이의 코를 모두 베어 상을 구했다.'), G('…보았느냐? 저들이 우리 사람을 베었다고 우리도 베지는 않는다. 잡으면 놓아주어라. 세 번 잡으면 세 번 놓아주어라.')],
    [8, [startle('chen'), weaken(0.84, 'luzhongsu')], S(null, '여중숙의 군대가 밤에 무너졌다. 양소가 천천히 쇠사슬을 걷었다.')],
  ],
});

// 589년 정월, 연주. 오아 네 척의 박간이 큰 배를 부수었다.
export const yanzhouBeams = sail('여섯 개의 박간', 'chen', `
  mmssssssssmm
  mssssssssssm
  ssssssssssss
  ssswwsssssss
  ssswwwwsssss
  sssssswwssss
  ssssssssssss
  ssssssssssss
  mssssssssssm
  mmssssssssmm`, {
  me: [['yangsu', 5, 8], ['badan', 7, 7]],
  foe: [['luzhongsu', 6, 1, 2, 'guard'], ['jingmenCaptain', 4, 2, 1], ['nuseon', 6, 3], ['nuseon', 3, 1], ['nuseon', 9, 2], ['kwaeseon', 7, 3], ['kwaeseon', 2, 4], ['kwaeseon', 10, 4], ['nuseon', 8, 1], ['kwaeseon', 7, 4]],
  size: [6, 8], spots: [[4, 8], [6, 8], [5, 7], [6, 7], [8, 8], [4, 7], [5, 9]], choose: GORGE,
  win: 'luzhongsu',
  turns: [
    [1, [], S(null, '여중숙이 다시 형문의 연주를 차지했다. 양소가 파단 사람 천 명을 오아 네 척에 태워 보냈다.'), X('badan', '이 물은 우리 물입니다. 저 배들은 물을 모릅니다. 흔들리는 데서 화살을 쏘아 본 적이 없지요.')],
    [4, [come('kwaeseon-2', 'kwaeseon-3', 'jingmenCaptain')], G('박간을 세워라! 쉰 자 높이에서 떨어지는 돌이다. 저쪽 배에 사람이 뛰어내릴 틈을 보고 떨어뜨려라.')],
    [7, [weaken(0.84, 'luzhongsu', 'jingmenCaptain')], S(null, '박간으로 적의 큰 배 십여 척을 부수어 크게 깨뜨리고 갑사 이천여 명을 사로잡았다. 여중숙은 몸만 빠져나갔다. 고각은 안촉성을, 진혜기는 공안을 버리고 달아났다.')],
  ],
});

// 590년 11월, 양자진에서 경구로
export const jingkouLanding = sail('양자진을 건너', 'jiangnan', `
  mmmssssssmmm
  mmssssssssmm
  ssssssssssss
  ssssssssssss
  sswwssssssss
  sswwwsssssss
  ssssssssswws
  ssssssssssss
  ssssssssssss
  mmssssssssmm`, {
  me: [['yangsu', 6, 8], ['maitiezhang', 5, 8]],
  foe: [['zhumowen', 6, 1, 2, 'guard'], ['nuseon', 4, 2], ['nuseon', 8, 2], ['kwaeseon', 2, 3], ['kwaeseon', 5, 3], ['kwaeseon', 7, 3], ['kwaeseon', 9, 3], ['nuseon', 6, 2], ['kwaeseon', 10, 2]],
  size: [6, 8], spots: [[4, 8], [7, 8], [5, 7], [6, 7], [7, 7], [6, 9], [5, 9]], choose: 'laihuer badan wuyaPilot shiwansui duyanSui yangxuangan fengdeyi junyiSui',
  win: 'zhumowen',
  turns: [
    [1, [], S(null, '주막문이 스스로 남서주자사라 부르며 많은 군사로 경구를 차지했다. 양소가 배를 이끌고 양자진으로 들어갔다.'), X('maitiezhang', '짚단을 이고 건너 보니 물이 생각보다 찹니다. 배로 가시니 다행인 줄 아십시오.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-4')], X('zhumowen', '북쪽 놈들이 겨울 강을 건너다니! 물길을 아는 자가 앞에 섰구나!')],
    [7, [weaken(0.84, 'zhumowen')], S(null, '나아가 쳐서 깨뜨렸다.')],
  ],
});
