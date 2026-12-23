import { FIRST, G, L, P, SPAIN, X, come, fight, startle, weaken } from './kit.js';

// 기원전 210년부터 206년까지. 스물넷의 총사령관. 리비우스 26권부터 28권까지, 폴리비오스 10권과 11권을 따른다.
const LOCAL = { infantry: '에스파냐 보병', archer: '돌팔매꾼' };

// 기원전 209년. 새 카르타고의 성문 앞. 맵의 서쪽은 호수, 남쪽은 만이다.
export const novaGate = fight('새 카르타고의 성문 앞', 'carthage', `
  rr....f.......
  r.......ccccc.
  ........c...c.
  ..f.....c...cs
  ..........c.cs
  ............cs
  .....f..c...cs
  ........c...cs
  .......sccccss
  ....ssssssssss`, {
  me: [['scipio', 1, 5], ['silanusM', 2, 4]],
  foe: [['magoNova', 10, 5, 4, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 7], ['archer', 7, 4], ['archer', 7, 6], ['spear', 8, 4, 0, 'hold'], ['spear', 8, 5, 0, 'hold']],
  names: { infantry: '무기를 든 시민', archer: '성벽의 투창병', spear: '성문 수비대' },
  size: [5, 6], spots: [[2, 6], [1, 4], [3, 5], [1, 6]], choose: FIRST,
  win: { hold: 9 },
  turns: [
    [1, [], P(10)(null, '기원전 209년 봄, 스키피오는 어디로 가는지 라일리우스에게만 알려 주고 이레 만에 새 카르타고 앞에 나타났다. 적의 세 군대는 모두 열흘 길 밖에 있었다.'),
      G('scipio')('시민들이 성문 밖으로 나온다. 우리 울타리 가까이까지 끌어들여라. 멀리 나올수록 돌아가기 어렵다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], P(10)(null, '성문이 하나뿐이라 나온 사람들은 쉽게 도움을 받지 못했다. 스키피오는 방패를 든 세 사람에게 앞을 가리게 하고, 화살이 닿는 곳까지 나아가 모두가 자기를 보게 했다.')],
    [6, [come('spear-1', 'spear-2')], P(10)(null, '달아나던 사람들이 성문에 몰려 서로를 밟았다. 로마군은 하마터면 함께 들어갈 뻔했다.')],
  ],
});

// 같은 날 저녁. 썰물의 호수.
export const novaLagoon = fight('물러나는 호수', 'carthage', `
  rrrrrrrrrr....
  rrrrrrrrrrcccc
  ..rrrrrrrrc..c
  ...rrrrrrr...c
  ....rrrrrr...c
  .......rrrc..c
  .........cc..c
  ..........c..c
  ..f......cc..c
  ....f.....cccc`, {
  me: [['scipio', 3, 6], ['digitius', 4, 5]],
  foe: [['magoNova', 12, 3, 4, 'hold'], ['spear', 9, 7], ['spear', 9, 6, 0, 'hold'], ['archer', 10, 5, 0, 'guard'], ['archer', 10, 8, 0, 'guard'], ['infantry', 11, 7, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 8, 8]],
  names: { infantry: '무기를 든 시민', archer: '성벽의 투창병', spear: '성문 수비대' },
  size: [5, 6], spots: [[3, 5], [4, 7], [2, 6], [5, 6]], choose: FIRST,
  win: 'magoNova', bonus: 9,
  turns: [
    [1, [], P(10)(null, '저녁이 가까워지면 호수의 물이 빠진다는 것을, 스키피오는 겨울 동안 어부들에게 물어 알고 있었다. 그는 군사들에게 바다의 신이 꿈에 나타나 도와주겠다고 했다고 말했다.'),
      G('digitius')('물이 정말 빠집니다! 강 칸은 걸음이 느려도 지날 수 있습니다. 성벽 위에 아무도 없습니다.')],
    [3, [weaken(0.82, 'archer-1', 'archer-2')], L(26)(null, '썰물에 거센 북풍까지 겹쳐 물이 배꼽까지, 어떤 곳은 무릎에도 차지 않았다. 골라 뽑은 오백 명이 사다리를 메고 걸어서 건넜다.')],
    [5, [startle('carthage'), come('infantry-1', 'infantry-2')], X('magoNova', '호수 쪽에서? 거기는 물이 막아 주는 곳이 아니냐!')],
  ],
});

// 성채.
export const novaCitadel = fight('마지막 성채', 'carthage', `
  ccccccccccccc
  c....f......c
  c......mmcccc
  c......mc...c
  .......mc...c
  .........c..c
  c......mc...c
  c......mc...c
  c.f....mmcccc
  c...........c
  ccccccccccccc`, {
  me: [['scipio', 1, 4], ['trebellius', 2, 4]],
  foe: [['magoNova', 10, 5, 5, 'hold'], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 8, 4, 0, 'hold'], ['spear', 8, 6, 0, 'hold'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 7, 5]],
  names: { infantry: '언덕의 수비병', archer: '성채의 투창병', spear: '성채 수비대' },
  size: [5, 6], spots: [[1, 5], [2, 5], [1, 3], [2, 6]], choose: FIRST,
  win: 'magoNova',
  turns: [
    [1, [], P(10)(null, '성벽을 넘은 군사들이 성문을 열었다. 도시에 남은 곳은 동쪽 언덕과 마고가 지키는 성채뿐이었다.'),
      G('trebellius')('성벽에 맨 먼저 올라간 게 접니다! 저 디기티우스도 자기라는데, 그건 이기고 나서 따지지요.')],
    [4, [come('spear-1', 'spear-2')]],
    [7, [weaken(0.86, 'magoNova', 'archer-1', 'archer-2')], P(10)(null, '마고는 버티려 했으나 도시가 이미 넘어간 것을 보고 성채를 내주었다. 신호가 울리자 죽이는 일이 멎었다.')],
  ],
});

// 기원전 208년. 바이쿨라의 앞 언덕.
export const baeculaRidge = fight('바이쿨라의 아래 언덕', 'carthage', `
  ff...f..mmm.f
  f......mm..m.
  ......mm...mm
  ..f...m......
  .............
  .............
  ......m......
  .f....mm...mm
  ......mmm..m.
  f....f..mm..f`, {
  me: [['scipio', 1, 4], ['laelius', 2, 5]],
  foe: [['tychaeus', 9, 4, 4, 'hold'], ['horsearcher', 6, 4], ['archer', 7, 3], ['archer', 7, 6], ['horsearcher', 7, 5], ['archer', 8, 4], ['infantry', 9, 6, 0, 'hold'], ['infantry', 9, 3, 0, 'hold']],
  names: { archer: '발레아레스 돌팔매꾼', infantry: '아프리카 경보병' },
  size: [5, 6], spots: [[2, 4], [1, 5], [2, 3], [1, 3]], choose: SPAIN,
  win: 'tychaeus',
  turns: [
    [1, [], P(10)(null, '하스드루발은 뒤에 강이 흐르고 앞이 비탈진 언덕에 있었다. 언덕 아래에 다시 층진 언덕이 하나 더 있고, 거기에 누미디아 기병과 발레아레스의 돌팔매꾼을 세웠다.'),
      G('laelius')('내려다보고 던지는 자리야. 한달음에 붙는 게 가장 덜 맞는 길이지.')],
    [4, [come('infantry-1', 'infantry-2')], L(27)(null, '돌이 우박처럼 쏟아졌다. 그러나 성벽을 넘는 데 익숙해진 로마군은 비탈을 기어올랐고, 평평한 땅에 발을 딛자마자 가벼운 군사들을 밀어냈다.')],
  ],
});

// 바이쿨라의 위 언덕. 양옆에서 올라간다.
export const baeculaTop = fight('양옆에서 오른 언덕', 'carthage', `
  rrrrrrrrrrrrr
  .rr.rrrr.rrr.
  .mm.......mm.
  mm.........mm
  m...........m
  m..f.....f..m
  mm.........mm
  .mm.......mm.
  ..m.......m..
  .............
  f...........f`, {
  me: [['scipio', 4, 9], ['laelius', 8, 9]],
  foe: [['hasdrubalBarca', 6, 3, 6, 'hold'], ['elephant', 5, 5], ['elephant', 7, 5], ['spear', 6, 6], ['infantry', 3, 4, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['cavalry', 4, 3, 0, 'hold'], ['cavalry', 8, 3, 0, 'hold']],
  size: [5, 7], spots: [[3, 9], [5, 9], [7, 9], [9, 9], [6, 10]], choose: SPAIN,
  win: 'hasdrubalBarca',
  turns: [
    [1, [], P(10)(null, '하스드루발은 자리를 믿고 싸우려 하지 않았다. 스키피오는 가벼운 군사를 가운데로 올려 보내고, 남은 군대를 둘로 나누어 자기는 왼쪽으로, 라일리우스는 오른쪽으로 돌아 올라갔다.'),
      G('laelius')('오른쪽은 나한테 맡겨. 꼭대기에서 만나자.')],
    [3, [startle('carthage')], L(27)(null, '하스드루발은 옆이 드러난 채 군사를 끌어내다가, 줄을 다 세우기도 전에 양쪽에서 맞았다.')],
    [6, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], P(10)(null, '하스드루발은 돈과 코끼리를 챙기고, 남은 군사를 되도록 많이 모아 타구스강을 따라 피레네로 떠났다. 갈리아와 이탈리아로 가려는 것이었다.')],
  ],
});

// 기원전 207년. 켈티베리아의 험한 골짜기.
export const celtiberians = fight('켈티베리아의 갈라진 땅', 'carthage', `
  ff..mm..ff....
  f...m....f..f.
  ..m....m......
  .mm...mm...f..
  ......m.......
  ...f......m...
  ..mm.....mm...
  ..m...f...m..f
  f....mm......f
  ff...m...ff.ff`, {
  me: [['silanusM', 1, 5], ['marciusL', 1, 4]],
  foe: [['celtiberChief', 8, 4, 4], ['mago', 12, 2, 4, 'hold'], ['hannoGeneral', 12, 6, 4, 'hold'], ['infantry', 6, 5], ['infantry', 7, 6], ['infantry', 7, 1], ['archer', 9, 2], ['archer', 9, 7]],
  names: { infantry: '켈티베리아 전사', archer: '켈티베리아 투창병' },
  size: [5, 6], spots: [[2, 5], [0, 4], [0, 5], [2, 4]], choose: 'scipioLucius trebellius digitius flaminiusG archagathos edeco allucius laelius',
  win: 'celtiberChief hannoGeneral',
  turns: [
    [1, [], L(28)(null, '하스드루발의 자리를 채우려고 새 장군 한노가 아프리카에서 건너와, 마고와 함께 켈티베리아에서 군사를 모았다. 스키피오는 실라누스를 보냈다.'),
      G('silanusM')('길은 거칠고 숲은 빽빽하다. 빠른 다리를 자랑하는 자들이지만, 저 울퉁불퉁한 땅에서는 뛸 수가 없지.')],
    [4, [come('mago')]],
    [6, [come('hannoGeneral')], L(28)(null, '두 카르타고 장군이 막 진영에서 나왔을 때 켈티베리아 사람들은 이미 무너지고 있었다. 마고는 기병과 함께 달아났고, 늦게 온 한노는 사로잡혔다.')],
  ],
});

// 오롱기스. 동생 루키우스의 공성.
export const orongis = fight('오롱기스의 두 겹 구덩이', 'carthage', `
  .f.....rmmm...
  .......rccccc.
  ..f....rc...c.
  .......rc...c.
  ............c.
  .......rc...c.
  ..f....rc...c.
  .......rccccc.
  .f.....rmmm...`, {
  me: [['scipioLucius', 2, 4], ['trebellius', 2, 3]],
  foe: [['orongisCaptain', 10, 4, 4, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 8, 4, 0, 'hold'], ['spear', 9, 6, 0, 'hold'], ['spear', 9, 2, 0, 'hold']],
  names: { infantry: '치고 나온 보병', spear: '카르타고 수비대' },
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5]], choose: 'laelius marciusL digitius flaminiusG archagathos edeco allucius silanusM',
  win: 'orongisCaptain',
  turns: [
    [1, [], L(28)(null, '스키피오는 동생 루키우스에게 만 명을 주어 그 땅에서 가장 부유한 도시 오롱기스로 보냈다. 루키우스는 도시 둘레에 구덩이와 울타리를 두 겹으로 둘렀다.'),
      G('scipioLucius')('형이 처음 맡긴 도시야. 군사를 셋으로 나눠 번갈아 쉬게 하자. 급하다고 다 같이 지치면 안 돼.')],
    [4, [come('spear-2', 'spear-3')]],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'spear-1')], L(28)(null, '주민들이 성문을 열고 빈 오른손을 내밀며 나왔으나, 로마군은 그 뜻을 알아보지 못하고 그들을 쳤다. 그 뒤에는 무기를 든 사람하고만 싸웠고, 도시는 주민에게 돌려주었다.')],
  ],
});

// 기원전 206년 봄. 일리파(리비우스는 실피아라고 적었다). 진을 치는 군사를 노린 기병.
export const ilipaAmbush = fight('삽을 든 군대를 노린 기병', 'carthage', `
  f....f......f
  .............
  cc...........
  .c......f....
  .c...........
  .c...........
  cc.......f...
  ....mm.......
  ...mmmm....f.
  f..........ff`, {
  me: [['scipio', 2, 4], ['laelius', 4, 9]],
  foe: [['mago', 11, 4, 4, 'hold'], ['masinissa', 9, 2, 4], ['horsearcher', 8, 3], ['horsearcher', 8, 5], ['horsearcher', 10, 6], ['cavalry', 9, 4], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[3, 9], [5, 9], [2, 5], [2, 3]], choose: SPAIN,
  win: 'rout', bonus: 11,
  turns: [
    [1, [], P(11)(null, '로마군이 진영을 짓고 있을 때 마고가 마시니사와 함께 기병을 모두 이끌고 덮쳤다. 그러나 스키피오는 이럴 줄 알고 언덕 뒤에 같은 수의 기병을 숨겨 두었다.'),
      G('scipio')('삽은 내려놓지 마라. 지금 언덕 뒤에서 라일리우스가 나온다.')],
    [3, [startle('carthage')], P(11)(null, '갑자기 나타난 기병에 앞장선 적이 흩어졌다. 나머지는 버텼으나, 로마 기병이 재빨리 말에서 내려 싸우자 밀리기 시작했다.')],
    [4, [come('mago', 'cavalry-2', 'cavalry-3')]],
  ],
});

// 일리파의 들판. 날마다 똑같던 줄을 뒤바꾼 아침.
export const ilipa = fight('뒤바꾼 줄, 일리파', 'carthage', `
  ff....f.....ccc
  f...........c..
  ............c..
  ...............
  ...f...........
  ...............
  ...........f...
  ...............
  ............c..
  f...........c..
  ff....f.....ccc`, {
  me: [['scipio', 2, 2], ['marciusL', 2, 8], ['silanusM', 2, 7]],
  foe: [['hasdrubalGisgo', 12, 5, 6, 'hold'], ['spear', 9, 4, 1, 'hold', '아프리카 창병'], ['spear', 9, 5, 1, 'hold', '아프리카 창병'], ['spear', 9, 6, 1, 'hold', '아프리카 창병'], ['infantry', 8, 2], ['infantry', 8, 8], ['elephant', 7, 3], ['elephant', 7, 7], ['mago', 9, 1, 3], ['cavalry', 9, 9]],
  names: { infantry: '에스파냐 보병' },
  size: [6, 7], spots: [[2, 3], [3, 1], [3, 9], [3, 8]], choose: 'laelius scipioLucius trebellius digitius flaminiusG archagathos edeco allucius culchas abilyx',
  win: 'hasdrubalGisgo mago',
  turns: [
    [1, [], P(11)(null, '여러 날 동안 양쪽은 느지막이 나와 똑같은 줄로 마주 서기만 했다. 그날 새벽 스키피오는 군사들에게 해가 뜨기 전에 밥을 먹이고, 로마군을 양 날개에, 에스파냐 동맹군을 가운데에 바꾸어 세웠다.'),
      G('marciusL')('어제까지와 모든 게 반대입니다. 가운데는 천천히, 양 날개는 빨리. 약한 곳부터 치지요.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'elephant-1', 'elephant-2')], P(11)(null, '하스드루발의 군사들은 아침도 먹지 못하고 뛰어나왔다. 해가 한낮으로 갈수록 배고픔과 더위에 창을 짚고 섰다.')],
    [5, [startle('carthage')], P(11)(null, '가장 강한 아프리카 군사는 날개를 도우러 갈 수도, 앞의 에스파냐 군사와 싸울 수도 없이 가운데에 그저 서 있었다.')],
    [7, [come('hasdrubalGisgo', 'spear-1', 'spear-2', 'spear-3')], P(11)(null, '카르타고군이 진영까지 밀렸을 때 누구도 겪어 본 적 없는 폭우가 쏟아져, 로마군도 겨우 돌아갔다.')],
  ],
});

// 바이티스강으로 달아나는 하스드루발을 뒤쫓아.
export const baetisChase = fight('바이티스강의 여울목', 'carthage', `
  ....f....rr..f
  .f.......rrr..
  ..........rr..
  ....f.....rrr.
  ...........rr.
  .f.........rr.
  .....f....rrr.
  ..........rr..
  ..f......rrr..
  ....f....rr..f`, {
  me: [['scipio', 1, 4], ['scipioLucius', 2, 3]],
  foe: [['hasdrubalGisgo', 8, 5, 5, 'hold'], ['cavalry', 6, 3], ['cavalry', 6, 6], ['horsearcher', 7, 4], ['infantry', 5, 5], ['spear', 7, 6], ['infantry', 8, 3, 0, 'hold'], ['spear', 8, 7, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [2, 5], [1, 5], [2, 6]], choose: 'laelius marciusL silanusM trebellius digitius flaminiusG archagathos edeco allucius culchas',
  win: 'hasdrubalGisgo', bonus: 9,
  turns: [
    [1, [], L(28)(null, '투르데타니 왕이 떠나고 두 성이 넘어가자 하스드루발은 밤중에 달아났다. 스키피오는 안내인을 따라 지름길로 가서 바이티스강의 여울을 먼저 막았다.'),
      G('scipioLucius')('여울은 우리 것이야! 저들이 바다로 꺾기 전에 붙잡자.')],
    [4, [come('infantry-2', 'spear-2')]],
    [6, [weaken(0.86, 'infantry-1', 'spear-1', 'infantry-2', 'spear-2')], L(28)(null, '기병이 자꾸 붙잡아 세우는 사이에 군단이 따라왔다. 싸움이라기보다 짐승을 잡는 것과 같았다고 리비우스는 적었다. 육천 명만 겨우 가까운 언덕으로 달아났다.')],
  ],
});

// 벌거벗은 언덕의 육천. 실라누스가 남아 에워쌌다.
export const bareHill = fight('벌거벗은 언덕의 육천', 'carthage', `
  .f..........f.
  ....mmmmmm....
  ...mm....mm...
  ...m......m...
  ...m.........f
  ...m..........
  .f.m......m...
  ...mm....mm...
  ....mmmmmm....
  f...........f.`, {
  me: [['silanusM', 13, 5], ['marciusL', 12, 4]],
  foe: [['hasdrubalGisgo', 5, 4, 5, 'hold'], ['mago', 5, 6, 4, 'hold'], ['spear', 9, 4], ['spear', 9, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 5, 0, 'hold']],
  size: [5, 6], spots: [[12, 5], [13, 6], [12, 6], [13, 3]], choose: 'laelius scipioLucius trebellius digitius flaminiusG archagathos edeco allucius culchas',
  win: 'hasdrubalGisgo mago',
  turns: [
    [1, [], L(28)(null, '아주 가파른 언덕 꼭대기에 급하게 쌓은 진영이라 처음에는 쉽게 막아 냈다. 그러나 풀 한 포기 없는 맨 언덕에서 오래 버틸 수는 없었다. 군사가 하나둘 넘어왔다.'),
      G('silanusM')('장군은 타라코로 가셨다. 우리는 급할 것이 없다. 동쪽 비탈만 막고 하나씩 끌어내자.')],
    [4, [come('archer-1', 'archer-2')]],
    [7, [weaken(0.86, 'hasdrubalGisgo', 'mago')], L(28)(null, '하스드루발은 밤에 바닷가로 내려가 배를 타고 가데스로 달아났고, 마고도 뒤따랐다. 남은 군대는 흩어졌다. 에스파냐에서 카르타고 군대가 사라졌다.')],
  ],
});

// 시가로 가는 두 척의 오단노선.
export const sigaHarbor = fight('시가 항구 앞의 두 척', 'carthage', `
  sssssssss....
  ssssssssss...
  sssssssssss..
  ssssssssssss.
  sssssssssswww
  ssssssssssss.
  sssssssssss..
  ssssssssss...
  sssssssss....`, {
  me: [['scipio', 1, 4], ['laelius', 1, 3]],
  foe: [['hasdrubalGisgo', 7, 1, 4], ['trireme', 6, 2], ['trireme', 6, 6], ['trireme', 7, 3], ['trireme', 7, 5], ['trireme', 8, 7], ['trireme', 8, 2]],
  names: { trireme: '카르타고 삼단노선' },
  sea: true, ship: 'quinquereme',
  size: [4, 5], spots: [[0, 4], [1, 5], [0, 3]], choose: 'silanusM marciusL trebellius digitius flaminiusG archagathos',
  win: { hold: 7 },
  turns: [
    [1, [], L(28)(null, '스키피오는 누미디아의 왕 시팍스를 벗으로 만들려고 오단노선 두 척만 이끌고 아프리카로 건너갔다. 마침 하스드루발의 삼단노선 일곱 척이 같은 항구에 막 닻을 내린 참이었다.'),
      G('laelius')('저쪽은 닻을 올려야 해. 우리는 바람만 받으면 되고. 바람이 불 때까지만 버티면, 그다음은 왕의 항구야.')],
    [4, [startle('carthage')], L(28)(null, '때마침 바다에서 바람이 세게 불어, 로마 배는 카르타고 사람들이 닻을 올리기도 전에 항구로 들어갔다. 왕의 항구 안에서는 아무도 싸움을 걸지 못했다.')],
  ],
});

// 일리투르기. 배반에 대한 앙갚음. 이긴 쪽이 저지른 일을 함께 적는다.
export const iliturgiStorm = fight('일리투르기의 성벽', 'tribe', `
  .f.....mmmmmm
  ......mccccc.
  ..f...m....c.
  ......mc...c.
  ........c..c.
  ......mc...c.
  ...f..m....c.
  ......mccccc.
  .f.....mmmmmm
  ....f........`, {
  me: [['scipio', 1, 4], ['laelius', 2, 5]],
  foe: [['iliturgiElder', 9, 4, 5, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['spear', 7, 4, 0, 'hold'], ['infantry', 9, 2, 0, 'hold'], ['infantry', 9, 6, 0, 'hold']],
  name: '일리투르기', names: { infantry: '성벽의 시민', archer: '성벽의 투창병', spear: '성문을 막은 사람들' },
  size: [5, 6], spots: [[2, 3], [1, 5], [1, 3], [2, 6]], choose: 'silanusM marciusL scipioLucius trebellius digitius flaminiusG archagathos edeco allucius',
  win: 'iliturgiElder',
  turns: [
    [1, [], L(28)(null, '두 스키피오가 죽은 뒤 일리투르기는 도망쳐 온 로마 군사들을 넘겨주거나 죽였다. 이제 그 도시 사람들은 살 길이 없다고 여겨, 누구 하나 빠짐없이 성벽에 올랐다.'),
      G('laelius')('군사들이 자꾸 밀려나니까 형님이 직접 사다리를 잡으려는 거 봤지? 저러다 큰일 난다. 우리가 먼저 오르자!')],
    [4, [come('infantry-3', 'infantry-4')], L(28)(null, '로마 편으로 넘어온 아프리카 군사들이 쇠못을 바위틈에 박으며, 아무도 지키지 않는 가장 높은 벼랑을 기어올랐다.')],
    [7, [weaken(0.84, 'iliturgiElder', 'infantry-3', 'infantry-4')], L(28)(null, '도시가 떨어지자 로마군은 무기를 든 사람과 들지 않은 사람을 가리지 않았고, 집을 태우고 허물었다. 리비우스는 그것이 노여움과 미움에서 나온 일이었다고 적었다.')],
  ],
});

// 카스툴로.
export const castulo = fight('카스툴로의 두 마음', 'carthage', `
  f.....f..mmm..
  ........mccccc
  ..f.....mc...c
  .........c...c
  ..............
  .........c...c
  ...f....mc...c
  ........mccccc
  .f....f..mmm..`, {
  me: [['scipio', 1, 4], ['marciusL', 2, 3]],
  foe: [['himilcoCastulo', 11, 4, 5, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['spear', 9, 4, 0, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 6]],
  names: { infantry: '흩어졌다 모인 보병', archer: '성벽의 투창병' },
  size: [5, 6], spots: [[2, 5], [1, 5], [1, 3], [0, 4]], choose: 'laelius silanusM scipioLucius trebellius digitius flaminiusG archagathos edeco allucius culchas',
  win: 'himilcoCastulo', bonus: 9,
  turns: [
    [1, [], L(28)(null, '카스툴로 안에는 에스파냐 사람들과 패잔병이 된 카르타고 사람들이 함께 있었다. 일리투르기의 소식이 먼저 닿자 두 쪽은 서로를 의심했다.'),
      G('marciusL')('성안이 둘로 갈렸습니다. 조금만 밀면 안에서 문이 열릴 겁니다.')],
    [5, [weaken(0.82, 'himilcoCastulo', 'archer-1', 'archer-2', 'spear-1')], L(28)(null, '케르두벨루스라는 사람이 몰래 약속하고 히밀코와 카르타고 사람들을 로마군에게 넘겼다. 이번 승리는 덜 모질었다.')],
  ],
});

// 아스타파. 도시의 마지막은 그리지 않고 군사들의 싸움만 다룬다.
export const astapa = fight('아스타파의 성문', 'tribe', `
  ...f......f..
  .........cccc
  .f.......c..c
  ............c
  .........c..c
  ............c
  .f.......c..c
  .........cccc
  ....f.....f..`, {
  me: [['marciusL', 1, 4], ['silanusM', 1, 5]],
  foe: [['astapaChief', 7, 4, 5, 'hold'], ['infantry', 6, 2], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 6], ['spear', 8, 3, 0, 'hold'], ['spear', 8, 5, 0, 'hold'], ['archer', 9, 4, 0, 'guard']],
  name: '아스타파', names: { infantry: '죽기를 맹세한 사람들' },
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'scipioLucius trebellius digitius flaminiusG archagathos edeco allucius culchas',
  win: 'astapaChief',
  turns: [
    [1, [], L(28)(null, '카르타고 편에서 로마의 이웃들을 줄곧 해쳐 온 아스타파는 자리도 성벽도 약했다. 그들은 용서받지 못하리라 여기고, 성문을 열고 한꺼번에 달려 나왔다.'),
      G('silanusM')('저 눈빛은 살려고 하는 사람의 눈빛이 아니오. 대열을 단단히 하고 받아 냅시다.')],
    [3, [come('astapaChief', 'spear-1', 'spear-2')], L(28)(null, '로마 기병이 그 기세에 놀라 물러섰다. 군단병이 가까스로 줄을 세우고서야 막을 수 있었다.')],
    [7, [], L(28)(null, '성안에서는 싸움보다 더 슬픈 일이 벌어졌다. 사람들은 스스로 불을 놓았고, 로마군이 들어갔을 때는 구할 사람도 물건도 남아 있지 않았다.')],
  ],
});

// 바이티스강 가의 한노.
export const hannoBaetis = fight('돈으로 모은 사천 명', 'carthage', `
  rrr....f......
  ..rr.......f..
  f..rr.....ccc.
  ....r....cc.c.
  ....rr.......c
  .........c...c
  ..f......cc.c.
  ..........ccc.
  ....f......f..
  .f.......f....`, {
  me: [['marciusL', 5, 6], ['edeco', 5, 7]],
  foe: [['hannoPrefect', 11, 4, 5, 'hold'], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 8, 7], ['archer', 9, 6, 0, 'guard'], ['spear', 9, 4, 0, 'hold'], ['spear', 11, 5, 0, 'hold'], ['cavalry', 9, 8]],
  names: { infantry: '돈으로 모은 보병' },
  size: [5, 6], spots: [[4, 6], [4, 7], [5, 8], [6, 7]], choose: 'silanusM scipioLucius trebellius digitius flaminiusG archagathos allucius culchas abilyx',
  win: 'hannoPrefect',
  turns: [
    [1, [], L(28)(null, '마고의 부하 한노가 아프리카 군사 조금을 데리고 바이티스강으로 와서, 돈으로 에스파냐 사람 사천 명에게 무기를 들렸다. 마르키우스가 그 진영으로 갔다.'),
      G('edeco')('돈을 받은 젊은이들입니다. 우리 옆 마을 아이도 있을 겁니다. 한노의 진영만 빼앗으시지요.')],
    [5, [weaken(0.86, 'infantry-1', 'infantry-2', 'infantry-3'), come('spear-1', 'spear-2')], L(28)(null, '진영이 떨어지자 기병이 흩어진 사람들을 바짝 뒤쫓았다. 한노는 몇 사람과 함께 달아났다.')],
  ],
});

// 카르테이아 앞의 물살.
export const carteia = fight('해협의 물살', 'carthage', `
  ....sssssss...
  ...ssssssss...
  ..ssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ..ssssssssssss
  ...sssssssss..
  ....sssssss...`, {
  me: [['laelius', 1, 4], ['digitius', 1, 5]],
  foe: [['adherbal', 10, 4, 5], ['quinquereme', 9, 2], ['trireme', 7, 3], ['trireme', 7, 5], ['trireme', 8, 6], ['trireme', 6, 2], ['trireme', 6, 6], ['trireme', 10, 3, 0, 'hold']],
  sea: true, ship: 'trireme',
  size: [4, 5], spots: [[1, 3], [0, 4], [2, 5]], choose: 'massiliaCaptain scipioLucius trebellius flaminiusG archagathos',
  win: 'adherbal',
  turns: [
    [1, [], L(28)(null, '가데스를 넘겨주려던 사람들이 들켜 아데르발의 배에 실려 카르타고로 가고 있었다. 라일리우스는 오단노선 한 척과 삼단노선 일곱 척으로 카르테이아 항구에서 나와 그 앞을 막았다.'),
      G('laelius')('이 해협은 물살이 배를 몬다. 무거운 배가 유리해. 우리 큰 배 하나를 믿고 붙자.')],
    [3, [startle('carthage')], L(28)(null, '배들은 물살에 휩쓸려 앞으로 가다가도 돌고, 들이받으려다 옆구리를 내주었다. 싸움이라기보다 바다가 하는 노름 같았다.')],
    [5, [come('trireme-6')]],
  ],
});

// 새 카르타고를 노린 마고의 밤.
export const novaNight = fight('호수 쪽 성벽의 밤', 'carthage', `
  rrrrrrr.ccccc
  rrrrrr..c...c
  rrrrr...c...c
  sss.........c
  ssss....c...c
  sss.........c
  ssss....c...c
  sssss...c...c
  ssssss.sccccc`, {
  me: [['digitius', 10, 4], ['trebellius', 10, 3]],
  foe: [['mago', 3, 5, 5], ['infantry', 5, 3], ['infantry', 5, 4], ['infantry', 5, 5], ['infantry', 4, 6], ['archer', 4, 4], ['archer', 5, 2], ['spear', 3, 3]],
  names: { infantry: '배에서 내린 보병' },
  theme: 'night',
  size: [5, 6], spots: [[9, 4], [10, 5], [9, 3], [9, 6]], choose: 'silanusM flaminiusG archagathos edeco allucius culchas abilyx massiliaCaptain',
  win: 'rout', bonus: 11,
  turns: [
    [1, [], L(28)(null, '이탈리아로 가라는 명령을 받은 마고가 지나는 길에 새 카르타고를 노렸다. 낮에는 배에 숨고, 밤에 로마군이 도시를 얻었던 바로 그 호수 쪽 성벽 앞에 군사를 내렸다.'),
      G('trebellius')('우리가 넘어간 데로 똑같이 오겠다고? 그 길은 우리가 더 잘 알지!')],
    [3, [startle('carthage')], L(28)(null, '성문이 갑자기 열리며 로마군이 함성과 함께 쏟아져 나왔다. 놀란 적은 바닷가까지 밀렸고, 배에 오르려고 사다리에 매달려 뒤엉켰다.')],
  ],
});

// 인디빌리스와 만도니우스의 첫 봉기. 풀밭에 풀어놓은 소 떼.
export const cattleBait = fight('골짜기에 풀어놓은 소 떼', 'tribe', `
  mmmm....mmmmm
  mm........mmm
  m...........m
  .......f.....
  .............
  ..f..........
  m......f....m
  mm........mmm
  mmmmm...mmmmm`, {
  me: [['laelius', 1, 4], ['scipioLucius', 1, 3]],
  foe: [['mandonius', 11, 4, 5, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 7, 4], ['archer', 8, 3], ['archer', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 6]],
  name: '일레르게테스족', names: { infantry: '소를 몰러 나온 전사' },
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 5]], choose: 'silanusM marciusL trebellius digitius flaminiusG archagathos edeco allucius culchas abilyx',
  win: 'mandonius', bonus: 9,
  turns: [
    [1, [], L(28)(null, '스키피오가 죽었다는 거짓 소문에 인디빌리스와 만도니우스가 일어났다. 스키피오는 두 진영 사이의 골짜기에 이웃 땅에서 거둔 소를 풀어놓고, 라일리우스의 기병을 산줄기 뒤에 숨겼다.'),
      G('laelius')('저 사람들은 풀 뜯는 소를 보면 못 참아. 조금만 더 기다리자…… 지금!')],
    [3, [startle('tribe')], L(28)(null, '기병이 곧장 앞을 막고, 다른 무리는 산기슭을 돌아 뒤를 끊었다. 그것이 적의 노여움을 더 크게 만들었다. 이튿날 새벽 그들은 줄을 갖추고 나왔다.')],
    [5, [come('mandonius')]],
  ],
});

// 이튿날. 좁은 골짜기의 싸움.
export const narrowVale = fight('좁은 골짜기의 줄', 'tribe', `
  mmmmmmmmmmmmm
  mm...mmm...mm
  m...........m
  .....f.......
  .............
  .............
  .......f.....
  m...........m
  mm...mmm...mm
  mmmmmmmmmmmmm`, {
  me: [['scipio', 1, 4], ['silanusM', 2, 5]],
  foe: [['indibilis', 11, 4, 6, 'hold'], ['mandonius', 9, 5, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['spear', 8, 3], ['archer', 9, 2], ['archer', 9, 7], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  name: '일레르게테스족',
  size: [5, 7], spots: [[2, 4], [2, 3], [1, 5], [1, 6], [0, 4]], choose: 'laelius marciusL scipioLucius trebellius digitius flaminiusG archagathos edeco allucius culchas',
  win: 'indibilis mandonius',
  turns: [
    [1, [], L(28)(null, '골짜기가 좁아 적은 기병을 제대로 펼 수 없었다. 스키피오는 앞을 단단히 막고, 라일리우스에게 기병을 이끌고 언덕을 돌아가게 했다.'),
      G('silanusM')('이 좁은 데서 보병과 기병이 함께 엉켜 있군요. 앞은 제가 막겠습니다.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'spear-1'), come('cavalry-1', 'cavalry-2')], L(28)(null, '앞에서는 군단이, 뒤에서는 기병이 조여 들었다. 비탈에 있던 삼분의 일만 싸움을 구경하다가 달아날 수 있었다.')],
  ],
});

// 기원전 205년. 스키피오가 떠난 뒤 다시 일어난 인디빌리스.
export const indibilisLast = fight('인디빌리스의 마지막 싸움', 'tribe', `
  .f......f.....
  .........f....
  ....f.......f.
  ..............
  .......f......
  ..............
  ..f........f..
  ..............
  .....f........
  f.........f..f`, {
  me: [['lentulusL', 1, 4], ['acidinus', 1, 6]],
  foe: [['indibilis', 11, 5, 6, 'hold'], ['mandonius', 12, 7, 4, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 7, 7], ['spear', 8, 4], ['archer', 9, 6], ['cavalry', 9, 2], ['cavalry', 9, 8]],
  name: '에스파냐 부족', names: { infantry: '아우세타니 전사', spear: '일레르게테스 창병' },
  size: [5, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 5], [1, 3]], choose: 'serviusC marciusL digitius edeco allucius culchas abilyx massiliaCaptain archagathos fonteius',
  win: 'indibilis',
  turns: [
    [1, [], L(29)(null, '인디빌리스는 말했다. 로마의 장군은 스키피오 하나뿐이고 나머지는 그림자라고. 보병 삼만과 기병 사천이 모였다.'),
      G('lentulusL')('그림자가 얼마나 무거운지 보여 줍시다. 제12군단과 제13군단, 줄을 맞춰라.')],
    [4, [come('indibilis', 'mandonius')], L(29)(null, '세르비우스 코르넬리우스가 기병을 이끌고, 군단 사이에 벌려 둔 틈으로 달려 나갔다.')],
    [7, [startle('tribe')], L(29)(null, '왕은 말에서 내려 걸어서 싸웠다. 창에 꿰여 땅에 박힌 채 숨이 끊어질 때까지 물러서지 않았다. 지키던 사람들이 모두 쓰러지고서야 싸움이 끝났다.')],
  ],
});
