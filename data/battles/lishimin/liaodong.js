import { K, T, X, come, fight, startle } from './kit.js';

// 645년. 늙어 가는 황제의 고구려 원정. 고구려가 안시성을 지켜 내면서 끝난다.

// 요동성. 남풍이 불던 날
export const liaodong = fight('요동성의 남풍', 'goguryeo', `
  ff......ccccccc
  f.......c.....c
  ....f...c..c..c
  .......rcc.c..c
  ..f....rc.....c
  ..............c
  ..f....rc.....c
  .......rcc.c..c
  ....f...c..c..c
  f.......c.....c
  ff......ccccccc`, {
  bonus: 14,
  me: [['lishimin', 1, 5], ['lishiji', 3, 4], ['lidaozong', 3, 6]],
  foe: [['yodongLord', 13, 5, 6, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['spear', 8, 5, 1, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['infantry', 9, 5, 0, 'hold'], ['infantry', 9, 3], ['infantry', 9, 7], ['archer', 10, 4], ['archer', 10, 6], ['spear', 11, 5, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 6], [2, 5], [1, 4], [1, 6], [3, 5]], choose: 'zhangsunwuji jiangxingben qibiheli mawenju ashinashier xuewanche xuewanbei xuerengui qiuxinggong',
  win: 'yodongLord',
  turns: [
    [1, [], T(null, '황제가 기병 수백을 거느리고 요동성 아래에 이르러, 해자를 메우려고 흙을 지는 병사들을 보고 가장 무거운 짐을 나누어 말 위에 실었다. 따르던 신하들이 다투어 흙을 졌다.'), K(null, '성안에는 주몽의 사당이 있었다. 무당이 “주몽께서 기뻐하시니 성은 반드시 온전할 것이다”라고 했다.')],
    [4, [come('infantry-1', 'spear-4')], T(null, '남풍이 세차게 불었다. 날랜 군사를 장대 끝에 올려 서남쪽 누각을 불태우니 불길이 성안으로 번졌다.')],
    [7, [come('yodongLord', 'cavalry-1', 'cavalry-2')], T(null, '고구려 군사들은 힘껏 싸웠으나 당해 내지 못했고, 성이 떨어졌다. 죽은 사람이 만 명이 넘었다.'), X('yodongLord', '성은 넘어가도 물러설 곳은 없다. 끝까지 지켜라!')],
  ],
});

// 백암성. 성주는 항복하려 하고 장수들은 싸우려 했다.
export const baiyan = fight('백암성의 깃발', 'goguryeo', `
  mmmff....cccccc
  mmf......c....c
  mf...f...c....c
  f........cc.c.c
  ...f...........
  ...............
  ...f....rr.....
  f......rrcc.c.c
  mf...f.rrc....c
  mmf...rr.c....c
  mmmffrr..cccccc`, {
  bonus: 12,
  me: [['lishimin', 1, 5], ['lishiji', 3, 5], ['qibiheli', 3, 4]],
  foe: [['sondaeeum', 13, 5, 6, 'hold'], ['godolbal', 11, 5, 6, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 5], ['spear', 8, 4], ['spear', 8, 5], ['horsearcher', 8, 2], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['cavalry', 10, 4, 0, 'hold'], ['infantry', 12, 4, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'], ['spear', 11, 2, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 6], [2, 5], [1, 4], [1, 6], [3, 3]], choose: 'zhangsunwuji jiangxingben lidaozong mawenju ashinashier xuewanche xuewanbei xuerengui qiuxinggong',
  win: 'godolbal sondaeeum',
  turns: [
    [1, [], T(null, '오골성에서 온 구원병과 맞선 계필하력이 창에 찔렸다. 설만비가 그를 구했고, 계필하력은 상처를 묶고 다시 싸웠다.'), T(null, '이제 이세적이 백암성 남서쪽을 치고 황제가 북서쪽에 나왔다.')],
    [3, [come('godolbal', 'cavalry-3')], X('godolbal', '저 장수의 허리를 찌른 것이 나다! 다음은 누구냐!')],
    [6, [come('sondaeeum', 'infantry-1', 'infantry-2')], T('sondaeeum', '항복하고 싶지만 성안에 따르지 않는 자가 있습니다.'), T(null, '황제가 당나라 깃발을 주며 말했다. “정말 항복하려거든 이것을 성 위에 세워라.” 깃발이 서자 성안 사람들은 당나라 군사가 이미 올라온 줄 알고 모두 따랐다.')],
  ],
});

// 주필산. 흰옷을 입은 설인귀
export const zhubi = fight('주필산의 벼락', 'goguryeo', `
  mmmmff...ffmmm
  mmff......ffmm
  mf..........fm
  f.....f......f
  ....f....f....
  ..............
  ....f....f....
  f.....f......f
  mf..........fm
  mmff......ffmm
  mmmmff...ffmmm`, {
  bonus: 14,
  me: [['lishimin', 2, 5], ['lishiji', 4, 5], ['zhangsunwuji', 6, 8]],
  foe: [['goyeonsu', 11, 5, 7, 'hold'], ['gohyejin', 11, 3, 6, 'hold'], ['malgalChief', 11, 7, 6, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['cavalry', 8, 3], ['cavalry', 8, 7], ['horsearcher', 8, 6], ['horsearcher', 9, 2], ['archer', 9, 5], ['infantry', 9, 4, 0, 'hold'], ['spear', 10, 5, 0, 'hold'], ['cavalry', 12, 4, 0, 'hold'], ['horsearcher', 12, 6, 0, 'hold'], ['cavalry', 12, 5, 0, 'hold']],
  size: [7, 8], spots: [[3, 5], [3, 4], [3, 6], [5, 8], [2, 4], [2, 6]], choose: 'xuerengui ashinashier lidaozong qibiheli mawenju xuewanche xuewanbei jiangxingben qiuxinggong',
  win: 'goyeonsu gohyejin',
  turns: [
    [1, [], K(null, '고구려의 늙은 대로가 고연수에게 말했다. “싸우지 말고 버티며 날을 오래 끌다가 기병을 보내 양식 길을 끊는 것이 낫습니다.” 고연수는 듣지 않고 나아갔다.'), T('lishimin', '장손무기의 군대에서 먼지가 일었다. 북과 나팔을 울리고 깃발을 들어라!')],
    [4, [come('goyeonsu', 'infantry-1', 'spear-3')], T(null, '때마침 번개와 벼락이 쳤다. 용문 사람 설인귀가 남다른 옷을 입고 크게 소리치며 뛰어드니 향하는 곳마다 막을 자가 없었다.'), X('lishimin', '저 흰옷을 입은 이는 누구냐?')],
    [7, [come('gohyejin', 'malgalChief', 'cavalry-3', 'cavalry-4', 'horsearcher-3')], X('goyeonsu', '산을 등지고 다시 모여라! 군사는 아직 우리가 많다!')],
    [10, [startle('goguryeo')], T(null, '고연수와 고혜진은 다리가 끊겨 돌아갈 길을 잃고, 남은 삼만 육천여 명과 함께 항복했다.')],
  ],
});

// 안시성의 밤. 닭과 돼지 소리가 시끄러웠다.
export const ansiNight = fight('안시성의 닭 울음', 'goguryeo', `
  cccccc......ff
  c....c.......f
  c....c....f...
  c.c..cc.......
  c.............
  c........f....
  c.............
  c.c..cc.......
  c....c....f...
  c....c.......f
  cccccc......ff`, {
  bonus: 11,
  me: [['lishimin', 11, 5], ['lishiji', 9, 4]],
  foe: [['ansiCaptain', 4, 5, 6, 'hold'], ['infantry', 7, 3], ['infantry', 7, 7], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 7, 5], ['archer', 6, 3], ['archer', 6, 7], ['spear', 5, 4, 0, 'hold'], ['spear', 5, 6, 0, 'hold'], ['archer', 5, 2, 0, 'guard'], ['archer', 5, 8, 0, 'guard'], ['infantry', 3, 5, 0, 'hold']],
  size: [7, 8], spots: [[10, 4], [10, 6], [11, 4], [11, 6], [9, 6], [12, 5]], choose: 'xuerengui lidaozong ashinashier zhangsunwuji qibiheli mawenju xuewanche xuewanbei jiangxingben',
  win: 'ansiCaptain',
  turns: [
    [1, [], T('lishimin', '성을 에워싼 지 오래되어 성안의 연기가 날로 줄더니, 오늘은 닭과 돼지 소리가 몹시 시끄럽다. 틀림없이 군사를 먹이고 밤에 나와 우리를 치려는 것이다. 단단히 대비하라.')],
    [3, [], T(null, '그날 밤 고구려 군사 수백 명이 성에서 줄을 타고 내려왔다. 황제가 듣고 몸소 성 밑으로 가서 군사를 불러 급히 쳤다.'), X('ansiCaptain', '들켰다! 그래도 사다리는 태우고 간다!')],
    [6, [come('ansiCaptain', 'spear-3', 'spear-4')], T(null, '고구려 군사는 수십 명을 잃고 물러났다. 그러나 성은 조금도 흔들리지 않았다.')],
  ],
});

// 안시성의 토산. 예순 날을 쌓은 산이 무너졌고, 고구려가 그 산을 빼앗아 지켰다.
export const ansiMound = fight('안시성의 토산', 'goguryeo', `
  ccccccc......f
  c.....c.......
  c.....c..f....
  c..c..cmm.....
  c.....cmmm....
  c......mm.....
  c.....c.......
  c..c..c....f..
  c.....c.......
  c.....c......f
  ccccccc.....ff`, {
  me: [['lishimin', 12, 5], ['lidaozong', 10, 4], ['lishiji', 10, 6]],
  foe: [['ansiLord', 3, 5, 8, 'guard'], ['ansiCaptain', 5, 5, 6, 'hold'], ['spear', 7, 4, 1, 'hold'], ['spear', 8, 4, 1, 'hold'], ['archer', 7, 3], ['archer', 7, 5], ['infantry', 7, 6], ['infantry', 8, 6], ['infantry', 8, 2], ['cavalry', 7, 7], ['cavalry', 7, 1], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 8, 0, 'guard'], ['spear', 6, 5, 0, 'hold']],
  size: [7, 8], spots: [[11, 4], [11, 6], [11, 5], [12, 4], [12, 6], [10, 3]], choose: 'xuerengui ashinashier zhangsunwuji qibiheli mawenju xuewanche xuewanbei jiangxingben qiuxinggong',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '이도종이 성 동남쪽에 흙산을 쌓았다. 예순 날 동안 밤낮으로 쉬지 않고 오십만 명의 힘을 들였다. 산이 무너지며 성벽을 덮치자 성벽도 무너졌는데, 산을 지키던 부복애가 마침 자리를 비웠다.'), X('lidaozong', '제 탓입니다. 맨발로 벌을 청하겠습니다. 먼저 산을 되찾게 해 주십시오.')],
    [4, [come('ansiCaptain', 'spear-3')], T(null, '고구려 군사 수백 명이 무너진 틈으로 나와 싸워 흙산을 빼앗고, 해자를 파서 지켰다.'), X('ansiCaptain', '저들이 쌓아 준 산이다. 잘 쓰겠다!')],
    [7, [come('spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], T(null, '황제가 장수들에게 사흘을 치게 했으나 끝내 산을 되찾지 못했다.'), X('ansiLord', '석 달을 버텼다. 겨울은 우리 편이다.')],
    [9, [], K(null, '안시성의 성주는 뛰어난 사람이라 할 만한데, 역사책에 그 이름이 전하지 않으니 참으로 안타깝다.')],
  ],
});
