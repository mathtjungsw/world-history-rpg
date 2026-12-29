import { A, N, X, come, fight, weaken } from './kit.js';

// 1174년부터 1179년. 누르 앗딘이 죽은 뒤의 시리아, 몽기사르의 패배와 되갚음

// 홈스. 성채가 버티는 동안 알레포와 프랑크가 움직였다.
export const homs = fight('홈스의 성채', 'zengid', `
  f....ccc....f..
  .....c.cc......
  .....c..c......
  .....cc.c......
  ...............
  ..f..........f.
  ...............
  ......f........
  ...............
  f...........f..
  ff.........ff..`, {
  name: '홈스 성채', bonus: 11,
  me: [['saladin', 7, 8], ['ibnMuqaddam', 6, 8]],
  foe: [['homsCaptain', 6, 1, 4, 'guard'], ['spear', 6, 5], ['spear', 8, 5], ['archer', 6, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 7, 4], ['cavalry', 11, 3], ['cavalry', 3, 3], ['infantry', 7, 3, 0, 'hold'], ['spear', 10, 2, 0, 'hold']],
  size: [5, 6], spots: [[5, 9], [8, 9], [7, 9], [4, 8], [9, 8]], choose: 'farrukhshah isaHakkari taqi jurdik yazkush isfahani fadil buri harimi',
  win: 'homsCaptain',
  turns: [
    [1, [], A(null, '1175년, 알레포에서 내려온 살라딘은 지난겨울 시가지만 얻고 지나친 홈스로 돌아왔다. 성채가 여전히 버티고 있었다.'), X('ibnMuqaddam', '성채를 지키는 이들은 누르 앗딘의 어린 아들을 섬긴다고 합니다.'), X('saladin', '나도 그분의 종이다. 저들과 다투고 싶지 않지만, 길을 막으면 열어야 한다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('homsCaptain', '알레포에서 사람이 온다! 화살을 아껴라!')],
    [7, [come('infantry-2', 'spear-3')], A(null, '홈스 성채를 얻기 위해 살라딘의 군사들은 땅굴을 파고 화살을 퍼부었다.')],
  ],
});

// 알레포 앞의 자객. 첫 번째 칼날이었다.
export const aleppoNight = fight('알레포 앞의 자객', 'nizari', `
  ff....f....ff
  f...........f
  ...c.....c...
  .............
  .....c.c.....
  .............
  .....c.c.....
  .............
  ...c.....c...
  f...........f
  ff....f....ff`, {
  me: [['saladin', 6, 5], ['jurdik', 5, 5]],
  foe: [['fidaiChief', 6, 0, 4], ['infantry', 3, 0], ['infantry', 9, 0], ['infantry', 0, 5], ['infantry', 12, 5], ['archer', 2, 8], ['archer', 10, 8], ['infantry', 6, 10, 0, 'hold'], ['infantry', 1, 2, 0, 'hold'], ['infantry', 11, 2, 0, 'hold']],
  size: [5, 6], spots: [[7, 5], [6, 4], [6, 6], [5, 3], [7, 7]], choose: 'isaHakkari farrukhshah ibnMuqaddam taqi yazkush isfahani fadil buri harimi',
  win: { hold: 8 },
  turns: [
    [1, [], A(null, '알레포를 다스리던 구뮈시티긴이 시난에게 많은 돈을 보내 살라딘을 죽여 달라고 했다. 자객들이 진영으로 숨어들었다.'), X('jurdik', '못 보던 얼굴이 많습니다. 전하, 천막 안쪽으로 드십시오.')],
    [2, [], A(null, '이웃 성의 주인 후마르테킨이 그들을 알아보았다. “너희가 여기 웬일이냐?” 자객들은 그를 깊이 찔렀다.')],
    [4, [come('infantry-5', 'infantry-6')], X('fidaiChief', '한 사람만 닿으면 된다. 나머지는 돌아가지 않는다.')],
    [6, [come('infantry-7')], A(null, '한 자객이 살라딘에게 달려들었으나 닿기 전에 쓰러졌다. 남은 자객들은 여럿을 죽이고 모두 죽었다.')],
  ],
});

// 하마의 뿔. 화의를 거절당한 자리에서 이겼다.
export const hamaHorns = fight('하마의 뿔', 'zengid', `
  mm..f......fmm
  m...........mm
  ......f......m
  ..............
  ...f......f...
  ..............
  ...f......f...
  ..............
  ......f......m
  m...........mm
  mm..f......fmm`, {
  bonus: 12, names: { cavalry: '모술 기병' },
  me: [['saladin', 3, 5], ['farrukhshah', 4, 3], ['taqi', 4, 7]],
  foe: [['zulfandar', 9, 7, 2], ['izzMasud', 11, 5, 5, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 10, 5, 0, 'hold'], ['spear', 11, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 4], [3, 6], [1, 5]], choose: 'isaHakkari ibnMuqaddam jurdik isfahani yazkush buri fadil harimi mashtub',
  win: 'izzMasud',
  turns: [
    [1, [], A('saladin', '홈스와 하마를 돌려주겠다. 다마스쿠스만 내 손에 두고 누르 앗딘 아드님의 대리인으로 있겠다.'), A('zulfandar', '빼앗은 땅을 모두 내놓고 이집트로 돌아가라!')],
    [3, [weaken(0.9, 'zulfandar', 'cavalry-2')], A(null, '잘판다르는 싸움을 모르는 겁 많은 사람이었다. 군대는 첫 부딪침에 등을 보였다.')],
    [6, [come('izzMasud', 'infantry-1', 'cavalry-4')], A(null, '이즈 앗딘만이 물러서지 않았다.'), A('saladin', '저 사람은 가장 용감한 사람이거나, 싸움을 모르는 사람이다.')],
    [9, [], A(null, '살라딘은 포로를 돌려보내고 달아나는 이들을 쫓지 못하게 했다. 그 뒤로 기도에서 누르 앗딘 아들의 이름을 빼고 자기 이름의 돈을 찍었다.')],
  ],
});

// 탈 앗술탄. 왼쪽이 밀리자 살라딘이 직접 달렸다.
export const tellSultan = fight('탈 앗술탄', 'zengid', `
  ff...........ff
  f.....f.......f
  ..........f....
  ...............
  ....f....f.....
  ...............
  ....f....f.....
  ...............
  ..........f....
  f.....f.......f
  ff...........ff`, {
  bonus: 13,
  me: [['saladin', 3, 5], ['farrukhshah', 4, 7]],
  foe: [['sayfGhazi', 13, 5, 3, 'hold'], ['kukburi', 9, 3, 5], ['izzMasud', 12, 7, 4, 'hold'], ['cavalry', 8, 2], ['cavalry', 9, 5], ['spear', 8, 6], ['spear', 8, 8], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 11, 5, 0, 'hold'], ['spear', 12, 3, 0, 'hold'], ['cavalry', 13, 2, 0, 'hold'], ['cavalry', 13, 8, 0, 'hold']],
  size: [6, 7], spots: [[3, 3], [4, 4], [2, 6], [2, 4], [3, 8]], choose: 'isaHakkari taqi jurdik ibnMuqaddam isfahani mashtub yazkush buri fadil harimi',
  win: 'sayfGhazi',
  turns: [
    [1, [], N(null, '1176년 4월, 살라딘의 병사들은 우물가에 흩어져 말에게 물을 먹이고 있었다. 적은 가까이 와 있었지만 치지 않았다. 이튿날 아침에야 두 군대가 줄을 지었다.'), X('saladin', '어제 왔더라면 우리는 졌다. 하룻밤을 거저 얻었구나.')],
    [3, [], N(null, '적의 오른쪽을 맡은 이르빌의 무자파르 앗딘 쿠크부리가 살라딘의 왼쪽을 무너뜨렸다. 살라딘이 몸소 달려들었다.'), X('kukburi', '저기 노란 깃발이 직접 온다고? 좋다, 만나 보자!')],
    [6, [come('izzMasud', 'infantry-1', 'cavalry-3')], N(null, '적이 흩어졌다. 큰 장수들이 많이 사로잡혔고, 살라딘은 모두 풀어 주었다.')],
    [9, [come('sayfGhazi')], X('sayfGhazi', '술상을 치울 틈도 없단 말이냐!')],
  ],
});

// 만비즈. 가장 미워한 사람의 보물창고였다.
export const manbij = fight('만비즈의 이날', 'zengid', `
  f....f....f...
  ..............
  ..ccccc.......
  ..c...cc......
  ..c....c...f..
  ..c...........
  ..c....c......
  ..c...cc......
  ..ccccc....f..
  ..............
  f....f....f...`, {
  name: '만비즈', bonus: 11,
  me: [['saladin', 11, 5], ['ibnMuqaddam', 11, 6]],
  foe: [['inal', 4, 5, 5, 'guard'], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 7, 5], ['archer', 6, 4], ['archer', 6, 6], ['cavalry', 8, 1], ['cavalry', 8, 9], ['infantry', 5, 5, 0, 'hold'], ['archer', 4, 3, 0, 'guard'], ['spear', 4, 7, 0, 'hold']],
  size: [6, 7], spots: [[12, 4], [12, 6], [11, 3], [11, 7], [13, 5]], choose: 'taqi isaHakkari jurdik farrukhshah yazkush isfahani mashtub buri fadil harimi',
  win: 'inal',
  turns: [
    [1, [], A(null, '만비즈의 주인 쿠트브 앗딘 이날은 살라딘을 몹시 미워해 그를 치자고 늘 부추기던 사람이었다.'), X('inal', '쿠르드의 애송이가 여기까지 왔느냐. 이 벽은 말로는 안 무너진다!')],
    [4, [come('infantry-2', 'spear-3')], A(null, '굴 파는 이들이 성벽을 뚫었다. 도시가 먼저 넘어오고, 이어 성채도 힘으로 빼앗았다.')],
    [7, [], A(null, '이날은 가진 것을 모두 빼앗기고 풀려나 빈손으로 모술로 떠났다.')],
  ],
});

// 아자즈. 두 번째 칼날이 머리에 닿았다.
export const azaz = fight('아자즈의 칼날', 'nizari', `
  ff...ccccc...f
  f....c...c....
  .....c...c....
  .....cc.cc....
  ..............
  ..f........f..
  ..............
  .....f..f.....
  ..............
  f............f
  ff..........ff`, {
  name: '아자즈와 자객', names: { infantry: '자객', archer: '성벽 위 궁병', spear: '아자즈 창병' },
  me: [['saladin', 7, 7], ['yazkush', 6, 7]],
  foe: [['azazCaptain', 7, 1, 3, 'guard'], ['fidaiChief', 2, 6, 5], ['infantry', 11, 7], ['infantry', 4, 9], ['infantry', 9, 9], ['spear', 6, 4], ['spear', 8, 4], ['archer', 6, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 12, 4, 0, 'hold'], ['infantry', 1, 4, 0, 'hold']],
  size: [5, 6], spots: [[8, 7], [6, 8], [7, 9], [8, 8], [5, 8]], choose: 'isaHakkari taqi jurdik ibnMuqaddam farrukhshah isfahani mashtub buri fadil',
  win: { hold: 8 },
  turns: [
    [1, [], A(null, '1176년 봄, 아자즈를 에워싼 어느 날 살라딘은 자왈리의 천막에 들어가 앉아 있었다. 병사의 옷을 입은 자객이 뛰어들어 칼로 머리를 쳤다.')],
    [2, [], A(null, '모자 밑에 쇠그물 투구를 쓰고 있어 칼이 들지 않았다. 자객은 목을 겨누어 거듭 쳤고, 누빈 갑옷의 깃이 찢겼다.'), X('saladin', '이 손을... 놓지 않겠다!')],
    [3, [come('infantry-4')], A(null, '야즈쿠시가 달려와 칼날을 맨손으로 쥐었다. 손가락이 베였지만 놓지 않았고, 끝내 자객을 쓰러뜨렸다.'), X('yazkush', '하나가 더 있다! 둘이다! 천막을 막아라!')],
    [6, [come('infantry-5', 'fidaiChief')], A(null, '살라딘은 놀란 채 말에 올라 자기 천막으로 돌아갔다. 그 뒤로는 얼굴을 모르는 사람을 곁에 두지 않았다. 아자즈는 서른여드레 만에 넘어왔다.')],
  ],
});

// 마시야프. 칼을 보낸 사람을 찾아갔다.
export const masyaf = fight('마시야프의 노인', 'nizari', `
  mmmmcccccmmmm
  mmmmc...cmmmm
  mmm.c...c.mmm
  mm..cc.cc..mm
  m...........m
  mf....f....fm
  m...........m
  m..f.....f..m
  m...........m
  mm.........mm
  mmmf.....fmmm`, {
  bonus: 12,
  me: [['saladin', 6, 9], ['harimi', 5, 9]],
  foe: [['sinan', 6, 1, 3, 'guard'], ['masyafCaptain', 6, 4, 4, 'hold'], ['infantry', 4, 6], ['infantry', 8, 6], ['archer', 5, 4], ['archer', 7, 4], ['spear', 3, 5], ['spear', 9, 5], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 2, 7, 0, 'hold'], ['infantry', 10, 7, 0, 'hold']],
  size: [6, 7], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [7, 10]], choose: 'taqi isaHakkari farrukhshah jurdik yazkush isfahani mashtub ibnMuqaddam buri fadil',
  win: 'masyafCaptain',
  turns: [
    [1, [], A(null, '1176년 여름, 살라딘은 자객을 보낸 이들의 산으로 들어가 마시야프를 에워쌌다. 가장 단단하고 높은 성이었다.'), X('harimi', '저 꼭대기에 시난이 있습니다. 사람들은 산의 노인이라 부르지요.')],
    [4, [come('infantry-3', 'infantry-4')], X('sinan', '손님, 어젯밤 그대의 머리맡에 놓인 빵은 따뜻했소?')],
    [7, [], A(null, '시난은 하마의 주인이자 살라딘의 외삼촌인 알하리미에게 사람을 보냈다. “화의를 맺어 주시오. 아니면 그대부터 살라딘의 집안사람을 모두 죽이겠소.”')],
    [9, [], X('harimi', '조카님, 이번 한 번만 이 늙은이의 말을 들어주시오.'), A(null, '살라딘은 화의를 받아들이고 물러났다. 그 뒤로 자객은 다시 오지 않았다.')],
  ],
});

// 몽기사르. 살라딘이 가장 크게 진 날이다. 이기는 전투가 아니라 살아서 돌아가는 전투다.
export const montgisard = fight('몽기사르의 패배', 'frank', `
  ff....f......ff
  f..............
  .....rr....f...
  ....rr.........
  ...rr....f.....
  .......f.......
  ....f..........
  ............f..
  ..f......f.....
  ...............
  ff....f.......f`, {
  names: { cavalry: '프랑크 기사' },
  me: [['saladin', 7, 3], ['taqi', 7, 4], ['isaHakkari', 6, 3]],
  foe: [['baldwin4', 8, 7, 4], ['reynald', 10, 5, 5], ['odoTemplar', 7, 8, 4, 'hold'], ['cavalry', 5, 7], ['cavalry', 10, 3], ['cavalry', 3, 5], ['spear', 9, 6], ['archer', 7, 7], ['cavalry', 12, 4], ['cavalry', 11, 8, 0, 'hold'], ['cavalry', 4, 8, 0, 'hold'], ['spear', 8, 9, 0, 'hold']],
  size: [6, 7], spots: [[8, 4], [6, 4], [8, 3], [7, 2], [9, 4]], choose: 'jurdik farrukhshah yazkush mashtub isfahani ibnMuqaddam buri harimi fadil qaraqush',
  win: { reach: [[6, 10], [7, 10], [8, 10]], to: '이집트로 가는 사막길' },
  turns: [
    [1, [], N(null, '1177년 11월, 라믈라 근처. 병사들은 마을로 흩어져 약탈하고 있었다. 오른쪽과 왼쪽의 자리를 바꾸려던 참에 프랑크가 들이닥쳤다.'), X('taqi', '삼촌, 말에 오르십시오! 이 언덕은 제가 막습니다!')],
    [3, [come('odoTemplar', 'spear-2')], A(null, '타키 앗딘의 아들 아흐마드는 턱에 이제 막 수염이 난 젊은이였다. 아버지가 돌격하라 하자 나아가 싸우고 돌아왔다. 다시 나아가라 하자 다시 나아가 돌아오지 못했다.')],
    [5, [come('cavalry-5', 'cavalry-6')], A(null, '프랑크 기사 하나가 살라딘에게 거의 닿았을 때 곁의 사람들이 몸으로 막았다.'), X('isaHakkari', '먼저 가십시오! 법학자도 칼은 쥘 줄 압니다!')],
    [8, [], N(null, '흩어진 군대는 물도 길잡이도 없이 사막을 건넜다. 법학자 이사는 길을 잃어 사로잡혔고, 살라딘은 뒷날 육만 디나르를 주고 그를 찾아왔다.')],
  ],
});

// 마르지 아윤. 되갚은 날이다.
export const marjAyyun = fight('마르지 아윤의 아침', 'frank', `
  mmff.....ff...
  mm......ff..f.
  m.......f.....
  .....f..f.....
  ........ff....
  ...f.....f....
  .........f....
  .....f..ff....
  m.......f...f.
  mm.....ff.....
  mmff...f......`, {
  bonus: 12,
  me: [['saladin', 4, 5], ['farrukhshah', 5, 4]],
  foe: [['baldwinIbelin', 10, 5, 5, 'hold'], ['odoTemplar', 11, 3, 5, 'hold'], ['hughTiberias', 11, 7, 3, 'hold'], ['spear', 7, 5], ['cavalry', 6, 2], ['cavalry', 6, 8], ['spear', 7, 6], ['archer', 9, 2], ['archer', 9, 8], ['cavalry', 12, 5, 0, 'hold'], ['spear', 10, 3, 0, 'hold'], ['spear', 10, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [3, 6], [4, 7], [2, 5], [4, 3]], choose: 'taqi jurdik ibnMuqaddam isfahani mashtub yazkush buri dildirim jawali fadil',
  win: 'odoTemplar baldwinIbelin',
  turns: [
    [1, [], A(null, '1179년 6월, 바니야스에 진을 친 살라딘에게 프랑크가 가까이 왔다. 첫 부딪침에서 프랑크가 앞섰고, 먼지 속에서 길이 엇갈렸다.')],
    [3, [], A('farrukhshah', '무타납비의 시가 떠올랐습니다. 비겁한 이도 목숨을 아끼고 용감한 이도 목숨을 아끼나, 한 사람은 물러나고 한 사람은 나아간다. 죽음이 가볍게 여겨져 뛰어들었지요.')],
    [5, [come('odoTemplar', 'baldwinIbelin', 'cavalry-3')], X('odoTemplar', '물러서는 것은 우리 법에 없다!')],
    [8, [come('hughTiberias', 'spear-4')], A(null, '이벨린의 보두앵과 성전기사단장, 티베리아스의 영주 아들이 사로잡혔다. 기사단장은 감옥에서 죽었다.')],
  ],
});

// 야곱의 여울. 여섯 날 만에 새 성을 허물었다.
export const jacobsFord = fight('야곱의 여울', 'frank', `
  ff...rr....f..
  f...rr........
  ...rr.ccccc...
  ...r..c...c...
  ..rr..c...c...
  ..r......cc...
  ..rr..c...c...
  ...r..c...c...
  ...rr.ccccc...
  f...rr........
  ff...rr....f..`, {
  bonus: 12, names: { infantry: '성을 지키는 보병' },
  me: [['saladin', 12, 5], ['jawali', 11, 5]],
  foe: [['fordMaster', 7, 5, 5, 'guard'], ['spear', 11, 3], ['spear', 11, 7], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 8, 5], ['cavalry', 7, 1], ['cavalry', 7, 9], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 7, 0, 'hold'], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard']],
  size: [7, 8], spots: [[12, 4], [12, 6], [13, 5], [12, 3], [12, 7], [13, 4]], choose: 'taqi isfahani farrukhshah jurdik ibnMuqaddam mashtub yazkush dildirim buri fadil',
  win: 'fordMaster',
  turns: [
    [1, [], A(null, '프랑크가 요르단강의 여울에 성을 쌓았다. 살라딘은 육만 디나르를 줄 테니 허물라고 했으나 거절당했다. 첫 공격 뒤 물러나 있던 살라딘은 1179년 8월 다시 왔다.'), A('jawali', '굴을 파기 전에 먼저 한 번 부딪쳐 저들의 힘을 맛봅시다. 아마 버티지 못할 것입니다.')],
    [3, [], A(null, '낡은 옷을 입은 한 평민이 바깥담에 먼저 올라 싸웠다. 그를 따라 사람들이 올라가 바깥담을 빼앗았다.')],
    [5, [come('infantry-2', 'infantry-3')], A(null, '성벽 밑에 굴을 파고 불을 놓았지만 벽이 무너지지 않았다. 벽 두께가 아홉 자였다. 살라딘은 물을 날라 불을 끄게 하고, 더 깊이 파서 다시 불을 놓았다.')],
    [8, [weaken(0.9, 'fordMaster', 'archer-3', 'archer-4')], A(null, '벽이 무너지고 여섯째 날에 성이 넘어왔다. 살라딘은 성을 땅바닥까지 허물고, 갇혀 있던 사람들을 풀어 주었다.')],
  ],
});
