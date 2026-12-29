import { A, G, H, X, come, fight, startle, weaken } from './kit.js';

// 재위 22년과 23년, 첫 원정. 아루나 골짜기에서 메기도를 지나 레바논 기슭까지

// 23년 첫여름 달 19일. 말이 말 뒤에, 사람이 사람 뒤에 가는 산길
export const aruna = fight('아루나의 좁은 길', 'kadesh', `
  mmmmmmmmmmmmmm
  mmmfmm..fmm.f.
  mmm....mm.....
  mm..mm......f.
  ....mm........
  .....f....f...
  mm......mm....
  mmmf.mm.mm.f..
  mmmmmmmf.....f
  mmmmmmmmmmm...`, {
  me: [['thutmose', 3, 5], ['tjaneni', 1, 5]],
  foe: [['arunaG', 11, 4, 5], ['archer', 8, 3], ['infantry', 7, 4, 0, 'advance'], ['spear', 9, 5], ['archer', 7, 1, 0, 'guard'], ['infantry', 6, 6, 0, 'advance'], ['spear', 10, 6], ['chariot', 12, 5, 0, 'guard'], ['infantry', 11, 2]],
  size: [4, 6], spots: [[2, 5], [3, 4], [2, 4], [4, 5], [1, 4]], choose: 'nehiK amenmoseC thutyG dediM pekhsukher yamunedjeh nebamunD montuiywy',
  win: 'arunaG', bonus: 11,
  turns: [
    [1, [], A(null, '이집트군의 뒤쪽은 아직 아루나에 있고, 앞쪽은 골짜기로 나왔다. 왕은 군사들의 맨 앞에서 걸으며 한 걸음 한 걸음 길을 보였다.'), G('tjaneni')('길이 좁아 앞뒤로 늘어섰습니다. 전차는 숲과 바위에 들어가지 못하니, 가운데 트인 길로 모시겠습니다.')],
    [3, [come('spear-1', 'archer-1')], X('arunaG', '정말로 이 길로 왔단 말인가? 큰길 둘을 두고, 여기로?')],
    [5, [weaken(0.88, 'arunaG', 'spear-1', 'spear-2')], X('arunaG', '큰길에 보낸 자들을 불러라! 왕의 전차가 이 길로 빠져나가기 전에!')],
    [7, [startle('kadesh')], A(null, '장수들이 왕에게 청했다. “우리 주인께서는 부디 이번만은 저희 말을 들으시어, 뒤따르는 군사를 기다려 주소서.” 왕은 골짜기 어귀에 앉아 마지막 사람이 나올 때까지 기다렸다.')],
  ],
});

// 21일, 초승달 축제의 새벽
export const megiddoField = fight('메기도, 호박금 전차', 'kadesh', `
  ..f....ccccc..
  .......c...c..
  f......ccccc..
  ..........f...
  ..............
  ...f........f.
  ..............
  .......f......
  ..rrr.....f...
  rrr.rrr.......
  f.....rrrr..f.`, {
  me: [['thutmose', 2, 5], ['thutyG', 1, 4]],
  foe: [['kadeshKing', 10, 5, 6, 'guard'], ['megiddoKing', 9, 3, 4, 'guard'], ['taanachKing', 9, 7, 4], ['chariot', 7, 4, 0, 'advance'], ['chariot', 7, 6, 0, 'advance'], ['chariot', 8, 5], ['infantry', 6, 3, 0, 'advance'], ['infantry', 7, 8, 0, 'advance'], ['spear', 9, 6], ['archer', 9, 4], ['archer', 8, 1, 0, 'guard']],
  size: [5, 7], spots: [[2, 4], [2, 6], [3, 6], [3, 4], [1, 6], [1, 5]], choose: 'pekhsukher amenmoseC nehiK yamunedjeh tjaneni intefH dediM montuiywy nebamunD',
  win: 'kadeshKing megiddoKing', bonus: 13,
  turns: [
    [1, [], A(null, '왕은 호박금 전차에 올라 빛나는 무기를 갖추었다. 군사의 남쪽 날개는 키나 시내 남쪽 언덕에, 북쪽 날개는 메기도 북서쪽에 섰고, 왕은 그 한가운데에 있었다.'), G('thutyG')('금은으로 꾸민 전차가 셀 수 없이 많습니다. 하지만 저들은 우두머리만 삼백이 넘는 군대입니다. 한곳이 무너지면 모두 흩어질 것입니다.')],
    [2, [weaken(0.90, 'chariot-1', 'chariot-2')], X('thutmose', '양쪽 날개에 깃발을 보여라. 내 전차가 가운데서 움직이면 함께 꺾어 적 전차의 옆을 치도록!')],
    [3, [come('spear-1', 'chariot-3')], X('kadeshKing', '여인의 그늘에 스무 해를 숨어 있던 자가 아니냐. 오늘 다시 그늘로 돌려보내 주마.')],
    [6, [startle('kadesh'), weaken(0.86, 'megiddoKing', 'taanachKing')], A(null, '왕이 앞장서서 힘차게 밀고 들어가는 것을 보자, 적은 두려움에 얼굴을 돌리고 메기도로 달아났다.')],
    [9, [weaken(0.84, 'kadeshKing')], A(null, '그들은 말과 금은 전차를 버렸다. 성문은 이미 닫혀 있어, 성 안의 사람들이 옷을 내려 끌어올렸다.')],
  ],
});

// 여러 달의 포위. 목책을 뚫으려는 싸움은 게임용 각색이다.
export const megiddoSiege = fight('아시아인을 에워싼 멘케페르레', 'canaan', `
  f.fffffffff...
  ..f.......f...
  ..f.ccccc.f..f
  ..f.c...c.f...
  ....c...c.....
  ..f.c...c.f...
  ..f.ccccc.f...
  ..f.......f..f
  f.ffff.ffff...
  ..............
  ...f......f...`, {
  me: [['thutmose', 1, 4], ['thutyG', 6, 9]],
  foe: [['megiddoKing', 6, 4, 6, 'guard'], ['taanachKing', 7, 7, 4, 'advance'], ['infantry', 3, 4, 0, 'advance'], ['infantry', 6, 8, 0, 'advance'], ['spear', 9, 4, 0, 'advance'], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 5, 6], ['infantry', 7, 6], ['archer', 6, 2, 0, 'guard']],
  name: '메기도',
  size: [5, 7], spots: [[1, 3], [1, 5], [5, 9], [7, 9], [12, 4], [11, 5]], choose: 'yamunedjeh nehiK amenmoseC tjaneni nebamunD dediM montuiywy pekhsukher sennefer',
  win: 'megiddoKing taanachKing', bonus: 14,
  turns: [
    [1, [], A(null, '왕은 과수원의 푸른 나무를 베어 두꺼운 울타리로 도시를 에워쌌다. 그 울타리에 “아시아인을 에워싼 멘케페르레”라는 이름을 붙였다.'), G('thutyG')('드나들 곳은 서쪽과 동쪽, 남쪽의 문뿐입니다. 항복하러 오는 사람 말고는 누구도 내보내지 마십시오.')],
    [4, [come('spear-2', 'infantry-3')], X('taanachKing', '굶어 죽느니 울타리를 태우고 나가겠다! 나를 따르라!')],
    [7, [weaken(0.86, 'megiddoKing', 'archer-1', 'archer-2', 'archer-3')], A(null, '몇 달 동안 에워싸인 도시에서 먹을 것이 떨어졌다. 이집트군은 그 들판의 밀을 거두어 먹었다.')],
    [10, [startle('canaan'), weaken(0.82, 'megiddoKing')], A(null, '우두머리들이 배를 땅에 대고 기어 나와, 숨을 쉬게 해 달라고 빌었다.')],
  ],
});

// 같은 해. 카데시 왕의 것이던 레바논 남쪽의 세 도시
export const threeCities = fight('레바논 기슭의 세 도시', 'canaan', `
  mm..f....mm.mm
  m.ccc.......mm
  ..c.c....ccc.m
  ..ccc....c.c..
  .........ccc..
  f...f.........
  .......f....f.
  ....ccc.......
  f...c.c....f..
  ....ccc.....mm
  .........f.mmm`, {
  theme: undefined,
  me: [['thutmose', 1, 6], ['amenmoseC', 2, 7]],
  foe: [['yenoamChief', 5, 8, 4, 'guard'], ['nugesChief', 3, 2, 4, 'guard'], ['herenkeruChief', 10, 3, 6, 'guard'], ['infantry', 5, 5, 0, 'advance'], ['spear', 6, 7], ['archer', 4, 9, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['infantry', 6, 2], ['chariot', 9, 6], ['spear', 8, 4], ['archer', 11, 2, 0, 'guard']],
  name: '세 도시',
  size: [5, 7], spots: [[1, 5], [2, 6], [3, 6], [2, 5], [1, 7], [0, 6]], choose: 'pekhsukher nehiK thutyG yamunedjeh dediM montuiywy tjaneni sennefer nebamunD',
  win: 'yenoamChief nugesChief herenkeruChief',
  turns: [
    [1, [], A(null, '메기도 뒤에 적힌 물목에 세 도시 이름이 보인다. 예노암, 누게스, 헤렌케루다.'), G('amenmoseC')('세 성이 서로 떨어져 있습니다. 가까운 예노암부터 하나씩 치시지요. 한꺼번에 달려들면 우리가 에워싸입니다.')],
    [4, [come('chariot-1', 'spear-2')], X('herenkeruChief', '카데시의 왕께서 곧 오신다! 그때까지만 버텨라!')],
    [8, [weaken(0.86, 'herenkeruChief', 'nugesChief')], X('amenmoseC', '먼지가 일지 않습니다. 저들이 기다리는 전차는 아직 멀었습니다.')],
    [11, [startle('canaan'), weaken(0.84, 'herenkeruChief')], X('thutmose', '북쪽 길을 열고 남쪽으로 전령을 보내거라. 신전에 약속한 밭이 얼마나 되는지 재야겠다.')],
  ],
});
