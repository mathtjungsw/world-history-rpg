import { EAST, G, T, X, come, fight, startle, weaken } from './kit.js';

// 751~752년. 소그드와 부하라 사람들을 치고 사마르칸트의 성벽을 쌓게 했다는 한 줄이 기록의 전부다. 성의 모습과 지키는 사람은 각색이다.
export const sogdRoad = fight('소그드의 성', 'sogd', `
  .............
  ..mm.....mm..
  ...ccc.ccc...
  ...c.....c...
  ...c.....c...
  ...ccc.ccc...
  .............
  .f.........f.
  .............
  ....f...f....
  .............`, {
  me: [['abumuslim', 6, 9], ['abuDawudAm', 7, 9]],
  foe: [['dihqanAm', 6, 3, 2, 'hold'], ['gateSogdAm', 6, 5, 1], ['spear', 5, 6], ['spear', 7, 6], ['archer', 4, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['horsearcher', 2, 5], ['horsearcher', 10, 5], ['infantry', 5, 4], ['infantry', 7, 4]],
  size: [5, 7], spots: [[4, 8], [5, 9], [8, 8], [5, 8], [6, 8], [7, 8]], choose: EAST,
  win: 'dihqanAm gateSogdAm',
  turns: [
    [1, [], T(null, '아부 무슬림은 소그드와 부하라 사람들을 친 뒤 메르브로 돌아갔다. 사마르칸트의 성벽을 쌓으라 명했다.'), X('gateSogdAm', '총독이 바뀔 때마다 세금 걷는 옷 색깔만 바뀐다! 이번에는 검은색이냐!'), G('틀린 말은 아니오. 그래서 더 빨리 끝내야 하오. 오래 들으면 군사들도 고개를 끄덕일 테니.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'spear-1')], X('dihqanAm', '성벽은 낮아도 벽은 벽이다! 쏘아라! 화살 값은 포도주로 갚으마!')],
    [8, [startle('sogd'), weaken(0.84, 'dihqanAm', 'gateSogdAm')], X('abuDawudAm', '문이 기울었소! 넘어지는 쪽에 서 있지 마시오, 지난번에 내 말이 그랬소!')],
  ],
});

// 752~753년. 사마르칸트의 지야드가 돌아섰다. 배를 빼앗길까 걱정했다는 기록에서 나루의 싸움을 떠올려 지었다. 지야드의 장수들은 부하라에서 저마다 넘어왔으니 큰 싸움은 없었던 듯하다.
export const oxusCrossing = fight('아물의 나루', 'sogd', `
  .............
  ..f.......f..
  .............
  ....f...f....
  .............
  rrrr.rrr.rrrr
  rrrr.rrr.rrrr
  .............
  .............
  ..f.......f..
  .............`, {
  name: '지야드군', me: [['abumuslim', 6, 9]],
  foe: [['ferryAm', 6, 4, 1], ['ziyadAm', 6, 1, 2], ['spear', 4, 4], ['spear', 8, 4], ['archer', 3, 3], ['archer', 9, 3], ['infantry', 5, 2], ['infantry', 7, 2], ['horsearcher', 2, 2], ['horsearcher', 10, 2]],
  size: [5, 7], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 8], [7, 8], [6, 8]], choose: EAST,
  win: 'ziyadAm ferryAm',
  turns: [
    [1, [], T(null, '지야드 이븐 살리흐가 강 건너에서 일어섰다. 아부 무슬림이 메르브에서 서둘러 나와 아물에 이르렀다. 사람들은 지야드가 성과 배를 먼저 빼앗을까 걱정했다.'), X('ferryAm', '배는 모두 이쪽 기슭에 매 놓았다! 헤엄칠 줄 아는 메르브 사람이 있으면 나와 보아라!'), G('사막 사람에게 헤엄을 묻다니. 여울이 둘 있소. 왼쪽은 깊어 보이고 얕고, 오른쪽은 얕아 보이고 얕소.')],
    [5, [come('spear-1', 'spear-2', 'horsearcher-1')], X('ziyadAm', '저 사람에게 칙서를 보인 것은 칼리프다! 내가 아니다! …이 말은 못 들은 것으로 해라!')],
    [8, [startle('sogd'), weaken(0.83, 'ziyadAm', 'ferryAm')], T(null, '지야드를 버린 장수들이 아부 무슬림에게 넘어왔다.')],
  ],
});
