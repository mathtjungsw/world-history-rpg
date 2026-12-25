import { C, G, GUARD, R, S, SOUTH, T, U, X, come, fight, startle, weaken } from './kit.js';

// 980년 11월 임인일, 와교관 동쪽. 에워싸인 관문의 장수 장사가 뚫고 나왔다.
export const waqiaoEast = fight('와교관의 동쪽 다리', 'dasong', `
  mm..........mm
  .........ccccc
  ..f......c...c
  ..............
  rrrrrr.....c.c
  rrrrrr...ccc.c
  ..............
  ....f.........
  ..............
  .f.......f....
  ..............`, {
  me: [['xiuge', 4, 8]],
  foe: [['zhangshiSong', 10, 3, 2], ['infantry', 8, 3], ['infantry', 9, 3], ['spear', 7, 4], ['spear', 8, 6], ['cavalry', 7, 3], ['cavalry', 9, 6], ['cavalry', 6, 2], ['archer', 10, 2, 0, 'hold'], ['archer', 11, 3, 0, 'hold'], ['infantry', 7, 6]],
  size: [6, 8], spots: [[3, 8], [5, 8], [4, 7], [5, 7], [3, 7], [4, 9], [5, 9]], choose: SOUTH,
  win: 'zhangshiSong',
  turns: [
    [1, [], S(null, '황제가 몸소 와교관을 에워쌌다. 송나라 구원군이 이르자 지키던 장수 장사가 에워싼 것을 뚫고 나왔다. 황제가 몸소 싸움을 살폈다.'), X('zhangshiSong', '바깥에 우리 북소리가 들린다. 문을 열어라! 안과 밖에서 함께 치면 된다!')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-3')], G('나온 문이 열려 있다. 저 장수는 돌아갈 길을 남겨 두었다. 그 길부터 막아라.')],
    [7, [weaken(0.84, 'zhangshiSong')], S(null, '휴가가 장사를 베자 남은 무리가 물러나 성으로 달아났다.')],
  ],
});

// 무신일. 물 남쪽에 진을 친 송나라 군사를 건너가 쳤다. 황제가 검은 갑옷과 흰 말을 내렸다.
export const waqiaoWater = fight('검은 갑옷 흰 말', 'dasong', `
  .............
  ...f.....f...
  .............
  .............
  rrr.rrrr.rrrr
  rrr.rrrr.rrrr
  .............
  .............
  ....f...f....
  .............
  m...........m`, {
  me: [['xiuge', 6, 2]],
  foe: [['yuanjizhong', 6, 8, 2], ['jingsiSong', 9, 7, 1], ['infantry', 4, 6], ['infantry', 8, 6], ['spear', 3, 7], ['spear', 7, 7], ['archer', 5, 7], ['archer', 6, 7], ['cavalry', 2, 8], ['cavalry', 10, 8], ['infantry', 5, 6]],
  size: [6, 8], spots: [[4, 2], [5, 2], [7, 2], [8, 2], [5, 3], [6, 3], [7, 3]], choose: SOUTH,
  win: 'yuanjizhong',
  turns: [
    [1, [], S(null, '송나라 군대가 물 남쪽에 진을 쳤다. 황제는 휴가의 말과 갑옷만 누런빛이라 적이 알아볼까 염려하여 검은 갑옷과 흰 말을 내려 바꾸게 했다.'), G('폐하, 이래서는 더 잘 보이지 않겠습니까? …좋습니다. 잘 보이라고 주신 것으로 알겠습니다.')],
    [4, [come('jingsiSong', 'cavalry-1', 'cavalry-2')], X('jingsiSong', '흰 말이 물을 건넌다! 저자를 겨누어라! …겨누라니까, 왜 벌써 이쪽 언덕이냐!')],
    [7, [startle('dasong'), weaken(0.84, 'yuanjizhong')], S(null, '휴가가 날랜 기병을 이끌고 물을 건너 쳐서 깨뜨렸다.')],
  ],
});

// 막주까지 쫓았다. 송나라 쪽 기록에는 형사가 밤에 에워싼 것을 뚫고 막주로 달아났다고 한다.
export const mozhouChase = fight('막주로 가는 길', 'dasong', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  ......f......
  .............
  ...f.....f...
  .............`, {
  build: 'stockade', me: [['xiuge', 6, 10]],
  foe: [['jingsiSong', 6, 5, 2], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 6, 4], ['spear', 4, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 9, 6], ['cavalry', 3, 6], ['infantry', 8, 4], ['archer', 6, 3]],
  size: [6, 8], spots: [[5, 10], [7, 10], [4, 10], [8, 10], [5, 9], [6, 9], [7, 9]], choose: SOUTH,
  win: 'jingsiSong',
  turns: [
    [1, [], S(null, '막주까지 쫓았다. 쓰러진 이가 길에 가득했고, 화살통의 화살이 모두 바닥났다.'), R('형사')(null, '형사의 군사는 밤에 서로를 잃었다. 한밤중에 에워싼 적을 뚫고 막주성 아래에 진을 쳤다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('jingsiSong', '도끼 든 사람 백 명만 따라와라! 저 망루를 찍어 넘기고 들어간다!')],
    [7, [weaken(0.84, 'jingsiSong')], G('화살이 떨어졌으면 저쪽 것을 주워 써라. 저 사람들이 오늘 우리에게 참 많이 보내 주었다.')],
  ],
});

// 기유일. 송나라 군사가 다시 왔다. 양쪽 기록이 서로 이겼다고 적었다.
export const mozhouAgain = fight('다시 온 군대', 'dasong', `
  ....f....f...
  .............
  ..f.......f..
  .............
  .....f.......
  .............
  ........f....
  .............
  ..f.......f..
  .............
  .............`, {
  me: [['xiuge', 6, 9]],
  foe: [['cuiyanjin', 6, 1, 2], ['mozhouRelief', 4, 3, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 6, 3], ['spear', 3, 4], ['spear', 9, 4], ['archer', 5, 2], ['archer', 7, 2], ['cavalry', 1, 3], ['cavalry', 11, 3], ['horsearcher', 8, 2]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: SOUTH,
  win: 'cuiyanjin mozhouRelief',
  turns: [
    [1, [], T(null, '송나라 군사가 다시 왔다. 쳐서 거의 다 무찔렀다.'), C(null, '관남에서 거란 만여 명을 깨뜨리고 삼천여 명을 베었다고 아뢰었다.'), G('같은 날 같은 들판인데 이긴 사람이 둘이구나. 그럼 우리는 우리 몫을 하자.')],
    [4, [come('mozhouRelief', 'cavalry-1', 'cavalry-2', 'horsearcher-1')], X('mozhouRelief', '어제 진 사람들의 말을 듣지 마라! 어제는 어제다!')],
    [8, [weaken(0.84, 'cuiyanjin', 'mozhouRelief')], S(null, '장수 여럿을 사로잡아 바쳤다.')],
  ],
});

// 983년 정월. 송나라가 하북에 성을 쌓자 이루지 못하게 하라는 조서가 내렸다.
export const wallBuilders = fight('쌓다 만 성', 'dasong', `
  mm.........mm
  ....c.c.c....
  ...c.....c...
  .............
  ...c.....c...
  ....c...c....
  .............
  ..f.......f..
  .............
  .....f.......
  .............`, {
  build: 'stockade', me: [['xiuge', 6, 9]],
  foe: [['wallCaptain', 6, 2, 2, 'guard'], ['infantry', 5, 5], ['infantry', 7, 5], ['infantry', 6, 4], ['spear', 4, 4], ['spear', 8, 4], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 10, 5], ['cavalry', 2, 5], ['spear', 6, 5]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: GUARD,
  win: 'wallCaptain', bonus: 11,
  turns: [
    [1, [], U(null, '탁주자사 안길이 송나라가 하북에 성을 쌓는다고 아뢰니, 유수 우월 휴가에게 조서를 내려 흔들어 이루지 못하게 했다.'), G('일꾼은 건드리지 마라. 삽을 든 사람은 삽을 놓으면 집에 간다. 창을 든 사람만 상대한다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('wallCaptain', '흙은 아직 젖었고 나무는 아직 안 왔는데 거란이 먼저 왔구나! 수레를 세워 담으로 삼아라!')],
    [8, [weaken(0.84, 'wallCaptain')], U(null, '이월에는 송나라가 변경에 군량을 많이 모은다는 소식이 와, 휴가에게 엄하게 대비하라 했다.')],
  ],
});
