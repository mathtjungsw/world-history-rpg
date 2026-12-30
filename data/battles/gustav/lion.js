import { D, F, G, H, LAST, LION, MIST, O, S, X, come, fight, startle, weaken } from './kit.js';

// 1631~1632년. 브라이텐펠트의 들판에서 뤼첸의 안개까지

// 1631년 9월 7일. 초록 가지를 꽂은 군대.
export const breitenfeld = fight('브라이텐펠트', 'liga', `
  ..f........f..
  ..............
  ...m......m...
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  .....f..f.....
  ..............
  f............f`, {
  me: [['gustav', 9, 8], ['banerGA', 11, 8], ['hornGA', 3, 8]],
  foe: [['tillyGA', 6, 1, 5], ['pappenGA', 12, 3, 4], ['furstenGA', 2, 3, 3], ['wallonGA', 7, 2, 2], ['cavalry', 11, 3], ['cavalry', 13, 4], ['cavalry', 3, 3], ['spear', 5, 3], ['spear', 8, 3], ['musket', 6, 4], ['cannon', 5, 2, 0, 'hold'], ['cannon', 8, 1, 0, 'hold']],
  size: [8, 10], spots: [[4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [6, 8]], choose: LION,
  win: 'tillyGA', names: { cavalry: '검은 흉갑기병', spear: '틸리의 창병', musket: '틸리의 총병' },
  turns: [
    [1, [], F(null, '1631년 9월 7일, 라이프치히 북쪽의 마른 들판. 스웨덴 병사들은 투구와 모자에 초록 가지를 꽂았고, 왕은 잿빛 모자에 초록 깃을 달았다. 암호는 “하느님이 우리와 함께”였다.'), G('서쪽 바람에 먼지가 눈으로 들어온다. 저쪽 눈에도 들어가면 좋겠는데. 총병은 기병 사이에 서라. 떨어지지 마라!')],
    [3, [come('pappenGA', 'cavalry-1', 'cavalry-2', 'furstenGA', 'cavalry-3')], F(null, '파펜하임의 검은 기병이 왕의 오른쪽 날개에 일곱 번 달려들었다가 일곱 번 튕겨 나갔다. 왼쪽의 작센군은 무너져 달아났다.'), X('hornGA', '왼쪽이 텅 비었습니다! 괜찮습니다, 저희가 접어서 막겠습니다. 군대도 종이처럼 접힙니다!')],
    [6, [weaken(0.84, 'tillyGA', 'pappenGA'), startle('liga')], D(null, '왕은 언덕으로 돌격해 틸리의 대포를 빼앗고 그 대포로 틸리의 군사를 쏘았다. 늙은 왈론 병사들은 다리를 다치면 무릎으로 서서 싸우며 틸리를 지켜 달아나게 했다.'), X('wallonGA', '무릎은 아직 멀쩡하다! 장군님 곁을 비우지 마라!')],
  ],
});

// 1631년 10월. 강 건너 벼랑 위의 성.
export const wurzburg = fight('마리엔베르크의 새벽', 'liga', `
  mm.ccccccc.mm
  m..c.....c..m
  m..cc...cc..m
  mm..cc.cc..mm
  mmf...c...fmm
  mm.f.....f.mm
  mrrrr...rrrrr
  rrrrrr.rrrrrr
  .............
  .cc.c...c.cc.
  .............`, {
  me: [['gustav', 6, 9], ['lillieGA', 5, 8]],
  foe: [['kellerGA', 6, 1, 5], ['musket', 4, 3, 0, 'guard'], ['musket', 8, 3, 0, 'guard'], ['spear', 6, 4], ['spear', 5, 2], ['infantry', 7, 2], ['cannon', 5, 1, 0, 'hold'], ['cannon', 7, 1, 0, 'hold'], ['musket', 6, 5]],
  size: [6, 8], spots: [[4, 8], [6, 8], [7, 8], [8, 8], [5, 10], [6, 10], [7, 10]], choose: LION,
  win: 'kellerGA', name: '뷔르츠부르크', names: { spear: '수비대 창병', musket: '수비대 총병' },
  turns: [
    [1, [], H(null, '1631년 10월, 마인강 가의 뷔르츠부르크. 도시는 문을 열었지만 강 건너 벼랑 위의 마리엔베르크 성은 버텼다. 끊긴 다리에는 널판 하나가 걸려 있었다.'), G('한 번에 한 사람씩 건너라. 아래는 보지 마라. 위도 보지 마라, 총을 쏘니까. …그냥 빨리 뛰어라.')],
    [3, [weaken(0.92, 'spear-1')], F(null, '새벽에 악셀 릴리에의 연대와 스코틀랜드 병사들이 바깥 보루를 빼앗고, 달아나는 사람들을 뒤쫓아 들린 다리까지 올라갔다.'), X('lillieGA', '문에 화약통을 걸었습니다! 모두 귀를 막으십시오! 폐하도요!')],
    [6, [weaken(0.84, 'kellerGA'), startle('liga')], F(null, '병사들은 “마그데부르크의 자비다!”라고 외치며 항복하는 수비대를 많이 죽였다. 토르스텐손이 끼어들어 사령관 켈러의 목숨을 구했다.')],
  ],
});

// 1631년 12월. 작은 배 세 척과 삼백 명.
export const oppenheim = fight('오펜하임, 라인강을 건너다', 'tercio', `
  ..ccc...f....
  ..c.cc....f..
  ..cc.c..f....
  ....c........
  .f......f..f.
  .............
  rrrrr..rrrrrr
  rrrrr..rrrrrr
  .............
  ..f...f...c..
  .............`, {
  me: [['gustav', 6, 8], ['nilsGA', 5, 5]],
  foe: [['silvaGA', 3, 1, 5], ['cavalry', 7, 3], ['cavalry', 10, 3], ['cavalry', 9, 2], ['spear', 4, 3], ['spear', 6, 3], ['musket', 5, 2, 0, 'guard'], ['musket', 3, 3, 0, 'guard'], ['cannon', 4, 1, 0, 'hold'], ['cavalry', 11, 4]],
  size: [6, 8], spots: [[6, 5], [7, 5], [5, 8], [7, 8], [8, 8], [5, 9], [7, 9]], choose: LION,
  win: 'silvaGA', names: { spear: '에스파냐 창병', musket: '에스파냐 총병' },
  turns: [
    [1, [], F(null, '1631년 12월, 왕은 작은 배로 라인강을 몰래 건너 살피다가 에스파냐 순찰대에 붙잡힐 뻔했다. 그날 밤 삼백 명이 배를 타고 먼저 건너갔다.'), G('라인강은 처음이라 어제 인사하러 갔다가 쫓겨 왔다. 오늘은 친구를 많이 데려왔다고 전해라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], S(null, '에스파냐 기병이 거듭 달려들었지만 먼저 건넌 삼백 명은 강가를 내주지 않았다.'), X('nilsGA', '폐하, 배가 돌아오는 데 반 시간 걸립니다. 반 시간은… 길군요! 창 세워라!')],
    [6, [weaken(0.84, 'silvaGA'), startle('tercio')], X('nilsGA', '마지막 배가 밀려옵니다! 강 쪽은 우리 차지입니다. 고개를 들지 마십시오. 언덕 위 성에서 여기를 보고 있습니다!')],
  ],
});

// 1632년 4월 5일. 연기 속의 배다리.
export const lech = fight('레흐강의 배다리', 'liga', `
  ff.f...f.f.ff
  f..c.c.c.c..f
  ..ff.....ff..
  .f...c.c...f.
  .............
  rrrr.....rrrr
  rrrrrr.rrrrrr
  rrrrr...rrrrr
  .............
  .c..c.c..c...
  .............`, {
  me: [['gustav', 6, 9], ['torstenGA', 5, 8]],
  foe: [['tillyGA', 6, 2, 5], ['aldrinGA', 9, 2, 4], ['maxGA', 6, 0, 4, 'guard'], ['cavalry', 3, 2], ['cavalry', 10, 4], ['musket', 4, 4], ['musket', 8, 4], ['spear', 5, 3], ['spear', 7, 3], ['cannon', 4, 3, 0, 'hold'], ['cannon', 8, 3, 0, 'hold']],
  size: [7, 9], spots: [[4, 8], [6, 8], [7, 8], [8, 8], [5, 10], [6, 10], [7, 10], [7, 9]], choose: LION,
  win: 'tillyGA', names: { cavalry: '바이에른 기병', spear: '바이에른 창병', musket: '바이에른 총병' },
  turns: [
    [1, [], F(null, '1632년 4월 5일, 불어난 레흐강. 장군들은 건너지 말자고 했다. 왕은 바다도 건너고 큰 강들도 건넜는데 이 개울에 멈추겠느냐고 물었다.'), H(null, '강가의 대포 일흔두 문이 쉬지 않고 쏘았다. 젖은 짚과 나무를 태운 연기가 강을 덮었다.'), G('연기가 맵지? 저쪽은 더 맵다. 핀란드 사람 삼백 명, 다리 놓으러 가라. 한 사람에 열 달러다!')],
    [3, [], X('torstenGA', '저기 숲속의 나무들이 꺾입니다. 틸리가 나무 뒤에 숨은 게 아니라, 나무가 틸리 뒤에 숨어야겠습니다!')],
    [5, [weaken(0.84, 'tillyGA', 'aldrinGA'), startle('liga')], F(null, '포탄이 틸리의 허벅지를 부수었고 알드링겐도 머리를 다쳤다. 밤에 막시밀리안은 군사를 거두어 떠났다. 왕은 그 진영을 보고, 자기라면 떠나지 않았을 것이라고 말했다.')],
  ],
});

// 1632년 7월 말. 수레 천 대를 태우고 돌아오는 새벽.
export const freystadt = fight('프라이슈타트에서 돌아오는 길', 'ferdinand', `
  ff....f....ff.
  f....cc.....f.
  ..............
  ..f..f..f..f..
  ff..........ff
  .f..........f.
  ..............
  ...f......f...
  ..............
  f...........f.
  .....f..f.....`, {
  me: [['gustav', 6, 8], ['taupadelGA', 8, 8]],
  foe: [['sparreGA', 6, 2, 5], ['croatGA', 2, 5, 3], ['cavalry', 4, 2], ['cavalry', 8, 2], ['cavalry', 10, 2], ['horsearcher', 11, 5], ['musket', 5, 4, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['spear', 7, 3], ['horsearcher', 1, 6]],
  size: [6, 8], spots: [[5, 8], [7, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: LAST,
  win: 'sparreGA', names: { cavalry: '황제군 흉갑기병', horsearcher: '크로아티아 기병' },
  turns: [
    [1, [], O(null, '1632년 여름, 뉘른베르크. 타우파델이 용기병을 이끌고 밤에 프라이슈타트로 가서 발렌슈타인의 군량 수레 천 대를 불태우고 소 천 마리를 몰고 왔다. 왕은 돌아오는 길을 지키러 나갔다가 슈파레의 군대와 마주쳤다.'), X('taupadelGA', '폐하, 소가 걸음이 느려서 늦었습니다. 소한테는 전쟁이라고 말했는데 듣질 않습니다.')],
    [3, [come('croatGA', 'horsearcher-1', 'horsearcher-2', 'cavalry-1')], O(null, '왕의 군사는 슈파레의 절반쯤이었다.'), G('소는 뒤로 보내라! 오늘 저녁거리다, 한 마리도 넘겨주지 마라!')],
    [6, [weaken(0.84, 'sparreGA', 'croatGA'), startle('ferdinand')], H(null, '슈파레는 붙잡혔다. 왕은 이 싸움에 나간 장교들에게 금메달을 하나씩 주었다.'), G('슈파레 님, 또 만났군. 나를 그렇게 좋아하시니 곁을 못 떠나시는 모양이오.')],
  ],
});

// 1632년 8월 24일. 이기지 못한 언덕.
export const alteveste = fight('알테 페스테의 언덕', 'ferdinand', `
  mm.ccccccc.mmm
  m..c.....c...m
  mf.cc.c.cc.f.m
  m.ff.....ff.mm
  mm..f...f..mmm
  mmf.......f.mm
  m...cc.cc....m
  ..............
  f...........f.
  ..............
  rrrr.....rrrrr`, {
  me: [['gustav', 6, 7], ['bernardGA', 9, 7]],
  foe: [['wallensteinGA', 6, 1, 4], ['aldrinGA', 4, 2, 3], ['musket', 5, 3], ['musket', 7, 3], ['musket', 3, 4], ['spear', 6, 3], ['spear', 8, 4], ['cavalry', 10, 4], ['cavalry', 2, 5], ['cannon', 5, 1, 0, 'hold'], ['cannon', 8, 1, 0, 'hold']],
  size: [7, 9], spots: [[4, 7], [5, 7], [7, 7], [8, 7], [5, 8], [6, 8], [7, 8], [8, 8]], choose: LAST,
  win: { hold: 8 },
  turns: [
    [1, [], D(null, '1632년 8월 24일. 두 달을 굶주린 끝에 왕은 발렌슈타인의 진영에서 가장 높은 곳, 옛 성터 언덕을 공격했다. 비탈이 가팔라 대포를 끌어 올릴 수 없었다.'), G('대포가 못 올라가면 우리가 대포다. 간다!')],
    [3, [come('musket-1', 'musket-2', 'spear-1')], F(null, '연대가 차례로 올라갔다가 차례로 밀려 내려왔다. 싸움은 열두 시간 이어졌다. 포탄 하나는 왕의 장화 밑창을 쓸고 갔다.'), X('bernardGA', '폐하, 장화 바닥이 없어졌습니다. …바닥이 없는데 왜 앞으로 가십니까!')],
    [6, [come('wallensteinGA', 'aldrinGA', 'cavalry-1'), weaken(0.86, 'wallensteinGA')], F(null, '밤이 되고 비가 내렸다. 바네르는 다치고 토르스텐손은 붙잡혔다. 언덕은 넘지 못했지만, 발렌슈타인도 내려와 뒤쫓지는 않았다.')],
  ],
});

// 1632년 11월 6일. 안개 낀 마지막 들판.
export const lutzen = fight('뤼첸의 안개', 'ferdinand', `
  ccc..........f
  c.c..m...m....
  .cc...........
  ..............
  .r.rr.rr.rr.r.
  ..............
  ..............
  ....f....f....
  ..............
  f............f
  ..............`, {
  me: [['gustav', 9, 8], ['bernardGA', 4, 8]],
  foe: [['wallensteinGA', 5, 2, 5], ['piccoGA', 10, 3, 3], ['colloGA', 3, 2, 3], ['holkGA', 11, 2, 2], ['isolaniGA', 13, 3, 2], ['pappenGA', 1, 5, 4], ['musket', 5, 4], ['musket', 8, 4], ['spear', 6, 3], ['spear', 8, 2], ['cavalry', 9, 3], ['cannon', 4, 1, 0, 'hold'], ['cannon', 8, 1, 0, 'hold']],
  size: [7, 9], spots: [[5, 8], [6, 8], [7, 8], [8, 8], [10, 8], [6, 9], [7, 9], [8, 9]], choose: MIST,
  theme: 'fog', win: 'wallensteinGA',
  turns: [
    [1, [], D(null, '1632년 11월 6일, 뤼첸. 짙은 안개가 열한 시까지 걷히지 않았다. 군대는 북과 나팔에 맞추어 찬송을 불렀다. 왕은 아무것도 먹지 않았고, 갑옷도 입지 않았다. 어깨의 옛 총알이 아팠기 때문이다.'), G('하느님이 내 갑옷이다. …자, 가자. 저 도랑만 넘으면 된다.')],
    [3, [come('piccoGA', 'cavalry-1', 'isolaniGA')], D(null, '왕은 핀란드 기병 앞에서 검은 갑옷의 황제군 기병을 가리켰다. “저 검은 놈들을 쳐라. 저들이 우리를 해칠 것이다.”')],
    [5, [come('pappenGA')], F(null, '한낮에 파펜하임이 기병을 이끌고 달려왔다가 총에 맞아 쓰러졌다. 그가 품에 넣고 있던 발렌슈타인의 명령서에는 핏자국이 남았다.'), X('pappenGA', '왕은 어디 있나? 어느 쪽 날개냐! …오늘은 꼭 만나야겠다!')],
    [7, [weaken(0.82, 'wallensteinGA', 'colloGA'), startle('ferdinand')], F(null, '안개가 다시 내려왔다. 가운데가 밀린다는 말을 들은 왕은 스몰란드 기병의 앞에 서서 달렸다. 말이 빨라 왕은 자꾸 앞서 나갔다.')],
  ],
});
