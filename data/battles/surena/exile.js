import { D, EXILE, G, P, PLAIN, X, come, fight, startle, weaken } from './kit.js';

// 기원전 55년 무렵. 쫓겨난 오로데스를 수레나가 되돌렸다. 기록은 한 줄뿐이고 싸운 자리는 전하지 않는다.
export const returnRoad = fight('쫓겨난 왕의 길', 'mithrid', `
  mm.........mm
  m...f.......m
  ........f....
  .............
  ..f.......f..
  .............
  ....f........
  .........f...
  m...........m
  mm.........mm`, {
  me: [['surena', 6, 8], ['cataphractSu', 7, 8]],
  foe: [['exileRider', 6, 1, 2], ['horsearcher', 4, 2], ['horsearcher', 8, 1], ['infantry', 5, 3], ['infantry', 7, 3], ['archer', 3, 3], ['cavalry', 9, 3], ['archer', 9, 2]],
  size: [4, 6], spots: [[4, 8], [5, 8], [8, 8], [5, 7], [6, 7], [7, 7]], choose: EXILE,
  win: 'exileRider',
  turns: [
    [1, [], P(null, '오로데스가 쫓겨났을 때 그를 다시 데려온 사람이 수레나였다.'), X('cataphractSu', '젊은 주인님, 갑옷은 제가 입었는데 왜 땀은 주인님이 흘리십니까?'), G('첫 싸움이라 그렇다. 분이 번지면 말해 다오. 너희가 앞을 막으면 나는 옆으로 돈다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('exileRider', '저 화장한 도련님이 대장이라고? 말에서 떨어뜨려 거울이나 돌려주어라!')],
    [7, [weaken(0.86, 'exileRider')], G('셋을 세고 등을 보여라. 저들이 따라오면 돌아앉아 쏜다. 달아나는 것이 아니라 끌고 가는 것이다.')],
  ],
});

// 큰 도시 셀레우키아. 수레나가 맨 먼저 성벽에 올랐다.
export const seleuciaWall = fight('셀레우키아의 성벽', 'mithrid', `
  .............
  ...cc.c.cc...
  ..c.......c..
  .c.........c.
  .c.........c.
  .cc.cc.cc.cc.
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  me: [['surena', 6, 9], ['grandDrummer', 5, 9]],
  foe: [['wallGreek', 6, 4, 2], ['gateGreek', 6, 5, 1], ['spear', 4, 5], ['spear', 8, 5], ['archer', 2, 5, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['infantry', 5, 4], ['infantry', 7, 4], ['archer', 5, 3], ['cavalry', 9, 6]],
  size: [5, 7], spots: [[7, 9], [4, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: EXILE,
  win: 'wallGreek gateGreek',
  turns: [
    [1, [], P(null, '수레나는 큰 도시 셀레우키아를 빼앗았다. 그가 맨 먼저 성벽에 올랐다.'), X('grandDrummer', '도련님, 말은 사다리를 못 탑니다. 말지기로서 드리는 말씀이니 내려서 가십시오.'), G('집안 어른들은 왕에게 관을 씌우러 높은 데 올라갔다. 나는 왕에게 성을 씌우러 올라간다.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('gateGreek', '왕이 셋이든 넷이든 우리는 도시의 문만 지킨다! 형제 싸움은 밖에서 해라!')],
    [8, [startle('mithrid'), weaken(0.84, 'wallGreek', 'gateGreek')], G('저 성가퀴가 비었다! 사다리를 왼쪽으로!')],
  ],
});

// 성벽 위에서 제 손으로 막는 사람들을 물리쳤다.
export const wallTop = fight('맨 먼저 오른 사람', 'mithrid', `
  .............
  ..f.......f..
  .............
  ....c...c....
  cccccc.cccccc
  c...........c
  cccccc.cccccc
  ....c...c....
  .............
  ..f.......f..
  .............`, {
  me: [['surena', 6, 5]],
  foe: [['wallGreek', 2, 5, 1], ['archerGreek', 6, 1, 1], ['spear', 3, 5], ['spear', 10, 5], ['infantry', 9, 5], ['infantry', 5, 2], ['infantry', 7, 2], ['archer', 4, 2], ['archer', 8, 2], ['spear', 6, 2]],
  size: [5, 7], spots: [[5, 5], [7, 5], [6, 6], [5, 6], [7, 6], [6, 7]], choose: EXILE,
  win: { hold: 8 },
  turns: [
    [1, [], P(null, '맞서는 사람들을 제 손으로 물리쳤다.'), X('wallGreek', '올라온 것은 하나뿐이다! 밀어 떨어뜨려라!'), G('하나가 아니다. 뒤에 사다리가 온다. …오고 있지?')],
    [4, [come('infantry-2', 'infantry-3', 'spear-3')], X('archerGreek', '성 안에서 성벽 위를 쏘기는 처음이군. 이웃집 지붕은 맞히지 마라!')],
    [6, [weaken(0.86, 'wallGreek', 'archerGreek')], G('사다리가 닿았다! 문을 열어라. 집에는 손대지 마라, 이 도시는 오늘부터 왕의 것이다!')],
  ],
});

// 기원전 54년 겨울. 크라수스가 시리아로 돌아간 사이, 오로데스가 수레나를 빼앗긴 땅으로 보냈다. 로마 수비대가 빠져나가 도시들이 공격받는 모습을 알렸다.
export const winterTowns = fight('겨울의 수비대', 'rome', `
  .............
  ..ccccccccc..
  ..c.......c..
  ..c..f.f..c..
  ..c.......c..
  ..ccc...ccc..
  .............
  .f.........f.
  .............
  .....f.......
  .............`, {
  me: [['surena', 6, 9], ['sillaces', 5, 9]],
  foe: [['garrisonRoman', 6, 3, 2, 'hold'], ['gateRoman', 6, 5, 1], ['infantry', 5, 5], ['infantry', 7, 5], ['archer', 4, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['archer', 6, 4], ['cavalry', 10, 6]],
  size: [5, 7], spots: [[4, 9], [7, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: EXILE,
  win: 'garrisonRoman gateRoman',
  turns: [
    [1, [], D(null, '오로데스는 수레나에게 군대를 주어 빼앗기거나 돌아선 땅으로 보냈다.'), X('sillaces', '이크나이에서 나를 찌른 것이 저 군단이오. 기병 몇으로 막아 섰다가 이 꼴이 되었지.'), G('그 흉터를 저들에게 돌려주러 왔소. 다만 다 죽이지는 마시오. 도망가서 떠들 사람이 있어야 하오.')],
    [4, [come('cavalry-1', 'infantry-1', 'infantry-2')], P(null, '달아난 군사들이 말했다. “쫓아오면 달아날 수 없고, 달아나면 잡을 수 없다. 화살은 쏘는 것이 보이기도 전에 꽂힌다.”')],
    [8, [startle('rome'), weaken(0.84, 'garrisonRoman', 'gateRoman')], X('garrisonRoman', '장군은 시리아에서 신전의 금을 저울에 달고 있다! 우리는 여기서 무엇을 달고 있나!')],
  ],
});

// 기원전 53년 초여름. 크라수스가 보낸 척후는 거의 돌아오지 못했다.
export const scoutsLost = fight('돌아오지 않은 척후', 'rome', `
  .............
  ...f.....f...
  .............
  .......f.....
  .............
  ..f..........
  ..........f..
  .............
  ....f........
  .............`, {
  theme: 'sand', me: [['surena', 6, 1]],
  foe: [['scoutRoman', 6, 7, 2], ['cavalry', 4, 6], ['cavalry', 8, 6], ['cavalry', 5, 7], ['cavalry', 7, 7], ['archer', 3, 7], ['archer', 9, 7], ['cavalry', 6, 6], ['infantry', 6, 8]],
  size: [4, 6], spots: [[4, 1], [5, 1], [7, 1], [8, 1], [5, 0], [7, 0]], choose: PLAIN,
  win: 'scoutRoman', bonus: 10,
  turns: [
    [1, [], P(null, '척후 몇이 돌아와, 나머지는 모두 죽고 저희도 겨우 빠져나왔으며 적이 큰 군대로 온다고 알렸다.'), X('scoutRoman', '발자국은 많은데 사람은 없다. 겁을 먹고 달아난 게 틀림없어. …저 언덕은 아까도 있었나?'), G('언덕이 아니라 우리다. 모래를 뒤집어쓰길 잘했군.')],
    [5, [come('cavalry-1', 'cavalry-2', 'cavalry-5')], G('두셋은 놓아주어라. 겁은 말보다 빨리 달린다.')],
    [8, [weaken(0.84, 'scoutRoman')]],
  ],
});
