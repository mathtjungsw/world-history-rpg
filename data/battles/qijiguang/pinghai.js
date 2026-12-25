import { G, M, T, THREE, X, come, fight, startle, weaken } from './kit.js';

// 1563년 4월 21일 축시. 가운데 길을 맡아 먼저 나아갔다.
export const pinghaiVan = fight('평해위의 새벽', 'wokou', `
  rrrr......rrr
  rrr........rr
  rr...cc.....r
  rr...cc......
  r............
  ....f....f...
  .............
  .............
  ..f.......f..
  mm.........mm`, {
  theme: 'night', me: [['qijiguang', 6, 8], ['yudayou', 8, 7]],
  foe: [['pinghaiRider', 6, 4, 1], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 6, 5], ['spear', 4, 4], ['musket', 8, 4], ['archer', 3, 4], ['archer', 9, 4], ['infantry', 3, 6], ['infantry', 9, 6], ['cavalry', 7, 3]],
  names: { cavalry: '왜구 기마' },
  size: [7, 8], spots: [[5, 8], [7, 8], [6, 7], [5, 7], [7, 7], [4, 8], [8, 8]], choose: THREE,
  win: 'pinghaiRider', bonus: 10,
  turns: [
    [1, [], T(null, '척계광이 가운데 길로 앞장서고, 유현이 왼쪽, 유대유가 오른쪽이었습니다. 축시에 세 길로 물고기 꿰듯 나아가 적의 소굴에 바짝 붙었습니다.'), G('앞은 우리가 연다. 왼쪽 유 장군과 오른쪽 유 장군이 닿을 때까지 버티면 된다.')],
    [4, [come('infantry-3', 'infantry-4')], T(null, '적의 우두머리가 말을 달려 앞장서니, 우리 군사의 기운이 더욱 솟았습니다.')],
    [7, [startle('wokou'), weaken(0.86, 'pinghaiRider')], X('yudayou', '젊은 사람은 빠르구먼. 늙은이는 늙은이대로 뒤를 막겠네.')],
  ],
});

// 소굴로 들어간 적을 에워싸고 바람에 불을 놓았다.
export const pinghaiNest = fight('바람에 붙은 불', 'wokou', `
  rrrr.....rrrr
  rr.ccccccc.rr
  r..c.....c..r
  ...c.....c...
  ...c..c..c...
  ...ccc.ccc...
  .............
  ..f.......f..
  .............
  mm....f....mm`, {
  me: [['qijiguang', 6, 8]],
  foe: [['pinghaiChief', 6, 2, 1, 'hold'], ['spear', 6, 5, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['archer', 4, 5, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['musket', 7, 5, 0, 'hold'], ['infantry', 2, 4], ['infantry', 10, 4], ['spear', 7, 2, 0, 'guard'], ['infantry', 6, 6]],
  size: [7, 8], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 7], [7, 7], [6, 7]], choose: THREE,
  win: 'pinghaiChief',
  turns: [
    [1, [], M(null, '척계광이 먼저 오르고 왼쪽과 오른쪽의 군대가 뒤를 이었다.'), G('안에 붙잡힌 사람이 삼천이라고 한다. 불은 바깥 울타리에만 놓고, 문을 열면 사람부터 내보내라.')],
    [4, [come('infantry-3', 'infantry-4')], T(null, '사방에서 에워싸고 바람을 타 불을 놓았습니다. 피나게 싸워 소굴을 깨뜨렸습니다.')],
    [7, [startle('wokou'), weaken(0.86, 'pinghaiChief')], X('pinghaiChief', '바람까지 저쪽 편이냐…. 도장이든 비단이든 다 버리고 바다로 가라!')],
  ],
});

// 5월 3일, 연강의 마비. 산을 돌아 뒤를 쳤다.
export const horseNose = fight('마비의 뒷산', 'wokou', `
  mmmm....rrrr
  mmm......rrr
  mm...ccc..rr
  m....c.c..rr
  .....c.c...r
  ...........r
  .f......f..r
  ..........rr
  mm.......rrr
  mmm.....rrrr`, {
  me: [['qijiguang', 1, 5], ['wangdaokun', 1, 6]],
  foe: [['mabiChief', 6, 3, 1, 'guard'], ['archer', 5, 5, 0, 'hold'], ['spear', 6, 5, 0, 'guard'], ['infantry', 4, 4], ['infantry', 7, 6], ['musket', 7, 5], ['archer', 8, 3], ['infantry', 8, 5], ['spear', 5, 7]],
  size: [6, 8], spots: [[2, 5], [2, 4], [2, 7], [3, 6], [1, 4], [0, 5], [3, 7]], choose: THREE,
  win: 'mabiChief', bonus: 11,
  turns: [
    [1, [], T(null, '왕여룡의 세 영은 나원으로 달려 북쪽 길을 막고, 호수인의 세 영은 왼쪽 산을 돌고, 나머지는 오른쪽 길로 나아갔습니다.'), G('산을 도는 쪽이 늦으면 앞이 무너진다. 우리가 시간을 번다.')],
    [4, [come('infantry-1', 'infantry-2')], X('mabiChief', '평해가 하루 만에 없어졌다고? 거짓말이다. 거기에는 몇천이 있었다!')],
    [7, [startle('wokou'), weaken(0.86, 'mabiChief')], T(null, '붙잡혔던 어린 사내아이 스물세 명을 되찾았습니다. 소굴과 배는 모두 불태웠습니다.')],
  ],
});

// 10월 29일, 복청의 어계. 다리를 다 건너기를 기다렸다.
export const fishBridge = fight('다리를 건너는 적', 'wokou', `
  ff....r....ff
  f.....r.....f
  .....rr......
  ....rr.......
  .............
  ....rr.......
  .....rr......
  f.....r.....f
  ff....r....ff
  fff..rr...fff`, {
  me: [['qijiguang', 10, 2]],
  foe: [['yuxiChief', 6, 4, 1], ['infantry', 8, 4], ['infantry', 9, 4], ['spear', 7, 4], ['musket', 7, 3], ['infantry', 7, 5], ['archer', 3, 4], ['archer', 2, 5], ['infantry', 3, 3], ['spear', 2, 3], ['infantry', 1, 4]],
  size: [6, 8], spots: [[11, 2], [10, 1], [9, 1], [9, 7], [10, 7], [10, 6], [11, 6]], choose: THREE,
  win: 'yuxiChief', bonus: 11,
  turns: [
    [1, [], T(null, '적이 반드시 상경으로 남쪽에 갈 것이라 헤아려 밤에 어계에 숨었습니다. 이튿날 아침 적이 과연 다리를 건넜습니다.'), G('절반이 건넜다. 대포를 한 발 쏘아라. 그것이 신호다.')],
    [4, [come('archer-1', 'archer-2', 'infantry-4')], X('yuxiChief', '앞으로도 못 가고 뒤로도 못 간다. 다리 위에서 죽을 셈이냐? 뚫어라!')],
    [7, [startle('wokou'), weaken(0.86, 'yuxiChief')], T(null, '서로 밟고 물에 떨어진 이가 이삼백이었습니다. 살아남은 적은 죽기로 길을 뚫고 남쪽으로 갔습니다. 우리 군사도 스물일곱이 죽었습니다.')],
  ],
});
