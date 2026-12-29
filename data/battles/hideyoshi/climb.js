import { G, K, N, T, X, come, fight, startle, weaken } from './kit.js';

// 1566년부터 1582년 5월까지. 강가의 울타리에서 다카마쓰의 둑까지. 이 사이의 싸움 여덟은 노부나가 편의 자료(data/battles/nobunaga)를 다시 쓴다.

// 1566년. 하룻밤 성. 강가에 진을 세운 이야기는 뒷날의 책에만 자세하다
export const sunomata = fight('스노마타의 하룻밤 성', 'saito', `
  ff....rr....ff
  f.....rr.....f
  ......rr......
  .cc.c....r....
  .c............
  .c............
  .cc.c....r....
  ......rr......
  f.....rr.....f
  ff....rr....ff`, {
  serve: true, theme: 'night',
  me: [['hashiba', 3, 4], ['hachisuka', 4, 5]],
  foe: [['nagaiHayato', 12, 4, 3], ['cavalry', 10, 4], ['cavalry', 10, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['spear', 9, 4], ['spear', 9, 5], ['archer', 11, 2], ['archer', 11, 7], ['infantry', 12, 6]],
  size: [4, 5], spots: [[4, 4], [5, 5], [3, 5]], choose: 'maenoN hidenaga asanoN sugiharaI',
  win: { hold: 7 },
  turns: [
    [1, [], N(null, '미노로 들어가는 강어귀에 성을 지으라는 명을 두 장수가 받았으나 모두 쫓겨 왔다. 셋째로 나선 이가 도키치로였다. 산에서 다듬은 나무를 뗏목으로 띄워 내려, 울타리부터 세웠다.'), G('hachisuka')('울타리를 등지고 서십시오. 강을 건너오는 놈부터 하나씩 떨어뜨리면 됩니다. 우리 목수들이 못질할 시간만 벌어 주시지요.')],
    [4, [come('infantry-3')], X('hashiba', '저쪽에서 보면 다 지은 성입니다! 앞쪽만 하얗게 칠했다는 말은 절대로 하지 마십시오!')],
    [6, [], X(null, '노부나가의 싸움을 적은 『신장공기』에는 이 성을 지은 사람의 이름이 없다. 하룻밤 성은 뒷날의 책들이 살을 붙인 이야기다.')],
  ],
});

// 1567년. 이나바산 뒷길. 표주박 이야기
export const backPath = fight('이나바산의 뒷길', 'saito', `
  mmmmccccccmmmm
  mmmmc....cmmmm
  mmmm.....cmmmm
  mmm..cc..cmmmm
  mm..mmcccc.mmm
  m..fmmm..f..mm
  m.f..mm.....fm
  mf....m......m
  m.....f....f.m
  mmf.......fmmm`, {
  serve: true, theme: 'night',
  me: [['hashiba', 2, 7]],
  foe: [['hibino', 7, 2, 4, 'guard'], ['infantry', 4, 3], ['spear', 3, 4], ['infantry', 2, 5], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['spear', 6, 1], ['musket', 6, 2, 0, 'guard'], ['infantry', 8, 1]],
  size: [4, 5], spots: [[3, 7], [2, 8], [4, 8], [3, 8]], choose: 'hachisuka maenoN hidenaga asanoN sugiharaI',
  win: 'hibino', bonus: 11,
  turns: [
    [1, [], N(null, '1567년 여름. 바위산 뒤로 오르는 길을 나무꾼의 아들 모스케가 알려 주었다. 뒷날의 호리오 요시하루다. 도키치로는 몇 사람만 데리고 밤에 올랐다.'), G('hashiba')('산등성이가 좁습니다. 둘씩 나란히 서서 올라가십시오. 문 앞의 활잡이가 보이면 먼저 치우고요.')],
    [4, [weaken(0.88, 'archer-1', 'archer-2')], N(null, '창고의 땔감에 불이 붙자 성안이 어지러워졌다.')],
    [6, [startle('saito')], N('hashiba', '허리에 찬 표주박을 창끝에 매달아 흔들어라! 산 아래에서 보고 올라오시게!')],
  ],
});

// 1568년 9월 12일. 미쓰쿠리. 『태합기』의 횃불
export const mitsukuriTorch = fight('미쓰쿠리산의 야간 공격', 'daimyo', `
  mmmmcccccmmmmm
  mmmmc...cmmmmm
  mmm.c...c.mmmm
  mmf.cc.cc..fmm
  mm..........mm
  mf..f.mm.f...m
  m.....mm.....m
  ..f.......f...
  ..............
  ff...f...f...f`, {
  serve: true, theme: 'night',
  me: [['hashiba', 3, 8], ['niwa', 9, 8]],
  foe: [['mitsukuriChief', 6, 1, 4, 'guard'], ['spear', 6, 4], ['infantry', 4, 4], ['infantry', 8, 4], ['spear', 3, 5], ['spear', 10, 5], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['musket', 6, 2, 0, 'guard'], ['infantry', 10, 4]],
  size: [5, 6], spots: [[4, 8], [2, 7], [8, 8], [10, 7], [6, 8]], choose: 'hachisuka hidenaga maenoN asanoN sakumaN sugiharaI',
  win: 'mitsukuriChief', bonus: 11,
  turns: [
    [1, [], K(null, '1568년 9월 12일. 교토로 가는 길을 막은 미쓰쿠리 산성을 사쿠마, 기노시타, 니와, 아사이가 맡았다. 신시에 시작한 싸움이 밤까지 이어졌다.'), G('niwa')('낮에 일곱 번 올라가 일곱 번 밀렸소. 정말로 이 밤에 또 가자는 것이오? …좋소, 양쪽에서 함께 오릅시다.')],
    [4, [weaken(0.86, 'archer-1', 'archer-2', 'musket-1')], T(null, '산기슭부터 중턱까지 큰 횃불 수백 개를 세우고 한꺼번에 불을 붙였다. 성에서 보니 온 산이 군사로 덮인 듯했다.')],
    [7, [], K(null, '밤이 깊어져도 성을 두고 맞선 싸움이 이어졌다.')],
  ],
});

// 1578년 10월. 미키시의 검토에 따라 히데나가의 요격 시기와 장소를 반영했다.
export const hiraiyama = fight('히라이산으로 온 미키의 창', 'mori', `
  ..f...f....ccc
  ...........c..
  .f...f..f.....
  .........f.c..
  ..f........ccc
  mf...f....f...
  mm.........f..
  mccc....f.....
  mc.....f....f.
  mccc.f......ff`, {
  serve: true, name: '벳쇼',
  me: [['hashiba', 3, 8], ['hanbei', 2, 8]],
  foe: [['besshoY', 10, 3, 4], ['besshoJ', 9, 2, 3], ['cavalry', 8, 4], ['cavalry', 9, 6], ['infantry', 7, 3], ['infantry', 8, 5], ['spear', 10, 5], ['spear', 7, 6], ['archer', 10, 2], ['musket', 11, 6], ['infantry', 12, 7]],
  size: [5, 7], spots: [[4, 8], [4, 7], [5, 7], [5, 8], [4, 6]], choose: 'hidenaga hachisuka tani maenoN sengokuH miyabeK katoM asanoN sugiharaI',
  win: 'besshoJ besshoY', bonus: 12,
  turns: [
    [1, [], X(null, '1578년 10월. 고즈키를 모리군에 빼앗긴 뒤 히데요시는 미키 성을 에워싸고 히라이산에 본진을 세웠다. 미키 쪽에서 군사가 몰려온다. 아우 히데나가의 군대가 앞을 지켰다.'), G('hanbei')('비탈 아래 덤불에 발이 묶일 때까지 기다리십시오. 올라오는 쪽이 먼저 지칩니다. …기침은 신경 쓰지 마시고요.')],
    [4, [weaken(0.86, 'besshoJ')], X(null, '젊은 벳쇼 하루사다가 앞장서 비탈을 올랐다. 성주의 아우였다.')],
    [7, [come('spear-1', 'archer-1')], X(null, '산 아래에서 적이 다시 대열을 모으고 있다. 본진 앞의 비탈을 지켜라.')],
  ],
});

// 1582년 4월 25일. 간무리야마
export const kanmuriyama = fight('간무리야마의 작은 성', 'mori', `
  ...f......f...
  .f....ccccc...
  .....cc...cc.f
  .....c.....c..
  ..f..c.....c..
  .......c......
  .....c.....c..
  f....cc...cc..
  ...f..cc.cc.f.
  ..............`, {
  serve: true,
  me: [['hashiba', 1, 5], ['kanbei', 0, 4]],
  foe: [['hayashiSM', 9, 3, 5, 'guard'], ['infantry', 6, 5], ['spear', 6, 4], ['spear', 6, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['infantry', 10, 4], ['infantry', 8, 6], ['spear', 10, 5]],
  size: [6, 7], spots: [[2, 5], [2, 3], [2, 6], [1, 3], [1, 7], [3, 5]], choose: 'kiyomasaK fukushimaM hidenaga hachisuka sugiharaI sengokuH maenoN asanoN miyabeK',
  win: 'hayashiSM', bonus: 12,
  turns: [
    [1, [], X(null, '1582년 4월. 히데요시는 이만 군사에 우키타의 만 명을 더해 빗추로 들어갔다. 모리가 국경에 늘어세운 일곱 성 가운데 간무리야마부터 쳤다.'), G('kanbei')('언덕은 낮으나 총이 많습니다. 서쪽 문 하나에 힘을 모으고, 담 위의 총을 먼저 잠재우십시오.')],
    [4, [weaken(0.85, 'musket-1', 'musket-2')], T(null, '성안에서 불이 났다. 젊은 가토 기요마사가 먼저 담을 넘었다고 전한다.')],
    [7, [], X('hashiba', '성 안쪽으로 또 담이 보이는군. 지금 오른 곳에서 발밑부터 살피게.')],
  ],
});

// 1582년 5월. 다카마쓰. 둑을 지키다
export const takamatsuDam = fight('다카마쓰의 포위선', 'mori', `
  mmff.....ffmmm
  mf..........mm
  f...........fm
  ......cccc....
  ccc...........
  ..ccc.....ccc.
  ....ccc.ccc...
  rrrr......rrrr
  rrrrrrrrrrrrrr
  rrrrrrccrrrrrr`, {
  serve: true,
  me: [['hashiba', 7, 5], ['kanbei', 7, 7], ['hachisuka', 5, 5]],
  foe: [['kikkawaM', 6, 0, 5], ['infantry', 4, 1], ['infantry', 8, 1], ['spear', 5, 2], ['spear', 9, 2], ['cavalry', 3, 2], ['cavalry', 10, 1], ['archer', 6, 1], ['musket', 7, 1], ['infantry', 1, 2], ['spear', 11, 3], ['cavalry', 11, 2]],
  size: [6, 8], spots: [[8, 5], [6, 5], [9, 5], [6, 7], [8, 7]], choose: 'hidenaga kiyomasaK fukushimaM sengokuH horioY ukitaH maenoN sugiharaI asanoN',
  win: { hold: 8 },
  turns: [
    [1, [], X(null, '1582년 5월. 물이 찬 다카마쓰 성 바깥에 모리 측의 깃카와와 고바야카와가 진을 쳤다. 히데요시는 포위망을 유지해야 한다. 서로 대치한 긴장을 둑 주변을 지키는 임무로 각색했다.'), G('kanbei')('저들이 노리는 것은 우리가 아니라 둑입니다. 한 군데만 터져도 열이틀 일이 헛것이 됩니다. 둑을 등지고 서십시오.')],
    [3, [come('infantry-3')], X('kikkawaM', '저 흙담 하나 때문에 십 리 앞의 무네하루에게 밥 한 그릇을 못 보낸단 말이냐!')],
    [6, [come('cavalry-3')], X(null, '비가 그치지 않았다. 성안에서는 이 방에서 저 방으로 쪽배를 타고 다녔다.')],
  ],
});
