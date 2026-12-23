import { F, T, W, X, come, fight, weaken } from './kit.js';

// 1429년 8월부터 겨울까지. 몽테필루아, 파리, 루아르의 위쪽

// 몽테필루아. 이틀을 마주 보고도 큰 싸움은 나지 않았다.
export const montepilloy = fight('먼지 속의 몽테필루아', 'england', `
  ff....f.....rr
  f............r
  ..........f..r
  ....f.........
  .........f....
  ..............
  .........f....
  ....f.........
  ..........f..r
  f............r
  ff....f.....rr`, {
  me: [['jeanne', 3, 5], ['laHire', 4, 4], ['alencon', 2, 5]],
  foe: [['bedford', 12, 5, 6, 'hold'], ['saintPol', 9, 3, 4], ['talbot', 11, 4, 4, 'hold'], ['spear', 9, 5], ['infantry', 8, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 10, 5], ['archer', 10, 7], ['infantry', 11, 6, 0, 'hold'], ['spear', 11, 7, 0, 'hold'], ['archer', 11, 3, 0, 'hold']],
  names: { cavalry: '피카르디 기사' },
  size: [7, 8], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [4, 6]], choose: 'dunois xaintrailles albret pasquerel aulon regnault boussac vendome guyLaval lore gaucourt pierreArc termes',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '1429년 8월 15일 새벽, 두 군대는 미사를 드리고 마주 섰다. 잉글랜드 군은 수레와 말뚝과 도랑 뒤에서 나오지 않았다. 흰 깃발에 실 잣는 물렛가락이 그려져 있었다. “예쁜이, 어서 오렴.”'), X('jeanne', '실 잣기라면 자신 있어요. 하지만 오늘은 다른 일로 왔어요.')],
    [4, [come('talbot', 'infantry-2')], F(null, '잔은 적의 수레 바로 앞까지 말을 몰고 갔다. 몇십 명씩 나와 겨루고 돌아가는 일이 하루 내내 이어졌다.')],
    [7, [come('bedford', 'spear-2', 'archer-3')], F(null, '해 질 무렵 가장 사나운 싸움이 붙었다. 먼지가 일어 서로 얼굴도 알아볼 수 없었다.')],
    [9, [], F(null, '밤이 되자 두 군대는 쇠뇌 한 바탕 거리에서 잠들었다. 이튿날 저마다 돌아갔다.')],
  ],
});

// 생드니와 파리 사이의 풍차. 성벽을 살피며 날마다 겨루었다.
export const windmills = fight('풍차 언덕의 겨루기', 'burgundy', `
  f......f....cc
  ............c.
  ...f........c.
  ......f.......
  .............c
  ............cc
  .............c
  ......f.......
  ...f........c.
  ............c.
  f......f....cc`, {
  bonus: 10, name: '파리 수비군', names: { infantry: '파리 민병', spear: '파리 창병', archer: '파리 쇠뇌병', cavalry: '부르고뉴 기사' },
  me: [['jeanne', 1, 5], ['alencon', 1, 6]],
  foe: [['morhier', 10, 5, 4, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['infantry', 7, 5], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 3], ['archer', 9, 7], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['archer', 12, 4, 0, 'guard']],
  size: [6, 7], spots: [[1, 4], [2, 5], [2, 6], [2, 4], [0, 5]], choose: 'laHire dunois xaintrailles pasquerel albret aulon regnault maitreJean boussac vendome guyLaval lore gaucourt pierreArc',
  win: 'morhier',
  turns: [
    [1, [], F(null, '8월 26일 생드니에 들어온 뒤로, 잔과 알랑송은 날마다 파리 성문 앞까지 나가 겨루며 약한 곳을 찾았다.'), W('alencon', '잔은 왕께 여러 번 말했소. 자기는 한 해밖에 못 간다고, 그러니 그 한 해를 잘 써 달라고.')],
    [4, [come('morhier', 'infantry-2')], X('morhier', '아르마냐크가 이 도시를 어떻게 했는지 우리는 잊지 않았다! 한 발도 들이지 마라!')],
    [7, [], F(null, '하루에 두세 번씩, 생드니 문의 풍차와 라샤펠 마을에서 겨루기가 이어졌다. 왕은 9월 7일에야 생드니에 닿았다.')],
  ],
});

// 9월 8일. 생토노레 문
export const paris = fight('파리의 생토노레 문', 'burgundy', `
  cccccc.cccccc
  c.....c.....c
  ccc.c...c.ccc
  ..c.......c..
  rrrrrr.rrrrrr
  rrrrrr.rrrrrr
  .............
  ..f.......f..
  .............
  f...........f
  .....f.......`, {
  name: '파리 수비군', names: { infantry: '파리 민병', spear: '파리 창병', archer: '파리 쇠뇌병', cavalry: '부르고뉴 기사', cannon: '성벽의 대포' },
  me: [['jeanne', 6, 8], ['alencon', 5, 9], ['gaucourt', 7, 9]],
  foe: [['isleAdam', 6, 3, 5, 'hold'], ['morhier', 7, 2, 4, 'hold'], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 6, 5], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['cannon', 4, 2, 0, 'guard'], ['cavalry', 2, 6], ['cavalry', 10, 6], ['spear', 5, 3, 0, 'hold'], ['infantry', 7, 3, 0, 'hold']],
  size: [7, 8], spots: [[4, 9], [8, 9], [6, 9], [5, 8], [7, 8]], choose: 'laHire pasquerel dunois xaintrailles albret aulon regnault maitreJean boussac vendome guyLaval lore pierreArc',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '1429년 9월 8일, 성모의 생일이었다. 첫 도랑은 말라 있었으나 둘째 도랑에는 물이 깊었다. 알면서도 잔에게 말하지 않은 사람이 있었다는 이야기가 뒤에 돌았다.'), F('jeanne', '프랑스의 임금께 이 도시를 돌려주세요!')],
    [4, [come('spear-2', 'infantry-3')], F(null, '잔은 창 자루로 물 깊이를 재며 나뭇단을 던지라고 외쳤다. 쇠뇌 화살이 허벅지에 박혔다. 깃발을 든 군사는 발을 맞고, 살펴보려 얼굴 가리개를 올렸다가 쓰러졌다.')],
    [6, [weaken(0.92, 'jeanne'), come('isleAdam', 'morhier')], X('isleAdam', '깃발이 쓰러졌다! 문을 열고 밀어내라!')],
    [9, [], F(null, '밤 열 시가 넘어서도 잔은 물러나지 않았다. 고쿠르가 억지로 끌어내 말에 태웠다.'), F('jeanne', '하느님의 이름으로, 저 도시는 우리 것이 될 수 있었어요!')],
  ],
});

// 생피에르르무티에. 오만 명과 함께 있다는 대답
export const saintPierre = fight('오만 명과 함께', 'burgundy', `
  ..f.......f..
  .............
  ..rrrrrrrrr..
  ..rccccccccr.
  ..rc......cr.
  .........ccr.
  ..rc......cr.
  ..rccccccccr.
  ..rrrrrrrrr..
  .............
  .f.........f.`, {
  bonus: 11, name: '수비군', names: { infantry: '수비군 보병', spear: '수비군 창병', archer: '수비군 쇠뇌병', cavalry: '수비군 기병' },
  me: [['jeanne', 1, 5], ['aulon', 0, 4]],
  foe: [['stPierreCaptain', 9, 5, 5, 'guard'], ['spear', 2, 5, 0, 'hold'], ['infantry', 4, 5], ['archer', 3, 4, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['cavalry', 3, 1], ['cavalry', 3, 9], ['spear', 6, 5, 0, 'hold'], ['infantry', 7, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['archer', 8, 5, 0, 'guard']],
  size: [6, 7], spots: [[0, 5], [0, 6], [1, 4], [1, 6], [0, 3]], choose: 'albret boussac pasquerel pierreArc regnault xaintrailles lore maitreJean metz poulengy villars',
  win: 'stPierreCaptain',
  turns: [
    [1, [], W(null, '1429년 늦가을, 첫 돌격은 밀려났다. 장 돌롱은 발꿈치에 화살을 맞아 목발을 짚고 있었다. 돌아보니 잔이 도랑가에 네댓 사람만 데리고 남아 있었다.')],
    [3, [], W('aulon', '혼자 거기서 무얼 하십니까! 왜 다른 이들처럼 물러나지 않습니까?'), W('jeanne', '혼자가 아니에요. 제 곁에는 아직 오만 명이 있어요. 이 도시를 얻기 전에는 떠나지 않아요.')],
    [5, [weaken(0.92, 'spear-1', 'infantry-1', 'archer-1', 'archer-2')], W('jeanne', '모두 나뭇단과 울타리를 가져와요! 다리를 놓아요!')],
    [8, [come('spear-2', 'infantry-2', 'infantry-3')], W(null, '곧 다리가 놓였고, 도시는 큰 버팀 없이 넘어왔다. 장 돌롱은 오래도록 놀라워했다.')],
  ],
});

// 라샤리테. 한 달을 떨다가 대포를 두고 물러났다.
export const laCharite = fight('라샤리테의 추위', 'burgundy', `
  .f.....rrr...
  .......rrr...
  ..cccc.rrr.f.
  .c....crrr...
  .c.....rrr...
  .c...........
  .c.....rrr...
  .c....crrr...
  ..cccc.rrr.f.
  .......rrr...
  .f.....rrr...`, {
  theme: 'snow', name: '그레사르 편', names: { infantry: '용병 보병', spear: '용병 창병', archer: '용병 쇠뇌병', cavalry: '용병 기병', cannon: '용병 포병' },
  me: [['jeanne', 11, 5], ['albret', 11, 4], ['boussac', 11, 6]],
  foe: [['gressart', 4, 5, 6, 'hold'], ['spear', 6, 5], ['infantry', 6, 3], ['infantry', 6, 7], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['cavalry', 10, 0], ['cavalry', 10, 10], ['infantry', 5, 5, 0, 'hold'], ['spear', 4, 4, 0, 'hold'], ['cannon', 5, 2, 0, 'guard']],
  size: [6, 7], spots: [[12, 5], [12, 4], [12, 6], [12, 3], [12, 7]], choose: 'aulon pasquerel pierreArc regnault xaintrailles lore maitreJean metz poulengy villars vendome',
  win: { hold: 9 },
  turns: [
    [1, [], T('jeanne', '저는 프랑스 쪽으로 가고 싶었어요. 장수들이 라샤리테부터 가는 게 낫다고 했어요.'), F(null, '몹시 추운 겨울이었다. 왕은 먹을 것도 돈도 보내지 않았다.')],
    [4, [come('infantry-3', 'spear-2')], X('gressart', '이 도시는 부르고뉴 것도 잉글랜드 것도 아니다. 내 것이지. 겨울이 나 대신 싸워 줄 게다.')],
    [7, [weaken(0.94, 'jeanne', 'albret', 'boussac'), come('gressart')], F(null, '한 달 만에 꾀 많은 그레사르가 매복을 놓았다. 군대는 좋은 도시들이 사 보낸 대포를 두고 물러났다.')],
  ],
});
