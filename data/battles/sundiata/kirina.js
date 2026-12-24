import { E, G, K, X, come, fight, startle, weaken } from './kit.js';

// 1235년 무렵의 키리나와 그 뒤. 이븐 할둔은 말리의 왕 마리 자타가 소소를 눌렀다고만 적었다. 자세한 모습은 모두 그리오의 노래에서 왔다.

// 키리나의 아침. 니제르강 가의 벌판에서 두 군대가 만났다.
export const kirinaMorning = fight('키리나의 아침', 'sosso', `
  rr...........f
  rr..f.........
  r........f....
  r.............
  ..............
  .....f........
  ..............
  r.............
  r........f....
  rr..f.........
  rr...........f`, {
  me: [['sundiata', 2, 5], ['fakoli', 4, 5]],
  foe: [['sossoBalla', 11, 5, 5, 'hold'], ['smithChief', 9, 3, 3], ['sofaChief', 9, 8, 3], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 7, 7], ['spear', 8, 4], ['spear', 8, 6], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9]],
  size: [7, 8], spots: [[3, 4], [3, 6], [3, 3], [3, 7], [2, 4], [2, 6], [2, 3]], choose: 'tiramakan franKamara kamandjan mandingBory siaraKonate kolonkan ballaFasseke faonyConde nanaTriban singbinMara wagadouRider memaRider',
  win: 'smithChief sofaChief', bonus: 10,
  turns: [
    [1, [], E(null, '해가 뜨자 북이 울렸다. 두 군대가 강가의 넓은 벌판을 메웠고, 순디아타는 한가운데에 섰다.'), X('fakoli', '아내를 빼앗긴 그날부터 이 아침만 기다렸소. 앞줄은 나에게 맡기시오.')],
    [3, [come('cavalry-1', 'cavalry-2')], K(null, '가나의 힘이 스러진 뒤 이웃의 소소 사람들이 그 땅을 누르고 사람들을 노예로 삼았다. 그 뒤 말리의 백성이 크게 불어났다.')],
    [5, [weaken(0.86, 'smithChief', 'sofaChief')], X(null, '파콜리가 소소의 대장장이 부대를 갈랐다. 한때 그가 이끌던 사람들이었다.')],
    [7, [come('spear-1', 'spear-2')], X('sossoBalla', '아버지가 계신 곳까지 밀려서는 안 된다. 줄을 다시 세워라!')],
  ],
});

// 흰 수탉의 발톱을 박은 화살
export const kirinaArrow = fight('흰 수탉의 발톱', 'sosso', `
  ff.......ff.mm
  f...........mm
  .....f.......m
  ..............
  ..............
  ....f....f....
  ..............
  ..............
  .....f.......m
  f...........mm
  ff.......ff.mm`, {
  me: [['sundiata', 2, 5], ['fakoli', 3, 3], ['ballaFasseke', 1, 5]],
  foe: [['soumaoro', 11, 5, 5, 'hold'], ['sossoBalla', 9, 6, 4], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 3], ['spear', 8, 5], ['spear', 8, 7], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9], ['infantry', 10, 5, 1, 'guard']],
  size: [8, 9], spots: [[3, 4], [3, 6], [3, 7], [2, 4], [2, 6], [4, 4], [4, 6]], choose: 'tiramakan franKamara mandingBory kamandjan kolonkan siaraKonate nanaTriban faonyConde singbinMara wagadouRider memaRider',
  win: 'soumaoro',
  turns: [
    [1, [], E(null, '수마오로는 말 위에서 아들과 파콜리 사이의 싸움을 지켜보고 있었다. 그의 머리가 모든 투구 위로 솟아 보였다.'), G('발톱 화살이 닿을 때까지 다가가야 한다. 앞을 막은 창병부터 걷어 내자. 화살은 하나뿐이다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'archer-1')], X('soumaoro', '스무 나라의 왕을 꺾은 나다. 기어다니던 아이가 활을 들고 왔느냐?')],
    [6, [startle('sosso'), weaken(0.82, 'soumaoro')], E(null, '흰 수탉의 며느리발톱을 박은 화살이 수마오로의 어깨를 스쳤다. 겨우 긁혔을 뿐인데, 그는 몸에서 힘이 빠져나가는 것을 느끼고 크게 외쳤다.')],
    [8, [weaken(0.86, 'soumaoro', 'sossoBalla')], E(null, '커다란 검은 새 한 마리가 싸움터 위로 날아갔다. 수마오로가 말 머리를 돌렸다. 소소의 군대가 뒤따라 무너졌다.')],
  ],
});

// 쿨리코로로 달아나는 두 사람을 뒤쫓았다.
export const koulikoro = fight('쿨리코로로 가는 길', 'sosso', `
  mmmf.....rrr.
  mm........rr.
  m....f....rr.
  ..........rr.
  .............
  ....m........
  ..........rr.
  m....f....rr.
  mm......m.rrr
  mmmf...mmm.rr`, {
  me: [['sundiata', 1, 4], ['fakoli', 2, 5]],
  foe: [['sossoBalla', 11, 4, 5, 'hold'], ['sofaChief', 9, 5, 3], ['cavalry', 7, 3], ['cavalry', 7, 6], ['spear', 9, 3], ['spear', 9, 7], ['infantry', 6, 4], ['archer', 11, 5, 0, 'guard'], ['infantry', 12, 3, 0, 'guard']],
  size: [6, 7], spots: [[1, 3], [1, 5], [2, 3], [2, 4], [3, 4], [1, 6]], choose: 'tiramakan mandingBory memaRider kolonkan ballaFasseke kamandjan wagadouRider franKamara siaraKonate nanaTriban',
  win: 'sossoBalla', bonus: 10,
  turns: [
    [1, [], E(null, '순디아타와 파콜리는 가장 빠른 말을 골라 하루 밤낮을 쫓았다. 수마오로와 소소 발라는 지친 말을 버리고 쿨리코로의 산 쪽으로 달아났다.'), G('건널목 너머에 소소 발라가 있다. 다리처럼 좁은 여울이니, 먼저 이쪽의 기병을 떼어 놓고 건너자.')],
    [4, [come('infantry-2', 'archer-1')], X('sossoBalla', '아버지, 먼저 가십시오! 여기는 제가 막겠습니다.')],
    [7, [weaken(0.86, 'sossoBalla')], E(null, '파콜리가 소소 발라를 말에서 끌어 내렸다. 수마오로는 산비탈의 검은 동굴 쪽으로 멀어졌다.')],
  ],
});

// 수마오로의 도읍 소소. 하루아침에 무너졌다.
export const sossoCity = fight('소소의 하루아침', 'sosso', `
  ff....ccccccc
  f.....ccccccc
  ....f.ccccccc
  ......ccccccc
  ......c......
  ......ccccccc
  ....f.ccccccc
  f.....ccccccc
  ff....ccccccc`, {
  me: [['sundiata', 1, 4], ['ballaFasseke', 1, 3]],
  foe: [['noumounkeba', 10, 4, 5, 'hold'], ['smithChief', 8, 3, 3, 'guard'], ['spear', 7, 4, 1, 'guard'], ['spear', 7, 2, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['archer', 9, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'guard'], ['infantry', 5, 1], ['infantry', 5, 7]],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 3], [3, 4], [3, 5], [1, 5]], choose: 'fakoli franKamara siaraKonate kolonkan kamandjan tiramakan mandingBory faonyConde nanaTriban singbinMara wagadouRider',
  win: 'noumounkeba',
  turns: [
    [1, [], E(null, '높은 성벽을 두른 도시 소소. 왕이 돌아오지 않자 집안사람 누문케바가 성을 맡았다. 순디아타는 아침에 사다리를 세우게 했다.'), E('ballaFasseke', '저 가운데 솟은 일곱 층 탑이 왕의 집입니다. 이곳에서 지낸 해를 하루도 잊지 못합니다. 길은 제가 압니다.')],
    [4, [come('smithChief', 'archer-3')], X('noumounkeba', '왕께서는 돌아오신다. 언제나 다시 나타나셨다! 문을 지켜라.')],
    [7, [weaken(0.86, 'noumounkeba', 'smithChief')], E(null, '문 하나가 열리자 군대가 도시로 밀려들었다. 해가 중천에 오르기 전에 소소는 무너졌다.')],
  ],
});
