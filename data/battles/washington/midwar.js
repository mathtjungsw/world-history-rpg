import { F, G, I, X, fight, sail, startle, weaken } from './kit.js';

// 1779년. 큰 싸움이 뜸한 해. 서쪽 숲과 바다와 강가의 요새에서 싸움이 이어졌다.

// 1779년 2월 23일. 빈센스. 조지 로저스 클라크
export const vincennes = fight('물에 잠긴 들을 건너 빈센스', 'crown', `
  rr...r....f...
  r.....rr......
  .....rr..cccc.
  .f....r..c..c.
  .........c..c.
  .....r......c.
  .f..rr...cccc.
  r...rr........
  rr...r....f...`, {
  theme: 'snow', bonus: 7, ours: '켄터키·일리노이 자원병',
  me: [['clarkG', 2, 4]],
  foe: [['hamiltonH', 11, 4, 3, 'hold'], ['musket', 9, 3, 0, 'hold'], ['musket', 9, 5, 0, 'guard'], ['infantry', 8, 4], ['musket', 10, 3, 0, 'hold'], ['infantry', 10, 5, 0, 'guard'], ['musket', 8, 7]],
  size: [5, 6], spots: [[2, 3], [2, 5], [3, 4], [1, 4], [3, 3]], choose: 'thacher lewisA mclane poor dearborn stark reed willett',
  win: 'hamiltonH',
  turns: [
    [1, [], F(null, '1779년 2월. 스물여섯의 클라크가 130명을 이끌고 물에 잠긴 들을 열엿새 동안 걸었다. 해밀턴은 한겨울에 이 길로 올 사람이 있으리라고는 생각하지 못했다.'), G('clarkG')('마을 사람들은 우리 편이다. 성벽 구멍마다 소총을 겨누고, 머리를 내밀면 쏴라. 저들이 잠들지 못하게 하자.')],
    [4, [startle('crown')], F(null, '마을은 곧바로 항복했고 사람들이 나서서 요새 치는 일을 도왔다. 스무 시간 동안 총소리가 이어졌다.')],
    [6, [], F(null, '해밀턴이 항복했다. 오대호 남쪽의 넓은 땅이 이 일로 아메리카의 것이 되었다. 그러나 그 땅에는 이미 오래 살아온 사람들이 있었다.')],
  ],
});

// 1779년 2월 14일. 케틀크리크. 앤드루 피켄스
export const kettleCreek = fight('케틀 개울의 이웃', 'loyalist', `
  f..rr.....f.
  ...rr.......
  .f..rr...f..
  .....r......
  f......mm...
  .....r.mm.f.
  .f..rr......
  ...rr.......
  f..rr.....f.`, {
  ours: '사우스캐롤라이나·조지아 민병', name: '왕당파',
  me: [['pickens', 2, 4]],
  foe: [['boydJ', 9, 3, 3], ['infantry', 8, 2], ['infantry', 9, 5], ['musket', 7, 3], ['musket', 8, 6], ['infantry', 10, 4], ['cavalry', 10, 6]],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 4], [3, 4], [1, 5]], choose: 'thacher marion thomson sumter lincolnB sevier shelby moultrie',
  win: 'rout',
  turns: [
    [1, [], F(null, '1779년 2월. 영국군이 조지아를 차지하자 산골의 왕당파가 떼 지어 합류하러 나섰다. 피켄스가 길을 막았다. 양쪽 모두 이웃 마을 사람들이었다.'), G('pickens')('개울을 건너느라 줄이 흩어져 있소. 소를 잡고 아침을 먹는 지금이 때요.')],
    [4, [weaken(0.88, 'boydJ')], X('boydJ', '물러서지 마라! 국왕의 군대가 하루 거리에 있다!')],
    [6, [], F(null, '절반이 잡혔다. 그 가운데 다섯이 반역죄로 목매달렸다. 그러자 저쪽도 포로를 매달았다. 남쪽의 전쟁은 이때부터 이웃끼리의 앙갚음이 되어 갔다.')],
  ],
});

// 1779년 7월 16일 한밤. 스토니포인트. 앤서니 웨인
export const stonyPoint = fight('스토니포인트의 소리 없는 밤', 'crown', `
  sssssssssss
  ssss...ssss
  sss.ccc.sss
  sss.c.c.sss
  ss..c.c..ss
  ss........s
  sf.......fs
  ss..ff...ss
  s.........s
  s...ss....s
  ....ss.....
  f..ssss...f`, {
  theme: 'night', bonus: 8,
  me: [['wayne', 2, 9], ['fleury', 8, 8]],
  foe: [['johnsonH', 5, 3, 4, 'hold'], ['musket', 4, 6, 0, 'guard'], ['musket', 6, 6, 0, 'guard'], ['cannon', 5, 4, 0, 'hold'], ['infantry', 3, 5, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['infantry', 5, 5, 0, 'guard']],
  size: [6, 7], spots: [[2, 8], [3, 9], [7, 9], [8, 9], [3, 10], [7, 8]], choose: 'thacher muhlenberg angell hamiltonA leeH poor steuben mclane greeneC',
  win: 'johnsonH',
  turns: [
    [1, [], I(null, '1779년 7월 15일 밤. 허드슨강으로 내민 바위 위의 요새. 요새에 과일을 팔러 드나들던 이웃의 흑인이 길을 안내했다. 그가 보초에게 암호를 말하는 사이 농부로 꾸민 두 사람이 입을 막았다.'), G('wayne')('총알을 재지 마라. 파올리의 밤처럼 총검만 쓴다. 다만 항복하는 자는 살려 준다. 우리는 그들과 다르다.')],
    [3, [startle('crown')], I(null, '북이 울리고 포도탄이 쏟아졌다. 맨 앞에서 나무 울타리를 치우던 스물두 명 가운데 열일곱이 쓰러졌다.')],
    [5, [], I('fleury', '요새는 우리 것이다!'), I(null, '플뢰리가 맨 먼저 들어가 영국 깃발을 내렸다. 총 한 방 쏘지 않고 5백 5십여 명을 사로잡았다.')],
  ],
});

// 1779년 8월 19일 새벽. 폴러스훅. 헨리 리
export const paulusHook = fight('뉴욕 코앞의 폴러스훅', 'crown', `
  ssssssssssss
  ssss....ssss
  ....r.cc..ss
  ....r.c...ss
  ..........ss
  ....r.c...ss
  ....r.cc..ss
  ssss....ssss
  ssssssssssss`, {
  theme: 'night', bonus: 7,
  me: [['leeH', 1, 4], ['mclane', 1, 3]],
  foe: [['sutherland', 9, 4, 3, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 7, 1, 0, 'guard'], ['cannon', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 5]], choose: 'thacher fleury poor laurens angell hamiltonA weedon stirling',
  win: 'sutherland',
  turns: [
    [1, [], I(null, '1779년 8월 19일 새벽. 리가 3백 명으로 뉴욕 바로 건너편 모래 곶의 요새를 노렸다. 보초는 낮에 먹을 것을 구하러 나간 자기편이 돌아오는 줄 알았다.'), G('leeH')('뉴욕의 대포가 닿는 곳입니다. 들어가서, 치고, 해 뜨기 전에 나옵니다. 욕심내지 맙시다.')],
    [3, [startle('crown')], I(null, '잠이 덜 깬 요새가 넘어왔다. 서덜랜드와 헤센군 예순 명만 작은 통나무집에 들어가 마구 쏘아 댔다.')],
    [5, [], I(null, '백쉰아홉 명을 데리고 물러났다. 잃은 사람은 둘뿐이었다. 뉴욕에서 뒤늦게 대포가 울렸다.')],
  ],
});

// 1779년 8월 29일. 뉴타운. 존 설리번
export const newtown = fight('뉴타운의 옥수수밭', 'nations', `
  mmmfff...f..mm
  mm...f.....fmm
  m...........fm
  ...f....f....f
  ......rr......
  .....rr...f...
  ...rrr........
  .rrr......f..f
  rr...f.......f`, {
  bonus: 8, name: '하우데노사우니·왕당파', names: { infantry: '하우데노사우니 전사', musket: '왕당파 총병' },
  me: [['sullivan', 1, 4], ['clintonJ', 2, 3]],
  foe: [['brant', 10, 2, 3], ['sayenqueraghta', 11, 4, 2], ['butlerJ', 11, 6, 2], ['infantry', 8, 2], ['infantry', 9, 3], ['infantry', 9, 5], ['musket', 9, 6], ['infantry', 12, 3]],
  size: [6, 7], spots: [[2, 4], [1, 3], [3, 4], [2, 5], [3, 2]], choose: 'thacher poor hand maxwell dearborn proctor gansevoort daytonE willett',
  win: 'rout',
  turns: [
    [1, [], I(null, '1779년 8월 29일. 지난해 와이오밍과 체리밸리에서 마을이 불타고 많은 이가 죽었다. 워싱턴은 설리번에게 5천 명을 주어 여섯 부족의 땅으로 보냈다. 마을을 쳐서 이기는 데 그치지 말고 완전히 부수라는 명령이었다.'), G('brant')('저들은 우리의 네 배에 가깝다. 이 능선에서 하루라도 늦추면 여자와 아이들이 피할 수 있다.')],
    [4, [], X('sayenqueraghta', '우리는 남의 땅에 온 것이 아니오. 저 옥수수는 우리 할머니들이 심은 것이오.')],
    [6, [], I(null, '싸움은 쉽게 끝났다. 그 뒤가 더 참혹했다. 군사들은 빈집을 태우고 옥수수를 베고 과일나무를 찍어 넘겼다. 사람들을 굶겨 몰아내려는 뜻이었다. 마흔 곳 넘는 마을이 사라졌다.')],
  ],
});

// 1779년 9월 23일. 플램버러곶. 존 폴 존스
export const flamborough = sail('플램버러곶의 달빛', 'crown', `
  mmmf.sssssssss
  mmf.ssssssssss
  mf.sssssssssss
  f.ssssssssssss
  .sssssssssswss
  ssssssssssssss
  sssswsssssssss
  ssssssssssssss
  ssssssssssssss`, {
  theme: 'night', bonus: 9,
  me: [['jonesJP', 4, 7], ['daleR', 5, 7]],
  foe: [['pearsonR', 8, 4, 5], ['frigate', 10, 6, 1], ['frigate', 9, 2], ['frigate', 11, 3], ['frigate', 7, 2], ['frigate', 12, 5, 0, 'guard']],
  size: [5, 6], spots: [[3, 7], [4, 6], [5, 6], [3, 8]], choose: 'thacher hazelwood glover arnold leeH fleury lafayette', names: { frigate: '영국 호위함' },
  win: 'pearsonR',
  turns: [
    [1, [], F(null, '1779년 9월 23일 저녁. 영국 땅이 바라보이는 플램버러곶. 존스의 낡은 배 본옴 리샤르가 새로 만든 세라피스와 마주쳤다. 첫 일제 사격에 존스의 낡은 대포 두 문이 터져 제 사람들이 죽었다.'), G('jonesJP')('대포로는 진다. 붙어야 산다! 뱃머리를 들이받고 밧줄로 묶어라!')],
    [3, [], F('pearsonR', '깃발을 내린 것인가?'), F('jonesJP', '나는 아직 싸움을 시작하지도 않았소.')],
    [5, [weaken(0.88, 'pearsonR')], F(null, '존스가 손수 밧줄을 잡아 두 배를 묶었다. 한 사람이 활대 끝까지 기어가 적선의 문 안으로 수류탄을 떨어뜨렸다. 화약이 줄줄이 터졌다.')],
    [7, [], F(null, '두 배가 모두 불타고 존스의 배는 가라앉고 있었다. 큰 돛대가 넘어가려 할 때 피어슨이 항복했다. 이튿날 아침 이긴 배는 바다 밑으로 내려갔다.')],
  ],
});

// 1779년 10월 9일. 서배너. 벤저민 링컨과 데스탱
export const savannah = fight('서배너의 두 깃발', 'crown', `
  f....cccccc...
  .....c....c...
  .....c....c...
  ....ccc..cc...
  rr............
  .rrr......f...
  ...rr.........
  f...rrrr...f..
  .......r......
  ..f.........f.`, {
  theme: 'fog', bonus: 7, ours: '두 나라 군사',
  me: [['lincolnB', 9, 8], ['destaing', 5, 8, 'ashore'], ['pulaski', 11, 7]],
  foe: [['maitlandJ', 8, 2, 4, 'hold'], ['prevost', 9, 1, 2, 'hold'], ['musket', 4, 3, 0, 'hold'], ['musket', 6, 3, 0, 'hold'], ['infantry', 7, 3, 0, 'guard'], ['infantry', 8, 3, 0, 'guard'], ['cannon', 7, 1, 0, 'hold'], ['infantry', 10, 5]],
  size: [7, 8], spots: [[8, 7], [9, 7], [10, 8], [8, 8], [10, 7]], choose: 'thacher laurens moultrie hugerI thomson marion pickens sumter leeH',
  win: { reach: [[7, 2], [8, 1], [7, 1]], to: '스프링힐 보루' },
  turns: [
    [1, [], I(null, '1779년 10월 9일 새벽 안개 속. 데스탱의 프랑스군과 링컨의 군사가 함께 서배너의 보루로 달려들었다. 가을 폭풍이 오기 전에 함대를 빼야 했던 데스탱은 더 기다릴 수 없었다.'), G('lincolnB')('오른쪽 스프링힐 보루가 열쇠요. 늪을 돌아서 한꺼번에 들어가야 하오.')],
    [3, [weaken(0.85, 'pulaski')], I(null, '폴란드에서 온 풀라스키가 기병을 이끌고 뛰어들다 포도탄에 맞아 말에서 떨어졌다. 이틀 뒤 배 위에서 숨을 거두었다.')],
    [5, [], I(null, '두 나라의 깃발이 한때 보루 위에 나란히 꽂혔다. 그러나 메이틀랜드의 군사가 다시 밀어냈다. 데스탱은 두 번 다쳤다. 천 명 가까운 사람이 흙벽 아래 쓰러졌고, 실제 서배너는 넘어오지 않았다.')],
  ],
});
