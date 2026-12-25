import { CITY, G, RIVER, S, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 410년 5월, 석두성 앞의 말뚝. 노순의 큰 배 십여 척이 뽑으러 왔다.
export const stockadeBows = sail('석두성의 말뚝', 'wudou', `
  ssssssssssss
  ssssssssssss
  swwsssssssss
  ssssssssswws
  ssssssssssss
  ssssssssssss
  ssssssssssss
  mmssssssssmm
  mmmssssssmmm
  mmmmmmmmmmmm`, {
  name: '노순군', me: [['liuyu', 6, 7]],
  foe: [['shitouChief', 6, 1, 1], ['nuseon', 4, 2], ['nuseon', 8, 2], ['nuseon', 2, 3], ['nuseon', 10, 2], ['kwaeseon', 5, 3], ['kwaeseon', 7, 3], ['kwaeseon', 3, 1], ['kwaeseon', 9, 1], ['nuseon', 6, 0]],
  size: [6, 7], spots: [[5, 7], [7, 7], [4, 7], [8, 7], [5, 8], [6, 8], [7, 8]], choose: CITY,
  win: 'shitouChief', bonus: 10,
  turns: [
    [1, [], S(null, '십여 척의 배로 석두성의 말뚝을 뽑으러 왔다. 유유가 신노를 쏘게 하니 쏠 때마다 부서졌다. 노순은 다시 말뚝을 치지 않았다.'), G('말뚝은 우구진이 밤새 나무를 베어 박은 것이다. 한 개도 못 준다.')],
    [4, [come('nuseon-1', 'nuseon-2')], X('shitouChief', '배 높이가 열두 길이다! 저따위 말뚝은 밟고 넘어라!')],
    [7, [startle('wudou'), weaken(0.86, 'shitouChief')], S(null, '노순의 무리는 서울과 세 오 땅에서 따르는 이가 나오기를 기다렸으나 아무도 오지 않았다.')],
  ],
});

// 남당. 갑옷을 벗고 씻고 먹인 뒤에야 진을 벌였다.
export const nantangLine = fight('남당에 선 진', 'wudou', `
  rrrrrrrrrrrr
  rrr......rrr
  ............
  ..f......f..
  .....cc.....
  .....cc.....
  ............
  .f........f.
  rrrr..rrrrrr
  rrrr..rrrrrr
  ............`, {
  name: '노순군', build: 'stockade', me: [['liuyu', 5, 10], ['zhulingshi', 4, 10]],
  foe: [['nantangChief', 6, 3, 1], ['infantry', 5, 3], ['infantry', 7, 3], ['infantry', 4, 6], ['infantry', 8, 6], ['spear', 6, 6], ['spear', 3, 4], ['archer', 9, 4], ['archer', 2, 5], ['infantry', 6, 1], ['spear', 9, 2]],
  size: [7, 8], spots: [[4, 9], [5, 9], [4, 8], [5, 8], [6, 10], [3, 10], [7, 10]], choose: CITY,
  win: 'nantangChief',
  turns: [
    [1, [], S(null, '적은 남쪽 언덕에 복병을 두고 늙고 약한 이들을 배에 태워 백석으로 보냈다. 유유가 북쪽으로 간 사이 서적특이 명을 어기고 나가 싸우다 크게 졌다.'), S(null, '유유는 돌아와 군사들의 갑옷을 풀어 씻고 먹고 마시게 한 뒤에야 남당에 진을 벌였다. 서적특은 명을 어긴 죄로 베었다.')],
    [4, [come('infantry-3', 'infantry-4')], S(null, '적 수천 명이 모두 긴 칼과 창을 들고 번쩍이는 갑옷을 입고 다투어 나아왔다. 주령석의 군사는 선비 사람이 많아 긴 창을 잘 썼다. 진을 맺고 기다리니 짧은 무기로는 당하지 못했다.')],
    [7, [startle('wudou'), weaken(0.86, 'nantangChief')], X('zhulingshi', '창끝을 한 치만 낮추어라. 저들이 스스로 뛰어든다.'), G('한 사람을 베고 온 싸움이다. 이겨서 돌아가지 못하면 그 사람 볼 낯이 없다.')],
  ],
});

// 12월, 대뢰. 가벼운 배로 몰아 서쪽 언덕에 붙이고 불을 던졌다.
export const daleiFire = sail('대뢰의 서쪽 언덕', 'wudou', `
  mmmsssssssss
  mmssssssssss
  mmssssssssss
  mmmsssssssss
  mmssssssssss
  mssssssswwss
  mmssssssswss
  mmssssssssss
  mmmsssssssss
  mmmmssssssss`, {
  name: '노순군', me: [['liuyu', 8, 9]],
  foe: [['xudaofu', 5, 1, 1, 'guard'], ['nuseon', 4, 3], ['nuseon', 5, 4], ['nuseon', 7, 3], ['nuseon', 3, 5], ['nuseon', 9, 2], ['kwaeseon', 6, 5], ['kwaeseon', 8, 4], ['kwaeseon', 4, 1], ['kwaeseon', 10, 3], ['nuseon', 3, 2]],
  size: [7, 8], spots: [[7, 9], [9, 9], [7, 8], [8, 8], [9, 8], [10, 9], [6, 9], [10, 8]], choose: RIVER,
  win: 'xudaofu',
  turns: [
    [1, [], S(null, '노순과 서도복이 수만 명을 거느리고 강을 메우며 내려오니 배의 앞과 뒤가 보이지 않았다. 유유는 가볍고 날랜 배를 모두 내고 몸소 깃발과 북을 들었다.'), G('큰 배는 바람이 시키는 대로 간다. 바람이 서쪽으로 불 때까지 붙어 있어라.')],
    [4, [weaken(0.86, 'nuseon-1', 'nuseon-4', 'nuseon-6')], S(null, '만 균의 신노가 닿는 곳마다 부서졌다. 바람과 물의 힘으로 몰아붙이니 적의 배가 모두 서쪽 언덕에 붙었다. 언덕 위의 군사가 미리 갖춘 불을 던지니 연기와 불꽃이 하늘을 덮었다.')],
    [7, [startle('wudou'), weaken(0.86, 'xudaofu')], T('xudaofu', '나는 끝내 노공 때문에 일을 그르쳤다. 영웅을 위해 말을 달릴 수 있었다면 천하는 어렵지 않았을 텐데.')],
  ],
});

// 좌리. 지휘 깃대가 부러졌다.
export const zuoliStaff = sail('좌리의 부러진 깃대', 'wudou', `
  mmmmssssmmmm
  mmmssssssmmm
  mmssssssssmm
  ssssssssssss
  sssswwwsssss
  ssssssssssss
  ssssssssssss
  mmssssssssss
  mmmssssssssm
  mmmmssssssmm`, {
  name: '노순군', me: [['liuyu', 6, 9]],
  foe: [['luxunHai', 6, 1, 1, 'guard'], ['nuseon', 5, 3, 0, 'guard'], ['nuseon', 7, 3, 0, 'guard'], ['nuseon', 3, 3, 0, 'guard'], ['nuseon', 9, 3, 0, 'guard'], ['kwaeseon', 4, 4], ['kwaeseon', 8, 4], ['kwaeseon', 2, 4], ['nuseon', 5, 1], ['kwaeseon', 10, 4], ['kwaeseon', 6, 3]],
  size: [7, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [8, 9], [4, 8], [8, 8]], choose: RIVER,
  win: 'luxunHai',
  turns: [
    [1, [], S(null, '노순은 힘을 다해 좌리에 말뚝을 박아 물길을 끊었다. 싸우려는데 유유가 잡은 지휘 깃대가 부러져 깃발이 물에 가라앉았다. 모두 이상하게 여기고 두려워했다.'), S('liuyu', '예전 복주산에서도 깃대가 부러졌지. 오늘 또 그러니 적은 반드시 깨진다!')],
    [4, [come('kwaeseon-1', 'kwaeseon-2')], S(null, '말뚝을 치며 나아갔다. 노순의 군사는 죽기로 싸웠으나 막지 못했다.')],
    [7, [startle('wudou'), weaken(0.84, 'luxunHai')], S(null, '노순은 배 한 척으로 달아났다. 유유는 항복한 이들을 받아들이고, 억지로 끌려온 이들을 용서했다.'), X('luxunHai', '깃대가 부러졌는데 웃는 사람과는 바둑을 둘 수가 없군요.')],
  ],
});
