import { A, B, COAST, DANUBE, G, P, RYMNIK, X, come, fight, startle, weaken } from './kit.js';

// 두 번의 튀르크 전쟁(1773~1774년, 1787~1789년)

// 1773년 5월. 새벽잠을 자던 수보로프의 천막 앞까지 튀르크 기병이 들이닥쳤다.
export const oltenitaDawn = fight('올테니차의 새벽 손님', 'ottoman', `
  ..f......f..rrr
  ............rrr
  ...f........rrr
  .............rr
  .............rr
  .............rr
  ...f........rrr
  ............rrr
  ..f......f..rrr`, {
  us: '수보로프 부대', name: '투르투카이의 튀르크군',
  me: [['suvorov', 3, 4]],
  foe: [['bimPasha', 11, 4, 4], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 9, 1], ['cavalry', 9, 7], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 4], [1, 3]], choose: DANUBE,
  win: 'bimPasha', bonus: 9,
  turns: [
    [1, [], B(null, '강을 건너 치려고 준비하던 날 새벽, 튀르크군이 먼저 강을 건너왔다. 기병 육백에 보병 삼백이었다.'), G('저쪽에서 먼저 와 주다니, 배를 젓는 수고를 덜었군. 다 들어오게 두었다가 옆을 쳐라!')],
    [3, [come('infantry-1', 'infantry-2'), weaken(0.87, 'cavalry-1', 'cavalry-2', 'cavalry-3')], B(null, '코사크가 물러나는 척 끌어들이고, 기병이 옆에서 덮쳤다.')],
    [6, [startle('ottoman')], B(null, '튀르크군은 배를 찾아 강가로 몰렸고, 대장 빔 파샤까지 사로잡혔다. 수보로프는 바로 그날 밤 강을 건너기로 했다.')],
  ],
});

// 같은 날 밤. 투르투카이 1차
export const turtukaiNight = fight('투르투카이의 첫 번째 밤', 'ottoman', `
  rrrr.....mmmmm
  rrr....c....mm
  rrr...cc.....m
  rrr..........m
  rrr........c.c
  rrr..........c
  rrr..........c
  rrr...cc...c.c
  rrr....c....mm
  rrrr.....mmmmm`, {
  theme: 'night', us: '열일곱 척의 배', name: '투르투카이',
  me: [['suvorov', 3, 5], ['ribock', 3, 3]],
  foe: [['turtukaiBey', 12, 5, 3, 'hold'], ['cannon', 7, 2, 0, 'guard'], ['cannon', 7, 7, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 8, 5], ['cavalry', 10, 3], ['cavalry', 10, 6], ['infantry', 11, 4, 0, 'hold'], ['musket', 11, 7, 0, 'guard']],
  size: [6, 7], spots: [[3, 4], [3, 6], [3, 2], [3, 7], [4, 5]], choose: DANUBE,
  win: 'turtukaiBey',
  turns: [
    [1, [], B(null, '배 열일곱 척에 보병 칠백 명. 기병은 말과 함께 헤엄쳤다. 소가 끄는 수레를 이리저리 몰아 낮 동안 먼지를 크게 일으켜 두었다.'), X('ribock', '위쪽 진영은 제가 맡겠습니다. 물살이 우리를 너무 멀리 데려가지만 않는다면요.')],
    [3, [weaken(0.85, 'cannon-1', 'cannon-2')], B(null, '빼앗은 대포가 터지면서 수보로프는 오른쪽 다리를 다쳤다. 그래도 맨 앞에서 참호로 뛰어들었다.')],
    [6, [startle('ottoman'), come('infantry-3')], B(null, '세 진영이 차례로 무너졌다. 깃발 여섯, 대포 열여섯 문, 배 쉰 척을 얻었다. 마을은 불태우고 주민은 강 건너로 옮겼다.')],
  ],
});

// 1773년 6월. 투르투카이 2차. 열병에 걸려 두 사람의 부축을 받으며 싸웠다.
export const turtukaiAgain = fight('두 사람의 부축', 'ottoman', `
  rrr...f...mmmmm
  rr......cc...mm
  rr.....c..c...m
  rr.....c..c....
  rr......cc.....
  rr.............
  rr.............
  rr......f...c..
  rr..........c..
  rrr...f....cccc`, {
  theme: 'night', us: '세 줄의 배', name: '투르투카이',
  me: [['suvorov', 2, 5], ['ribock', 4, 4]],
  foe: [['saryMehmed', 13, 5, 4, 'hold'], ['infantry', 7, 3], ['infantry', 8, 5], ['musket', 8, 2, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['cavalry', 11, 4], ['cavalry', 11, 6], ['cavalry', 12, 3], ['infantry', 12, 7, 0, 'guard'], ['cannon', 13, 7, 0, 'guard']],
  size: [6, 7], spots: [[3, 5], [3, 6], [2, 4], [2, 6], [3, 3]], choose: DANUBE,
  win: 'saryMehmed',
  turns: [
    [1, [], A(null, '열병을 앓던 수보로프는 두 사람에게 기대어 걸었다. 목소리가 약해 장교 한 사람이 곁에서 명령을 다시 외쳐 주어야 했다.')],
    [3, [weaken(0.86, 'musket-1', 'musket-2', 'infantry-1')], B(null, '리보크가 덜 지은 네모난 보루를 빼앗아 버텼다. 적은 세 시간 동안 되찾으려고 달려들었다.'), X('ribock', '벽이 낮아서 좋은 점도 있습니다. 누가 오는지 잘 보이거든요!')],
    [6, [startle('ottoman'), weaken(0.86, 'saryMehmed')], P(null, '눈부신 갑옷을 입고 앞장선 사리 메흐메트 파샤가 쓰러지자 튀르크군은 진영을 버리고 달아났다.')],
  ],
});

// 1773년 9월. 히르소바의 별 모양 보루
export const hirsovaTrap = fight('히르소바의 거짓 후퇴', 'ottoman', `
  rrrrrrrrrrrrrr
  ....rr........
  .cc...........
  .c.c..r.......
  .c.c..r..f....
  .cc...........
  ......r.......
  ......r..f....
  ccc...........
  c.c...rr......`, {
  us: '히르소바 수비대', names: { infantry: '유럽식 훈련을 받은 예니체리' },
  me: [['suvorov', 2, 4], ['motchebelov', 3, 1]],
  foe: [['hirsovaPasha', 12, 5, 4, 'hold'], ['cavalry', 8, 2], ['cavalry', 8, 6], ['cavalry', 9, 5], ['infantry', 10, 3], ['infantry', 10, 5], ['infantry', 10, 7], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 6, 0, 'guard'], ['cavalry', 12, 3, 0, 'hold']],
  size: [6, 7], spots: [[2, 3], [1, 9], [3, 5], [4, 4], [4, 6]], choose: DANUBE,
  win: 'hirsovaPasha',
  turns: [
    [1, [], B(null, '튀르크군 만 명이 프랑스식으로 석 줄을 맞추어 다가왔다. 코사크는 겁먹은 척 물러나 보루 사이로 길을 내주었다.'), G('대포를 가려라. 우리가 달아나는 줄 알게 하라. 가까이, 더 가까이….')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2', 'infantry-3')], A(null, '바로 앞에서 포도탄이 터졌다. 그래도 튀르크군은 보루 울타리까지 달려들었다.'), X('motchebelov', '냇물을 건너 옆을 칩니다. 신발이 젖는 건 나중에 생각하지요!')],
    [7, [startle('ottoman'), come('cavalry-4')], B(null, '튀르크군은 천 명 넘게 잃고 달아났고, 후사르가 말이 지칠 때까지 뒤쫓았다. 러시아군은 열 명이 죽었다.')],
  ],
});

// 1774년 6월. 코즐루자로 가는 숲속 외길
export const kozludzhiWood = fight('코즐루자의 숲길', 'ottoman', `
  ffffffffffffff
  ffff..ffff..ff
  fff....ff....f
  .............f
  ..............
  .............f
  fff....ff....f
  ffff..ffff..ff
  ffffffffffffff`, {
  us: '앞장선 부대', names: { infantry: '알바니아 보병', musket: '예니체리' },
  me: [['suvorov', 1, 4]],
  foe: [['janissaryAga', 12, 4, 4, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 9, 4], ['musket', 6, 2], ['musket', 6, 6], ['musket', 10, 3, 0, 'guard'], ['musket', 10, 5, 0, 'guard'], ['cavalry', 11, 2], ['cavalry', 11, 6]],
  size: [5, 7], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [0, 4], [2, 3]], choose: DANUBE,
  win: 'janissaryAga',
  turns: [
    [1, [], B(null, '숲을 지나는 길은 하나뿐이고 좁았다. 찌는 듯한 더위에 병사들은 전날부터 먹지도 자지도 못했다.')],
    [3, [come('infantry-3')], B(null, '앞서간 기병이 되밀려 왔다. 튀르크군이 수보로프를 둘러쌌으나, 빠른 말 덕분에 겨우 빠져나왔다.'), G('내 말이 나보다 똑똑하군. 자, 숲이 좁으면 저들도 좁다. 보병은 나무 사이로 나아가라!')],
    [6, [startle('ottoman'), weaken(0.86, 'janissaryAga')], B(null, '숲을 다 뚫고 나가자, 맞은편 언덕 위로 튀르크군 사만의 진영이 펼쳐졌다.')],
  ],
});

// 같은 날 오후. 소나기 뒤의 코즐루자
export const kozludzhiRain = fight('소나기 뒤의 코즐루자', 'ottoman', `
  ff.....rr..cccc
  f......rr..c..c
  .......r......c
  ..............c
  ..............c
  .......r......c
  ..............c
  .......r......c
  f......rr..c..c
  ff.....rr..cccc`, {
  us: '팔천 명', name: '대재상의 군대',
  me: [['suvorov', 1, 5]],
  foe: [['kozludzhiPasha', 13, 5, 4, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 5], ['cavalry', 6, 7], ['infantry', 9, 3], ['infantry', 9, 6], ['cavalry', 10, 1], ['cavalry', 10, 8], ['musket', 11, 4, 0, 'guard'], ['musket', 11, 6, 0, 'guard'], ['cannon', 12, 3, 0, 'guard'], ['cannon', 12, 7, 0, 'guard']],
  size: [6, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [1, 3], [1, 7]], choose: DANUBE,
  win: 'kozludzhiPasha', bonus: 12,
  turns: [
    [1, [], B(null, '소나기가 쏟아졌다. 러시아군은 더위를 씻었지만, 튀르크군은 긴 옷이 물을 먹고 주머니에 넣은 화약이 젖었다.'), G('하늘이 우리 편 화약만 가려 주었다. 네모꼴로, 두 줄로, 앞으로!')],
    [4, [weaken(0.86, 'musket-1', 'musket-2', 'cannon-1', 'cannon-2')], B(null, '예니체리가 네모꼴 사이를 칼을 들고 뚫고 지나갔으나, 뒷줄이 그들을 막아 냈다.')],
    [7, [startle('ottoman'), weaken(0.88, 'kozludzhiPasha')], B(null, '골짜기 이쪽에서 포탄이 진영으로 쏟아졌다. 튀르크군은 대포 스물아홉 문과 깃발 백일곱 개를 두고 슘라로 달아났다. 한 달 뒤 전쟁이 끝났다.')],
  ],
});

// 1787년 10월. 킨부른의 모래톱. 다 내릴 때까지 기다린 뒤 참호를 쳤다.
export const kinburnTrenches = fight('킨부른의 열다섯 참호', 'ottoman', `
  sssssssssssssss
  ccc.........sss
  c.c...f.......s
  ..c............
  ...............
  ..c............
  c.c...f.......s
  ccc.........sss
  sssssssssssssss`, {
  theme: 'sand', us: '킨부른 수비대', name: '상륙군',
  me: [['suvorov', 2, 4]],
  foe: [['kinburnAga', 12, 4, 4, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 8, 4], ['infantry', 8, 2], ['infantry', 8, 6], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['engineerFrench', 13, 4, 1, 'hold'], ['cannon', 11, 3, 0, 'guard'], ['cannon', 11, 5, 0, 'guard']],
  size: [5, 7], spots: [[3, 4], [3, 3], [3, 5], [1, 4], [1, 3], [1, 5]], choose: COAST,
  win: 'kinburnAga',
  turns: [
    [1, [], B(null, '오차코프에서 건너온 튀르크군이 모래톱에 내려 참호를 열다섯 줄이나 팠다. 배도 돌려보냈다. 수보로프는 교회에 앉아 있었다.'), B('suvorov', '방해하지 마라. 모두 다 내리게 두어라.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'infantry-3')], B(null, '오후 세 시, 성문이 열리고 총공격이 시작되었다. 참호 열 줄을 빼앗았으나, 바다의 배 육백 문이 옆구리를 쏘아 댔다.')],
    [7, [startle('ottoman'), come('musket-1', 'musket-2')], X('kinburnAga', '배는 이미 떠났다! 바다로 갈 수 없으니 앞으로 가라!')],
  ],
});

// 같은 날 저녁. 총병 노비코프가 수보로프를 구한 뒤 세 번째 공격
export const kinburnDusk = fight('총병 노비코프', 'ottoman', `
  sssssssssssssss
  ss..........sss
  ....f.....f...s
  ...............
  ...............
  ...............
  ....f.....f...s
  ss..........sss
  sssssssssssssss`, {
  theme: 'night', us: '킨부른 수비대', name: '상륙군',
  me: [['suvorov', 4, 4], ['novikov', 2, 4]],
  foe: [['kinburnAga', 13, 4, 3, 'hold'], ['swordTurk', 6, 4, 3], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 8, 2], ['infantry', 8, 6], ['musket', 8, 4], ['musket', 10, 3, 0, 'guard'], ['musket', 10, 5, 0, 'guard'], ['infantry', 11, 4], ['infantry', 12, 3, 0, 'hold'], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: COAST,
  win: 'swordTurk kinburnAga',
  turns: [
    [1, [], B(null, '밀려나던 수보로프는 말고삐를 쥔 두 사람을 코사크로 알고 말을 달라고 했다. 튀르크 병사였다. 칼이 올라갔다.'), X('novikov', '저기 우리 장군님이 계신다! 이쪽이다, 모두 이쪽으로!')],
    [4, [weaken(0.85, 'infantry-1', 'infantry-2', 'swordTurk')], B(null, '옆구리에 포도탄을 맞고도 돌아온 수보로프는 팔에 또 총을 맞았다. 바닷물로 상처를 씻고 제 목도리로 묶었다.')],
    [7, [startle('ottoman'), come('infantry-6', 'infantry-7')], B(null, '사십 리 밖에서 달려온 기병까지 보태 세 번째로 쳤다. 튀르크군은 바닷물에 목까지 잠겨 밤을 새웠다.')],
  ],
});

// 1788년 7월. 오차코프 앞. 명령 없이 싸움을 키우다 목에 총을 맞고 물러났다. 진 싸움이라 버티기로 옮겼다.
export const ochakovSortie = fight('오차코프의 목덜미', 'ottoman', `
  ccccc...ssssss
  c...c....sssss
  c.........ssss
  c...c.........
  ccccc.........
  ..............
  .....rr.......
  ....rr........
  ..............
  ....f.....f...`, {
  us: '왼쪽 날개', name: '오차코프 수비대',
  me: [['suvorov', 9, 7]],
  foe: [['ochakovPasha', 3, 2, 4, 'hold'], ['infantry', 6, 4], ['infantry', 7, 5], ['infantry', 7, 3], ['cavalry', 8, 4], ['musket', 6, 5], ['musket', 5, 4], ['infantry', 5, 2, 0, 'hold'], ['infantry', 6, 2, 0, 'hold'], ['cannon', 4, 4, 0, 'guard'], ['cavalry', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[8, 7], [10, 7], [9, 8], [8, 8], [10, 8], [11, 7]], choose: COAST,
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '포위가 길어지던 1788년 여름, 수비대가 성 밖으로 나왔다. 수보로프는 척탄병을 이끌고 곧바로 맞붙었다.')],
    [3, [come('infantry-4', 'infantry-5')], B(null, '밀려나는 병사들 앞에서 수보로프가 땅에 몸을 던졌다. “멈춰라! 맞은 건 너희가 아니라 나다!”')],
    [5, [come('cavalry-2')], B(null, '총알이 목을 꿰뚫었다. 포툠킨은 물러나라는 명령을 네 번이나 보내야 했다. 오백 명을 잃었다.'), G('부끄럽구나. 한 발도 못 뺏고 목만 내주었다. …다들 살아서 물러나라. 그게 명령이다.')],
  ],
});

// 1789년 7월. 폭샤니로 가는 길. 푸트나강의 기병 싸움
export const putnaRiver = fight('갑니다, 수보로프', 'ottoman', `
  ff......rr....f
  f.......rr.....
  ........r......
  ...............
  ........r......
  ........rr.....
  ...............
  f.......rr.....
  ff......rr....f`, {
  us: '연합군', name: '오스만 파샤의 군대',
  me: [['suvorov', 3, 4], ['coburg', 2, 5]],
  foe: [['osmanPashaF', 13, 4, 4, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 6], ['cavalry', 7, 4], ['cavalry', 10, 1], ['cavalry', 10, 7], ['cavalry', 10, 3], ['cavalry', 10, 5], ['horsearcher', 11, 4], ['infantry', 12, 3, 0, 'guard'], ['infantry', 12, 5, 0, 'guard']],
  size: [6, 8], spots: [[2, 3], [3, 3], [3, 5], [2, 4], [1, 4], [1, 5]], choose: RYMNIK,
  win: 'osmanPashaF', bonus: 11,
  turns: [
    [1, [], B(null, '코부르크가 도와 달라고 하자 답장은 두 마디였다. “갑니다. 수보로프.” 백육십 리 진흙 길을 스물여덟 시간에 걸어왔다.'), X('coburg', '아침에 만나자고 세 번 청했더니, 기도 중이다, 식사 중이다, 주무신다더군. 그러고는 작전표만 왔소.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3')], B(null, '푸트나강 가에서 튀르크 기병 삼천을 쫓아내고 오스만 파샤의 천막을 불태웠다.')],
    [7, [startle('ottoman'), come('cavalry-6', 'cavalry-7')], X('osmanPashaF', '러시아군이 여기 있을 리가 없다. 오스트리아군이 옷을 갈아입은 것이다!')],
  ],
});

// 1789년 8월 1일. 폭샤니와 성 스피리돈 수도원
export const focsaniAbbey = fight('폭샤니의 수도원', 'ottoman', `
  ff....f....cccc
  f..........c...
  ...........c...
  ....f...c......
  ........c......
  ........c......
  ....f...c......
  ...........c...
  f..........c...
  ff....f....cccc`, {
  us: '연합군', name: '폭샤니',
  me: [['suvorov', 2, 4], ['coburg', 2, 6]],
  foe: [['fokshaniAga', 13, 5, 4, 'hold'], ['cavalry', 6, 1], ['cavalry', 6, 8], ['infantry', 7, 4], ['infantry', 7, 5], ['musket', 8, 3, 0, 'guard'], ['musket', 8, 6, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['musket', 12, 3, 0, 'guard'], ['musket', 12, 7, 0, 'guard'], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[1, 4], [1, 5], [1, 6], [2, 5], [1, 3], [1, 7]], choose: RYMNIK,
  win: 'fokshaniAga',
  turns: [
    [1, [], B(null, '길을 버리고 늪과 덤불을 지나 옆으로 나타나자, 튀르크군이 판 참호는 엉뚱한 쪽을 보고 있었다.')],
    [4, [weaken(0.85, 'musket-1', 'musket-2', 'cannon-1', 'cannon-2')], B(null, '참호를 빼앗은 뒤 달아난 예니체리 수백 명이 성 스피리돈 수도원에 들어가 문을 닫았다.'), X('coburg', '담이 높소. 대포를 문 앞까지 끌고 와야겠소. 나란히 놓읍시다, 우리 것과 당신 것을.')],
    [7, [startle('ottoman'), come('infantry-3')], B(null, '문이 부서지고 화약고가 터졌다. 담벼락 조각이 수보로프와 코부르크의 머리 위로 날아갔다. 튀르크군은 그를 ‘토팔 파샤’, 절름발이 장군이라 불렀다.')],
  ],
});

// 1789년 9월 22일 아침. 림니크 싸움의 첫 진영
export const tirguCukuli = fight('투르고쿠쿨리의 골짜기', 'ottoman', `
  ....f......cccc
  ...........c..c
  .....rr.......c
  ......rr......c
  ...............
  ......rr.......
  .....rr...f....
  ....rr.........
  ..........f..ff
  ....f.......fff`, {
  us: '연합군', name: '대재상의 군대',
  me: [['suvorov', 1, 4], ['karaczay', 2, 7]],
  foe: [['tirguPasha', 13, 3, 4, 'hold'], ['cavalry', 7, 1], ['cavalry', 7, 4], ['cavalry', 8, 7], ['cavalry', 9, 8], ['infantry', 9, 4], ['infantry', 10, 3], ['musket', 11, 2, 0, 'guard'], ['musket', 11, 4, 0, 'guard'], ['cannon', 12, 1, 0, 'guard'], ['cannon', 12, 4, 0, 'guard'], ['cavalry', 11, 6]],
  size: [6, 8], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [1, 6]], choose: RYMNIK,
  win: 'tirguPasha',
  turns: [
    [1, [], B(null, '적은 구만, 우리는 이만 오천. 나무에 올라가 적진을 살핀 수보로프는 밤사이에 강을 건너 옆을 치기로 했다.'), B('suvorov', '적이 많다고? 저희끼리 걸려 넘어질 만큼 많지는 않으니 안됐지만, 그쯤은 되겠지.')],
    [4, [weaken(0.86, 'cannon-1', 'cannon-2', 'musket-1', 'musket-2')], B(null, '골짜기 앞에서 멈칫한 척탄병이 곧 비탈을 달려 올라 대포를 빼앗았다. 두 부대 사이의 빈틈은 카라차이가 메웠다.'), X('karaczay', '한 번 더? 일곱 번째라고? 좋다, 말이 숨 쉴 동안만 기다려라!')],
    [7, [startle('ottoman'), come('cavalry-5')], B(null, '한낮에 반 시간을 쉬었다. 병사들은 우물가에서 물을 마셨다.')],
  ],
});

// 같은 날 오후. 숲 앞의 덜 판 참호를 기병으로 뛰어넘었다.
export const rymnikForest = fight('숲 앞의 얕은 참호', 'ottoman', `
  ......f...ffffr
  ..........ffffr
  ........c..fffr
  ........c...ffr
  ............f.r
  ...............
  ............f.r
  ........c...ffr
  ........c..fffr
  ......f...ffffr`, {
  us: '연합군', name: '대재상의 군대',
  me: [['suvorov', 1, 4], ['coburg', 1, 6]],
  foe: [['cenazeHasan', 13, 5, 4, 'hold'], ['infantry', 8, 4], ['infantry', 8, 5], ['infantry', 8, 6], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 7, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cavalry', 6, 1], ['cavalry', 6, 8], ['musket', 11, 4], ['musket', 11, 6], ['infantry', 12, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 5], [0, 4], [0, 6]], choose: RYMNIK,
  win: 'cenazeHasan', bonus: 12,
  turns: [
    [1, [], B(null, '크린구 메일로르 숲 앞에서 튀르크군은 아직 삽을 들고 참호를 파고 있었다. 수보로프는 기병에게 참호를 뛰어넘으라고 했다.'), X('coburg', '기병으로 참호를? …그대가 하자는데, 이상하게 될 것 같소.')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2', 'infantry-3')], B(null, '기병이 얕은 참호를 넘어 예니체리 속으로 뛰어들고, 보병이 총검으로 뒤따랐다.')],
    [7, [startle('ottoman'), weaken(0.86, 'cenazeHasan')], B(null, '병든 대재상이 코란을 들고 병사들 앞을 막아섰지만, 아무도 멈추지 않았다. 만 오천이 죽었고 포로는 사백뿐이었다.')],
  ],
});
