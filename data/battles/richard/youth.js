import { DUKE, G, N, X, come, fight, startle, weaken } from './kit.js';

// 1174년부터 1179년까지. 열여섯 살 공작이 아키텐의 성을 하나씩 얻는다. 노게이트의 『사자심왕 리처드』 1장을 따른다.
const LORDS = { archer: '성벽의 쇠뇌병' };

// 1174년 5월. 생트. 아버지 헨리 2세에게 밀려났다.
export const saintes = fight('생트에서 아버지와', 'plantagenet', `
  ff..........f
  f............
  ...cc....f...
  ...c.........
  ...c.....f...
  ...c.........
  ...cc........
  .........f...
  f............
  fff.......rrr`, {
  me: [['richard', 4, 4]],
  foe: [['henry2', 11, 4, 4, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['infantry', 9, 5], ['spear', 9, 2], ['archer', 10, 7], ['infantry', 11, 6, 0, 'hold']],
  name: '헨리 2세',
  size: [3, 4], spots: [[4, 3], [4, 5], [3, 4], [5, 4]], choose: DUKE,
  win: { hold: 7 },
  turns: [
    [1, [], N(null, '1174년 5월, 아버지에게 맞선 형제들의 난. 열여섯 살 리처드는 성령 강림절 무렵 기사들을 모아 생트를 차지했다.'), X('henry2', '저 성에 내 아들이 있다고? 푸아티에의 충성스러운 기사들을 모아라. 오늘 안에 간다.')],
    [3, [come('infantry-1', 'archer-1')], G('richard')('적이 많다. 성벽에 기대 서로 등을 지켜 줘. 성 칸에 서면 덜 다치고 조금씩 회복한다.')],
    [6, [], N(null, '늙은 왕은 번개처럼 와서 도시를 되찾았다. 리처드는 샤랑트강을 따라 빠져나가야 했다.')],
  ],
});

// 1175년 여름. 아쟁 땅의 카스티용. 두 달 가까이 버텼다.
export const castillon = fight('카스티용의 두 달', 'aquitaine', `
  .....ff...mmm
  ..f......cccm
  .........c.cm
  ........cc.cc
  ............c
  ........cc.cc
  .........c.cm
  ..f......cccm
  .....ff...mmm`, {
  me: [['richard', 2, 4]],
  foe: [['arnaldBonville', 10, 4, 3, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 5], ['infantry', 10, 3, 0, 'hold']],
  names: LORDS,
  size: [3, 4], spots: [[2, 3], [2, 5], [1, 4], [3, 4]], choose: DUKE,
  win: 'arnaldBonville',
  turns: [
    [1, [], N(null, '1175년 한여름, 보느빌의 아르날드가 아쟁 땅 카스티용에 틀어박혀 성을 내놓지 않았다. 자연과 사람의 솜씨가 함께 지킨 성이었다.'), G('richard')('성문 앞은 좁다. 밖에 나온 기사부터 꺾고 한 사람씩 들어간다.')],
    [5, [come('infantry-1')], N(null, '공작의 투석기 앞에서도 성은 두 달 가까이 버텼다.')],
    [8, [weaken(0.88, 'spear-1', 'archer-1', 'archer-2')], N(null, '마침내 성이 떨어졌다. 안에 있던 기사 서른 명은 리처드가 제 손에 붙들어 두었다.')],
  ],
});

// 1176년 봄. 바르브지외. 리처드가 잉글랜드에 간 사이 주교와 군대의 우두머리가 이겼다.
export const barbezieux = fight('바르브지외의 주교', 'aquitaine', `
  fff......ff
  f.........f
  ...........
  ....ff.....
  ...........
  .......f...
  ...........
  ...ff......
  f.........f
  ff......fff`, {
  me: [['chabot', 2, 4], ['johnPoitiers', 1, 5]],
  foe: [['vulgrin', 9, 4, 3, 'hold'], ['brabantCaptain', 7, 4, 1], ['infantry', 6, 2], ['infantry', 6, 6], ['infantry', 7, 7], ['spear', 7, 3], ['archer', 8, 6], ['cavalry', 9, 2, 0, 'hold']],
  names: { infantry: '브라방송', spear: '브라방송 창병' },
  size: [4, 5], spots: [[2, 3], [2, 6], [1, 3], [1, 4], [2, 5]], choose: 'bertinP mauleonR chauvigny blondelN poitouBowman',
  win: 'vulgrin',
  turns: [
    [1, [], N(null, '1176년 봄, 리처드가 잉글랜드에 건너간 사이 앙굴렘의 불그랭이 품팔이 군대 브라방송을 앞세워 푸아투로 밀고 들어왔다.'), N('johnPoitiers', '내게 맡겨진 사람들을 원수의 손에서 건져 내겠소.'), G('chabot')('주교님은 뒤에서 다친 사람을 돌봐 주십시오. 품팔이꾼은 돈 주는 사람이 쓰러지면 흩어집니다.')],
    [4, [come('cavalry-1')]],
    [6, [startle('aquitaine')], N(null, '적이 훨씬 많았지만 바르브지외 곁에서 완전히 무너졌다.')],
  ],
});

// 1176년 5월 말. 생메그랭과 부트빌 사이의 들판
export const bouteville = fight('부트빌 앞 들판', 'aquitaine', `
  ..f......f...
  .............
  f.....rr....f
  .....rr......
  .............
  .....rr......
  ......rr.....
  f......r....f
  .............
  ...f......f..`, {
  me: [['richard', 2, 4], ['chabot', 2, 5]],
  foe: [['brabantCaptain', 10, 4, 3, 'hold'], ['infantry', 7, 4], ['infantry', 8, 3], ['spear', 8, 5], ['spear', 9, 6], ['cavalry', 9, 1], ['cavalry', 9, 8], ['archer', 9, 4]],
  names: { infantry: '브라방송', spear: '브라방송 창병' },
  size: [4, 5], spots: [[2, 3], [1, 4], [1, 5], [3, 4], [2, 6]], choose: DUKE,
  win: 'brabantCaptain',
  turns: [
    [1, [], N(null, '돌아온 리처드가 품삯을 주자 둘레의 기사들이 구름처럼 모여들었다. 5월 23일이 지나 생메그랭과 부트빌 사이에서 품팔이 군대와 만났다.'), G('richard')('개울이 가운데를 가른다. 다리목에 먼저 닿는 쪽이 이겨.')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [7, [weaken(0.88, 'brabantCaptain', 'spear-1')], N(null, '들판에서 줄을 맞추어 싸운 첫 승리였다. 공작은 멈추지 않고 리모주 땅으로 말 머리를 돌렸다.')],
  ],
});

// 1176년 6월. 엑스 성. 기사 마흔 명이 지켰다.
export const aixe = fight('엑스 성의 기사 마흔', 'aquitaine', `
  fff....rrrr
  f......r...
  .......r.cc
  ...f...r.cc
  ...........
  .......r.cc
  ...f...r.cc
  f......r...
  ff.....rrrr`, {
  me: [['richard', 2, 4]],
  foe: [['aixeCaptain', 9, 4, 3, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['cavalry', 8, 3, 0, 'hold'], ['cavalry', 8, 5, 0, 'hold'], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard']],
  names: LORDS,
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [3, 4], [1, 3]], choose: DUKE,
  win: 'aixeCaptain',
  turns: [
    [1, [], N(null, '리모주의 에마르도 공작이 없는 틈에 평화를 깨뜨렸다. 리처드는 먼저 비엔강 가에 있는 그의 성 엑스를 에워쌌다. 기사 마흔 명이 지키고 있었다.'), G('richard')('다리는 하나뿐이다. 쇠뇌병이 닿지 않는 길 가운데로 들어간다.')],
    [4, [come('cavalry-3')]],
    [7, [weaken(0.88, 'aixeCaptain')], X('richard', '문을 열면 말과 갑옷은 돌려주지. 싸울 만큼 싸웠다.')],
  ],
});

// 1176년 6월. 리모주. 며칠 만에 도시와 성벽을 모두 얻었다.
export const limogesWalls = fight('리모주의 성벽', 'aquitaine', `
  ..f....cccccc
  .......c....c
  ......cc.cc.c
  .......c.cc..
  .........cc..
  .......c.....
  ......cc.cc.c
  .......c....c
  ..f....cccccc`, {
  me: [['richard', 2, 4], ['chabot', 2, 3]],
  foe: [['aimarLimoges', 11, 4, 3, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['infantry', 8, 6, 0, 'hold'], ['cavalry', 5, 2], ['cavalry', 5, 6], ['cavalry', 11, 3, 0, 'hold']],
  names: { ...LORDS, infantry: '리모주 민병' },
  size: [4, 5], spots: [[2, 5], [1, 4], [3, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'aimarLimoges',
  turns: [
    [1, [], N(null, '공작이 리모주로 나아갔다. 네 해 전 성 발레리의 반지를 끼고 공작이 되었던 바로 그 도시다.'), X('aimarLimoges', '반지를 끼워 준 것도 리모주요. 빼는 것도 우리가 하겠소.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [startle('aquitaine')], N(null, '며칠 만에 도시와 성벽이 모두 그의 것이 되었다. 들판의 싸움부터 여기까지 한 달이 걸렸을 뿐이다.')],
  ],
});

// 1176년 여름. 샤랑트의 샤토뇌프. 형 젊은 헨리와 함께 두 주
export const chateauneuf = fight('형과 함께한 샤토뇌프', 'aquitaine', `
  ff...rr......
  f....rr..cccc
  .....rr..c..c
  .....rr.cc..c
  ............c
  .....rr.cc..c
  .....rr..c..c
  f....rr..cccc
  ff...rr......`, {
  me: [['richard', 2, 4], ['youngHenry', 2, 3]],
  foe: [['chateauneufCaptain', 11, 4, 3, 'hold'], ['spear', 7, 4], ['infantry', 8, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 10, 5, 0, 'hold'], ['spear', 7, 3]],
  names: LORDS,
  size: [4, 5], spots: [[2, 5], [1, 4], [3, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'chateauneufCaptain',
  turns: [
    [1, [], N(null, '한여름이 지나 형인 젊은 왕 헨리가 푸아티에로 왔다. 두 형제는 함께 앙굴렘 남서쪽 샤토뇌프로 나아갔다.'), X('youngHenry', '성이라, 지루하군. 마상 시합처럼 밖으로 나와 싸우면 좋을 텐데.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [weaken(0.88, 'chateauneufCaptain', 'infantry-1')], N(null, '두 주 만에 성이 떨어졌다. 그러나 젊은 왕은 “더는 동생과 있지 않겠다”며 나쁜 꾐을 따라 떠나 버렸다.')],
  ],
});

// 1176년 여름. 물리뇌프. 홀로 남아 열흘
export const moulineuf = fight('물리뇌프의 열흘', 'aquitaine', `
  mm....f.....
  m.......cccc
  ........c..c
  ..f.....c..c
  ........cc.c
  ............
  ..f.....cc.c
  ........c..c
  m.......cccc
  mm....f.....`, {
  me: [['richard', 1, 5]],
  foe: [['moulineufCaptain', 10, 4, 3, 'hold'], ['spear', 8, 5, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 7], ['infantry', 10, 5, 0, 'hold'], ['cavalry', 3, 1]],
  names: LORDS,
  size: [4, 5], spots: [[1, 4], [1, 6], [2, 5], [2, 4], [2, 6]], choose: DUKE,
  win: 'moulineufCaptain',
  turns: [
    [1, [], N(null, '형의 군사가 빠져나가자 리처드는 앙굴렘에서 조금 물러나 불그랭의 다른 성 물리뇌프를 노렸다.'), G('richard')('군사가 줄었으니 흩어지지 마. 뒤에서 기사가 하나 돌아온다.')],
    [5, [come('infantry-1')], X('richard', '형이 있든 없든 여기는 내 땅이야.')],
    [8, [weaken(0.88, 'spear-1', 'moulineufCaptain')], N(null, '열흘 만에 물리뇌프를 얻자 그는 곧장 앙굴렘으로 돌아섰다.')],
  ],
});

// 1176년 늦여름. 앙굴렘. 엿새 만에 다섯 영주가 항복했다.
export const angouleme = fight('앙굴렘의 엿새', 'aquitaine', `
  ...f...mccccccc
  .......mc.....c
  ......mcc.c.c.c
  ........c.....c
  ..............c
  ........c.....c
  ......mcc.c.c.c
  .......mc.....c
  ...f...mccccccc`, {
  me: [['richard', 2, 4], ['chabot', 2, 5]],
  foe: [['taillefer', 13, 4, 4, 'hold'], ['vulgrin', 9, 4, 1, 'hold'], ['aimarLimoges', 6, 4, 1], ['ventadour', 11, 3, 0, 'hold'], ['chabanais', 11, 5, 0, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5]],
  names: LORDS,
  size: [5, 6], spots: [[2, 3], [1, 4], [3, 4], [1, 5], [1, 3], [2, 6]], choose: DUKE,
  win: 'taillefer vulgrin',
  turns: [
    [1, [], N(null, '앙굴렘의 성벽 안에는 늙은 백작 기욤 타유페르와 아들 불그랭만이 아니라 리모주의 에마르, 방타두르와 샤바네의 자작까지 모여 있었다.'), G('chabot')('한 자리에 다 모였습니다. 찾아다니는 수고를 덜었군요.')],
    [5, [come('ventadour', 'chabanais', 'vulgrin')], X('taillefer', '스무 살도 안 된 아이가 문을 두드리는데 우리 다섯이 숨어 있단 말이냐!')],
    [9, [startle('aquitaine')], N(null, '엿새 만에 백작은 자기 몸과 도시, 성 여섯 채를 모두 내놓았다. 리처드는 그들을 바다 건너 아버지에게 보내 무릎 꿇게 했다.')],
  ],
});

// 1177년 1월. 닥스
export const dax = fight('겨울의 닥스', 'aquitaine', `
  f......rrr...
  ......rr..ccc
  .........cc.c
  ......r..c..c
  .....rr.....c
  .....r...c..c
  .....r...cc.c
  ..f..rr...ccc
  f.....rrr....`, {
  me: [['richard', 2, 4]],
  foe: [['daxViscount', 11, 4, 3, 'hold'], ['spear', 9, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 7, 2], ['infantry', 7, 3], ['cavalry', 4, 2], ['cavalry', 11, 3, 0, 'hold']],
  names: { ...LORDS, infantry: '가스코뉴 보병' },
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'daxViscount',
  turns: [
    [1, [], N(null, '보르도에서 성탄절을 보낸 공작이 가스코뉴로 내려갔다. 닥스의 자작이 비고르 백작의 도움으로 문을 걸어 잠그고 있었다.'), G('richard')('북쪽의 여울이 비어 있어. 강물 속에서는 약해지니 단숨에 건너자.')],
    [5, [come('cavalry-2')]],
    [8, [weaken(0.88, 'daxViscount')], N(null, '온천의 도시 닥스가 다시 공작의 것이 되었다.')],
  ],
});

// 1177년 1월. 바욘. 에르날드 베르트랑
export const bayonneGate = fight('바욘의 자작', 'aquitaine', `
  sss...f......
  ss.......rrr.
  s..cccc..r...
  ...c..c..r...
  ...c.........
  ...c..c..r...
  s..cccc..r...
  ss.......rrr.
  sss...f......`, {
  me: [['richard', 11, 4]],
  foe: [['bayonneBertrand', 4, 4, 3, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 7, 4], ['cavalry', 5, 1], ['cavalry', 5, 7]],
  names: { ...LORDS, infantry: '바스크 보병' },
  size: [4, 5], spots: [[11, 3], [11, 5], [12, 4], [12, 3], [12, 5]], choose: DUKE,
  win: 'bayonneBertrand',
  turns: [
    [1, [], N(null, '닥스를 되찾자마자 공작은 바다 가까운 바욘으로 갔다. 자작 에르날드 베르트랑이 성을 지키고 있었다.'), X('bayonneBertrand', '여기는 바다와 산이 만나는 곳이오. 푸아투 사람의 말은 통하지 않소.')],
    [5, [come('spear-1')]],
    [8, [weaken(0.88, 'bayonneBertrand')], N(null, '바욘도 곧 떨어졌다. 앞에는 이제 피레네의 산뿐이었다.')],
  ],
});

// 1177년 1월 말. 생피에르드시즈. 하루 만에 얻어 헐고 순례자의 길을 열었다.
export const cize = fight('에스파냐의 문', 'aquitaine', `
  mmm.....mmmm
  mm...f...mmm
  m.........cm
  m....m...ccc
  .........c.c
  ...........c
  m....m...ccc
  m.........cm
  mm..f....mmm
  mmm.....mmmm`, {
  theme: 'snow',
  me: [['richard', 1, 5]],
  foe: [['cizeRobber', 10, 5, 3, 'hold'], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 7, 2], ['archer', 7, 7], ['spear', 9, 5, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['cavalry', 4, 2]],
  names: { infantry: '바스크 산사람', archer: '나바라 활잡이', cavalry: '길목의 도적' },
  size: [4, 5], spots: [[1, 4], [2, 5], [2, 4], [2, 6], [0, 5]], choose: DUKE,
  win: 'cizeRobber',
  bonus: 9,
  turns: [
    [1, [], N(null, '공작은 “에스파냐의 문”이라 불리는 피레네 기슭 생피에르드시즈까지 올라갔다. 산티아고로 가는 순례자들이 이 길목에서 털리곤 했다.'), G('richard')('순례자의 지갑으로 지은 성이다. 해가 지기 전에 끝낸다.')],
    [4, [come('spear-1')]],
    [7, [startle('aquitaine')], N(null, '하루 만에 성을 얻어 헐어 버리고, 바스크와 나바라 사람에게 평화를 지키겠다는 맹세를 받았다. 순례자를 터는 나쁜 관습도 없앴다.')],
  ],
});

// 1178년 말. 다시 닥스. 시민들이 비고르 백작을 붙들고 있다가 넘겨주었다.
export const daxAgain = fight('닥스가 붙잡은 백작', 'aquitaine', `
  ff......ccccc
  f.......c...c
  ...f...cc...c
  .......c..c.c
  ............c
  .......c..c.c
  ...f...cc...c
  f.......c...c
  ff......ccccc`, {
  me: [['richard', 2, 4]],
  foe: [['centolBigorre', 11, 4, 4, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 5, 2], ['cavalry', 5, 6], ['cavalry', 5, 4], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold']],
  names: { ...LORDS, cavalry: '비고르 기사' },
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'centolBigorre',
  turns: [
    [1, [], N(null, '두 해가 지나 닥스가 또 흔들렸다. 이번에는 비고르의 백작 상튈이 성안에 있었다.'), G('richard')('성안 사람들의 눈치가 이상하다. 백작을 반기지 않는 모양이야.')],
    [6, [weaken(0.85, 'centolBigorre', 'infantry-1', 'infantry-2')], N(null, '시민들이 백작을 붙잡아 가두고 공작에게 넘겨주려 했다.')],
    [9, [], N(null, '아라곤의 왕이 보증을 서고, 백작이 성 두 채를 내놓은 뒤에야 풀려났다.')],
  ],
});

// 1179년 초. 퐁
export const pons = fight('랑코뉴의 퐁 성', 'aquitaine', `
  ..f...rr.....
  .....rr..cccc
  .........c..c
  .....r..cc..c
  .....r......c
  .....r..cc..c
  .........c..c
  .....rr..cccc
  ..f...rr.....`, {
  me: [['richard', 2, 4]],
  foe: [['ponsCaptain', 11, 4, 4, 'hold'], ['spear', 8, 4, 0, 'guard'], ['spear', 7, 2], ['spear', 7, 6], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['cavalry', 4, 1], ['cavalry', 4, 7], ['infantry', 10, 4, 0, 'hold']],
  names: LORDS,
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1179년, 랑코뉴의 조프루아가 남은 반란자들을 이끌었다. 리처드는 생트에서 성탄절을 보내고 그의 성 퐁을 에워쌌다.'), X('ponsCaptain', '주인께서는 벌써 떠나셨소. 여기서 봄까지 기다리시오.')],
    [5, [come('infantry-1', 'spear-1')], G('richard')('쉽게 떨어질 성이 아니다. 적이 나올 때마다 받아쳐 기운을 빼라.')],
    [8, [], N(null, '부활절이 가까워도 성은 떨어지지 않았다. 리처드는 군사 일부에게 에워싸는 일을 맡기고 다른 성으로 떠났다.')],
  ],
});

// 1179년 4월. 리슈몽. 사흘
export const richemont = fight('리슈몽의 사흘', 'aquitaine', `
  fff.....mmm
  f......ccc.
  ......cc.c.
  .........c.
  ......cc.c.
  f......ccc.
  ff......mmm`, {
  me: [['richard', 1, 3]],
  foe: [['richemontCaptain', 8, 3, 3, 'hold'], ['spear', 6, 3, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['cavalry', 4, 2], ['cavalry', 4, 4], ['infantry', 8, 2, 0, 'hold']],
  names: LORDS,
  size: [4, 5], spots: [[1, 2], [1, 4], [2, 3], [0, 3], [0, 2]], choose: DUKE,
  win: 'richemontCaptain',
  bonus: 9,
  turns: [
    [1, [], N(null, '부활절이 지나자 공작은 코냐크 곁의 리슈몽을 쳤다. 봄과 함께 군사들의 걸음도 빨라졌다.'), G('richard')('큰 성을 보기 전에 둘레의 작은 성부터 지운다.')],
    [4, [come('infantry-1')]],
    [6, [startle('aquitaine')], N(null, '리슈몽은 사흘 만에 떨어져 헐렸다.')],
  ],
});

// 1179년 4월 말. 장사크와 마르시야크, 구르빌, 오빌
export const genzac = fight('네 성을 한 달에', 'aquitaine', `
  ..ccc....f....
  ..c.c........f
  .....f....ccc.
  ..........c.c.
  ..............
  f.............
  ....f....ccc..
  .ccc.....c.c..
  .c.c.........f
  .....f...f....`, {
  me: [['richard', 6, 4]],
  foe: [['genzacCaptain', 11, 4, 3, 'hold'], ['spear', 3, 1, 0, 'hold'], ['archer', 3, 0, 0, 'guard'], ['spear', 2, 8, 0, 'hold'], ['archer', 2, 7, 0, 'guard'], ['spear', 10, 7, 0, 'hold'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 11, 3, 0, 'hold'], ['archer', 11, 2, 0, 'guard'], ['cavalry', 1, 4]],
  names: LORDS,
  size: [5, 6], spots: [[6, 3], [6, 5], [7, 4], [5, 4], [5, 5], [7, 5]], choose: DUKE,
  win: 'rout',
  turns: [
    [1, [], N(null, '장사크와 마르시야크, 구르빌과 오빌. 랑코뉴의 조프루아를 돕던 성들이 차례로 공작의 앞에 섰다.'), G('richard')('네 성이 서로 돕지 못하게 가운데로 들어왔다. 나뉘어 하나씩 맡아.')],
    [4, [come('cavalry-1', 'spear-1')]],
    [7, [come('spear-2', 'spear-3'), weaken(0.9, 'genzacCaptain')], N(null, '네 성은 모두 떨어져 땅과 같은 높이가 되었다. 남은 것은 아무도 치려고도 하지 않던 성, 타유부르였다.')],
  ],
});

// 1179년 5월 8일 무렵. 타유부르. 세 겹 해자와 세 겹 성벽. 안의 군사가 들이치자 되쫓아 함께 문을 넘었다.
export const taillebourgSortie = fight('타유부르의 출격', 'aquitaine', `
  ..f....rcrcrcmm
  .......rcrcrccm
  .......rcrcrccm
  ..f....rcrcrccm
  ...............
  .......rcrcrccm
  ..f....rcrcrccm
  .......rcrcrccm
  .......rcrcrcmm`, {
  me: [['richard', 2, 4], ['chabot', 2, 5]],
  foe: [['taillebourgCaptain', 12, 4, 3, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['cavalry', 5, 4], ['infantry', 6, 2], ['infantry', 6, 6], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 8, 4, 0, 'hold'], ['spear', 10, 4, 0, 'hold']],
  names: LORDS,
  size: [5, 6], spots: [[2, 3], [1, 4], [3, 4], [1, 5], [1, 3], [3, 5]], choose: DUKE,
  win: 'taillebourgCaptain',
  turns: [
    [1, [], N(null, '세 겹 해자와 세 겹 성벽, 등 뒤는 깎아지른 바위. 아무도 쳐 볼 생각을 못 한 성이었다. 공작은 포도밭을 뽑고 마을을 태우며 성문 바로 앞에 천막을 쳤다.'), X('richard', '일부러 가까이 쳤다. 용감한 기사라면 이걸 보고 못 참고 나올 거다.')],
    [2, [], N(null, '높은 뜻을 가진 기사들이 갇혀 있는 것을 부끄러워하여, 공작의 군대를 불시에 들이치자고 뜻을 모았다.'), G('richard')('무기를 들어! 물리치고, 물러나는 등을 놓치지 마라. 문이 닫히기 전에 함께 들어간다.')],
    [6, [startle('aquitaine'), weaken(0.88, 'spear-1', 'spear-2')], N(null, '말의 기운과 창, 칼, 투구, 활, 쇠뇌, 방패, 몽둥이의 값어치가 성문 앞에서 모두 시험을 받았다.')],
  ],
});

// 이틀 뒤인 5월 10일, 안쪽 성채가 항복했다.
export const taillebourgKeep = fight('성문 안으로', 'aquitaine', `
  c.cc...c..mmm
  c......c.ccmm
  cc..c....c.cm
  ....c...cc.cm
  ...........cm
  ....c...cc.cm
  cc..c....c.cm
  c......c.ccmm
  c.cc...c..mmm`, {
  me: [['richard', 1, 4], ['chabot', 1, 3]],
  foe: [['rancogne', 10, 4, 4, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 6, 1], ['infantry', 6, 7], ['cavalry', 7, 4], ['archer', 10, 3, 0, 'hold'], ['spear', 10, 5, 0, 'hold']],
  names: LORDS,
  size: [5, 6], spots: [[1, 5], [0, 4], [2, 4], [0, 3], [0, 5], [2, 3]], choose: DUKE,
  win: 'rancogne',
  turns: [
    [1, [], N(null, '뒤엉켜 달아나는 적과 함께 공작이 문 안으로 뛰어들었다. 남은 피할 곳은 안쪽 성채뿐이었다.'), G('chabot')('거리마다 적이 남아 있습니다. 골목을 하나씩 비우고 성채로 모이십시오.')],
    [5, [come('spear-2', 'archer-3')], X('rancogne', '이 성은 지어진 뒤로 떨어진 적이 없다. 없었다…….')],
    [8, [startle('aquitaine'), weaken(0.88, 'rancogne')], N(null, '이틀 뒤 5월 10일, 랑코뉴의 조프루아가 항복했다. 며칠 뒤 타유부르의 성벽은 모두 땅과 같아졌고, 다른 성들은 소식만 듣고 문을 열었다. 리처드는 스물한 살이었다.')],
  ],
});
