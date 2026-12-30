import { B, G, K, N, SNOW, T, WEST, X, YOUNG, come, fight, startle, weaken } from './kit.js';

// 701~711년 무렵. 걸어서 뛰어든 열여섯 살에서 불길처럼 온 군대까지

// 701년 무렵. 걸어서 한 첫 돌격.
export const tudun = fight('이두크바시의 옹 투툭', 'tang', `
  mm...........mm
  m.............m
  ...............
  ...f.......f...
  ...............
  ...............
  ....f.....f....
  ...............
  m.............m
  mm...........mm`, {
  us: '돌궐군', name: '옹 투툭의 군대', theme: 'sand',
  me: [['kultegin', 7, 7], ['bilgeKT', 9, 7]],
  foe: [['ongKT', 7, 1, 1, 'guard'], ['sogdKT', 11, 2, 1], ['spear', 6, 2], ['spear', 8, 2], ['spear', 5, 3], ['infantry', 9, 3], ['archer', 7, 2], ['cavalry', 12, 3]],
  size: [5, 7], spots: [[6, 7], [8, 7], [5, 7], [10, 7], [6, 8], [7, 8], [8, 8]], choose: YOUNG,
  win: 'ongKT',
  turns: [
    [1, [], K(null, '퀼 테긴이 열여섯 살 때, 카파간 카간의 군대가 알티 춥과 소그드를 쳤다.'), B(null, '당의 옹 투툭이 5만 군대를 이끌고 왔다. 이두크바시에서 맞섰다.'), X('bilgeKT', '너는 뒤에서 말을 지켜라. 처음이잖아.'), G('형, 지킬 말이 없는데? 다들 타고 나갔어. 나는 그냥 뛰어갈게.')],
    [3, [come('spear-1', 'spear-2', 'spear-3', 'sogdKT')], K(null, '퀼 테긴은 걸어서 달려들었다.'), X('ongKT', '저 앞에 오는 게 뭐냐. 말도 없이 혼자 뛰어온다고? 활은 뭘 하고 있나!')],
    [6, [startle('tang'), weaken(0.82, 'ongKT')], X('kultegin', '투툭 아저씨! 그 창 그대로 들고 계셔도 돼요. 같이 가실 데가 있어요!')],
  ],
});

// 706년. 빌린 말 세 마리.
export const mingsha = fight('명사, 세 마리의 말', 'tang', `
  ...............
  ..f.........f..
  ...............
  ...............
  .....f...f.....
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...f.......f...`, {
  us: '돌궐군', name: '사타충의군', theme: 'sand',
  me: [['kultegin', 7, 8]],
  foe: [['chachaKT', 7, 1, 2, 'guard'], ['shuofangKT', 5, 2, 1], ['archer', 6, 3], ['archer', 8, 3], ['archer', 10, 3], ['spear', 7, 3], ['infantry', 4, 4], ['infantry', 10, 4], ['cavalry', 12, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: YOUNG,
  win: 'chachaKT', names: { archer: '삭방군 쇠뇌병' },
  turns: [
    [1, [], K(null, '퀼 테긴이 스물한 살 때 차차 장군과 싸웠다. 처음에 그는 타딕 추르의 회색 말을 타고 돌격했다.'), N(null, '당나라 책은 이 장군의 이름을 사타충의라고 적었다. 706년, 영무의 명사에서 맞섰다.'), G('회색아, 네 주인한테는 저녁까지 돌려준다고 했다. 가자!')],
    [3, [come('archer-1', 'archer-2', 'archer-3', 'shuofangKT')], K(null, '회색 말이 거기서 죽었다. 두 번째에는 이시바라 얌타르의 회색 말을 탔다. 그 말도 거기서 죽었다.'), X('shuofangKT', '저놈, 방금 말에서 떨어지지 않았나? 왜 또 말을 타고 있어!')],
    [6, [startle('tang'), weaken(0.84, 'chachaKT', 'shuofangKT')], K(null, '세 번째에는 예긴실릭 벡의 갈색 말 케딤릭을 탔다. 갑옷과 장식에 화살이 백 대 넘게 맞았다.'), X('kultegin', '…간지럽지는 않네. 케딤릭, 고개 숙여. 얼굴에는 안 맞기로 하자!')],
  ],
});

// 707~710년 사이. 호숫가의 큰 에르킨.
export const bayirku = fight('튀르기 야르군 호수', 'oguz', `
  sssssss........
  ssssss.........
  sssss.....f....
  ssss...........
  ss.............
  .......f.......
  ...............
  .f.............
  ...........f...
  ...............`, {
  us: '돌궐군', name: '바이르쿠',
  me: [['kultegin', 9, 8], ['bilgeKT', 7, 8]],
  foe: [['ulugKT', 7, 1, 2, 'guard'], ['horsearcher', 8, 2], ['horsearcher', 6, 3], ['cavalry', 11, 2], ['cavalry', 5, 4], ['cavalry', 9, 3], ['archer', 7, 2], ['spear', 8, 4]],
  size: [5, 7], spots: [[8, 8], [10, 8], [6, 8], [8, 9], [9, 9], [10, 9], [7, 9]], choose: YOUNG,
  win: 'ulugKT',
  turns: [
    [1, [], K(null, '그 뒤 울루그 에르킨이 이끄는 예르 바이르쿠가 우리의 적이 되었다. 튀르기 야르군 호숫가에서 싸웠다.'), X(null, '이 재현에서는 기록에 드러나지 않는 형제의 출전과 흰 말을 만나는 경위를 상상해 본다.'), X('ulugKT', '카간의 조카들이 왔구나. 올해도 말을 바치라는 말이면 그 말만 듣고 돌아가라!'), G('물가를 등진 사람들이다. 왼쪽은 호수니까 오른쪽만 막으면 된다!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1')], X(null, '바이르쿠 사람들은 호숫가에서 기른 큰 말을 탔다. 눈처럼 흰 종마 한 마리가 맨 앞에서 갈기를 털었다.'), X('kultegin', '형, 저 흰 말 봤어? 아니, 사람 말고 말!')],
    [6, [startle('oguz'), weaken(0.84, 'ulugKT')], X('ulugKT', '말은 두고 간다. 저 흰 녀석은 겨울에 소금을 안 주면 문을 부순다. 누가 됐든 그건 알아 둬라!')],
  ],
});

// 710년 무렵 겨울. 창 깊이의 눈.
export const kyrgyz = fight('송가 숲의 새벽', 'kyrgyz', `
  ff..ff...ff..ff
  f.............f
  ....f.....f....
  ...............
  .f...........f.
  ...............
  ff...........ff
  mm...........mm
  mmm.........mmm
  mmmm.......mmmm`, {
  us: '돌궐군', theme: 'snow',
  me: [['kultegin', 7, 7], ['bilgeKT', 6, 7], ['tonyukukKT', 7, 9]],
  foe: [['barsKT', 7, 1, 2, 'guard'], ['songaKT', 5, 3, 1], ['archer', 9, 3], ['archer', 4, 2], ['spear', 6, 2], ['spear', 8, 2], ['infantry', 10, 2], ['horsearcher', 11, 3], ['cavalry', 3, 3]],
  size: [6, 8], spots: [[8, 7], [5, 7], [9, 7], [6, 8], [7, 8], [8, 8], [5, 8]], choose: SNOW,
  win: 'barsKT',
  turns: [
    [1, [], K(null, '창 깊이의 눈을 헤치고 쾨그멘 산의 숲을 넘어, 잠든 키르기스 사람들을 덮쳤다.'), X('tonyukukKT', '열흘 밤낮을 눈 속으로 왔다. 말을 나무에 묶고 사람 수를 세어라.'), G('바이르쿠야, 이제 뛰어도 된다. 여기서부터는 눈이 무릎까지밖에 안 와.')],
    [3, [come('spear-1', 'spear-2', 'songaKT', 'cavalry-1')], T(null, '키르기스의 칸과 군대가 모여들었다. 창으로 길을 열었다.'), X('barsKT', '눈 위에 난 발자국이 산에서 내려왔다고? 산이 우리 편인 줄 알았는데.')],
    [6, [startle('kyrgyz'), weaken(0.84, 'barsKT', 'songaKT')], K(null, '퀼 테긴은 바이르쿠의 흰 종마를 타고 돌격했다. 한 사람은 화살로 쏘고 두 사람은 잇달아 창으로 찔렀다.'), X('barsKT', '처남들이 왔군. 왜 이 산을 겨울에 넘어왔느냐고 물으면, 대답할 사람은 있나?')],
  ],
});

// 711년 무렵. 불길처럼 온 군대.
export const bolchu = fight('볼추의 아침', 'turgesh', `
  ...............
  ..f............
  ...........f...
  ...............
  ...............
  ....f..........
  ...............
  ..........f....
  ...............
  sss.........sss
  ssss.......ssss`, {
  us: '돌궐군',
  me: [['kultegin', 7, 8], ['bilgeKT', 8, 8], ['tonyukukKT', 7, 9]],
  foe: [['sakalKT', 7, 0, 2, 'guard'], ['yabguKT', 4, 1, 1], ['horsearcher', 5, 2], ['horsearcher', 9, 2], ['cavalry', 3, 2], ['cavalry', 11, 1], ['cavalry', 7, 2], ['spear', 6, 1], ['spear', 8, 1], ['archer', 10, 2]],
  size: [6, 9], spots: [[6, 8], [9, 8], [5, 8], [10, 8], [6, 9], [8, 9], [5, 9]], choose: `inelKT ${WEST}`,
  win: 'yabguKT sakalKT',
  turns: [
    [1, [], T(null, '어제 잠든 진영을 덮쳤는데, 오늘 그들이 들불처럼 타오르며 왔다. 저쪽 두 날개는 우리보다 절반쯤 더 많았다.'), T('tonyukukKT', '저들이 많다고 왜 두려워하는가. 우리가 적다고 왜 눌리겠는가. 치자.'), G('바시구, 귀를 세워 봐. 땅이 울리지? 저게 다 우리한테 오는 거야!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1', 'horsearcher-2')], K(null, '튀르기시 카간의 군대가 불처럼, 폭풍처럼 왔다. 퀼 테긴은 회색 말 바시구를 타고 돌격했다.'), X('sakalKT', '내 아우의 천막에서 자고 온 손님들이구나! 그 녀석이 길을 알려 주더냐!')],
    [6, [startle('turgesh'), weaken(0.84, 'sakalKT', 'yabguKT')], T(null, '사람들이 타르두시의 샤드를 따라 나아가 적을 흩었다.'), X('bilgeKT', '바시구가 절뚝인다! 퀼, 내 뒤로 와!')],
  ],
});
