import { C, G, M, X, come, fight, startle, weaken } from './kit.js';

// 1521년 8월 베오그라드와 1522년 로도스. 증조할아버지가 끝내 얻지 못한 두 성

// 8월 8일. 세 갈래로 쳐서 아랫성을 얻는다.
export const lowerTown = fight('베오그라드의 아랫성', 'hungary', `
  rrrrrrrrrrrrr
  rrrrr.ccccccc
  r....cc....cc
  .....c......c
  ..f.........c
  .....c......c
  ..f..c.....cc
  .....cc...cc.
  ..f....ccc...
  .f.......f...`, {
  me: [['suleiman', 1, 5], ['piriM', 2, 4]],
  foe: [['olahB', 10, 4, 4, 'guard'], ['musket', 6, 3], ['infantry', 6, 4], ['infantry', 7, 6], ['infantry', 8, 3], ['cannon', 11, 5, 0, 'hold']],
  size: [4, 5], spots: [[3, 5], [3, 4], [2, 6]], choose: 'ilyasY ayasP hamonM mustafaC ahmedH',
  win: 'olahB', bonus: 10,
  turns: [
    [1, [startle('hungary')], M(null, '1521년 8월. 도나우강의 섬에 올린 대포가 베오그라드의 성벽을 때렸다. 술탄은 예니체리 오백 명을 배에 태워 보내 강으로 오는 도움을 끊게 했다.'), G('piriM')('놀란 적은 한 차례 움직이지 못합니다. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르십시오.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], X('olahB', '늙은 술탄 메흐메트도 이 벽 앞에서 돌아갔다. 스물여섯 살짜리에게 문을 열 수는 없다!')],
    [6, [weaken(0.9, 'olahB')], M(null, '8월 8일, 세 갈래로 밀어붙이자 수비군은 아랫성에 불을 지르고 언덕 위의 성채로 물러났다.')],
  ],
});

// 성채의 큰 탑을 지뢰로 무너뜨린다.
export const greatTower = fight('성채의 큰 탑', 'hungary', `
  rrrrrrrrrrrrr
  rr...ccccc..r
  ....cc...cc..
  ..f.c.....c..
  ....c.....c..
  .............
  ..f.c.....c..
  ....cc...cc..
  .f...c...c.f.
  ..........f..`, {
  me: [['suleiman', 1, 5], ['piriM', 2, 6]],
  foe: [['moreM', 8, 3, 5, 'guard'], ['olahB', 8, 6, 4, 'guard'], ['musket', 5, 4], ['musket', 5, 6], ['infantry', 5, 5], ['infantry', 6, 7], ['infantry', 6, 2], ['cannon', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [3, 4], [2, 4], [3, 7]], choose: 'ilyasY ayasP baliAga hamonM mustafaC ahmedH kasimP',
  win: 'moreM olahB', bonus: 12,
  turns: [
    [1, [], M(null, '성채는 날마다 포격을 받으면서도 스무 날을 버텼다. 땅굴을 파는 이들이 가장 큰 탑 아래로 들어갔다.'), G('piriM')('벽을 넘으려 하지 마십시오. 먼저 통로를 막은 총병을 떼어 내고 성채를 지키는 두 장수를 물리쳐야 합니다.')],
    [4, [weaken(0.88, 'moreM', 'olahB', 'musket-1', 'musket-2'), startle('hungary')], M(null, '지뢰가 터지고 큰 탑이 무너졌다.')],
    [7, [come('infantry-1', 'infantry-2', 'infantry-3')], X('moreM', '원군은 오지 않는다. 부다의 왕은 편지에 답도 하지 않아.')],
    [9, [weaken(0.88, 'moreM', 'olahB')], C(null, '수비군 안의 세르비아 사람들이 헝가리 사람들과 다투었고, 마침내 문을 열라고 다그쳤다. 8월 말, 베오그라드가 넘어갔다.')],
  ],
});

// 9월 초 로도스. 지뢰가 잉글랜드 보루를 무너뜨린다.
export const englishBastion = fight('로도스, 잉글랜드 보루', 'hospital', `
  .f.....cc...ss
  .......c....ss
  ..f...cc.....s
  ......c......s
  .............s
  ......c......s
  ..f...cc.....s
  .......c....ss
  .f.....cc...ss
  ...f....cccsss`, {
  me: [['suleiman', 1, 4], ['mustafaC', 3, 5]],
  foe: [['bastionKnight', 8, 4, 5, 'guard'], ['martinengo', 10, 4, 5, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 2], ['spear', 8, 6], ['archer', 7, 6], ['musket', 7, 2], ['cannon', 11, 5, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [2, 3], [2, 5], [3, 6], [4, 3]], choose: 'ilyasY ayasP sinanM hamonM piriM ahmedH baliAga kasimP',
  win: 'bastionKnight martinengo', bonus: 13,
  turns: [
    [1, [], M(null, '1522년 여름, 삼백 척의 배가 로도스로 건너갔다. 술탄은 7월 28일 섬에 내렸다. 기사 칠백 명과 군사 수천 명이 세상에서 가장 튼튼하다는 성벽 뒤에 있었다.'), G('mustafaC')('벽이 두껍습니다. 땅굴을 파는 이들이 잉글랜드 보루 밑까지 갔으니, 무너지는 소리가 나면 밀고 들어가십시오.')],
    [3, [weaken(0.88, 'bastionKnight', 'infantry-1', 'infantry-2'), startle('hospital')], M(null, '9월 4일, 잉글랜드 보루 밑에서 지뢰가 터져 벽이 크게 무너졌다. 오스만 군사들이 깃발을 앞세우고 그 틈으로 올라갔다.')],
    [6, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], M(null, '단장 빌리에 드 릴라당이 예배당에서 달려 나왔다. 기사들이 돌격군을 두 시간 만에 밀어냈다.'), X('martinengo', '북 위에 콩을 올려 두어라. 콩이 떨리면 그 밑에서 땅을 파고 있는 것이다.')],
    [9, [weaken(0.88, 'bastionKnight', 'martinengo')], X('bastionKnight', '벽이 없으면 우리가 벽이다. 줄을 메워라!')],
  ],
});

// 9월 하순 총공격. 예니체리 대장이 에스파냐 보루에 깃발을 꽂는다.
export const flagOnWall = fight('9월 하순, 벽 위의 깃발', 'hospital', `
  .f....ccc...ss
  .....cc.c....s
  ..f..c.......s
  .....c..cc...s
  ........cc...s
  .....c..cc...s
  ..f..c.......s
  .....cc.c....s
  .f....ccc...ss
  ...f.....f.sss`, {
  me: [['suleiman', 1, 4], ['baliAga', 3, 4]],
  foe: [['spanishKnight', 8, 4, 6, 'guard'], ['lisleAdam', 11, 5, 5, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 8, 2, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['musket', 6, 1], ['archer', 6, 7], ['cannon', 11, 3, 0, 'hold']],
  size: [7, 8], spots: [[3, 3], [3, 5], [2, 3], [2, 5], [4, 2], [4, 6]], choose: 'ilyasY ayasP sinanM hamonM piriM ahmedH mustafaC kurtogluM kasimP',
  win: { reach: [[10, 3], [10, 4], [10, 5]], to: '에스파냐 보루의 꼭대기' }, bonus: 14,
  turns: [
    [1, [], M(null, '9월 하순 새벽, 잉글랜드와 에스파냐, 프로방스, 이탈리아 보루가 한꺼번에 공격을 받았다. 술탄은 높이 세운 단에서 싸움을 지켜보았다.'), G('baliAga')('술탄의 부대를 표시한 곳까지 움직여 돌격대의 진출을 보여 주십시오. 저희 예니체리가 길을 열겠습니다.')],
    [4, [come('infantry-1', 'infantry-2')], M(null, '예니체리 대장이 에스파냐 보루에 올라 깃발을 꽂았다. 다른 벽을 도우러 간 기사들이 돌아오기 전까지, 깃발은 거기서 펄럭였다.')],
    [7, [come('lisleAdam', 'spear-1', 'spear-2')], X('lisleAdam', '저 깃발을 끌어내려라! 해가 지기 전에 우리 십자가를 다시 세운다.')],
    [10, [weaken(0.86, 'spanishKnight', 'lisleAdam')], M(null, '여섯 시간 뒤 물러나라는 신호가 올랐다. 오스만군이 잃은 사람은 수천 명이었다. 술탄은 크게 노하여 장수들을 벌했다가 곧 거두었다.')],
  ],
});

// 12월 18일. 에스파냐 보루가 뚫린다.
export const lastBastion = fight('겨울비 속의 에스파냐 보루', 'hospital', `
  .f...ccc...css
  ....cc.....css
  ..f.c...c...ss
  ........c....s
  ......f......s
  ........c....s
  ..f.c...c...ss
  ....cc.....css
  .f...ccc...css
  ...f.....f.sss`, {
  me: [['suleiman', 1, 4], ['ahmedH', 3, 4], ['ayasP', 3, 6]],
  foe: [['lisleAdam', 11, 4, 6, 'guard'], ['spanishKnight', 7, 4, 5], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 2], ['spear', 7, 6], ['musket', 9, 3], ['musket', 9, 5], ['archer', 9, 2], ['infantry', 10, 6, 0, 'guard'], ['cannon', 11, 3, 0, 'hold']],
  size: [7, 8], spots: [[2, 3], [2, 5], [3, 3], [3, 5], [1, 6]], choose: 'ilyasY baliAga sinanM hamonM piriM kurtogluM kasimP',
  win: 'lisleAdam spanishKnight', bonus: 14,
  turns: [
    [1, [], M(null, '가을 내내 비가 참호를 채웠다. 12월 18일, 흰 깃발의 짧은 휴전이 깨진 뒤 다시 돌격이 시작되었다.'), G('ahmedH')('안쪽에 새로 쌓은 벽이 있습니다. 바깥의 기사대장부터 꺾고 들어가야 합니다.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('spanishKnight', '화약이 떨어졌으면 돌을 던져라. 돌이 떨어지면 칼이 있다.')],
    [7, [startle('hospital')], M(null, '돌격대가 에스파냐 보루를 빼앗고 도시 안으로 백 걸음 넘게 들어왔다. 도시 사람들이 단장에게 항복하자고 빌었다.')],
    [10, [weaken(0.85, 'lisleAdam', 'spanishKnight')], M(null, '술레이만은 떠나려는 사람은 열이틀 안에 재물과 무기를 가지고 배에 오르고, 남는 사람은 다섯 해 동안 세금을 내지 않는다고 약속했다.')],
  ],
});
