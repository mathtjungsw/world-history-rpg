import { FORTS, G, HAMADAN, R, X, come, fight, startle, weaken } from './kit.js';

// 1503~1504년. 하마단의 대포에서 야즈드의 북 치는 다락까지

// 1503년 6월. 판자와 사슬을 두른 대포
export const almaQulaq = fight('사슬에 묶인 대포', 'steppe', `
  mm....f....mm
  m...........m
  .............
  ..f.......f..
  .............
  .............
  .............
  .f.........f.
  .............
  m...........m
  mm...f.f...mm`, {
  me: [['ismail', 6, 8], ['piriIS', 6, 9]],
  foe: [['muradIS', 6, 1, 4, 'guard'], ['islamishIS', 6, 4, 3], ['aliTurkmanIS', 10, 3, 2], ['cannon', 4, 3, 0, 'hold'], ['cannon', 6, 3, 0, 'hold'], ['cannon', 8, 3, 0, 'hold'], ['cavalry', 2, 4], ['cavalry', 5, 4], ['cavalry', 7, 4], ['horsearcher', 3, 2], ['horsearcher', 9, 2], ['infantry', 5, 2], ['infantry', 7, 2]],
  size: [7, 9], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [7, 9], [3, 8], [9, 8]], choose: HAMADAN,
  men: 'white', name: '술탄 무라드군', win: 'muradIS',
  turns: [
    [1, [], R(null, '1503년 6월, 하마단 가까운 알마 쿨라키. 술탄 무라드는 대포를 맨 앞에 두고 판자와 사슬로 둘렀다. 이스마일은 기병 만이천을 세우고, 피리 베그의 천오백 기를 뒤에 남겼다.'), G('피리 베그, 심심해도 참아라. 저 앞줄이 뚫리면 그때가 네 차례다.')],
    [2, [come('islamishIS', 'cavalry-2', 'cavalry-3')], X('islamishIS', '대포 구경은 뒤에서들 해라. 나는 저 빨간 모자 한가운데로 간다!')],
    [4, [weaken(0.84, 'islamishIS')], R(null, '이슬람시 베그는 앞줄을 거듭 들이쳐 이스마일이 있는 한가운데까지 왔다. 남겨 두었던 피리 베그의 기병이 옆에서 나왔다.'), X('piriIS', '드디어 제 차례군요!')],
    [7, [weaken(0.84, 'muradIS', 'infantry-1', 'infantry-2'), startle('steppe')], X('muradIS', '사슬을 풀어라! 대포를 돌려… 누가 이렇게 단단히 묶었느냐!')],
  ],
});

// 1504년 봄. 네 방향에서 판 굴
export const gulkhandan = fight('네 방향의 굴', 'iran', `
  mmmmm...mmmmm
  mm.........mm
  m..ccccccc..m
  m..c.....c..m
  ...c.....c...
  ...ccc.ccc...
  .............
  m...........m
  mm.........mm
  m....f......m
  mmm.......mmm`, {
  me: [['ismail', 6, 8], ['minerIS', 5, 8]],
  foe: [['gulLordIS', 6, 3, 4, 'guard'], ['spear', 6, 5, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['infantry', 7, 3]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [6, 9], [7, 9], [4, 9], [8, 9]], choose: FORTS,
  name: '굴이한단 수비대', names: { infantry: '산성의 보병', spear: '산성의 창병', archer: '성가퀴의 활잡이' }, win: 'gulLordIS',
  turns: [
    [1, [], R(null, '1504년 봄, 엘부르즈의 산성 굴이한단. 이스마일은 라마단이 끝나는 날에 성이 떨어지리라고 말해 두었다. 남은 날은 이틀이었다.'), X('minerIS', '폐하, 다음부터는 날짜를 말씀하시기 전에 굴 파는 사람한테 먼저 물어봐 주십시오.')],
    [3, [come('spear-2', 'spear-3', 'infantry-3')], X('gulLordIS', '산은 급한 사람을 싫어한다. 이틀 뒤면 눈이 아니라 돌이 녹겠느냐?')],
    [5, [weaken(0.84, 'gulLordIS', 'spear-1'), startle('iran')], R(null, '네 방향에서 판 굴이 거의 같은 때에 닿았다. 성가퀴가 줄지어 내려앉으며 흙먼지가 골짜기를 덮었다.')],
  ],
});

// 1504년 봄. 하루 천 발의 화살
export const firuzkuh = fight('화살 천 발', 'iran', `
  mmmmmmmmmmmmm
  mmcccccccccmm
  m.c.......c.m
  m.c.......c.m
  ..cccc.cccc..
  .............
  .f.........f.
  .............
  m...........m
  m...f...f...m
  mmm.......mmm`, {
  me: [['ismail', 6, 7], ['mahmudQIS', 5, 7]],
  foe: [['aliKiyaIS', 6, 2, 4, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 7, 3], ['infantry', 5, 3], ['infantry', 4, 2], ['archer', 3, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 8, 2]],
  size: [6, 8], spots: [[4, 7], [7, 7], [8, 7], [5, 8], [6, 8], [7, 8], [4, 8]], choose: FORTS,
  name: '피루즈쿠 수비대', names: { infantry: '산성의 보병', spear: '산성의 창병', archer: '성벽의 활잡이' }, win: 'aliKiyaIS',
  turns: [
    [1, [], R(null, '피루즈쿠의 성주 알리 키야는 성의 튼튼함을 믿었다. 싸움은 아침에 시작해 저녁에야 멎었다. 이스마일은 성벽 아래에 서서 화살통이 빌 때마다 새 통을 받았다.'), X('mahmudQIS', '이백마흔둘, 이백마흔셋… 폐하, 이러다 제가 먼저 지치겠습니다.'), G('세는 사람은 쉬어라. 쏘는 사람은 아직 멀었다.')],
    [3, [come('spear-2', 'infantry-1', 'infantry-3')], X('aliKiyaIS', '왼손으로 쏘는 저 자가 왕이라고? 왕이 왜 앞에 서 있느냐?')],
    [5, [weaken(0.84, 'aliKiyaIS', 'spear-1'), startle('iran')], R(null, '이튿날 성가퀴 일부가 땅과 같은 높이가 되었다. 마흐무드 베그 카자르가 혼자 성벽에 올라가 그 위의 군사들을 흩었다.')],
  ],
});

// 1504년 봄. 이백 명으로 돌아간 산길
export const usta = fight('이백 명의 산길', 'iran', `
  mmmmccccmmmmm
  mmmm....mmmmm
  mm.........mm
  m....f......m
  ..........mmm
  .........mm.m
  ..f.....mm..m
  ........mm.mm
  m......mm..mm
  mm....mm..mmm
  mmm..mmm.mmmm`, {
  me: [['ismail', 4, 7], ['bayramIS', 5, 7]],
  foe: [['muradJahanIS', 5, 3, 5], ['satilmishIS', 8, 3, 4], ['infantry', 4, 3], ['infantry', 7, 2], ['spear', 5, 2], ['spear', 6, 3], ['archer', 3, 2], ['archer', 9, 2], ['cavalry', 9, 4], ['cavalry', 2, 3], ['infantry', 10, 3]],
  size: [5, 7], spots: [[3, 7], [6, 7], [4, 8], [5, 8], [3, 8]], choose: FORTS,
  name: '후사인 키야군', names: { cavalry: '루스탐다르 기병', infantry: '루스탐다르 보병', spear: '루스탐다르 창병', archer: '산비탈의 활잡이' },
  win: 'muradJahanIS satilmishIS',
  turns: [
    [1, [], R(null, '우스타로 가는 좁은 고개에서는 칼을 휘두를 자리도 없었다. 기수 압디 베그가 화살에 맞았다. 이스마일은 이백 명만 데리고 성안 사람들이 모르는 다른 길로 돌아 나왔다. 성에는 삼천 명이 넘게 있었다.'), X('muradJahanIS', '겨우 저것뿐이냐? 문을 열어라, 나가서 주워 오자!'), G('나와 주는군. 고개에 갇힌 사람들이 우리 소리를 들을 만큼 크게 싸우자.')],
    [3, [come('infantry-1', 'spear-1', 'spear-2', 'cavalry-1')], X('bayramIS', '전에는 강이더니 이번에는 산이군요. 폐하 뒤를 따라가면 늘 길이 아닙니다.')],
    [6, [weaken(0.82, 'muradJahanIS', 'satilmishIS'), startle('iran')], R(null, '성 앞에서 난 소리에 고개를 막던 군사들이 돌아보았다. 그들은 북두칠성의 별처럼 흩어졌다.')],
  ],
});

// 1504~1505년. 북 치는 다락에 숨은 사람
export const yazd = fight('두 달의 골목', 'iran', `
  .ccccccccccc.
  .c...c.c...c.
  .c...c.c...c.
  .c.........c.
  .c.cc...cc.c.
  .c.........c.
  .ccccc.ccccc.
  .............
  ..f.......f..
  .............
  .............`, {
  me: [['ismail', 6, 8], ['husaynLalaIS', 5, 8]],
  foe: [['karraIS', 6, 1, 5, 'guard'], ['spear', 6, 6, 0, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 3, 3], ['infantry', 9, 3], ['infantry', 6, 4], ['archer', 3, 1, 0, 'hold'], ['archer', 9, 1, 0, 'hold'], ['archer', 3, 5, 0, 'hold'], ['archer', 9, 5, 0, 'hold']],
  size: [7, 9], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9], [8, 9]], choose: FORTS,
  name: '무함마드 카라군', names: { infantry: '골목의 보병', spear: '골목의 창병', archer: '지붕의 활잡이' }, win: 'karraIS', theme: 'sand',
  turns: [
    [1, [], R(null, '아바르쿠의 무함마드 카라가 밤에 야즈드로 들어와 성을 차지했다. 이스마일이 성을 에워쌌을 때는 더위가 몹시 심했다고 한다. 두 달 동안 동틀 때부터 해 질 때까지 골목에서 싸움이 이어졌다.'), G('골목 하나에 하루씩 걸린다. 그늘을 먼저 차지하는 쪽이 이긴다.')],
    [3, [come('spear-2', 'spear-3', 'infantry-3')], X('karraIS', '이 도시의 우물은 내가 안다. 저들은 해만 알지!')],
    [6, [weaken(0.84, 'karraIS', 'spear-1'), startle('iran')], R(null, '골목을 다 잃은 카라는 성채 안으로, 다시 북을 치는 다락으로 올라갔다. 다락 밑에 장작이 쌓였다.'), X('karraIS', '북을 쳐라! 아직 다락이 있다!')],
  ],
});
