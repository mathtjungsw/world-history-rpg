import { D, G, R, S, SOUTH, V, X, come, fight, weaken } from './kit.js';

// 1018년 무렵. 왕이 된 뒤 남쪽과 서쪽으로 나선 원정

const T = R('재위 10년 비문');

// 1018년 무렵. 남쪽 별 트리샨쿠를 보고 떠난 판디야 원정
export const pandya = fight('남쪽 별을 보고', 'pandya', `
  mmm.......mmm
  mm...ccc...mm
  m....c.c....m
  .............
  ..f.......f..
  .............
  .....f.f.....
  .............
  .f.........f.
  .............
  .............`, {
  me: [['rajendra', 6, 9], ['sundaraRJ', 5, 9]],
  foe: [['pandyaKingRJ', 6, 2, 2], ['pearlRJ', 4, 4, 1], ['elephant', 8, 4], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 3, 5], ['infantry', 9, 5], ['archer', 4, 2], ['archer', 8, 2], ['cavalry', 2, 3], ['cavalry', 10, 3]],
  size: [5, 7], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: SOUTH,
  win: 'pandyaKingRJ pearlRJ',
  turns: [
    [1, [], V(null, '왕은 도읍을 지킬 채비를 해 두고, 트리샨쿠의 별이 있는 남쪽으로 먼저 떠났다.'), S(null, '동판은 앞장서서 판디야 왕을 친 사람을 이름 없이 ‘장군’이라고만 적었다.'), X('sundaraRJ', '폐하, 길이 두 갈래입니다. 산으로 달아나는 왕을 좇을까요? 진주를 실은 수레 쪽으로 갈까요?')],
    [4, [come('elephant-1', 'infantry-1', 'infantry-2')], X('pearlRJ', '진주 자루를 산으로 옮겨라! 아니, 왕부터! 아니, 둘 다!')],
    [7, [weaken(0.85, 'pandyaKingRJ', 'pearlRJ')], V(null, '판디야 왕은 두려워 아가스티아가 살던 제 땅을 버리고 말라야산으로 달아났다.'), G('산에 불을 놓지 마라. 도망간 사람은 배고프면 내려온다.')],
  ],
});

// 1018년 무렵. 사히아 산맥을 넘어 케랄라 왕과 맞붙은 격전
export const kerala = fight('도끼가 만든 땅', 'chera', `
  ss...........
  sss..f...f...
  ss.........f.
  sss....f.....
  ss..........m
  sf...f....fmm
  s.........mmm
  mmmm...mmmmmm
  mmmm...mmmmmm
  mmm.....mmmmm
  mm.......mmmm`, {
  me: [['rajendra', 5, 9], ['araiyanRJ', 5, 8]],
  foe: [['keralaRJ', 6, 2, 2], ['passRJ', 5, 6, 1], ['nairRJ', 8, 3, 1], ['archer', 3, 5], ['archer', 8, 5], ['infantry', 4, 6], ['infantry', 6, 6], ['spear', 5, 4], ['spear', 7, 4], ['elephant', 9, 2]],
  size: [5, 7], spots: [[4, 9], [6, 9], [4, 10], [5, 10], [6, 10], [7, 10]], choose: SOUTH,
  win: 'keralaRJ passRJ',
  turns: [
    [1, [], V(null, '두려움을 모르는 마두란타카는 사히아 산을 넘어 곧바로 케랄라 왕을 쳤다. 여러 왕을 무너뜨린 격전이 벌어졌다.'), X('araiyanRJ', '도끼 던진 성자가 바다를 물리고 만든 땅이랍니다. 도끼는 못 봤고 거머리는 봤습니다.'), G('이 비탈에서 코끼리가 앉으면 뒤가 다 막힌다. 앉기 전에 내려가자.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('passRJ', '코끼리가 산에서 내려온다! 산이 내려오는 줄 알았네!')],
    [7, [weaken(0.84, 'keralaRJ', 'passRJ', 'nairRJ')], X('keralaRJ', '우산을 접어라. 저 우산을 보고 화살이 온다!')],
  ],
});

// 1018년 무렵. 바닷가의 칸달루르 살라이
export const kandalur = fight('바닷가의 살라이', 'chera', `
  ssssssssssssss
  ssss.ss...ssss
  sss.......sss.
  ....ccccc.....
  ....c...c.....
  ....c...c..f..
  ....cc.cc.....
  ..f...........
  ..........f...
  ....f.........
  ..............`, {
  me: [['rajendra', 6, 9], ['kadalanRJ', 7, 9]],
  foe: [['salaiRJ', 6, 4, 2], ['shipRJ', 7, 2, 2], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 6, 6, 0, 'guard'], ['spear', 3, 6], ['archer', 5, 2], ['archer', 8, 2], ['archer', 9, 4], ['cavalry', 11, 4]],
  size: [5, 7], spots: [[5, 9], [8, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: SOUTH,
  win: 'salaiRJ shipRJ',
  turns: [
    [1, [], S(null, '재위 10년의 비문은 왕이 아버지처럼 칸달루르 살라이의 일을 되풀이했음을 내비친다.'), D(null, '살라이는 사람들을 먹이고 가르치던 집이라고도 하고, 싸움배가 모인 항구였다고도 한다.'), X('kadalanRJ', '저는 뱃사람이라 바다 냄새로 압니다. 저 집, 밥 짓는 냄새가 나는데요.'), G('밥하는 사람은 뒷문으로 보내라. 활 든 사람만 상대한다.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-2', 'cavalry-1')], X('salaiRJ', '백 명을 가르쳤다. 오늘 배운 대로 하는 놈이 하나라도 있으면 좋겠구나!')],
    [7, [weaken(0.84, 'salaiRJ', 'shipRJ')], T(null, '왕은 마두라에 궁궐을 지었다. 그 무게에 땅이 흔들렸다고 한다.'), X('shipRJ', '물이 빠졌다! 배가 모래에 앉았어! 누가 달 보고 있으랬지!')],
  ],
});
