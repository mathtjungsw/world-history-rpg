import { F, G, I, M, X, come, fight, sail, startle, weaken } from './kit.js';

// 1775년부터 1776년 여름까지. 렉싱턴의 풀밭에서 설리번섬까지.

// 1775년 4월 19일 새벽. 렉싱턴
export const lexington = fight('렉싱턴의 풀밭', 'crown', `
  f..cc.....f..
  ...cc........
  f............
  .............
  .............
  ......f......
  f..........f.
  ff....f...fff`, {
  theme: 'night', ours: '매사추세츠 민병',
  me: [['parkerJ', 3, 3]],
  foe: [['pitcairn', 11, 4, 2], ['infantry', 9, 3], ['infantry', 9, 5], ['musket', 10, 2], ['musket', 10, 6], ['infantry', 11, 3]],
  size: [4, 5], spots: [[3, 4], [2, 3], [2, 4], [4, 5]], choose: 'warrenJ buttrick heath salemPoor stark',
  win: { hold: 6 },
  turns: [
    [1, [], F(null, '1775년 4월 18일 밤, 워런이 두 사람을 말에 태워 보냈다. 영국군이 콩코드의 무기를 빼앗으러 온다는 소식이었다. 19일 해 뜰 때 렉싱턴 풀밭에 민병 쉰 남짓이 서 있었다.'), G('parkerJ')('저쪽은 수백입니다. 먼저 쏘지 말고, 밀려오면 뒤의 집과 담으로 물러나며 버팁시다.')],
    [2, [], F('parkerJ', '제자리에 서라. 저쪽이 쏘기 전에는 쏘지 마라. 그러나 저들이 전쟁을 하려 한다면, 여기서 시작하게 하자.'), F('pitcairn', '흩어져라, 이놈들아! 왜 흩어지지 않느냐?')],
    [4, [], F(null, '총성이 울렸다. 민병 여덟 사람이 죽고 열이 다쳤다. 한 사람은 풀밭을 비틀비틀 건너, 문 앞에 서 있던 아내의 품에서 숨졌다.'), X(null, '첫 총을 누가 쏘았는지는 지금도 말이 엇갈린다.')],
  ],
});

// 1775년 4월 19일 아침. 콩코드의 북쪽 다리. 존 버트릭
export const concord = fight('콩코드의 북쪽 다리', 'crown', `
  f....rr....f.
  .....rr......
  ..f..rr..f...
  .............
  .....rr......
  ..f..rr......
  .....rr...f..
  f....rr....f.`, {
  bonus: 7, ours: '매사추세츠 민병',
  me: [['buttrick', 2, 3]],
  foe: [['smithF', 10, 3, 2, 'hold'], ['infantry', 7, 3, 0, 'guard'], ['musket', 7, 2, 0, 'guard'], ['musket', 7, 4, 0, 'guard'], ['infantry', 9, 5], ['musket', 10, 2, 0, 'hold']],
  size: [5, 6], spots: [[2, 2], [2, 4], [3, 3], [3, 4], [1, 3]], choose: 'warrenJ heath parkerJ salemPoor stark knowlton',
  win: 'smithF',
  turns: [
    [1, [], F(null, '콩코드의 북쪽 다리에 영국군 2백이 서 있었다. 언덕 너머에는 둘레 마을에서 모인 사람이 4백으로 불어났다. 버트릭 소령이 앞장섰다.'), G('buttrick')('다리는 한 줄입니다. 총이 두 칸까지 닿으니 강 이쪽에서 먼저 쏘고, 물러나면 건너갑시다.')],
    [2, [], F(null, '뒷날 콩코드의 시인 에머슨은 이 다리에서 “온 세상이 들은 총성”이 울렸다고 노래했다.')],
    [5, [come('smithF')], X('smithF', '농부들이 줄을 맞춰 쏘다니… 보스턴으로 돌아간다!')],
  ],
});

// 1775년 4월 19일 오후. 보스턴으로 가는 길. 윌리엄 히스
export const battleRoad = fight('돌담과 나무 사이의 20마일', 'crown', `
  ff...ff....ff.
  f.............
  ....f.....f...
  ..............
  ..............
  ..............
  ...f....f.....
  f.............
  ff....ff...fff`, {
  bonus: 9, ours: '뉴잉글랜드 민병',
  me: [['heath', 2, 4], ['warrenJ', 1, 4]],
  foe: [['percyH', 11, 4, 3, 'guard'], ['smithF', 7, 4, 1], ['cannon', 11, 3, 0, 'hold'], ['cannon', 11, 5, 0, 'hold'], ['infantry', 8, 3], ['infantry', 8, 5], ['musket', 9, 6], ['infantry', 10, 2]],
  size: [6, 7], spots: [[2, 3], [2, 5], [3, 4], [3, 3], [1, 3]], choose: 'buttrick parkerJ salemPoor stark putnam knowlton gridley prescott',
  win: 'percyH',
  turns: [
    [1, [], F(null, '돌아가는 길은 스무 마일이었다. 담 뒤에서, 나무 뒤에서, 헛간에서 총알이 날아왔다. 렉싱턴에서 퍼시 경의 천 명이 대포 두 문을 끌고 마중 나왔다.'), G('heath')('저들은 길 위에 뭉쳐 있습니다. 대포 앞으로는 곧장 가지 말고 숲을 끼고 옆으로 붙읍시다.')],
    [4, [], F(null, '영국군은 숨이 턱에 차 땅에 드러누웠다. 혀가 사냥개처럼 늘어졌다고 그들 쪽 사람이 적었다.')],
    [7, [come('percyH')], F(null, '해 질 무렵 영국군은 찰스타운으로 쫓겨 들어갔다. 이튿날 아침 보스턴은 만 명이 넘는 농부에게 에워싸여 있었다. 퍼트넘은 밭을 갈다 쟁기를 고랑에 세워 둔 채 말을 달려 왔다고 한다.')],
  ],
});

// 1775년 5월 10일 새벽. 타이컨더로가. 이선 앨런
export const ticonderoga = fight('타이컨더로가의 새벽', 'crown', `
  ssssfff......
  sss..cccccc..
  ss...c....c..
  ss...c....c..
  s.........c..
  ss...c....c..
  ss...cccccc..
  sss..ff......`, {
  theme: 'night', bonus: 6, ours: '그린산 사람들',
  me: [['allen', 3, 4], ['arnold', 3, 3]],
  foe: [['delaplace', 9, 3, 2, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['musket', 7, 3, 0, 'hold'], ['musket', 7, 5, 0, 'hold'], ['cannon', 8, 2, 0, 'hold'], ['infantry', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [2, 4], [4, 5], [4, 3]], choose: 'warnerS thacher stark dearborn salemPoor',
  win: 'delaplace',
  turns: [
    [1, [], I(null, '1775년 5월 10일. 배가 모자라 동틀 때까지 일부만 호수를 건넜다. 아널드가 제가 이끌겠다고 했지만 그린산 사람들은 앨런 말고는 따르지 않겠다고 했다. 앨런은 성이 깨기 전에 치기로 했다.'), G('allen')('저쪽은 자고 있소. 문이 하나뿐이니 앞을 맡은 보초부터 밀어내고, 안으로 쏟아져 들어갑시다!')],
    [2, [startle('crown')], I('allen', '위대한 여호와와 대륙회의의 이름으로 이 요새를 내놓으시오!')],
    [4, [], I(null, '보초가 앨런에게 방아쇠를 당겼지만 불이 붙지 않았다. 사령관 들라플라스는 옷도 다 입지 못하고 문가에 나와 멍하니 바라보았다. 이틀 뒤 이웃 크라운포인트까지 넘어와 대포 백여 문이 손에 들어왔다.')],
  ],
});

// 1775년 6월 17일. 벙커힐. 윌리엄 프레스콧
export const bunkerHill = fight('벙커힐의 세 번째 물결', 'crown', `
  ssssssssssssss
  sss..f....csss
  ss........c..s
  s..f..cccc...s
  s.....c..c...s
  s.....c..c...s
  s..f..c..c...s
  ss........f..s
  sss.......ssss
  ssssssssssssss`, {
  ours: '뉴잉글랜드군',
  me: [['prescott', 7, 4], ['putnam', 9, 2]],
  foe: [['howeW', 11, 7, 2], ['pigot', 2, 4, 2], ['clintonH', 3, 7, 1, 'guard'], ['infantry', 11, 5], ['infantry', 12, 4], ['infantry', 2, 5], ['musket', 11, 3], ['infantry', 5, 7], ['musket', 4, 3]],
  size: [7, 8], spots: [[7, 5], [8, 4], [8, 5], [10, 1], [10, 2], [8, 3]], choose: 'thacher stark knowlton salemPoor warrenJ gridley dearborn heath buttrick',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '1775년 6월 17일. 프레스콧이 하룻밤에 쌓은 보루를 보고 보스턴의 영국군은 눈을 비볐다. 하우가 정예를 이끌고 배로 건너왔다. 지붕마다 구경하는 사람이 빼곡했다.'), G('prescott')('화약이 모자란다. 서른 걸음까지 올 때까지 기다려라. 담 안에서 나가지 말고, 울타리는 스타크와 놀턴에게 맡기자.')],
    [3, [weaken(0.92, 'pigot')], F(null, '붉은 줄이 언덕을 올라왔다. 총구는 조용했다. 한꺼번에 불을 뿜자 앞줄이 통째로 사라졌다. 하우 곁의 참모는 한 사람도 남지 않았다.')],
    [6, [come('clintonH')], F(null, '두 번을 물리쳤다. 세 번째에 화약이 떨어졌다. 프레스콧의 군사는 총을 거꾸로 쥐고 돌을 던졌다. 맨 뒤에 남았던 워런이 여기서 죽었다.')],
    [8, [], F(null, '언덕은 영국군이 차지했다. 그러나 그들은 천 명 넘게 쓰러졌다. 그린은 이 값이면 언덕을 하나 더 팔고 싶다고 했다.')],
  ],
});

// 1775년 12월 9일. 그레이트브리지. 윌리엄 우드퍼드
export const greatBridge = fight('그레이트브리지의 둑길', 'crown', `
  rrrrf....frrrr
  rrr........rrr
  rr..f....f..rr
  r............r
  ..............
  r............r
  rr..f....f..rr
  rrr........rrr
  rrrrf....frrrr`, {
  bonus: 7, ours: '버지니아군',
  me: [['woodford', 1, 4]],
  foe: [['fordyce', 9, 4, 3], ['infantry', 8, 3], ['infantry', 8, 5], ['musket', 10, 3], ['musket', 10, 5], ['cannon', 12, 4, 0, 'hold'], ['infantry', 11, 4]],
  size: [5, 6], spots: [[2, 3], [2, 4], [2, 5], [3, 4], [3, 3]], choose: 'craik stephen weedon thacher lewisA morgan muhlenberg',
  win: 'fordyce',
  turns: [
    [1, [], M(null, '1775년 12월 9일. 버지니아 총독 던모어가 늪 사이의 둑길로 척탄병을 보냈다. 포다이스 대위가 앞장섰다. 마셜은 이 싸움터에 직접 있었다.'), G('woodford')('길은 하나, 둘레는 온통 물입니다. 좁은 길로 오는 이들을 앞과 옆에서 함께 쏘십시오.')],
    [3, [come('infantry-3')], M(null, '포다이스는 흉벽에서 몇 걸음 되지 않는 곳에서 총알을 여러 발 맞고 쓰러졌다. 끝까지 앞에 있었다.')],
    [5, [], M(null, '줄은 무너져 돌아갔다. 나선 척탄병은 모두 죽거나 다쳤다고 하고, 버지니아군은 한 사람도 잃지 않았다.')],
  ],
});

// 1775년 12월 31일 새벽. 퀘벡. 베네딕트 아널드
export const quebec = fight('눈보라 속의 퀘벡', 'crown', `
  mmmcccccccc...
  mmcc......cc..
  mc..c.cc...c..
  mc....c....c..
  .c..c....c.c..
  .......c......
  .c..c......cs.
  .c.....cc..css
  .ccccc.cccccss
  ..........ssss`, {
  theme: 'snow', bonus: 9,
  me: [['arnold', 0, 5], ['montgomeryR', 6, 9]],
  foe: [['maclean', 8, 4, 3, 'hold'], ['cannon', 5, 5, 0, 'hold'], ['infantry', 2, 5, 0, 'guard'], ['infantry', 6, 7, 0, 'guard'], ['musket', 3, 4, 0, 'hold'], ['musket', 7, 6, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['musket', 9, 3, 0, 'hold']],
  size: [6, 7], spots: [[0, 4], [0, 6], [0, 7], [5, 9], [7, 9]], choose: 'thacher morgan lamb dearborn greeneC hand warnerS',
  win: 'maclean',
  turns: [
    [1, [], I(null, '1775년의 마지막 날 새벽. 눈보라가 앞을 가렸다. 몽고메리가 강가 절벽 아래로, 아널드가 반대편 아랫마을로 들어갔다. 아널드의 군사는 가을 내내 굶으며 메인의 숲을 뚫고 온 이들이었다.'), G('arnold')('골목이 좁아 줄을 설 수 없다. 앞의 방벽부터 부수고 안에서 만나자. 총이 젖었으니 바짝 붙어 싸워라.')],
    [3, [weaken(0.85, 'montgomeryR')], I(null, '통나무집에서 대포가 한 번 불을 뿜었다. 몽고메리와 두 대위가 눈밭에 쓰러졌다.')],
    [5, [come('infantry-3', 'musket-3')], I(null, '아널드도 다리에 총을 맞고 실려 나갔다. 모건이 앞을 맡아 첫 방벽을 넘었다.')],
    [7, [], I(null, '실제로는 두 번째 방벽 앞에서 갇혔다. 모건은 끝까지 버티다 4백 명과 함께 사로잡혔다.')],
  ],
});

// 1776년 2월 27일 새벽. 무어스크리크 다리. 리처드 캐스웰
export const mooresCreek = fight('널빤지를 뜯은 다리', 'loyalist', `
  ff....rr...fff
  f.....rr....ff
  ......rr......
  ...f..rr..f...
  ..............
  ...f..rr..f...
  ......rr......
  f.....rr....ff
  fff...rr...fff`, {
  theme: 'fog', bonus: 7, ours: '노스캐롤라이나 민병', name: '하이랜드 왕당파',
  me: [['caswell', 2, 4], ['lillington', 2, 3]],
  foe: [['macdonaldD', 11, 4, 2, 'guard'], ['mcleodD', 8, 4, 2], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 9, 4], ['musket', 10, 2], ['musket', 10, 6]],
  size: [5, 6], spots: [[2, 5], [3, 4], [1, 4], [1, 3]], choose: 'craik thacher davidsonW sumner hugerI moultrie',
  win: 'macdonaldD',
  turns: [
    [1, [], I(null, '1776년 2월. 스코틀랜드 하이랜드에서 건너온 사람들이 왕을 위해 큰 칼을 들었다. 캐스웰의 민병 천 명이 다리의 널빤지를 뜯고 그 너머에서 기다렸다.'), G('caswell')('다리 말고는 건널 곳이 마땅치 않소. 대포 앞으로 뛰어오는 이를 하나씩 맞읍시다.')],
    [2, [], X('mcleodD', '조지 왕과 큰 칼을 위하여!')],
    [5, [come('macdonaldD')], I(null, '앞장선 이들은 다리에서 쓰러졌다. 9백이 사로잡혔다. 그 가운데에는 일찍이 스코틀랜드에서 쫓기던 왕자를 숨겨 준 플로라 맥도널드의 남편도 있었다.')],
  ],
});

// 1776년 6월 8일. 트루아리비에르에서 물러나는 길. 아서 세인트클레어
export const threeRivers = fight('트루아리비에르의 늪', 'crown', `
  ssssssssssss
  ss.......sss
  s....ff.....
  ...rr....f..
  .f.rr.......
  ....f..f....
  .....rr.....
  ..f..rr..f..
  ............
  f....f.....f`, {
  me: [['stclair', 9, 3]],
  foe: [['fraserS', 8, 1, 3, 'guard'], ['infantry', 7, 3], ['infantry', 7, 6], ['musket', 10, 5], ['infantry', 2, 5, 0, 'guard'], ['musket', 1, 7, 0, 'guard'], ['infantry', 3, 8, 0, 'guard']],
  size: [5, 6], spots: [[9, 4], [10, 4], [9, 5], [10, 3], [8, 4]], choose: 'thacher sullivan wayne maxwell hand arnold',
  win: { reach: [[0, 8], [0, 9], [1, 9]], to: '배 있는 물가' },
  turns: [
    [1, [], I(null, '1776년 6월 8일. 캐나다에서 물러나기 전 마지막으로 적을 치러 갔다. 길잡이에게 속아 늪에 빠졌고, 날이 밝자 배에서 대포가 날아왔다. 새로 온 영국군이 앞에 줄지어 서 있었다.'), G('stclair')('이길 수 없는 싸움이오. 남서쪽 물가에 배를 두었소. 늪 사이로 길을 뚫고 나를 거기까지 데려다주시오.')],
    [4, [], I(null, '톰프슨 장군과 2백 명이 사로잡혔다. 나머지는 깊은 늪을 몇 마일이나 헤쳐 배에 닿았다.')],
  ],
});

// 1776년 6월 28일. 설리번섬. 윌리엄 몰트리
export const sullivansIsland = sail('설리번섬의 야자나무 성', 'crown', `
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sswsssssssssss
  ssssssssssssss
  ssss......ssss
  sss..cccc...ss
  ss...c..c....s
  ss..........ss`, {
  bonus: 9,
  me: [['moultrie', 6, 7, 'ashore'], ['thomson', 9, 7, 'ashore']],
  foe: [['parkerP', 7, 3, 3, 'guard'], ['liner', 5, 3], ['frigate', 9, 4], ['frigate', 11, 2], ['frigate', 3, 2], ['liner', 9, 2, 0, 'guard']],
  size: [5, 6], spots: [[2, 5], [3, 5], [11, 5], [12, 5]], choose: 'marion leeC thacher hugerI lillington caswell woodford',
  win: 'parkerP',
  turns: [
    [1, [], I(null, '1776년 6월 28일. 찰스턴 앞 설리번섬. 몰트리가 야자나무 통나무 사이에 모래를 채워 성을 쌓았다. 찰스 리 장군은 “도살장”이라며 비우라고 했다. 피터 파커의 함대가 닻을 내렸다.'), G('moultrie')('물렁한 야자나무에 포탄이 박혀 깨지지를 않습니다. 화약이 적으니 천천히, 겨누어 쏩시다. 큰 배부터요!')],
    [4, [], I(null, '프리깃 악타이온이 모래톱에 걸렸다. 파커의 배는 닻줄이 끊겨 빙글 돌며 온몸으로 포탄을 받았다.')],
    [7, [weaken(0.9, 'parkerP')], I(null, '밤이 되자 함대가 물러갔다. 섬에서 다치거나 죽은 이는 서른다섯이었다. 그 뒤로 성의 이름은 몰트리 요새가 되었다.')],
  ],
});
