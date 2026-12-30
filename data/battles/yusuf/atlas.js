import { D, DESERT, FOUR, G, H, Q, X, come, fight, startle, weaken } from './kit.js';

// 1056~1070년. 수스에서 페스까지

// 1056년. 유수프가 선봉을 맡았다고 처음 이름이 나오는 싸움
export const sus = fight('붉은 흙벽 타루단트', 'sus', `
  ..f.......f..
  .cccccccccc..
  .c........c..
  .c........c..
  .c........c..
  .ccccc.cccc..
  .............
  ..f.......f..
  .............
  f...........f
  .............`, {
  region: 'arid',
  me: [['yusuf', 6, 9], ['abubakrYU', 5, 9], ['wassuYU', 7, 9]],
  foe: [['tarudantYU', 5, 2, 2, 'hold'], ['susYU', 3, 6, 1], ['spear', 6, 5, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 4, 3], ['infantry', 7, 3], ['cavalry', 11, 5], ['infantry', 9, 6], ['cavalry', 1, 7]],
  size: [4, 5], spots: [[4, 9], [8, 9], [5, 10], [7, 10]], choose: DESERT,
  win: 'susYU tarudantYU',
  turns: [
    [1, [], Q(null, '아부 바크르는 사촌 유수프를 선봉에 세우고 수스 땅으로 들어가 마사와 타루단트를 쳤다.'), X('wassuYU', '모래만 보다가 저 벽을 보니 눈이 시립니다. 온통 붉은 흙입니다.'), G('선봉은 먼저 가는 사람이다. 구경은 문을 지나서 하자.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('susYU', '사막 놈들은 말보다 낙타가 익숙하다. 옆을 찔러라!')],
    [7, [weaken(0.84, 'tarudantYU', 'susYU')], X('abubakrYU', '유수프, 네가 먼저 들어가라. 선봉이 문밖에서 뭘 하나.')],
  ],
});

// 1062년 끝 무렵. 페스로 가는 길에서 만난 부족 연합
export const madyuna = fight('메디우나로 가는 길', 'zenata', `
  .ccccc.cccc..
  .c........c..
  .c........c..
  .ccccc.cccc..
  .............
  ..f.......f..
  .............
  ....f........
  .........f...
  .............
  .f...........
  .............`, {
  region: 'mediterranean',
  name: '부족 연합',
  me: [['yusuf', 6, 10], ['izemYU', 5, 10]],
  foe: [['madyunaYU', 6, 3, 2, 'hold'], ['zwaghaYU', 6, 6, 1], ['infantry', 3, 6], ['infantry', 9, 6], ['cavalry', 1, 5], ['cavalry', 11, 5], ['spear', 5, 5, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['horsearcher', 11, 7]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: FOUR,
  win: 'zwaghaYU madyunaYU',
  turns: [
    [1, [], Q(null, '페스로 가던 길에 자우아가와 라마야, 루아타, 세드라타, 메디우나를 비롯한 여러 부족이 길을 막고 싸움을 걸었다.'), X('izemYU', '전하, 북을 처음으로 싸움터에서 칩니다. 세게요, 살살이요?'), G('저들이 우리가 몇인지 세지 못할 만큼만.')],
    [4, [startle('zenata'), come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('zwaghaYU', '저 소리는 뭐냐? 말들이 겁을 먹잖아! 고삐를 짧게 잡아라!')],
    [7, [weaken(0.84, 'madyunaYU', 'zwaghaYU')], Q(null, '진 부족들은 메디우나로 달아났다. 유수프가 그 뒤를 따라붙었다.')],
  ],
});

// 1063년. 와누딘 집안이 다스리던 산기슭 도시
export const sefrou = fight('세프루의 물길', 'zenata', `
  mm..f....f.mm
  m.cccccccc..m
  ..c......c...
  ..c......c...
  ..c......c...
  ..ccc.cccc...
  .............
  rrrrr..rrrrrr
  .............
  ..f.......f..
  .............`, {
  region: 'mediterranean',
  name: '세프루',
  me: [['yusuf', 6, 9], ['yubaYU', 5, 9]],
  foe: [['wanudinYU', 5, 2, 2, 'hold'], ['sefrouYU', 5, 5, 1], ['archer', 4, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['spear', 5, 3], ['infantry', 6, 3], ['infantry', 4, 6], ['infantry', 7, 6], ['cavalry', 10, 6], ['cavalry', 1, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: FOUR,
  win: 'sefrouYU wanudinYU',
  turns: [
    [1, [], Q(null, '유수프는 페스 앞에서 며칠을 묵다가 성문 밖의 총독 베카르를 붙잡아 죽이고, 곧바로 세프루로 갔다.'), X('yubaYU', '물길이 성벽 밑으로 들어갑니다. 저 물이 페스까지 가나 봅니다.'), G('물 마시러 온 게 아니다. 여울 가운데만 밟아라.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-2', 'infantry-3')], X('sefrouYU', '문은 하나뿐이다. 하나면 지킬 수 있다!')],
    [7, [weaken(0.84, 'wanudinYU', 'sefrouYU')], X('wanudinYU', '사막 사람은 밭도 과수원도 없지. 그러니 남의 것이 얼마나 오래 걸려 자랐는지 모른다.')],
  ],
});

// 1063년. 페스를 처음 얻은 날
export const fez = fight('벽이 둘인 도시', 'zenata', `
  .............
  .ccccc.ccccc.
  .c....s....c.
  .c....s....c.
  .c....r....c.
  .c....s....c.
  .cc.cccc.ccc.
  .............
  ..f.......f..
  .............
  f...........f
  .............`, {
  region: 'mediterranean',
  name: '페스',
  me: [['yusuf', 6, 10], ['harunYU', 5, 10]],
  foe: [['fezYU', 3, 3, 2, 'hold'], ['millYU', 8, 6, 1], ['spear', 3, 6, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 3, 5], ['infantry', 8, 4], ['infantry', 9, 3], ['cavalry', 1, 8], ['cavalry', 11, 8], ['spear', 6, 7]],
  size: [5, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: FOUR,
  win: 'millYU fezYU',
  turns: [
    [1, [], Q(null, '세프루에서 곧장 돌아온 유수프는 페스를 에워싸고 처음으로 그 도시를 얻었다. 히즈라력 455년, 곧 1063년의 일이다.'), D(null, '이븐 할둔은 유수프가 앞서 페스 둘레의 요새는 싸워 얻었지만 세프루에서 돌아온 뒤에는 칼을 쓰지 않고 입성했다고 적었다. 첫 포위의 교전은 두 시기의 상황을 합친 각색이다.'), X('harunYU', '강 하나를 사이에 두고 도시가 둘입니다. 벽도 둘, 시장도 둘, 싸움도 늘 둘이었답니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-2')], X('millYU', '물방아를 멈춰라! 저놈들 발소리가 안 들린다!')],
    [7, [weaken(0.84, 'fezYU', 'millYU')], X('fezYU', '강 건너편에 사람을 보내라. 뭐? 저쪽이 우리를 안 돕는다고?')],
  ],
});

// 1063~1064년. 아홉 해 동안 이어진 파자즈의 포위
export const fazaz = fight('파자즈의 바위 성', 'zenata', `
  mmf.......fmm
  m.cccccccc..m
  m.c......c..m
  ..c......c...
  ..cccc.ccc...
  mm...f....mmm
  mmm......mmmm
  ....f....f...
  .............
  .f.........f.
  .............`, {
  region: 'highland',
  name: '파자즈',
  me: [['yusuf', 6, 9], ['mudrikYU', 5, 9]],
  foe: [['mahdiYU', 5, 2, 2, 'hold'], ['rockYU', 6, 4, 1], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['spear', 6, 3], ['infantry', 5, 5], ['infantry', 7, 5], ['infantry', 2, 7], ['spear', 10, 7]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: FOUR,
  win: 'rockYU mahdiYU',
  turns: [
    [1, [], H(null, '파자즈의 성은 마흐디 이븐 투알라가 아버지에게 물려받아 지키고 있었다.'), D(null, '이븐 할둔은 이 포위를 유수프가 마그레브에서 맨 먼저 한 일로 적고, 『루드 알키르타스』는 페스를 얻은 뒤의 일로 적었다.'), X('mudrikYU', '벽이 높은 게 아니라 산이 높습니다. 밥도 저 위에서 지어 먹고 있군요. 냄새가 납니다.')],
    [4, [come('infantry-3', 'spear-2')], X('rockYU', '돌은 얼마든지 있다. 굴려라, 산이 다 닳을 때까지!')],
    [7, [weaken(0.84, 'mahdiYU', 'rockYU')], X('mahdiYU', '여기 양식은 몇 해 치가 있다. 젊은이, 자네 군대는 며칠 치가 있나?'), G('젊은이라 불린 지 오래됐소. 나는 기다리는 건 잘하오.')],
  ],
});

// 1064년. 와디 사피르의 패전 뒤에 간 산골
export const merasen = fight('메라센의 산골', 'ghomara', `
  mmmf.....fmmm
  mm.........mm
  m..f.....f..m
  .....f.......
  ..f......f...
  m...........m
  mm..f...f..mm
  .............
  ...f.....f...
  .............
  .............`, {
  region: 'mediterranean',
  name: '메라센',
  me: [['yusuf', 6, 9], ['jadaliYU', 5, 9]],
  foe: [['yalaYU', 6, 1, 2, 'hold'], ['merasenYU', 5, 4, 1], ['archer', 3, 2], ['archer', 9, 2], ['infantry', 4, 5], ['infantry', 8, 5], ['spear', 6, 3, 0, 'guard'], ['cavalry', 2, 4], ['cavalry', 10, 4], ['infantry', 6, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: FOUR,
  win: 'merasenYU yalaYU',
  turns: [
    [1, [], Q(null, '히즈라력 456년에 유수프는 바위 성의 포위를 남에게 맡기고 베니 메라센으로 갔다. 그 우두머리는 야알라 이븐 유수프였다.'), X('jadaliYU', '강가에서 잃은 기병이 절반입니다. 남은 말도 다리를 접니다.'), G('그래서 산으로 간다. 산에서는 말이 많다고 자랑할 수 없다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'archer-1', 'archer-2')], X('merasenYU', '나무 뒤에서 쏴라! 얼굴을 가린 놈들이다, 눈만 보고 쏴라!')],
    [7, [weaken(0.84, 'yalaYU', 'merasenYU')], X('yalaYU', '이름이 유수프의 아들인데 유수프에게 지는구나. 아버지가 웃으시겠다.')],
  ],
});

// 1067~1068년. 구마라와 리프
export const ghomara = fight('구름에 덮인 구마라', 'ghomara', `
  sssssssssssss
  ...s....s....
  f.....f.....f
  mmm.......mmm
  mm..f...f..mm
  m...........m
  ....f....f...
  .f.........f.
  ......f......
  .............
  .............`, {
  region: 'mediterranean',
  name: '구마라',
  me: [['yusuf', 6, 9], ['tamuraYU', 5, 9]],
  foe: [['ghomaraYU', 6, 2, 2, 'hold'], ['cedarYU', 6, 5, 1], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 4, 4], ['archer', 8, 4], ['infantry', 3, 6], ['infantry', 10, 6], ['infantry', 1, 5], ['infantry', 11, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: FOUR,
  win: 'cedarYU ghomaraYU',
  turns: [
    [1, [], Q(null, '히즈라력 460년에 그는 구마라 땅과 탕헤르까지 이어진 리프의 산들을 모두 아래 두었다.'), X('tamuraYU', '구름 속으로 들어가면 서로 안 보여요. 옆 사람 옷자락을 잡으세요. 놓치면 노래라도 부르시고요.'), G('노래는 이젬이 하겠지. 다들 귀는 막지 마라.')],
    [4, [come('infantry-3', 'infantry-4', 'archer-1', 'archer-2')], X('cedarYU', '밑동을 베어 넘겨라! 이 산은 우리 편이다!')],
    [7, [weaken(0.84, 'ghomaraYU', 'cedarYU')], X('ghomaraYU', '페스의 왕들도, 코르도바의 군대도 여기까지 왔다가 갔다. 너희라고 오래 있겠느냐?')],
  ],
});

// 1070년 3월. 페스를 두 번째로 얻은 싸움
export const fez2 = fight('다시 페스 앞에서', 'zenata', `
  .cccccccccccc.
  .c.....s....c.
  .c.....s....c.
  .c.....r....c.
  .c.....r....c.
  .c.....s....c.
  .ccc.cccc.ccc.
  ..............
  .f..........f.
  ..............
  ....f....f....
  ..............`, {
  region: 'mediterranean',
  name: '페스',
  me: [['yusuf', 7, 10], ['masufiYU', 6, 10]],
  foe: [['qasimYU', 10, 3, 2, 'hold'], ['wallYU', 4, 6, 1], ['spear', 9, 6, 1, 'guard'], ['archer', 3, 5, 0, 'guard'], ['archer', 5, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 4, 4], ['infantry', 9, 4], ['cavalry', 1, 7], ['cavalry', 12, 7], ['infantry', 6, 7]],
  size: [5, 6], spots: [[5, 10], [8, 10], [10, 10], [6, 11], [8, 11]], choose: FOUR,
  win: 'wallYU qasimYU',
  turns: [
    [1, [], Q(null, '히즈라력 462년, 유수프는 온 군대를 이끌고 페스로 갔다. 엄한 포위 끝에 무기의 힘으로 성에 들어갔다.'), D(null, '사피르강에서 무라비트를 이긴 카심이 이때도 성안에 있었는지는 전하지 않는다. 여기서는 각색으로 그를 세웠다.'), X('masufiYU', '강변에서 죽은 제 부하들 이름을 창 자루에 새겨 왔습니다. 자루가 모자랐습니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('wallYU', '저 북소리를 듣지 마라! 귀를 막고 벽만 봐라!')],
    [7, [weaken(0.84, 'qasimYU', 'wallYU')], X('qasimYU', '강가에서는 내가 이겼다. 한 번 이기면 끝인 줄 알았는데, 당신들은 셈이 다르군.')],
  ],
});
