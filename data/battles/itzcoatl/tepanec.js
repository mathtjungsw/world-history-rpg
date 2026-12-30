import { ALLIED, D, G, I, REVOLT, X, come, fight, startle, weaken } from './kit.js';

// 1427~1428년. 테파넥이 막은 섬에서 나와 아스카포찰코를 무너뜨리기까지. 배로 온 조카와 흙담의 사흘, 세 갈래 새벽은 익스틀릴소치틀을, 등에 진 북은 뒤란을 따른다.

// 네사우알코요틀이 배로 틀라텔롤코에 닿아 이츠코아틀과 함께 도시 안의 테파넥을 몰아냈다.
export const canalDock = fight('틀라텔롤코의 부두', 'tepanec', `
  rr...rr...rrr
  r..f....f..rr
  .....cc.....r
  r....cc....rr
  rr.........rr
  r..r.....r..r
  ...r.....r...
  .............
  r..f.....f..r
  rr...rrr...rr`, {
  me: [['itzcoatl', 6, 7], ['cuauhtlatoaIz', 5, 7], ['nezahualIz', 7, 7]],
  foe: [['roadTepIz', 6, 1, 3, 'hold'], ['oarTepIz', 9, 2, 2], ['infantry', 4, 3], ['infantry', 8, 3], ['spear', 6, 4], ['archer', 4, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['spear', 2, 4], ['infantry', 10, 4]],
  size: [5, 7], spots: [[4, 7], [8, 7], [4, 8], [5, 8], [7, 8], [8, 8]], choose: REVOLT,
  win: 'roadTepIz',
  turns: [
    [1, [], I(null, '네사우알코요틀이 배를 타고 틀라텔롤코에 닿았다. 이츠코아틀과 콰우틀라토아친이 그를 맞았다. 테파넥 군은 이미 도시 안에 들어와 있었다.'), G('물길이 좁다. 두 집 사이에 선 둑길의 파수대장을 몰아내라. 조카야, 물에 젖은 옷은 이기고 나서 말리자.')],
    [3, [come('infantry-3', 'spear-2')], X('nezahualIz', '삼촌, 저는 네 해를 산에서 숨어 지냈습니다. 이 정도로 젖은 옷은 입고 말리는 게 빠릅니다!')],
    [6, [weaken(0.86, 'roadTepIz'), startle('tepanec')], X('cuauhtlatoaIz', '틀라텔롤코 사람들아, 장터 천막이라도 걷어 던져라! 저놈들 발이 걸렸다!')],
  ],
});

// 막스틀라가 둑길에 흙담을 쌓고 버틴 사흘. 나흘째 아침에 양쪽에서 쳤다.
export const threeDayDike = fight('사흘의 흙담', 'tepanec', `
  rrrr..f..rrrr
  rrr.......rrr
  rr.........rr
  rr.ccc.ccc.rr
  rr.c.....c.rr
  rr.........rr
  rrr.......rrr
  rrr...f...rrr
  rr.........rr
  rr..f...f..rr
  rrr.......rrr`, {
  me: [['itzcoatl', 6, 8], ['nezahualIz', 7, 8]],
  foe: [['dikeTepIz', 6, 3, 3, 'hold'], ['archTepIz', 5, 2, 2, 'guard'], ['spear', 4, 4], ['spear', 8, 4], ['infantry', 6, 5], ['archer', 3, 3, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 5, 5], ['infantry', 7, 5]],
  size: [5, 7], spots: [[5, 8], [4, 8], [8, 8], [5, 10], [7, 10], [6, 9]], choose: ALLIED,
  win: 'dikeTepIz',
  turns: [
    [1, [], I(null, '테파넥은 도시 밖 흙담 위에 진을 쳤다. 사흘을 싸웠으나 어느 쪽도 물러서지 않았다.'), G('양 끝으로 갈라져라. 흙담의 대장이 버티는 가운데로 함께 들어간다.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('dikeTepIz', '사흘을 두드려도 흙담은 흙담이다. 섬사람들아, 내일도 오겠느냐?')],
    [6, [weaken(0.86, 'dikeTepIz', 'archTepIz'), startle('tepanec')], X(null, '흙담 양쪽에서 방패가 올라온다. 담 위의 궁수들이 활을 돌렸다.')],
  ],
});

// 왕이 등에 진 작은 북을 울리자 군대가 뛰쳐나갔다.
export const smallDrum = fight('등에 진 작은 북', 'tepanec', `
  ff..f...f..ff
  f...........f
  .............
  ..f.......f..
  .............
  .....f.f.....
  .............
  ..f.......f..
  .............
  rrr.......rrr
  rrrr.....rrrr`, {
  me: [['itzcoatl', 6, 9], ['tlacaelelIz', 6, 8]],
  foe: [['plumeTepIz', 6, 1, 4], ['roadTepIz', 9, 2, 1], ['infantry', 4, 2], ['infantry', 8, 3], ['spear', 6, 3], ['spear', 3, 3], ['archer', 5, 1], ['archer', 7, 1], ['infantry', 10, 4], ['archer', 2, 2]],
  size: [5, 7], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [7, 9]], choose: ALLIED,
  win: 'plumeTepIz',
  turns: [
    [1, [], D(null, '선인장이 자라는 소코노치노팔리틀란에서 두 군대가 마주 섰다. 왕은 등에 작은 북을 메고 있었다.'), G('내가 북을 치기 전에는 아무도 나가지 마라. 소리가 나거든 저 금빛 깃을 단 장수에게 곧장 달려라.')],
    [3, [come('spear-1', 'infantry-1', 'infantry-2')], D(null, '앞줄의 귀족들이 “멕시코, 멕시코!”를 외치며 뛰쳐나갔다.'), X('tlacaelelIz', '겁나는 사람은 제 등만 보십시오. 등은 안 무섭게 생겼습니다!')],
    [6, [weaken(0.86, 'plumeTepIz')], D(null, '뒤에서 망설이던 이들도 하나둘 앞줄로 나아갔다.')],
    [8, [startle('tepanec')], X('plumeTepIz', '섬에서 공물이나 나르던 것들이… 언제부터 저렇게 뛰었느냐!')],
  ],
});

// 산 위의 불을 신호로 세 갈래가 함께 쳤다. 왕은 가운데의 경계 요새를 맡았다.
export const hillFire = fight('산 위의 불', 'tepanec', `
  mmf..ccc..fmm
  mf...c.c...fm
  f...........f
  ..ccc...ccc..
  ..c.......c..
  .............
  .f....f....f.
  .............
  ...f.....f...
  rr.........rr
  rrr.......rrr`, {
  me: [['itzcoatl', 6, 8], ['temayahuaIz', 7, 8]],
  foe: [['borderTepIz', 6, 1, 4, 'hold'], ['archTepIz', 3, 4, 2, 'guard'], ['plumeTepIz', 9, 4, 2], ['spear', 6, 3], ['spear', 5, 4], ['infantry', 7, 4], ['archer', 9, 2, 0, 'guard'], ['archer', 3, 2, 0, 'guard'], ['infantry', 1, 5], ['infantry', 11, 5]],
  size: [6, 8], spots: [[5, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: 'xayacamachIz godBearerIz tlacaelelIz tlacahuepanIz cuatlecoatlIz totopillaIz schoolIz epcoatlIz herbIz tlatolzacaIz telpochIz',
  win: 'borderTepIz',
  turns: [
    [1, [], I(null, '네사우알코요틀은 콰우테펙 산으로, 모테쿠소마와 콰우틀라토아친은 틀라코판 쪽으로, 이츠코아틀은 테마야우아친과 함께 테파넥의 경계 요새로 갔다. 산 위에 불이 오르면 함께 치기로 했다.'), G('저기 불이다. 다른 길은 저쪽에 맡기고 우리는 경계 요새의 대장을 친다.')],
    [3, [come('infantry-2', 'infantry-3')], X('temayahuaIz', '우에쇼친코 사람들은 산을 넘어왔소. 언덕 하나쯤은 아침 산책이오!')],
    [6, [startle('tepanec'), weaken(0.86, 'borderTepIz', 'plumeTepIz')], X(null, '북쪽 산기슭에서 흰 무명 갑옷의 물결이 내려왔다. 요새의 파수꾼들이 뒤를 돌아보기 시작했다.')],
  ],
});

// 1428년. 아스카포찰코, ‘개미 언덕’이 무너진 날
export const antHill = fight('개미 언덕의 도시', 'tepanec', `
  mf...ccc...fm
  f...cc.cc...f
  ....c...c....
  .cc.......cc.
  .c.........c.
  ....f...f....
  .cc.......cc.
  .............
  f...........f
  .............
  ff..f...f..ff`, {
  me: [['itzcoatl', 6, 9], ['tlacaelelIz', 5, 9]],
  foe: [['maxtlaIz', 6, 1, 5, 'hold'], ['palaceTepIz', 6, 2, 3, 'guard'], ['plumeTepIz', 4, 4, 2], ['templeTepIz', 8, 4, 1], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 3, 5], ['infantry', 9, 5], ['archer', 4, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['infantry', 1, 7], ['archer', 11, 5]],
  size: [6, 8], spots: [[4, 9], [7, 9], [8, 9], [5, 8], [6, 8], [7, 8], [3, 9]], choose: ALLIED,
  win: 'maxtlaIz palaceTepIz',
  turns: [
    [1, [], I(null, '경계 요새들을 놓고 백 날 넘게 벌인 싸움이 아스카포찰코 시내까지 이어졌다.'), G('개미 언덕이라는 이름대로 사람이 끝없이 나온다. 막스틀라와 궁문 경비대장을 물리치되 골목에서 흩어지지 마라.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('maxtlaIz', '우리 여종의 아들이 우리 집 대문을 두드리는구나!'), X('itzcoatl', '그렇다. 어머니가 채소를 이고 드나들던 문이라 길을 안다.')],
    [7, [startle('tepanec'), weaken(0.84, 'maxtlaIz', 'palaceTepIz')], X(null, '궁문을 에워쌌던 방패들이 한 줄씩 뒤로 밀려난다.')],
  ],
});
