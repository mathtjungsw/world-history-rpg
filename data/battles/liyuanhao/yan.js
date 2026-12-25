import { C, EARLY, G, H, S, WAR, X, come, fight, startle, weaken } from './kit.js';

// 1039년 11월, 보안군. 머리를 풀고 구리 가면을 쓴 낮은 군관이 있었다.
export const baoanMask = fight('보안군의 구리 가면', 'dasong', `
  mmm..cccc..mm
  mm...c..c...m
  m....c..c....
  .....cc.c....
  .............
  ..f.......f..
  .............
  ......f......
  .............
  mm.........mm`, {
  me: [['liyuanhao', 6, 8], ['yeliwangrong', 4, 8]],
  foe: [['liuhuaizhong', 6, 4, 1], ['luShouqin', 6, 1, 0, 'guard'], ['diqing', 11, 3, 2, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 4, 4], ['infantry', 8, 4], ['cavalry', 10, 4, 0, 'guard'], ['cavalry', 12, 4, 0, 'guard'], ['archer', 5, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [3, 7]], choose: EARLY,
  win: 'liuhuaizhong luShouqin',
  turns: [
    [1, [], H(null, '이원호는 일찍이 금과 왕의 자리로 부족 순검 유회충을 꾀었다. 유회충은 도장을 부수고 사신을 베었다. 이원호가 노해 곧바로 보안군을 쳤다.'), X('liuhuaizhong', '네가 준 도장은 부수어 솥을 때웠다. 국이 잘 끓더구나!')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], H(null, '유회충은 나와 싸우다 죽었다.')],
    [5, [come('diqing', 'cavalry-1', 'cavalry-2')], C('적청')(null, '적청은 싸움에 나설 때면 머리를 풀고 구리 가면을 쓰고 적의 한가운데를 드나들었다. 모두 흩어질 뿐 감히 맞서는 이가 없었다.')],
    [9, [weaken(0.88, 'diqing')], G('저 가면 쓴 자는 누구냐? …낮은 군관이라고? 송나라는 사람을 쓸 줄 모르는구나. 오늘은 거둔다.')],
  ],
});

// 같은 달, 승평채. 에워싼 지 엿새 만에 물러났다.
export const chengpingSix = fight('승평채의 엿새', 'dasong', `
  mm.........mm
  m...ccccc...m
  ....c...c....
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .....f.......
  m...........m`, {
  build: 'stockade', me: [['liyuanhao', 6, 8], ['yeliwangrong', 4, 7]],
  foe: [['xuhuaide', 6, 2, 2], ['zhangjianhou', 5, 3, 1], ['cavalry', 6, 4], ['cavalry', 7, 3], ['cavalry', 5, 2], ['horsearcher', 7, 2], ['spear', 6, 5], ['infantry', 1, 1], ['infantry', 11, 1], ['cavalry', 2, 2], ['cavalry', 10, 2]],
  size: [6, 8], spots: [[5, 8], [7, 8], [8, 7], [5, 7], [6, 9], [7, 9], [3, 7]], choose: EARLY,
  win: { hold: 9 },
  turns: [
    [1, [], C('허회덕')(null, '이원호가 승평채를 에워쌌다. 허회덕은 마침 채 안에 있다가 날랜 군사 천여 명을 이끌고 포위를 뚫고 나와 싸웠다.'), G('문을 열고 나왔다. 안에 갇힌 줄 알았더니 우리가 문 앞에 갇힌 꼴이구나. 자리를 지켜라!')],
    [4, [come('infantry-1', 'infantry-2')], H(null, '이원호가 날랜 기병 하나를 진 앞에 내보내 안장에 기대어 욕하게 했다. 허회덕이 활을 당겨 한 발에 쓰러뜨렸다.')],
    [7, [], H(null, '서로 맞선 지 엿새. 환경로의 군대가 서하 땅에 들어가 후교보를 깨뜨렸다는 말이 들려왔다.'), X('yeliwangrong', '더 있으면 돌아갈 길이 막힙니다. 오늘 밤에 거두시지요.')],
  ],
});

// 1040년 정월, 금명채. 군사 십만의 우두머리 이사빈이 하룻밤에 묶였다.
export const jinmingDawn = fight('금명채의 새벽', 'dasong', `
  mmm.ccccc.mm
  mm..c...c..m
  m...c...c..m
  ....cc.cc...
  ............
  .f..cccc..f.
  ....c..c....
  ....cc.c....
  ............
  m....f.....m`, {
  build: 'stockade', theme: 'night', me: [['liyuanhao', 6, 9], ['yeliyuqi', 8, 8]],
  foe: [['lishibin', 6, 1, 1, 'guard'], ['lihuaibao', 5, 5, 1, 'guard'], ['cavalry', 3, 4], ['cavalry', 8, 4], ['cavalry', 9, 3], ['spear', 6, 4], ['spear', 6, 7, 0, 'guard'], ['infantry', 3, 7], ['infantry', 9, 6], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['horsearcher', 5, 6]],
  size: [6, 8], spots: [[4, 9], [7, 9], [5, 8], [7, 8], [4, 8], [3, 9], [8, 9]], choose: EARLY,
  win: 'lishibin lihuaibao', bonus: 13,
  turns: [
    [1, [], H(null, '이사빈은 밤새 갑옷을 입고 기다렸다. 이원호가 오지 않자 갑옷을 벗고 잤다. 이튿날 새벽 군대가 크게 들어왔다.'), G('싸울 때마다 져 준 까닭이 오늘이다. 저 안에 우리 사람이 몇이나 있느냐?')],
    [3, [startle('dasong')], H(null, '거짓으로 항복해 여러 채에 나뉘어 있던 군사들이 안에서 맞장구를 쳤다. 말을 끌어오라 하자 곁의 사람이 약한 말을 끌어다 주었다.')],
    [6, [come('lihuaibao', 'cavalry-3', 'horsearcher-1')], X('lishibin', '이 말이 아니다! 내 말은 어디 있느냐! …네 이놈들, 언제부터냐?')],
    [9, [weaken(0.84, 'lishibin', 'lihuaibao')], H(null, '이사빈과 아들 이회보를 묶어 바쳤다. 이원호는 이긴 기세로 연주성 아래에 이르렀다.')],
  ],
});

// 1040년 정월, 삼천구. 땅에 쌓인 눈이 몇 치였다.
export const sanchuanSnow = fight('삼천구의 눈', 'dasong', `
  mmm.......mmm
  mm.........mm
  ....f...f....
  .............
  rrrr..rrr..rr
  rrrr..rrr..rr
  .............
  ...f....f....
  .............
  mm.........mm`, {
  theme: 'snow', me: [['liyuanhao', 6, 1], ['yeliyuqi', 4, 1]],
  foe: [['liuping', 6, 8, 1], ['shiyuansun', 8, 8, 1], ['guozun', 5, 6, 2], ['moqizheng', 9, 6], ['huangdehe', 10, 8, 0, 'guard'], ['cavalry', 4, 6], ['cavalry', 7, 6], ['spear', 6, 7], ['spear', 10, 7], ['infantry', 3, 6], ['infantry', 8, 7], ['archer', 5, 8]],
  size: [6, 8], spots: [[5, 1], [7, 1], [8, 1], [5, 0], [6, 0], [7, 0], [9, 2]], choose: EARLY,
  win: 'guozun moqizheng',
  turns: [
    [1, [], C('유평')(null, '평지에 눈이 몇 치 쌓였다. 유평과 적이 모두 초승달 모양으로 진을 치고 마주 보았다. 이윽고 적이 물을 건너와 가로로 진을 쳤다.'), G('연주를 구하러 밤길을 달려온 군대다. 다리는 무겁고 배는 비었을 것이다. 물을 건너게 하라.')],
    [4, [come('infantry-1', 'cavalry-1', 'cavalry-2')], C('곽준')(null, '적의 날랜 장수가 곽준과 맞서겠다고 큰소리쳤다. 곽준이 쇠몽둥이를 휘둘러 그 머리를 부수니 두 군대가 모두 크게 소리쳤다.')],
    [7, [startle('dasong')], C('유평')(null, '날이 저물 무렵 관군이 스무 걸음 물러섰다. 진 뒤에 있던 황덕화가 이를 보고 부하를 이끌고 달아나자, 뭇 군사가 따라 무너졌다.')],
    [9, [weaken(0.82, 'guozun')], C('곽준')(null, '굵은 밧줄을 높이 들고 말을 막았으나 번번이 끊어 버렸다. 그래서 깊이 들어오게 놓아두고 화살을 모아 쏘았다. 말이 맞아 쓰러지자 죽었다.')],
  ],
});

// 사흘 뒤, 서남산의 일곱 울타리
export const sevenPalisades = fight('일곱 울타리의 밤', 'dasong', `
  mmmm.....mmmm
  mm..cc.cc..mm
  m...c...c...m
  ....cc.cc....
  .............
  ..cc.....cc..
  ..c.......c..
  .............
  .....f.......
  m...........m`, {
  build: 'stockade', theme: 'night', me: [['liyuanhao', 6, 9], ['yeliyuqi', 11, 4]],
  foe: [['liuping', 6, 2, 1, 'guard'], ['shiyuansun', 7, 2, 1, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 3, 6], ['infantry', 9, 6], ['infantry', 6, 5], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['archer', 3, 5, 0, 'hold'], ['cavalry', 6, 0]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [6, 8], [12, 5], [1, 4], [8, 8]], choose: EARLY,
  win: 'liuping shiyuansun',
  turns: [
    [1, [], C('유평')(null, '유평은 칼을 들고 군사를 막아 세워 천여 명을 모았다. 사흘을 옮겨 가며 싸우고, 남은 무리를 이끌어 서남산에 일곱 울타리를 세워 지켰다.'), C('유평')(null, '밤에 적이 사람을 시켜 울타리를 두드리며 대장이 어디 있느냐고 물었다. 군사들은 대답하지 않았다.')],
    [4, [], G('연주에서 온 사람인 척 편지를 들려 보내라. …죽였다고? 좋다. 그러면 큰 소리로 묻겠다.')],
    [6, [come('infantry-1', 'infantry-2', 'infantry-3')], C('유평')(null, '사경에 적이 진을 에워싸고 외쳤다. “이렇게 남은 군사로 항복하지 않고 무엇을 기다리느냐!”')],
    [9, [startle('dasong'), weaken(0.84, 'liuping', 'shiyuansun')], C('유평')(null, '날이 밝자 적의 우두머리가 채찍을 들어 기병을 부르니 산에서 네 갈래로 나와 관군을 둘로 끊었다. 유평과 석원손이 모두 붙잡혔다.')],
  ],
});

// 1040년 5월, 새문채. 금명에서 이백 리나 떨어진 외딴 채였다.
export const saimenFive = fight('새문채의 다섯 달', 'dasong', `
  mmmm.ccc.mmm
  mmm..c.c..mm
  mm...c.c...m
  m....c.cc..m
  .....c......
  ....cc.cc...
  .....r......
  ..f.rr..f...
  ....r.......
  mm..r.....mm`, {
  build: 'stockade', me: [['liyuanhao', 7, 8], ['yeliyuqi', 9, 7]],
  foe: [['gaoyande', 6, 1, 1, 'guard'], ['wangjiyuan', 6, 4, 1, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['infantry', 8, 4], ['infantry', 4, 4], ['infantry', 7, 6], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 5, 4, 0, 'hold'], ['cavalry', 2, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [6, 9], [7, 9], [8, 9], [9, 8], [10, 7]], choose: EARLY,
  win: 'gaoyande wangjiyuan',
  turns: [
    [1, [], H(null, '새문채는 연주와 멀리 떨어져 길에 인가가 없고, 굽이치는 물을 쉰일곱 번이나 건너야 했다. 채 안의 군사는 천 명이 겨우 되었는데 다섯 달을 굳게 지켰다.'), X('gaoyande', '연주의 북소리가 들릴 때까지만 버틴다. 다섯 달 전에도 그렇게 말했지.')],
    [4, [come('cavalry-1', 'infantry-1')], H(null, '부연로에 거듭 급함을 알렸으나 백여 명만 보냈다. 이원호는 이들을 모두 무찌르고, 중국이 이미 이 채를 버렸다고 외치게 했다.')],
    [8, [weaken(0.84, 'gaoyande', 'wangjiyuan')], H(null, '왕계원은 죽고 채주 고연덕은 붙잡혔다. 이긴 기세로 안원채를 에워싸, 구원하러 오는 길에 군사를 숨겨 그곳도 깨뜨렸다.')],
    [11, [], G('저 채주는 죽이지 마라. 다섯 달을 버틴 사람의 말은 저쪽에서도 믿는다. 뒤에 쓸 데가 있다.')],
  ],
});

// 1040년 9월, 삼천채. 진융군으로 가는 길의 보루들이 잇달아 무너졌다.
export const sanchuanFort = fight('삼천채와 보루 셋', 'dasong', `
  mm..cccc....m
  m...c..c.....
  ....c..c..cc.
  ....cc.c..c..
  ..........cc.
  ..f..........
  .......f.....
  cc...........
  .c....f......
  cc..........m`, {
  build: 'stockade', me: [['liyuanhao', 6, 9], ['yeliyuqi', 4, 8]],
  foe: [['yangbaoji', 5, 1, 1, 'guard'], ['liujizong', 8, 5, 1], ['liweiSong', 9, 4, 1], ['guolunSong', 11, 3, 2, 'hold'], ['spear', 6, 4], ['spear', 6, 3, 0, 'guard'], ['infantry', 5, 4], ['infantry', 0, 8, 0, 'guard'], ['cavalry', 7, 5], ['cavalry', 9, 6], ['archer', 4, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [7, 8], [8, 9], [3, 9], [9, 9]], choose: WAR,
  win: 'yangbaoji liujizong liweiSong',
  turns: [
    [1, [], H(null, '진융에서 위주까지는 성이 있어도 모두 평지였다. 이원호가 군사를 이끌고 곧바로 삼천채를 쳐 서로 도순검사 양보길을 죽였다.'), S(null, '또 진융군을 쳐서 유계종과 이위의 군사 오천을 무찔렀다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('guolunSong', '성문에 흙을 채워라! 벼슬이 낮다고 성벽까지 낮은 것은 아니다!')],
    [8, [weaken(0.86, 'yangbaoji', 'liujizong', 'liweiSong')], H(null, '간하와 간구, 조복의 세 보루를 잇달아 깨뜨렸다. 정천보의 곽륜만은 굳게 지켜 떨어지지 않았다.')],
  ],
});

// 같은 달, 사자보. 왕규의 기병 삼천이 포위를 뚫고 다시 돌아왔다.
export const ironWhip = fight('사자보의 쇠채찍', 'dasong', `
  mm.........mm
  m..f.....f..m
  .....ccc.....
  .....c.c.....
  .....c.c.....
  .............
  ..f.......f..
  .............
  ....f........
  mm.........mm`, {
  build: 'stockade', me: [['liyuanhao', 6, 8], ['yeliyuqi', 3, 5]],
  foe: [['wangguiSong', 6, 3, 2], ['cavalry', 6, 4], ['cavalry', 5, 5], ['cavalry', 7, 5], ['cavalry', 6, 1], ['cavalry', 4, 3], ['cavalry', 8, 3], ['horsearcher', 5, 1], ['horsearcher', 7, 1], ['spear', 6, 5], ['infantry', 4, 1], ['infantry', 8, 1]],
  size: [6, 8], spots: [[5, 8], [7, 8], [10, 5], [2, 5], [9, 7], [4, 7], [6, 9], [1, 4]], choose: WAR,
  win: 'wangguiSong',
  turns: [
    [1, [], C('왕규')(null, '왕규가 기병 삼천으로 와정에서 사자보에 이르니 적이 몇 겹으로 에워쌌다. 왕규가 뚫고 나가 진융성에서 군사를 더 달라 했으나, 성에서는 마른밥만 줄에 매달아 내려 주었다.'), C('왕규')('wangguiSong', '적은 수로 많은 수를 치려면 반드시 저물 때라야 한다. 우리는 적으니, 어두워질 때 치면 뜻을 이룰 것이다.')],
    [4, [come('infantry-1', 'infantry-2', 'horsearcher-1', 'horsearcher-2')], C('왕규')(null, '날랜 장수가 깃발을 들고 창을 세우고 “누가 나와 맞서겠느냐!” 하고 욕했다. 창이 오른팔을 다치게 했으나 왕규는 왼손의 쇠몽둥이로 그 머리를 부수었다. 또 한 장수도 쇠채찍으로 쳐 죽였다.')],
    [8, [weaken(0.82, 'wangguiSong')], C('왕규')(null, '왕규도 말이 화살에 맞아 돌아갔다.'), G('…저 창 두 자루를 산 위에 꽂아 두고 갔다고? 뽑지 마라. 내 군사들이 지날 때마다 보게 두어라.')],
  ],
});
