import { G, HAN, R, S, STEPPE, T, X, come, fight, startle, weaken } from './kit.js';

const D = R('돌궐');

// 599년 6월, 영무 밖. 수레와 녹각을 버리고 기병만으로 진을 쳤다.
export const allCavalry = fight('하늘이 내린 기병진', 'turk', `
  .............
  ..f.......f..
  .............
  .............
  .....f.......
  .............
  ........f....
  .............
  .............
  .............
  mm.........mm`, {
  theme: 'sand', me: [['yangsu', 6, 8], ['zhouluohou', 5, 7]],
  foe: [['datou', 6, 1, 2], ['datouVan', 7, 3, 2], ['horsearcher', 4, 2], ['horsearcher', 8, 2], ['cavalry', 5, 4, 1], ['cavalry', 8, 4], ['cavalry', 3, 4], ['cavalry', 10, 3], ['horsearcher', 1, 3], ['horsearcher', 11, 3], ['cavalry', 6, 3], ['horsearcher', 5, 1]],
  size: [6, 8], spots: [[4, 8], [7, 8], [5, 8], [6, 7], [7, 7], [8, 8], [4, 7]], choose: STEPPE,
  win: 'datou',
  turns: [
    [1, [], S('yangsu', '이것은 스스로를 굳게 지키는 길이지 이기는 길이 아니다. 옛 진법은 모두 버려라. 여러 군대는 기병진을 쳐라.'), S('datou', '이것은 하늘이 나에게 내린 것이다!'), S(null, '달두는 말에서 내려 하늘을 우러러 절하고, 날랜 기병 십여만을 이끌고 왔다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], T('zhouluohou', '적의 진이 아직 정돈되지 않았습니다. 치게 해 주십시오.'), T(null, '주라후가 날랜 기병을 이끌고 맞받아치고, 양소가 큰 군대로 뒤를 이었다.')],
    [8, [startle('turk'), weaken(0.82, 'datou', 'datouVan')], S(null, '달두가 크게 다쳐 달아났다. 죽고 다친 이를 헤아릴 수 없었고, 무리가 목 놓아 울며 떠났다.')],
  ],
});

// 602년, 황하 북쪽. 육십여 리를 쫓았다.
export const sixtyLi = fight('육십 리', 'turk', `
  .............
  ..f.......f..
  ....ff.......
  .............
  .........f...
  ...f.........
  .............
  .......ff....
  ..f..........
  .............
  .............`, {
  theme: 'sand', me: [['yangsu', 6, 10], ['liangmo', 5, 9]],
  foe: [['turkRear', 6, 3, 2], ['cavalry', 5, 6], ['cavalry', 7, 6], ['cavalry', 4, 4], ['cavalry', 8, 4], ['horsearcher', 3, 3], ['horsearcher', 9, 3], ['horsearcher', 1, 5], ['horsearcher', 11, 5], ['cavalry', 6, 1], ['horsearcher', 7, 2]],
  size: [6, 8], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [6, 9], [7, 9]], choose: STEPPE,
  win: { reach: [[4, 0], [5, 0], [6, 0], [7, 0], [8, 0]], to: '달아나는 무리의 꼬리' },
  turns: [
    [1, [], D(null, '아물사력 사근이 남쪽으로 건너와 계민의 남녀 육천과 가축 이십여만을 빼앗아 갔다. 양소가 양묵과 함께 가벼운 기병으로 쫓았다.'), X('liangmo', '양 떼가 앞에 있으니 저놈들은 빨리 못 갑니다. 저는 종으로 살 때 양을 몰아 봐서 압니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-3', 'horsearcher-4')], D(null, '육십여 리를 옮겨 가며 싸웠다.')],
    [8, [startle('turk')], G('해가 진다. 말에게 물을 먹이되 불은 피우지 마라. 저들은 우리가 멈춘 줄 알아야 한다.')],
  ],
});

// 그날 밤. 두 기와 항복한 돌궐 둘만 데리고 적과 나란히 걷다가 뒤의 기병을 불렀다.
export const besideEnemy = fight('나란히 걸은 밤', 'turk', `
  .............
  ...f......f..
  .............
  ......f......
  .............
  ..f..........
  .........f...
  .............
  ....f........
  .............
  .............`, {
  theme: 'night', me: [['yangsu', 6, 5]],
  foe: [['awusili', 6, 1, 2, 'guard'], ['turkRear', 9, 3, 1], ['cavalry', 4, 2], ['cavalry', 8, 2], ['cavalry', 3, 4], ['horsearcher', 5, 1], ['horsearcher', 7, 1], ['horsearcher', 10, 4], ['cavalry', 9, 5], ['horsearcher', 2, 2], ['cavalry', 4, 6]],
  size: [6, 8], spots: [[5, 9], [6, 9], [7, 9], [4, 9], [8, 9], [5, 8], [7, 8]], choose: STEPPE,
  win: 'awusili',
  turns: [
    [1, [], S(null, '밤에야 따라잡았다. 다시 싸우려다 적이 멀리 달아날까 하여 기병을 조금 늦추게 하고, 양소가 두 기와 항복한 돌궐 두 사람만 데리고 적과 나란히 걸었다. 적은 알아채지 못했다.'), G('쉿. 돌궐 말로 물어 오거든 네가 대답해라. 나는 기침만 하겠다.')],
    [3, [startle('turk')], S(null, '적이 머물 자리를 아직 정하지 못한 때를 보아 뒤의 기병을 재촉해 덮쳤다.')],
    [6, [weaken(0.84, 'awusili', 'turkRear')], D(null, '크게 깨뜨리고 사람과 가축을 모두 되찾아 계민에게 돌려주었다.')],
  ],
});

// 602년, 굴결곡. 강을 건너 돌아간 틈에 다시 온 무리를 팔십 리 쫓았다.
export const kujieValley = fight('굴결곡', 'turk', `
  mmm......mmm
  mm........mm
  m....f.....m
  m..........m
  ..f.....f...
  ............
  m....f.....m
  mm........mm
  m..........m
  mmm......mmm`, {
  theme: 'sand', me: [['yangsu', 6, 8]],
  foe: [['turkRaider', 6, 1, 2], ['cavalry', 5, 3], ['cavalry', 7, 3], ['cavalry', 3, 3], ['cavalry', 9, 3], ['horsearcher', 4, 1], ['horsearcher', 8, 1], ['horsearcher', 2, 3], ['horsearcher', 10, 4], ['cavalry', 6, 4], ['horsearcher', 5, 1]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [4, 8], [8, 8]], choose: STEPPE,
  win: 'turkRaider', bonus: 11,
  turns: [
    [1, [], D(null, '군사가 강을 건너 돌아오자 적이 다시 계민의 부락을 빼앗았다. 양소가 표기 범귀를 이끌고 굴결곡 동남쪽에서 힘껏 쳤다.'), G('돌아갔다고 여길 때가 돌아올 때다. 저들도 알고 우리도 안다. 먼저 돌아선 쪽이 이긴다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('turkRaider', '저 깃발! 강을 건넜다더니 어떻게 여기 있느냐!')],
    [7, [weaken(0.84, 'turkRaider')], D(null, '다시 깨뜨리고 팔십여 리를 쫓았다.'), S(null, '이때부터 돌궐이 멀리 달아나 사막 남쪽에는 오랑캐의 장막이 다시 없었다.')],
  ],
});

// 604년 8월, 포주. 상인의 배에 풀을 깔고 밤에 건넜다.
export const grassBoats = fight('풀을 깐 배', 'hanwang', `
  mm.ccccc...mm
  m..c...c....m
  ...c...c.....
  ...cc.cc.....
  .............
  ..f......f...
  .............
  .............
  .............
  rrr......rrrr
  rrrr....rrrrr`, {
  theme: 'night', me: [['yangsu', 6, 9]],
  foe: [['hedangui', 6, 5, 2], ['wangdanHan', 5, 1, 1, 'guard'], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 4, 5], ['spear', 8, 5], ['cavalry', 9, 4], ['cavalry', 10, 5], ['archer', 4, 2, 0, 'hold'], ['archer', 6, 2, 0, 'hold'], ['spear', 5, 3], ['cavalry', 2, 4]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [5, 8], [6, 8], [7, 8], [5, 10]], choose: HAN,
  win: 'hedangui',
  turns: [
    [1, [], T(null, '양소가 가벼운 기병 오천으로 위수 어귀에 이르러, 밤에 상인의 배 수백 척을 거두어 배 안에 풀을 많이 깔았다. 밟아도 소리가 나지 않았다. 입에 재갈을 물고 건넜다.'), G('소리 없이 내려라. 말의 입도 묶어라. 날이 밝기 전에 언덕에 서면 우리 것이다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], T(null, '새벽에 치니 흘단귀가 져서 달아났다.'), X('wangdanHan', '성에는 수만 명이 있는데… 저 기병 오천이 왜 오만으로 보이느냐.')],
    [7, [startle('hanwang'), weaken(0.84, 'hedangui')], T(null, '왕담이 두려워 성을 들어 항복했다.')],
  ],
});

// 604년 8월, 고벽. 곽산의 골짜기로 돌아 뒤를 쳤다.
export const huoshanBehind = fight('곽산의 골짜기', 'hanwang', `
  mmmmm...mmmmm
  mmm.......mmm
  mm..cc.cc..mm
  m...c...c...m
  ....c...c....
  ....cc.cc....
  ..f.......f..
  m...........m
  mm..mm.mm..mm
  mmm..m....mmm
  mmmm.....mmmm`, {
  build: 'stockade', me: [['yangsu', 6, 9], ['maitiezhang', 7, 9]],
  foe: [['zhaozikai', 6, 3, 2, 'guard'], ['gaobiCaptain', 6, 6, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 6, 5], ['spear', 4, 6], ['spear', 8, 6], ['cavalry', 2, 5], ['cavalry', 10, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['infantry', 3, 7]],
  size: [6, 8], spots: [[4, 9], [8, 9], [5, 10], [6, 10], [7, 10], [4, 10], [8, 10]], choose: HAN,
  win: 'zhaozikai',
  turns: [
    [1, [], S(null, '량이 조자개에게 십여만 명을 주어 지름길을 목책으로 끊고, 고벽에 오십 리에 걸쳐 진을 치게 했다. 양소는 여러 장수로 앞을 막게 하고, 스스로 기병을 이끌고 몰래 곽산으로 들어가 벼랑과 골짜기를 따라 나아갔다.'), X('maitiezhang', '벼랑에서 말이 웁니다. 사람도 울고 싶은데 군법이 무서워 못 웁니다.')],
    [4, [come('gaobiCaptain', 'cavalry-1', 'cavalry-2')], T(null, '곧바로 그 진영을 가리켜 북을 울리고 불을 놓으니, 북쪽 군대는 어찌할 바를 모르고 서로 짓밟았다.'), G('스물여덟 해 전에 이 고개를 보아 두었다. 그때 내가 뒤로 돌아야겠다고 했지.')],
    [8, [startle('hanwang'), weaken(0.82, 'zhaozikai', 'gaobiCaptain')], S(null, '한 번 싸워 깨뜨리니 죽고 다친 이가 수만이었다.')],
  ],
});

// 604년 8월, 청원. 진양에서 삼십 리.
export const qingyuanXiao = fight('일흔셋의 소마하', 'hanwang', `
  mm.........mm
  m....f......m
  .............
  ...f.....f...
  .............
  rrr..rrr..rrr
  .............
  .............
  ..f.......f..
  .............
  .............`, {
  me: [['yangsu', 6, 9], ['zhouluohou', 5, 9]],
  foe: [['xiaomohe', 6, 2, 3], ['wangshizong', 8, 2, 1], ['yangliang', 6, 0, 1, 'guard'], ['zhaozikai', 3, 2, 1], ['cavalry', 5, 3], ['cavalry', 7, 3], ['spear', 4, 4], ['spear', 8, 4], ['infantry', 9, 4], ['infantry', 3, 4], ['archer', 5, 1], ['archer', 7, 1]],
  size: [6, 8], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [6, 10], [7, 10], [6, 8]], choose: HAN,
  win: 'xiaomohe',
  turns: [
    [1, [], S(null, '량이 왕세종, 조자개, 소마하 들을 이끌고 십만 가까운 무리로 막아 싸웠다.'), X('zhouluohou', '저 늙은이와 나는 한 임금을 섬겼습니다. 여량에서 여든 기로 빠져나온 사람입니다. 조심하십시오.')],
    [4, [come('xiaomohe', 'cavalry-1', 'cavalry-2')], X('xiaomohe', '여량의 그 젊은 놈이 이제 수염이 하얗구나! 나는 일흔셋이다. 누가 더 늙었는지 겨루어 보자!')],
    [8, [weaken(0.82, 'xiaomohe', 'wangshizong')], S(null, '또 쳐서 깨뜨리고 소마하를 사로잡았다. 량은 물러나 진양을 지켰다.')],
  ],
});

// 604년 8월, 진양. 스물여덟 해 전에 쳤던 성을 다시 에워쌌다.
export const jinyangAgain = fight('다시 진양', 'hanwang', `
  ..ccccccccc..
  ..c.......c..
  ..c..ccc..c..
  ..c..c.c..c..
  ..c.......c..
  ..cccc.cccc..
  .............
  ..f.......f..
  .............
  .............
  mm.........mm`, {
  me: [['yangsu', 6, 9]],
  foe: [['yangliang', 6, 3, 2, 'guard'], ['wangshizong', 6, 6, 1], ['spear', 6, 5], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 4, 6], ['cavalry', 2, 6], ['cavalry', 10, 6], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['infantry', 6, 4]],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [8, 9]], choose: HAN,
  win: 'yangliang',
  turns: [
    [1, [], S(null, '양소가 군사를 나아가 에워쌌다.'), G('이 성의 동쪽 문으로 들어가신 무제께서 이천 명을 잃고 나오셨지. 오늘은 문으로 들어가지 않는다. 문이 스스로 열릴 때까지 에워싼다.')],
    [4, [come('wangshizong', 'cavalry-1', 'cavalry-2', 'infantry-3')], X('yangliang', '아버지께서 옥기린 부절이 맞지 않으면 부르심이 아니라 하셨다! 너희가 아버지를 어떻게 했느냐!')],
    [8, [weaken(0.84, 'yangliang')], S(null, '량이 궁해져 항복했다. 남은 무리가 모두 평정되었다.'), T(null, '이 일로 죽거나 옮겨진 백성이 이십여만 집이었다.')],
  ],
});
