import { G, KING, LATE, N, V, X, come, fight, startle, weaken } from './kit.js';

// 1194년부터 1199년까지. 감옥에서 돌아온 왕이 필리프 2세에게 빼앗긴 땅을 되찾는다. 노게이트의 『사자심왕 리처드』와 호브든의 연대기를 따른다.
const LORDS = { archer: '성벽의 쇠뇌병' };

// 1194년 3월 25일. 노팅엄. 바깥문
export const nottinghamGate = fight('나팔 소리의 노팅엄', 'plantagenet', `
  f....rcccccmm
  .....rc...ccm
  .....rcc..c.c
  .....rc...c.c
  ............c
  .....rc...c.c
  .....rcc..c.c
  .....rc...ccm
  f....rcccccmm`, {
  me: [['richard', 2, 4], ['chesterR', 2, 3]],
  foe: [['murdoc', 9, 4, 4, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 4, 2], ['infantry', 4, 6], ['cavalry', 4, 4], ['infantry', 8, 3, 0, 'hold'], ['spear', 8, 5, 0, 'hold']],
  name: '존의 편', names: LORDS,
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5], [3, 5]], choose: 'mercadier marshalW chauvigny turnhamR leicesterR longchampW miloPin blondelN hubertW davidH',
  win: 'murdoc',
  turns: [
    [1, [], N(null, '1194년 3월 25일, 네 해 만에 돌아온 왕이 나팔과 뿔피리를 요란하게 울리며 노팅엄에 닿았다. 존의 편인 수비대는 속임수라고 여기고 활을 쏘았고, 왕의 발치에서 사람들이 쓰러졌다.'), G('chesterR')('왕이 돌아오셨다고 아무리 외쳐도 안 믿습니다. 보여 줄 수밖에요.')],
    [4, [come('spear-2')]],
    [8, [weaken(0.88, 'murdoc')], N(null, '성난 왕이 곧장 성으로 달려들었다. 기사 하나가 왕의 쇠뇌에 쓰러지고, 바깥문들이 불탔다.')],
  ],
});

// 1194년 3월 26일부터 28일. 노팅엄의 바위 성
export const nottinghamKeep = fight('내가 왕인가, 아닌가', 'plantagenet', `
  c.....cccmmmm
  c....cc..cmmm
  .....c....ccm
  .....c..c...c
  ............c
  .....c..c...c
  .....c....ccm
  c....cc..cmmm
  c.....cccmmmm`, {
  me: [['richard', 1, 4], ['davidH', 1, 3]],
  foe: [['wendeval', 11, 4, 5, 'hold'], ['spear', 5, 4, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 5, 0, 'guard'], ['infantry', 7, 4, 0, 'hold'], ['spear', 8, 2, 0, 'hold'], ['spear', 8, 6, 0, 'hold'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['cavalry', 10, 3, 0, 'hold'], ['infantry', 10, 5, 0, 'hold']],
  name: '존의 편', names: LORDS,
  size: [6, 7], spots: [[1, 5], [2, 4], [0, 4], [2, 3], [2, 5]], choose: 'mercadier marshalW chauvigny turnhamR leicesterR longchampW miloPin blondelN hubertW chesterR',
  win: 'wendeval',
  turns: [
    [1, [], N(null, '이튿날 왕은 돌 던지는 기계를 세우고, 밖에서 붙잡은 존의 군사 몇을 성에서 잘 보이는 곳에 매달았다.'), G('davidH')('안쪽 문을 셋이나 지나야 합니다. 하나를 열 때마다 숨을 고르십시오.')],
    [5, [come('infantry-1', 'spear-2', 'spear-3')], N(null, '점심을 먹는 왕에게 성에서 두 사람이 와서 얼굴을 한참 들여다보았다.'), N('richard', '어떠냐, 내가 왕이냐?')],
    [9, [startle('plantagenet')], N(null, '3월 28일, 성을 맡은 두 사람이 나와 무릎을 꿇었다. 이튿날 왕은 처음 보는 셔우드 숲을 거닐고 아주 마음에 들어 했다.')],
  ],
});

// 1194년 5월. 베르뇌유. 필리프가 물러갔다.
export const verneuil = fight('베르뇌유의 벽', 'capet', `
  ff....f....ff
  f...........f
  ........ccc..
  ........c.cc.
  ...........c.
  ........c.cc.
  ........ccc..
  f...........f
  ff....f....ff`, {
  me: [['richard', 1, 4], ['marshalW', 1, 5]],
  foe: [['drogoMello', 7, 4, 5], ['spear', 6, 3], ['spear', 6, 5], ['archer', 7, 2], ['archer', 7, 6], ['infantry', 5, 4], ['cavalry', 9, 1], ['cavalry', 9, 7], ['cavalry', 11, 1, 0, 'hold']],
  names: { infantry: '성을 에워싼 보병' },
  size: [5, 6], spots: [[1, 3], [2, 4], [0, 4], [2, 5], [2, 3]], choose: 'mercadier marshalW chauvigny turnhamR leicesterR mauleonR longchampW miloPin welshCaptain blondelN',
  win: 'drogoMello',
  turns: [
    [1, [], N(null, '5월, 바르플뢰르에 내린 왕을 사람들이 춤과 노래로 맞았다. “신이 힘차게 우리를 도우러 오셨다. 프랑스 왕은 이제 갈 것이다!” 필리프는 베르뇌유를 에워싸고 있었다.'), G('marshalW')('성을 에워싼 군대는 등이 비어 있습니다. 뒤를 치지요.')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('capet')], N(null, '왕이 가까이 오자 필리프는 늘 그랬듯 물러갔다.')],
  ],
});

// 1194년 5월 말. 보몽르로제
export const beaumont = fight('보몽르로제', 'capet', `
  ff...rr..mmmm
  f....rr.cccmm
  .....r..c.cmm
  .....r.cc..cm
  ...........cm
  .....r.cc..cm
  .....r..c.cmm
  f....rr.cccmm
  ff...rr..mmmm`, {
  me: [['richard', 2, 4]],
  foe: [['beaumontLord', 10, 4, 4, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 4, 2], ['cavalry', 4, 6], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold']],
  names: LORDS,
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: KING,
  win: 'beaumontLord',
  turns: [
    [1, [], N(null, '왕은 필리프에게 붙은 것으로 보이는 보몽르로제의 성으로 달려들었다.'), X('beaumontLord', '감옥에서 못 나오실 줄 알았습니다. 다들 그렇게 말했습니다!')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [weaken(0.88, 'beaumontLord')], N(null, '성이 떨어졌다. 왕은 이어 퐁드라르슈와 엘뵈프에 성을 쌓아 센강 왼쪽 길을 단단히 했다.')],
  ],
});

// 1194년 6월 13일. 로슈. 나바라의 군대와 함께
export const loches = fight('로슈의 큰 탑', 'capet', `
  mm.....mccccc
  m......cc...c
  .......c..c.c
  ......cc....c
  ............c
  ......cc....c
  .......c..c.c
  m......cc...c
  mm.....mccccc`, {
  me: [['richard', 2, 4], ['sanchoN', 2, 5]],
  foe: [['lochesCaptain', 11, 4, 5, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['cavalry', 4, 2], ['cavalry', 4, 6], ['spear', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold']],
  names: LORDS,
  size: [6, 7], spots: [[2, 3], [1, 4], [1, 5], [1, 3], [3, 4]], choose: KING,
  win: 'lochesCaptain',
  bonus: 12,
  turns: [
    [1, [], N(null, '왕비 베렌가리아의 오라비 나바라의 산초가 나바라와 브라방의 군대를 이끌고 북으로 올라왔다. 산초는 아버지가 돌아가셨다는 소식에 곧 돌아갔지만 군대는 남아 로슈를 에워쌌다.'), G('sanchoN')('매부, 내 군사를 두고 가오. 품삯만 밀리지 마시오.')],
    [5, [come('spear-2', 'spear-3')]],
    [9, [startle('capet')], N(null, '6월 13일, 왕이 와서 함께 들이치자 로슈가 떨어졌다. 이기기 어렵다던 큰 탑도 그날로 문을 열었다.')],
  ],
});

// 1194년 7월 4일. 프레트발. 짐수레와 문서 뭉치
export const freteval = fight('프레트발의 문서 뭉치', 'capet', `
  ffff..f...fff
  fff........ff
  ff....f.....f
  f............
  .............
  f............
  ff....f.....f
  fff........ff
  ffff..f...fff`, {
  me: [['richard', 1, 4], ['mercadier', 2, 5]],
  foe: [['philippe', 12, 4, 6, 'hold'], ['drogoMello', 7, 4, 4], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 2], ['spear', 7, 6], ['cavalry', 9, 3], ['cavalry', 9, 5], ['archer', 10, 4], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold']],
  names: { infantry: '짐수레의 호위' },
  size: [6, 7], spots: [[2, 4], [1, 5], [1, 3], [2, 3], [3, 4]], choose: KING,
  win: 'philippe',
  turns: [
    [1, [], N(null, '왕은 성벽도 없는 방돔에서 천막을 치고 기다렸다. 오늘 치러 가겠다는 필리프의 말에, 안 오면 내일 내가 가겠다고 대답했다. 필리프는 오지 않았다. 이튿날 7월 4일 새벽, 왕이 숲을 뚫고 달려들었다.'), G('mercadier')('필리프는 보물이 아니라 제 목숨만 챙길 겁니다. 짐수레는 제게 맡기십시오.')],
    [5, [come('cavalry-1', 'cavalry-2')], N(null, '짐수레가 통째로 넘어왔다. 보물과 무기만이 아니라, 왕을 배신하고 필리프에게 충성을 맹세한 노르망디 영주들의 문서 뭉치가 그 안에 있었다.')],
    [9, [weaken(0.88, 'philippe'), startle('capet')], N(null, '필리프는 길에서 벗어난 교회에 숨었다. 그것도 모르고 앞으로만 달리던 왕의 말이 쓰러지자, 메르카디에가 어디선가 새 말을 끌고 왔다.')],
  ],
});

// 1194년 7월. 세 번째 타유부르와 마르시야크
export const rancogneLast = fight('늙은 랑코뉴의 마지막', 'aquitaine', `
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
  foe: [['rancogne', 12, 4, 6, 'hold'], ['spear', 8, 4, 0, 'hold'], ['spear', 10, 4, 0, 'hold'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 6, 4]],
  names: LORDS,
  size: [6, 7], spots: [[2, 3], [1, 4], [3, 4], [1, 5], [1, 3]], choose: KING,
  win: 'rancogne',
  turns: [
    [1, [], N(null, '프레트발에서 곧장 남쪽으로 내려온 왕 앞에, 스무 해 묵은 말썽꾼 랑코뉴의 조프루아가 또 서 있었다. 이번에는 필리프에게 충성을 맹세한 뒤였다.'), X('rancogne', '세 번째로군요, 전하. 이 성은 전하가 아주 외우셨겠습니다.')],
    [5, [come('spear-1', 'infantry-1')]],
    [9, [startle('aquitaine')], N(null, '타유부르와 마르시야크, 조프루아의 모든 성과 땅이 넘어왔다.')],
  ],
});

// 1194년 7월 22일. 앙굴렘. 하룻저녁
export const angoulemeEvening = fight('하룻저녁의 앙굴렘', 'aquitaine', `
  ...f...mccccccc
  .......mc.....c
  ......mcc.c.c.c
  ........c.....c
  ..............c
  ........c.....c
  ......mcc.c.c.c
  .......mc.....c
  ...f...mccccccc`, {
  me: [['richard', 2, 4], ['mercadier', 2, 3]],
  foe: [['aimarAngouleme', 13, 4, 6, 'hold'], ['spear', 8, 4, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'], ['spear', 11, 4, 0, 'hold'], ['cavalry', 6, 4]],
  names: LORDS,
  size: [6, 7], spots: [[2, 5], [1, 4], [3, 4], [1, 5], [1, 3]], choose: KING,
  win: 'aimarAngouleme',
  bonus: 11,
  turns: [
    [1, [], N(null, '열여덟 해 전 엿새가 걸렸던 앙굴렘. 불그랭의 동생 에마르가 백작이 되어 필리프 편에 서 있었다.'), G('richard')('저녁밥은 저 안에서 먹는다. 횃불이 꺼지기 전에 끝내자.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [9, [startle('aquitaine')], V(null, '왕은 잉글랜드에 편지를 보냈다. “앙굴렘의 도시와 마을을 하룻저녁에 얻었다. 이 땅에서 붙잡은 기사가 삼백이다.”')],
  ],
});

// 1195년 7월. 보드뢰유. 필리프가 회담 도중에 성벽 밑을 몰래 팠다.
export const vaudreuil = fight('무너지는 보드뢰유', 'capet', `
  ff....rr..f..
  f.....rr.....
  ...cccrr.....
  ...c.c.......
  ...cc.rr.....
  ......rr.....
  .......r..f..
  f.....rr.....
  ff....rr...ff`, {
  me: [['richard', 1, 3]],
  foe: [['philippe', 11, 4, 6, 'hold'], ['drogoMello', 8, 3, 3], ['spear', 7, 3], ['infantry', 8, 1], ['infantry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 5], ['archer', 9, 3], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 2], [1, 4], [2, 3], [0, 3], [2, 5], [2, 4]], choose: KING,
  win: 'drogoMello',
  turns: [
    [1, [], N(null, '1195년 7월, 두 왕의 사람들이 보드뢰유 곁에서 이야기를 나누는 동안 필리프는 뺏길 바에야 부수겠다며 성벽 밑을 몰래 파게 했다. 말이 끝나기도 전에 큰 탑이 요란하게 무너졌다.'), X('richard', '저게 평화의 소리냐? 오늘 안장 여럿이 비겠구나!')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('capet')], N(null, '필리프는 다리를 건너 서둘러 달아났다. 왕은 이번에는 멀리 쫓지 않고, 되찾은 성을 곧바로 고쳐 쌓았다.')],
  ],
});

// 1195년 11월. 아르크와 디에프
export const dieppe = fight('불타는 디에프', 'capet', `
  sssssssssssss
  ssssccs.sssss
  f..cc.....f..
  ...c.........
  .........rr..
  ..........r..
  ff.......rr..
  fff.......r.f
  ffff....f.rff`, {
  me: [['richard', 2, 5], ['marshalW', 2, 4]],
  foe: [['beauvais', 8, 3, 5], ['cavalry', 6, 4], ['cavalry', 6, 6], ['infantry', 5, 3], ['infantry', 5, 5], ['spear', 7, 5], ['archer', 7, 2], ['archer', 7, 7], ['cavalry', 11, 5, 0, 'hold']],
  names: { infantry: '불을 지르는 보병' },
  size: [6, 7], spots: [[1, 5], [1, 4], [1, 3], [3, 5], [2, 3]], choose: KING,
  win: 'beauvais',
  turns: [
    [1, [], N(null, '11월 8일로 정한 회담에 필리프는 왕이 늦었다고 트집을 잡았다. 왕의 심부름꾼에게 말한 사람은 보베의 주교였다. “우리 왕께서는 그대를 약속을 어긴 자라 하고, 싸움을 거시오.”'), G('marshalW')('저 주교는 십자가보다 몽둥이가 어울립니다. 디에프에 불길이 오릅니다!')],
    [4, [come('cavalry-3')]],
    [8, [startle('capet')], N(null, '왕이 아르크를 에워싼 사이 필리프가 디에프를 불태웠다. 왕은 돌아가는 길을 막으려 달렸지만 후위 몇 사람만 붙잡았다.')],
  ],
});

// 1195년 11월 말. 이수됭. 사흘 길을 하루에
export const issoudun = fight('이수됭, 사흘 길을 하루에', 'capet', `
  f......cccccc
  ......cc....c
  .......c.cc.c
  ......cc.c..c
  .........c..c
  ......cc....c
  .......c.cc.c
  f.....cc....c
  ff.....cccccc`, {
  me: [['richard', 1, 4], ['mercadier', 8, 3]],
  foe: [['drogoMello', 5, 4, 5], ['spear', 4, 3], ['spear', 4, 5], ['infantry', 5, 2], ['infantry', 5, 6], ['cavalry', 3, 1], ['cavalry', 3, 7], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['cavalry', 1, 0]],
  names: LORDS,
  size: [6, 7], spots: [[1, 3], [1, 5], [0, 4], [2, 4], [8, 5], [8, 4]], choose: KING,
  win: 'drogoMello',
  turns: [
    [1, [], N(null, '북쪽이 싸우는 동안 메르카디에가 이수됭의 성을 얻었다. 필리프가 직접 와서 도시를 되찾고 성을 불태우려 하자, 보드뢰유의 왕은 하던 일을 모두 던지고 말에 올랐다. 사흘 길이었다.'), G('mercadier')('왕이 오신다! 하루에? ……그 사람이라면 온다.')],
    [5, [come('cavalry-3')]],
    [8, [startle('capet')], N(null, '왕은 하루 만에 도착해 아무도 모르는 사이 도시로 들어갔다. 이제 갇힌 쪽은 필리프였다. 12월 5일, 줄을 맞추고 선 두 군대 앞에서 두 왕은 말에 앉은 채 만나 평화를 말했다.')],
  ],
});

// 1196년 봄. 브르타뉴. 조카 아르튀르를 두고
export const brittany = fight('브르타뉴의 숲', 'aquitaine', `
  fff..f...ffff
  ff.........ff
  f...ff.......
  ....f........
  .........cc..
  ....f....c...
  f...ff.......
  ff.........ff
  fff..f...ffff`, {
  me: [['richard', 1, 4], ['mercadier', 1, 5]],
  foe: [['andreVitre', 10, 4, 5, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 6, 1], ['infantry', 6, 7], ['cavalry', 8, 4], ['cavalry', 9, 2], ['archer', 8, 2], ['archer', 8, 6], ['cavalry', 11, 5, 0, 'hold']],
  name: '브르타뉴',
  size: [6, 7], spots: [[1, 3], [2, 4], [0, 4], [2, 5], [2, 3]], choose: KING,
  win: 'andreVitre',
  turns: [
    [1, [], N(null, '1196년, 왕은 죽은 아우 조프루아의 아들 아르튀르를 곁에 두려 했다. 조카의 어머니 콩스탕스가 길에서 붙잡히자, 브르타뉴의 영주들은 아이를 내놓지 않고 맞섰다.'), X('andreVitre', '열 살도 안 된 아이입니다. 숲이 있는 한 못 데려가십니다.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('aquitaine')], N(null, '왕은 그 땅을 모질게 휩쓸었다. 어떤 책은 성금요일에도 쉬지 않았다고 탓한다. 그래도 아이는 빠져나가 필리프의 궁정으로 갔다.')],
  ],
});

// 1196년 여름. 오말. 필리프의 진영을 쳤으나 물러났다.
export const aumale = fight('오말의 진영', 'capet', `
  ff...ccc...ff
  f....c.c....f
  .....ccc.....
  .............
  ..f.......f..
  .............
  .............
  f..rrr.......
  ff..rrrr...ff`, {
  me: [['richard', 1, 4], ['leicesterR', 1, 5]],
  foe: [['philippe', 11, 5, 6, 'hold'], ['desBarres', 9, 4, 5], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 8, 6], ['infantry', 8, 3], ['archer', 9, 5], ['cavalry', 9, 2, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'], ['cavalry', 11, 4, 0, 'hold']],
  size: [6, 7], spots: [[1, 3], [2, 4], [0, 4], [2, 5], [0, 5]], choose: KING,
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1196년 여름, 필리프가 오말을 에워쌌다. 왕은 노낭쿠르의 수비대를 돈으로 달래 성을 얻고 나서 오말을 구하러 갔다.'), X('desBarres', '성지에서는 같은 편이었지요, 전하. 오늘은 봐 드리지 못합니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], G('leicesterR')('말뚝을 박고 기다리고 있었습니다. 깊이 들어가지 마십시오!')],
    [8, [], N(null, '진영을 뚫지 못한 왕은 물러났다. 오말은 일곱 주를 버티다 떨어졌고, 필리프는 성벽을 헐어 버렸다.')],
  ],
});

// 1196년 여름. 가이용. 카도크의 쇠뇌에 무릎을 맞았다.
export const gaillon = fight('카도크의 화살', 'capet', `
  rrrr....mmmmm
  rrr....mcccmm
  ......cc..ccm
  .......c...cm
  ...........cm
  .......c...cm
  ......cc..ccm
  f......mcccmm
  ff......mmmmm`, {
  me: [['richard', 3, 4]],
  foe: [['cadoc', 10, 4, 6, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['infantry', 5, 3], ['infantry', 5, 5], ['cavalry', 3, 7], ['infantry', 9, 4, 0, 'hold']],
  names: { infantry: '카도크의 루티에', archer: '카도크의 쇠뇌병' },
  size: [5, 6], spots: [[2, 4], [3, 3], [3, 5], [2, 3], [2, 5]], choose: KING,
  win: 'cadoc',
  turns: [
    [1, [], N(null, '왕은 가이용의 성으로 갔다. 필리프의 이름난 품팔이 대장 카도크가 지키고 있었다.'), G('richard')('쇠뇌수가 유난히 많구나. 성벽 곁에서 오래 머물지 마라.')],
    [3, [], N(null, '성을 살피던 왕의 무릎에 카도크의 쇠뇌 화살이 꽂혔다. 왕은 한 달을 누워 있어야 했다.'), X('cadoc', '사자도 무릎은 있구먼. 다음에는 더 위를 보고 쏴 주지.')],
    [8, [weaken(0.88, 'cadoc')], N(null, '한 달 뒤 일어난 왕은 이 싸움이 필리프와 자기, 둘 가운데 하나가 쓰러져야 끝난다는 것을 알았다. 그는 센강의 바위 하나를 눈여겨보았다.')],
  ],
});

// 1196~97년. 앙들리. 바위 위의 성을 짓는 동안 강가를 지켰다.
export const andely = fight('바위 성의 돌을 지켜라', 'capet', `
  mm..rrrr....f
  mcc..rrr.....
  mc...rr......
  mcc..........
  m....rr......
  .....rrr.....
  f....rrrr....
  .....rrr...f.
  ff....rr....f`, {
  me: [['richard', 3, 3], ['welshCaptain', 4, 3]],
  foe: [['beauvais', 11, 3, 6, 'hold'], ['spear', 8, 3, 0, 'guard'], ['infantry', 8, 2, 0, 'guard'], ['infantry', 8, 4, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 5], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['cavalry', 11, 5, 0, 'hold'], ['spear', 10, 4, 0, 'guard']],
  size: [6, 7], spots: [[4, 2], [4, 4], [3, 2], [3, 4], [2, 5], [3, 5]], choose: 'mercadier marshalW chauvigny turnhamR leicesterR desRoches miloPin blondelN hubertW welshCaptain',
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '센강이 굽이치는 앙들리의 바위에 왕이 성을 짓기 시작했다. 루앙으로 가는 길을 막을 성이었다. 필리프의 군대가 건너편에서 노려보았다.'), G('welshCaptain')('우리 웨일스 활은 강 이쪽에서도 닿습니다. 다리목만 막아 주십쇼!')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [9, [], X('richard', '돌 하나 나를 때마다 저쪽이 이를 갈겠지. 그 소리를 들으며 짓는 성이 가장 튼튼하다.')],
  ],
});

// 1197년 4월. 생발레리
export const saintValery = fight('생발레리의 배', 'capet', `
  sssssssssssss
  ssss..sss.sss
  sss....c...ss
  ..f...cc.c...
  .......c.cc..
  ..........c..
  ..f....c.cc..
  ......cc.c...
  f........f..f`, {
  me: [['richard', 1, 5]],
  foe: [['valeryCaptain', 9, 5, 5, 'hold'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['cavalry', 4, 7], ['cavalry', 11, 5, 0, 'hold'], ['infantry', 8, 3, 0, 'hold']],
  names: LORDS,
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 5], [0, 5], [0, 4]], choose: LATE,
  win: 'valeryCaptain',
  bonus: 11,
  turns: [
    [1, [], V(null, '1197년, 왕은 몰래 밀을 실어 나르던 잉글랜드 배들이 생발레리에 있다는 것을 알고 항구를 덮쳤다.'), G('richard')('내 밀을 먹고 필리프가 살찌고 있었다. 창고부터 찾아라.')],
    [4, [come('infantry-3', 'cavalry-2')]],
    [7, [startle('capet')], V(null, '왕은 도시를 불태우고, 곡식을 나르던 뱃사람들을 목매달고, 성 발레리의 유골함까지 가져갔다. 곡식은 자기 사람들에게 나누어 주었다. 화가 난 왕은 이렇게 무서운 사람이기도 했다.')],
  ],
});

// 1197년 5월 19일. 밀리. 메르카디에와 존이 보베 주교를 붙잡았다. 리처드는 없었다.
export const beauvaisCaught = fight('갑옷 입은 주교', 'capet', `
  f....f....f..
  ........ccc..
  ..f.....c.cc.
  .......cc..c.
  ...........c.
  .......cc..c.
  ..f.....c.cc.
  ........ccc..
  f....f....f..`, {
  me: [['mercadier', 2, 4], ['marshalW', 2, 3]],
  foe: [['beauvais', 9, 4, 5, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 6, 2], ['infantry', 6, 6], ['spear', 7, 4], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 8, 4, 0, 'hold'], ['infantry', 6, 4]],
  names: { ...LORDS, infantry: '보베 민병' },
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 3], [1, 5], [3, 4]], choose: 'chauvigny turnhamR leicesterR mauleonR desRoches miloPin welshCaptain blondelN chesterR',
  win: 'beauvais',
  turns: [
    [1, [], N(null, '1197년 5월, 메르카디에가 보베 쪽을 휩쓸었다. 밀리의 성을 도우러 보베의 주교 필리프 드 드뢰가 갑옷을 입고 말을 달려 나왔다. 감옥의 왕을 가장 모질게 대하라고 권했던 사람이었다.'), G('mercadier')('저 사람이 주교라고? 투구를 벗기기 전에는 모르는 일이지. 산 채로 잡아라!')],
    [4, [come('cavalry-3', 'beauvais')]],
    [8, [startle('capet')], N(null, '주교가 붙잡혔다. 교황이 “내 아들을 풀어 주라”고 하자 왕은 갑옷을 보내며 물었다고 전한다. “이것이 아드님의 옷이 맞는지 보십시오.”')],
  ],
});

// 1197년. 당귀. 필리프가 되찾기 전에
export const dangu = fight('당귀의 작은 성', 'capet', `
  f....rr...mmm
  .....rr.cccmm
  ......r.c.ccm
  .......cc..cm
  ...........cm
  .......cc..cm
  ......r.c.ccm
  .....rr.cccmm
  f....rr...mmm`, {
  me: [['richard', 2, 4], ['turnhamR', 2, 5]],
  foe: [['danguLord', 10, 4, 5, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['cavalry', 4, 0]],
  names: LORDS,
  size: [6, 7], spots: [[2, 3], [1, 4], [1, 5], [1, 3], [3, 4]], choose: LATE,
  win: 'danguLord',
  turns: [
    [1, [], N(null, '1197년, 왕은 엡트강 가의 당귀를 얻었다. 여울을 지키는 작은 성이었다.'), X('danguLord', '낮에는 전하를, 밤에는 프랑스 왕을 섬기라니 제 목이 둘이라도 모자랍니다.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [weaken(0.88, 'danguLord')], N(null, '필리프가 곧 되찾아 가지만, 이 여울은 이듬해 큰 싸움의 문이 된다.')],
  ],
});

// 1197년 여름. 아라스. 플랑드르 백작 보두앵이 필리프를 물길 속에 가두었다. 리처드는 없었다.
export const arras = fight('플랑드르의 물길', 'capet', `
  rrr...rrr...r
  rr.....r.....
  ......rr.....
  ...r...r..rr.
  ...rr.....r..
  ...r...r..rr.
  ......rr.....
  rr.....r.....
  rrr...rrr...r`, {
  me: [['baldwinF', 2, 4]],
  foe: [['philippe', 11, 4, 5, 'hold'], ['drogoMello', 8, 4, 3], ['cavalry', 7, 4], ['cavalry', 8, 2], ['cavalry', 8, 6], ['infantry', 9, 3], ['infantry', 9, 5], ['spear', 9, 4], ['archer', 9, 1], ['archer', 9, 7]],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5], [3, 2]], choose: 'chauvigny leicesterR mauleonR miloPin welshCaptain blondelN chesterR ottoB',
  win: 'drogoMello',
  turns: [
    [1, [], N(null, '1197년 여름, 리처드와 손잡은 플랑드르 백작 보두앵이 아라스를 에워쌌다. 필리프가 구하러 오자 백작은 물러나는 척하며 그를 깊숙이 끌어들였다.'), G('baldwinF')('물막이를 터라. 다리도 모두 끊고. 이제 저분은 우리 손님이다.')],
    [4, [weaken(0.88, 'drogoMello', 'cavalry-1')], N(null, '앞뒤의 길이 물에 잠기고 다리가 끊겨 식량도 들어오지 못했다.')],
    [8, [startle('capet')], N(null, '필리프는 좋은 말로 약속하고 빠져나갔고, 약속은 지켜지지 않았다.')],
  ],
});

// 1198년 9월 27일. 당귀의 여울을 건너 쿠르셀
export const courcelles = fight('쿠르셀의 하루', 'capet', `
  ..rr......ccc
  ...rr....cc.c
  ..rr......c.c
  ............c
  ..rr......c.c
  ...rr....cc.c
  ..rr......ccc
  .rr....ccc...
  .rr....c.c...`, {
  me: [['richard', 1, 3], ['mercadier', 1, 4]],
  foe: [['courcellesLord', 11, 3, 6, 'hold'], ['spear', 9, 3, 0, 'hold'], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 4, 0, 'guard'], ['cavalry', 6, 2], ['cavalry', 6, 4], ['infantry', 8, 3], ['infantry', 8, 8, 0, 'hold'], ['archer', 8, 7, 0, 'guard'], ['infantry', 11, 4, 0, 'hold']],
  names: LORDS,
  size: [6, 7], spots: [[1, 2], [0, 3], [1, 5], [0, 4], [0, 2]], choose: LATE,
  win: 'courcellesLord',
  turns: [
    [1, [], V(null, '1198년 9월 27일 일요일, 왕은 당귀의 여울로 엡트강을 건너 프랑스 왕의 땅에 들어섰다.'), G('mercadier')('오늘은 성 둘을 먹고 돌아갑시다.')],
    [5, [come('infantry-1', 'infantry-3')]],
    [8, [startle('capet')], V(null, '왕은 편지에 적었다. “쿠르셀을 쳐서 성과 탑과 마을, 성주와 그 안의 모든 사람을 얻었다. 같은 날 뷔리의 튼튼한 집도 얻고 밤늦게 돌아왔다.”')],
  ],
});

// 1198년 9월 28일. 지조르. 다리가 무너져 필리프가 강물을 마셨다.
export const gisors = fight('지조르의 다리', 'capet', `
  ..f....f...rrcc
  ...........rrc.
  .f........rr.c.
  ..........rr.c.
  ...............
  ..........rr.c.
  .f........rr.c.
  ...........rrc.
  ..f....f...rrcc`, {
  me: [['richard', 1, 4], ['mercadier', 1, 5]],
  foe: [['philippe', 13, 4, 7, 'hold'], ['montmorency', 7, 4, 5], ['cavalry', 5, 3], ['cavalry', 5, 5], ['cavalry', 6, 2], ['cavalry', 6, 6], ['infantry', 8, 3], ['infantry', 8, 5], ['spear', 9, 4], ['archer', 9, 2], ['archer', 9, 6], ['cavalry', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[1, 3], [2, 4], [0, 4], [0, 5], [0, 3], [2, 5]], choose: 'marshalW chauvigny turnhamR leicesterR desRoches miloPin welshCaptain blondelN chesterR ottoB',
  win: 'philippe',
  turns: [
    [1, [], V(null, '이튿날 필리프가 기사 삼백과 군사, 시민들까지 데리고 쿠르셀을 구하러 망트에서 나왔다. 성이 이미 떨어진 줄은 몰랐다. 왕은 몇 사람만 데리고 살피러 나갔다가 그들과 마주쳤다.'), X('richard', '신하들은 모두 말리겠지. 그러니 묻지 말고 가자!')],
    [4, [come('infantry-1', 'infantry-2')], V('richard', '우리는 창 하나로 세 사람을 떨어뜨렸다. 마티외 드 몽모랑시와 알랭 드 뤼시, 풀크 드 질레르발이다.')],
    [9, [startle('capet'), weaken(0.88, 'philippe')], V(null, '지조르 성문으로 몰려든 무게에 다리가 무너졌다. “프랑스 왕이 강물을 마셨다고 들었다. 기사 스무 명쯤이 빠져 죽었다. 이긴 것은 우리가 아니라, 우리를 쓰신 신과 우리의 권리다.”')],
  ],
});

// 1198년 9월 30일. 베르농으로 가는 길. 예순 사람으로 뒤를 물고 늘어졌다.
export const vernon = fight('예순 사람의 꼬리잡기', 'capet', `
  fff...f...fff
  ff.........ff
  f...........f
  .............
  .............
  .............
  f...........f
  ff.........ff
  fff...f...fff`, {
  me: [['richard', 1, 4]],
  foe: [['drogoMello', 10, 4, 6], ['infantry', 7, 4, 0, 'guard'], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 6], ['spear', 9, 3, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['archer', 10, 2, 0, 'guard'], ['cavalry', 11, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [1, 5], [0, 4], [2, 4], [0, 3]], choose: LATE,
  win: 'drogoMello',
  turns: [
    [1, [], V(null, '9월 30일, 필리프가 큰 군대로 노르망디에 들어왔다. 군대를 흩어 둔 왕의 곁에는 예순 사람도 없었다. 그래도 왕은 그 꼬리에 달라붙었다.'), G('richard')('큰 짐승은 꼬리부터 문다. 돌아서면 숲으로, 가면 다시 뒤로!')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [7, [startle('capet')], V(null, '곧 기사 이백 명쯤과 메르카디에의 루티에들이 왕의 부름을 받고 달려왔다.')],
  ],
});

// 1199년 3월. 샬뤼. 프라이팬을 든 쇠뇌수
export const chalus = fight('샬뤼의 프라이팬', 'aquitaine', `
  ff...f.....ff
  f......ccc..f
  ......cc.cc..
  ......c...c..
  ..........c..
  ......c...c..
  ......cc.cc..
  f......ccc..f
  ff..rrrrr..ff`, {
  me: [['richard', 1, 4], ['mercadier', 1, 5]],
  foe: [['basileP', 9, 4, 7, 'hold'], ['pierreBrun', 8, 4, 4, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 6, 0, 'guard']],
  names: { ...LORDS, infantry: '샬뤼의 군사' },
  size: [5, 6], spots: [[1, 3], [2, 4], [0, 4], [2, 5], [0, 5]], choose: LATE,
  win: 'pierreBrun',
  turns: [
    [1, [], N(null, '1199년 3월, 왕은 샬뤼의 작은 성을 에워쌌다. 농부가 밭에서 금으로 된 “황제와 그 가족”을 캐냈는데 다 내놓지 않았다는 소문 때문이었다고 한다. 성안에는 마흔 사람쯤, 그 가운데 기사는 둘뿐이었다.'), G('mercadier')('이런 성은 하루거리요. 갑옷은 입고 다니십시오.')],
    [4, [], N(null, '탑 위의 한 사람이 한 손에 쇠뇌, 다른 손에 프라이팬을 들고 온종일 날아오는 화살을 쳐내고 있었다.'), X('richard', '저것 봐라, 프라이팬이다! 저런 용사는 처음 보는구나.')],
    [8, [weaken(0.88, 'pierreBrun', 'basileP')], N(null, '3월 26일 저녁, 왕은 쇠모자와 작은 방패만 들고 성을 돌았다. 쇠뇌수가 벽 틈에 꽂힌 화살을 뽑아 쏘았다. 왕은 그 솜씨를 칭찬하느라 한 박자 늦게 몸을 숙였다.')],
  ],
});
