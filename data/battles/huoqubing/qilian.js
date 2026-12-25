import { G, H, S, WEST, X, Z, come, fight, startle, weaken } from './kit.js';

// 기원전 121년 여름. 북지에서 나가 균기의 물을 건넜다. 함께 나간 공손오는 길을 잃었다.
export const junqiFord = fight('오지 않는 공손오', `
  ......rr.....
  ..f...rr..f..
  ......rr.....
  .....rr......
  .............
  .....rr......
  ......rr.....
  ..f...rr...f.
  ......rr.....
  mm....rr...mm`, {
  theme: 'sand', me: [['huoqubing', 1, 4]],
  foe: [['junqiKeeper', 11, 4, 1, 'guard'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['spear', 7, 4, 0, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 6], ['horsearcher', 10, 8], ['horsearcher', 10, 1], ['infantry', 9, 4]],
  size: [6, 7], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4]], choose: WEST,
  win: 'junqiKeeper', bonus: 11,
  turns: [
    [1, [], H(null, '거병은 북지에서 나가 깊이 들어갔다. 합기후 공손오가 길을 잃어 서로 만나지 못했다.'), G('기다리면 물이 떨어진다. 오지 않는 군대는 없는 군대로 친다. 건너자.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('junqiKeeper', '두 길로 온다더니 하나뿐이다! 나머지가 오기 전에 끝내라!')],
    [7, [startle('hunnu'), weaken(0.86, 'junqiKeeper')], X('huoqubing', '흔적을 남겨라. 합기후가 보고 따라올지도 모르니까.')],
  ],
});

// 거연의 물가를 건넜다.
export const juyanLake = fight('거연의 갈대밭', `
  ....rrrrr....
  ...rrrrrrr...
  ....rrrrrf...
  ..f...r......
  .........ccc.
  .........c.c.
  ..f...r..c.c.
  ....rrrrrf...
  ...rrrrrrr...
  ....rrrrr....`, {
  theme: 'sand', me: [['huoqubing', 1, 5]],
  foe: [['juyanKeeper', 10, 5, 1, 'hold'], ['archer', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['spear', 8, 5, 0, 'guard'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['horsearcher', 11, 2], ['horsearcher', 11, 8], ['cavalry', 12, 3]],
  size: [6, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [0, 5], [0, 4]], choose: WEST,
  win: 'juyanKeeper',
  turns: [
    [1, [], S(null, '표기장군은 거연을 넘어 기련산에 이르렀다.'), G('물이다. 말부터 먹여라. 그다음이 사람, 그다음이 싸움이다.')],
    [4, [come('cavalry-3', 'horsearcher-1')], X('juyanKeeper', '이 호수까지 온 한나라 군대는 없었다. 사막이 문이었는데… 문이 열렸구나.')],
    [7, [startle('hunnu'), weaken(0.86, 'juyanKeeper')], X('huoqubing', '여기서 남쪽으로 꺾는다. 저들은 등 뒤를 보지 않는다.')],
  ],
});

// 소월지를 지나 기련산을 쳤다. 추도왕이 무리와 함께 항복했다.
export const qilianSlope = fight('기련산을 치다', `
  mmmmmmmmmmmmm
  mmmm.ccccmmmm
  mmm..c..c.mmm
  mm...c..c..mm
  m...........m
  ....f...f....
  .............
  .............
  ..f.......f..
  .............`, {
  theme: 'snow', me: [['huoqubing', 6, 8]],
  foe: [['qiutuKing', 7, 2, 1, 'hold'], ['spear', 6, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 5, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['horsearcher', 3, 4], ['horsearcher', 10, 4], ['cavalry', 1, 6], ['cavalry', 11, 6], ['infantry', 6, 5]],
  size: [6, 7], spots: [[5, 7], [6, 7], [7, 7], [5, 8], [7, 8], [6, 9]], choose: WEST,
  win: 'qiutuKing',
  turns: [
    [1, [], H('hanwudi', '균기를 건너고 거연을 지나 마침내 소월지에 이르러 기련산을 쳤다.'), G('저들은 북쪽만 지켰다. 우리는 이미 산 밑에 있다. 위로 쳐 올라간다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('qiutuKing', '눈 녹은 물로 말을 기르고 소를 살찌우던 산이다. 여기를 잃으면 어디로 가란 말이냐.')],
    [7, [startle('hunnu'), weaken(0.86, 'qiutuKing')], H('hanwudi', '항복하는 이를 놓아주고 이루면 그칠 줄 안다고 할 만하다.')],
  ],
});

// 조파노가 속복왕을 베고 계저왕을 사로잡았다.
export const twoKings = fight('조파노와 두 왕', `
  mm.........mm
  m...f.......m
  .........f...
  .............
  ....f........
  .............
  .........f...
  .............
  m...f.......m
  mm.........mm`, {
  me: [['huoqubing', 1, 5], ['zhaoponu', 3, 4]],
  foe: [['supuKing', 10, 3, 1], ['jijuKing', 10, 7, 1], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cavalry', 7, 7], ['horsearcher', 9, 1], ['horsearcher', 9, 8], ['spear', 9, 5], ['infantry', 8, 4], ['infantry', 8, 6]],
  size: [6, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [0, 5]], choose: WEST.replace('zhaoponu ', ''),
  win: 'supuKing jijuKing',
  turns: [
    [1, [], S('hanwudi', '응격사마 조파노는 두 번 표기장군을 따라 속복왕을 베고 계저왕을 사로잡았다.'), X('zhaoponu', '저는 저 천막들 사이에서 몇 해를 살았습니다. 어느 말이 먼저 지치는지도 압니다. 앞을 맡겨 주십시오.'), G('맡긴다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('supuKing', '봄에 내 사람들을 치고 간 놈들이 또 왔구나! 이번에는 돌려보내지 않는다.')],
    [7, [startle('hunnu'), weaken(0.86, 'supuKing', 'jijuKing')], S('hanwudi', '교위 고불식은 호우도왕의 왕자 이하 열한 명을 사로잡았고, 교위 복다도 공이 있었다.')],
  ],
});

// 역득에서 무위를 떨치고 단환왕을 얻었다.
export const ludePlain = fight('역득 들판의 다섯 왕', `
  .......f......
  .ccc.....ccc..
  .c.........c..
  .ccc.....ccc..
  ......f.......
  ..............
  ...f......f...
  ..............
  ..............
  mm..........mm`, {
  me: [['huoqubing', 6, 8]],
  foe: [['shanhuanKing', 10, 2, 1, 'guard'], ['fiveKing', 2, 2, 1, 'guard'], ['archer', 3, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['cavalry', 5, 4], ['cavalry', 8, 4], ['horsearcher', 0, 5], ['horsearcher', 13, 5], ['infantry', 6, 5], ['infantry', 7, 5], ['spear', 6, 2]],
  size: [6, 7], spots: [[5, 7], [6, 7], [7, 7], [5, 8], [7, 8], [8, 7]], choose: WEST,
  win: 'shanhuanKing fiveKing',
  turns: [
    [1, [], H('hanwudi', '역득에서 무위를 떨쳐 단우 밑의 단환왕과 추도왕을 얻었다. 상국과 도위와 함께 항복한 무리가 이천오백 명이다.'), G('두 진영이 서로 돕지 못하게 가운데로 들어간다. 갈라지면 한쪽씩이다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('shanhuanKing', '산도 내주고 물도 내주고, 이제 들판까지 내주란 말이냐!')],
    [7, [startle('hunnu'), weaken(0.86, 'shanhuanKing', 'fiveKing')], S('hanwudi', '벤 머리와 사로잡은 이가 삼만이백이다. 다섯 왕과 그 어머니, 단우의 알지와 왕자 쉰아홉 명을 얻었다.')],
  ],
});

// 기원전 121년 가을. 항복하러 온 진영에서 달아나려는 이들을 막았다.
export const hunyeCamp = fight('흔들리는 항복', `
  ..cccccccc...
  ..c......c...
  ..c......c...
  ..ccc..ccc...
  .............
  .............
  ..f.......f..
  rrrrr...rrrrr
  rrrrr...rrrrr
  .............`, {
  me: [['huoqubing', 6, 6]],
  foe: [['hunyeRebel', 5, 1, 1, 'guard'], ['xiutuRebel', 8, 2, 1], ['spear', 5, 3, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['archer', 4, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['cavalry', 1, 4], ['cavalry', 11, 4], ['horsearcher', 0, 2], ['horsearcher', 12, 2], ['infantry', 6, 1]],
  size: [6, 7], spots: [[5, 5], [6, 5], [7, 5], [5, 6], [7, 6], [6, 7]], choose: WEST,
  win: 'hunyeRebel xiutuRebel',
  turns: [
    [1, [], S(null, '표기장군이 강을 건너 혼야왕의 무리와 마주 보았다. 한나라 군대를 보고 항복하지 않으려는 이가 많아 여럿이 달아났다.'), G('여기서 물러나면 사만 명이 도로 적이 된다. 들어간다. 왕의 천막까지 곧장.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('hunyeRebel', '왕이 우리를 팔았다! 강을 건너면 모두 종이 된다. 북쪽으로 뛰어라!')],
    [7, [startle('hunnu'), weaken(0.86, 'hunyeRebel', 'xiutuRebel')], Z(null, '표기장군은 말을 달려 들어가 혼야왕을 만나고, 달아나려는 팔천 명을 베었다. 그리고 왕을 먼저 천자에게 보내고 무리를 모두 이끌어 강을 건넜다.')],
  ],
});
