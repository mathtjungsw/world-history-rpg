import { FIRST, FIVE, G, J, L, SECOND, X, by, come, fight, startle, weaken } from './kit.js';

// 1583년 5월. 갑옷 서른 벌로 투룬성을 쳤다.
export const turun = fight('갑옷 열세 벌', 'jurchen', `
  ffm......mm
  ff........m
  f......ccc.
  .......c.c.
  .........c.
  .......c.c.
  f......ccc.
  ff.......ff
  fff.....fff`, {
  name: '투룬성', me: [['nurhaci', 1, 4]],
  foe: [['turunKeeper', 8, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['spear', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['horsearcher', 6, 1]],
  size: [4, 6], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5]], choose: FIRST,
  win: 'turunKeeper', bonus: 10,
  turns: [
    [1, [], J(null, '원수를 갚으려 했으나 남은 것은 갑옷 열세 벌뿐이었다. 군사는 백 명이 못 되고, 갑옷을 다 모아도 서른 벌이었다.'), G('갑옷 입은 사람이 앞에 서라. 없는 사람은 그 등 뒤에서 활을 쏘고. 나도 앞에 선다.')],
    [4, [come('infantry-1')], X('turunKeeper', '니칸와일란은 벌써 떠났다! 기오창가의 손자가 겨우 저 꼴로 원수를 갚겠다고?')],
    [6, [weaken(0.86, 'turunKeeper')], L('어이두')(null, '어이두가 가장 먼저 성벽에 올랐다.')],
  ],
});

// 1584년 정월. 눈 덮인 산을 깎아 계단을 만들고 올랐다.
export const joogiya = fight('말을 밧줄로 끌어 올리고', 'jurchen', `
  mmmm...mmmm
  mmm.....mmm
  mm..f.ccccm
  m.....c..c.
  .........c.
  ......c..c.
  m.....cccc.
  mm..f.....m
  mmm.....mmm`, {
  theme: 'snow', name: '조기야성', me: [['nurhaci', 1, 4]],
  foe: [['lidai', 8, 4, 2, 'hold'], ['spear', 5, 3], ['spear', 5, 5], ['infantry', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['infantry', 5, 1], ['horsearcher', 5, 7]],
  size: [4, 6], spots: [[1, 3], [2, 4], [1, 5], [2, 3], [2, 5]], choose: FIRST,
  win: 'lidai',
  turns: [
    [1, [], J('nurhaci', '리다이는 나와 성이 같은 사람인데, 남을 끌어들여 나를 해쳤다. 내가 어찌 달게 받겠는가.'), G('산을 깎아 디딜 곳을 내고 한 줄로 올라왔다. 말은 밧줄로 끌어 올렸지. 여기까지 와서 돌아가자는 말은 하지 마라.')],
    [4, [come('infantry-2')], J(null, '룽둔이 미리 알려 주어, 리다이는 군사를 모아 성에 올리고 뿔피리를 불며 기다리고 있었다.')],
    [7, [startle('jurchen'), weaken(0.86, 'lidai')], X('lidai', '이 눈 속을… 정말로 올라왔단 말이냐. 누르하치, 우리는 같은 할아버지의 자손이 아니냐!')],
  ],
});

// 1584년 6월. 매부의 원수를 갚으러 간 마르둔산. 수레 석 대로 밀고 올라갔다.
export const mardun = fight('수레 석 대', 'jurchen', `
  mmmmmmmmmmmm
  mmmmmm..cccm
  mmm.....c..c
  mm..........
  ...........c
  mm..........
  mmm.....c..c
  mmmmmm..cccm
  mmmmmmmmmmmm`, {
  name: '마르둔 산성', me: [['nurhaci', 1, 4]],
  foe: [['nesin', 10, 4, 2, 'hold'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 8, 4, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['horsearcher', 7, 4]],
  names: { archer: '돌 굴리는 군사' },
  size: [4, 6], spots: [[2, 3], [2, 4], [2, 5], [0, 4], [3, 4]], choose: FIRST,
  win: 'nesin',
  turns: [
    [1, [], J(null, '산길이 가팔라 수레 석 대를 나란히 밀었으나, 길이 좁아지자 앞뒤로 이어 올라갔다. 성에서 돌을 날리고 통나무로 수레를 부수었다.'), G('두 대가 부서졌으면 남은 한 대 뒤에 다 숨어라. 고개는 내가 먼저 내밀겠다.')],
    [4, [weaken(0.88, 'nesin')], J(null, '누르하치가 말뚝 뒤에서 한 발을 쏘아 너신의 얼굴을 맞히고, 다시 네 사람을 쏘아 쓰러뜨렸다.')],
    [7, [startle('jurchen')], J(null, '물길을 끊고 사흘을 쳤다. 나흘째 밤, 군사들에게 맨발로 산을 오르게 하여 성을 깨뜨렸다.')],
  ],
});

// 1584년 9월. 동고부. 눈이 와서 물러나는 척하고 열두 사람과 연기 속에 숨었다.
export const donggo = fight('연기 속의 열두 사람', 'jurchen', `
  fff....ccccc
  ff.....c...c
  f...f..c...c
  .......c....
  ....f.......
  .......c....
  f...f..c...c
  ff.....c...c
  fff....ccccc`, {
  theme: 'snow', name: '동고부', me: [['nurhaci', 2, 4]],
  foe: [['donggoAhai', 9, 4, 2, 'hold'], ['infantry', 7, 4], ['infantry', 6, 3], ['spear', 6, 5], ['spear', 8, 3], ['archer', 8, 5], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['horsearcher', 10, 4, 0, 'hold']],
  size: [4, 6], spots: [[1, 3], [2, 3], [3, 4], [2, 5], [1, 5]], choose: FIRST,
  win: 'donggoAhai', bonus: 11,
  turns: [
    [1, [], J(null, '성이 거의 떨어질 때 큰 눈이 내렸다. 군사를 먼저 보내고, 열두 사람과 함께 불타는 집의 연기 속에 엎드려 기다렸다.'), G('저쪽은 우리가 다 간 줄 안다. 문이 열리면 그때 일어나라. 발자국은 눈이 덮어 준다.')],
    [4, [come('spear-2', 'archer-1')], X('donggoAhai', '뱀의 피에 담근 화살까지 마련해 두었는데… 그놈들이 제 발로 와서 제 발로 가는구나. 쫓아라!')],
    [7, [startle('jurchen'), weaken(0.88, 'donggoAhai')], J(null, '갑자기 뛰쳐나와 그 무리를 깨뜨리고 갑옷 두 벌을 얻어 돌아왔다.')],
  ],
});

// 옹골로성. 지붕 위에서 두 번 화살을 맞았다. 이기지 못하고 물러난 싸움이다.
export const onggoloRoof = fight('지붕 위의 두 화살', 'jurchen', `
  ff......ccccc
  f...f...c...c
  ........c...c
  ...ccc..c....
  ...c.........
  ...ccc..c....
  ........c...c
  f...f...c...c
  ff......ccccc`, {
  name: '옹골로성', me: [['nurhaci', 4, 4]],
  foe: [['orgoni', 9, 3, 1], ['loko', 9, 5, 1], ['infantry', 8, 4], ['infantry', 7, 2], ['infantry', 7, 6], ['spear', 9, 4], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['onggoloKeeper', 11, 4, 0, 'hold']],
  size: [4, 6], spots: [[3, 3], [3, 5], [4, 3], [4, 5], [2, 4]], choose: FIRST,
  win: { hold: 7 },
  turns: [
    [1, [], J(null, '누르하치는 지붕 용마루에 걸터앉아 성안을 쏘았다. 오르고니의 화살이 투구를 뚫고 머리에 손가락 하나 깊이로 박혔다.'), G('뽑아서 도로 쏘아 주었다. 화살 하나 벌었지. 눈에 피가 들어가니 누가 좀 닦아 다오.')],
    [4, [weaken(0.92, 'nurhaci')], J(null, '로코가 연기에 숨어 쏜 화살이 목에 박혔다. 갈고리처럼 굽은 촉을 뽑으니 살 두 점이 딸려 나왔다.'), J('nurhaci', '가까이 오지 마라. 적이 알아챈다. 내가 천천히 내려가겠다.')],
    [6, [], J(null, '한 손으로 상처를 누르고 활을 짚으며 지붕에서 내려와 쓰러졌다. 다 떨어진 성을 버리고 돌아왔고, 피는 이튿날 낮에야 멎었다.')],
  ],
});

// 상처가 나은 뒤 다시 가서 빼앗았다.
export const onggoloAgain = fight('다시 옹골로성으로', 'jurchen', `
  ff......ccccc
  f...f...c...c
  ........c...c
  ...f....c....
  .............
  ...f....c....
  ........c...c
  f...f...c...c
  ff......ccccc`, {
  name: '옹골로성', me: [['nurhaci', 1, 4]],
  foe: [['onggoloKeeper', 11, 4, 2, 'hold'], ['orgoni', 9, 3, 1, 'guard'], ['loko', 9, 5, 1, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4, 0, 'guard'], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['horsearcher', 6, 2]],
  size: [5, 7], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4]], choose: `${FIRST} yambulu uringga`,
  win: 'onggoloKeeper', bonus: 12,
  turns: [
    [1, [], J(null, '상처가 나은 뒤 군사를 이끌고 다시 옹골로성을 쳤다.'), G('저 두 사람은 죽이지 마라. 활솜씨가 아깝다. …목이 아직 뻣뻣하니 말은 여기까지.')],
    [4, [come('infantry-1')], X('onggoloKeeper', '목에 화살을 맞고 살아난 사람이라니. 그게 사람이냐!')],
    [7, [startle('jurchen'), weaken(0.86, 'onggoloKeeper')], J(null, '성을 빼앗았다. 여러 장수가 오르고니와 로코를 죽이자고 했다.')],
  ],
});

// 1585년 2월. 타이란 언덕. 홀로 뒤를 막아 두 성주를 베었다.
export const tairan = fight('여윈 말들을 먼저 보내고', 'jurchen', `
  mmmm....mmmm
  mm........mm
  m..........m
  ...f........
  ............
  ............
  ...f........
  m..........m
  mmm......mmm`, {
  theme: 'snow', name: '네 성의 군대', me: [['nurhaci', 3, 4]],
  foe: [['nesin', 7, 4, 1], ['bamuni', 8, 5, 1], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 10, 4], ['horsearcher', 10, 5], ['infantry', 9, 2], ['infantry', 9, 7], ['cavalry', 11, 4, 0, 'hold']],
  size: [5, 7], spots: [[2, 3], [2, 4], [2, 5], [1, 4], [1, 3], [1, 5]], choose: SECOND,
  win: 'nesin bamuni',
  turns: [
    [1, [], J(null, '쉰 명으로 자이피얀을 덮쳤으나 얻은 것이 없었다. 돌아오는데 네 성의 군사 사백 명이 쫓아왔다.'), J('nurhaci', '모두 말에서 내려 활 끝으로 눈을 쓸어라. 화살을 줍는 척하며 천천히 말을 끌고 가라. 뒤는 내가 맡겠다.')],
    [4, [come('cavalry-3')], J(null, '너신이 칼로 채찍을 끊자, 누르하치는 그 등을 두 토막으로 베고 몸을 돌려 바무니를 쏘아 떨어뜨렸다.')],
    [7, [startle('jurchen')], J(null, '일곱 사람을 데리고 숨어 투구만 내보였다. 쫓던 군사가 외쳤다. “숨은 군사가 있는 줄 안다! 두 주인을 죽이고 우리까지 다 죽일 셈이냐!”')],
  ],
});

// 1585년 4월. 훈허 강가. 네 사람이 팔백 명을 깨뜨렸다고 한다.
export const hunheFour = fight('네 사람과 팔백 명', 'jurchen', `
  mmm.....rrmmm
  mm......rr..m
  m.......rr...
  ........r....
  .............
  ........r....
  m.......rr...
  mm......rr..m
  mmm.....rrmmm`, {
  name: '다섯 성의 군대', me: [['nurhaci', 3, 4], ['murhaci', 3, 5]],
  foe: [['tomohoChief', 10, 4, 1, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4], ['archer', 7, 2], ['archer', 7, 6], ['infantry', 8, 4, 0, 'guard'], ['cavalry', 11, 3, 0, 'guard']],
  size: [3, 4], spots: [[2, 4], [2, 5]], choose: 'yambulu uringga ginsengHealer gongzhenglu',
  win: 'tomohoChief',
  turns: [
    [1, [], J(null, '강가에서 남산까지 팔백 명이 늘어섰다. 겁먹은 친척 둘이 갑옷을 벗어 남에게 주었다.'), J('nurhaci', '집안에서는 늘 으뜸이라 뽐내더니, 적을 보고는 어찌 갑옷부터 벗느냐!'), by('murhaci')('형님, 말은 돌려보냈습니다. 넷이서 걸어 들어가는 겁니까? …좋습니다, 셋보다는 낫지요.')],
    [4, [come('cavalry-1')], J(null, '네 사람이 겹겹의 포위로 뛰어들어 스무 명을 쓰러뜨리자, 팔백 명이 버티지 못하고 훈허를 건너 달아났다.')],
    [6, [startle('jurchen'), weaken(0.84, 'tomohoChief')], J('nurhaci', '넷이서 팔백을 이긴 것은 하늘이 도운 것이다.')],
  ],
});

// 1586년 7월. 원수가 숨은 올혼성. 홀로 마흔 사람 속으로 뛰어들었다.
export const olhon = fight('푸른 솜갑옷을 쫓아', 'jurchen', `
  fff.....fff..
  ff.........f.
  f...f..ccccc.
  .......c...c.
  .......c...c.
  .......c.....
  f...f..cc.cc.
  ff.........f.
  fff.....fff..`, {
  name: '올혼성', me: [['nurhaci', 1, 4]],
  foe: [['olhonKeeper', 9, 4, 2, 'hold'], ['infantry', 5, 2], ['infantry', 5, 6], ['archer', 6, 4], ['archer', 10, 3, 0, 'hold'], ['spear', 7, 5, 0, 'guard'], ['spear', 10, 6, 0, 'guard'], ['horsearcher', 8, 7], ['horsearcher', 8, 1], ['infantry', 9, 5, 0, 'guard']],
  size: [5, 7], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4]], choose: SECOND,
  win: 'olhonKeeper', bonus: 12,
  turns: [
    [1, [], J(null, '원수 니칸와일란이 올혼에 있다고 들었다. 가는 길의 부족이 모두 적이어서 밤에만 달렸다.'), G('저기 푸른 솜갑옷에 털모자를 쓴 놈, 저놈이다! 다들 성을 맡아라, 나는 저쪽으로 간다!')],
    [4, [weaken(0.94, 'nurhaci')], J(null, '홀로 마흔 사람 속으로 뛰어들어 화살이 가슴 옆을 뚫고 어깨로 나왔다. 서른 군데를 다치고도 여덟을 쏘고 하나를 베었다.')],
    [7, [startle('jurchen'), weaken(0.86, 'olhonKeeper')], X('nurhaci', '…아니다. 털모자만 같았지, 그놈이 아니다. 또 명나라 울타리 안으로 달아났구나.')],
  ],
});

// 1587년. 저천부의 산성.
export const jecen = fight('아르타이의 산성', 'jurchen', `
  mmmmm...mmmm
  mmm...f..mmm
  mm.....cccmm
  m......c..c.
  ..........c.
  m......c..c.
  mm.....cccmm
  mmm...f..mmm
  mmmmm...mmmm`, {
  name: '저천부', me: [['nurhaci', 1, 4]],
  foe: [['altaiJ', 9, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4, 0, 'guard'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['horsearcher', 6, 0], ['horsearcher', 6, 8], ['spear', 8, 4, 0, 'guard']],
  size: [5, 7], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4]], choose: SECOND,
  win: 'altaiJ',
  turns: [
    [1, [], J(null, '이해 6월 나라의 규칙을 정해 난리를 일으키고 훔치고 속이는 짓을 엄하게 막았다. 그리고 저천부의 아르타이를 쳐서 산성을 빼앗았다.'), G('법을 세웠으면 나부터 지켜야지. 성에 들어가도 남의 솥에는 손대지 마라.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('altaiJ', '어제까지 매나 날리던 놈이 법이 어떻고 저떻고… 여기는 내 산이다!')],
    [7, [startle('jurchen'), weaken(0.86, 'altaiJ')], L('어이두')(null, '그 무렵 어이두는 밧줄로 군사를 이어 불어난 강을 건넜고, 쉰 곳을 다치고도 성벽에서 물러서지 않아 ‘바투루(용사)’라고 불렸다.')],
  ],
});

// 1588년. 왕기야성으로 가는 밤, 큰 별이 떨어졌다.
export const wanggiya = fight('별이 떨어진 밤', 'jurchen', `
  ffff......fff
  fff........ff
  f....f.cccc..
  .......c..c..
  ..........c..
  .......c..c..
  f....f.cccc..
  ff.........ff
  fff.......fff`, {
  theme: 'night', name: '왕기야성', me: [['nurhaci', 1, 4]],
  foe: [['daidu', 9, 4, 2, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 6], ['infantry', 6, 4], ['spear', 7, 4, 0, 'guard'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['horsearcher', 11, 3, 0, 'hold'], ['horsearcher', 11, 5, 0, 'hold']],
  size: [5, 7], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4]], choose: FIVE,
  win: 'daidu', bonus: 11,
  turns: [
    [1, [], J(null, '저녁에 동승 언덕을 지나는데 하늘에서 별 하나가 떨어졌다. 크기가 곡식 되는 말통만 하고 빛이 땅을 비추어 말들이 모두 놀랐다.'), G('말을 달래라. 별은 제 갈 길을 간 것이고, 우리도 우리 길을 간다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('daidu', '하늘에서 불이 떨어지더니 그 자리에서 군대가 나오는구나!')],
    [7, [startle('jurchen'), weaken(0.86, 'daidu')], J(null, '왕기야성에 이르러 빼앗고 우두머리 다이두 머르건을 죽였다.')],
  ],
});

// 1589년. 다시 조기야성. 갑옷을 벗어 준 채로 친척 동생을 구했다.
export const joogiyaAgain = fight('갑옷 없이 달려가다', 'jurchen', `
  mmmm....mmmm
  mm..f.....mm
  m.....cccc.m
  ......c..c..
  .........c..
  ......c..c..
  m.....cccc.m
  mm..f.....mm
  mmmm....mmmm`, {
  name: '조기야성', me: [['nurhaci', 2, 4]],
  foe: [['ningucin', 8, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 6, 4], ['spear', 7, 4], ['spear', 7, 3], ['archer', 7, 5, 0, 'hold'], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 10, 5, 0, 'hold']],
  size: [5, 7], spots: [[1, 3], [2, 3], [3, 4], [2, 5], [1, 5], [1, 4]], choose: FIVE,
  win: 'ningucin',
  turns: [
    [1, [], J(null, '성 밑에 군사를 숨겼다가 나온 백 명을 쏘았다. 누르하치는 홀로 그 속에 들어가 아홉을 베었다.'), G('성이 떨어지기 전에는 물건에 손대지 마라. …저것들이 벌써 소를 놓고 싸우는구나.')],
    [4, [come('cavalry-1', 'cavalry-2')], J(null, '군사들이 가축과 재물을 다투자, 누르하치는 제 갑옷을 벗어 부하에게 입혀 말리게 했다. 간 사람도 함께 재물을 챙겼다.')],
    [7, [startle('jurchen'), weaken(0.86, 'ningucin')], J(null, '성안에서 열 사람이 뛰쳐나와 친척 동생 왕산을 깔고 앉아 창으로 찌르려 했다. 누르하치가 갑옷도 투구도 없이 달려가 한 발로 이마를 맞혔다.')],
  ],
});
