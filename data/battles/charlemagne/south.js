import { G, K, N, R, X, come, fight, startle, weaken } from './kit.js';

// 남쪽의 싸움: 아키텐, 이탈리아, 에스파냐.
// 연대기는 후날트를 뒤쫓은 일, 데시데리우스를 달아나게 한 일, 파비아가 항복한 일, 로트가우트가 죽은 일을 짧게만 적었다. 싸움의 모습은 각색이다.

// 769년. 앙굴렘에서 군대를 모아 후날트를 뒤쫓았다. 길을 잘 아는 후날트가 간신히 달아났다.
export const hunaldChase = fight('후날트를 뒤쫓아', 'aquitaine', `
  ff...f....ff.
  f.........f..
  ....f....rr..
  ........rr...
  ..f.....r....
  .......rr..f.
  ....f..r.....
  f.....rr...f.
  ff....r...ff.`, {
  me: [['charlemagne', 1, 4]],
  foe: [['hunald', 10, 4, 3, 'hold'], ['cavalry', 6, 2], ['infantry', 6, 5, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 9, 1]],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 3], [3, 4], [1, 5]], choose: 'bernard roland eggihard isembard fulrad anselm kingHunter',
  win: 'hunald',
  turns: [
    [1, [], K(null, '아버지가 아홉 해를 싸워 얻은 아키텐에서 후날트가 다시 일어났다. 왕은 앙굴렘에 군대를 모아 그를 뒤쫓았다.'), X('hunald', '네 할아버지와도 싸웠고 네 아버지와도 싸웠다. 이제 손자까지 왔느냐!'), G('첫 싸움이다. 다가오는 기병은 숲에서 받아 치고, 강은 한꺼번에 건너라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('charlemagne', '동생의 군대는 오지 않는다. 그럼 우리끼리 끝내면 된다.')],
    [6, [weaken(0.9, 'hunald')], K(null, '후날트는 숨을 만한 길을 잘 알고 있어서, 왕에게 거의 잡힐 뻔하다가 간신히 빠져나갔다.')],
  ],
});

// 773년. 수사 골짜기의 방벽. 연대기는 데시데리우스가 헛되이 막으려다 달아났다고만 적었다.
// 따로 떼어 보낸 부대가 뒤로 돌았다는 이야기와 길을 알려 준 사람의 이야기는 다른 연대기와 전설에 전한다.
export const alpineWall = fight('골짜기의 방벽', 'lombard', `
  mm..f..mmmmmmm
  mm.....fmm...m
  mmm.....c....m
  mm......c.....
  m.......c.....
  .........c....
  m.......c.....
  mm......c.....
  mmm.....c....m
  mm.....fmm...m
  mm..f..mmmmmmm`, {
  build: 'west',
  me: [['charlemagne', 2, 5], ['martinDeacon', 11, 1]],
  foe: [['adelchis', 11, 5, 3, 'guard'], ['desiderius', 13, 5, 2, 'hold'], ['wallWarden', 9, 5, 1, 'hold'], ['spear', 8, 4, 0, 'hold'], ['spear', 8, 6, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['cavalry', 12, 7, 0, 'guard']],
  size: [5, 7], spots: [[12, 1], [3, 4], [3, 6], [3, 5], [10, 1], [2, 4]], choose: 'roland bernard anselm isembard eggihard fulrad theodericK kingHunter geilo',
  win: 'adelchis',
  turns: [
    [1, [], K(null, '왕은 군대를 둘로 나누어 알프스를 넘었다. 삼촌 베른하르트는 유피테르산으로, 왕은 몽스니 고개로 갔다.'), X('wallWarden', '골짜기를 돌담으로 막았다. 새가 아니면 못 지나간다!'), G('방벽은 앞에서 두드리면 단단하다. 마르티노가 데려간 부대가 뒤로 돌아 나올 때까지 버텨라.')],
    [3, [come('cavalry-1')], X('adelchis', '뒤쪽에서 나팔 소리가? 그쪽에는 길이 없을 텐데!')],
    [5, [startle('lombard')], X('martinDeacon', '양치기들만 아는 길이지요. 부제가 되기 전에는 저도 양을 쳤습니다.')],
    [8, [weaken(0.88, 'adelchis', 'wallWarden')], K(null, '데시데리우스는 헛되이 막아 보려다 달아나 파비아로 들어갔다.')],
  ],
});

// 773년 가을에서 774년 여름. 열 달쯤 걸린 파비아 포위. 성은 싸움 끝에 무너진 것이 아니라 지쳐서 항복했다.
export const paviaSiege = fight('쇠의 파비아', 'lombard', `
  ff....ccccccc
  f.....c.ccc.c
  ......ccccc.c
  ..f...cc.cccc
  ......c.cccc.
  .....cccc.ccc
  ......c.cccc.
  ..f...cc.cccc
  .......ccc..c
  rrr.....ccccc
  .rrrr.....rrr
  ...rrrrrrrr..`, {
  build: 'west',
  me: [['charlemagne', 1, 5]],
  foe: [['desiderius', 11, 5, 4, 'hold'], ['stabilinus', 9, 3, 1, 'guard'], ['spear', 5, 5, 1, 'hold'], ['spear', 6, 3, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['infantry', 8, 6, 0, 'guard'], ['cavalry', 9, 8, 0, 'guard']],
  size: [5, 7], spots: [[2, 4], [2, 6], [3, 5], [1, 3], [1, 7], [3, 3]], choose: 'roland bernard isembard fulrad anselm theodericK martinDeacon kingHunter eggihard geilo audulf',
  win: 'desiderius',
  turns: [
    [1, [], N('desiderius', '아, 쇠다! 온통 쇠로구나!'), N(null, '카롤루스는 쇠 투구에 쇠 장갑, 쇠 갑옷을 입고 왼손에 쇠 창을 들었다. 말의 빛깔마저 쇠 같았다. 들판이 온통 쇠로 가득 찼다.'), G('넓은 성이다. 문 앞의 창병을 활로 줄인 뒤 안으로 들어가라. 성에서 싸우는 적은 스스로 회복한다.')],
    [4, [come('cavalry-1', 'infantry-1')], X('stabilinus', '성문을 열고 나가라. 겨울이 오면 저들은 산을 넘어 돌아가야 한다!')],
    [7, [], X('charlemagne', '우리는 돌아가지 않는다. 성 밖에 집도 짓고 예배당도 지었다.')],
    [10, [weaken(0.86, 'desiderius', 'spear-1', 'spear-2')], X('desiderius', '목수는 벽을 칠 판자를 찾고 백성은 불을 지필 판자를 찾는다. 내가 누구에게 먼저 내주어야 하느냐.')],
  ],
});

// 776년 이른 봄. 눈 덮인 알프스를 넘어 프리울리의 반란을 친 짧은 싸움
export const friuliRevolt = fight('눈길을 넘은 정예', 'lombard', `
  mmm.ff...mmmm
  mm.........mm
  f......f.....
  .........cc..
  ..f......cc..
  .....f.......
  rr.......f...
  .rrr.........
  ...rrr..f..cc
  .....rrrr..cc`, {
  build: 'west',
  me: [['charlemagne', 1, 3], ['theodericK', 1, 4]],
  foe: [['rotgaud', 10, 4, 4, 'guard'], ['stabilinus', 11, 8, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 6], ['infantry', 8, 4, 0, 'guard'], ['spear', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'guard'], ['archer', 10, 3, 0, 'hold']],
  size: [5, 7], spots: [[2, 2], [2, 5], [3, 3], [2, 3], [3, 4], [1, 2]], choose: 'roland isembard fulrad anselm geilo martinDeacon wallClimber audulf eggihard kingHunter adalgisK',
  win: 'rotgaud',
  turns: [
    [1, [], K(null, '프리울리의 공작 로트가우트가 왕이 되려고 여러 도시를 끌어들였다. 왕은 가장 용감한 이들만 데리고 곧장 이탈리아로 갔다.'), X('rotgaud', '벌써? 고갯길에는 아직 눈이 허리까지 쌓였을 텐데!'), G('적의 기병이 먼저 달려온다. 숲을 등지고 받아 친 뒤, 작은 성의 로트가우트를 쳐라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('charlemagne', '네게 공작 자리를 준 것도 나다. 그래서 내가 직접 왔다.')],
    [6, [come('stabilinus', 'infantry-1')], X('stabilinus', '사위를 버려 두지 마라! 트레비소의 군대는 나를 따르라!')],
    [9, [weaken(0.88, 'rotgaud', 'spear-1')], X('charlemagne', '해가 지면 고개로 이어진 길은 어두워진다. 말부터 먹여 두어라.')],
  ],
});

// 778년. 『롤랑의 노래』에서 카롤루스가 롤랑의 원수를 갚는 싸움. 실제로는 원수를 갚지 못했다.
export const twoEmperors = fight('발리강의 군대', 'saracen', `
  mm....f....mm
  m..........fm
  .....f.......
  .............
  ..f.....f....
  .............
  .....f.......
  .........f...
  m...........m
  mm...ff....mm`, {
  theme: 'sand',
  me: [['charlemagne', 1, 4], ['naimes', 1, 5]],
  foe: [['baligant', 11, 4, 5, 'hold'], ['malprime', 9, 2, 2], ['canabeus', 9, 6, 2], ['jangleu', 11, 5, 1, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 7], ['infantry', 9, 4, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['archer', 11, 3, 0, 'guard'], ['horsearcher', 10, 7]],
  size: [6, 8], spots: [[2, 3], [2, 5], [3, 4], [2, 2], [2, 6], [3, 6]], choose: 'ogierD isembard fulrad geoffreyAnjou thierryD wallClimber kingHunter audulf geilo martinDeacon adalgisK bernard',
  win: 'baligant',
  turns: [
    [1, [], R(null, '바빌론의 아미르 발리강이 마르실 왕을 구하러 바다를 건너왔다. 신이 해를 멈추어, 카롤루스가 원수를 갚을 때까지 날이 저물지 않았다.'), R('baligant', '카롤루스여, 뉘우치고 내 신하가 되어라! 그러면 동방의 땅까지 나누어 주마!'), G('발리강의 아들과 아우가 양쪽에서 온다. 한쪽씩 받아 내고, 발리강은 마지막에 에워싸라.')],
    [3, [come('malprime', 'cavalry-1')], R('naimes', '폐하, 우리 군대의 줄이 끊어집니다. 지금 나서지 않으시면 왕관을 벗으셔야 합니다!')],
    [6, [come('canabeus', 'spear-1')], R(null, '카롤루스의 검은 주아외즈, ‘기쁨’이라는 뜻이다. 하루에 서른 번 빛깔이 바뀌었다고 한다.')],
    [8, [], R('jangleu', '발리강이시여, 아드님도 아우님도 잃었습니다. 저 왕은 너무나 당당합니다.')],
    [10, [weaken(0.86, 'baligant', 'infantry-1')], R(null, '왕이 비틀거리자 천사 가브리엘이 물었다. “위대한 왕이여, 무엇을 하고 있는가?” 왕은 다시 힘을 얻었다.')],
  ],
});
