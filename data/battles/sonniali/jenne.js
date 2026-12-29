import { F, G, MIDDLE, RIVER, T, X, come, fight, startle, weaken } from './kit.js';
// 1470년대. 젠네의 밤과 물, 풀라니와 호수 땅
// 1470년대 초. 시티 마을.
export const chiti = fight('시티의 밤', 'jenne', `
  ...............
  ..f.........f..
  ...............
  .....c.c.c.....
  ...............
  ...............
  ...............
  ....c.c.c.c....
  ...............
  ..f.........f..
  ...............`, {
  theme: 'night',
  me: [['sonniali', 7, 6]],
  foe: [['kuranSN', 7, 1, 2, 'guard'], ['kuranNightSN', 12, 5, 1], ['cavalry', 2, 2], ['cavalry', 12, 2], ['spear', 5, 2], ['spear', 9, 2], ['infantry', 1, 5], ['archer', 7, 2], ['archer', 3, 1]],
  size: [6, 8], spots: [[6, 6], [8, 6], [5, 6], [9, 6], [6, 5], [8, 5], [7, 5], [7, 8], [5, 8]], choose: RIVER,
  win: 'kuranNightSN kuranSN',
  turns: [
    [1, [], F('kuranSN', '이것은 나의 부끄러움이다! 남의 왕이 우리 주인을 치러 가는데, 우리 곁을 그냥 지나가게 두란 말이냐!'), G('누가 이 밤에 저렇게 큰 소리로 부끄러워하지? …다 일어나. 부끄러운 사람은 빨리 뛰어.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'kuranNightSN')], F(null, '쿠란은 큰 군대를 모아 밤에 그를 덮쳤다. 둘은 해가 뜰 때까지 싸웠다.'), X('kuranNightSN', '불은 켜지 마라! 아야. 방금 나를 친 게 우리 편이냐?')],
    [6, [startle('jenne'), weaken(0.86, 'kuranSN', 'kuranNightSN')], X('kuranSN', '해가 뜬다. 부끄러움은 씻었다. 이제 산으로 뛰어라!')],
  ],
});
// 1470년대 초. 코나.
export const kona = fight('코나의 갈대밭', 'jenne', `
  ssss...........
  sss..f.........
  ss.........f...
  sss............
  ssrr...........
  sss......f.....
  ss.............
  sss............
  ssss.......f...
  sssss..........`, {
  me: [['sonniali', 9, 8]],
  foe: [['tunkuySN', 9, 1, 2, 'guard'], ['konaSN', 5, 2, 1], ['archer', 4, 3], ['archer', 7, 2], ['spear', 7, 4], ['spear', 11, 4], ['cavalry', 13, 3], ['infantry', 9, 4], ['cavalry', 13, 2]],
  size: [6, 8], spots: [[8, 8], [10, 8], [7, 8], [12, 8], [8, 9], [10, 9], [9, 9], [11, 9]], choose: RIVER,
  win: 'konaSN tunkuySN',
  turns: [
    [1, [], F(null, '코나에 이르자 툰쿠이가 쿠란처럼 그를 덮쳤다.'), X('tunkuySN', '쿠란은 밤에 해서 졌다. 나는 낮에 하겠다. 적어도 서로 얼굴은 보자.'), G('갈대가 바람도 없는데 흔들리네. 물고기거나, 부끄러운 사람이 또 있거나.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1')], X('konaSN', '그물 던져라! 말 다리에 걸리면 큰 놈이다! 오늘 저녁은 말… 아니, 사람을 잡으면 안 먹는다!')],
    [6, [startle('jenne'), weaken(0.86, 'tunkuySN', 'konaSN')], X('tunkuySN', '낮에 해도 지는구나. 그럼 밤낮 탓이 아니었군.')],
  ],
});
// 1470년대 초. 젠네 앞 들판.
export const suriya = fight('셀 수 없는 군대', 'jenne', `
  ...............
  ..f.........f..
  ...............
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  srrsssssssssrrs
  ...............`, {
  me: [['sonniali', 7, 7]],
  foe: [['suriyaSN', 7, 1, 3, 'guard'], ['suriyaDrumSN', 9, 2, 1], ['cavalry', 2, 3], ['cavalry', 12, 3], ['spear', 5, 3], ['spear', 9, 3], ['infantry', 7, 3], ['infantry', 4, 3], ['infantry', 10, 3], ['archer', 5, 2], ['archer', 7, 2]],
  size: [7, 9], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [4, 7], [10, 7], [6, 8], [8, 8], [7, 8]], choose: RIVER,
  win: 'suriyaDrumSN suriyaSN',
  turns: [
    [1, [], F(null, '이어 수리야가 셀 수 없이 많은 사람을 이끌고 내려왔다.'), X('suriyaSN', '끝이 보이느냐? 나도 안 보인다. 그래서 내 군대가 얼마인지는 나도 모른다.'), G('세지 마. 세다 보면 졸려. 앞에 있는 한 사람만 봐. 그다음에 또 한 사람.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('suriyaDrumSN', '왼쪽 북은 앞으로, 오른쪽 북은 뒤로! 가운데는… 가운데 북은 누가 가져갔어?')],
    [7, [startle('jenne'), weaken(0.86, 'suriyaSN', 'suriyaDrumSN')], F(null, '그는 앞의 두 장수에게 한 것과 똑같이 이 군대도 깨뜨렸다.'), X('suriyaSN', '이제 끝이 보이는구나. 셀 수도 있겠어.')],
  ],
});
// 1470년대. 젠네.
export const jenne = fight('물에 갇힌 성', 'jenne', `
  ...............
  ...............
  cccc.cc.cc.cccc
  ...............
  srrsssrrrsssrrs
  srrsssrrrsssrrs
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  me: [['sonniali', 7, 8], ['bakarSN', 5, 8]],
  foe: [['kunburuSN', 7, 0, 3, 'guard'], ['jenneWallSN', 5, 1, 2], ['archer', 9, 1, 1], ['archer', 3, 1, 1], ['archer', 7, 1, 1], ['spear', 4, 3], ['spear', 10, 3], ['spear', 7, 3], ['infantry', 2, 3], ['infantry', 12, 3], ['infantry', 7, 2]],
  size: [7, 9], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [10, 8], [6, 9], [8, 9], [7, 9], [5, 9]], choose: RIVER,
  win: 'jenneWallSN kunburuSN',
  turns: [
    [1, [], F(null, '여섯 달 동안 낮마다 싸우고, 젠네의 왕은 밤마다 성벽을 쌓았다. 어느 아침 강물이 불어 도성을 둘러쌌다. 그는 배 사백 척으로 들고 나는 길을 막았다.'), X('kunburuSN', '어제는 저기가 밭이었는데 오늘은 물고기가 지나가는군. 저 사람은 아직도 있나? 배를 가져왔어? …한숨 더 자고 생각하자.'), G('물이 다섯째 금까지 찼다. 일곱째가 끝이야. 그 전에 저 문까지 노를 젓는다.')],
    [4, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], T(null, '먹을 것이 줄어 도성 사람들이 굶주렸다. 그래도 굳세게 버텼다. 그는 그 사실을 몰랐다.'), X('jenneWallSN', '벽돌은 밤새 구울 수 있는데, 밥은 밤새 구울 게 없구나.')],
    [7, [startle('jenne'), weaken(0.86, 'kunburuSN', 'jenneWallSN')], X('bakarSN', '물이 여섯째 금입니다! 지금이면 문턱까지 배가 닿습니다!')],
  ],
});
// 1470년대. 풀라니의 풀밭.
export const fulani = fight('풀밭의 소 떼', 'fula', `
  ...............
  ..f.........f..
  ...............
  ...............
  ....s.....s....
  ...............
  ..f.........f..
  ...............
  ...............
  ...............`, {
  build: 'yurt',
  me: [['sonniali', 7, 8]],
  foe: [['sonfotirSN', 7, 1, 2, 'guard'], ['fulaBowSN', 5, 2, 2], ['archer', 9, 2], ['archer', 3, 3], ['spear', 6, 3], ['spear', 8, 3], ['cavalry', 11, 3], ['cavalry', 2, 4], ['infantry', 7, 4]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: MIDDLE,
  win: 'fulaBowSN sonfotirSN',
  turns: [
    [1, [], F(null, '그가 풀라니보다 더 미워한 사람들은 없었다고 한다. 그는 젠네에서 돌아오는 길에 풀라니를 붙잡아 가오로 데려갔다.'), X('sonfotirSN', '소가 어디 가는지 묻지 마라. 우리도 소에게 묻고 따라간다. 네 땅인 줄은 소가 몰랐다.'), G('강가의 밭을 밟은 게 벌써 네 번째야. …화가 나면 셈이 빨라지는군.')],
    [3, [come('archer-1', 'archer-2', 'cavalry-1')], X('fulaBowSN', '소 뒤에 숨지 마라! 소가 놀란다! 소 앞에 서라!')],
    [6, [startle('fula'), weaken(0.86, 'sonfotirSN', 'fulaBowSN')], T(null, '그는 손포티르 부족을 치고 많은 여인을 붙잡았다.'), X('sonfotirSN', '소는 다시 모으면 된다. 사람은… 사람은 이름을 다 불러 봐야 안다.')],
  ],
});
// 1470년대 · 해는 전하지 않음. 바라.
export const bara = fight('바라의 여왕', 'tuareg', `
  ..........sssss
  ...f.......ssss
  ............sss
  ........f...sss
  ...........rrss
  ............sss
  ....f.......sss
  ............sss
  ...........ssss
  ..........sssss`, {
  name: '산하자', build: 'yurt',
  me: [['sonniali', 5, 8]],
  foe: [['bikunSN', 5, 1, 3, 'guard'], ['nunuSN', 8, 2, 2], ['horsearcher', 2, 3], ['horsearcher', 9, 3], ['cavalry', 1, 2], ['cavalry', 7, 3], ['spear', 5, 3], ['archer', 4, 2], ['infantry', 6, 3]],
  size: [6, 8], spots: [[4, 8], [6, 8], [3, 8], [7, 8], [4, 9], [6, 9], [5, 9], [2, 8]], choose: MIDDLE,
  win: 'nunuSN bikunSN',
  turns: [
    [1, [], T(null, '그는 바라와 산하자 누누의 땅도 얻었다. 그때 그곳은 여왕 비쿤 카비가 다스리고 있었다.'), X('bikunSN', '손님은 말에서 내려 차 한 잔 하는 것이 순서인데. 내리지 않을 사람의 얼굴이구나. 물은 끓여 두마.'), G('…먼저 말을 거는 왕은 오랜만이네. 저 사람, 우리 할머니 같은 데가 있어.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'nunuSN')], X('nunuSN', '여왕님, 물이 끓습니다! 싸움부터 할까요, 불부터 끌까요?')],
    [6, [startle('tuareg'), weaken(0.86, 'bikunSN', 'nunuSN')], X('bikunSN', '호수는 가져가라. 이 땅에서는 물이 스스로 자리를 옮긴다. 해마다 다시 찾아야 할 거다.')],
  ],
});
// 1470년대 · 해는 전하지 않음. 존조.
export const djondjo = fight('말 탄 사람은 둘뿐', 'jenne', `
  ...............
  ..f.........f..
  ...............
  ccccc.ccc.ccccc
  ...............
  ...............
  ssrrsssssssrrss
  ...............
  ...............
  ...............`, {
  name: '존조',
  me: [['sonniali', 7, 8], ['dirmaSN', 5, 8]],
  foe: [['djondjoSN', 7, 1, 3, 'guard'], ['djondjoGateSN', 5, 2, 2], ['archer', 9, 2, 1], ['archer', 7, 2], ['spear', 5, 4], ['spear', 9, 4], ['infantry', 7, 4], ['infantry', 3, 4], ['cavalry', 12, 4]],
  size: [6, 8], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [6, 9], [8, 9], [7, 9], [5, 9]], choose: MIDDLE,
  win: 'djondjoGateSN djondjoSN',
  turns: [
    [1, [], T(null, '그는 존조를 얻었다. 디르마의 우두머리에게는 그 고을에 말을 탄 채 들어와도 좋다고 했다.'), X('djondjoSN', '여기는 말을 타고 못 들어온다. 골목이 좁아서가 아니라 예의 때문이다. …좁기도 하지만.'), G('디르마코이, 길은 네가 알지? 이기면 저 골목을 말 타고 지나가게 해 줄게.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('dirmaSN', '정말입니까? 저 골목에서 어릴 때 말 타다 맞았습니다! 세 번이나요!')],
    [6, [startle('jenne'), weaken(0.86, 'djondjoSN', 'djondjoGateSN')], X('djondjoGateSN', '말에서 내리… 아니, 타셔도 됩니다! 머리만 조심하십시오! 문이 낮습니다!')],
  ],
});
// 1470년대 · 해는 전하지 않음. 쿤타의 땅.
export const kunta = fight('쿤타의 우물', 'diaghan', `
  ...............
  .f...........f.
  ...............
  .......s.......
  ...............
  ...f.......f...
  ...............
  ...............
  ...............
  ...............
  ...............`, {
  name: '쿤타', theme: 'sand', build: 'yurt',
  me: [['sonniali', 7, 9]],
  foe: [['kuntaSN', 7, 1, 3, 'guard'], ['kuntaRiderSN', 11, 2, 2], ['horsearcher', 3, 2], ['horsearcher', 5, 3], ['horsearcher', 9, 3], ['cavalry', 2, 4], ['cavalry', 12, 4], ['spear', 7, 2], ['archer', 9, 2]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [4, 9], [6, 10], [8, 10], [7, 10]], choose: MIDDLE,
  win: 'kuntaRiderSN kuntaSN',
  turns: [
    [1, [], F(null, '쿤타의 땅에서 사바르두구까지 그의 말발굽이 닿지 않은 곳이 없었다고 한다.'), X('kuntaSN', '우물 하나에 이름이 셋 있다. 판 사람, 고친 사람, 마신 사람. 너는 어느 이름으로 적을까?'), G('마신 사람. 한 바가지만. …그 뒤 이야기는 마시고 나서 하지.')],
    [3, [come('horsearcher-1', 'cavalry-1', 'kuntaRiderSN')], X('kuntaRiderSN', '우물 뚜껑을 덮어라! 모래가 들어간다! 싸움은 저쪽에서 하란 말이다!')],
    [6, [startle('diaghan'), weaken(0.86, 'kuntaSN', 'kuntaRiderSN')], X('kuntaSN', '적어 두마. 손니 알리, 마신 사람. 고치고 가면 이름을 하나 더 주지.')],
  ],
});
