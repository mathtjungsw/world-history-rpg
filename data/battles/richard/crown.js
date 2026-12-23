import { COUNT, DUKE, G, N, X, come, fight, startle, weaken } from './kit.js';

// 1181년부터 1189년까지. 아키텐 영주들의 동맹, 형제의 싸움, 필리프 2세, 그리고 아버지의 마지막. 노게이트의 『사자심왕 리처드』 2장과 3장을 따른다.
const LORDS = { archer: '성벽의 쇠뇌병' };
const ROUTE = { infantry: '루티에', spear: '루티에 창병', cavalry: '루티에 기병', archer: '루티에 쇠뇌병' };

// 1181년 8월. 렉투르
export const lectoure = fight('렉투르의 젊은 자작', 'aquitaine', `
  mm...ccccc..
  m....c...c..
  .....cc..c.f
  ......cc.c..
  .........c..
  ......cc.c..
  .....cc..c..
  m....c...c.f
  mm...ccccc..`, {
  me: [['richard', 2, 4]],
  foe: [['vezian', 8, 4, 3, 'hold'], ['spear', 6, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 4, 2], ['infantry', 4, 6], ['cavalry', 4, 4], ['cavalry', 8, 3, 0, 'hold'], ['cavalry', 8, 5, 0, 'hold']],
  names: { ...LORDS, infantry: '가스코뉴 보병' },
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'vezian',
  turns: [
    [1, [], N(null, '1181년 여름이 끝날 무렵 리처드가 가스코뉴로 내려가 로마뉴의 으뜸 도시 렉투르를 차지했다. 젊은 자작 베지앵은 아직 기사도 되지 못한 나이였다.'), X('vezian', '저는 아직 박차도 달지 못했습니다. 그래도 제 땅입니다.')],
    [5, [come('cavalry-2', 'cavalry-3')]],
    [8, [weaken(0.88, 'vezian')], N(null, '8월 중순, 베지앵이 생스베르로 와서 고개를 숙였다. 리처드는 선선히 받아 주고 제 손으로 그를 기사로 만들었다.')],
  ],
});

// 1182년 4월 11일. 페리괴의 퓌생프롱. 몇 사람만으로
export const puySaintFront = fight('일요일의 퓌생프롱', 'aquitaine', `
  ff...ccccc..
  f....c...c..
  .....c.c.cc.
  ..f..c.....c
  ...........c
  .....c.....c
  .....c.c.cc.
  f....c...c..
  ff...ccccc..`, {
  me: [['richard', 2, 4]],
  foe: [['eliasPerigord', 10, 4, 3, 'hold'], ['infantry', 5, 4, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 5, 0, 'guard'], ['infantry', 8, 2, 0, 'hold'], ['infantry', 8, 6, 0, 'hold'], ['spear', 8, 4, 0, 'hold']],
  names: { ...LORDS, infantry: '페리괴 민병' },
  size: [3, 4], spots: [[2, 3], [2, 5], [1, 4], [3, 4]], choose: DUKE,
  win: 'eliasPerigord',
  bonus: 8,
  turns: [
    [1, [], N(null, '1182년 4월 11일 일요일. 페리고르의 엘리가 적의 편을 든다는 것을 알아챈 공작은 몇 사람만 데리고 곧장 퓌생프롱을 덮쳤다.'), G('richard')('성벽에 사람이 다 오르기 전에 문을 넘는다. 여덟 턴 안에 끝내면 더 좋다.')],
    [4, [come('infantry-2', 'infantry-3')]],
    [6, [startle('aquitaine')], N(null, '책은 그가 “몇 사람과 함께 사내답게” 이 요새를 얻었다고 적었다.')],
  ],
});

// 1182년 5월. 생티리에와 피에르뷔피에르
export const pierreBuffiere = fight('피에르뷔피에르의 열이틀', 'aquitaine', `
  ff..rrr......
  f...rr..cccc.
  ....rr.cc..c.
  ........c..c.
  ...........c.
  ....rr..c..c.
  ....rr.cc..c.
  f...rr..cccc.
  ff..rrr......`, {
  me: [['richard', 2, 4], ['mauleonR', 2, 3]],
  foe: [['buffiereLord', 10, 4, 3, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 4], ['cavalry', 9, 3, 0, 'hold'], ['cavalry', 9, 5, 0, 'hold'], ['cavalry', 12, 7]],
  names: LORDS,
  size: [4, 5], spots: [[2, 5], [1, 4], [1, 3], [1, 5], [2, 2]], choose: DUKE,
  win: 'buffiereLord',
  turns: [
    [1, [], N(null, '이제 영주들의 속셈은 다 드러났다. 음유 시인 베르트랑 드 보른이 노래로 그들을 부추기고 있었다. 리처드는 엑시되유와 생티리에를 거쳐 피에르뷔피에르 앞에 섰다.'), G('mauleonR')('강 건너 문 앞이 좁습니다. 건너기 전에 저쪽 보병을 불러내시지요.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [weaken(0.88, 'buffiereLord')], N(null, '열이틀 만에 이 성도 떨어졌다. 아버지와 두 형제가 군대를 이끌고 오고 있었다.')],
  ],
});

// 1182년 7월 초. 페리괴. 아버지와 형제가 함께 에워쌌다.
export const perigueux = fight('네 부자의 페리괴', 'aquitaine', `
  ..f....cccccc
  .......c..c.c
  .......c.cc.c
  ......cc....c
  ............c
  ......cc....c
  .......c.cc.c
  ..rrr..c..c.c
  .rrrrr.cccccc`, {
  me: [['richard', 2, 4], ['youngHenry', 2, 5]],
  foe: [['eliasPerigord', 11, 4, 4, 'hold'], ['aimarLimoges', 9, 4, 1, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['cavalry', 5, 2], ['cavalry', 5, 6]],
  names: { ...LORDS, infantry: '페리괴 민병' },
  size: [5, 6], spots: [[2, 3], [1, 4], [3, 4], [1, 5], [1, 3]], choose: DUKE,
  win: 'eliasPerigord',
  turns: [
    [1, [], N(null, '1182년 7월, 헨리 2세와 젊은 왕이 와서 리처드와 함께 페리괴를 에워쌌다. 젊은 왕은 오는 길에 리모주의 수도사들에게 큰 환영을 받았다.'), X('youngHenry', '이 땅 사람들은 나를 보면 웃는데, 네 이름을 들으면 문을 닫더구나.'), X('richard', '문을 닫으면 여는 법을 가르치면 됩니다.')],
    [5, [come('aimarLimoges', 'infantry-1')]],
    [8, [startle('aquitaine')], N(null, '페리고르의 엘리가 항복하고 성벽을 헐었고, 리모주의 에마르도 화해를 청했다.')],
  ],
});

// 1182년 11월. 블랑자크와 샬레
export const blanzac = fight('블랑자크의 늦가을', 'aquitaine', `
  .f........f.
  ......cccc..
  f....cc..c..
  ......c..cc.
  ...........c
  ......c..cc.
  f....cc..c..
  ......cccc..
  .f........f.`, {
  me: [['richard', 2, 4]],
  foe: [['guilhemAngouleme', 10, 4, 3, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['cavalry', 4, 2], ['cavalry', 4, 6], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 5, 0, 'hold']],
  names: LORDS,
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'guilhemAngouleme',
  turns: [
    [1, [], N(null, '불그랭이 어린 딸 하나만 남기고 죽자, 공작은 그 딸을 돌보는 권리를 주장했다. 그러나 동생 기욤과 에마르가 앙굴렘은 자기들 것이라며 버텼다.'), X('guilhemAngouleme', '형의 땅을 갓난 계집아이와 푸아투 사람에게 넘기란 말인가.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [weaken(0.88, 'guilhemAngouleme')], N(null, '11월 초 블랑자크가 떨어졌다. 샬레의 성은 주인 올리비에가 그에게 맞서 문을 걸어 잠갔다.')],
  ],
});

// 1183년 2월 12일. 고르의 교회. 이틀을 달려왔다.
export const gorre = fight('고르의 교회로 이틀', 'aquitaine', `
  ff........ff
  f..........f
  .....f......
  .......cc...
  .......cc.f.
  ............
  .....f......
  f..........f
  ff........ff`, {
  me: [['richard', 1, 4]],
  foe: [['raymondBrun', 9, 4, 3, 'hold'], ['aimarLimoges', 10, 3, 1, 'hold'], ['infantry', 6, 3], ['infantry', 6, 4], ['infantry', 9, 2, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['cavalry', 10, 6]],
  names: ROUTE,
  size: [3, 4], spots: [[1, 3], [1, 5], [0, 4], [2, 4]], choose: DUKE,
  win: 'raymondBrun',
  bonus: 8,
  turns: [
    [1, [], N(null, '1183년 2월 12일. 리모주 남쪽 고르에서 “갈색” 레몽의 루티에들이 마을 사람들이 숨은 교회를 에워싸고 있었다. 리처드는 푸아티에 너머에서 이틀을 거의 쉬지 않고 달려왔다.'), G('richard')('말들이 지쳤다. 달아나는 놈은 못 쫓으니, 지금 여기서 붙잡아야 한다.')],
    [4, [come('infantry-3', 'spear-1')]],
    [6, [startle('aquitaine')], N(null, '레몽의 조카가 공작의 손에 쓰러졌다. 붙잡힌 루티에들은 비엔강에 던져지거나 칼에 죽거나 눈을 잃었다. 잔인한 벌이었지만 수도원장은 교회를 턴 자들의 마땅한 값이라고 적었다.')],
  ],
});

// 1183년 봄. 리모주. 형 젊은 헨리와 조프루아가 지켰다.
export const limogesBrothers = fight('형들이 지키는 리모주', 'aquitaine', `
  f......cc.ccc
  .......c....c
  ......c..c..c
  .......c.c..c
  ............c
  .......c.c..c
  ......c..c..c
  .......c....c
  f......cc.ccc`, {
  me: [['richard', 1, 4]],
  foe: [['youngHenry', 11, 4, 4, 'hold'], ['geoffreyBrittany', 10, 3, 1, 'hold'], ['aimarLimoges', 10, 5, 0, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 5, 1], ['cavalry', 5, 7]],
  names: { ...ROUTE, spear: '리모주 민병', archer: '나무 성벽의 쇠뇌병' },
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 3]], choose: DUKE,
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '교회 여섯 채를 헐어 만든 나무 성벽이 믿기 어려운 빠르기로 리모주를 둘렀다. 그 안에 젊은 왕 헨리와 브르타뉴의 조프루아가 있었다.'), X('youngHenry', '아우야, 성벽 위에서 보니 네가 꽤 작아 보이는구나.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], G('richard')('성을 얻는 싸움이 아니다. 나올 때마다 막고, 아버지의 군대가 자리를 잡게 하자.')],
    [8, [come('geoffreyBrittany')], N(null, '성벽에서 날아온 화살이 아버지의 옷까지 꿰뚫었다. 품팔이꾼에게 줄 돈이 떨어지자 젊은 왕은 성자의 무덤까지 털었다.')],
  ],
});

// 1183년 봄. 생통주에서 브르타뉴 국경까지 루티에를 몰아냈다.
export const saintongeChase = fight('성난 멧돼지', 'aquitaine', `
  ...f.....rr..
  .........r...
  .f......rr...
  ........r....
  .....f.......
  ........r...f
  ..f.....rr...
  .........r...
  ....f....rr..`, {
  me: [['richard', 2, 4], ['mauleonR', 2, 3]],
  foe: [['curbaran', 11, 4, 4, 'hold'], ['infantry', 6, 2], ['infantry', 6, 6], ['spear', 7, 4], ['cavalry', 10, 2], ['cavalry', 10, 6], ['archer', 10, 3], ['archer', 10, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 6, 0, 'hold']],
  names: ROUTE,
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5], [3, 4]], choose: DUKE,
  win: 'curbaran',
  turns: [
    [1, [], N(null, '리처드는 리모주의 포위를 아버지에게 맡기고 생통주로 달려갔다. 쿠르바랑이라는 이교도 같은 이름을 쓰는 우두머리의 무리가 그 땅을 휩쓸고 있었다.'), N(null, '적인 시인 베르트랑도 이렇게 노래했다. “쫓기고 다친 멧돼지도 저이보다 사납지는 않다. 그런데도 제 길에서 벗어나는 법이 없구나.”')],
    [5, [come('infantry-3', 'infantry-4')]],
    [8, [startle('aquitaine')], N(null, '공작은 루티에들을 푸아투 서쪽을 가로질러 브르타뉴의 경계 너머로 몰아냈다.')],
  ],
});

// 1183년 6월. 다시 엑스. 이 성을 에워싸고 있을 때 형의 죽음을 들었다.
export const aixeAgain = fight('엑스에 온 소식', 'aquitaine', `
  fff....rrrr
  f......r...
  ..f....r.cc
  .......r.cc
  ...........
  .......r.cc
  ..f....r.cc
  f......r...
  ff.....rrrr`, {
  me: [['richard', 2, 4]],
  foe: [['aixeCaptain', 9, 4, 4, 'hold'], ['infantry', 5, 2], ['infantry', 5, 6], ['spear', 7, 4, 0, 'hold'], ['cavalry', 8, 2, 0, 'hold'], ['cavalry', 8, 6, 0, 'hold'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 10, 4, 0, 'hold']],
  names: ROUTE,
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'aixeCaptain',
  turns: [
    [1, [], N(null, '젊은 왕이 몇 주 전에 빼앗은 엑스를 리처드가 다시 에워쌌다. 일곱 해 전에 얻었던 바로 그 성이었다.'), G('richard')('길은 전과 같다. 다리 하나, 문 하나.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('aquitaine')], N(null, '그때 소식이 왔다. 6월 11일, 형 젊은 헨리가 열병으로 죽었다는 것이었다. 동맹은 머리를 잃었다.'), X('richard', '……문을 두드리는 걸 멈춰라. 잠깐이면 된다.')],
  ],
});

// 1183년 6월 30일부터 7월 6일. 오트포르. 베르트랑 드 보른
export const hautefort = fight('음유 시인의 성', 'aquitaine', `
  mm........mmm
  m.......ccccm
  ...f...cc..cm
  ........c.ccm
  ............c
  ........c.ccm
  ...f...cc..cm
  m.......ccccm
  mm........mmm`, {
  me: [['richard', 2, 4], ['alfonsoAragon', 2, 5]],
  foe: [['bertranBorn', 11, 4, 4, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['archer', 9, 2, 0, 'guard']],
  names: LORDS,
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 3], [1, 5], [3, 4]], choose: DUKE,
  win: 'bertranBorn',
  turns: [
    [1, [], N(null, '1183년 6월 30일, 아라곤의 왕 알폰소가 리처드를 도와 오트포르를 에워쌌다. 노래로 온 땅을 싸움판으로 만든 베르트랑 드 보른의 성이었다.'), X('bertranBorn', '나는 큰 사람들이 늘 다투기를 바랐소. 그 소원이 우리 집 문 앞까지 올 줄은 몰랐지!')],
    [5, [come('infantry-1', 'infantry-2')], G('alfonsoAragon')('저 시인의 말에 홀리면 한 턴을 잃는다오. 가까이 갈 때는 여럿이 함께 가시오.')],
    [8, [weaken(0.88, 'bertranBorn')], N(null, '이레 만인 7월 6일, 성이 떨어지고 시인은 정복자 앞에 끌려왔다.')],
  ],
});

// 1184년 3월. 엑시되유. 메르카디에가 역사에 처음 나온다. 리처드는 가지 않았다.
export const excideuil = fight('메르카디에의 등장', 'aquitaine', `
  ..f.....f...
  .......cc.c.
  f......c....
  .........c..
  ......c..c..
  .........c..
  f......c....
  .......cc.c.
  ..f.....f...`, {
  me: [['mercadier', 2, 4]],
  foe: [['excideuilCaptain', 8, 4, 3, 'hold'], ['spear', 6, 4, 0, 'guard'], ['infantry', 5, 2], ['infantry', 5, 6], ['cavalry', 9, 2], ['cavalry', 9, 6], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 6, 0, 'guard']],
  names: { ...LORDS, infantry: '엑시되유 민병' },
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: DUKE,
  win: 'excideuilCaptain',
  turns: [
    [1, [], N(null, '1184년 사순절 둘째 주의 첫날. “공작의 보호를 받는” 메르카디에라는 우두머리와 그 무리가 에마르의 땅을 가로질러 엑시되유를 덮쳤다.'), X('mercadier', '내 이름은 외울 필요 없소. 앞으로 열다섯 해 동안 지겹게 들을 테니.')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [7, [weaken(0.88, 'excideuilCaptain')], N(null, '도시와 둘레의 마을이 모질게 털렸다. 싸움을 품으로 파는 이 사람은 끝까지 리처드를 떠나지 않았다.')],
  ],
});

// 1184년 여름. 조프루아와 존이 푸아투로 쳐들어왔다.
export const brothersRaid = fight('두 아우의 침입', 'aquitaine', `
  .....rr...f..
  f....rr......
  .....r.......
  ....rr....f..
  .............
  ....rr.......
  .....r....f..
  f....rr......
  .....rr...f..`, {
  me: [['richard', 2, 4], ['mercadier', 2, 5]],
  foe: [['geoffreyBrittany', 11, 4, 4, 'hold'], ['john', 11, 5, 2, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 5], ['infantry', 8, 2], ['infantry', 8, 6], ['spear', 9, 4], ['archer', 10, 3], ['archer', 10, 6], ['cavalry', 11, 1, 0, 'hold']],
  name: '조프루아와 존의 편', names: { cavalry: '브르타뉴 기사' },
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 5], [1, 3], [3, 4]], choose: COUNT,
  win: 'geoffreyBrittany john',
  turns: [
    [1, [], N(null, '아버지는 아키텐을 막내 존에게 주라고 했다. 리처드는 이틀 생각할 시간을 달라 하고는 밤에 말을 달려 돌아가 버렸다. 1184년 6월, 조프루아와 존이 큰 군대를 모아 그의 땅으로 태우며 들어왔다.'), X('john', '형님, 아버지가 주신다고 하셨어요. 그러니까 이건 제 땅이에요!')],
    [5, [come('cavalry-3', 'john')]],
    [8, [startle('aquitaine')], N(null, '리처드도 가만있지 않고 브르타뉴를 되갚아 쳤다. 가을에 아버지가 세 아들을 잉글랜드로 불러 사람들 앞에서 화해시켰다.')],
  ],
});

// 1186년 봄. 케르시. 툴루즈 백작 레몽
export const quercy = fight('케르시의 봄', 'aquitaine', `
  ..m....rrr...
  .......rr....
  f.......r..f.
  .......rr....
  .............
  ......rr.....
  f.....r....f.
  ......rr.....
  ..m...rrr....`, {
  me: [['richard', 2, 4], ['mercadier', 2, 3]],
  foe: [['raymondToulouse', 11, 4, 4, 'hold'], ['cavalry', 9, 3], ['cavalry', 8, 5], ['spear', 9, 4], ['archer', 9, 2], ['archer', 9, 6], ['infantry', 10, 3], ['infantry', 10, 5], ['cavalry', 12, 1, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  name: '툴루즈',
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5], [3, 4]], choose: COUNT,
  win: 'raymondToulouse',
  turns: [
    [1, [], N(null, '1186년, 아버지에게 받은 돈으로 군대를 모은 리처드가 툴루즈의 레몽에게서 케르시를 되찾으러 갔다.'), G('mercadier')('강가의 길을 막고 있군. 가운데 여울 하나면 됩니다.')],
    [5, [come('cavalry-3', 'cavalry-4')]],
    [8, [startle('aquitaine')], N(null, '레몽은 필리프에게 거듭 사람을 보내 도움을 빌었지만 아무도 오지 않았다. 케르시의 넓은 땅이 리처드에게 넘어왔다.')],
  ],
});

// 1187년 6월. 샤토루. 필리프의 군대를 앞에 두고 버텼다.
export const chateauroux = fight('샤토루의 열흘', 'capet', `
  cccc.......f.
  c..c.........
  c..cc....f...
  c...c........
  c............
  c...c........
  c..cc....f...
  c..c.........
  cccc.......f.`, {
  me: [['richard', 2, 4], ['john', 2, 5]],
  foe: [['philippe', 12, 4, 4, 'hold'], ['desBarres', 10, 4, 2], ['spear', 8, 3], ['spear', 8, 5], ['cavalry', 10, 2], ['cavalry', 10, 6], ['archer', 9, 3], ['archer', 9, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[3, 3], [3, 5], [3, 4], [2, 3], [1, 4]], choose: COUNT,
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '1187년 6월, 프랑스의 젊은 왕 필리프가 베리로 쳐들어와 샤토루를 에워쌌다. 성안에는 리처드와 막내 존이 있었다.'), X('philippe', '땅은 서두르지 않는 사람의 것이 됩니다. 천천히 하지요.')],
    [4, [come('spear-1', 'spear-2')], G('richard')('성벽을 등지고 싸워라. 아버지가 오신다.')],
    [8, [come('infantry-1', 'infantry-2')], N(null, '헨리 2세의 군대가 오자 두 왕은 강을 사이에 두고 마주 섰다. 줄을 서고도 끝내 칼을 맞대지 않은 채 두 해의 휴전을 맺었다.')],
  ],
});

// 1188년 봄. 뤼지냥의 조프루아와 랑코뉴의 조프루아. 다시 타유부르
export const taillebourgAgain = fight('다시 선 타유부르', 'aquitaine', `
  ..f....rcrcrcmm
  .......rcrcrccm
  .......rcrcrccm
  ..f....rcrcrccm
  ...............
  .......rcrcrccm
  ..f....rcrcrccm
  .......rcrcrccm
  .......rcrcrcmm`, {
  me: [['richard', 2, 4], ['mercadier', 2, 5]],
  foe: [['rancogne', 12, 4, 4, 'hold'], ['geoffrey', 9, 4, 2, 'hold'], ['cavalry', 5, 2], ['cavalry', 5, 6], ['spear', 6, 4], ['spear', 8, 4, 0, 'hold'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['infantry', 11, 4, 0, 'hold']],
  names: LORDS,
  size: [5, 6], spots: [[2, 3], [1, 4], [3, 4], [1, 5], [1, 3]], choose: COUNT,
  win: 'rancogne',
  turns: [
    [1, [], N(null, '1188년, 십자가를 받은 리처드가 떠나지 못하게 붙든 것은 자기 땅이었다. 뤼지냥의 조프루아가 그의 벗을 죽였고, 랑코뉴의 조프루아도 다시 일어섰다. 헐었던 타유부르는 그사이 다시 서 있었다.'), X('rancogne', '아홉 해 전에는 우리가 먼저 나갔지. 이번에는 안 나간다.')],
    [5, [come('geoffrey', 'cavalry-1', 'cavalry-2')]],
    [9, [startle('aquitaine')], N(null, '리처드는 이 성을 두 번째로 얻었다. 항복한 사람들에게는 십자가를 받고 성지로 가는 것을 값으로 내게 했다. 뤼지냥의 조프루아는 정말로 바다를 건너 아크레로 갔다.')],
  ],
});

// 1188년 봄. 툴루즈 땅의 성 열일곱
export const seventeenCastles = fight('성 열일곱 채', 'aquitaine', `
  ..ccc...f....
  ..c.c........
  .........ccc.
  f........c.c.
  .............
  .............
  f.......ccc..
  ..ccc...c.c..
  ..c.c........
  ........f....`, {
  me: [['richard', 1, 4], ['mercadier', 1, 5]],
  foe: [['raymondToulouse', 12, 5, 4, 'hold'], ['seilhun', 9, 5, 2, 'hold'], ['archer', 3, 0, 0, 'guard'], ['spear', 3, 1, 0, 'hold'], ['archer', 3, 7, 0, 'guard'], ['spear', 3, 8, 0, 'hold'], ['archer', 10, 2, 0, 'guard'], ['infantry', 10, 3, 0, 'hold'], ['archer', 9, 6, 0, 'guard'], ['infantry', 9, 7, 0, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 5]],
  name: '툴루즈',
  size: [6, 7], spots: [[1, 3], [1, 6], [2, 4], [2, 5], [0, 4], [0, 5]], choose: COUNT,
  win: 'raymondToulouse seilhun',
  turns: [
    [1, [], N(null, '레몽이 리처드의 땅에서 온 장사꾼들을 붙잡아 가두고 눈을 멀게 했다. 리처드는 브라방송을 이끌고 툴루즈 땅으로 들어가 성을 잇달아 얻었다.'), G('mercadier')('성이 많아 보여도 서로 멀찍이 떨어져 있소. 하나씩 먹어 치웁시다.')],
    [5, [come('spear-1', 'spear-2')], N(null, '장사꾼들을 가두라고 부추긴 페트뤼스 세일룅이 붙잡혔다. 레몽이 순례자 기사 둘을 잡아 바꾸자고 했지만 리처드는 거절했다. 순례자라는 것만으로 풀려나야 할 사람들이라는 것이었다.')],
    [9, [startle('aquitaine')], N(null, '열일곱 번째 성이 떨어졌을 때 툴루즈의 성문이 눈앞에 있었다. 놀란 레몽은 필리프에게 매달렸다.')],
  ],
});

// 1188년 여름. 샤토루 성문. 말에서 떨어진 리처드를 억센 푸주한이 구했다.
export const chateaurouxGate = fight('푸주한이 구한 백작', 'capet', `
  ff...f..cccc
  f.......c..c
  ........c..c
  .......cc..c
  ...........c
  .......cc..c
  ........c..c
  f.......c..c
  ff...f..cccc`, {
  me: [['richard', 6, 4]],
  foe: [['desBarres', 10, 4, 4], ['cavalry', 3, 4], ['cavalry', 3, 3], ['cavalry', 3, 5], ['spear', 8, 4], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard']],
  names: { cavalry: '먹이를 구하러 나갔던 기사' },
  size: [4, 5], spots: [[5, 4], [6, 3], [6, 5], [5, 3], [5, 5]], choose: COUNT,
  win: { hold: 8 },
  turns: [
    [1, [], N(null, '필리프가 물러가며 샤토루를 기욤 데 바르에게 맡겼다. 어느 날 먹이를 구하러 나갔던 군사들이 돌아와 보니 성문을 리처드가 막고 있었다.'), G('richard')('앞뒤로 끼지 않게 조심해라. 등을 맞대고 싸운다.')],
    [4, [come('infantry-1', 'infantry-2')], N(null, '그들은 길을 뚫고 들어가 안의 벗들을 데리고 다시 몰려나왔다.')],
    [6, [weaken(0.88, 'desBarres')], N(null, '말에서 떨어진 백작을 억센 푸주한 한 사람이 끌어냈다. 책은 그 고마운 사람의 이름을 적어 두지 않았다.')],
  ],
});

// 1188년 여름. 레로슈. 방돔 백작의 성
export const lesRoches = fight('트루에서 레로슈로', 'capet', `
  mmm......mmm
  mm...f..ccmm
  m.......c.cm
  ........c.cm
  ...........m
  ........c.cm
  rrr.....c.cm
  rrrr..f.ccmm
  rrrrr....mmm`, {
  me: [['richard', 1, 4]],
  foe: [['rochesCaptain', 9, 4, 4, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['cavalry', 4, 1]],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [0, 3]], choose: COUNT,
  win: 'rochesCaptain',
  turns: [
    [1, [], N(null, '아버지와 아들은 트루에서 필리프의 큰 군대에 따라잡힐 뻔했다. 마을은 불탔지만, 리처드는 가까운 레로슈의 성을 쳐서 앙갚음했다.'), X('richard', '타 버린 마을 하나에 성 하나. 셈은 맞춰야지.')],
    [4, [come('cavalry-3')]],
    [7, [weaken(0.88, 'rochesCaptain')], N(null, '기사 스물다섯과 군사 마흔이 성과 함께 붙잡혔다.')],
  ],
});

// 1188년 8월 말. 망트 앞. 데 바르를 붙잡았으나 달아났다.
export const mantes = fight('망트 앞의 기사들', 'capet', `
  ..f........rr
  ..........rr.
  f.........r..
  ......f...r..
  .............
  ..........r..
  f...f.....r..
  ..........rr.
  ...f.......rr`, {
  me: [['richard', 2, 4], ['mandevilleW', 2, 5]],
  foe: [['desBarres', 8, 4, 4], ['drogoMello', 11, 4, 3, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cavalry', 9, 2], ['cavalry', 9, 6], ['infantry', 9, 3], ['infantry', 9, 5], ['archer', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 5], [3, 4], [1, 3]], choose: COUNT,
  win: 'desBarres',
  turns: [
    [1, [], N(null, '필리프가 망트에 있다는 말에 리처드가 그곳을 치자고 했다. 윌리엄 드 맨더빌과 함께 나간 그 앞을 프랑스의 기사 몇이 막았다.'), X('desBarres', '푸아투 백작! 지난번 말에서 떨어지신 데는 다 나으셨소?')],
    [4, [come('drogoMello')]],
    [7, [weaken(0.85, 'desBarres')], N(null, '리처드가 데 바르를 붙잡고 기사의 말만 믿고 풀어 두었는데, 데 바르는 시종의 말을 타고 달아나 버렸다. 두 사람의 다툼은 바다 건너까지 이어진다.')],
  ],
});

// 1189년 6월. 라페르테베르나르. 필리프와 함께 아버지의 성을 쳤다.
export const ferteBernard = fight('라페르테베르나르', 'plantagenet', `
  f...rr......
  ....rr..cccc
  .....r.cc..c
  .......c...c
  ...........c
  .....r.c...c
  ....rr.cc..c
  ....rr..cccc
  f...rr......`, {
  me: [['richard', 2, 4], ['philippe', 2, 5]],
  foe: [['ferteConstable', 10, 4, 4, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 6], ['cavalry', 6, 4]],
  name: '헨리 2세',
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 5], [3, 4], [1, 3]], choose: COUNT,
  win: 'ferteConstable',
  turns: [
    [1, [], N(null, '1189년 6월, 마지막 회담도 깨졌다. 늙은 왕은 알리스를 존에게 주겠다고 말했고, 리처드는 필리프 곁에 섰다. 왕이 르망으로 물러가는 동안 필리프가 라페르테의 성을 쳤다.'), X('philippe', '아버지의 성을 치는 기분이 어떠십니까?'), X('richard', '열여섯 살 때 해 봤소. 그때도 좋지는 않았소.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [weaken(0.88, 'ferteConstable')], N(null, '성을 맡은 사람은 용감하게 버틴 끝에 항복했다. 둘레의 성들은 스스로 리처드에게 문을 열었다.')],
  ],
});

// 1189년 6월 12일. 르망. 마셜이 리처드의 말을 찔렀다.
export const leMans = fight('르망의 불과 마셜', 'plantagenet', `
  cc.cc......f.
  c...c........
  c......f.....
  c...c........
  cc.cc........
  .............
  ..f.......f..
  .............
  ........f....`, {
  me: [['richard', 2, 5]],
  foe: [['marshalW', 9, 4, 5], ['henry2', 12, 4, 3, 'hold'], ['desRoches', 7, 5, 2], ['cavalry', 7, 3], ['cavalry', 8, 7], ['spear', 6, 6, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 6, 2, 0, 'guard'], ['infantry', 11, 5, 0, 'hold']],
  name: '헨리 2세',
  size: [4, 5], spots: [[2, 6], [1, 5], [2, 7], [1, 6], [3, 5]], choose: COUNT,
  win: 'marshalW',
  turns: [
    [1, [], N(null, '1189년 6월 12일. 르망이 불타고 늙은 왕이 달아났다. 리처드는 아버지의 몸이 다치는 일이 없게 하려고 갑옷도 없이 홑옷에 쇠모자만 쓰고 앞장서 뒤쫓았다.'), G('richard')('아버지께는 손대지 마라. 뒤를 막는 기사들만 물리치면 된다.')],
    [4, [come('infantry-2')], N('richard', '마셜, 신의 발에 걸고, 나를 죽이지 마시오! 나는 맨몸이니 그건 나쁜 짓이오.'), N('marshalW', '죽이지 않소. 악마더러 죽이라지요!')],
    [7, [weaken(0.88, 'marshalW')], N(null, '마셜의 창은 리처드의 말을 찔렀다. 말이 그 자리에서 쓰러졌고, 뒤쫓기는 거기서 끝났다.'), N('richard', '너희가 다 망쳤다. 정신 나간 바보들 같으니!')],
  ],
});

// 1189년 7월 3일. 투르
export const tours = fight('투르의 강물', 'plantagenet', `
  .f.....f.....
  .............
  f...........f
  rrrrr..rrrrrr
  rrrrr..rrrrrr
  ...ccc.cccc..
  ...c......c..
  ...c..c...c..
  ...c......c..
  ...cccccccc..`, {
  me: [['richard', 6, 1], ['philippe', 7, 1]],
  foe: [['toursCaptain', 7, 8, 4, 'hold'], ['spear', 6, 5, 0, 'guard'], ['archer', 5, 5, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 5, 6, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['spear', 6, 7, 0, 'hold'], ['cavalry', 4, 8, 0, 'hold'], ['cavalry', 9, 8, 0, 'hold'], ['archer', 9, 5, 0, 'guard']],
  name: '헨리 2세',
  size: [6, 7], spots: [[5, 1], [8, 1], [6, 0], [5, 2], [7, 2], [6, 2]], choose: COUNT,
  win: 'toursCaptain',
  turns: [
    [1, [], N(null, '1189년 7월, 왕의 성들이 하나씩 넘어왔다. 강물이 줄어든 루아르를 건너 필리프와 리처드의 군대가 투르로 다가갔다.'), G('richard')('다리는 두 줄뿐이다. 앞사람이 쓰러지면 뒷사람이 바로 메워라.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [9, [startle('plantagenet')], N(null, '7월 3일 투르가 떨어졌다. 이튿날, 말 위에 겨우 앉은 늙은 왕이 필리프가 내민 조건을 모두 받아들였다.')],
  ],
});
