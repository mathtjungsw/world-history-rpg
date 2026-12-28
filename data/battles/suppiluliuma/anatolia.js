import { D, G, KING, PRINCE, Q, X, come, fight, startle, weaken } from './kit.js';

// 기원전 1350년대~1340년대로 가정. 아버지를 따라다니던 왕자 때부터 티와타사산까지

// 『업적』 조각 10. 하야사를 찾으러 갔다가 카스카를 만난 길
export const samuha = fight('찾던 적이 아니다', 'kaska', `
  ..f....m....
  .f..........
  ......f.....
  ...........f
  ..f.........
  ............
  .........f..
  ............
  f...........
  ............
  ............`, {
  region: 'mediterranean',
  me: [['suppiluliuma', 5, 9], ['himuiliSP', 6, 9]],
  foe: [['tribeHeadSP', 6, 1, 0, 'hold'], ['pathfinderSP', 3, 3], ['infantry', 8, 3], ['spear', 5, 2, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 9, 2, 0, 'guard'], ['infantry', 2, 4]],
  size: [4, 5], spots: [[4, 9], [7, 9], [5, 10], [6, 10]], choose: PRINCE,
  win: 'pathfinderSP tribeHeadSP',
  turns: [
    [1, [], Q(null, '왕자는 하야사의 적을 찾아 나섰지만 그 땅에서 만나지 못했다. 대신 카스카의 부족군이 모두 모여 있는 곳과 마주쳤다.'), X('himuiliSP', '하야사가 아닌데요. 옷이 다릅니다. 아주 많이 다릅니다.'), G('저쪽도 우리를 보고 놀랐네. 먼저 정신을 차리는 쪽이 이기는 걸세.')],
    [3, [come('infantry-1', 'infantry-2')], X('pathfinderSP', '왕은 늙고 도시는 탔다더니! 저 수레는 어디서 난 거야!')],
    [6, [weaken(0.84, 'tribeHeadSP')], X('tribeHeadSP', '흩어져라. 산에서 모이자. 산은 수레를 싫어한다.')],
  ],
});

// 조각 10~11. 사무하에서 나가 놓은 함정
export const trap = fight('소 치는 사람들', 'kaska', `
  ...f....m..m
  ..f......m..
  ............
  .f....f.....
  ............
  .......ff...
  ............
  ff........f.
  .f........ff
  ............
  ............`, {
  region: 'mediterranean',
  me: [['suppiluliuma', 5, 9], ['hannuttiSP', 9, 7]],
  foe: [['ambushedSP', 5, 4], ['herdHeadSP', 6, 1, 0, 'hold'], ['infantry', 4, 4], ['infantry', 7, 4], ['spear', 6, 5], ['archer', 3, 2], ['archer', 8, 2], ['spear', 4, 2, 0, 'guard', '도우러 온 목동'], ['infantry', 7, 2, 0, 'guard', '도우러 온 목동']],
  size: [4, 5], spots: [[2, 7], [4, 9], [6, 9], [5, 10]], choose: PRINCE,
  win: 'ambushedSP herdHeadSP',
  turns: [
    [1, [], Q(null, '왕자는 사무하에서 다시 나가 카스카가 오는 길에 군사를 숨겼다. 소를 치던 사람들까지 도우러 왔다.'), X('hannuttiSP', '소도 같이 왔습니다. 소는 어느 편입니까?'), G('풀 많은 쪽 편이겠지. 소는 건드리지 말게.')],
    [3, [weaken(0.86, 'ambushedSP', 'infantry-1', 'infantry-2')], X('ambushedSP', '풀숲이다! 풀숲에 사람이 있다! 아까부터 있었어!')],
    [6, [come('spear-2', 'infantry-3')], X('herdHeadSP', '막대기로도 늑대는 쫓는다. 늑대가 좀 많구나.')],
  ],
});

// 조각 13. 쿰마하 아래에서 아버지와 함께 맞선 하야사의 왕
export const kummaha = fight('쿰마하 아래', 'hayasa', `
  mm...ccc...mm
  m....c......m
  .............
  ..f.......f..
  .............
  m...........m
  mm.........mm
  m...........m
  ....f...f....
  .............
  .............
  .............`, {
  region: 'mediterranean',
  me: [['suppiluliuma', 6, 10], ['tudhaliyaSP', 5, 10]],
  foe: [['karanniSP', 6, 2, 1, 'hold'], ['ridgeHeadSP', 9, 4], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 3, 5], ['infantry', 6, 5], ['infantry', 9, 5]],
  size: [4, 5], spots: [[4, 10], [7, 10], [8, 10], [6, 11]], choose: PRINCE,
  win: 'ridgeHeadSP karanniSP',
  turns: [
    [1, [], Q(null, '할아버지가 하야사 땅으로 돌아오자 하야사의 왕 카란니가 쿰마하 아래로 싸우러 왔다.'), X('tudhaliyaSP', '네가 앞서 달려라. 나는 뒤에서 천천히 가마. 천천히 가는 것도 이제는 재주다.'), G('아버지, 재주는 나중에 부리시고 투구 끈이나 매십시오.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('ridgeHeadSP', '저 늙은 왕의 도시를 태운 게 누구였더라? 우리는 아니다. 우리는 그 옆을 태웠다!')],
    [7, [weaken(0.84, 'karanniSP', 'ridgeHeadSP')], X('karanniSP', '왕이 직접 왔으니 나도 직접 왔다. 왕 노릇은 그래야 공평하지.')],
  ],
});

// 조각 14. 열두 부족
export const twelve = fight('제가 가겠습니다', 'kaska', `
  m..f....f..m.
  .............
  .cc.cc.......
  .c...c...f...
  .............
  ...f.....cc..
  .........c...
  .............
  .f.........f.
  .............
  .............
  .............`, {
  region: 'mediterranean', build: 'stockade',
  me: [['suppiluliuma', 6, 10], ['kuwatnazitiSP', 7, 10]],
  foe: [['twelveHeadSP', 3, 3, 1, 'hold'], ['fortHeadSP', 10, 6, 1], ['spear', 3, 4, 0, 'guard'], ['archer', 2, 3, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['infantry', 6, 5], ['infantry', 7, 4], ['spear', 9, 7], ['archer', 11, 5, 0, 'guard'], ['infantry', 1, 6], ['infantry', 11, 7]],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: PRINCE,
  win: 'fortHeadSP twelveHeadSP',
  turns: [
    [1, [], Q(null, '카스카의 부족들이 저마다 요새를 두고 있었다. 왕자는 만나는 대로 쳤고, 모두 합쳐 열두 부족이었다고 적었다.'), X('kuwatnazitiSP', '하나를 치면 옆에서 하나가 더 나옵니다. 세다가 잊어버렸습니다.'), G('서기가 세고 있네. 자네는 앞만 보게.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-4')], X('fortHeadSP', '옆 마을이 졌다고? 그 마을은 원래 좀 졌다.')],
    [7, [weaken(0.84, 'twelveHeadSP', 'fortHeadSP')], X('twelveHeadSP', '열두 마을이 한날에 모였으면 이겼을 거다. 날짜를 못 정했다.')],
  ],
});

// 조각 15. 티완자나의 아침, 투와누와 아래의 일곱 부족
export const tuwanuwa = fight('혼자 달린 전차', 'arzawa', `
  .......mmm...
  ..f.....mm...
  .............
  .f.......f...
  .............
  .............
  ....f........
  .............
  .........f...
  ..ccc........
  ..c.cc.......
  ..c..........`, {
  region: 'mediterranean',
  me: [['suppiluliuma', 6, 7], ['kursaSP', 5, 8]],
  foe: [['sevenHeadSP', 7, 3, 1], ['lootHeadSP', 9, 2, 1, 'hold'], ['infantry', 6, 4], ['infantry', 4, 3], ['spear', 8, 3, 0, 'guard'], ['spear', 10, 4], ['archer', 7, 1, 0, 'guard'], ['archer', 10, 1, 0, 'guard'], ['infantry', 11, 5], ['spear', 3, 2]],
  size: [4, 6], spots: [[7, 9], [8, 9], [6, 10], [7, 10], [8, 10]], choose: PRINCE.replace(' kursaSP', ''),
  win: 'sevenHeadSP lootHeadSP',
  turns: [
    [1, [], Q(null, '왕자가 전차를 몰고 달리는데 뒤에는 전차병과 말 여섯 조뿐이었다. 그러다 갑자기 적 전체와 마주쳤다.'), X('kursaSP', '돌릴까요? 돌리려면 지금입니다. …방금 지났습니다.'), G('그럼 그대로 가세. 빨리 가면 많아 보일 걸세.')],
    [3, [come('infantry-1', 'infantry-2')], X('sevenHeadSP', '저게 다야? 정말 저게 다냐고. 뒤에 더 있지? 있을 거야!')],
    [5, [weaken(0.84, 'lootHeadSP', 'sevenHeadSP')], Q(null, '일곱 부족은 빼앗은 사람과 소와 양을 버리고 산으로 달아났다. 그곳에서 화살이 쏟아졌다.'), X('lootHeadSP', '양은 놔둬! 양은 놔두라니까! …한 마리만 들고 가.')],
  ],
});

// 조각 18~20. 안자파하두와 티와타사산
export const tiwatassa = fight('나오지 않는 사람', 'arzawa', `
  mmmm.cc.mmmm.
  mmm..c....mm.
  mm.........m.
  m...........m
  ....m....f...
  .f...........
  .............
  ..........f..
  .m...........
  .............
  .............
  .............`, {
  region: 'mediterranean',
  me: [['suppiluliuma', 6, 10], ['mamaliSP', 5, 6]],
  foe: [['anzapahadduSP', 6, 1, 3, 'hold'], ['alantalliSP', 4, 3, 1], ['zapalliSP', 9, 3, 1], ['infantry', 4, 5], ['infantry', 7, 5], ['spear', 6, 3, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 2, 4], ['spear', 10, 4]],
  size: [4, 6], spots: [[5, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: KING,
  win: 'alantalliSP zapalliSP',
  turns: [
    [1, [], Q(null, '왕은 티와타사산을 에워싸고 “와서 싸우자!”고 편지했다. 안자파하두는 나오지 않았고, 산에서 내려온 군대가 마말리의 부대를 덮쳤다.'), X('mamaliSP', '편지에 답이 왔습니다! 글자로 온 건 아닙니다!'), G('마말리부터 구하게. 산 위의 저 사람은 어차피 안 내려오네.')],
    [4, [come('infantry-3', 'spear-2')], X('zapalliSP', '우리가 내려온 사이에 저분은 문을 걸었다. 다시 열어 주시려나.')],
    [7, [startle('arzawa'), weaken(0.84, 'alantalliSP', 'zapalliSP')], X('alantalliSP', '안자파하두 어른! 이쯤에서 한번 나와 보시면 어떻겠습니까!')],
  ],
});
