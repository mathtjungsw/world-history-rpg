import { A, D, FLEET, G, SATRAP, X, YOUTH, but, come, fight, startle, weaken } from './kit.js';

// 기원전 326~314년. 왕의 방패병에서 남의 함대를 이끄는 손님까지

// 기원전 326년. 비 오는 밤에 건넌 강.
export const hydaspes = fight('히다스페스강의 코끼리', 'india', `
  ..f........f...
  ...............
  ...............
  ...............
  ..............f
  f..............
  ...............
  ...............
  ....f.....f....
  ...............
  ssss.rrrr.sssss`, {
  mine: 'macedon', us: '알렉산드로스군',
  me: [['seleukos', 7, 7], ['alexander', 10, 7]],
  foe: [['porus', 7, 1, 2, 'guard'], ['spitakesSL', 4, 2, 1], ['elephant', 6, 3], ['elephant', 8, 3], ['infantry', 5, 4], ['infantry', 9, 4], ['archer', 7, 2], ['cavalry', 12, 3], ['chariot', 2, 3]],
  size: [5, 7], spots: [[6, 7], [8, 7], [5, 7], [6, 8], [7, 8], [8, 8], [9, 8]], choose: YOUTH,
  win: 'spitakesSL porus',
  turns: [
    [1, [], A(null, '기원전 326년, 천둥 치는 밤. 셀레우코스는 왕과 같은 배로 히다스페스강을 건넜다. 뭍인 줄 알고 내린 곳은 섬이었다. 다시 물에 들어가자 보병은 가슴까지, 말은 머리만 남기고 잠겼다.'), X('alexander', '방패병은 자네 몫이다. 내가 저쪽 기병을 흔들 때까지 나서지 마라.'), G('코끼리는 옆으로 돌기 어렵다. 앞에 서지 말고 옆에서 찔러라!')],
    [3, [come('elephant-1', 'elephant-2', 'infantry-1', 'infantry-2', 'cavalry-1')], A(null, '포로스의 코끼리들이 한 줄로 밀려왔다. 이제까지의 어떤 싸움과도 달랐다. 코끼리가 돌아서는 곳마다 빽빽한 창의 줄이 무너졌다.'), X('seleukos', '물러설 때는 넓게, 쫓을 때는 바짝! 저것도 지친다. 내가 황소를 붙잡아 봐서 안다!')],
    [6, [startle('india'), weaken(0.82, 'porus', 'spitakesSL')], A(null, '지친 코끼리들이 뱃머리를 돌리지 않고 노만 거꾸로 젓는 배처럼, 앞을 본 채 가늘게 울며 뒷걸음쳤다.'), X('seleukos', '방패를 붙여라! 틈이 없으면 코끼리도 들어올 데가 없다!')],
  ],
});

// 기원전 317년. 터뜨린 물길.
export const dyke = fight('티그리스강의 낡은 둑', 'macedon', `
  ..............
  .f..........f.
  ..............
  ....f....f....
  ssss.rr.ssssss
  ssss.rr.ssssss
  ..............
  ..f........f..
  ..............
  ..............`, {
  us: '바빌로니아군', name: '에우메네스군', theme: 'sand',
  me: [['seleukos', 6, 7], ['peithonKSL', 4, 7]],
  foe: [['eumenes', 6, 0, 2, 'guard'], ['antigenesSL', 5, 2, 2], ['teutamosSL', 8, 2, 1], ['spear', 4, 2], ['spear', 7, 2], ['infantry', 3, 1], ['cavalry', 10, 2], ['archer', 6, 1]],
  size: [5, 7], spots: [[5, 7], [7, 7], [3, 7], [8, 7], [5, 8], [6, 8], [7, 8]], choose: SATRAP,
  win: { hold: 7 }, names: { spear: '은방패 부대' },
  turns: [
    [1, [], D(null, '기원전 317년, 바빌론에서 멀지 않은 티그리스강. 에우메네스와 은방패 부대가 강을 건너려 했다. 바빌로니아의 총독 셀레우코스는 알렉산드로스가 만들게 한 배를 타고 와 길을 막았다.'), D('seleukos', '왕들을 위한 일이라면 돕겠다. 그러나 마케도니아 사람들이 사형을 내린 에우메네스의 명령은 따르지 않겠다.'), G('저쪽은 은방패다. 이기려 들지 마라. 시간을 버는 게 오늘 일이다!')],
    [3, [come('spear-1', 'spear-2', 'antigenesSL')], D(null, '설득이 통하지 않자 셀레우코스의 사람들은 오래 막혀 있던 물길의 머리를 터뜨렸다. 에우메네스의 진영이 물에 잠겼다.'), X('antigenesSL', '셀레우코스! 히다스페스강에서 나란히 걷던 사람한테 물을 끼얹어?')],
    [6, [startle('macedon'), weaken(0.86, 'antigenesSL', 'teutamosSL')], D(null, '이튿날 에우메네스는 이곳 사람 하나가 가르쳐 준 대로 물을 돌려 땅을 말리기 시작했다.'), X('eumenes', '물을 끌어왔으니 물 값은 자네가 내게. 우리는 곧 건너네.')],
  ],
});

// 기원전 317년. 금 포도나무가 있는 성채.
export const susa = fight('수사 성채의 열쇠', 'macedon', `
  ccccccccccccc
  c...........c
  c...c...c...c
  c...........c
  cccc.ccc.cccc
  .............
  .f.........f.
  .............
  .............
  ..f.......f..
  .............`, {
  us: '바빌로니아군', name: '수사 수비대', theme: 'sand',
  me: [['seleukos', 6, 8]],
  foe: [['xenophilosSL', 6, 1, 2, 'hold'], ['susaGateSL', 4, 3, 1, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 3, 2, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 10, 5]],
  size: [5, 7], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: SATRAP,
  win: 'susaGateSL xenophilosSL',
  turns: [
    [1, [], D(null, '기원전 317년 여름, 수사. 안티고노스는 셀레우코스를 이 땅의 총독으로 세우고 성채의 포위를 맡긴 뒤, 불볕 속으로 에우메네스를 쫓아 떠났다.'), D(null, '금고지기 크세노필로스는 안에 든 보물도, 이야기도 내주지 않았다.'), X('seleukos', '저 안에 금으로 만든 포도나무가 있다고 한다. 포도는 못 먹는다더군. 그러니 급할 것 없다.'), G('성문 앞의 병사부터 떼어 내라. 활은 성벽에 붙으면 덜 맞는다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('susaGateSL', '왕의 보물이다! 왕이 누구인지 정해지면 그때 와라!')],
    [6, [weaken(0.84, 'xenophilosSL', 'susaGateSL')], X('xenophilosSL', '밖이 덥지 않소, 총독? 나는 안에서도 덥소. 우리 둘 다 남의 금을 지키고 있구려.')],
  ],
});

// 기원전 315년. 바다 건너 이오니아의 항구.
export const erythrai = fight('에리트라이의 하루', 'macedon', `
  ..............
  .f..........f.
  ..cccc.cccc...
  ..c.......c...
  ..c.......c...
  ..cccc.cccc...
  ..............
  .f..........f.
  ..............
  ...........f..
  ssss.....sssss`, {
  us: '이집트 함대', name: '안티고노스군',
  me: [['seleukos', 6, 8]],
  foe: [['erythraiSL', 6, 4, 2, 'guard'], ['polemaiosSL', 12, 1, 2], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['spear', 6, 6], ['infantry', 4, 6], ['cavalry', 11, 0], ['cavalry', 13, 2]],
  size: [5, 7], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: FLEET,
  win: 'erythraiSL', names: { cavalry: '구원 기병' },
  turns: [
    [1, [], D(null, '기원전 315년 무렵, 이오니아 바닷가의 에리트라이. 이제 바빌론이 없는 총독 셀레우코스는 프톨레마이오스의 배를 이끌고 이 도시를 둘러쌌다.'), X('seleukos', '땅에서만 싸운 사람이 함대장이라니. 어제는 뱃멀미하는 걸 들켰다. 못 본 걸로 해 다오.'), G('구원군이 오기 전에 성문을 열어야 한다. 배가 있는 쪽을 등지고 싸워라!')],
    [3, [come('spear-1', 'infantry-1')], X('erythraiSL', '바다에서 온 손님은 바다로 돌아가시오. 우리는 지난주에도 다른 손님을 받았소.')],
    [5, [come('polemaiosSL', 'cavalry-1', 'cavalry-2')], D(null, '안티고노스의 조카 프톨레마이오스가 구원군을 이끌고 다가온다는 소식이 왔다.'), X('polemaiosSL', '숙부께서 안부 전하라 하셨다. 돌려받지는 않으신단다!')],
  ],
});

// 기원전 315년. 키프로스의 북쪽 바닷가.
export const kyreneia = fight('키레네이아와 라페토스', 'greek', `
  mmmf.....fmmm
  mm.........mm
  ...ccc.ccc...
  ...c.....c...
  ...c.....c...
  ...ccc.ccc...
  .............
  .f.........f.
  .............
  ..f..........
  sss.....sssss`, {
  us: '이집트 함대', name: '라페토스',
  me: [['seleukos', 6, 8], ['menelaosSL', 7, 8]],
  foe: [['praxipposSL', 6, 3, 2, 'guard'], ['kyreneiaSL', 6, 6, 1], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 3, 1], ['cavalry', 10, 4], ['infantry', 9, 1]],
  size: [5, 7], spots: [[5, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9], [3, 8]], choose: FLEET,
  win: 'kyreneiaSL praxipposSL',
  turns: [
    [1, [], D(null, '키프로스의 도시들은 둘로 갈렸다. 살라미스는 프톨레마이오스 편에, 라페토스와 키레네이아와 키티온은 안티고노스 편에 섰다. 셀레우코스와 메넬라오스가 섬에 남아 싸움을 맡았다.'), X('menelaosSL', '형님이 이집트 왕 노릇 하시는 동안 나는 섬에서 고생입니다.'), G('동생들 신세가 다 그렇지. 산을 등진 도시다. 바다 쪽 문부터 두드리자!')],
    [3, [come('spear-1', 'spear-2', 'kyreneiaSL')], X('kyreneiaSL', '우리 도시는 작지만 문은 두껍습니다!')],
    [6, [startle('greek'), weaken(0.84, 'praxipposSL', 'kyreneiaSL')], X('praxipposSL', '안티고노스가 배를 보낸다고 했는데. 언제라고는 안 했지. 그걸 물어볼걸.')],
  ],
});

// 기원전 315년. 상인들의 항구.
export const kition = fight('키티온을 둘러싸다', 'carthage', `
  sssssssssssss
  ss....s....ss
  s..ccc.ccc..s
  ...c.....c...
  ...c.....c...
  ...cc.c.cc...
  .............
  ..f.......f..
  .............
  .............
  .f.........f.`, {
  us: '이집트 함대', name: '키티온',
  me: [['seleukos', 6, 9], ['menelaosSL', 5, 9]],
  foe: [['pygmalionSL', 6, 3, 2, 'hold'], ['kitionGateSL', 5, 4, 1, 'guard'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 3, 7], ['infantry', 9, 7], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10], [3, 9]], choose: FLEET,
  win: 'kitionGateSL pygmalionSL',
  turns: [
    [1, [], D(null, '아마투스의 왕에게서 볼모를 받고, 마리온의 왕은 이쪽으로 돌아섰다. 말로 되지 않은 도시는 키티온뿐이었다. 셀레우코스는 온 군대로 둘러쌌다.'), X('pygmalionSL', '장부를 보여 드릴까요? 안티고노스 쪽이 오 푼 더 쳐줍니다.'), G('장부 이야기라면 나도 지긋지긋하다. 성문 두 곳을 한꺼번에 막아라!')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('kitionGateSL', '배를 다 띄워라! 물건은 창고에, 창고 열쇠는 우물에!')],
    [6, [startle('carthage'), weaken(0.84, 'pygmalionSL', 'kitionGateSL')], X('pygmalionSL', '육 푼까지는 저도 이야기해 볼 수 있습니다만.')],
  ],
});

// 기원전 314년. 불의 신이 떨어졌다는 섬.
export const lemnos = fight('렘노스의 검은 땅', 'greek', `
  m...f....f...m
  ..............
  ..ccc.cc.ccc..
  ..c........c..
  ..c........c..
  ..ccc.cc.ccc..
  ..............
  ..f........f..
  ..............
  ..............
  sssss....sssss`, {
  us: '연합 함대', name: '렘노스',
  me: [['seleukos', 6, 8], ['aristotelesSL', 7, 8]],
  foe: [['lemnosSL', 6, 3, 2, 'guard'], ['lemnosGateSL', 8, 4, 1, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['infantry', 5, 6], ['infantry', 8, 6], ['spear', 6, 6], ['spear', 7, 6], ['cavalry', 12, 4]],
  size: [6, 8], spots: [[5, 8], [8, 8], [4, 8], [9, 8], [5, 9], [6, 9], [7, 9]], choose: FLEET,
  win: 'lemnosGateSL lemnosSL',
  turns: [
    [1, [], D(null, '아테네의 배 스무 척을 이끈 아리스토텔레스가 렘노스섬에서 셀레우코스를 불렀다. 안티고노스를 버리라고 권했지만 섬 사람들은 듣지 않았다. 둘은 도시 둘레에 도랑을 팠다.'), X('aristotelesSL', '미리 말해 두지만 철학자 아리스토텔레스는 저와 다른 사람입니다. 다들 물어봐서요.'), G('아쉽군. 알렉산드로스의 숙제를 물어보려 했는데. 도랑을 따라 나란히 밀어라!')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1')], X('lemnosSL', '어제는 이쪽, 오늘은 저쪽. 우리 포도밭은 하나뿐인데 주인은 왜 이리 많소!')],
    [6, [startle('greek'), weaken(0.84, 'lemnosSL', 'lemnosGateSL')], X('seleukos', '…저 말이 맞다. 포도밭에는 들어가지 마라. 도랑만 지켜라.')],
  ],
});
