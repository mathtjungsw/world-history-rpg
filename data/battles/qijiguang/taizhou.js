import { C, FLOWER, G, TAI, X, come, fight, startle, weaken } from './kit.js';

// 1561년 4월 26일. 왜구가 신하소 성 아래로 몰려왔다.
export const xinheFort = fight('신하소의 성 밖', 'wokou', `
  ....cccccc...
  ....c....c...
  ....c....c...
  ....cc.ccc...
  .............
  ..f.......f..
  .............
  rrrr..rrrrrrr
  .......f.....
  .............`, {
  me: [['qijiguang', 1, 8]], build: undefined,
  foe: [['xinheChief', 7, 5, 1], ['infantry', 6, 4], ['infantry', 5, 5], ['musket', 8, 4], ['archer', 9, 5], ['spear', 6, 6, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['infantry', 3, 4], ['archer', 9, 6]],
  size: [5, 7], spots: [[0, 8], [2, 8], [1, 9], [3, 8], [2, 9], [4, 8]], choose: TAI,
  win: 'xinheChief', bonus: 11,
  turns: [
    [1, [], C(null, '스무엿샛날 적이 떼를 지어 성 아래로 몰려와 성을 쳤다.'), G('앞에 조총을 세우고, 뒤에 낭선과 긴 창을 세워라. 맨 앞이 쏘고 나면 옆으로 비켜 다시 잰다.')],
    [4, [come('infantry-1', 'infantry-3')], X('xinheChief', '성은 텅 비었다더니, 성벽 위에도 군사고 등 뒤에도 군사가 아닌가!')],
    [7, [startle('wokou'), weaken(0.86, 'xinheChief')], C(null, '조총에 맞아 죽은 적이 예순 남짓이었고, 나머지는 밤에 비를 무릅쓰고 달아났다.')],
  ],
});

// 4월 27일. 밥도 먹지 못하고 태주부 성 밖의 화가로 달려갔다.
export const flowerStreet = fight('밥도 먹기 전에, 화가', 'wokou', `
  cccc.........
  c..c...f.....
  c............
  cc.c.........
  .........f...
  .............
  ...f.........
  .............
  .......f.....
  mmm.......mmm`, {
  me: [['qijiguang', 1, 5]], build: undefined,
  foe: [['huajieChief', 9, 5, 1], ['infantry', 7, 3], ['infantry', 7, 4], ['spear', 7, 5], ['infantry', 7, 6], ['infantry', 7, 7], ['archer', 8, 4], ['musket', 8, 6], ['archer', 10, 3], ['spear', 10, 7]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [3, 5]], choose: FLOWER,
  win: 'huajieChief', bonus: 10,
  turns: [
    [1, [], C(null, '군사들은 아직 밥을 짓지도 못했다. 척계광이 의리로 타이르자 저마다 앞을 다투어 일어났다.'), G('밥은 이기고 먹는다. 정방언이 앞, 진대성이 오른쪽이다. 저쪽이 한 줄로 섰으니 가운데를 끊어라.')],
    [4, [come('archer-2', 'spear-2')], X('huajieChief', '왼쪽을 쳐라! …아니, 오른쪽에서 온다! 저 깃발이 왜 갑자기 뒤집히느냐!')],
    [7, [startle('wokou'), weaken(0.86, 'huajieChief')], C(null, '깃발과 북이 모두 바뀌고 숨은 군사가 한꺼번에 나오자 적이 무너져 달아났다.')],
  ],
});

// 과릉강 가까지 쫓았다.
export const gualingRiver = fight('과릉강의 끝', 'wokou', `
  ..........rrr
  ....f.....rrr
  ..........rrr
  ...........rr
  .....cc....rr
  .f...cc....rr
  ...........rr
  ..........rrr
  ....f.....rrr
  .........rrrr`, {
  me: [['qijiguang', 1, 4], ['dingbangyan', 0, 5]], build: undefined,
  foe: [['gualingChief', 9, 4, 1, 'guard'], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['spear', 6, 3, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['musket', 8, 5], ['infantry', 8, 7]],
  size: [6, 7], spots: [[1, 3], [2, 4], [2, 3], [1, 5], [2, 6], [0, 4]], choose: FLOWER,
  win: 'gualingChief', bonus: 10,
  turns: [
    [1, [], C(null, '진대성의 군사가 쫓아 과릉강에 이르니 물에 빠져 죽은 적이 이백 남짓이었다. 정방언은 신교까지 쫓아 다섯 번 싸워 다섯 번 이겼다.'), G('붙잡힌 백성이 섞여 있다. 칼을 든 사람만 상대하고, 빈손이면 옆으로 보내라.')],
    [4, [come('infantry-1', 'infantry-2')], X('gualingChief', '강이다! 배는 어디 있느냐? 왜 배가 없느냐!')],
    [7, [startle('wokou'), weaken(0.86, 'gualingChief')], X('dingbangyan', '다섯 번째입니다. 이제 정말 밥을 먹어도 되겠습니까?')],
  ],
});

// 5월 5일. 솔가지를 한 가지씩 들고 앉아 숲인 척했다.
export const pineBranch = fight('솔가지를 든 군사들', 'wokou', `
  mmfff...ffmmm
  mfff.....ffmm
  ff.........ff
  f...........f
  .............
  .............
  .............
  ..f.......f..
  mff.......ffm
  mmff.....ffmm`, {
  me: [['qijiguang', 3, 2]],
  foe: [['shangfengChief', 9, 5, 1], ['infantry', 4, 5], ['infantry', 5, 5], ['spear', 6, 5], ['infantry', 7, 5], ['musket', 8, 5], ['archer', 10, 5], ['infantry', 11, 5], ['spear', 6, 6], ['archer', 3, 6], ['infantry', 9, 6]],
  size: [6, 7], spots: [[4, 1], [5, 2], [6, 1], [7, 2], [8, 1], [9, 2]], choose: FLOWER,
  win: 'shangfengChief', bonus: 11,
  turns: [
    [1, [], C(null, '저마다 솔가지를 하나씩 꺾어 들고 앉게 하니, 적이 바라보고 숲이라 여겨 마음에 두지 않았다. 줄이 스무 리에 뻗어 있었다.'), G('절반이 지나갈 때까지 숨도 크게 쉬지 마라. …지금이다! 솔가지를 버려라!')],
    [4, [come('infantry-3', 'infantry-4')], X('shangfengChief', '숲이 일어섰다! 삼백 명은 나를 따라 한 줄로 서라!')],
    [7, [startle('wokou'), weaken(0.86, 'shangfengChief')], C(null, '우리 군사는 머리 하나, 두 날개, 꼬리 하나로 나뉘어 원앙진으로 부딪쳤다. 머리를 베어 모으지 말라는 명령을 미리 받아, 비바람처럼 빨랐다.')],
  ],
});

// 상계령 꼭대기. 외길로 기어올랐다.
export const oneLane = fight('상계령의 외길', 'wokou', `
  mmmmmmmmmmmm
  mmm......mmm
  mm........mm
  mm...cc...mm
  mmm......mmm
  mmmmm.mmmmmm
  mmmm...mmmmm
  mm......mmmm
  m....f....mm
  ............`, {
  me: [['qijiguang', 5, 9]],
  foe: [['shangjieChief', 6, 2, 1, 'hold'], ['spear', 5, 4, 0, 'guard'], ['infantry', 4, 3, 0, 'guard'], ['infantry', 7, 3, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 6, 4, 0, 'hold'], ['infantry', 5, 6], ['musket', 5, 3, 0, 'hold'], ['infantry', 6, 7]],
  size: [6, 7], spots: [[4, 9], [6, 9], [5, 8], [4, 8], [6, 8], [3, 9]], choose: FLOWER,
  win: 'shangjieChief',
  turns: [
    [1, [], C(null, '꼭대기는 기둥처럼 가파르고 위는 넓었다. 올라갈 길은 겨우 하나였다.'), G('흰 깃발을 북쪽 산에 세워라. 억지로 끌려온 사람은 그 아래로 달아나라고 소리쳐라.')],
    [3, [weaken(0.9, 'spear-1', 'infantry-1', 'infantry-2')], C(null, '끌려온 사람들이 깃발 아래로 달아나니 수백 명이었다.')],
    [5, [], X('shangjieChief', '한 사람씩 올라온다. 올라오는 대로 찍어 내려라!')],
    [7, [startle('wokou'), weaken(0.86, 'shangjieChief')], C(null, '정방언이 먼저 매달려 오르고 오유충이 뒤를 이었다. 위에서 내려찍는 적을 긴 창으로 찔러 떨어뜨렸다.')],
  ],
});

// 백수양의 주씨네 집. 둘레를 에워싸고 불을 놓았다.
export const baishuiyang = fight('백수양의 주씨네 집', 'wokou', `
  ....f........
  ...........f.
  ....ccccc....
  .f..c...c....
  ....c...c..f.
  ....cc.cc....
  .............
  ..f..........
  .........f...
  mm.........mm`, {
  me: [['qijiguang', 6, 8], ['zhaodahe', 7, 8]], build: undefined,
  foe: [['zhujiaChief', 6, 3, 1, 'hold'], ['spear', 6, 5, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['archer', 5, 2, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['infantry', 3, 5], ['infantry', 9, 5], ['spear', 6, 6]],
  size: [6, 8], spots: [[5, 8], [5, 7], [7, 7], [8, 7], [4, 8], [8, 8], [6, 7]], choose: FLOWER,
  win: 'zhujiaChief',
  turns: [
    [1, [], C(null, '적은 백수양의 주씨네 집으로 달아났다. 우리 군사가 쫓아 내려가 불을 놓고 에워쌌다.'), G('사방을 막는다. 여기서 놓치면 다음 고을이 당한다.')],
    [4, [come('infantry-3', 'infantry-4')], X('zhujiaChief', '지붕으로 올라가라! 기와라도 던져라!')],
    [7, [startle('wokou'), weaken(0.86, 'zhujiaChief')], C(null, '담을 헐어 돌을 던지자 적은 지붕에 올라 돌과 총을 던졌다. 불길이 높은 집에서 치솟았다.')],
  ],
});

// 등령의 세 갈래 길.
export const wisteriaPass = fight('등령의 세 갈래 길', 'wokou', `
  mm..mmmm..mmm
  m...mmm...mmm
  ....mm.....mm
  .............
  mm.........mm
  mmm..ff...mmm
  mm.........mm
  .............
  ....mm.......
  m...mmmm...mm`, {
  me: [['qijiguang', 1, 7]],
  foe: [['tenglingChief', 6, 4, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['archer', 5, 3], ['archer', 8, 3], ['spear', 6, 6, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['musket', 7, 6], ['infantry', 8, 5]],
  size: [6, 7], spots: [[1, 8], [2, 7], [2, 3], [1, 3], [10, 7], [11, 7]], choose: FLOWER,
  win: 'tenglingChief', bonus: 10,
  turns: [
    [1, [], C(null, '누남은 애완소에서 앞을 막고 유의는 섭왕교로 나아갔다. 소등령에 이르러 세 길의 군사가 끼고 쳤다.'), G('길이 셋이니 우리도 셋으로 간다. 먼저 닿은 쪽이 버티면 나머지가 등을 친다.')],
    [4, [come('infantry-3')], C(null, '오성기의 말이 배를 창에 찔렸다. 오성기는 화살 하나로 적의 얼굴을 맞혔다.')],
    [7, [startle('wokou'), weaken(0.86, 'tenglingChief')], X('tenglingChief', '앞도 뒤도 옆도 막혔다. 이 산에 길이 몇 개냐!')],
  ],
});

// 5월 20일 새벽. 장사에 묶어 둔 배를 먼저 쳤다.
export const longSand = fight('장사의 배', 'wokou', `
  rrrrrrrrrrrr
  rrr.r..rr.rr
  rr.........r
  ............
  ..cc....cc..
  ..c......c..
  ............
  ....f..f....
  mm........mm
  mmm......mmm`, {
  theme: 'night', me: [['qijiguang', 5, 9]],
  foe: [['wulangW', 5, 4, 1], ['rulang', 3, 5, 1, 'guard'], ['jianrulang', 8, 5, 1, 'guard'], ['infantry', 4, 3], ['infantry', 7, 3], ['archer', 2, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['spear', 5, 5, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['musket', 6, 3], ['infantry', 10, 5]],
  size: [6, 8], spots: [[4, 9], [6, 9], [5, 8], [4, 8], [6, 8], [7, 8], [3, 9]], choose: FLOWER,
  win: 'wulangW rulang jianrulang',
  turns: [
    [1, [], C(null, '한밤에 대등령에 이르러 세 길로 나누고, 깃발을 눕히고 북을 멈춘 채 곧장 배가 있는 곳으로 달렸다.'), G('여기서 살림을 차릴 셈이었다. 남자들 머리를 깎아 밭을 갈게 했다더라. 그 사람들은 다치게 하지 마라.')],
    [4, [come('infantry-1', 'infantry-3')], X('wulangW', '배로 가라, 배로! …배 앞에 벌써 사람이 서 있다!')],
    [7, [startle('wokou'), weaken(0.86, 'wulangW', 'rulang', 'jianrulang')], C(null, '적의 우두머리 오랑, 여랑, 건여랑을 사로잡았다. 끌려온 한 사람이라도 함부로 죽이지 말라고 미리 타일러, 붙잡혔던 이들이 모두 살아 돌아갔다.')],
  ],
});
