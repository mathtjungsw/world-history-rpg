import { BANNERS, FIVE, G, J, L, NINE, SONS, X, by, come, fight, startle, war, weaken } from './kit.js';

// 1593년 6월. 하다의 추격대를 홀로 유인했다.
export const fulgiyaci = fight('말에서 떨어질 뻔한 날', 'jurchen', `
  fff......mmm
  ff........mm
  f..........m
  ....f.......
  ............
  ....f.......
  f..........m
  ff........mm
  fff......mmm`, {
  name: '하다', me: [['nurhaci', 5, 4]],
  foe: [['menggebulu', 9, 4, 1], ['cavalry', 7, 3], ['cavalry', 8, 5], ['cavalry', 8, 4], ['horsearcher', 10, 3], ['horsearcher', 10, 5], ['cavalry', 11, 4, 0, 'hold'], ['infantry', 10, 2], ['infantry', 10, 6]],
  size: [5, 7], spots: [[3, 3], [3, 5], [2, 4], [2, 3], [2, 5], [1, 4]], choose: FIVE,
  win: 'menggebulu', bonus: 10,
  turns: [
    [1, [], J(null, '하다의 마을을 치고 돌아오는 길, 보병을 숨겨 두고 군사를 먼저 보낸 뒤 홀로 뒤에 남아 적을 꾀었다.'), G('숨은 사람들은 내가 지나갈 때까지 숨도 쉬지 마라. 나는 저놈들 약을 좀 올리고 오겠다.')],
    [3, [weaken(0.88, 'menggebulu')], J(null, '세 기병이 한꺼번에 덮치자 말이 놀라 떨어질 뻔했으나, 오른발을 안장에 걸고 다시 올라타 멩거불루의 말을 쏘아 쓰러뜨렸다.')],
    [6, [come('cavalry-4'), startle('jurchen')], J(null, '멩거불루의 부하가 제 말을 주인에게 내주고 자신은 걸어서 달아났다.')],
  ],
});

// 1593년 9월. 아홉 부족의 삼만 군사가 구러산으로 왔다.
export const gureHill = fight('구러산', 'jurchen', `
  mm......cccmm
  m.......c.c.m
  mm..f.....c..
  mmm..........
  .cc..........
  .c...........
  .cc..........
  mmm..........
  mm..f.......m
  mmmm.....mmmm`, {
  name: '아홉 부족', me: [['nurhaci', 2, 5], ['eidu', 4, 5]],
  foe: [['bujai', 9, 5, 2], ['gintaisi', 10, 4, 1], ['minggan', 11, 6, 1], ['cavalry', 8, 4], ['cavalry', 8, 6], ['horsearcher', 9, 3], ['horsearcher', 9, 7], ['infantry', 10, 5], ['spear', 10, 6], ['cavalry', 12, 3, 0, 'hold'], ['narimbulu', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[3, 5], [3, 4], [3, 6], [2, 4], [2, 6], [4, 4]], choose: FIVE.replace('eidu ', ''),
  win: 'bujai',
  turns: [
    [1, [], J('nurhaci', '팔뚝 가리개와 목가리개를 모두 풀어 두고 가라. 몸이 묶이면 이기기 어렵다. 가벼워야 이긴다.'), J('nurhaci', '저쪽은 우두머리가 많아 마음이 하나가 아니다. 앞에 선 우두머리 한둘만 다치면 저 군사는 반드시 달아난다.'), by('eidu')('백 명이면 됩니다. 저 사람들이 성을 그만 치고 저만 쫓아오게 만들지요.')],
    [3, [weaken(0.84, 'bujai')], J(null, '예허의 부자이가 먼저 뛰어들었다가 말이 나무토막에 걸려 넘어졌다. 우탄이라는 군사가 올라타고 그를 베었다.')],
    [6, [startle('jurchen'), weaken(0.86, 'minggan')], J(null, '밍간의 말이 늪에 빠졌다. 밍간은 안장도 버리고 옷도 없이 맨몸으로 안장 없는 말을 타고 달아났다.')],
  ],
});

// 그날 밤. 길목마다 밧줄을 매었다.
export const gureChase = fight('밧줄을 맨 밤길', 'jurchen', `
  mmmmmm..mmmmm
  mmm.......mmm
  m...f...f....
  .............
  ....f........
  .........f...
  .............
  m...f...f....
  mmm.......mmm
  mmmmm...mmmmm`, {
  theme: 'night', name: '아홉 부족', me: [['nurhaci', 1, 4]],
  foe: [['bujantai', 9, 4, 2], ['cavalry', 6, 3], ['cavalry', 6, 6], ['horsearcher', 7, 4], ['horsearcher', 8, 6], ['infantry', 5, 5], ['spear', 7, 2], ['spear', 7, 7], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [0, 5]], choose: FIVE,
  win: 'bujantai', bonus: 10,
  turns: [
    [1, [], J(null, '군사를 풀어 쫓으니 시체가 도랑을 메웠다. 그날 밤에는 길에 밧줄을 매어 달아나는 군사를 많이 잡았다.'), G('줄은 말 무릎 높이다. 넘어진 사람은 묶기만 해라. 이름을 물어보고 싶은 사람이 있을 것이다.')],
    [4, [come('cavalry-3', 'cavalry-4')], X('bujantai', '삼만 명이었다. 아침에는 삼만 명이었는데… 왜 내 옆에 아무도 없느냐!')],
    [7, [startle('jurchen'), weaken(0.86, 'bujantai')], J(null, '한 군사가 포로를 묶어 왔다. “죽이려 했더니 몸값을 내겠다며 살려 달라 합니다.” 묶인 사람은 울라의 부잔타이였다.')],
  ],
});

// 1599년 9월. 하다.
export const hada = fight('하다의 성', 'jurchen', `
  fff.....ccccc
  ff......c...c
  f...f...c...c
  ........c...c
  .............
  ........c...c
  f...f...c...c
  ff......c...c
  fff.....ccccc`, {
  name: '하다', me: [['nurhaci', 1, 4]],
  foe: [['menggebulu', 11, 4, 2, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 6, 4], ['cavalry', 6, 2], ['cavalry', 6, 6], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['spear', 9, 4, 0, 'guard'], ['horsearcher', 11, 2, 0, 'guard']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [0, 5]], choose: NINE,
  win: 'menggebulu',
  turns: [
    [1, [], J(null, '앞장서겠다던 아우 슈르가치가 적을 보고 멈추어 섰다. “군사가 나와서 막습니다.” 누르하치가 꾸짖었다. “성에 군사가 없는 줄 알고 왔느냐!”'), G('아우의 군사가 길을 막으니 성을 돌아서 가겠다. 화살은 우리가 맞고, 부끄러움은 아우가 맞아라.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('menggebulu', '아들 셋을 맡기고 도움을 빌었던 내가, 이번에는 그 도우러 온 군사를 팔려 했다. …변명할 말이 없구나.')],
    [8, [startle('jurchen'), weaken(0.86, 'menggebulu')], L('양구리')(null, '양구리가 멩거불루를 사로잡았다.'), J(null, '누르하치는 제 담비 모자와 표범 덧옷을 벗어 입혀 주었다. 군사들은 백성의 물건에 손대지 않았다.')],
  ],
});

// 1607년 9월. 호이파. 성을 세 겹으로 쌓고 버텼다.
export const hoifa = fight('세 겹의 성', 'jurchen', `
  mmmm.....ccccc
  mm...ccc.c...c
  m....c...c...c
  .....c...c....
  ..............
  .....c...c....
  m....c...c...c
  mm...ccc.c...c
  mmmm.....ccccc`, {
  name: '호이파', me: [['nurhaci', 1, 4]],
  foe: [['baindari', 12, 4, 2, 'hold'], ['spear', 6, 3], ['spear', 6, 5], ['infantry', 5, 4], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['infantry', 10, 3, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['archer', 11, 2, 0, 'hold'], ['archer', 11, 6, 0, 'hold']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [0, 3]], choose: NINE,
  win: 'baindari',
  turns: [
    [1, [], J(null, '바인다리는 이쪽에도 저쪽에도 약속을 하고는, 성을 세 겹으로 고쳐 쌓고 말을 뒤집었다. 누르하치는 닷새를 달려 성에 이르렀다.'), G('담을 하나 더 쌓을 때마다 약속도 하나씩 어겼겠지. 담은 셋이고, 문도 셋이다.')],
    [5, [come('archer-1', 'archer-2')], X('baindari', '나는 예허와 건주 사이에서 편안히 살고 싶었을 뿐이다! 그게 그렇게 큰 욕심이냐!')],
    [8, [startle('jurchen'), weaken(0.84, 'baindari')], J(null, '그날로 성을 빼앗아 바인다리 부자를 죽이고 군사를 도륙했으며, 백성은 불러들였다. 호이파는 이렇게 사라졌다.')],
  ],
});

// 1612년 9월. 울라강을 따라 여섯 성을 태웠다.
export const ulaRiver = fight('큰 나무를 베는 법', 'jurchen', `
  ....rr.......
  .f..rr..ccccc
  ....r...c...c
  ........c...c
  .............
  ........c...c
  ....r...c...c
  .f..rr..ccccc
  ....rr.......`, {
  name: '울라', me: [['nurhaci', 1, 4]],
  foe: [['jinzhouUla', 11, 4, 2, 'hold'], ['spear', 6, 3], ['spear', 6, 5], ['infantry', 7, 4], ['horsearcher', 7, 0], ['horsearcher', 7, 8], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['spear', 9, 4, 0, 'guard'], ['cavalry', 11, 2, 0, 'guard']],
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [0, 5]], choose: SONS,
  win: 'jinzhouUla', bonus: 12,
  turns: [
    [1, [], J('nurhaci', '큰 나무를 어찌 단번에 꺾겠느냐. 도끼로 조금씩 찍어 가늘어진 뒤에야 꺾인다. 둘레의 성을 먼저 깎고 서울만 남겨라.'), G('종이 없으면 어찌 주인이고, 백성이 없으면 어찌 임금이겠느냐. 오늘은 저 금주성까지다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('jinzhouUla', '강 건너에 노란 일산이 보입니다. 북소리에 물이 떨릴 지경입니다!')],
    [8, [startle('jurchen'), weaken(0.86, 'jinzhouUla')], J('bujantai', '울라는 곧 은혜로운 아버지의 나라입니다. 양식을 태우는 저 불을 꺼 주실 수 없겠습니까.'), J('nurhaci', '싸움터에서 잡혀 이미 죽은 몸을 내가 길러 임금으로 세우고 세 딸을 주었다. 그런데 일곱 번 맹세를 어기고 내 딸에게 화살을 쏘았느냐!')],
  ],
});

// 1613년 정월. 울라성 앞에서 삼만과 맞붙었다.
export const ulaField = fight('눈보라 같은 화살', 'jurchen', `
  fff.......cccc
  ff........c..c
  ..........c..c
  ..........c...
  ..............
  ..............
  ..........c...
  ..........c..c
  ff........c..c
  fff.......cccc`, {
  theme: 'snow', name: '울라', me: [['nurhaci', 2, 4]],
  foe: [['bujantai', 10, 4, 3], ['spear', 7, 3], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 8, 2], ['infantry', 8, 6], ['infantry', 8, 7], ['archer', 9, 3], ['archer', 9, 5], ['horsearcher', 9, 1], ['cavalry', 12, 4, 0, 'hold'], ['cavalry', 12, 5, 0, 'hold']],
  size: [7, 9], spots: [[3, 3], [3, 4], [3, 5], [2, 3], [2, 5], [1, 4], [1, 5], [3, 6]], choose: SONS,
  win: 'bujantai',
  turns: [
    [1, [], J(null, '울라의 삼만 군사가 걸어서 진을 치고 기다렸다. 아들과 장수들이 싸우자고 졸랐다.'), J('nurhaci', '나는 어려서부터 천 군사 속에 홀로 뛰어들며 살았다. 겁이 나서 말리는 줄 아느냐. 싸우고 싶다면 지금 싸우자!'), G('이기거든 그 기세로 문을 빼앗아라. 쫓아가지 말고, 문이다.')],
    [5, [come('cavalry-1', 'cavalry-2')], J(null, '백 걸음을 사이에 두고 화살이 바람에 날리는 눈처럼 쏟아졌고, 소리는 벌 떼 같았다. 누르하치가 말에서 내려 뛰어들었다.')],
    [8, [startle('jurchen'), weaken(0.84, 'bujantai')], J(null, '부잔타이가 백 명도 안 되는 군사로 돌아오니, 성 위에는 이미 누르하치의 깃발이 서 있고 그는 서문 누각에 앉아 있었다.')],
  ],
});

// 1619년 8월. 마지막으로 남은 예허의 동쪽 성.
export const yeheEast = war('예허의 동쪽 성', 'jurchen', `
  mmmm....ccccc
  mm..c...c...c
  m...c...c...c
  ........c...c
  .............
  ........c...c
  m...c...c...c
  mm..c...c...c
  mmmm....ccccc`, {
  name: '예허', me: [['nurhaci', 1, 4], ['fiongdon', 3, 4]],
  foe: [['gintaisi', 11, 4, 3, 'hold'], ['mashinan', 11, 2, 1, 'hold'], ['spear', 6, 3], ['spear', 6, 5], ['infantry', 7, 4], ['infantry', 9, 4, 0, 'guard'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['cavalry', 6, 1], ['cavalry', 6, 7]],
  names: { musket: '명나라에서 온 총병' },
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: BANNERS.replace('fiongdon ', ''),
  win: 'gintaisi',
  turns: [
    [1, [], J('gintaisi', '나는 한인이 아니다. 똑같은 사내로 나도 손이 있는데 어찌 너에게 항복하겠느냐. 죽기로 싸울 뿐이다.'), G('저 성에서 내 아내가 자랐다. 홍타이지의 외삼촌이 저기 있다. …그래도 올라가야 한다.')],
    [4, [come('cavalry-1', 'cavalry-2')], L('피옹돈')(null, '돌과 불이 쏟아지자 누르하치가 물러나라고 명했다. 피옹돈이 말했다. “성벽에 다 붙었는데 어찌 물러납니까.” 다시 명해도 듣지 않고 끝내 성을 빼앗았다.')],
    [8, [startle('jurchen'), weaken(0.84, 'gintaisi')], J(null, '성이 무너지자 누르하치는 노란 일산을 든 사람을 보내 항복한 사람을 죽이지 말라고 알렸다. 긴타이시는 처자를 데리고 높은 누대에 올랐다.')],
  ],
});
