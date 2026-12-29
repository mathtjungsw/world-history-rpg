import { B, C, G, ISLE, J, M, TAI, X, come, fight, startle, weaken } from './kit.js';

// 1558년 2월, 주산섬의 잠항. 붙잡힌 왕직의 무리가 배를 태우고 산에 틀어박혔다. 척계광은 왼쪽 길 소령으로 들어갔다.
export const cenHarbor = fight('잠항의 왼쪽 길', 'wokou', `
  mmmmmmmmmmmm
  mm..cccc..mm
  m...c..c...m
  m...c......m
  mm.......mmm
  mmm..f..mmmm
  mm.....mmmmm
  m...f...mmmm
  .......mmmmm
  ....rrrrrrrr`, {
  us: '명나라', me: [['qijiguang', 2, 8]],
  foe: [['maohaifeng', 6, 2, 1, 'hold'], ['archer', 4, 3, 0, 'hold'], ['spear', 7, 3, 0, 'guard'], ['infantry', 5, 4], ['musket', 3, 3, 0, 'hold'], ['infantry', 6, 5], ['infantry', 4, 6]],
  size: [3, 5], spots: [[1, 8], [3, 8], [2, 7], [1, 7], [4, 8]], choose: ISLE,
  win: 'maohaifeng',
  turns: [
    [1, [], C(null, '참장 척계광은 부하를 거느리고 왼쪽 길 소령으로 들어갔다.'), G('길이 좁아 두 사람이 나란히 못 선다. 앞사람이 쓰러지면 뒤가 막힌다. 천천히 간다.')],
    [4, [come('infantry-1')], X('maohaifeng', '아버지를 모시고 항복하러 온 사람을 옥에 넣은 것이 너희다! 여기서 한 발도 안 비킨다!')],
    [7, [startle('wokou'), weaken(0.86, 'maohaifeng')], C(null, '적이 크게 져 배로 달아나다가, 갑자기 항구에서 대포 소리가 울리자 다시 올라와 뒤를 끊고 죽기로 싸웠다.')],
  ],
});

// 가을, 기한 안에 이기지 못하면 서울로 끌려간다. 적의 물길 앞에 진을 쳤다.
export const oneMonth = fight('기한 한 달', 'wokou', `
  mmmm....mmmm
  mm..cccc..mm
  m...c..c...m
  ....c..c....
  ....cc.c....
  ..f......f..
  rrr.rrrr.rrr
  .f..........
  ......f.....
  mm........mm`, {
  us: '명나라', me: [['qijiguang', 3, 8]],
  foe: [['shanmiao', 6, 2, 1, 'hold'], ['maohaifeng', 5, 3, 1, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['musket', 5, 4, 0, 'hold'], ['spear', 3, 5, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['infantry', 6, 5]],
  size: [4, 5], spots: [[2, 8], [4, 8], [3, 7], [5, 8], [6, 7]], choose: ISLE,
  win: 'shanmiao maohaifeng',
  turns: [
    [1, [], J(null, '총병 유대유와 참장 척계광의 벼슬을 빼앗고, 한 달 안에 쓸어버리라고 했다.'), G('저쪽 화약부터 줄인다. 번갈아 나가 쏘게 만들고, 물러났다가 다시 나간다.')],
    [4, [weaken(0.9, 'musket-1', 'archer-1', 'archer-2')], C(null, '번을 바꿔 가며 싸워 적의 화약을 닳게 하고 날카로운 기운을 꺾었다.')],
    [6, [come('infantry-1', 'spear-1')], X('shanmiao', '바다 건너 장사하러 왔다가 산에서 겨울을 났소. 이제는 돌아갈 배도 없소.')],
    [8, [startle('wokou'), weaken(0.86, 'shanmiao', 'maohaifeng')], C(null, '밤에 불을 놓아 배를 태우고, 울타리를 베고 들어갔다.')],
  ],
});

// 태주지부 담륜과 함께 싸웠다.
export const geBay = fight('갈부와 남만', 'wokou', `
  rrrrr.......
  rrrr...f....
  rrr.........
  rr...cccc...
  rr...c..c...
  r......cc...
  r...........
  .....f......
  ...........f
  mm.....f..mm`, {
  me: [['qijiguang', 8, 8], ['tanlun', 9, 7]],
  foe: [['gebuChief', 6, 4, 1, 'guard'], ['archer', 5, 5, 0, 'hold'], ['musket', 8, 3, 0, 'hold'], ['infantry', 6, 6], ['infantry', 4, 5], ['spear', 7, 6, 0, 'guard'], ['infantry', 9, 4], ['archer', 4, 2]],
  size: [5, 7], spots: [[7, 8], [8, 7], [7, 7], [9, 8], [10, 7], [6, 8]], choose: TAI,
  win: 'gebuChief',
  turns: [
    [1, [], B('명사 담륜 열전')(null, '왜구가 상산에서 태주로 쳐들어오자 담륜이 마강 등에서 잇달아 이기고, 척계광과 함께 갈부와 남만에서 깨뜨렸다.'), G('훈련장에서 하던 대로만 해라. 옆 사람을 보지 말고 깃발을 보아라.')],
    [4, [come('infantry-2', 'infantry-3')], X('gebuChief', '저 군사들은 왜 달아나지 않지? 여태 본 관군과 다르다.')],
    [7, [startle('wokou'), weaken(0.86, 'gebuChief')], X('tanlun', '나도 칼을 들고 왔소. 소매에 피가 묻는 것쯤은 괜찮소.')],
  ],
});

// 1561년 봄. 『명사』는 영해로 급히 가 도저를 막고 용산에서 이겨 안문령까지 쫓았다고 적었다.
export const dragonHill = fight('용산의 두령들', 'wokou', `
  mm.....mmmmm
  m........mmm
  .....f....mm
  ............
  ..f.........
  ........f...
  ....rr......
  ...rrr......
  ....rr...f..
  m....r.....m`, {
  me: [['qijiguang', 1, 5]],
  foe: [['longshanFirst', 9, 3, 1], ['longshanSecond', 9, 5, 1], ['longshanThird', 10, 4, 1, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 8, 2], ['archer', 8, 7], ['spear', 7, 4], ['infantry', 9, 7]],
  size: [5, 7], spots: [[1, 4], [2, 5], [2, 3], [1, 6], [0, 5], [2, 6]], choose: TAI,
  win: 'longshanFirst longshanSecond longshanThird',
  turns: [
    [1, [], M(null, '척계광이 급히 영해로 달려가 도저를 막고, 용산에서 이겨 안문령까지 쫓았다.'), G('고가루에선 한 사람의 활을 바라봤다. 오늘은 세 무리가 함께 돌아서게 우리가 직접 양옆을 누른다.')],
    [4, [come('archer-1', 'archer-2')], X('longshanFirst', '바깥쪽으로 길을 열어라! 저들이 양쪽으로 벌어지고 있다!')],
    [7, [startle('wokou'), weaken(0.86, 'longshanFirst', 'longshanSecond', 'longshanThird')], X('qijiguang', '다 모였느냐? 그럼 북을 쳐라. 나란히 나간다.')],
  ],
});
