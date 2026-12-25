import { C, G, GUARD, R, RELIEF, S, U, X, come, fight, startle, weaken } from './kit.js';

const B = R('미신');

// 986년 3월. 군사가 적어 나가 싸우지 못하고, 밤마다 두 군대 사이로 들어가 외딴 부대를 쳤다.
export const betweenCamps = fight('두 진영 사이', 'dasong', `
  f..........f
  ..cc....cc..
  ..c......c..
  ............
  .....f......
  ............
  ..f......f..
  ............
  ............
  f..........f`, {
  build: 'stockade', theme: 'night', me: [['xiuge', 6, 8]],
  foe: [['strayCaptain', 6, 3, 2], ['infantry', 5, 4], ['infantry', 7, 4], ['archer', 3, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['spear', 6, 2], ['cavalry', 9, 5], ['cavalry', 2, 5], ['infantry', 4, 3]],
  size: [4, 6], spots: [[4, 8], [5, 8], [7, 8], [5, 7], [6, 7]], choose: GUARD,
  win: 'strayCaptain', bonus: 9,
  turns: [
    [1, [], S(null, '북원과 남원, 해족의 군사가 아직 이르지 않았다. 휴가는 힘이 적어 나가 싸우지 못하고, 밤이면 가벼운 기병으로 두 군대 사이에 나가 외롭고 약한 무리를 죽여 나머지를 떨게 했다.'), G('우리는 적다. 그러니 많은 척하지 말고, 어디에나 있는 척하자.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('strayCaptain', '누구냐! 암호를… 암호가 바뀌었나? 아니, 왜 저쪽 진영에서도 말이 우느냐!')],
    [6, [startle('dasong')], S(null, '낮에는 날랜 군사로 기세를 크게 벌여, 적이 막고 지키느라 지치게 했다.')],
  ],
});

// 숲에 군사를 숨겨 식량 나르는 길을 끊었다.
export const grainAmbush = fight('숲에 숨은 군사', 'dasong', `
  ff..........ff
  fff........fff
  ff....f.....ff
  f............f
  ..............
  ..............
  f............f
  ff.....f....ff
  fff........fff
  ff..........ff`, {
  names: { infantry: '수레 끄는 군사' }, me: [['xiuge', 7, 8]],
  foe: [['grainCaptain', 10, 4, 2], ['infantry', 3, 4], ['infantry', 5, 5], ['infantry', 7, 4], ['infantry', 9, 5], ['spear', 6, 4], ['spear', 8, 5], ['archer', 4, 5], ['archer', 11, 5], ['cavalry', 12, 4], ['cavalry', 2, 5]],
  size: [6, 8], spots: [[5, 8], [6, 8], [8, 8], [5, 1], [6, 1], [7, 1], [8, 1]], choose: GUARD,
  win: 'grainCaptain', bonus: 10,
  turns: [
    [1, [], S(null, '또 숲과 풀숲에 군사를 숨겨 식량 나르는 길을 끊었다.'), U(null, '휴가가 송나라의 군량을 끊고 장수와 벼슬아치를 사로잡았으며 말과 소, 무기를 아주 많이 얻었다.'), X('grainCaptain', '이 길은 어제도 지났다. 새가 울지 않는 것 말고는 이상할 게 없는데…')],
    [3, [startle('dasong')], G('앞 수레가 저 굽은 나무를 지나거든 나가라. 맨 앞과 맨 뒤만 세우면 가운데는 저절로 선다.')],
    [6, [come('cavalry-1', 'cavalry-2'), weaken(0.86, 'grainCaptain')], C(null, '조빈이 탁주에 이르러 열흘 남짓 머물다 식량이 다하자 웅주로 물러나 군량을 기다렸다.')],
  ],
});

// 신성. 미신이 삼백 명만 데리고 버텼다.
export const mixinThree = fight('미신의 삼백 명', 'dasong', `
  mm..ccccc..mm
  ....c...c....
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .............
  .....f.f.....
  .............
  f...........f`, {
  me: [['xiuge', 6, 9]],
  foe: [['mixinSong', 6, 5, 3], ['infantry', 5, 6], ['infantry', 7, 6], ['infantry', 6, 6], ['spear', 5, 5], ['spear', 7, 5], ['archer', 5, 4], ['archer', 7, 4], ['archer', 6, 2, 0, 'hold'], ['cavalry', 3, 4], ['cavalry', 9, 4]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: GUARD,
  win: 'mixinSong',
  turns: [
    [1, [], B(null, '거란이 다시 무리를 모아 오자 송나라 군사가 조금 물러났다. 미신은 용위군 삼백 명만 데리고 적을 막았고, 적이 여러 겹 에워쌌다.'), G('송나라 책에는 우리 장수 이름이 없다더구나. 이긴 쪽도 진 쪽도 저 사람 이름만 기억하겠지. 잘 봐 두어라.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], B(null, '화살이 비처럼 쏟아졌다. 미신이 몇 사람을 쏘아 맞혔으나 부하가 많이 죽었다.'), X('mixinSong', '칼을 다오, 큰 칼로! 해가 지면 소리 지르며 나간다!')],
    [8, [weaken(0.84, 'mixinSong')], B(null, '날이 저물자 미신이 큰 칼을 들고 크게 외치며 수십 명을 죽이고, 백여 기로 에워싼 것을 뚫고 나갔다.')],
  ],
});

// 4월. 식량을 메고 다시 온 조빈의 군대를 나흘 동안 아침마다 쳤다.
export const fourDays = fight('나흘 길', 'dasong', `
  .............
  .f.........f.
  .............
  ....rrrrr....
  ....r...r....
  .............
  ....r...r....
  ....rr.rr....
  .............
  ..f.......f..
  .............`, {
  names: { infantry: '물 긷는 군사' }, me: [['xiuge', 6, 9]],
  foe: [['dujuangui', 6, 5, 2, 'guard'], ['infantry', 5, 5], ['infantry', 7, 5], ['infantry', 6, 6], ['infantry', 3, 5], ['spear', 5, 4], ['spear', 7, 4], ['spear', 6, 8], ['archer', 6, 4, 0, 'hold'], ['archer', 9, 5], ['cavalry', 10, 3], ['cavalry', 2, 3]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: GUARD,
  win: 'dujuangui',
  turns: [
    [1, [], S(null, '한 달 남짓 지나 조빈이 다시 왔다. 휴가는 가벼운 군사로 다가가, 자리에 앉아 밥 먹는 때를 엿보아 대열을 떠나 혼자 나온 자를 치고, 싸우다가는 물러났다.'), G('아침은 저들이 먹고, 우리는 저들의 아침을 먹는다.')],
    [4, [come('infantry-3', 'infantry-4', 'spear-3', 'archer-2')], S(null, '남쪽 군대는 네모난 진을 치고 양쪽에 도랑을 파며 갔다. 목이 마른데 우물이 없어 진흙물을 걸러 마셨다. 나흘 만에야 탁주에 이르렀다.')],
    [7, [weaken(0.84, 'dujuangui')], C(null, '뒷날 두언규는 군사들이 저녁밥을 먹게 두지 않고 진을 가다듬지 않아 많이 흩어지게 했다는 죄를 받았다.')],
  ],
});

// 4월 병진일. 탁주를 되찾았다. 송나라의 노빈이 성 안 사람들을 안고 물러났다.
export const zhuozhouBack = fight('되찾은 탁주', 'dasong', `
  mm.ccccccc.mm
  m..c.....c..m
  ...c.....c...
  ...cc...cc...
  .....c.c.....
  .............
  ..f.......f..
  .............
  .............
  ....f...f....
  .............`, {
  me: [['xiuge', 6, 8]],
  foe: [['lubinSong', 6, 2, 2], ['infantry', 6, 4], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 6, 3], ['spear', 5, 3], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 9, 5], ['cavalry', 3, 5], ['spear', 7, 3]],
  size: [6, 8], spots: [[4, 8], [5, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: RELIEF,
  win: 'lubinSong',
  turns: [
    [1, [], U(null, '을묘일에 휴가 등이 송나라 군대를 깨뜨리고 얻은 무기와 재물을 바쳤다. 병진일에 탁주를 되찾고 천지에 알렸다.'), C('lubinSong', '탁주는 북쪽 땅 깊숙이 있어 밖에 구원이 없고 안에 식량이 없으니 지키면 반드시 불리합니다. 이 만 명으로 진을 짜서 떠나는 것이 낫습니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-2', 'infantry-3')], C(null, '조빈이 그 말을 따라 노빈에게 성 안의 늙은이와 어린이를 안고 산을 따라 남쪽으로 가게 했다.')],
    [7, [weaken(0.84, 'lubinSong')], G('아이를 안은 사람 뒤는 쫓지 마라. 그 앞에 선 군사만 쫓아라. 안다, 어려운 말이다.')],
  ],
});

// 5월 경오일, 기구관. 큰비 속에 조빈의 군대가 무너졌다.
export const qigouRain = fight('기구관의 큰비', 'dasong', `
  mm...........mm
  m.....f......mm
  ...............
  ...............
  ..f........f...
  ...............
  .....f.........
  ...............
  rrrr..rrr..rrrr
  ...............
  ....ccc.ccc....
  ....c.....c....`, {
  me: [['xiuge', 7, 2], ['pode', 9, 2]],
  foe: [['caobinSong', 7, 9, 2], ['fuqianSong', 10, 7, 1], ['infantry', 5, 5], ['infantry', 7, 5], ['infantry', 9, 5], ['spear', 6, 6], ['spear', 8, 6], ['archer', 6, 7], ['archer', 8, 7], ['cavalry', 2, 6], ['cavalry', 12, 6], ['infantry', 7, 7]],
  size: [7, 9], spots: [[5, 2], [6, 2], [8, 2], [10, 2], [6, 1], [7, 1], [8, 1]], choose: RELIEF,
  win: 'caobinSong',
  turns: [
    [1, [], S(null, '태후의 군대가 이르렀다는 말을 듣고 조빈 등이 비를 무릅쓰고 달아났다. 태후가 날랜 군사를 더 보내 따라잡았다.'), G('비가 온다. 활줄은 품에 넣고 창을 써라. 저쪽도 활을 못 쓴다. 비는 편을 들지 않지만, 지친 쪽을 먼저 적신다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'fuqianSong')], C(null, '조빈의 군대는 대열이 다시 없었다. 기구관 북쪽에 이르러 적이 따라잡으니 송나라 군대가 크게 졌다.'), X('caobinSong', '내가 저 비보다 늦게 결정했구나. 식량을 메고 되돌아온 것이 첫째 잘못이고, 부끄러워 말하지 못한 것이 둘째다.')],
    [8, [startle('dasong'), weaken(0.84, 'caobinSong')], U(null, '거마하까지 쫓으니 물에 빠져 죽은 이를 헤아릴 수 없었다.')],
  ],
});

// 그날 밤, 거마하 나루. 이계선이 강가에서 버텼다.
export const jumaFerry = fight('거마하 나루', 'dasong', `
  .............
  ..f.......f..
  .............
  .............
  .............
  rrrrr...rrrrr
  rrrrr...rrrrr
  .............
  .............
  ...f.....f...
  .............`, {
  theme: 'night', me: [['xiuge', 6, 1]],
  foe: [['lijixuan', 6, 4, 2], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 6, 5], ['spear', 5, 6], ['spear', 7, 6], ['archer', 5, 7], ['archer', 7, 7], ['cavalry', 3, 7], ['cavalry', 9, 7], ['infantry', 6, 7]],
  size: [6, 8], spots: [[4, 1], [5, 1], [7, 1], [8, 1], [5, 2], [6, 2], [7, 2]], choose: RELIEF,
  win: 'lijixuan',
  turns: [
    [1, [], C(null, '조빈 등이 남은 군사를 거두어 밤에 거마하를 건너 역수 남쪽에 진을 쳤다. 이계선이 거마하 위에서 힘껏 싸웠다.'), X('lijixuan', '열일곱에 호랑이를 잡았다. 그때도 뒤에 사람이 있었다. 뒤에 사람이 있으면 다리가 안 떨린다!')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], C(null, '강을 건널 때 사람과 가축이 서로 밟아 죽은 이가 아주 많았다.')],
    [7, [weaken(0.84, 'lijixuan')], G('저 장수는 물러나지 않는구나. 저 사람 덕에 수천 명이 건넜다. 적이지만 이름을 물어 두어라.')],
  ],
});

// 식량 수레를 둥글게 세워 지키는 무리를 에워쌌다.
export const wagonRing = fight('둥글게 세운 수레', 'dasong', `
  .............
  .f.........f.
  .............
  ....cc.cc....
  ...c.....c...
  .............
  ...c.....c...
  ....cc.cc....
  .............
  .f.........f.
  .............`, {
  build: 'stockade', theme: 'night', names: { infantry: '수레 지키는 군사' }, me: [['xiuge', 6, 9]],
  foe: [['guoshouwen', 6, 5, 2, 'guard'], ['infantry', 5, 6], ['infantry', 7, 6], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 6, 7], ['spear', 6, 3], ['archer', 4, 5, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['spear', 3, 5], ['spear', 9, 5], ['cavalry', 6, 4]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [6, 10], [2, 5], [10, 5]], choose: RELIEF,
  win: 'guoshouwen',
  turns: [
    [1, [], S(null, '적은 힘이 다하자 식량 수레를 둥글게 세워 스스로 지켰다. 휴가가 에워쌌다.'), X('guoshouwen', '바퀴를 떼어 틈에 끼워라! 쌀자루는 안쪽에! 오늘 밤은 이 수레가 성이다!')],
    [4, [come('spear-3', 'spear-4', 'infantry-1', 'infantry-2')], G('동쪽은 비워 두어라. 다 막으면 저 수레는 정말로 성이 된다.')],
    [7, [weaken(0.84, 'guoshouwen'), startle('dasong')], S(null, '밤이 되자 조빈과 미신이 몇 기만 데리고 달아났다. 남은 무리가 모두 무너졌다.')],
  ],
});

// 사하. 밥을 짓던 수만 명이 먼지만 보고 달아났다.
export const shaheSmoke = fight('사하의 밥 짓는 연기', 'dasong', `
  .............
  ..f.......f..
  .............
  .............
  .............
  .............
  rrr..rrr..rrr
  rrr..rrr..rrr
  .............
  ....f...f....
  .............`, {
  names: { infantry: '밥 짓던 군사' }, me: [['xiuge', 6, 1]],
  foe: [['fuqianSong', 6, 8, 2], ['cuiyanjin', 9, 8, 1], ['infantry', 4, 5], ['infantry', 6, 5], ['infantry', 8, 5], ['infantry', 5, 4], ['spear', 3, 6], ['spear', 9, 6], ['archer', 5, 8], ['archer', 7, 8], ['cavalry', 2, 8], ['cavalry', 11, 8]],
  size: [6, 8], spots: [[4, 1], [5, 1], [7, 1], [8, 1], [5, 2], [6, 2], [7, 2]], choose: RELIEF,
  win: 'fuqianSong cuiyanjin',
  turns: [
    [1, [], S(null, '역주 동쪽까지 쫓았다. 송나라 군사 수만 명이 아직 사하 물가에서 밥을 짓는다는 말을 듣고 군사를 재촉해 갔다.'), X('fuqianSong', '사흘 만의 밥이다. 다 익을 때까지만, 익을 때까지만 아무도 오지 마라…')],
    [4, [startle('dasong'), come('cavalry-1', 'cavalry-2')], S(null, '송나라 군사가 먼지를 바라보고 달아나 숨다가 언덕에서 떨어져 서로 밟아 죽은 이가 절반이 넘었다. 사하의 물이 흐르지 못했다.')],
    [7, [weaken(0.84, 'fuqianSong', 'cuiyanjin')], G('…그만. 북을 멈춰라. 물소리가 안 들린다.')],
  ],
});
