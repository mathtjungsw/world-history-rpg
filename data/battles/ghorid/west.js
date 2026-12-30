import { D, G, LAST, N, T, WEST, X, come, fight, startle, weaken } from './kit.js';
// 1201~1206년. 니샤푸르에서 아무다리야, 젤룸강까지
// 1201년. 샤디야흐.
export const shadyakh = fight('무너진 탑', 'khwarezm', `
  ...............
  .f...........f.
  ...............
  cccc.cc.cc.cccc
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  me: [['ghorid', 7, 8], ['ghiyathGH', 9, 8]],
  foe: [['alishahGH', 7, 1, 3, 'guard'], ['surtashGH', 10, 2, 2], ['archer', 5, 2, 1], ['archer', 8, 2, 1], ['spear', 4, 4, 1], ['spear', 10, 4, 1], ['infantry', 7, 4], ['cavalry', 12, 5], ['cavalry', 2, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 9], [8, 9], [7, 9]], choose: `tulakiGH kharnakGH ${WEST}`,
  win: 'surtashGH alishahGH',
  turns: [
    [1, [], N(null, '호라즘의 테키시가 죽자 두 형제는 코끼리 아흔 마리와 함께 호라산으로 나아가 니샤푸르의 샤디야흐를 에워쌌다.'), X('alishahGH', '이라크에서 어제 돌아왔다. 짐도 안 풀었는데 손님이 코끼리 아흔 마리라니.'), G('형, 저 탑에 사람들이 잔뜩 올라가 있어. 우리 구경하나 봐. …손 흔들어 줄까?')],
    [3, [come('spear-1', 'spear-2', 'surtashGH')], X('ghiyathGH', '저기서 저기까지. 저 두 탑 사이가 약해 보이는구나.'), X('surtashGH', '왜 채찍으로 여기를 가리키는 거지? 내 얼굴에 뭐가 묻었나?')],
    [5, [startle('khwarezm'), weaken(0.84, 'alishahGH', 'surtashGH')], D(null, '왕이 채찍으로 가리키던 바로 그 순간, 탑과 성벽이 와르르 무너졌다. 다른 책은 구경꾼이 너무 많이 올라가서 무너졌다고 적었다.'), X('alishahGH', '그러게 다 올라가지 말라고 했잖느냐!')],
  ],
});
// 1201년. 쿠히스탄.
export const quhistan = fight('주나바드의 산성', 'nizari', `
  mmm.........mmm
  mm...........mm
  m.............m
  mcccc.cccc.cccm
  ...............
  ....f......f...
  ...............
  m.............m
  m.............m
  mm...........mm`, {
  me: [['ghorid', 7, 8], ['tulakiGH', 5, 8]],
  foe: [['muhtashamGH', 7, 1, 3, 'guard'], ['fidaiGH', 10, 2, 2], ['archer', 5, 2, 1], ['archer', 8, 2, 1], ['spear', 5, 4, 1], ['spear', 10, 4, 1], ['infantry', 7, 5], ['infantry', 8, 4], ['archer', 7, 2]],
  size: [6, 8], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [6, 7], [8, 7], [7, 7]], choose: `kharnakGH ${WEST}`,
  win: 'fidaiGH muhtashamGH',
  turns: [
    [1, [], D(null, '니샤푸르를 얻은 뒤 형은 헤라트로 돌아가고, 무이즈 웃딘은 쿠히스탄으로 가서 이스마일파의 성들을 쳤다.'), X('muhtashamGH', '우리 산에는 금도 비단도 없습니다. 책과 우물뿐이지요. 어느 쪽이 무서워 오셨습니까?'), G('책이겠지. 물은 우리도 마셔. …카디님, 저 사람들이랑 우리랑 뭐가 그렇게 달라요?')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'fidaiGH')], X('tulakiGH', '…말로 하면 사흘이 걸리오. 싸움으로 하면 하루지. 나는 사흘 쪽이 옳다고 늘 말해 왔소만.')],
    [6, [startle('nizari'), weaken(0.86, 'muhtashamGH', 'fidaiGH')], X('fidaiGH', '오늘은 물러난다. 우리는 급하지 않다. 우리는 언제나 급하지 않았다.')],
  ],
});
// 1204년. 카라수.
export const karasu = fight('구르간지의 검은 물', 'khwarezm', `
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  ssrrsssssssrrss
  ssrrsssssssrrss
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  me: [['ghorid', 7, 8]],
  foe: [['khwarazmGH', 7, 0, 3, 'guard'], ['gateCanalGH', 10, 2, 2], ['spear', 3, 3, 1], ['spear', 11, 3, 1], ['cavalry', 5, 3, 1], ['cavalry', 9, 3, 1], ['horsearcher', 7, 3], ['infantry', 6, 2], ['archer', 8, 2], ['archer', 4, 2]],
  size: [7, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [4, 8], [10, 8], [6, 9], [8, 9], [7, 9]], choose: WEST,
  win: 'gateCanalGH khwarazmGH',
  turns: [
    [1, [], N(null, '1204년(이슬람력 601년), 그는 호라즘으로 군대를 이끌고 갔다. 호라즘 사람들은 도성 동쪽의 검은 물, 카라수 물길을 사이에 두고 고르 군대와 싸웠다.'), X('khwarazmGH', '사막을 가로질러 어제 돌아왔다. 도성 사람들은 벌써 빵 굽는 삽을 들고 나와 있더구나.'), G('코끼리가 물을 다 마셔 버릴 거라더니, 물이 이렇게 넓잖아. …여울을 찾아. 오래 못 있어. 풀이 없어.')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1', 'gateCanalGH')], X('gateCanalGH', '이 물길은 우리 할아버지들이 삽으로 판 거요! 남의 말 먹이라고 판 게 아니오!')],
    [7, [startle('khwarezm'), weaken(0.86, 'khwarazmGH', 'gateCanalGH')], X('khwarazmGH', '사마르칸트의 우스만이 온다. 카라키타이도 온다. 조금만, 조금만 더 이 물을 붙들어라.')],
  ],
});
// 1204년. 하자르아스프.
export const hazarasp = fight('천 마리 말의 고을', 'khwarezm', `
  ...............
  ..f.........f..
  ...............
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  sssssssssssssss
  sssssssssssssss`, {
  theme: 'sand',
  me: [['ghorid', 7, 7]],
  foe: [['khwarazmGH', 7, 1, 3], ['hornGH', 10, 2, 2], ['cavalry', 3, 2, 1], ['cavalry', 11, 2, 1], ['cavalry', 12, 3, 1], ['horsearcher', 5, 2, 1], ['horsearcher', 9, 2, 1], ['spear', 7, 3], ['spear', 6, 2], ['archer', 8, 1]],
  size: [7, 8], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [4, 7], [10, 7], [6, 8], [8, 8], [7, 8]], choose: WEST,
  win: { hold: 8 },
  turns: [
    [1, [], D(null, '구원군이 온다는 소식에 그는 밤사이 무거운 짐을 모두 태우고 강을 따라 물러났다. 이튿날 새벽부터 호라즘 군대가 뒤쫓았고, 하자르아스프에서 고르 군대가 돌아서서 진을 쳤다.'), X('khwarazmGH', '어젯밤 하늘이 붉더니 짐을 태운 것이었구나. 몸이 가벼워진 군대는 빨리 쫓아야 한다.'), G('등을 보이고 뛰면 다 죽어. 돌아서. 수레가 앞 언덕을 넘을 때까지만 서 있자.')],
    [3, [come('cavalry-2', 'cavalry-3', 'hornGH')], D(null, '래버티가 주석에 옮긴 기록에서는 호라즘군이 고르군의 오른쪽을 덮쳤다.'), X('hornGH', '오른쪽이 얇다! 내 나팔 소리만 따라와라! …아니, 너무 붙지는 말고!')],
    [6, [come('cavalry-1', 'horsearcher-1', 'horsearcher-2', 'spear-1', 'khwarazmGH')], X('ghorid', '…세어 봐. 몇 명 남았어? 아니다, 세지 마. 걸을 수 있는 사람만 불러.')],
  ],
});
// 1204년. 안드후드.
export const andkhud = fight('고슴도치가 된 양산', 'khitan', `
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  ...............
  ...............
  ...f.......f...
  ...............
  cccc.ccccc.cccc
  ...............`, {
  theme: 'sand',
  me: [['ghorid', 7, 5], ['ayyahGH', 6, 5]],
  foe: [['tayangguGH', 7, 1, 3], ['uthmanGH', 10, 2, 2, 'guard'], ['horsearcher', 3, 2, 1], ['horsearcher', 11, 2, 1], ['horsearcher', 1, 5, 1], ['horsearcher', 13, 5, 1], ['cavalry', 5, 2, 1], ['cavalry', 9, 2, 1], ['spear', 4, 8], ['spear', 10, 8]],
  size: [5, 7], spots: [[8, 5], [7, 6], [6, 6], [8, 6], [5, 5], [9, 5], [7, 4]], choose: 'qubachaGH karwahGH doctorGH mahoutGH khaljGH yildizGH guideGH',
  win: { reach: [[4, 9], [10, 9], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10]], to: '안드후드 성' },
  turns: [
    [1, [], N(null, '밤사이 하르밀이 오천 기병과 함께 떠났다. 말이 여윈 부대도 거의 다 떠났다. 아침에 남은 것은 가운데의 얼마 안 되는 기병과 그의 노예들뿐이었다.'), X('tayangguGH', '마흔다섯 번 싸워 마흔다섯 번 이겼소. 마흔여섯 번째가 이렇게 적은 사람일 줄은 몰랐구려.'), G('어제 하르밀한테 큰소리쳤거든. 몇 해를 이런 싸움만 기다렸다고. …그러니까 나는 여기 서 있어야지.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], N(null, '사람이 적으니 물러나야 한다고 노예들이 말렸다. 그는 자리를 지켰다. 화살이 꽂힌 왕의 양산은 고슴도치 같았다.'), X('ayyahGH', '폐하! 양산이 무거워서 제가 더는 못 들겠습니다! 이거 다 화살 무게입니다!')],
    [5, [weaken(0.9, 'spear-1', 'spear-2')], N(null, '아이야 자키라는 튀르크 노예가 다가와 왕의 말고삐를 움켜잡았다. 그리고 안드후드의 요새 쪽으로 끌고 갔다.'), X('ayyahGH', '벌은 나중에 받겠습니다! 고삐는 못 놓습니다!')],
  ],
});
// 1205~1206년 겨울. 젤룸강.
export const jhelum = fight('젤룸의 코카르', 'khokhar', `
  ff...........ff
  f....f...f....f
  ...............
  ...............
  ssrrsssssssrrss
  ssrrsssssssrrss
  ...............
  f.............f
  ...............
  ...............
  f.............f`, {
  me: [['ghorid', 7, 8], ['aibakGH', 9, 8]],
  foe: [['bakanGH', 7, 1, 3, 'guard'], ['sarkaGH', 10, 2, 3], ['infantry', 3, 3, 1], ['infantry', 11, 3, 1], ['infantry', 7, 3, 1], ['spear', 5, 3, 1], ['spear', 9, 3, 1], ['archer', 6, 2, 1], ['archer', 8, 2, 1], ['cavalry', 1, 3, 1]],
  size: [7, 9], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [4, 8], [6, 9], [8, 9], [7, 9], [11, 8]], choose: LAST,
  win: 'sarkaGH bakanGH',
  turns: [
    [1, [], T(null, '그가 죽었다는 소문이 돌자 코카르의 우두머리 바칸과 사르카가 일어나 젤룸과 소드라 사이의 길을 막았다. 겨울이 시작될 때 그가 왔고, 아이바크가 델리에서 와 합쳤다.'), X('bakanGH', '죽었다고 들었는데. 죽은 사람치고는 말을 잘 타는군.'), G('나도 그 소문 들었어. 장례가 꽤 컸다며? …아이바크, 말리지 마. 직접 보여 줘야 끝나는 소문이야.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1', 'sarkaGH')], X('sarkaGH', '세금 받으러 온 놈마다 우리 할아버지 이름을 틀리게 부르더라! 네놈은 알고 왔느냐!')],
    [6, [startle('khokhar'), weaken(0.86, 'bakanGH', 'sarkaGH')], T(null, '아이바크는 왕이 몸을 드러내지 말고 자신에게 맡기라고 했다. 그는 듣지 않았다.'), X('aibakGH', '강 건너 네 마리 범도 잡고 왔습니다. 그런데 폐하가 제일 말을 안 들으십니다.')],
  ],
});
// 1206년. 주드산.
export const jud = fight('소금산의 요새', 'khokhar', `
  mmm.........mmm
  mm...........mm
  m.............m
  mcccc.ccc.ccccm
  m.............m
  ...f.......f...
  ...............
  m.............m
  m.............m
  mm...........mm`, {
  name: '주드산',
  me: [['ghorid', 7, 8], ['aibakGH', 9, 8]],
  foe: [['raisalGH', 7, 1, 3, 'guard'], ['khokharSonGH', 5, 2, 3], ['archer', 9, 2, 1], ['archer', 7, 2, 1], ['spear', 5, 4, 1], ['spear', 9, 4, 1], ['infantry', 7, 5, 1], ['infantry', 4, 4, 1], ['cavalry', 11, 5, 1]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 7], [8, 7], [7, 7]], choose: LAST,
  win: 'khokharSonGH raisalGH',
  turns: [
    [1, [], T(null, '이튿날 그는 주드산으로 나아갔다. 달아난 코카르 라이의 아들이 산 위의 요새에 들어가 있었다.'), X('khokharSonGH', '어제 강에서 형제들을 잃었다. 말 한 마리로 여기까지 왔다. 더 갈 산은 없다.'), G('…저 녀석 목소리가 어리네. 문이 열리면 창부터 내려. 어제로 충분했어.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('raisalGH', '소금은 가져가도 좋다. 산은 두고 가라. 너희가 가져가 봐야 녹지도 않는다.')],
    [6, [startle('khokhar'), weaken(0.86, 'raisalGH', 'khokharSonGH')], T(null, '주드산의 라이가 브라만의 옷을 입고 나와 땅에 입을 맞추었다. 왕은 그를 용서했다.'), X('raisalGH', '이 옷을 입은 사람은 해치지 않는다고 들었소. 할머니 옷장에서 급히 꺼냈소만.')],
  ],
});
