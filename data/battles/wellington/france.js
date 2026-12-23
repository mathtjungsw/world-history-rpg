import { G, N, X, come, fight, startle, weaken } from './kit.js';

// 1814년. 프랑스 남쪽에서 툴루즈까지. 네이피어의 『반도 전쟁사』 6권을 따른다.

// 1814년 2월 15일. 가리스
export const garris = fight('어둡기 전의 가리스 언덕', 'france', `
  ff....f...ff
  f....rf....f
  ...f.r......
  .....rf...f.
  ............
  ............
  .....rf.....
  ...f.r....f.
  f....rf....f
  ff....f...ff`, {
  me: [['wellington', 0, 4], ['pringleW', 2, 4]],
  foe: [['harispe', 10, 5, 6, 'hold'], ['parisM', 8, 7, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 3], ['musket', 6, 2], ['musket', 6, 6], ['infantry', 9, 5]],
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 5], [2, 3], [2, 6], [1, 3]], choose: 'hill morillo lecor stewartW byng barnes rossH mcgrigor fitzroy',
  win: 'harispe', bonus: 7,
  turns: [
    [1, [], N(null, '1814년 2월 15일. 해가 기울 무렵 아리스프의 사천 명이 골짜기 건너 산 위에 줄을 섰다.'), N('wellington', '어두워지기 전에 저 언덕을 빼앗아야 한다.')],
    [3, [weaken(0.84, 'infantry-1', 'infantry-2')], N(null, '그 짧은 말을 군사들이 입에서 입으로 되풀이했다. 39연대가 긴 함성을 지르며 골짜기로 뛰어내렸고 프링글이 다쳐 쓰러졌다.'), G('pringleW')('나는 두고 가라. 말은 다 죽어도 언덕은 걸어서 오르는 것이다.')],
    [6, [startle('france')]],
  ],
});

// 1814년 2월 23일. 아두르강 어귀
export const adour = fight('아두르강 어귀의 로켓', 'france', `
  ffff..sssss.
  fff...ssrr..
  ff....srr...
  f....rrr....
  .....rr...f.
  ............
  .....rr...f.
  f....rrr....
  ff....srr...
  fff...ssrr.f`, {
  me: [['hopeJ', 1, 5], ['stopford', 4, 5]],
  foe: [['macomble', 9, 5, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['infantry', 9, 3], ['musket', 10, 7], ['cannon', 11, 5, 0, 'hold'], ['thouvenot', 11, 4, 4, 'hold']],
  size: [5, 6], spots: [[3, 5], [4, 4], [4, 6], [3, 4], [2, 5]], choose: 'dickson halkettC hinuber burgoyneJF robinsonF hayA mcgrigor rossH',
  win: 'macomble', bonus: 8,
  turns: [
    [1, [], N(null, '1814년 2월 23일. 바람이 거슬러 배들이 오지 못했다. 호프는 육지의 군대만으로 넓은 강어귀를 건너기로 했다. 근위병 육십 명이 작은 배로 먼저 건넜다.'), G('stopford')('뗏목은 물이 멈춘 때에만 움직인다. 건너간 육백 명이 오늘 밤을 버텨야 한다.')],
    [4, [weaken(0.82, 'macomble', 'infantry-1', 'infantry-2'), startle('france')], N(null, '로켓이 불꼬리를 끌며 날았다. 옛날의 코끼리처럼 제 편으로 돌아서기 일쑤인 무기였지만, 이날은 말을 들었다. 처음 보는 불에 놀란 종대가 달아났다.')],
    [7, [], N(null, '이튿날 배들이 부서지는 파도를 뚫고 들어왔다. 배 스물여섯 척을 묶어 만든 다리가 강을 가로질렀다.')],
  ],
});

// 1814년 2월 27일. 오르테즈
export const orthez = fight('오르테즈의 늪', 'france', `
  ff...m....ff
  f...cc.....f
  ....c......f
  ....r...m...
  ...rr..mm...
  ....r.......
  .......m....
  ....r..mm...
  f...rr......
  f....r.....r
  ff...r...rrr`, {
  me: [['wellington', 1, 5], ['picton', 2, 8]],
  foe: [['soult', 11, 5, 6, 'hold'], ['foy', 7, 9, 5], ['taupin', 6, 2, 5], ['darmagnac', 9, 7, 4], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 7], ['cannon', 9, 5, 0, 'hold'], ['cannon', 8, 5, 0, 'guard'], ['cavalry', 10, 9], ['musket', 8, 1]],
  size: [7, 8], spots: [[2, 5], [1, 4], [2, 3], [2, 2], [1, 7], [3, 9], [3, 5]], choose: 'colborne rossR beresford cole hill barnes napierW inglis rossH vivian mcgrigor fitzroy',
  win: 'foy taupin',
  turns: [
    [1, [], N(null, '1814년 2월 27일. 술트가 오르테즈의 능선에 섰다. 왼쪽 생보에스 마을은 세 시간을 빼앗고 빼앗겨도 뚫리지 않았다.')],
    [4, [], N(null, '연합군이 양쪽에서 모두 밀려났다. 이를 본 술트가 제 허벅지를 치며 외쳤다고 한다. “드디어 잡았다!”'), G('wellington')('52연대를 늪으로 보낸다. 아무도 지키지 않는 곳이 저기다.')],
    [6, [weaken(0.84, 'taupin', 'infantry-1', 'infantry-2'), startle('france')], N(null, '콜본의 52연대가 무릎까지, 때로는 허리까지 빠지는 늪을 줄을 맞춰 건넜다. 언덕 위에서 온 군대가 그 빨간 줄을 보았다.')],
    [9, [weaken(0.86, 'foy')], N(null, '푸아가 다쳐 쓰러지고 술트의 군대가 물러났다. 웅덩이를 건너던 웰링턴도 칼자루에 맞은 총알에 허벅지를 다쳐 마음껏 뒤쫓지 못했다.')],
  ],
});

// 1814년 3월 2일. 에르
export const aire = fight('에르의 능선', 'france', `
  ff.....rr..f
  f..m....rr..
  ...m.....r..
  ...mm....cc.
  .........cc.
  ............
  ...mm....r..
  ...m.....r..
  f..m....rr..
  ff.....rr..f`, {
  me: [['hill', 1, 5]],
  foe: [['harispe', 7, 5, 5], ['villatte', 7, 2, 5], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 6, 1], ['infantry', 8, 4], ['cavalry', 8, 7], ['cannon', 8, 3, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [1, 4], [2, 6], [1, 6], [1, 3]], choose: 'stewartW barnes byng dacosta cameronJ lecor rossH mcgrigor ashworth',
  win: 'harispe villatte', bonus: 9,
  turns: [
    [1, [], N(null, '1814년 3월 2일 오후 두 시. 힐은 망설이지 않고 에르 앞 능선을 쳤다. 스튜어트가 오른쪽 봉우리를, 다코스타의 포르투갈 여단이 가운데를 맡았다.')],
    [3, [come('harispe', 'infantry-1', 'infantry-2')], N(null, '흐트러진 채 오르던 포르투갈 여단이 꼭대기에서 아리스프에게 밀려 달아났다. 전투를 잃을 뻔한 순간이었다.'), G('hill')('반스, 50연대와 92연대를 데리고 가운데로 가라. 지금이다!')],
    [6, [weaken(0.84, 'harispe', 'infantry-1')], N(null, '반스의 돌격이 싸움의 물길을 돌렸다. 빙의 여단까지 이르자 두 사단은 강 쪽으로 쫓겨났다.')],
  ],
});

// 1814년 3월 19일. 비크드비고르
export const vic = fight('비크드비고르의 포도밭', 'france', `
  ff..r....rff
  f...rr...r.f
  .....r..cc..
  .f......cc..
  ....f.......
  ............
  .f..f....r..
  .....r...r..
  f...rr...rr.
  ff..r....rff`, {
  me: [['picton', 1, 5]],
  foe: [['erlon', 11, 4, 6, 'hold'], ['parisM', 6, 5, 5], ['darmagnac', 9, 4, 5], ['infantry', 5, 5], ['infantry', 6, 3], ['musket', 6, 7], ['infantry', 7, 4], ['cavalry', 7, 8], ['cannon', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 4], [2, 6], [3, 5]], choose: 'grattan kempt arentsschildt wellington pakenham vivian rossH mcgrigor campbellA2',
  win: 'parisM darmagnac', bonus: 9,
  turns: [
    [1, [], N(null, '1814년 3월 19일 오후 두 시. 길을 막으라는 명령을 받은 데를롱이 가까스로 비크드비고르 앞 포도밭에 사단 하나를 세웠을 때, 픽턴이 닿았다.'), G('picton')('포도나무 사이로 두 사람씩 들어가라. 줄은 저쪽 끝에서 다시 짓는다.')],
    [5, [weaken(0.84, 'parisM', 'infantry-1', 'infantry-2')], N(null, '암호를 만드는 솜씨로 이름난 헨리 스터전 대령이 이곳에서 쓰러졌다. 날이 저물 무렵 데를롱은 옆이 뚫린 것을 보고 물러났다.')],
  ],
});

// 1814년 3월 20일. 타르브
export const tarbes = fight('타르브 언덕의 초록 군복', 'france', `
  mm...f.rr.mm
  m......r...m
  ...ff..r....
  ...f....cc..
  ........cc..
  .....m......
  ...f.mm.....
  ...ff..r....
  m......r...m
  mm...f.rr.mm`, {
  me: [['barnard', 1, 4]],
  foe: [['harispe', 9, 5, 6, 'hold'], ['villatte', 10, 7, 4, 'hold'], ['musket', 4, 4, 0, 'guard'], ['musket', 4, 5, 0, 'guard'], ['infantry', 6, 4], ['infantry', 7, 5], ['infantry', 6, 1], ['cannon', 10, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [1, 3]], choose: 'kincaid harrySmith altenC clinton hill rossH napierW mcgrigor kempt',
  win: 'harispe', bonus: 9,
  turns: [
    [1, [], N(null, '1814년 3월 20일. 언덕을 맡은 것은 95연대의 세 대대, 초록 군복의 소총병뿐이었다. 프랑스군은 그 옷을 보고 포르투갈군이라 여겨 얕보고 내려왔다.')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], N(null, '적의 총검이 닿을 거리까지 기다려 쏘았다. 숨이 멎을 만큼 짧은 시간이 지난 뒤, 언덕에는 살아 있는 적이 없었다.'), G('barnard')('산병이 산병답게 싸우면 된다. 나무마다 하나씩, 앞으로!')],
  ],
});

// 1814년 4월 8일. 크루아도라드 다리
export const croixDorade = fight('크루아도라드의 다리', 'france', `
  ff....rr..f
  f.....r....
  ......rr.c.
  ..f....r.c.
  ...........
  ...........
  ..f....r...
  ......rr.f.
  f.....r....
  ff....rr..f`, {
  me: [['vivian', 1, 4]],
  foe: [['vialG', 8, 4, 5, 'guard'], ['cavalry', 5, 4], ['cavalry', 5, 5], ['cavalry', 6, 5], ['cavalry', 9, 6], ['musket', 8, 3, 0, 'hold']],
  names: { cavalry: '비알의 용기병', musket: '말에서 내린 총기병' },
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [1, 6]], choose: 'hughesJ somersetE beresford arentsschildt clinton ponsonbyF mcgrigor',
  win: 'vialG', bonus: 7,
  turns: [
    [1, [], N(null, '1814년 4월 8일. 툴루즈를 치려면 에르강의 돌다리 하나가 꼭 있어야 했다. 18후사르와 비알의 용기병이 다리 앞에서 서로를 바라보며 서 있었다.')],
    [3, [weaken(0.82, 'cavalry-1', 'cavalry-2')], N(null, '두 쪽에서 같은 순간에 돌격 나팔이 울렸다. 영국 말이 더 빨랐다. 앞줄이 다리 위에 끼여 무너지고 백 명 넘게 잡혔다.'), G('vivian')('총알이 내 팔을 뚫었다. 휴스 소령, 자네가 이끌게!')],
  ],
});

// 1814년 4월 10일. 툴루즈. 에스파냐군의 언덕
export const toulouseCalvinet = fight('칼비네 언덕의 움푹한 길', 'france', `
  ff...rr...cc
  f...rr...cc.
  ........cc..
  ...m....c...
  ..mm........
  ......r.cc..
  ......r..c..
  ...m........
  f...rr..cc..
  ff...rr..cc.`, {
  me: [['freireM', 1, 5], ['wellington', 1, 4]],
  foe: [['villatte', 9, 4, 6, 'guard'], ['darricau', 11, 5, 5, 'hold'], ['infantry', 5, 4], ['infantry', 7, 3], ['infantry', 7, 4], ['musket', 7, 7, 0, 'guard'], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 7, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 6], [1, 6], [1, 3]], choose: 'morillo picton ponsonby altenC mendizabal dickson mcgrigor rossH',
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1814년 4월 10일, 부활절 아침. 프레이레의 에스파냐군이 가장 앞자리를 달라고 하여 푸자드 언덕을 빼앗고, 큰 보루가 있는 능선으로 나아갔다.')],
    [3, [come('infantry-2', 'infantry-3')], N(null, '포탄을 피하려고 뛰어든 움푹한 길이 무덤이 되었다. 위에서 쏘는 총에 천오백 명이 쓰러졌다.'), G('freireM')('웃지 마라, 프랑스인들아. 우리는 다시 올라온다!')],
    [6, [weaken(0.86, 'infantry-1', 'infantry-2')], X('wellington', '저렇게 달리는 사람들은 처음 보는군. 다리만은 지켜야 한다. 경보병 사단, 옆으로 돌아서라!')],
  ],
});

// 같은 날. 툴루즈. 시피에르 능선
export const toulouseSypiere = fight('툴루즈의 시피에르 능선', 'france', `
  ccc....mm....
  c.c....m...rr
  ccc....c...r.
  .......cc....
  ........c.r..
  .............
  ........c.r..
  .......cc....
  ccc....c...r.
  c.c....m...rr
  ccc....mm....`, {
  me: [['beresford', 11, 5], ['clinton', 11, 6]],
  foe: [['soult', 3, 5, 6, 'hold'], ['taupin', 8, 5, 6], ['harispe', 5, 3, 5, 'guard'], ['infantry', 9, 4], ['infantry', 9, 6], ['infantry', 7, 5], ['cannon', 7, 4, 0, 'hold'], ['cannon', 6, 7, 0, 'hold'], ['cavalry', 9, 9], ['infantry', 5, 6]],
  size: [7, 8], spots: [[11, 4], [12, 5], [12, 4], [12, 6], [11, 7], [11, 3]], choose: 'cole pack lambertJ inglis somersetE vivian wellington spryW mcgrigor hill dickson fitzroy',
  win: 'taupin harispe',
  turns: [
    [1, [], N(null, '베리스퍼드의 두 사단은 진창을 헤치며 언덕 밑을 따라 이 마일을 걸었다. 바로 위에 온 프랑스 군대가 있었고, 뒤에는 건널 수 없는 강이 있었다.'), G('beresford')('대포는 두고 간다. 바퀴가 빠지면 우리도 빠진다. 발만 보고 걸어라.')],
    [3, [come('taupin', 'infantry-1', 'infantry-2')], N(null, '술트가 이때다 하고 토팽의 사단을 언덕 아래로 내려보냈다. 하늘을 가르는 로켓 소리에 군사들이 흔들렸다.')],
    [6, [weaken(0.84, 'taupin', 'infantry-1', 'infantry-2'), startle('france')], N(null, '토팽이 쓰러지고 영국군이 그 뒤를 따라 능선에 올라섰다. 이어 팩의 고지 여단이 콜롱베트 보루를 두고 저녁때까지 싸웠다.')],
    [9, [weaken(0.86, 'harispe')], N(null, '아리스프가 발을 잃었다. 술트는 군대를 운하 안으로 거두고 다음 날 밤 도시를 떠났다. 황제가 이미 나흘 전에 물러났다는 것을 아무도 몰랐다.')],
  ],
});

// 1814년 4월 14일. 바욘의 출격
export const bayonne = fight('바욘의 마지막 밤', 'france', `
  ccc..f....ff
  c.c...cc...f
  ccc...c.....
  .........f..
  ....ff......
  ......cc....
  ......cc.f..
  ccc.........
  c.c..f.....f
  ccc....f..ff`, {
  theme: 'night',
  me: [['hopeJ', 9, 5]],
  foe: [['thouvenot', 1, 5, 6, 'hold'], ['macomble', 5, 5, 5], ['infantry', 6, 3], ['infantry', 5, 7], ['infantry', 7, 4], ['infantry', 7, 7], ['musket', 4, 3], ['musket', 5, 1], ['cannon', 3, 4, 0, 'hold']],
  size: [5, 6], spots: [[9, 4], [10, 5], [10, 4], [9, 7], [10, 6]], choose: 'hinuber stopford hayA halkettC robinsonF burgoyneJF dickson mcgrigor',
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1814년 4월 14일 새벽. 파리에서 전쟁이 끝났다는 소문은 이미 와 있었다. 그래도 바욘의 투브노는 어둠 속에서 삼천 명을 내보냈다.'), G('hopeJ')('생테티엔 교회로 간다. 등불을 들어라. 군사들이 나를 볼 수 있어야 한다.')],
    [4, [come('infantry-1', 'infantry-2')], N(null, '좁고 움푹한 길에서 호프의 말이 총에 맞아 그 위로 쓰러졌다. 그를 끌어내려던 장교 둘도 다치고, 셋은 함께 붙잡혔다.')],
    [7, [weaken(0.84, 'macomble', 'infantry-1', 'infantry-2')], N(null, '히뉘버의 독일 여단이 마을을 되찾았다. 날이 밝자 아무 소용 없이 쓰러진 사람이 양쪽 합쳐 천칠백 명이었다.')],
  ],
});
