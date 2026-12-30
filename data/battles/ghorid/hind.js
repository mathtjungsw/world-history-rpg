import { F, G, HIND, LAHORE, N, SOUTH, T, W, X, come, fight, startle, weaken } from './kit.js';
// 1181~1196년. 라호르에서 타라인, 야무나강까지
// 1181년. 라호르 1차.
export const lahore = fight('라비강의 코끼리', 'ghaznavid', `
  ...............
  ..f.........f..
  ...............
  ...............
  ssrrsssssssrrss
  ssrrsssssssrrss
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  me: [['ghorid', 7, 8]],
  foe: [['khusrauGH', 7, 1, 1, 'guard'], ['lahoreEleGH', 11, 2, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['spear', 6, 3], ['spear', 8, 3], ['archer', 5, 2], ['archer', 9, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]], choose: SOUTH,
  win: 'lahoreEleGH khusrauGH',
  turns: [
    [1, [], N(null, '1181년(이슬람력 577년)에 그는 라호르로 갔다. 마흐무드의 집안은 끝이 가까웠고, 나라를 다스리는 힘도 약해져 있었다.'), X('khusrauGH', '마흐무드 왕께서는 이 강을 북으로 건너오신 적이 없는데. 나는 왜 늘 건너오는 쪽만 보게 되는지.'), G('저 큰 녀석 좀 봐. …저게 코끼리구나. 구자라트에서는 발만 봤어. 이번엔 눈을 봐야지.')],
    [3, [come('cavalry-1', 'cavalry-2', 'lahoreEleGH')], X('lahoreEleGH', '이 녀석은 임금님이 제일 아끼는 녀석입니다. 다치면 제가 혼납니다. 살살들 하십시오!')],
    [6, [startle('ghaznavid'), weaken(0.84, 'khusrauGH', 'lahoreEleGH')], X('khusrauGH', '더 싸우면 남는 것이 없겠구나. 강 건너에 말을 전하라. 값을 묻고 싶다고.')],
  ],
});
// 1182년. 디발.
export const debal = fight('바닷가의 디발', 'fatimid', `
  sssssssssssssss
  sss.......sssss
  s.............s
  ccccc.ccccc.ccc
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  name: '디발', theme: 'sand', build: 'mud',
  me: [['ghorid', 7, 8]],
  foe: [['debalGH', 7, 1, 1, 'guard'], ['shipmanGH', 10, 2, 1], ['archer', 5, 2], ['archer', 8, 2], ['spear', 5, 4], ['spear', 11, 4], ['infantry', 7, 5], ['infantry', 9, 5]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]], choose: `mahoutGH ${SOUTH}`,
  win: 'shipmanGH debalGH',
  turns: [
    [1, [], N(null, '이듬해 그는 디발로 군대를 이끌고 가, 바닷가의 온 땅을 차지하고 많은 재물을 얻어 돌아왔다.'), X('debalGH', '여기가 땅끝이다. 더 갈 데도 없는 사람들이 왜 여기까지 왔느냐.'), G('…산에서 온 애들이 다 멈췄어. 저 물이 다 짜다는 걸 안 믿는대. 얘들아, 싸움부터. 맛은 나중에.')],
    [3, [come('spear-1', 'spear-2', 'shipmanGH')], X('shipmanGH', '배는 벌써 떴다! 후추는 물 위에 있으니 성이나 실컷 가져라!')],
    [6, [startle('fatimid'), weaken(0.84, 'debalGH', 'shipmanGH')], X('debalGH', '물때가 바뀐다. 가라앉는 것은 배가 아니라 우리구나.')],
  ],
});
// 1185년. 라호르 2차.
export const ravi = fight('탈곡장의 군대', 'ghaznavid', `
  ...............
  ..f....f....f..
  ...............
  ...............
  .....c...c.....
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  ...............`, {
  build: 'mud',
  me: [['ghorid', 7, 9]],
  foe: [['khusrauGH', 7, 1, 2, 'guard'], ['lahoreGeneralGH', 9, 2, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['horsearcher', 5, 2], ['spear', 6, 4], ['spear', 8, 4], ['infantry', 7, 3], ['elephant', 12, 2]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10], [4, 9]], choose: LAHORE,
  win: 'lahoreGeneralGH khusrauGH',
  turns: [
    [1, [], N(null, '1185년(이슬람력 581년)에 그는 라호르 일대의 고을을 치러 다시 왔다.'), X('lahoreGeneralGH', '타작하던 사람들이 도리깨를 들고 성으로 뛰어왔습니다. 병사가 는 건지 입이 는 건지 모르겠습니다.'), G('성에는 안 붙는다. 들에 나온 군대만 밀어내. …곡식은 밟지 마. 어차피 우리도 먹어야 해.')],
    [3, [come('cavalry-1', 'cavalry-2', 'elephant-1', 'lahoreGeneralGH')], X('khusrauGH', '맏이를 볼모로 주었다. 가장 좋은 코끼리도 주었다. 그런데도 또 왔다. 내가 셈을 잘못한 것이냐.')],
    [6, [startle('ghaznavid'), weaken(0.84, 'khusrauGH', 'lahoreGeneralGH')], N(null, '라호르는 떨어지지 않았다. 그는 돌아가는 길에 낡은 시알코트의 요새를 고쳐 쌓게 했다.'), X('lahoreGeneralGH', '돌아갑니다! …그런데 가다 말고 왜 저 허물어진 요새에 벽돌을 나르는 겁니까?')],
  ],
});
// 1186년. 라호르 3차.
export const khusrau = fight('마흐무드 집안의 마지막 성', 'ghaznavid', `
  ...............
  .f...........f.
  ...............
  ccccc.ccc.ccccc
  ...............
  ...............
  ...f.......f...
  ...............
  ...............
  ...............`, {
  me: [['ghorid', 7, 8], ['kharmilGH', 9, 8]],
  foe: [['khusrauGH', 7, 1, 2, 'guard'], ['lahoreGeneralGH', 5, 2, 1], ['archer', 9, 2], ['archer', 7, 2], ['spear', 5, 4], ['spear', 9, 4], ['infantry', 7, 5], ['infantry', 3, 4], ['elephant', 11, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 9], [8, 9], [7, 9]], choose: LAHORE,
  win: 'lahoreGeneralGH khusrauGH',
  turns: [
    [1, [], N(null, '후스라우 말리크는 코카르 사람들을 모아 시알코트를 에워쌌으나 얻지 못했다. 1186년(이슬람력 582년), 무이즈 웃딘이 다시 라호르의 성문 앞에 섰다.'), X('khusrauGH', '이 옥좌는 가즈니에서 여기까지 실려 온 것이다. 더 실어 갈 데가 이제 없다.'), G('다섯 해 동안 세 번째야. …이번에는 끝을 내야 해. 저쪽도 이쪽도 너무 지쳤어.')],
    [3, [come('spear-1', 'spear-2', 'elephant-1')], X('lahoreGeneralGH', '하르밀이 지키는 시알코트에 우리가 몇 달을 매달렸는지 아느냐! 벽돌 하나가 안 빠지더라!')],
    [6, [startle('ghaznavid'), weaken(0.84, 'khusrauGH', 'lahoreGeneralGH')], X('khusrauGH', '내 아들이 그쪽에 있다. 이제 여섯 해째다. 키가 얼마나 컸는지 묻고 싶다. 그것부터 묻고 싶다.')],
  ],
});
// 1190년. 무르갑강.
export const rudbar = fight('여섯 달의 강', 'khwarezm', `
  ...............
  ..f.........f..
  ...............
  ...............
  sssrrsssssrrsss
  sssrrsssssrrsss
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  name: '술탄 샤',
  me: [['ghorid', 7, 8]],
  foe: [['sultanshahGH', 7, 1, 2, 'guard'], ['heratOldGH', 10, 2, 1], ['horsearcher', 3, 3], ['horsearcher', 11, 3], ['cavalry', 5, 3], ['cavalry', 9, 3], ['spear', 7, 3], ['archer', 6, 2], ['infantry', 8, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: 'kharmilGH karwahGH doctorGH mahoutGH yildizGH tughrilGH guideGH kharnakGH sirajGH',
  win: 'heratOldGH sultanshahGH',
  turns: [
    [1, [], N(null, '형이 부르자 가즈니의 군대가 서쪽으로 왔다. 고르와 가즈니, 바미얀의 군대가 무르갑강을 사이에 두고 술탄 샤와 여섯 달을 마주 보았다.'), X('sultanshahGH', '저쪽 형제의 밥 짓는 연기만 반년째 본다. 이제는 오늘 반찬이 뭔지도 알겠다.'), G('말 먹이를 구하러 나갔던 아이바크가 안 돌아와. …여울을 찾았어. 오늘 건넌다.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'heratOldGH')], N(null, '여울을 찾은 무이즈 웃딘이 가장 먼저 군대를 이끌고 강을 건넜다.'), X('heratOldGH', '열다섯 해 전에 헤라트를 두고 나왔다. 그때 부엌 불을 안 끄고 온 게 아직도 마음에 걸린다.')],
    [6, [startle('khwarezm'), weaken(0.84, 'sultanshahGH', 'heratOldGH')], X('sultanshahGH', '마흔 명만 따라와라! 더 많으면 먼지 때문에 들킨다! 왜 다 따라오는 거냐!')],
  ],
});
// 1191년. 타바르힌다.
export const tabarhinda = fight('타바르힌다의 붉은 벽돌', 'chauhan', `
  ...............
  .f...........f.
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  ...f.......f...
  ...............
  ...............
  ...............`, {
  build: 'mud', theme: 'sand',
  me: [['ghorid', 7, 8], ['tulakiGH', 5, 8]],
  foe: [['bhatindaGH', 7, 1, 2, 'guard'], ['bhatindaBowGH', 4, 2, 1], ['archer', 10, 2], ['archer', 8, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 7, 5], ['cavalry', 12, 5], ['cavalry', 2, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [6, 9], [8, 9], [7, 9]], choose: `${HIND} sirajGH qiwamGH`,
  win: 'bhatindaBowGH bhatindaGH',
  turns: [
    [1, [], N(null, '그는 이슬람의 군대를 갖추어 타바르힌다의 요새로 나아가 그곳을 빼앗고, 툴라크의 카디 지야 웃딘에게 맡겼다.'), X('bhatindaGH', '아지메르에 전령을 보냈다. 왕께서 오실 때까지 이 벽돌이 한 장도 안 빠지면 우리가 이긴다.'), G('벽이 저렇게 두꺼운데 문은 나무네. …카디님, 재판만 하시던 분이 왜 갑옷을 입고 오셨어요?')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('tulakiGH', '빼앗은 다음에는 누가 지킬지 정해야 할 것 아니오. 나는 앉아서 버티는 일을 삼십 년 했소.')],
    [6, [startle('chauhan'), weaken(0.84, 'bhatindaGH', 'bhatindaBowGH')], X('bhatindaBowGH', '동쪽에 먼지가 보였는데… 우리 쪽 먼지가 아니었습니다. 바람이었습니다.')],
  ],
});
// 1191년. 타라인.
export const tarain = fight('타라인의 들판', 'chauhan', `
  ...............
  ..f.........f..
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  ....f.....f....
  ...............
  ...............`, {
  build: 'indic',
  me: [['ghorid', 7, 9], ['khaljGH', 8, 10]],
  foe: [['prithviGH', 7, 1, 2, 'guard'], ['govindGH', 7, 3, 2], ['elephant', 5, 3], ['elephant', 9, 3], ['cavalry', 3, 3], ['cavalry', 11, 3], ['cavalry', 2, 4], ['cavalry', 12, 4], ['spear', 6, 2], ['archer', 8, 2]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [4, 9], [10, 9], [6, 10], [7, 10]], choose: HIND,
  win: 'govindGH',
  turns: [
    [1, [], N(null, '돌아가려던 그에게 소식이 왔다. 라이 피토라가 가까이 와 있었다. 인도의 라나들이 모두 그와 함께였다.'), X('prithviGH', '손님이 문고리까지 만졌으니 배웅은 해야겠지. 고빈드, 앞을 맡아라.'), G('돌아가면 카디님이 저 성에 혼자 남아. …돌리자. 저 앞의 코끼리, 저 사람을 봐야겠어.')],
    [3, [come('cavalry-1', 'cavalry-2', 'elephant-1', 'elephant-2')], F(null, '오른쪽과 왼쪽이 밀려났으니 몸을 피하라고 누군가 말했다. 그는 화를 내며 칼을 뽑아 앞으로 달려 나갔다.'), X('govindGH', '산에서 온 임금은 코끼리 앞에서 고개를 숙이는 법을 못 배웠나 보군!')],
    [6, [come('cavalry-3', 'cavalry-4', 'spear-1')], N(null, '그가 창을 잡고 고빈드 라이의 코끼리에게 달려들어 입을 찔렀다. 이 두 개가 부러져 입안으로 떨어졌다.'), X('khaljGH', '저 말, 저 옷… 임금님이시잖아! 비켜! 비켜 주세요!')],
  ],
});
// 1192년. 다시 타라인.
export const tarainAgain = fight('네 갈래의 활', 'chauhan', `
  ...............
  .f...........f.
  .....c...c.....
  ...............
  ...............
  ssssrrsssrrssss
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  ...............`, {
  build: 'indic',
  me: [['ghorid', 7, 9], ['aibakGH', 9, 9]],
  foe: [['prithviGH', 7, 1, 2, 'guard'], ['govindGH', 7, 3, 2], ['elephant', 4, 3], ['elephant', 10, 3], ['cavalry', 2, 3], ['cavalry', 12, 3], ['cavalry', 6, 4], ['spear', 8, 3], ['spear', 6, 2], ['archer', 8, 1]],
  size: [7, 9], spots: [[6, 9], [8, 9], [5, 9], [10, 9], [4, 9], [6, 10], [8, 10], [7, 10], [11, 9]], choose: `khaljGH ${HIND} qiwamGH`,
  win: 'govindGH prithviGH',
  turns: [
    [1, [], N(null, '그는 활 쏘는 가벼운 기병을 만 명씩 네 갈래로 나누어, 사방에서 쏘고 달려들면 물러나고 또 쏘라고 일렀다.'), X('govindGH', '작년에는 한 놈이 오더니 이번엔 넷이구나. 코끼리를 돌려라! 앞줄을 벌리지 마라!'), G('내 팔이 낫는 데 한 해가 걸렸다. 이번엔 저 창이 닿을 데까지 다가가지 마. 말머리를 돌리며 쏴.')],
    [4, [come('cavalry-1', 'cavalry-2', 'elephant-1', 'elephant-2', 'govindGH')], W(null, '그는 밤새 불을 피워 두게 하고, 본대를 이끌고 어둠 속으로 멀리 돌아갔다고도 한다. 새벽에 뒤쪽에서 나타났다.'), X('prithviGH', '밥 먹을 틈을 주지 않는구나. 어느 쪽을 봐도 등이 되는구나.')],
    [7, [startle('chauhan'), weaken(0.86, 'prithviGH', 'govindGH')], F(null, '해가 기울 무렵 그는 쉬게 해 두었던 일만 이천 기병과 함께 나아갔다.'), X('aibakGH', '물 마신 말들이 이제 나옵니다. 하루 종일 저를 노려보던 말들입니다.')],
  ],
});
// 1194년. 찬드와르.
export const chandwar = fight('야무나의 흰 코끼리', 'gahadavala', `
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  srrsssssssssrrs
  sssssssssssssss`, {
  build: 'indic',
  me: [['ghorid', 7, 8], ['aibakGH', 9, 8]],
  foe: [['jaichandGH', 7, 1, 3, 'guard'], ['whiteElephantGH', 5, 2, 2], ['elephant', 9, 2, 1], ['elephant', 3, 3, 1], ['elephant', 11, 3, 1], ['cavalry', 1, 3], ['cavalry', 13, 3], ['spear', 6, 3], ['spear', 8, 3], ['archer', 7, 2]],
  size: [7, 9], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [4, 8], [6, 7], [8, 7], [7, 7], [11, 8]], choose: `khaljGH ${HIND}`,
  win: 'jaichandGH',
  turns: [
    [1, [], T(null, '바라나시의 왕 자이찬드가 모래알처럼 많은 군대로 나왔다. 북소리가 하늘에 닿았다.'), X('jaichandGH', '프리트비라지가 졌다는 날 우리 성에는 등불을 켰다. 그 등불에 비친 것이 내 차례였구나.'), G('저 흰 녀석은 뭐야? …아무도 때리지 마. 저건 눈이 달라. 우리를 구경하고 있어.')],
    [4, [come('cavalry-1', 'cavalry-2', 'elephant-2', 'elephant-3')], X('whiteElephantGH', '이 녀석은 아무에게도 절하지 않습니다. 임금님께도 안 합니다. 그래서 귀하답니다.')],
    [7, [startle('gahadavala'), weaken(0.86, 'jaichandGH', 'whiteElephantGH')], T(null, '높은 가마 위의 왕이 화살을 맞고 땅으로 떨어졌다.'), X('jaichandGH', '강이… 거꾸로 흐르는 것 같구나. 아니, 내가 누운 것이구나.')],
  ],
});
// 1196년. 탄키르.
export const thangir = fight('바야나의 바위산', 'chauhan', `
  mmm.........mmm
  mm...........mm
  m.............m
  mccccc.cc.ccccm
  ...............
  ....f.....f....
  ...............
  m.............m
  m.............m
  mm...........mm`, {
  name: '탄키르', build: 'indic',
  me: [['ghorid', 7, 8], ['tughrilGH', 9, 8]],
  foe: [['kumarpalGH', 7, 1, 3, 'guard'], ['thangirGH', 5, 2, 2], ['archer', 9, 2, 1], ['archer', 7, 2, 1], ['spear', 6, 4, 1], ['spear', 9, 4, 1], ['infantry', 7, 5], ['infantry', 4, 4], ['elephant', 11, 4]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 7], [8, 7], [7, 7]], choose: 'aibakGH karwahGH doctorGH mahoutGH khaljGH yildizGH kharnakGH kharmilGH guideGH',
  win: 'thangirGH kumarpalGH',
  turns: [
    [1, [], T(null, '1195~1196년(이슬람력 592년), 그들은 탄키르로 나아갔다. 쇠로 된 언덕 같은 그 요새 둘레에 온갖 빛깔의 천막이 섰다.'), X('kumarpalGH', '이 문을 연 임금은 아직 없다. 우리 할머니도 여기서 태어나 여기서 돌아가셨다.'), G('토그릴, 여기가 네 땅이 되면 뭐부터 할래? …우물? 너는 늘 우물이구나.')],
    [3, [come('spear-1', 'spear-2', 'elephant-1')], X('tughrilGH', '길이 멀면 장사꾼이 안 옵니다. 물이 있으면 옵니다. 문을 여는 것보다 그게 더 오래갑니다.')],
    [6, [startle('chauhan'), weaken(0.86, 'kumarpalGH', 'thangirGH')], T(null, '쿠마르팔은 자기 군대와 성을 자랑했으나, 마침내 목숨을 빌었다.'), X('kumarpalGH', '나라는 두고 가겠다. 걸어서 내려가게만 해 다오. 이 길을 걸어 본 적이 없구나.')],
  ],
});
