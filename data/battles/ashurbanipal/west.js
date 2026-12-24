import { A, B, D, G, R, X, come, fight, startle, weaken } from './kit.js';

// 갈대밭의 사자에서 만나이의 산성까지. 라삼 원통의 차례(1차~4차 원정)를 따랐다.
// 연대기는 모두 “내가 나아갔다”고 적지만, 왕이 이집트까지 직접 갔는지는 의심하는 학자가 많다.

// 즉위한 뒤 비가 많이 내려 갈대가 우거지고 사자가 불어났다.
export const reedLions = fight('갈대밭의 사자', 'lion', `
  mff....ffff
  f.....fffff
  .......ffff
  ....f...ff.
  ...........
  ....f...ff.
  .......ffff
  f.....fffff
  mff....ffff`, {
  me: [['ashurbanipal', 1, 4]],
  foe: [['blackMane', 9, 4, 3, 'hold'], ['cavalry', 6, 3], ['infantry', 6, 5], ['infantry', 8, 3, 0, 'guard'], ['cavalry', 5, 4], ['infantry', 8, 5, 0, 'guard']],
  names: { cavalry: '수사자', infantry: '암사자' },
  size: [3, 4], spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: 'nabuSharUsur shaNabushu balasiA adadShum mardukSharUsur',
  win: 'blackMane',
  turns: [
    [1, [], D(null, '비가 많이 내려 갈대가 사람이 지나지 못할 만큼 우거졌다. 그 속에서 새끼 사자들이 헤아릴 수 없이 자라났다.'), G('사자는 빠르지만 창벽은 넘지 못한다. 창을 든 사람을 앞에 세우고, 나는 수레 위에서 활을 쏘겠다.')],
    [3, [come('infantry-2')], D(null, '사자들이 우는 소리에 언덕이 울리고 들짐승이 떨었다. 목동은 밤낮으로 울고 마을은 상을 치렀다.')],
    [6, [startle('lion'), weaken(0.88, 'blackMane')], R(null, '들판에서 사나운 사자들이 나와 왕의 수레를 에워쌌다.'), X(null, '왕이 화살을 메기자 갈대밭이 조용해졌다.')],
  ],
});

// 첫 번째 원정. 타하르카의 군대와 들판에서 만났다.
export const karbanitiField = fight('카르바니티 들판', 'kush', `
  rr.........f.
  .r...........
  ..r....f.....
  .............
  ......f......
  .............
  ..r......f...
  .r...........
  rr........f..
  rrr..........`, {
  theme: 'sand',
  me: [['ashurbanipal', 2, 4], ['shaNabushu', 3, 5]],
  foe: [['kushCommander', 11, 4, 5, 'hold'], ['kushBowman', 9, 3, 3], ['infantry', 8, 2], ['infantry', 8, 6], ['spear', 7, 4], ['spear', 8, 5], ['archer', 9, 6, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['chariot', 10, 1], ['chariot', 10, 8]],
  size: [5, 7], spots: [[3, 3], [3, 4], [2, 5], [4, 5], [3, 6], [4, 3]], choose: 'nabuSharUsur mardukSharUsur nabuUshabshi balasiA adadShum aqarBel uradNanaya',
  win: 'kushCommander',
  turns: [
    [1, [], A(null, '타하르카가 멤피스를 차지했다는 소식이 니네베에 닿았다. 바닷가와 섬의 왕 스물둘이 배와 군사를 이끌고 길을 도왔다.'), G('누비아 활잡이는 눈을 맞힌다고 소문났다. 방패 든 사람이 먼저 화살을 받고, 기병은 옆으로 돌아라.')],
    [3, [come('chariot-1', 'chariot-2')], X('kushCommander', '파라오의 땅이다. 강가의 진흙에 저들의 바퀴를 묻어라!')],
    [6, [startle('kush'), weaken(0.86, 'kushCommander')], A(null, '넓은 들에서 타하르카의 군대가 무너졌다. 멤피스에서 소식을 들은 타하르카는 도시를 버리고 테베로 달아났다.')],
  ],
});

// 두 번째 원정. 타하르카의 뒤를 이은 탄타마니가 멤피스의 아시리아 군사를 에워쌌다.
export const thebesRoad = fight('테베로 가는 길', 'kush', `
  mm...rrr...cc
  m....rrr..ccc
  .....rrr..c..
  ....f........
  .............
  .............
  ....f........
  .....rrr..c..
  m....rrr..ccc
  mm...rrr...cc`, {
  theme: 'sand',
  me: [['ashurbanipal', 1, 5], ['nabuSharUsur', 2, 4]],
  foe: [['tantamani', 11, 5, 5, 'hold'], ['kushCommander', 9, 4, 3], ['kushBowman', 10, 6, 3, 'guard'], ['spear', 8, 5], ['infantry', 7, 4], ['infantry', 8, 6], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 2, 0, 'guard'], ['chariot', 9, 3], ['spear', 9, 6], ['infantry', 10, 7, 0, 'guard']],
  size: [6, 7], spots: [[1, 4], [2, 5], [1, 6], [2, 6], [3, 5], [3, 4]], choose: 'shaNabushu mardukSharUsur nabuUshabshi balasiA adadShum aqarBel uradNanaya nabuAhheEriba',
  win: 'tantamani',
  turns: [
    [1, [], A(null, '타하르카가 죽자 탄타마니가 왕좌에 앉았다. 그는 군사를 모아 멤피스에 머물던 아시리아 사람들을 에워싸고 물러날 길을 끊었다.'), G('나일강은 가운데 여울로만 건널 수 있다. 한 줄로 늘어서지 말고, 여울 앞에서 숨을 고른 뒤 함께 건너자.')],
    [4, [come('archer-1', 'infantry-3')], X('tantamani', '꿈에 뱀 두 마리를 보았다. 위아래 이집트가 다 내 것이라는 뜻이다. 한 걸음도 물러서지 마라!')],
    [7, [startle('kush'), weaken(0.84, 'tantamani', 'kushCommander')], A(null, '탄타마니는 다가오는 군대를 보고 테베를 버리고 킵키피로 달아났다.')],
  ],
});

// 세 번째 원정. 섬에 있는 티로스의 뱃길과 물길을 막았다. 공격은 티로스 쪽에서 나온 것으로 꾸몄다.
export const tyreEarthwork = fight('티로스의 흙둑', 'canaan', `
  sssssss......
  sssss....f...
  cc.........m.
  ccc.......mm.
  .............
  ccc..........
  cc........f..
  ssss.........
  ssssss....f..
  ssssssss.....`, {
  me: [['ashurbanipal', 8, 4], ['mardukSharUsur', 7, 5]],
  foe: [['tyreSally', 3, 4, 4], ['tyreRower', 3, 2, 3], ['infantry', 4, 3], ['infantry', 4, 5], ['spear', 3, 6], ['spear', 3, 3], ['archer', 2, 4], ['archer', 2, 5], ['infantry', 1, 4], ['spear', 0, 4]],
  size: [6, 7], spots: [[7, 4], [7, 3], [8, 5], [8, 3], [7, 6], [9, 4]], choose: 'shaNabushu nabuUshabshi nabuSharUsur balasiA adadShum kudurruUruk uradNanaya nabuAhheEriba',
  win: { hold: 8 },
  turns: [
    [1, [], A(null, '바다 한가운데 사는 티로스 왕 바알루가 왕의 말을 듣지 않았다. 아시리아 군대는 흙둑을 쌓고 바다와 뭍의 길을 막았다.'), G('섬을 칠 배가 넉넉지 않다. 둑만 지키면 된다. 저들이 물을 구하러 나올 때마다 여기서 막자.')],
    [3, [come('infantry-3', 'spear-3')], B(null, '섬으로 들어가는 물과 먹을 것이 아주 귀해졌다. 바닷물을 마시는 사람까지 나왔다.')],
    [6, [weaken(0.88, 'tyreSally', 'tyreRower')], X('tyreSally', '둑을 무너뜨려라! 배 한 척이라도 나가야 한다!')],
  ],
});

// 네 번째 원정. 만나이의 왕 아흐셰리가 밤에 진영을 덮쳤다. B 원통에만 나오는 싸움이다.
export const nightCamp = fight('아흐셰리의 밤길', 'mannai', `
  mmf......fmm
  mf........fm
  f..........f
  ............
  ....f..f....
  ............
  ....f..f....
  ............
  f..........f
  mf........fm
  mmf......fmm`, {
  me: [['ashurbanipal', 5, 5], ['nabuSharUsur', 6, 5]],
  foe: [['ahsheri', 10, 3, 5], ['nightRaider', 1, 7, 4], ['cavalry', 9, 2], ['cavalry', 2, 8], ['infantry', 2, 2], ['infantry', 9, 8], ['spear', 6, 10], ['archer', 3, 1], ['archer', 8, 9], ['cavalry', 10, 7]],
  size: [6, 7], spots: [[5, 4], [6, 4], [5, 6], [6, 6], [4, 5], [7, 5]], choose: 'mardukSharUsur shaNabushu nabuUshabshi balasiA uradNanaya adadShum kudurruUruk aqarBel nabuAhheEriba',
  win: 'ahsheri nightRaider',
  turns: [
    [1, [], B(null, '아흐셰리의 군사들이 밤을 틈타 살금살금 다가와 진영을 덮쳤다.'), G('횃불을 던져라! 어디서 오는지 보여야 한다. 등을 맞대고 둥글게 서서 한쪽씩 밀어내자.')],
    [3, [], X('nightRaider', '불을 끄고 말고삐부터 잘라라. 산길은 우리가 더 잘 안다!')],
    [6, [startle('mannai'), weaken(0.85, 'ahsheri', 'nightRaider')], B(null, '아시리아 군사들이 마주 싸워 물리쳤다. 세 베루 거리에 이르는 들판이 쓰러진 사람으로 덮였다.')],
  ],
});

// 만나이의 도읍 이지르투. 왕은 이미 달아나고 성만 남아 버텼다.
export const izirtuWalls = fight('이지르투의 산성', 'mannai', `
  mmmff..cccccm
  mmf....c...cm
  mf.....c...cc
  f............
  .............
  ....f........
  f............
  mf.....c...cc
  mmf....c...cm
  mmmff..cccccm`, {
  me: [['ashurbanipal', 1, 4], ['mardukSharUsur', 2, 5]],
  foe: [['raidishadi', 10, 4, 5, 'hold'], ['nightRaider', 8, 3, 3], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 6], ['cavalry', 8, 6], ['archer', 9, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'guard'], ['cavalry', 9, 6]],
  size: [6, 8], spots: [[1, 5], [2, 4], [2, 3], [3, 4], [3, 5], [2, 6], [1, 3]], choose: 'nabuSharUsur shaNabushu nabuUshabshi balasiA uradNanaya kudurruUruk nabuAhheEriba adadShum aqarBel',
  win: 'raidishadi',
  turns: [
    [1, [], B(null, '아흐셰리는 군대가 다가온다는 말을 듣고 도읍 이지르투를 버렸다. 성안 사람들은 문을 닫아걸었다.'), G('문은 가운데 하나뿐이다. 성벽 위 궁병을 책략과 화살로 먼저 흔들고, 단단한 사람부터 문으로 들어가라.')],
    [4, [come('cavalry-1', 'infantry-3')], X('raidishadi', '왕은 떠났어도 산은 남아 있다. 돌이 떨어질 때까지 버텨라!')],
    [7, [startle('mannai'), weaken(0.84, 'raidishadi')], A(null, '도읍과 크고 작은 성이 무너지고 불탔다. 열닷새를 걸어가야 하는 땅이 잿더미가 되었다.')],
  ],
});
