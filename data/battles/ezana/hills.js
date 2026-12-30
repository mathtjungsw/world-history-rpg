import { D, G, HILLS, ROADS, X, Z, but, come, fight, startle, weaken } from './kit.js';

// 340년대로 가정한 고원 둘레의 원정. 아그웨잣과 사라네

// 비문 9번(RIÉ 187). 선물을 바친 왕의 배신과 아그웨잣 원정
export const agwezat = fight('사흘째의 짐', 'agwezat', `
  mm....f....mm
  m..........mm
  ....f......m.
  ..m......f...
  ..mm.........
  ......m......
  ......mm....f
  .f...........
  .........f...
  ...f.........
  .............
  m...........m`, {
  region: 'highland',
  me: [['ezana', 6, 10], ['gebraEZ', 7, 10]],
  foe: [['abaalkewoEZ', 6, 2, 1], ['saltHeadEZ', 9, 4, 1], ['spear', 5, 3], ['spear', 7, 3], ['archer', 4, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['cavalry', 1, 5], ['infantry', 11, 5]],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(HILLS, 'gebraEZ'),
  win: 'saltHeadEZ abaalkewoEZ',
  turns: [
    [1, [], Z(null, '아그웨잣의 왕 아바알케오가 백성과 함께 와서 선물을 바쳤다. 그러나 사흘째에 그의 배신이 드러났다.'), D(null, '비문 끝이 깨졌다. 선물과 왕의 체포는 버지의 요약에 남아 있고, 산길에서 군대와 맞서는 장면은 게임에서 그린 것이다.'), X('gebraEZ', '스무 날 치로 모아 둔 자루 말입니다. 위에만 곡식이고 아래는 모래입니다.'), G('모래는 돌려주고 오세. 저 산자락 사이에 모여 있군.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'infantry-1')], X('saltHeadEZ', '들켰으면 할 수 없지. 이틀만 더 모르면 좋았을 걸!')],
    [6, [weaken(0.84, 'abaalkewoEZ', 'saltHeadEZ')], X('abaalkewoEZ', '선물은 진심이었다. 처음 하루는.')],
  ],
});

// 비문 10번(RIÉ 188). 먼저 보낸 세 군대를 따라가 알라하에 진을 치고 군사를 내보낸 싸움
export const alaha = fight('알라하의 진', 'sarane', `
  ....f.....f..
  .ff..........
  .f......mm...
  ........mmm..
  ....f......f.
  ff...........
  .f....f......
  ...........ff
  ..f.........f
  .............
  .............
  f...........f`, {
  region: 'savanna',
  me: [['ezana', 6, 10], ['asgedaEZ', 7, 10]],
  foe: [['roadHeadEZ', 5, 3, 1], ['saraneHeadEZ', 7, 1, 1, 'hold'], ['archer', 3, 2], ['archer', 7, 4], ['spear', 6, 2, 0, 'guard'], ['spear', 8, 1, 0, 'guard'], ['infantry', 2, 4], ['infantry', 10, 5], ['cavalry', 11, 2]],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(ROADS, 'asgedaEZ'),
  win: 'roadHeadEZ saraneHeadEZ',
  turns: [
    [1, [], Z(null, '먼저 마하자와 다쿠엔과 하라의 군대를 보내고, 왕도 뒤따라가 군사들이 모인 알라하에 진을 쳤다. 군사들은 거기서 나아갔다.'), D(null, '사라네의 나라 아판이 어디인지는 모른다. 옛 학자 버지는 먼 남쪽으로 짐작했다.'), X('asgedaEZ', '먼저 와서 천막을 다 쳐 놨습니다. 폐하 것은 문이 북쪽입니다. 저쪽 연기가 잘 보이게요.'), G('연기가 두 군데로군. 길목과 언덕 위.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('roadHeadEZ', '또 상인이냐? …짐이 없네. 창만 잔뜩 들고 왔네!')],
    [6, [startle('sarane'), weaken(0.84, 'saraneHeadEZ', 'roadHeadEZ')], X('saraneHeadEZ', '여기까지 오는 데 한 달은 걸릴 줄 알았다. 도대체 뭘 타고 온 거냐.')],
  ],
});

// 비문 10번(RIÉ 188). 사네·사완테·게마·자흐탄 네 부족을 치고 알리타와 두 자녀를 사로잡은 싸움
export const fourTribes = fight('네 이름과 알리타', 'sarane', `
  ....mm.......
  .....m...f...
  .f...........
  ..........f..
  .............
  f...m...m...f
  ....mm.mm....
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  region: 'savanna',
  me: [['ezana', 6, 10], ['senuEZ', 7, 10]],
  foe: [['alitaEZ', 6, 1, 2, 'hold'], ['saneEZ', 1, 4, 1], ['sawanteEZ', 4, 3, 1], ['gemaEZ', 8, 3, 1], ['zahtanEZ', 11, 4, 1], ['spear', 5, 2, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 6, 3], ['infantry', 3, 2], ['infantry', 9, 1]],
  size: [5, 7], spots: [[5, 10], [8, 10], [4, 10], [5, 11], [6, 11], [7, 11]], choose: but(ROADS, 'senuEZ'),
  win: 'saneEZ sawanteEZ gemaEZ zahtanEZ alitaEZ',
  turns: [
    [1, [], Z(null, '사네와 사완테와 게마와 자흐탄, 사라네의 네 부족을 쳤다. 이 대목에 알리타와 두 자녀도 등장한다.'), X('senuEZ', '깃발이 넷입니다. 저 뒤에 깃발 없는 사람이 하나 더 있고요.'), G('깃발이 없는 쪽을 다들 자꾸 돌아보는군. 저 사람이 알리타일세.')],
    [3, [come('infantry-1', 'infantry-2', 'archer-1')], X('gemaEZ', '왼쪽부터 가기로 하지 않았나?'), X('sawanteEZ', '우리 왼쪽 말인가, 너희 왼쪽 말인가?')],
    [6, [weaken(0.84, 'alitaEZ', 'saneEZ', 'zahtanEZ')], X('alitaEZ', '아이들은 뒤로 가라. 돌아보지 말고 가라.')],
  ],
});
