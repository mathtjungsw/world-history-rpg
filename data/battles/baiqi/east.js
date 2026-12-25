import { B, EAST, G, PASS, Q, S, X, by, come, fight, startle, weaken } from './kit.js';

// 기원전 276년(진본기). 위나라의 두 성.
export const twoTowns = fight('무안군이 빼앗은 두 성', 'weiguo', `
  ff....cccc...
  f.....c..c...
  ..........r..
  .........rr..
  .........rr..
  .............
  .........rr..
  .........cccc
  f........c..c
  ff.......cccc`, {
  me: [['baiqi', 1, 4]],
  foe: [['twinKeeper', 11, 8, 5, 'hold'], ['spear', 7, 2, 0, 'guard'], ['archer', 8, 1, 0, 'hold'], ['infantry', 6, 3], ['infantry', 7, 6], ['spear', 9, 8, 0, 'guard'], ['archer', 10, 7, 0, 'hold'], ['chariot', 8, 5], ['cavalry', 11, 5], ['archer', 11, 7, 0, 'hold']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [3, 4]], choose: EAST,
  win: 'twinKeeper', bonus: 10,
  turns: [
    [1, [], Q(null, '소양왕 삼십일년, 백기가 위나라를 쳐서 두 성을 빼앗았다.'), G('위쪽 성이 떨어지는 것을 아래쪽 성이 보게 하라. 그러면 두 번 싸우지 않아도 된다.')],
    [4, [come('infantry-2', 'cavalry-1')], X('twinKeeper', '무안군이 왔다고? 그럼 초나라는… 초나라가 벌써 끝났단 말이냐.')],
    [7, [startle('weiguo'), weaken(0.86, 'twinKeeper')], X('baiqi', '이름이 먼저 도착하면 싸움이 짧아진다. 좋은 일인지는 모르겠구나.')],
  ],
});

// 기원전 273년. 화양을 에워싼 조나라와 위나라 군대를 여드레 만에 달려와 쳤다.
export const huayangMarch = fight('여드레 만에 화양', 'zhaoguo', `
  ff..........ff
  f............f
  .......cccc...
  .......c..c...
  .......c..c...
  .......cccc...
  ..............
  ..............
  f............f
  ff....f.....ff`, {
  name: '연합군', names: { infantry: '위나라 보병', chariot: '위나라 전차', cavalry: '조나라 기병', horsearcher: '조나라 궁기병', spear: '위나라 창병', archer: '위나라 궁병' },
  me: [['baiqi', 1, 5], ['huyangQin', 1, 3]],
  foe: [['siegeCaptain', 11, 6, 6, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 6], ['spear', 8, 7], ['chariot', 9, 6], ['cavalry', 9, 1], ['horsearcher', 11, 2], ['archer', 10, 7, 0, 'guard'], ['archer', 11, 4, 0, 'guard'], ['cavalry', 12, 7, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 3], [2, 6]], choose: EAST,
  win: 'siegeCaptain',
  turns: [
    [1, [], B('한세가')(null, '조나라와 위나라가 화양을 치자 한나라가 진나라에 급히 알렸다. 진나라는 군사를 내어 여드레 만에 이르렀다.'), by('huyangQin')('신을 두 켤레씩 닳게 했습니다. 저들은 우리가 아직 함곡관에 있는 줄 알 겁니다.')],
    [3, [startle('zhaoguo')], X('siegeCaptain', '저 흙먼지는 한나라 구원군인가? …검은 깃발? 검은 깃발이라고?')],
    [6, [come('cavalry-2'), weaken(0.86, 'siegeCaptain')], X('baiqi', '성은 보지 마라. 성을 보고 있는 놈들의 등을 보아라.')],
  ],
});

// 망묘가 달아났다.
export const mangmaoFlight = fight('달아나는 망묘', 'weiguo', `
  mm....ff....m
  m...........m
  ....rr.......
  ....rr.......
  .............
  .............
  ........rr...
  ........rr...
  m...........m
  mm....ff...mm`, {
  me: [['baiqi', 1, 5]],
  foe: [['mangmao', 11, 4, 7, 'hold'], ['chariot', 8, 4], ['chariot', 8, 5], ['chariot', 9, 2], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 7, 8], ['infantry', 7, 1], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['cavalry', 11, 8, 0, 'hold']],
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [0, 5], [0, 4]], choose: EAST,
  win: 'mangmao',
  turns: [
    [1, [], S(null, '소양왕 삼십사년, 백기는 위나라를 쳐서 화양을 빼앗고 망묘를 달아나게 했으며, 삼진의 장수들을 사로잡고 십삼만의 머리를 베었다.'), Q(null, '십오만의 머리를 베었다.')],
    [4, [come('cavalry-1', 'infantry-1')], X('mangmao', '나는 꾀로 이름난 사람이다. 꾀로 이길 수 없는 때를 아는 것도 꾀지. 수레를 돌려라!')],
    [7, [startle('weiguo'), weaken(0.86, 'mangmao')], X('baiqi', '십삼만이라고도 하고 십오만이라고도 적는다. 두 줄 사이에 이만 명이 있다.')],
  ],
});

// 조나라 장수 가언의 군사 이만 명을 황하에 빠뜨렸다.
export const yellowRiver = fight('황하에 빠진 이만', 'zhaoguo', `
  f.......rrrrr
  .........rrrr
  ..........rrr
  ..........rrr
  ...........rr
  ...........rr
  ..........rrr
  ..........rrr
  .........rrrr
  f.......rrrrr`, {
  me: [['baiqi', 1, 5]],
  foe: [['jiayan', 10, 5, 7, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 8, 2], ['horsearcher', 8, 8], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 7, 6], ['archer', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 10, 4, 0, 'hold']],
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [2, 3], [0, 5]], choose: EAST,
  win: 'jiayan', bonus: 9,
  turns: [
    [1, [], S(null, '조나라 장수 가언과 싸워, 그 군사 이만 명을 황하에 빠뜨렸다.'), G('저쪽은 등 뒤가 강이다. 배가 모자라 아직 반도 건너지 못했다. 이런 적이 가장 사납다. 줄을 흐트러뜨리지 마라.')],
    [4, [come('cavalry-3')], X('jiayan', '배는 셋뿐이고 사람은 이만이다. 물을 등지고 서는 법은 병서에도 없다. 그래도 서라!')],
    [7, [startle('zhaoguo'), weaken(0.86, 'jiayan')], X('baiqi', '강물이 저렇게 누런데도 붉은 것이 보인다. …그만 쏘아라.')],
  ],
});

// 기원전 264년. 형성을 비롯한 다섯 성.
export const xingWall = fight('분수 가의 형성', 'hanguo', `
  mmm....rr.ccc
  mm.....rr.c.c
  m......rr...c
  .......rr.ccc
  .............
  .............
  .......rr.ccc
  m......rr...c
  mm.....rr.c.c
  mmm....rr.ccc`, {
  me: [['baiqi', 1, 5]],
  foe: [['xingKeeper', 11, 7, 6, 'hold'], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['infantry', 6, 2], ['infantry', 6, 7], ['cavalry', 6, 4], ['chariot', 11, 5], ['infantry', 11, 2, 0, 'guard']],
  names: { archer: '한나라 쇠뇌병' },
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [0, 5], [2, 3]], choose: PASS,
  win: 'xingKeeper',
  turns: [
    [1, [], S(null, '소양왕 사십삼년, 백기는 한나라의 형성을 쳐서 다섯 성을 빼앗고 오만의 머리를 베었다.'), Q(null, '무안군 백기가 한나라를 쳐서 아홉 성을 빼앗았다.')],
    [4, [come('chariot-1')], X('xingKeeper', '아홉 해를 쉬었으면 늙어서 못 올 줄 알았건만.')],
    [7, [startle('hanguo'), weaken(0.86, 'xingKeeper')], X('baiqi', '늙기는 했소. 그래서 요즘은 뛰지 않고 걸어서 오르오.')],
  ],
});

// 기원전 263년. 남양 태항산의 길을 끊었다.
export const taihangRoad = fight('태항산의 길을 끊다', 'hanguo', `
  mmmmmmm..mmmm
  mmmm......mmm
  mmm...mm...mm
  mm...mmm....m
  ....mmmm.....
  ....mm.......
  .............
  mm....mm....m
  mmm..mmmm..mm
  mmmmmmmmmmmmm`, {
  me: [['baiqi', 1, 5]],
  foe: [['taihangKeeper', 11, 5, 6, 'hold'], ['spear', 7, 6], ['spear', 8, 5], ['archer', 9, 4, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 5, 2], ['infantry', 9, 2], ['infantry', 10, 5, 0, 'guard'], ['cavalry', 10, 6]],
  names: { archer: '한나라 쇠뇌병' },
  size: [6, 8], spots: [[0, 4], [1, 4], [0, 5], [2, 5], [1, 6], [2, 6], [0, 6]], choose: PASS,
  win: 'taihangKeeper',
  turns: [
    [1, [], S(null, '소양왕 사십사년, 백기는 남양의 태항산 길을 쳐서 끊었다.'), G('한나라는 허리가 가는 나라다. 이 고갯길이 허리띠다. 끊으면 윗도리와 아랫도리가 따로 논다.')],
    [4, [come('infantry-1', 'infantry-2')], X('taihangKeeper', '이 길이 막히면 상당의 열일곱 고을이 굶는다. 바위라도 굴려라!')],
    [7, [startle('hanguo'), weaken(0.86, 'taihangKeeper')], X('baiqi', '성을 빼앗지 않아도 이기는 싸움이 있다. 이번이 그렇다.')],
  ],
});

// 기원전 262년. 야왕이 항복하고 상당의 길이 끊겼다.
export const yewangSurrender = fight('야왕의 항복', 'hanguo', `
  mmmmmmmmmmmmm
  mmm..mm...mmm
  m............
  .......cccccc
  .......c....c
  ............c
  ............c
  .......c....c
  rrr....cccccc
  rrrrrr.......`, {
  me: [['baiqi', 1, 5]],
  foe: [['yewangKeeper', 11, 5, 6, 'hold'], ['spear', 7, 5, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['infantry', 6, 2], ['cavalry', 8, 9], ['infantry', 9, 5, 0, 'guard'], ['infantry', 9, 6, 0, 'guard'], ['chariot', 5, 5]],
  names: { archer: '한나라 쇠뇌병' },
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [0, 5], [2, 3]], choose: PASS,
  win: 'yewangKeeper', bonus: 10,
  turns: [
    [1, [], S(null, '소양왕 사십오년, 한나라의 야왕을 쳤다. 야왕이 진나라에 항복하니 상당으로 가는 길이 끊어졌다.'), G('길이 끊긴 성이다. 문을 부수기보다, 부술 수 있다는 것만 보여 주자.')],
    [4, [come('infantry-1', 'cavalry-1')], X('yewangKeeper', '신정에서는 아무 소식이 없고, 상당에서는 살려 달라는 편지만 온다…')],
    [7, [startle('hanguo'), weaken(0.84, 'yewangKeeper')], X('yewangKeeper', '문을 열겠소. 대신 성안 사람은 그대로 살게 해 주시오.'), X('baiqi', '그러지. 문이 열린 성에는 할 일이 없소.')],
  ],
});
