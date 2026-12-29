import { A, G, J, LATE, N, R, WEST, X, Z, come, fight, startle, weaken } from './kit.js';

// 687~698년. 사막의 오아시스에서 황수의 겨울까지

// 687년 무렵. 언기.
export const yanqi = fight('호수 옆의 언기', 'yanqi', `
  ....ssssss....
  ..............
  .......f......
  ..............
  cccc.cccc.cccc
  ..............
  .f..........f.
  ..............
  ..............
  .....f........
  ..............`, {
  theme: 'sand', build: 'mud',
  me: [['trinring', 7, 8]],
  foe: [['yanqiKingTR', 7, 1, 2, 'guard'], ['yanqiGateTR', 9, 3, 1], ['spear', 4, 3], ['archer', 6, 3], ['archer', 11, 3], ['infantry', 5, 5], ['cavalry', 3, 6], ['cavalry', 10, 6]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'yanqiGateTR yanqiKingTR',
  turns: [
    [1, [], A(null, '돼지의 해 687년. 대신 친링이 돌궐 땅으로 군대를 이끌고 갔다.'), X('yanqiKingTR', '작년에는 당나라 군대가 나가면서 문을 닫으라더니, 올해는 토번 군대가 오면서 문을 열라 하는구나.'), G('성벽보다 저 호수를 봐라. 사막에서는 물 옆에 사는 사람이 가장 오래 버틴다. 오래 끌지 말자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X('yanqiGateTR', '문고리를 잡은 사람은 바뀌어도 문은 그대로다. 내 아버지도 이 문을 지켰다!')],
    [6, [startle('yanqi'), weaken(0.84, 'yanqiKingTR', 'yanqiGateTR')], Z(null, '당나라 책은 이 무렵 토번이 언기를 깨뜨렸다고만 적었다.'), X('yanqiKingTR', '문은 열겠소. 대신 한 가지만 물읍시다. 내년에는 누구에게 열어야 합니까?')],
  ],
});

// 689년 음력 5월. 인식가하.
export const yinshi = fight('눈 내리는 인식가하', 'tang', `
  ...............
  ..f.........f..
  ...............
  ...............
  ssssrrrssrrrsss
  sssrrrrsrrrssss
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  name: '위대가군', theme: 'snow',
  me: [['trinring', 7, 8]],
  foe: [['weidaijiaTR', 7, 1, 2, 'guard'], ['yanwenguTR', 10, 2, 1], ['spear', 5, 3], ['spear', 9, 3], ['infantry', 7, 3], ['infantry', 4, 2], ['archer', 6, 2], ['archer', 8, 2], ['cavalry', 11, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'yanwenguTR weidaijiaTR',
  turns: [
    [1, [], J(null, '위대가가 서른여섯 총관을 거느리고 인식가하에 이르러 토번과 싸웠다. 처음에는 이겼으나 뒤에는 졌다.'), X('weidaijiaTR', '옛날 화살 맞은 왼발이 쑤신다. 눈이 오겠군. 오월에 눈이라니.'), G('첫 줄은 물러나도 된다. 물러나되 등을 보이지 마라. 저쪽은 밥이 사흘 치밖에 없다. 우리는 나흘을 버티면 된다.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'yanwenguTR')], X('yanwenguTR', '밀린다! 저들이 밀린다! 군량이 오기 전에 끝내야 한다!'), X('trinring', '저 사람이 방금 다 말해 주었다. 군량이 안 온단다.')],
    [6, [startle('tang'), weaken(0.84, 'weidaijiaTR', 'yanwenguTR')], Z(null, '큰 눈이 내리고 군량이 이어지지 않아, 얼고 굶어 죽은 군사가 매우 많았다.'), X('weidaijiaTR', '불을 피워라. 창 자루라도 태워라. 사람부터 녹여라.')],
  ],
});

// 695년 음력 7월. 임도.
export const lintao = fight('임도의 봉화', 'tang', `
  ....f....f....
  ..............
  ..............
  ccccc.cc.ccccc
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  ......f.......
  ..............`, {
  name: '임도 수비군', build: 'classic',
  me: [['trinring', 6, 8], ['tsenbaTR', 8, 8]],
  foe: [['lintaoTR', 6, 1, 2, 'guard'], ['beaconTR', 8, 2, 1], ['spear', 5, 2], ['spear', 8, 4], ['archer', 3, 2], ['archer', 10, 2], ['infantry', 5, 4], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[5, 8], [7, 8], [9, 8], [5, 9], [7, 9], [8, 9]], choose: LATE,
  win: 'beaconTR lintaoTR',
  turns: [
    [1, [], N(null, '695년, 흠릉과 찬파가 임도를 쳤다. 두 형제가 함께 나선 싸움이었다.'), X('beaconTR', '봉화를 올려라! 한 번이면 적은 수, 두 번이면 많은 수… 세 번은 뭐였지? 세 번 올려!'), G('찬파, 봉화가 세 번이다. 우리를 꽤 크게 쳐 주는구나. 저 연기가 낙양에 닿기 전에 끝내자.')],
    [3, [come('cavalry-1', 'infantry-1', 'spear-2')], X('tsenbaTR', '형님, 저는 이 동네 봉화를 서른 해 봤습니다. 저 사람, 지난번보다 빨라졌어요.')],
    [6, [startle('tang'), weaken(0.84, 'lintaoTR', 'beaconTR')], X('lintaoTR', '왕효걸 장군이 오신다! 이 성을 알고, 저 사람들을 아는 분이다. 조금만 더 버텨라!')],
  ],
});

// 696년 음력 3월. 소라한산.
export const suluohan = fight('호랑이 고개', 'tang', `
  mmm.........mmm
  mm...........mm
  m.............m
  ...............
  ....f.....f....
  ...............
  ...............
  m.............m
  mm...........mm
  mmm.........mmm
  mmmm.......mmmm
  mmmm.......mmmm`, {
  name: '왕효걸군',
  me: [['trinring', 7, 8], ['tsenbaTR', 7, 9]],
  foe: [['wangxiaojieTR', 7, 1, 3, 'guard'], ['loushideTR', 9, 0, 1], ['spear', 5, 2], ['spear', 9, 2], ['cavalry', 3, 3], ['cavalry', 11, 3], ['infantry', 6, 3], ['infantry', 8, 3], ['archer', 5, 1], ['archer', 10, 1]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9]], choose: LATE,
  win: 'loushideTR wangxiaojieTR',
  turns: [
    [1, [], R(null, '왕효걸이 이끄는 당나라 군대가 나타나자, 대신 친링은 야크의 싸움법을 썼다.'), X('wangxiaojieTR', '흠릉! 내가 보낸 자루는 받았겠지! 좁쌀을 다 세었는가!'), G('야크는 바람이 불면 어깨를 붙이고 새끼를 안에 둔다. 우리도 그렇게 선다. 바람이 지칠 때까지.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2', 'infantry-1')], R('trinring', '작은 새가 아무리 많아도 매 한 마리의 먹이다. 백 년 된 전나무의 맞수는 도끼 하나다.'), X('loushideTR', '비유가 참 많은 분이시군. 침을 뱉으면 마를 때까지 기다리는 게 내 방식인데, 저분도 기다리는 분인가 보오.')],
    [6, [startle('tang'), weaken(0.84, 'wangxiaojieTR', 'loushideTR')], J(null, '관군이 크게 졌다.'), X('wangxiaojieTR', '저 어깨들이 안 떨어진다. 저 사람은 정말로 야크를 키워 본 게로군…')],
  ],
});

// 698년 겨울. 크고 작은 총카.
export const tsongkha = fight('총카의 겨울', 'tang', `
  ...f......f...
  ..............
  ..............
  .....ff.......
  ..............
  srrssssssrrsss
  srrssssssrrsss
  ..............
  ..............
  ..f........f..
  ..............`, {
  name: '투푸시군', theme: 'snow',
  me: [['trinring', 6, 8]],
  foe: [['thugpushiTR', 7, 1, 2, 'guard'], ['tsongVanTR', 9, 3, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['spear', 6, 2], ['spear', 8, 2], ['archer', 4, 2], ['archer', 10, 2], ['infantry', 7, 3]],
  size: [5, 7], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: LATE,
  win: 'thugpushiTR',
  turns: [
    [1, [], A(null, '개의 해 698년 겨울. 대신 친링이 크고 작은 총카로 군대를 이끌고 갔다.'), X('thugpushiTR', '물이 얼지 않은 곳이 두 군데다. 거기만 보고 있으면 된다.'), G('손이 시리면 고삐를 겨드랑이에 껴라. 집에 가서 보리죽을 먹자. …올해는 냄비가 좀 크겠구나.')],
    [3, [come('cavalry-1', 'cavalry-2', 'tsongVanTR', 'infantry-1')], X('tsongVanTR', '저 늙은이가 논흠릉이다! 스물여덟 해 동안 아무도 못 잡은 사람이야!'), X('trinring', '그렇게 오래됐나. 저 사람이 나보다 잘 세는구나.')],
    [6, [startle('tang'), weaken(0.84, 'thugpushiTR', 'tsongVanTR')], X('thugpushiTR', '듣자 하니 그대 나라의 왕은 북쪽으로 사냥을 갔다던데. 대신도 모르게 무엇을 잡으러 갔소?')],
  ],
});
